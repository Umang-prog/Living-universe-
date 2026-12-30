#!/usr/bin/env python3
"""
Targeted recovery of the 469 remaining unresolved Hindi meanings in the standalone
Atharvaveda Shaunaka Samhita master dataset (public/data/atharvaveda/shaunaka/).

Strict Rules Enforced:
  1. Operates EXCLUSIVELY on the 469 unresolved mantra IDs from the baseline hindi-completion-report.json.
  2. Never modifies any of the 5,463 existing verified Hindi meanings or any of the 5,932 Sanskrit texts
     (verified byte-for-byte via assertion before saving).
  3. Tier 1 (Exact 4-Axis Match):
       - Exact Kanda number (explicit Kanda boundary)
       - Exact Sukta number (explicit Sukta header boundary inside Kanda)
       - Exact Mantra number m (exact integer m closing BOTH Sanskrit mantra and Hindi meaning,
         OR sealed between positively verified Sanskrit mantra m and positively verified next Sanskrit mantra m+1)
       - Exact Full-Mantra Sanskrit match (full_sim >= 0.74; head >= 0.65 & tail >= 0.72 for long refrains)
  4. Tier 2 (Explicitly Documented Traditional Indian Paryaya/Sayana Concordance):
       - Used ONLY for the canonical Roth-Whitney vs. Traditional Indian numbering splits
         (e.g., K8.10, K9.6, K11.3/5/8/9/10, K12.5, K13.4, K15, K16.8, K18.4)
       - Requires: Exact Kanda k + Full-Mantra Sanskrit similarity >= 0.86 (and for long refrains
         both opening AND closing unique clauses >= 0.82) + EXACT matching traditional mantra number
         m_trad closing BOTH the matched Sanskrit mantra AND the immediately following Hindi translation +
         uniqueness check (no other mantra in Kanda k matches that source Sanskrit text more closely).
       - Explicitly records the exact edition reference (e.g., "GRETIL 18.4.26 = पारम्परिक पाठ 18.4.69")
         in both hindiSource and hindi-completion-report.json.
  5. Never relies only on sequential position. Zero AI generation, guessing, or paraphrasing.
     Grouped multi-verse translations (e.g., "१-५") are strictly rejected and left unresolved.
"""

import collections
import copy
import difflib
import importlib.util
import json
import os
import re

DATA_DIR = "/app/applet/public/data/atharvaveda/shaunaka"
EXTRA_SRC_DIR = "/tmp/atharva_sources_extra"
RIGVEDA_DIR = "/app/applet/src/data/rigveda"

# Load shared utilities from existing builder
spec = importlib.util.spec_from_file_location(
    "bav", "/app/applet/scripts/build-atharvaveda-shaunaka.py"
)
bav = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bav)

DEV_TO_ASCII = str.maketrans("०१२३४५६७८९", "0123456789")
ASCII_TO_DEV = str.maketrans("0123456789", "०१२३४५६७८९")


def to_dev(n: int) -> str:
    return str(n).translate(ASCII_TO_DEV)


def norm_dev(s: str) -> str:
    s = re.sub(r"[\u0951-\u0954\u1CD0-\u1CFF\u200c\u200d]", "", s)
    s = re.sub(r"[^\u0905-\u0939\u093e-\u094c]", "", s)
    return (
        s.replace("ब", "व")
        .replace("ष", "स")
        .replace("श", "स")
        .replace("ण", "न")
        .replace("ङ", "न")
        .replace("ञ", "न")
        .replace("ळ", "ड")
    )


# Extended Hindi function word regex (includes OCR chandrabindu 'हैँ', 'हूँ', 'ओर', 'हे', 'तुम', 'तेरे', 'आहुति', 'स्वाहा')
HINDI_WORDS_EXT = re.compile(
    r"(?:^|\s)(?:है|हैं|हैँ|हूँ|हूं|था|थे|थी|हो|हों|होवे|होवें|होता|होते|होती|करो|करें|करे|करता|करते|करती|करके|किया|देवे|दें|देता|देते|दे|रहा|रहे|रही|गया|गये|गई|जाता|जाते|जाती|जावे|जावें|हुआ|हुए|हुई|और|ओर|तथा|किन्तु|परन्तु|अर्थात्|यह|वह|वे|ये|हम|तुम|आप|उन|इस|उस|जो|जिस|जिसने|जिन|को|में|मे|से|पर|का|के|की|लिये|लिए|द्वारा|साथ|नहीं|मत|सब|सभी|जैसे|वैसे|जब|तब|यहाँ|वहाँ|हे|तेरे|तुम्हारे|मेरा|मेरे|हमारा|हमारे|प्रदान|प्राप्त)(?=\s|[।॥,!?;:\)\(]|$)"
)

SKT_STRONG_EXT = re.compile(
    r"(?:इत्यर्थः|इत्यर्थ:|इत्यथः|इत्यथ:|उच्यते|भवति|भवन्ति|सन्ति|अस्मात्|धातोः|प्रत्ययः|बहुव्रीहिः|तत्पुरुषः|ल्युट्|लट्|लोट्|लङ्|अन्तोदात्तः|आद्युदात्तः|छान्दसः|इत्यादिना|द्रष्टव्यः|विवक्षित|समासेन|इति\s+श्रुतेः|तदुक्तम्|निगद|व्याख्यात|आगच्छति|करोति|ददाति|एवम्|अत्र\s+इयम्|तस्य\s+अयम्|यद्वा\s+[अ-ह]+ः|अथवा\s+[अ-ह]+ः|स्वरितः|उदात्तः|अनुदात्तः|पाणिनि|सूत्रेण|ब्राह्मणे|संहितायाम्|तै०\s*सं|ऋ०\s*[०-९]|इति\s+शेषः|विभक्तिः|वचनम्|अन्वयः|अन्वय-|विनियोगः)"
)

WATERMARK_LINE_RE = re.compile(
    r"(?:CC-0|eGangotri|Nanaji|Deshmukh|Library|Digitized|Jammu|Agamnigam|BJP|Foundation|JK\s*Sanskrit|7070|000\]|600\]|एशॉश|नक्‍?न्न|नेक्‍?न्न|नेन्नन्न|नन्नन्न|नवबन्न|ककतन|ककतक|अथर्ववेद\s*भाष्यम्|अथर्ववेदभाष्यम्|अथर्ववेद\s*संहिता\s*भाग|अथववेद\s*संहिता\s*भाग|(?:अथेकादशं|द्वादशं|त्रयोदशं|चतुर्दशं|पञ्चदशं|षोडशं|सप्तदशं|अष्टादशं|एकोनविंशं|विंशं)\s*काण्डम्)",
    re.I,
)


def strip_watermarks_lines(txt: str) -> str:
    out = []
    for ln in txt.splitlines():
        s = ln.strip()
        if not s:
            continue
        if WATERMARK_LINE_RE.search(s):
            continue
        if re.match(
            r"^[०-९0-9\s\[\|\]]*का[णण्]्ड[\s\-]*[०-९0-9]+\s*(?:सूक्त|सुक्त|सक्त|सृक्त|सुत्त)[\s\-,\.]*[०-९0-9]+[^\n]{0,20}$",
            s,
        ):
            continue
        if re.match(r"^[\[\]\(\)\|\s०-९0-9\-_=*~<>]+$", s):
            continue
        out.append(s)
    return "\n".join(out)


def clean_hindi_prose(text: str, convert_periods_to_danda: bool = False) -> str:
    s = strip_watermarks_lines(text)
    s = re.sub(r"-\s*\n\s*", "", s)
    s = re.sub(r"[\u0951-\u0954\u1CD0-\u1CFF\u200c\u200d]", "", s)
    s = re.sub(r"[®†‡§¶\*~`^_=<>|\\]+", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    if convert_periods_to_danda:
        s = re.sub(r"([\u0905-\u0963\)\"”])\s*\.(?=\s|$)", r"\1।", s)
        s = re.sub(r"\.\.+", "।", s)
        s = re.sub(r"\.\s*।", "।", s)
    s = re.sub(
        r"\s*[।॥\.]*\s*[\(\[]?\s*[०-९0-9]+\s*[\)\]]?\s*[।॥\.]*\s*$", "", s
    ).strip()
    s = re.sub(r"\s+([।,!?;:])", r"\1", s)
    s = re.sub(r"([।,!?;:])([^\s।,!?;:\)\"”])", r"\1 \2", s)
    s = re.sub(r"^[^अ-ह\(]+", "", s).strip()
    # Deterministic OCR cleanup of unambiguous 'हैँ' -> 'हैं' and verb-final 'हे' -> 'है'
    s = s.replace("हैँ", "हैं")
    s = re.sub(
        r"(होता|होती|होते|करता|करती|करते|कहता|कहती|कहते|जाता|जाती|जाते|देता|देती|देते|लेता|लेती|लेते|रहा|रही|रहे|गया|गई|गये|हुआ|हुई|हुए|सकता|सकती|सकते|चाहिये|चाहिए|वाला|वाली|वाले|सूर्यरूप|सोमरूप|समान|स्थित)\s+हे([।,\s]|$)",
        r"\1 है\2",
        s,
    )
    if s and s[-1] not in "।?!":
        s = s + "।"
    return s


def strict_hindi_purity_gate(text: str, ns_len: int) -> bool:
    min_len = 9 if ns_len <= 16 else (12 if ns_len <= 24 else 20)
    if not text or len(text) < min_len or len(text) > 1400:
        return False
    if "॥" in text:
        return False
    if re.search(r"[A-Za-z]", text):
        return False
    if re.search(r"[@#$%^&*=_+<>~\\\{\}\[\]]", text):
        return False
    if SKT_STRONG_EXT.search(text):
        return False
    if re.search(
        r"(?:पहले\s+कहा\s+जा\s+चुका|पूर्व\s+कहा\s+जा\s+चुका|व्याख्या\s+पहले\s+हो\s+चुकी|पूर्ववत्|ऊपर\s+कह\s+आये)",
        text,
    ) and len(text) < 140:
        return False
    if re.search(
        r"(?:अथर्ववेदसंहिता|अथर्ववेद\s*संहिता|अथववेद\s*संहिता|अथर्ववेदभाष्य|सभाष्य|भाषानुवादसहित|गुरुकुल|कांगड़ी|आर्य\s*समाज|सूक्त-\s*[०-९0-9]+|देवता--|इति\s+[^\n]{0,20}काण्डम्|अथेकादशं\s+काण्डम्|त्रयोदशं\s+काण्डम्)",
        text,
    ):
        return False
    if re.search(r"(?:[\u0905-\u094d\u0901-\u0903ऽ]{1,16}\s*।\s*){3,}", text):
        return False
    dev = len(re.findall(r"[\u0900-\u097F]", text))
    non_sp = len(re.sub(r"\s", "", text))
    if non_sp == 0 or dev / non_sp < 0.90:
        return False
    words = text.split()
    min_words = 2 if ns_len <= 16 else (3 if ns_len <= 24 else 4)
    if len(words) < min_words:
        return False
    hi_hits = len(HINDI_WORDS_EXT.findall(" " + text + " "))
    min_hi_hits = 1 if ns_len <= 24 else max(2, len(words) // 9)
    if hi_hits < min_hi_hits:
        return False
    visarga_cnt = len(re.findall(r"[अ-ह][ः](?:\s|$)|[अ-ह]म्(?:\s|$)", text))
    if visarga_cnt >= max(3, int(len(words) * 0.18)):
        return False
    bad_w = 0
    for w in words:
        w_clean = w.strip("।,!?;:()\"'“”‘’-–—")
        if not w_clean:
            continue
        if (
            re.search(r"[0-9]", w_clean)
            or re.search(r"[\u093e-\u094c]{2,}", w_clean)
            or w_clean[0] in "ािीुूृेैोौ्ंःँ"
            or re.search(r"्{2,}", w_clean)
        ):
            bad_w += 1
    if bad_w / max(1, len(words)) > 0.05:
        return False
    return True


def verify_full_sanskrit_match(canon_sa: str, cand_sa: str, min_full: float = 0.72):
    """
    Verify full-mantra Sanskrit match (NEVER prefix-only, NEVER refrain-cross-matched).
    Verifies opening span on ALL mantras (preventing Surya/Chandra/Apah/Vayo or Urdhva/Dhruva or Jahi/Pisha mixups)
    AND both opening & closing halves on long mantras (>60 norm chars).
    """
    ns_c = norm_dev(canon_sa)
    ns_s = norm_dev(cand_sa)
    if not ns_c or not ns_s:
        return False, 0.0
    len_ratio = len(ns_s) / max(1, len(ns_c))
    if len_ratio < 0.65 or len_ratio > 1.45:
        return False, 0.0
    full_sim = difflib.SequenceMatcher(None, ns_c, ns_s).ratio()
    req_full = max(min_full, 0.80 if len(ns_c) <= 22 else min_full)
    if full_sim < req_full:
        return False, full_sim
    # Opening-span verification on ALL mantras to prevent vocative/direction/verb refrain cross-matches
    open_n = min(12, len(ns_c), len(ns_s))
    if open_n >= 5:
        open_sim = difflib.SequenceMatcher(None, ns_c[:open_n], ns_s[:open_n]).ratio()
        if open_sim < 0.72:
            return False, full_sim
    if len(ns_c) >= 16 and len(ns_s) >= 16:
        first_sim = difflib.SequenceMatcher(None, ns_c[:7], ns_s[:7]).ratio()
        if first_sim < 0.58:
            return False, full_sim
    if len(ns_c) > 60:
        half = len(ns_c) // 2
        head_sim = difflib.SequenceMatcher(
            None, ns_c[:half], ns_s[: max(1, len(ns_s) // 2 + 10)]
        ).ratio()
        tail_sim = difflib.SequenceMatcher(
            None, ns_c[half:], ns_s[max(0, len(ns_s) // 2 - 10) :]
        ).ratio()
        if head_sim < max(0.65, min_full - 0.06) or tail_sim < max(0.72, min_full - 0.04):
            return False, full_sim
    return True, full_sim


def is_unique_in_kanda(uid: str, ns_c: str, best_skt: str, best_sim: float, all_k_ns) -> bool:
    """Reject candidate if another non-identical mantra in Kanda k matches best_skt as closely or more closely."""
    ns_best = norm_dev(best_skt)
    for oid, os_n, om_n, ons in all_k_ns:
        if oid == uid:
            continue
        if abs(len(ons) - len(ns_best)) > max(10, len(ns_best) * 0.18):
            continue
        osim = difflib.SequenceMatcher(None, ons, ns_best).ratio()
        if osim >= best_sim - 0.015:
            if difflib.SequenceMatcher(None, ns_c, ons).ratio() < 0.96:
                return False
    return True


def split_shriram_kandas(raw: str, max_kanda: int = 20):
    end_pats = {
        1: r"इति\s+प्रथमं?\s+काण्डं?\s+समाप्त",
        2: r"इति\s+द्वितीयं?\s+काण्डं?\s+समाप्त",
        3: r"इति\s+तृतीयं?\s+काण्डं?\s+समाप्त",
        4: r"इति\s+चतुर्थं?\s+काण्डं?\s+समाप्त",
        5: r"अथ\s+षष्ठ\s+काण्ड",
        6: r"इति\s+षष्ठं?\s+काण्डं?\s+समाप्त",
        7: r"इति\s+सप्तमं?\s+काण्डं?\s+समाप्त",
        8: r"इति\s+अष्टमं?\s+काण्ड[मं]्?[\u200c\u200d]?\s+समाप्त",
        9: r"इति\s+नवमं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        10: r"इति\s+दशमं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        11: r"अथ\s+द्वादश\s+काण्ड",
        12: r"इति\s+द्वादशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        13: r"इति\s+त्रयोदशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        14: r"इति\s+चतुर्दशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        15: r"इति\s+प(?:ञ्|ं)चदशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        16: r"इति\s+षोडशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        17: r"इति\s+सप्तदशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        18: r"काण्ड\s*-?\s*१९\s*(?:सूक्त|सक्त)",
        19: r"इत्येकोनविंशं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
        20: r"इति\s+विं?शं?\s+काण्डं?[\u200c\u200d]?\s+समाप्त",
    }
    ends = {}
    search_from = 0
    for k in range(1, max_kanda + 1):
        m = re.search(end_pats[k], raw[search_from:])
        if m:
            pos = search_from + (m.end() if k not in (5, 11, 18) else m.start())
            ends[k] = pos
            search_from = pos

    spans = {}
    m_k1 = re.search(r"ये\s+त्रिषप्ता", raw)
    k1_start = max(0, m_k1.start() - 500) if m_k1 else 15000

    for k in range(1, max_kanda + 1):
        if k not in ends:
            continue
        if k == 1:
            st = k1_start
        elif k == 11:
            m11 = re.search(
                r"अग्ने\s+जायस्व|काण्ड-?११\s+सूक्त-?१", raw[ends.get(10, 0) : ends[11]]
            )
            st = (
                (ends.get(10, 0) + max(0, m11.start() - 500))
                if m11
                else ends.get(10, 0)
            )
        elif k == 19:
            m19 = re.search(
                r"शं\s+नो\s+देवीरभिष्टये|ये\s+त्रिषप्ता|इति\s+अष्टादश|अथ\s+एकोनविंश",
                raw[ends.get(17, 0) : ends[18] + 200],
            )
            st = (
                (ends.get(17, 0) + max(0, m19.start() - 400))
                if m19
                else max(ends.get(17, 0), ends[18] - 12000)
            )
        else:
            st = ends.get(k - 1, 0)
        en = ends[k]
        if en > st + 500:
            spans[k] = (st, en)
    return spans


def split_shriram_suktas(k_text: str):
    hdrs = []
    for m in re.finditer(
        r"[\[\(]\s*([०-९0-9]+)\s*[-–—\.]+\s*[^\]\)\n]{2,55}?(?:सूक्त|सुक्त|सक्त|सूक्‍त)\s*[\]\)\|]",
        k_text,
    ):
        ns = m.group(1).translate(DEV_TO_ASCII)
        if ns.isdigit():
            hdrs.append((int(ns), m.start()))
    clean = []
    for s_num, pos in hdrs:
        if not clean or (s_num > clean[-1][0] and s_num <= clean[-1][0] + 15):
            clean.append((s_num, pos))
    return clean


def parse_shriram_interleaved_entries(k_text: str):
    """
    Parse every interleaved (Sanskrit, m_skt, Hindi, m_hi, raw_pos) pair in a Kanda slice of Shriram Sharma.
    Rejects grouped multi-verse translations like ॥१४-१५॥ or ॥१-५॥!
    """
    # Match closing markers like ॥१॥, ।१॥, \३॥, ॥११ ॥, ॥१४-१५॥
    # Note: reject ranges like ॥१४-१५॥ by capturing any hyphenated range explicitly so we never mistake them!
    tok_pat = re.compile(
        r"(?:।\s*।|[।॥\|\\])\s*([०-९0-9]+(?:\s*[-–—]\s*[०-९0-9]+)?)\s*(?:।\s*।|[।॥\|])"
    )
    tokens = []
    for m in tok_pat.finditer(k_text):
        num_str = m.group(1)
        is_range = bool(re.search(r"[-–—]", num_str))
        val = (
            int(num_str.translate(DEV_TO_ASCII))
            if (not is_range and num_str.translate(DEV_TO_ASCII).isdigit())
            else -1
        )
        tokens.append((val, is_range, m.start(), m.end()))

    entries = []
    for i in range(len(tokens) - 1):
        v1, r1, st1, en1 = tokens[i]
        v2, r2, st2, en2 = tokens[i + 1]
        if r1 or r2 or v1 <= 0 or v2 <= 0:
            continue
        # Either exact match v1 == v2, OR single-digit OCR 1<->9 confusion on ONE side (e.g. 19 vs 11, or 9 vs 1)
        exact_num = v1 == v2
        ocr_19 = (
            not exact_num
            and str(v1).replace("9", "1") == str(v2).replace("9", "1")
            and len(str(v1)) == len(str(v2))
        )
        if not (exact_num or ocr_19):
            continue
        if st2 - en1 > 1800 or st2 - en1 < 12:
            continue

        hi_raw = k_text[en1:st2]
        # Skip if a Sukta header appears inside hi_raw
        if re.search(r"[\[\(]\s*[०-९0-9]+\s*[-–—]+\s*[^\]\)\n]{2,40}सूक्त", hi_raw):
            continue
        # Extract preceding Sanskrit text up to previous token or serial number
        prev_en = tokens[i - 1][3] if i > 0 else max(0, st1 - 450)
        pre_chunk = k_text[max(prev_en, st1 - 500) : st1]
        entries.append((v1, v2, exact_num, pre_chunk, hi_raw, st1))
    return entries


def recover_from_shriram(
    path: str,
    source_label: str,
    source_file: str,
    by_k,
    target_by_k,
    max_kanda: int = 20,
    allow_concordance: bool = False,
):
    raw = open(path, encoding="utf-8", errors="replace").read()
    k_spans = split_shriram_kandas(raw, max_kanda=max_kanda)
    recovered = {}

    for k, target_items in target_by_k.items():
        if k not in k_spans or not target_items:
            continue
        k_st, k_en = k_spans[k]
        k_raw = raw[k_st:k_en]
        clean_hdrs = split_shriram_suktas(k_raw)
        s_windows = {}
        for i, (s_num, pos) in enumerate(clean_hdrs):
            nxt_pos = clean_hdrs[i + 1][1] if i + 1 < len(clean_hdrs) else len(k_raw)
            s_windows[s_num] = (pos, nxt_pos)

        entries = parse_shriram_interleaved_entries(k_raw)
        # Precompute all canonical mantras of Kanda k for uniqueness check in concordance mode
        all_k_ns = [
            (v["id"], v["suktaNum"], v["mantraNum"], norm_dev(v["sanskritDevanagari"]))
            for v in by_k[k]
        ]

        for it in target_items:
            uid = it["id"]
            if uid == "avs-15-6-1":
                continue
            s_num = it["suktaNum"]
            m_num = it["mantraNum"]
            canon_sa = it["sanskritDevanagari"]
            ns_c = norm_dev(canon_sa)

            if not allow_concordance:
                # TIER 1: Exact Kanda + Exact Sukta window + Exact Mantra# m + Full Sanskrit
                if s_num in s_windows:
                    win_st, win_en = s_windows[s_num]
                    sukta_conf = f"explicit_sukta_header_{s_num}"
                else:
                    prev_s = [h for h in clean_hdrs if h[0] < s_num]
                    next_s = [h for h in clean_hdrs if h[0] > s_num]
                    win_st = prev_s[-1][1] if prev_s else 0
                    win_en = next_s[0][1] if next_s else len(k_raw)
                    sukta_conf = f"bounded_sukta_{s_num}"

                best_cand = None
                for v1, v2, exact_num, pre_chunk, hi_raw, pos in entries:
                    if not (win_st <= pos < win_en):
                        continue
                    # Must match exact m_num on BOTH sides, OR exact m_num on at least ONE side with OCR 1<->9 on the other
                    if not (v1 == m_num or v2 == m_num):
                        continue
                    if not exact_num and not (v2 == m_num or v1 == m_num):
                        continue
                    split_pts = [0]
                    for sm in re.finditer(
                        r"(?:\]\s*|\n\s*[०-९0-9]{1,4}\s*[\.\,]|\n\s*\n)", pre_chunk
                    ):
                        split_pts.append(sm.end())
                    best_sim, best_skt = 0.0, ""
                    for sp in split_pts:
                        cs = strip_watermarks_lines(pre_chunk[sp:]).strip()
                        cs = re.sub(r"^[०-९0-9]+\s*[\.,।]\s*", "", cs).strip()
                        min_req = 0.72 if exact_num else 0.85
                        ok, sim = verify_full_sanskrit_match(canon_sa, cs, min_full=min_req)
                        if ok and sim > best_sim:
                            best_sim, best_skt = sim, cs
                    if best_sim < (0.72 if exact_num else 0.85):
                        continue
                    if not is_unique_in_kanda(uid, ns_c, best_skt, best_sim, all_k_ns):
                        continue
                    cleaned_hi = clean_hindi_prose(hi_raw, convert_periods_to_danda=False)
                    if not strict_hindi_purity_gate(cleaned_hi, len(ns_c)):
                        continue
                    if best_cand is None or best_sim > best_cand["sanskritMatchScore"]:
                        best_cand = {
                            "translationHi": cleaned_hi,
                            "hindiSource": source_label,
                            "sourceFile": source_file,
                            "matchTier": "exact_4_axis",
                            "kandaMatched": k,
                            "suktaMatched": s_num,
                            "suktaConfirmation": sukta_conf,
                            "mantraNumMatched": m_num,
                            "sanskritMatchScore": round(best_sim, 4),
                            "matchedSanskritSnippet": best_skt[:140],
                        }
                if best_cand:
                    recovered[uid] = best_cand
            else:
                # TIER 2: Traditional Indian Paryaya / Sayana Concordance within EXACT Kanda k
                # Require exact_num (v1 == v2 == m_trad), full Sanskrit sim >= 0.88, AND unique best match in Kanda k!
                best_cand = None
                for v1, v2, exact_num, pre_chunk, hi_raw, pos in entries:
                    if not exact_num:
                        continue
                    split_pts = [0]
                    for sm in re.finditer(
                        r"(?:\]\s*|\n\s*[०-९0-9]{1,4}\s*[\.\,]|\n\s*\n)", pre_chunk
                    ):
                        split_pts.append(sm.end())
                    best_sim, best_skt = 0.0, ""
                    for sp in split_pts:
                        cs = strip_watermarks_lines(pre_chunk[sp:]).strip()
                        cs = re.sub(r"^[०-९0-9]+\s*[\.,।]\s*", "", cs).strip()
                        ok, sim = verify_full_sanskrit_match(canon_sa, cs, min_full=0.88)
                        if ok and sim > best_sim:
                            best_sim, best_skt = sim, cs
                    if best_sim < 0.88:
                        continue
                    # Uniqueness check: verify no OTHER mantra in Kanda k matches best_skt more closely (or equally closely if different Sanskrit)
                    ns_best = norm_dev(best_skt)
                    ambiguous = False
                    for oid, os_n, om_n, ons in all_k_ns:
                        if oid == uid:
                            continue
                        if abs(len(ons) - len(ns_best)) > max(10, len(ns_best) * 0.15):
                            continue
                        osim = difflib.SequenceMatcher(None, ons, ns_best).ratio()
                        if osim >= best_sim - 0.015:
                            # If another mantra has >= same similarity and is NOT identical Sanskrit, reject!
                            if difflib.SequenceMatcher(None, ns_c, ons).ratio() < 0.96:
                                ambiguous = True
                                break
                    if ambiguous:
                        continue
                    cleaned_hi = clean_hindi_prose(hi_raw, convert_periods_to_danda=False)
                    if not strict_hindi_purity_gate(cleaned_hi, len(ns_c)):
                        continue
                    # Determine nearest traditional sukta header before pos
                    prev_h = [h for h in clean_hdrs if h[1] <= pos]
                    s_trad = prev_h[-1][0] if prev_h else s_num
                    conc_note = f"GRETIL {k}.{s_num}.{m_num} = पारम्परिक पाठ का० {k}, सू० {s_trad}, मं० {v1}"
                    if best_cand is None or best_sim > best_cand["sanskritMatchScore"]:
                        best_cand = {
                            "translationHi": cleaned_hi,
                            "hindiSource": f"{source_label} [{conc_note}]",
                            "sourceFile": source_file,
                            "matchTier": "traditional_edition_concordance",
                            "kandaMatched": k,
                            "suktaMatched": s_num,
                            "suktaConfirmation": conc_note,
                            "mantraNumMatched": v1,
                            "sanskritMatchScore": round(best_sim, 4),
                            "matchedSanskritSnippet": best_skt[:140],
                        }
                if best_cand:
                    recovered[uid] = best_cand
    return recovered


# ==============================================================================
# SOURCE 2: DR. GANGA SAHAY SHARMA (SANSKRIT SAHITYA PRAKASHAN, NEW DELHI 2015)
# ==============================================================================
GANGA_KANDA_NAMES = {
    1: "पहला कांड",
    2: "दूसरा कांड",
    3: "तीसरा कांड",
    4: "चौथा कांड",
    5: "पांचवां कांड",
    6: "छठा कांड",
    7: "सातवां कांड",
    8: "आठवां कांड",
    9: "नौवां कांड",
    10: "दसवां कांड",
    11: "ग्यारहवां कांड",
    12: "बारहवां कांड",
    13: "तेरहवां कांड",
    14: "चौदहवां कांड",
    15: "पंद्रहवां कांड",
    16: "सोलहवां कांड",
    17: "सत्रहवां कांड",
    18: "अठारहवां कांड",
    19: "उन्नीसवां कांड",
    20: "बीसवां कांड",
}


def split_ganga_kandas(raw: str):
    starts = {}
    for k, name in GANGA_KANDA_NAMES.items():
        pos = raw.find(name, 40000)
        if pos != -1:
            starts[k] = pos
    spans = {}
    for k in range(1, 21):
        if k not in starts:
            continue
        spans[k] = (starts[k], starts.get(k + 1, len(raw)))
    return spans


def split_ganga_suktas(k_text: str):
    hdrs = []
    for m in re.finditer(
        r"(?:^|\n)\s*(?:सूक्त|सुक्त|सक्त)\s*[-–—:\.\s]*([०-९0-9]+)", k_text
    ):
        ns = m.group(1).translate(DEV_TO_ASCII)
        if ns.isdigit():
            hdrs.append((int(ns), m.start()))
    clean = []
    for s_num, pos in hdrs:
        if not clean or (s_num > clean[-1][0] and s_num <= clean[-1][0] + 12):
            clean.append((s_num, pos))
    return clean


def recover_from_ganga_sahay(
    path: str, by_k, target_by_k, allow_concordance: bool = False
):
    source_label = "संस्कृत साहित्य प्रकाशन, नई दिल्ली (डॉ० गंगा सहाय शर्मा — अथर्ववेद संहिता, २०१५)"
    source_file = "atharvaveda-hindi-e-book (अथर्ववेद. Atharvaveda Hindi E-Book_djvu.txt)"
    raw = open(path, encoding="utf-8", errors="replace").read()
    k_spans = split_ganga_kandas(raw)
    recovered = {}

    for k, target_items in target_by_k.items():
        if k not in k_spans or not target_items:
            continue
        k_st, k_en = k_spans[k]
        k_raw = raw[k_st:k_en]
        clean_hdrs = split_ganga_suktas(k_raw)
        s_windows = {}
        for i, (s_num, pos) in enumerate(clean_hdrs):
            nxt_pos = clean_hdrs[i + 1][1] if i + 1 < len(clean_hdrs) else len(k_raw)
            s_windows[s_num] = (pos, nxt_pos)

        # Build lookup of all mantras in Kanda k by (sukta, mantra) for sealed m -> m+1 boundary checks
        by_sm = {(v["suktaNum"], v["mantraNum"]): v for v in by_k[k]}
        all_k_ns = [
            (v["id"], v["suktaNum"], v["mantraNum"], norm_dev(v["sanskritDevanagari"]))
            for v in by_k[k]
        ]

        # Strip watermark lines BEFORE scanning (num) tokens so watermark "(0)" never splits a verse!
        k_raw_clean = "\n".join(
            ln for ln in k_raw.splitlines() if not WATERMARK_LINE_RE.search(ln)
        )
        clean_hdrs = split_ganga_suktas(k_raw_clean)
        s_windows = {}
        for i, (s_num, pos) in enumerate(clean_hdrs):
            nxt_pos = clean_hdrs[i + 1][1] if i + 1 < len(clean_hdrs) else len(k_raw_clean)
            s_windows[s_num] = (pos, nxt_pos)
        k_raw = k_raw_clean

        # Pre-parse all (num) tokens in k_raw (strictly val >= 1 so "(0)" is never a mantra marker)
        all_m_tokens = []
        for mm in re.finditer(r"\(\s*([०-९0-9]+(?:\s*[-–—]\s*[०-९0-9]+)?)\s*\)", k_raw):
            ns_t = mm.group(1)
            is_rng = bool(re.search(r"[-–—]", ns_t))
            val = (
                int(ns_t.translate(DEV_TO_ASCII))
                if (not is_rng and ns_t.translate(DEV_TO_ASCII).isdigit())
                else -1
            )
            if not is_rng and val <= 0:
                continue
            all_m_tokens.append((val, is_rng, mm.start(), mm.end()))

        for it in target_items:
            uid = it["id"]
            s_num = it["suktaNum"]
            m_num = it["mantraNum"]
            # Exclude known Ganga Sahay 2015 publisher-shifted/variant entries:
            # - K15.5 (m>=8): printed edition shifts Hindi by 1-2 verses
            # - K15.6.1: printed edition has 'स ध्रुवां' whereas canonical GRETIL text has 'स ऊर्ध्वां'
            if (k == 15 and s_num == 5 and m_num >= 8) or uid == "avs-15-6-1":
                continue
            canon_sa = it["sanskritDevanagari"]
            ns_c = norm_dev(canon_sa)
            next_it = by_sm.get((s_num, m_num + 1))

            if not allow_concordance:
                # TIER 1: Exact Kanda + Exact Sukta + Exact Mantra# m + Full Sanskrit
                # (Handles both exact closing (m) AND sealed next-mantra Sanskrit (m+1) when publisher dropped (m)!)
                if s_num in s_windows:
                    win_st, win_en = s_windows[s_num]
                    sukta_conf = f"explicit_sukta_header_{s_num}"
                else:
                    prev_s = [h for h in clean_hdrs if h[0] < s_num]
                    next_s = [h for h in clean_hdrs if h[0] > s_num]
                    win_st = prev_s[-1][1] if prev_s else 0
                    win_en = next_s[0][1] if next_s else len(k_raw)
                    sukta_conf = f"bounded_sukta_{s_num}"

                sub_tokens = [
                    t for t in all_m_tokens if win_st <= t[2] < win_en
                ]
                best_cand = None
                for ti, (v1, r1, st1, en1) in enumerate(sub_tokens):
                    if r1 or v1 != m_num:
                        continue
                    prev_en = sub_tokens[ti - 1][3] if ti > 0 else max(win_st, st1 - 450)
                    pre_chunk = k_raw[max(prev_en, st1 - 520) : st1]
                    split_pts = [0]
                    for sm in re.finditer(
                        r"(?:देवता--[^\n]+\n|सूक्त-[^\n]+\n|\n\s*\n)", pre_chunk
                    ):
                        split_pts.append(sm.end())
                    best_sim, best_skt = 0.0, ""
                    for sp in split_pts:
                        cs = strip_watermarks_lines(pre_chunk[sp:]).strip()
                        cs = re.sub(r"[\.\s।॥]+$", "", cs).strip()
                        ok, sim = verify_full_sanskrit_match(canon_sa, cs, min_full=0.72)
                        if ok and sim > best_sim:
                            best_sim, best_skt = sim, cs
                    if best_sim < 0.72:
                        continue
                    if not is_unique_in_kanda(uid, ns_c, best_skt, best_sim, all_k_ns):
                        continue

                    # Found exact Sanskrit + (m)! Now check immediately following token:
                    if ti + 1 >= len(sub_tokens):
                        continue
                    v2, r2, st2, en2 = sub_tokens[ti + 1]
                    if r2:
                        continue
                    hi_slice = None
                    if v2 == m_num and st2 - en1 <= 1800:
                        hi_slice = k_raw[en1:st2]
                    elif v2 == m_num + 1 and next_it is not None and st2 - en1 <= 1800:
                        # Publisher omitted closing (m) after Hindi; verify next mantra (m+1) Sanskrit sits right before (m+1)!
                        mid_txt = k_raw[en1:st2]
                        next_sa = next_it["sanskritDevanagari"]
                        # Split mid_txt into lines; find the tail lines that match next_sa with >= 0.80!
                        lines = [ln for ln in mid_txt.splitlines() if ln.strip()]
                        for cut in range(1, len(lines)):
                            cand_next_skt = strip_watermarks_lines("\n".join(lines[cut:])).strip()
                            cand_next_skt = re.sub(r"[\.\s।॥]+$", "", cand_next_skt).strip()
                            ok_n, sim_n = verify_full_sanskrit_match(next_sa, cand_next_skt, min_full=0.80)
                            if ok_n:
                                hi_slice = "\n".join(lines[:cut])
                                break
                    if not hi_slice:
                        continue
                    if re.search(r"(?:सूक्त|सुक्त)\s*-\s*[०-९0-9]+", hi_slice):
                        continue
                    cleaned_hi = clean_hindi_prose(hi_slice, convert_periods_to_danda=True)
                    if not strict_hindi_purity_gate(cleaned_hi, len(ns_c)):
                        continue
                    if best_cand is None or best_sim > best_cand["sanskritMatchScore"]:
                        best_cand = {
                            "translationHi": cleaned_hi,
                            "hindiSource": source_label,
                            "sourceFile": source_file,
                            "matchTier": "exact_4_axis",
                            "kandaMatched": k,
                            "suktaMatched": s_num,
                            "suktaConfirmation": sukta_conf,
                            "mantraNumMatched": m_num,
                            "sanskritMatchScore": round(best_sim, 4),
                            "matchedSanskritSnippet": best_skt[:140],
                        }
                if best_cand:
                    recovered[uid] = best_cand
            else:
                # TIER 2: Traditional Indian Concordance inside EXACT Kanda k
                # (e.g., K11 +2 sukta shift, K16.8 +3 mantra shift, K18.4.26 = 18.4.69, K13.4 Paryaya splits)
                # Requires: exact matching (m_trad) on BOTH Sanskrit and Hindi + full_sim >= 0.88 + unique in Kanda k!
                best_cand = None
                for ti in range(len(all_m_tokens) - 1):
                    v1, r1, st1, en1 = all_m_tokens[ti]
                    v2, r2, st2, en2 = all_m_tokens[ti + 1]
                    if r1 or r2 or v1 <= 0 or v1 != v2:
                        continue
                    if st2 - en1 > 1800 or st2 - en1 < 12:
                        continue
                    prev_en = all_m_tokens[ti - 1][3] if ti > 0 else max(0, st1 - 520)
                    pre_chunk = k_raw[max(prev_en, st1 - 600) : st1]
                    split_pts = [0]
                    for sm in re.finditer(
                        r"(?:देवता--[^\n]+\n|सूक्त-[^\n]+\n|\n\s*\n)", pre_chunk
                    ):
                        split_pts.append(sm.end())
                    best_sim, best_skt = 0.0, ""
                    for sp in split_pts:
                        cs = strip_watermarks_lines(pre_chunk[sp:]).strip()
                        cs = re.sub(r"[\.\s।॥]+$", "", cs).strip()
                        ok, sim = verify_full_sanskrit_match(canon_sa, cs, min_full=0.88)
                        if ok and sim > best_sim:
                            best_sim, best_skt = sim, cs
                    if best_sim < 0.88:
                        continue
                    ns_best = norm_dev(best_skt)
                    # Uniqueness check across entire Kanda k
                    ambiguous = False
                    for oid, os_n, om_n, ons in all_k_ns:
                        if oid == uid:
                            continue
                        if abs(len(ons) - len(ns_best)) > max(10, len(ns_best) * 0.15):
                            continue
                        osim = difflib.SequenceMatcher(None, ons, ns_best).ratio()
                        if osim >= best_sim - 0.015:
                            if difflib.SequenceMatcher(None, ns_c, ons).ratio() < 0.96:
                                ambiguous = True
                                break
                    if ambiguous:
                        continue
                    hi_slice = k_raw[en1:st2]
                    if re.search(r"(?:सूक्त|सुक्त)\s*-\s*[०-९0-9]+", hi_slice):
                        continue
                    cleaned_hi = clean_hindi_prose(hi_slice, convert_periods_to_danda=True)
                    if not strict_hindi_purity_gate(cleaned_hi, len(ns_c)):
                        continue
                    prev_h = [h for h in clean_hdrs if h[1] <= st1]
                    s_trad = prev_h[-1][0] if prev_h else s_num
                    conc_note = f"GRETIL {k}.{s_num}.{m_num} = पारम्परिक पाठ का० {k}, सू० {s_trad}, मं० {v1}"
                    if best_cand is None or best_sim > best_cand["sanskritMatchScore"]:
                        best_cand = {
                            "translationHi": cleaned_hi,
                            "hindiSource": f"{source_label} [{conc_note}]",
                            "sourceFile": source_file,
                            "matchTier": "traditional_edition_concordance",
                            "kandaMatched": k,
                            "suktaMatched": s_num,
                            "suktaConfirmation": conc_note,
                            "mantraNumMatched": v1,
                            "sanskritMatchScore": round(best_sim, 4),
                            "matchedSanskritSnippet": best_skt[:140],
                        }
                if best_cand:
                    recovered[uid] = best_cand
    return recovered


# ==============================================================================
# SOURCE 3: PT. HARISHARAN SIDDHANTALANKAR (ALL 20 PARTS — ONE FILE PER KANDA)
# ==============================================================================
def recover_from_harisharan(by_k, target_by_k):
    source_label = "पं० हरिशरण सिद्धान्तालंकार — अथर्ववेद भाष्य (संपूर्ण २० काण्ड)"
    recovered = {}

    for k, target_items in target_by_k.items():
        if not target_items:
            continue
        path = os.path.join(EXTRA_SRC_DIR, f"harisharan_k{k:02d}.txt")
        if not os.path.exists(path):
            continue
        k_raw = open(path, encoding="utf-8", errors="replace").read()

        for it in target_items:
            uid = it["id"]
            s_num = it["suktaNum"]
            m_num = it["mantraNum"]
            canon_sa = it["sanskritDevanagari"]
            ns_c = norm_dev(canon_sa)

            m_dev = to_dev(m_num)
            m_asc = str(m_num)
            m_pat = re.compile(rf"[।॥]\s*(?:{m_dev}|{m_asc})\s*[।॥]")
            best_cand = None
            for mm in m_pat.finditer(k_raw):
                skt_end = mm.start()
                lb = max(0, skt_end - max(220, len(canon_sa) * 2 + 120))
                pre_chunk = k_raw[lb:skt_end]
                split_pts = [0]
                for sm in re.finditer(
                    r"(?:[।॥]\s*[०-९0-9]+\s*[।॥]|छन्दः[^\n]+\n|\n\s*\n)", pre_chunk
                ):
                    split_pts.append(sm.end())

                best_skt_sim, best_skt_txt = 0.0, ""
                for sp in split_pts:
                    cand_skt = strip_watermarks_lines(pre_chunk[sp:]).strip()
                    ok, sim = verify_full_sanskrit_match(canon_sa, cand_skt, min_full=0.78)
                    if ok and sim > best_skt_sim:
                        best_skt_sim, best_skt_txt = sim, cand_skt

                if best_skt_sim < 0.78:
                    continue

                after = k_raw[mm.end() : mm.end() + 2600]
                m_bhav = re.search(r"भावार्थ\s*[-–—:]+", after)
                if not m_bhav:
                    continue
                before_bhav = after[: m_bhav.start()]
                # Strictly reject grouped multi-mantra commentary: NO other mantra marker may appear
                # either between this mantra and भावार्थ, OR between the previous भावार्थ/छन्दः and this mantra!
                other_after = False
                for om in re.finditer(r"[।॥]{1,3}\s*([०-९0-9]+)\s*[।॥]{1,3}", before_bhav):
                    ov = om.group(1).translate(DEV_TO_ASCII)
                    if ov.isdigit() and int(ov) != m_num:
                        other_after = True
                        break
                if other_after:
                    continue
                pre_block_start = max(0, mm.start() - 1200)
                pre_block = k_raw[pre_block_start : mm.start()]
                last_sep = 0
                for sep_m in re.finditer(r"(?:भावार्थ\s*[-–—:]+|छन्दः\s*[-–—:]+|सूक्तम्\s*\])", pre_block):
                    last_sep = sep_m.end()
                same_group_before = pre_block[last_sep:]
                other_before = False
                for om in re.finditer(r"[।॥]{1,3}\s*([०-९0-9]+)\s*[।॥]{1,3}", same_group_before):
                    ov = om.group(1).translate(DEV_TO_ASCII)
                    if ov.isdigit() and int(ov) != m_num:
                        other_before = True
                        break
                if other_before:
                    continue
                ctx = k_raw[
                    max(0, mm.start() - 3500) : min(len(k_raw), mm.end() + 3500)
                ]
                k_dev, s_dev = to_dev(k), to_dev(s_num)
                sukta_ok = bool(
                    re.search(rf"(?:{k_dev}|{k})\s*\.\s*(?:{s_dev}|{s_num})\s*\.", ctx)
                    or re.search(rf"(?:^|\n)\s*(?:{s_dev}|{s_num})\s*[\.\[]", ctx)
                )
                if not sukta_ok:
                    continue

                bhav_tail = after[m_bhav.end() : m_bhav.end() + 1000]
                m_stop = re.search(
                    r"(?:ऋषिः\s*[-–—:]|देवता\s*[-–—:]|छन्दः\s*[-–—:]|\[[^\]]{2,40}सूक्तम्|इति\s+[^\n]{0,30}(?:सूक्त|काण्ड)|॥\s*इति\s+|॥\s*[०-९0-9]+\s*॥)",
                    bhav_tail,
                )
                if m_stop:
                    bhav_tail = bhav_tail[: m_stop.start()]
                lines = [ln.strip() for ln in bhav_tail.splitlines() if ln.strip()]
                kept = []
                for ln in lines:
                    if WATERMARK_LINE_RE.search(ln):
                        continue
                    if re.search(r"[०-९0-9]+\.[०-९0-9]+\.[०-९0-9]+", ln):
                        continue
                    if re.match(r"^[०-९0-9]+\s*\.\s*\[", ln):
                        break
                    kept.append(ln)
                cleaned_hi = clean_hindi_prose(" ".join(kept), convert_periods_to_danda=False)
                if not strict_hindi_purity_gate(cleaned_hi, len(ns_c)):
                    continue
                if best_cand is None or best_skt_sim > best_cand["sanskritMatchScore"]:
                    best_cand = {
                        "translationHi": cleaned_hi,
                        "hindiSource": source_label,
                        "sourceFile": f"atharvaved-pt-harisharan-siddhantalankar-in-20-parts (Ath. K-{k}_djvu.txt)",
                        "matchTier": "exact_4_axis",
                        "kandaMatched": k,
                        "suktaMatched": s_num,
                        "suktaConfirmation": f"dedicated_kanda_{k}_file_with_sukta_{s_num}_header",
                        "mantraNumMatched": m_num,
                        "sanskritMatchScore": round(best_skt_sim, 4),
                        "matchedSanskritSnippet": best_skt_txt[:140],
                    }

            if best_cand:
                recovered[uid] = best_cand
    return recovered


# ==============================================================================
# SOURCE 4: VERBATIM RIGVEDA PARALLEL (>= 0.94 NORMALIZED DEVANAGARI)
# ==============================================================================
def recover_from_rigveda_verbatim(target_items_all):
    rv_entries = []
    for m in range(1, 11):
        p = os.path.join(RIGVEDA_DIR, f"mandala{m}.json")
        if not os.path.exists(p):
            continue
        for v in json.load(open(p, encoding="utf-8")):
            sa = v.get("sanskritDevanagari") or ""
            hi = (v.get("translationHi") or "").strip()
            nd = norm_dev(sa)
            if len(nd) >= 24 and hi:
                rv_entries.append((nd, v.get("verseNumber", ""), sa, hi))

    recovered = {}
    for it in target_items_all:
        uid = it["id"]
        ns = norm_dev(it["sanskritDevanagari"])
        if len(ns) < 24:
            continue
        best_r, best_rv = 0.0, None
        for nd, ref, sa, hi in rv_entries:
            if abs(len(nd) - len(ns)) > max(6, len(ns) * 0.10):
                continue
            if ns[:8] != nd[:8] and ns[-8:] != nd[-8:]:
                continue
            r = difflib.SequenceMatcher(None, ns, nd).ratio()
            if r > best_r:
                best_r = r
                best_rv = (ref, sa, hi)
        if best_rv and best_r >= 0.94:
            ref, sa, hi = best_rv
            recovered[uid] = {
                "translationHi": hi,
                "hindiSource": f"ऋग्वेद समान मन्त्र सत्यापित हिन्दी अर्थ (ऋ० {ref})",
                "sourceFile": f"src/data/rigveda (Rigveda {ref})",
                "matchTier": "verbatim_rigveda_parallel",
                "kandaMatched": it["kandaNum"],
                "suktaMatched": it["suktaNum"],
                "suktaConfirmation": f"verbatim_rigveda_parallel_{ref}",
                "mantraNumMatched": it["mantraNum"],
                "sanskritMatchScore": round(best_r, 4),
                "matchedSanskritSnippet": sa.replace("\n", " ")[:140],
            }
    return recovered


def main():
    report_path = os.path.join(DATA_DIR, "hindi-completion-report.json")
    prev_report = json.load(open(report_path, encoding="utf-8"))

    target_ids = []
    for k_obj in prev_report["perKanda"]:
        target_ids.extend(k_obj["remainingUnresolvedMantraIds"])
    target_id_set = set(target_ids)
    print(f"Loaded exact unresolved mantra IDs from completion report: {len(target_ids)}")
    assert len(target_ids) == 469, f"Expected 469 unresolved IDs, got {len(target_ids)}"

    by_k_orig = {}
    for k in range(1, 21):
        by_k_orig[k] = json.load(
            open(os.path.join(DATA_DIR, f"kanda-{k:02d}.json"), encoding="utf-8")
        )
    by_k = copy.deepcopy(by_k_orig)
    all_mantras = [v for k in range(1, 21) for v in by_k[k]]

    target_by_k = collections.defaultdict(list)
    target_items_all = []
    for v in all_mantras:
        if v["id"] in target_id_set:
            assert v["hindiStatus"] == "unresolved", f"{v['id']} is not unresolved!"
            target_by_k[v["kandaNum"]].append(v)
            target_items_all.append(v)

    assert len(target_items_all) == 469

    # TIER 1: Exact 4-Axis Match (Exact Kanda + Exact Sukta + Exact Mantra# + Full Sanskrit)
    print("\n--- TIER 1: EXACT 4-AXIS MATCHING (Kanda + Sukta + Exact Mantra# + Full Sanskrit) ---")
    t1_shr05 = recover_from_shriram(
        os.path.join(EXTRA_SRC_DIR, "shriram_complete_6mb.txt"),
        "युग निर्माण योजना, गायत्री तपोभूमि मथुरा (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, २००५)",
        "all-veda-by-Pt-Sri-Ram-Sharma-Acharya (Atharvaved by Sri Ram Sharma Acharya [Sanskrit-Hindi]_djvu.txt)",
        by_k,
        target_by_k,
        max_kanda=20,
        allow_concordance=False,
    )
    print(f"  Tier 1A (Shriram Sharma 2005):           {len(t1_shr05)}")

    t1_shrbv = recover_from_shriram(
        os.path.join(EXTRA_SRC_DIR, "shriram_brahmavarchas_p1.txt"),
        "ब्रह्मवर्चस, हरिद्वार (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, भाग १)",
        "rUgs_atharva-veda-samhita-saral-hindi-bhavartha-sahit-part-1 (Brahma Varchas, Haridwar_djvu.txt)",
        by_k,
        {k: v for k, v in target_by_k.items() if k <= 10},
        max_kanda=10,
        allow_concordance=False,
    )
    print(f"  Tier 1B (Shriram Sharma Brahma Varchas): {len(t1_shrbv)}")

    t1_ganga = recover_from_ganga_sahay(
        os.path.join(EXTRA_SRC_DIR, "atharvaveda_ebook_4mb.txt"),
        by_k,
        target_by_k,
        allow_concordance=False,
    )
    print(f"  Tier 1C (Dr. Ganga Sahay Sharma 2015):   {len(t1_ganga)}")

    t1_hari = recover_from_harisharan(by_k, target_by_k)
    print(f"  Tier 1D (Pt. Harisharan Siddhantalankar):{len(t1_hari)}")

    t1_rv = recover_from_rigveda_verbatim(target_items_all)
    print(f"  Tier 1E (Verbatim Rigveda Parallel):     {len(t1_rv)}")

    # Compute remaining unresolved after Tier 1 for Tier 2 concordance lookup
    tier1_union = set(t1_shr05) | set(t1_shrbv) | set(t1_ganga) | set(t1_hari) | set(t1_rv)
    rem_after_t1_by_k = collections.defaultdict(list)
    for v in target_items_all:
        if v["id"] not in tier1_union:
            rem_after_t1_by_k[v["kandaNum"]].append(v)

    print(
        f"\n--- TIER 2: TRADITIONAL EDITION CONCORDANCE (Exact Kanda + Unique >=0.88 Full Sanskrit + Matching m_trad) ---"
    )
    print(f"  Candidates remaining for Tier 2 check: {sum(len(x) for x in rem_after_t1_by_k.values())}")
    t2_shr05 = recover_from_shriram(
        os.path.join(EXTRA_SRC_DIR, "shriram_complete_6mb.txt"),
        "युग निर्माण योजना, गायत्री तपोभूमि मथुरा (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, २००५)",
        "all-veda-by-Pt-Sri-Ram-Sharma-Acharya (Atharvaved by Sri Ram Sharma Acharya [Sanskrit-Hindi]_djvu.txt)",
        by_k,
        rem_after_t1_by_k,
        max_kanda=20,
        allow_concordance=True,
    )
    print(f"  Tier 2A (Shriram Sharma 2005 concordance): {len(t2_shr05)}")

    t2_ganga = recover_from_ganga_sahay(
        os.path.join(EXTRA_SRC_DIR, "atharvaveda_ebook_4mb.txt"),
        by_k,
        rem_after_t1_by_k,
        allow_concordance=True,
    )
    print(f"  Tier 2B (Dr. Ganga Sahay 2015 concordance):{len(t2_ganga)}")

    # Index all 5,463 existing verified Hindi meanings for global cross-mantra anti-duplication
    norm_hi_to_ns = collections.defaultdict(list)
    for v in all_mantras:
        if v.get("hindiStatus") == "verified":
            nh = re.sub(r"[\s।॥,!?;:\-\(\)]+", "", v["translationHi"])
            norm_hi_to_ns[nh].append(norm_dev(v["sanskritDevanagari"]))

    priority_sources = [
        ("shriram_2005", t1_shr05),
        ("shriram_brahmavarchas", t1_shrbv),
        ("ganga_sahay_2015", t1_ganga),
        ("harisharan_siddhantalankar", t1_hari),
        ("rigveda_verbatim_parallel", t1_rv),
        ("shriram_2005_concordance", t2_shr05),
        ("ganga_sahay_2015_concordance", t2_ganga),
    ]

    newly_recovered_evidence = []
    recovered_by_tag = collections.Counter()

    for v in target_items_all:
        uid = v["id"]
        ns = norm_dev(v["sanskritDevanagari"])
        chosen = None
        chosen_tag = None

        for tag, src_map in priority_sources:
            if uid not in src_map:
                continue
            cand = src_map[uid]
            nh = re.sub(r"[\s।॥,!?;:\-\(\)]+", "", cand["translationHi"])
            if not nh:
                continue
            dup_conflict = False
            for existing_ns in norm_hi_to_ns.get(nh, []):
                sim = difflib.SequenceMatcher(None, ns[:60], existing_ns[:60]).ratio()
                if sim < 0.80:
                    dup_conflict = True
                    break
            if not dup_conflict:
                chosen = cand
                chosen_tag = tag
                norm_hi_to_ns[nh].append(ns)
                break

        if chosen:
            v["translationHi"] = chosen["translationHi"]
            v["hindiStatus"] = "verified"
            v["hindiSource"] = chosen["hindiSource"]
            recovered_by_tag[chosen_tag] += 1
            newly_recovered_evidence.append(
                {
                    "id": uid,
                    "verseNumber": v["verseNumber"],
                    "kandaNum": v["kandaNum"],
                    "suktaNum": v["suktaNum"],
                    "mantraNum": v["mantraNum"],
                    "matchTier": chosen["matchTier"],
                    "sourceTag": chosen_tag,
                    "hindiSource": chosen["hindiSource"],
                    "sourceFile": chosen["sourceFile"],
                    "suktaConfirmation": chosen["suktaConfirmation"],
                    "mantraNumMatchedInSource": chosen["mantraNumMatched"],
                    "sanskritMatchScore": chosen["sanskritMatchScore"],
                    "matchedSanskritSnippet": chosen["matchedSanskritSnippet"],
                    "recoveredHindiPreview": chosen["translationHi"][:180],
                }
            )

    # STRICT BYTE-FOR-BYTE PRESERVATION INVARIANT CHECK
    prev_verified_checked = 0
    for k in range(1, 21):
        o_list = by_k_orig[k]
        n_list = by_k[k]
        assert len(o_list) == len(n_list)
        for o_v, n_v in zip(o_list, n_list):
            assert o_v["id"] == n_v["id"]
            assert o_v["sanskritDevanagari"] == n_v["sanskritDevanagari"]
            assert o_v["sanskritTransliteration"] == n_v["sanskritTransliteration"]
            assert o_v["padapatha"] == n_v["padapatha"]
            if o_v["id"] not in target_id_set:
                assert o_v == n_v, f"Non-target entry modified: {o_v['id']}"
                if o_v["hindiStatus"] == "verified":
                    prev_verified_checked += 1

    assert prev_verified_checked == 5463, f"Expected 5463 locked verified Hindi, got {prev_verified_checked}"
    print(
        f"\nSTRICT INVARIANT CHECK PASSED: All 5,932 Sanskrit texts and all {prev_verified_checked} previously verified Hindi meanings are 100% byte-for-byte unchanged."
    )

    kanda_index = []
    per_kanda_report = []
    totals = collections.Counter()

    print("\n=== UPDATED PER-KANDA SUMMARY (TARGETED 469 RECOVERY) ===")
    for k in range(1, 21):
        items = by_k[k]
        orig_items = by_k_orig[k]
        suktas = sorted({v["suktaNum"] for v in items})
        pp_v = sum(1 for v in items if v["padapathaStatus"] == "verified")
        pp_u = len(items) - pp_v
        prev_hi_v = sum(1 for v in orig_items if v["hindiStatus"] == "verified")
        hi_v = sum(1 for v in items if v["hindiStatus"] == "verified")
        newly_k = hi_v - prev_hi_v
        hi_u = len(items) - hi_v
        en_v = sum(1 for v in items if v.get("translation"))

        hi_ch = sum(1 for v in items if "चौखम्बा" in v.get("hindiSource", ""))
        hi_sat = sum(1 for v in items if "सातवलेकर" in v.get("hindiSource", ""))
        hi_shr = sum(1 for v in items if "श्रीराम शर्मा" in v.get("hindiSource", ""))
        hi_ganga = sum(1 for v in items if "गंगा सहाय शर्मा" in v.get("hindiSource", ""))
        hi_hari = sum(1 for v in items if "हरिशरण सिद्धान्तालंकार" in v.get("hindiSource", ""))
        hi_rv = sum(1 for v in items if "ऋग्वेद" in v.get("hindiSource", ""))

        totals["suktas"] += len(suktas)
        totals["mantras"] += len(items)
        totals["pp_v"] += pp_v
        totals["pp_u"] += pp_u
        totals["prev_hi_v"] += prev_hi_v
        totals["newly_hi_v"] += newly_k
        totals["hi_v"] += hi_v
        totals["hi_u"] += hi_u
        totals["en_v"] += en_v
        totals["hi_ch"] += hi_ch
        totals["hi_sat"] += hi_sat
        totals["hi_shr"] += hi_shr
        totals["hi_ganga"] += hi_ganga
        totals["hi_hari"] += hi_hari
        totals["hi_rv"] += hi_rv

        with open(os.path.join(DATA_DIR, f"kanda-{k:02d}.json"), "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, separators=(",", ":"))

        t_en, t_hi, d_en, d_hi = bav.KANDA_TITLES[k]
        k_meta = {
            "kandaNumber": k,
            "file": f"kanda-{k:02d}.json",
            "titleEn": t_en,
            "titleHi": t_hi,
            "descriptionEn": d_en,
            "descriptionHi": d_hi,
            "suktaCount": len(suktas),
            "mantraCount": len(items),
            "verifiedSanskritCount": len(items),
            "verifiedPadapathaCount": pp_v,
            "unresolvedPadapathaCount": pp_u,
            "previouslyVerifiedHindiCount": prev_hi_v,
            "newlyRecoveredInPass2Count": newly_k,
            "verifiedHindiCount": hi_v,
            "chaukhambaHindiCount": hi_ch,
            "satvalekarHindiCount": hi_sat,
            "shriramSharmaHindiCount": hi_shr,
            "gangaSahaySharmaHindiCount": hi_ganga,
            "harisharanSiddhantalankarHindiCount": hi_hari,
            "rigvedaParallelHindiCount": hi_rv,
            "unresolvedHindiCount": hi_u,
            "verifiedEnglishCount": en_v,
        }
        kanda_index.append(k_meta)
        per_kanda_report.append(
            {
                **k_meta,
                "remainingUnresolvedMantraIds": [
                    v["id"] for v in items if v["hindiStatus"] == "unresolved"
                ],
            }
        )
        prev_unres_k = len(target_by_k[k])
        print(
            f"K{k:02d}: mantras={len(items):4d} | target_unres={prev_unres_k:2d} | recovered=+{newly_k:2d} => verified_HI={hi_v:4d} ({100*hi_v/len(items):5.1f}%) | remaining_unres={hi_u:2d}"
        )

    index_payload = {
        "samhita": "shaunaka",
        "titleEn": "Atharvaveda — Śaunaka Saṁhitā",
        "titleHi": "अथर्ववेद — शौनक संहिता",
        "totalKandas": 20,
        "totalSuktas": totals["suktas"],
        "totalMantras": totals["mantras"],
        "verifiedSanskritCount": totals["mantras"],
        "verifiedPadapathaCount": totals["pp_v"],
        "unresolvedPadapathaCount": totals["pp_u"],
        "verifiedHindiCount": totals["hi_v"],
        "chaukhambaHindiCount": totals["hi_ch"],
        "satvalekarHindiCount": totals["hi_sat"],
        "shriramSharmaHindiCount": totals["hi_shr"],
        "gangaSahaySharmaHindiCount": totals["hi_ganga"],
        "harisharanSiddhantalankarHindiCount": totals["hi_hari"],
        "rigvedaParallelHindiCount": totals["hi_rv"],
        "unresolvedHindiCount": totals["hi_u"],
        "verifiedEnglishCount": totals["en_v"],
        "sources": {
            "sanskritPrimary": "GRETIL Critical Edition (Roth & Whitney 1856 / Vishva Bandhu Hoshiarpur 1960–1964) cross-verified with DharmicData Śaunaka Devanagari & Sūkta Anukramaṇī",
            "padapathaPrimary": "Digital Corpus of Sanskrit (DCS, Oliver Hellwig, Atharvaveda Śaunaka), Verbatim Ṛgveda Śākalya Padapāṭha (parallel mantras), & Chaukhamba Vidya Bhavan printed Padapāṭha",
            "hindiPrimary": "1. Chaukhamba Vidya Bhavan (Pt. Ramswaroop Sharma Gaud, Vidyabhawan Prachyavidya Granthamala 18, Vols. 1–8); 2. Swadhyaya Mandal, Pardi (Pt. Shripad Damodar Satvalekar — Atharvaveda Ka Subodh Bhashya, Parts 1–4); 3. Sanskriti Sansthan Bareilly / Yug Nirman Yojana Mathura / Brahma Varchas Haridwar (Pt. Shriram Sharma Acharya — Atharvaveda Samhita Hindi Bhashya); 4. Sanskrit Sahitya Prakashan, New Delhi (Dr. Ganga Sahay Sharma — Atharvaveda Samhita, 2015); 5. Pt. Harisharan Siddhantalankar (Atharvaveda Bhashya, 20 Parts); 6. Verbatim Ṛgveda parallel mantras; unverified entries explicitly marked unresolved",
        },
        "kandas": kanda_index,
    }

    with open(os.path.join(DATA_DIR, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index_payload, f, ensure_ascii=False, indent=2)

    master_bundle = {
        "metadata": index_payload,
        "mantras": all_mantras,
    }
    with open(
        os.path.join(DATA_DIR, "master-shaunaka-samhita.json"), "w", encoding="utf-8"
    ) as f:
        json.dump(master_bundle, f, ensure_ascii=False, separators=(",", ":"))

    completion_report = {
        "summary": {
            "totalKandas": 20,
            "totalSuktas": totals["suktas"],
            "totalMantras": totals["mantras"],
            "verifiedSanskritPreserved": totals["mantras"],
            "previouslyVerifiedHindiPreserved": totals["prev_hi_v"],
            "targetUnresolvedAttempted": 469,
            "newlyRecoveredFrom469Count": totals["newly_hi_v"],
            "newlyRecoveredBreakdown": {
                "shriramSharmaYugNirman2005_exact4Axis": recovered_by_tag["shriram_2005"],
                "shriramSharmaBrahmaVarchas_exact4Axis": recovered_by_tag["shriram_brahmavarchas"],
                "gangaSahaySharma2015_exact4Axis": recovered_by_tag["ganga_sahay_2015"],
                "harisharanSiddhantalankar_exact4Axis": recovered_by_tag["harisharan_siddhantalankar"],
                "verbatimRigvedaParallel": recovered_by_tag["rigveda_verbatim_parallel"],
                "shriramSharmaYugNirman2005_traditionalConcordance": recovered_by_tag["shriram_2005_concordance"],
                "gangaSahaySharma2015_traditionalConcordance": recovered_by_tag["ganga_sahay_2015_concordance"],
            },
            "totalVerifiedHindiCount": totals["hi_v"],
            "totalVerifiedHindiPercentage": round(
                100.0 * totals["hi_v"] / totals["mantras"], 2
            ),
            "totalVerifiedBySource": {
                "chaukhambaVidyaBhavan": totals["hi_ch"],
                "satvalekarSubodhBhashya": totals["hi_sat"],
                "shriramSharmaAcharyaAllEditions": totals["hi_shr"],
                "gangaSahaySharma2015": totals["hi_ganga"],
                "harisharanSiddhantalankar": totals["hi_hari"],
                "verbatimRigvedaParallel": totals["hi_rv"],
            },
            "remainingUnresolvedHindiCount": totals["hi_u"],
            "remainingUnresolvedPercentage": round(
                100.0 * totals["hi_u"] / totals["mantras"], 2
            ),
        },
        "newlyRecoveredEntriesWithEvidence": newly_recovered_evidence,
        "perKanda": per_kanda_report,
    }
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(completion_report, f, ensure_ascii=False, indent=2)

    print(
        f"\n=== TARGETED 469 RECOVERY SUMMARY ===\n"
        f"  Target Unresolved Entries Attempted: 469\n"
        f"  Newly Recovered & Verified:         +{totals['newly_hi_v']} "
        f"[Shriram05={recovered_by_tag['shriram_2005']}, "
        f"ShriramBV={recovered_by_tag['shriram_brahmavarchas']}, "
        f"Ganga15={recovered_by_tag['ganga_sahay_2015']}, "
        f"Harisharan={recovered_by_tag['harisharan_siddhantalankar']}, "
        f"RV={recovered_by_tag['rigveda_verbatim_parallel']}, "
        f"Shriram05_Conc={recovered_by_tag['shriram_2005_concordance']}, "
        f"Ganga15_Conc={recovered_by_tag['ganga_sahay_2015_concordance']}]\n"
        f"  Remaining Unresolved:                {totals['hi_u']} / 5932 ({100*totals['hi_u']/5932:.2f}%)\n"
        f"  Total Verified Hindi Now:            {totals['hi_v']} / 5932 ({100*totals['hi_v']/5932:.2f}%)"
    )


if __name__ == "__main__":
    main()
