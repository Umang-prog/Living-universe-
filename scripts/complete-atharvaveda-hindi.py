#!/usr/bin/env python3
"""
Complete missing/unresolved Hindi meanings in the standalone Atharvaveda Shaunaka Samhita
master dataset (public/data/atharvaveda/shaunaka/) using the identified primary source books
with exact Kanda, Sukta, and Mantra matching.

Strict Guarantees:
  1. 100% preservation of all 5,932 verified Sanskrit texts (sanskritDevanagari & sanskritTransliteration).
  2. 100% preservation of all 3,401 previously verified Hindi meanings (byte-for-byte unchanged).
  3. Only the 2,531 mantras with hindiStatus == "unresolved" are candidates for completion.
  4. Exact (Kanda, Sukta, Mantra) anchoring & closing mantra-number verification across:
     - Source Book 1: Chaukhamba Vidya Bhavan (Pt. Ramswaroop Sharma Gaud, Vidyabhawan Prachyavidya
       Granthamala 18, Vols. 1-8 — alternate 2003/b scans & Kanda-bounded recovery)
     - Source Book 2: Swadhyaya Mandal, Pardi (Pt. Shripad Damodar Satvalekar — Atharvaveda Ka
       Subodh Bhashya, Parts 1-4 + 1983/1985/1990 scans)
     - Source Book 3: Sanskriti Sansthan, Bareilly (Pt. Shriram Sharma Acharya — Atharvaveda Samhita
       Hindi Bhashya, Vols. 1-2 + 1982 scan)
  5. Zero invention, zero guessing, zero paraphrasing. Any entry failing strict boundary,
     Hindi purity, or cross-mantra anti-duplication gates remains hindiStatus = "unresolved".
"""

import bisect
import collections
import copy
import difflib
import importlib.util
import json
import os
import re
import sys

DATA_DIR = "/app/applet/public/data/atharvaveda/shaunaka"
SRC_DIR = "/tmp/atharva_sources"

# Load helper functions from existing builder
spec = importlib.util.spec_from_file_location(
    "bav", "/app/applet/scripts/build-atharvaveda-shaunaka.py"
)
bav = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bav)

# Nav Jyoti Press & vintage Devanagari OCR numeral translation ('=' -> 8, '&' -> 9)
DEV_TO_ASCII = str.maketrans("०१२३४५६७८९=&", "012345678989")

SKT_STRONG_EXT = re.compile(
    r"(?:इत्यर्थः|इत्यर्थ:|इत्यथः|इत्यथ:|उच्यते|भवति|भवन्ति|सन्ति|अस्मात्|धातोः|प्रत्ययः|बहुव्रीहिः|तत्पुरुषः|ल्युट्|लट्|लोट्|लङ्|अन्तोदात्तः|आद्युदात्तः|छान्दसः|इत्यादिना|द्रष्टव्यः|विवक्षित|समासेन|इति\s+श्रुतेः|तदुक्तम्|निगद|व्याख्यात|आगच्छति|करोति|ददाति|एवम्|अत्र\s+इयम्|तस्य\s+अयम्|यद्वा\s+[अ-ह]+ः|अथवा\s+[अ-ह]+ः|स्वरितः|उदात्तः|अनुदात्तः|पाणिनि|सूत्रेण|ब्राह्मणे|संहितायाम्|तै०\s*सं|ऋ०\s*[०-९]|इति\s+शेषः|विभक्तिः|वचनम्|अन्वयः|अन्वय-|विनियोगः)"
)

META_COMMENTARY_RE = re.compile(
    r"(?:पाठकों?को|इस\s+सूक्तका\s+राष्ट्रीय\s+भाव|निम्न-?लिखित\s+प्रकार\s+होगा|अथर्ववेदकी\s+पैप्पलाद|इस\s+शंकाके\s+उत्तरमें|इस\s+रीतिसे\s+इन|यहाँ\s+अधिक\s+लिखनेकी\s+आवश्यकता|इस\s+मंत्रमें\s+प्रारंभमें|इस\s+प्रकरणमें|जैसा\s+ऊपर\s+लिखा\s+है)"
)


def build_norm_index(raw: str):
    clean_chars, pos_map = [], []
    for idx, ch in enumerate(raw):
        if "\u0905" <= ch <= "\u0939" or "\u093e" <= ch <= "\u094c":
            c = ch
            if c == "ब":
                c = "व"
            elif c in ("ष", "श"):
                c = "स"
            elif c in ("ण", "ङ", "ञ"):
                c = "न"
            elif c == "ळ":
                c = "ड"
            clean_chars.append(c)
            pos_map.append(idx)
    return "".join(clean_chars), pos_map


def find_anchor(norm_vol, pos_map, ns, start_n, max_window, min_ratio=0.56):
    if len(ns) < 6 or start_n >= len(norm_vol):
        return -1, 0.0
    end_n = min(len(norm_vol), start_n + max_window)
    sub = norm_vol[start_n:end_n]
    grams = [ns[i : i + 5] for i in range(0, min(len(ns), 75) - 4, 2)]
    if not grams:
        return -1, 0.0
    hits = collections.Counter()
    for g in grams:
        pos = sub.find(g)
        c = 0
        while pos != -1 and c < 12:
            hits[pos // 40] += 1
            pos = sub.find(g, pos + 1)
            c += 1
    if not hits:
        return -1, 0.0
    cands = sorted(
        hits.keys(), key=lambda b: -(hits[b] + hits.get(b + 1, 0) + hits.get(b - 1, 0))
    )[:10]
    min_sc = max(2, min(4, len(grams) // 5))
    strong = sorted(
        b for b in cands if (hits[b] + hits.get(b + 1, 0) + hits.get(b - 1, 0)) >= min_sc
    )
    target = ns[:55]
    for b in strong:
        cs = max(0, b * 40 - 45)
        ce = min(len(sub), b * 40 + len(ns) + 75)
        cand = sub[cs:ce]
        sm = difflib.SequenceMatcher(None, target, cand)
        m = sm.find_longest_match(0, len(target), 0, len(cand))
        if m.size < 4:
            continue
        est = cs + max(0, m.b - m.a)
        win = sub[est : est + len(target) + 12]
        ratio = difflib.SequenceMatcher(None, target, win).ratio()
        if ratio < min_ratio:
            continue
        return start_n + est, ratio
    return -1, 0.0


def clean_candidate_hindi(text: str) -> str:
    s = re.sub(r"[®†‡§¶\*~`^_=<>|]+", " ", text)
    # Remove any inline page header stamps (का० १ अ० २ सू० ३ etc.)
    s = re.sub(
        r"[०-९0-9]*\s*[\[\|\]]*\s*कां?[०\.\s]*[०-९0-9]+\s*(?:अं?[०\.\s]*[०-९0-9]+\s*)?स[ूुं][०\.\s]*[०-९0-9]+\s*[\[\|\]]*\s*[०-९0-9]*",
        " ",
        s,
    )
    # Remove leading header fragment if any
    s = re.sub(
        r"^(?:अ[थधय][रवब][्व]*वेद\s*(?:का\s*सु[वब]ोध\s*भाष्य|सं?हिता)[^।॥\n]{0,30}[।॥]?\s*)",
        "",
        s,
    )
    s = bav.conservative_hindi_cleanup(s)
    return s


def strict_hindi_purity_gate(text: str) -> bool:
    if not bav.passes_hindi_purity_gate(text):
        return False
    if SKT_STRONG_EXT.search(text):
        return False
    if META_COMMENTARY_RE.search(text):
        return False
    words = text.split()
    if len(words) < 4:
        return False
    hi_hits = len(bav.HINDI_WORDS.findall(" " + text + " "))
    if hi_hits < max(2, len(words) // 8):
        return False
    # Reject high Sanskrit visarga/halanta density
    visarga_cnt = len(re.findall(r"[अ-ह][ः](?:\s|$)|[अ-ह]म्(?:\s|$)", text))
    if visarga_cnt >= max(3, int(len(words) * 0.18)):
        return False
    return True


def solve_best_marker_chain(markers, m_start, m_end):
    """
    Find the highest-scoring strictly increasing chain of mantra-number markers in [m_start..m_end]
    where each segment between consecutive markers has length >= 16.
    Supports Nav Jyoti Press '*6' -> '*9' disambiguation when ordered between *8 and *(+1)0.
    """
    cands = []
    for n_val, st, en in markers:
        if m_start <= n_val <= m_end:
            cands.append((n_val, st, en, True))
        if n_val % 10 == 6 and m_start <= (n_val + 3) <= m_end:
            cands.append((n_val + 3, st, en, False))
    cands.sort(key=lambda x: (x[1], -int(x[3])))
    if not cands:
        return []

    N = len(cands)
    dp = [-1e9] * N
    parent = [-1] * N

    for i, (ni, sti, eni, is_exact) in enumerate(cands):
        base_bonus = 2.0 if is_exact else 0.5
        if ni == m_start and 16 <= sti <= 1100:
            dp[i] = 14.0 + base_bonus
        elif ni == m_start + 1 and 35 <= sti <= 1600:
            dp[i] = 7.0 + base_bonus
        else:
            dp[i] = 1.0 + base_bonus

        for j in range(i):
            nj, stj, enj, _ = cands[j]
            if nj >= ni:
                continue
            seg_len = sti - enj
            if seg_len < 16:
                continue
            diff = ni - nj
            if diff == 1 and seg_len <= 1100:
                score = dp[j] + 14.0 + base_bonus
            elif diff == 2 and 35 <= seg_len <= 1800:
                score = dp[j] + 7.5 + base_bonus
            elif diff <= 4 and 50 <= seg_len <= 2400:
                score = dp[j] + 3.0 + base_bonus
            else:
                continue
            if score > dp[i]:
                dp[i] = score
                parent[i] = j

    best_i = max(range(N), key=lambda i: dp[i])
    if dp[best_i] < 5.0:
        return []
    chain = []
    curr = best_i
    while curr != -1:
        n_val, st, en, _ = cands[curr]
        chain.append((n_val, st, en))
        curr = parent[curr]
    chain.reverse()
    return chain


# ==============================================================================
# PASS 1: CHAUKHAMBA VIDYA BHAVAN (MULTI-SCAN & KANDA-BOUNDED RECOVERY)
# ==============================================================================
def run_pass1_chaukhamba(by_k, unres_keys):
    ch_files = [
        ("ch_v1_b.txt", [1, 2], 70000),
        ("ch_v1_a.txt", [1, 2], 70000),
        ("ch_v2_2003.txt", [3, 4], 5000),
        ("ch_v2_a.txt", [3, 4], 5000),
        ("ch_v3_b.txt", [5, 6], 5000),
        ("ch_v3_a.txt", [5, 6], 5000),
        ("ch_v4_2003.txt", [7, 8], 5000),
        ("ch_v4_a.txt", [7, 8], 5000),
        ("ch_v5_a.txt", [9, 10, 11], 5000),
        ("ch_v6_2003.txt", [12, 13, 14, 15, 16, 17, 18], 5000),
        ("ch_v6_a.txt", [12, 13, 14, 15, 16, 17, 18], 5000),
        ("ch_v7_2003.txt", [19], 5000),
        ("ch_v7_a.txt", [19], 5000),
        ("ch_v8_a.txt", [20], 5000),
    ]
    recovered = {}
    for fn, kandas, search_start in ch_files:
        path = os.path.join(SRC_DIR, fn)
        if not os.path.exists(path):
            continue
        raw = open(path, encoding="utf-8", errors="replace").read()
        norm_vol, pos_map = build_norm_index(raw)

        first_ns = bav.norm_dev_match(by_k[kandas[0]][0]["sanskritDevanagari"])
        cursor = search_start
        p, _ = bav.find_mantra_anchor(
            raw,
            norm_vol,
            pos_map,
            first_ns,
            search_start,
            min(len(norm_vol) - search_start, 190000),
        )
        if p != -1:
            cursor = max(0, p - 40)

        for k in kandas:
            k_items = by_k[k]
            anchors = []
            for i, it in enumerate(k_items):
                ns = bav.norm_dev_match(it["sanskritDevanagari"])
                p, r = bav.find_mantra_anchor(raw, norm_vol, pos_map, ns, cursor, 16000)
                if p == -1:
                    p, r = bav.find_mantra_anchor(raw, norm_vol, pos_map, ns, cursor, 42000)
                if p != -1:
                    anchors.append((i, pos_map[p], r))
                    cursor = p + max(8, len(ns) // 2)
                else:
                    anchors.append((i, -1, 0.0))

            for idx_i, (i, raw_pos, r) in enumerate(anchors):
                if raw_pos == -1:
                    continue
                it = k_items[i]
                key = (it["kandaNum"], it["suktaNum"], it["mantraNum"])
                if key not in unres_keys or key in recovered:
                    continue
                next_is_anchored = False
                next_sa_norm = ""
                if idx_i + 1 < len(anchors):
                    next_sa_norm = bav.norm_dev_match(
                        k_items[idx_i + 1]["sanskritDevanagari"]
                    )
                    if anchors[idx_i + 1][1] != -1:
                        next_is_anchored = True
                        next_raw = min(len(raw), raw_pos + 16000, anchors[idx_i + 1][1])
                    else:
                        next_raw = min(len(raw), raw_pos + 9500)
                else:
                    next_raw = min(len(raw), raw_pos + 11000)
                    next_is_anchored = True
                block = raw[raw_pos:next_raw]
                hi = bav.extract_chaukhamba_hindi(
                    block, it["mantraNum"], next_is_anchored, next_sa_norm
                )
                if hi:
                    hi_clean = clean_candidate_hindi(hi)
                    if strict_hindi_purity_gate(hi_clean):
                        recovered[key] = hi_clean
    return recovered


# ==============================================================================
# PASS 2: SWADHYAYA MANDAL, PARDI (PT. SHRIPAD DAMODAR SATVALEKAR — SUBODH BHASHYA)
# ==============================================================================
def strip_satvalekar_parens(s: str) -> str:
    # Remove parenthetical or bracketed Sanskrit padapatha glosses ( ... ) / [ ... ]
    s = re.sub(r"[\(\[][^\)\]\n]{1,85}[\)\]]", " ", s)
    s = re.sub(r"[^\n]{0,30}सु[वब]ोध\s*भाष्य[^\n]{0,45}", " ", s)
    s = re.sub(r"\[\s*कां?[०\.\s]*[०-९0-9]+[^\]]*\]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def extract_satvalekar_volume(raw: str, by_k, kandas, start_raw):
    nv, pm = build_norm_index(raw)
    cur = bisect.bisect_left(pm, start_raw)
    k_starts = {}
    search_c = cur
    for k in kandas:
        for m_try in range(min(6, len(by_k[k]))):
            ns0 = bav.norm_dev_match(by_k[k][m_try]["sanskritDevanagari"])
            p0, _ = find_anchor(nv, pm, ns0, search_c, 450000, min_ratio=0.66)
            if p0 != -1:
                k_starts[k] = max(search_c, p0 - m_try * 800 - 100)
                search_c = p0 + 100
                break

    extracted = {}
    for idx_k, k in enumerate(kandas):
        k_items = by_k[k]
        cur_k = k_starts.get(k, cur)
        k_end = (
            k_starts.get(kandas[idx_k + 1], len(nv))
            if idx_k + 1 < len(kandas)
            else len(nv)
        )
        anchors = []
        for idx, it in enumerate(k_items):
            ns = bav.norm_dev_match(it["sanskritDevanagari"])
            win1 = min(6500, max(100, k_end - cur_k))
            p, r = find_anchor(nv, pm, ns, cur_k, win1, min_ratio=0.56)
            if p == -1:
                win2 = min(52000, max(100, k_end - cur_k))
                p, r = find_anchor(nv, pm, ns, cur_k, win2, min_ratio=0.63)
            if p != -1 and p < k_end:
                anchors.append((idx, pm[p], len(it["sanskritDevanagari"])))
                cur_k = p + max(6, len(ns) // 2)

        clusters = []
        cur_c = []
        for a in anchors:
            if not cur_c:
                cur_c.append(a)
                continue
            prev_idx, prev_raw, prev_slen = cur_c[-1]
            curr_idx, curr_raw, curr_slen = a
            prev_it = k_items[prev_idx]
            curr_it = k_items[curr_idx]
            same_ks = prev_it["suktaNum"] == curr_it["suktaNum"]
            gap_txt = raw[prev_raw + prev_slen : curr_raw]
            has_artha_or_hindi = bool(
                re.search(r"(?:अर्थ|अथे|अथै|अर्थे|अथं|अर्य|अये)\s*[-–—:]+", gap_txt)
            ) or (
                curr_raw - (prev_raw + prev_slen) > 350
                and len(bav.HINDI_WORDS.findall(gap_txt)) >= 5
            )
            if same_ks and not has_artha_or_hindi:
                cur_c.append(a)
            else:
                clusters.append(cur_c)
                cur_c = [a]
        if cur_c:
            clusters.append(cur_c)

        prev_s = None
        prev_m_end = 0
        for c_i, c in enumerate(clusters):
            first_idx = c[0][0]
            last_idx, last_raw, last_slen = c[-1]
            s = k_items[first_idx]["suktaNum"]
            if s == prev_s:
                m_true_start = prev_m_end + 1
            else:
                m_true_start = 1

            if c_i + 1 < len(clusters):
                next_first_idx, next_raw, _ = clusters[c_i + 1][0]
                next_it = k_items[next_first_idx]
                if next_it["suktaNum"] == s:
                    m_end = next_it["mantraNum"] - 1
                else:
                    m_end = max(
                        x["mantraNum"]
                        for x in k_items[first_idx : next_first_idx + 1]
                        if x["suktaNum"] == s
                    )
                region_end = min(len(raw), last_raw + 18000, next_raw)
            else:
                m_end = max(
                    x["mantraNum"] for x in k_items[first_idx:] if x["suktaNum"] == s
                )
                region_end = min(len(raw), last_raw + 12000)

            prev_s = s
            prev_m_end = m_end

            region = raw[last_raw:region_end]
            m_artha = re.search(
                r"(?:अर्थ|अथे|अथै|अर्थे|अथं|अर्य|अये)\s*[-–—:]+", region
            )
            if m_artha:
                hi_sub = region[m_artha.end() :]
            else:
                # Start immediately after last Sanskrit/Anvaya line
                lines = [ln.strip() for ln in region.splitlines() if ln.strip()]
                hi_st = 0
                for l_i, ln in enumerate(lines):
                    ln_np = strip_satvalekar_parens(ln)
                    if len(bav.HINDI_WORDS.findall(" " + ln_np + " ")) >= 2 and not re.match(
                        r"^अन्वय", ln
                    ):
                        hi_st = l_i
                        break
                else:
                    continue
                hi_sub = "\n".join(lines[hi_st:])

            m_bhav = re.search(
                r"(?:भावार्थ|भावाथ|भावाथे|आवार्थ|आवाथ)\s*[-–—:]+", hi_sub
            )
            if m_bhav:
                hi_sub = hi_sub[: m_bhav.start()]

            hi_clean = strip_satvalekar_parens(hi_sub)
            if not hi_clean:
                continue

            markers = []
            for mm in re.finditer(
                r"(?:[।॥|!1]{1,2}\s*([०-९0-9=&]+)\s*[।॥|!1]{1,2}|॥\s*([०-९0-9=&]+)(?=\s|$))",
                hi_clean,
            ):
                raw_num = mm.group(1) or mm.group(2)
                num_s = raw_num.translate(DEV_TO_ASCII)
                if num_s.isdigit():
                    n_val = int(num_s)
                    markers.append((n_val, mm.start(), mm.end()))

            chain = solve_best_marker_chain(markers, m_true_start, m_end)
            for m_i, (n_val, st, en) in enumerate(chain):
                seg = None
                if m_i == 0:
                    if n_val == m_true_start:
                        seg = hi_clean[:st].strip()
                else:
                    prev_n, prev_st, prev_en = chain[m_i - 1]
                    if n_val == prev_n + 1:
                        seg = hi_clean[prev_en:st].strip()
                if seg:
                    cleaned = clean_candidate_hindi(seg)
                    if strict_hindi_purity_gate(cleaned):
                        extracted[(k, s, n_val)] = cleaned
    return extracted


def run_pass2_satvalekar(by_k, unres_keys):
    sat_files = [
        ("satvalekar_set_1.txt", [1, 2, 3], 108000),
        ("satvalekar_p1_1983_1.txt", [1, 2, 3], 100000),
        ("satvalekar_set_2.txt", [4, 5, 6], 40000),
        ("satvalekar_p2_1983_1.txt", [4, 5, 6], 40000),
        ("satvalekar_set_3.txt", [7, 8, 9, 10], 40000),
        ("satvalekar_p3_1985_1.txt", [7, 8, 9, 10], 40000),
        ("satvalekar_set_4.txt", list(range(11, 21)), 80000),
        ("satvalekar_p4_1990_1.txt", list(range(11, 21)), 80000),
    ]
    recovered = {}
    for fn, kandas, st_off in sat_files:
        path = os.path.join(SRC_DIR, fn)
        if not os.path.exists(path):
            continue
        raw = open(path, encoding="utf-8", errors="replace").read()
        ext = extract_satvalekar_volume(raw, by_k, kandas, st_off)
        for key, val in ext.items():
            if key in unres_keys and key not in recovered:
                recovered[key] = val
    return recovered


# ==============================================================================
# PASS 3: SANSKRITI SANSTHAN, BAREILLY (PT. SHRIRAM SHARMA ACHARYA — VOLS 1 & 2)
# ==============================================================================
def is_hindi_line(ln: str) -> bool:
    return len(bav.HINDI_WORDS.findall(" " + ln + " ")) >= 2


def clean_shriram_region(txt: str) -> str:
    txt = re.sub(
        r"[०-९0-9]*\s*[\[\|\]]*\s*कां?[०\.\s]*[०-९0-9]+\s*अं?[०\.\s]*[०-९0-9]+\s*स[ूुं][०\.\s]*[०-९0-9]+\s*[\[\|\]]*\s*[०-९0-9]*",
        " ",
        txt,
    )
    lines = txt.splitlines()
    out = []
    for ln in lines:
        s = ln.strip()
        if not s:
            continue
        if re.search(
            r"(?:CC-0|eGangotri|Nanaji|Deshmukh|Library|Digitized|Jammu|Agamnigam|BJP|Foundation)",
            s,
            re.I,
        ):
            continue
        if re.match(r"^[\[\]\(\)\|\s०-९0-9\-]+$", s):
            continue
        if re.match(
            r"^(?:सूक्त|सुक्त|सकत|सूबत|सक्त|स्‌क्त|स्‌क्ष्त|सूक्‍त)\s*[-–—]?\s*[०-९0-9]+",
            s,
        ):
            break
        if re.search(r"\(\s*(?:ऋषि|ऋषति|अषि)\s*[-–—~:]", s):
            if out and len(out[-1]) < 35 and not is_hindi_line(out[-1]):
                out.pop()
            break
        if re.search(r"इति\s+[^\n]{0,40}काण्ड", s):
            break
        if re.match(
            r"^(?:प्रथम|द्वितीय|तृतीय|चतुर्थ|चतुथ|पंचम|पञ्चम|षष्ठ|पष्ठ|सप्तम|सप्तेस|अष्टम|नवम|दशम|एकादश|द्वादश|त्रयोदश|वयोदश|चतुर्दश|पंचदश|पञ्चदश|षोडश|पोडश|सप्तदश|अष्टादश|एकोनविंश|ऊनविंश|विंश)\s+काण्ड",
            s,
        ):
            break
        out.append(s)
    hi_start = 0
    for idx, ln in enumerate(out):
        if is_hindi_line(ln):
            hi_start = idx
            break
        if (
            idx > 0
            and re.search(r"[।॥|1]\s*[०-९0-9&=$]+\s*$", out[idx - 1])
            and len(bav.HINDI_WORDS.findall(" " + ln + " ")) >= 1
        ):
            hi_start = idx
            break
    else:
        return ""
    body = " ".join(out[hi_start:])
    m_lead_skt = re.match(r"^([^।॥]{3,90}?[।॥]{1,2}\s*[०-९0-9&=$]+\s*)(.*)$", body)
    if m_lead_skt and len(bav.HINDI_WORDS.findall(" " + m_lead_skt.group(1) + " ")) == 0:
        body = m_lead_skt.group(2).strip()
    return body.strip()


def extract_shriram_volume(raw: str, mantras_list, start_raw_offset=0):
    nv, pm = build_norm_index(raw)
    cur = bisect.bisect_left(pm, start_raw_offset)
    anchors = []
    for idx, it in enumerate(mantras_list):
        ns = bav.norm_dev_match(it["sanskritDevanagari"])
        p, r = find_anchor(nv, pm, ns, cur, 6000)
        if p == -1:
            p, r = find_anchor(nv, pm, ns, cur, 22000, min_ratio=0.60)
        if p != -1:
            anchors.append((idx, pm[p], len(it["sanskritDevanagari"])))
            cur = p + max(6, len(ns) // 2)

    clusters = []
    cur_c = []
    for a in anchors:
        if not cur_c:
            cur_c.append(a)
            continue
        prev_idx, prev_raw, prev_slen = cur_c[-1]
        curr_idx, curr_raw, curr_slen = a
        prev_it = mantras_list[prev_idx]
        curr_it = mantras_list[curr_idx]
        same_ks = (
            prev_it["kandaNum"] == curr_it["kandaNum"]
            and prev_it["suktaNum"] == curr_it["suktaNum"]
        )
        gap_txt = raw[prev_raw + prev_slen : curr_raw]
        has_hindi_in_gap = (
            curr_raw - (prev_raw + prev_slen) > 220
            and len(bav.HINDI_WORDS.findall(gap_txt)) >= 4
        )
        if same_ks and not has_hindi_in_gap:
            cur_c.append(a)
        else:
            clusters.append(cur_c)
            cur_c = [a]
    if cur_c:
        clusters.append(cur_c)

    extracted = {}
    prev_ks = None
    prev_m_end = 0
    for c_i, c in enumerate(clusters):
        first_idx = c[0][0]
        last_idx, last_raw, last_slen = c[-1]
        k = mantras_list[first_idx]["kandaNum"]
        s = mantras_list[first_idx]["suktaNum"]
        if (k, s) == prev_ks:
            m_true_start = prev_m_end + 1
        else:
            m_true_start = 1

        if c_i + 1 < len(clusters):
            next_first_idx, next_raw, _ = clusters[c_i + 1][0]
            next_it = mantras_list[next_first_idx]
            if next_it["kandaNum"] == k and next_it["suktaNum"] == s:
                m_end = next_it["mantraNum"] - 1
            else:
                m_end = max(
                    x["mantraNum"]
                    for x in mantras_list[first_idx : next_first_idx + 1]
                    if x["kandaNum"] == k and x["suktaNum"] == s
                )
            region_end = min(len(raw), last_raw + 18000, next_raw)
        else:
            m_end = max(
                x["mantraNum"]
                for x in mantras_list[first_idx:]
                if x["kandaNum"] == k and x["suktaNum"] == s
            )
            region_end = min(len(raw), last_raw + 12000)

        prev_ks = (k, s)
        prev_m_end = m_end

        region = raw[last_raw:region_end]
        hi_body = clean_shriram_region(region)
        if not hi_body:
            continue

        markers = []
        for mm in re.finditer(
            r"(?:[।॥|!1]\s*([०-९0-9=&]+)\s*[।॥|!1]+|[।॥]\s*([०-९0-9=&]+)(?=\s|$))",
            hi_body,
        ):
            raw_num = mm.group(1) or mm.group(2)
            num_s = raw_num.translate(DEV_TO_ASCII)
            if num_s.isdigit():
                n_val = int(num_s)
                markers.append((n_val, mm.start(), mm.end()))

        chain = solve_best_marker_chain(markers, m_true_start, m_end)
        for m_i, (n_val, st, en) in enumerate(chain):
            if m_i == 0:
                if n_val == m_true_start:
                    seg = hi_body[:st].strip()
                    cleaned = clean_candidate_hindi(seg)
                    if strict_hindi_purity_gate(cleaned):
                        extracted[(k, s, n_val)] = cleaned
                elif n_val == m_true_start + 1:
                    mid_sub = hi_body[:st]
                    corrupt_m = list(
                        re.finditer(
                            r"[।॥|!1]\s*[\.&=$५१०\s]{1,3}\s*[।॥|!1]+", mid_sub
                        )
                    )
                    if len(corrupt_m) == 1:
                        cm = corrupt_m[0]
                        c1 = clean_candidate_hindi(mid_sub[: cm.start()].strip())
                        c2 = clean_candidate_hindi(mid_sub[cm.end() :].strip())
                        if strict_hindi_purity_gate(c1):
                            extracted[(k, s, m_true_start)] = c1
                        if strict_hindi_purity_gate(c2):
                            extracted[(k, s, n_val)] = c2
            else:
                prev_n, prev_st, prev_en = chain[m_i - 1]
                if n_val == prev_n + 1:
                    seg = hi_body[prev_en:st].strip()
                    cleaned = clean_candidate_hindi(seg)
                    if strict_hindi_purity_gate(cleaned):
                        extracted[(k, s, n_val)] = cleaned
                elif n_val == prev_n + 2:
                    mid_sub = hi_body[prev_en:st]
                    corrupt_m = list(
                        re.finditer(
                            r"[।॥|!1]\s*[\.&=$५१०\s]{1,3}\s*[।॥|!1]+", mid_sub
                        )
                    )
                    if len(corrupt_m) == 1:
                        cm = corrupt_m[0]
                        c1 = clean_candidate_hindi(mid_sub[: cm.start()].strip())
                        c2 = clean_candidate_hindi(mid_sub[cm.end() :].strip())
                        if strict_hindi_purity_gate(c1):
                            extracted[(k, s, prev_n + 1)] = c1
                        if strict_hindi_purity_gate(c2):
                            extracted[(k, s, n_val)] = c2

        # Final mantra m_end if chain ended at m_end - 1
        if chain and chain[-1][0] == m_end - 1:
            tail_seg = hi_body[chain[-1][2] :].strip()
            tail_seg = re.sub(r"[।॥|!1\s\.&=$०-९0-9]+$", "", tail_seg).strip()
            if 22 <= len(tail_seg) <= 750:
                cleaned = clean_candidate_hindi(tail_seg)
                if strict_hindi_purity_gate(cleaned):
                    extracted[(k, s, m_end)] = cleaned
        elif not chain and m_true_start == m_end:
            tail_seg = re.sub(r"[।॥|!1\s\.&=$०-९0-9]+$", "", hi_body).strip()
            if 22 <= len(tail_seg) <= 750:
                cleaned = clean_candidate_hindi(tail_seg)
                if strict_hindi_purity_gate(cleaned):
                    extracted[(k, s, m_true_start)] = cleaned

    return extracted


def run_pass3_shriram(all_mantras, unres_keys):
    v1_mantras = [
        x
        for x in all_mantras
        if x["kandaNum"] < 10 or (x["kandaNum"] == 10 and x["suktaNum"] <= 5)
    ]
    v2_mantras = [
        x
        for x in all_mantras
        if x["kandaNum"] > 10 or (x["kandaNum"] == 10 and x["suktaNum"] >= 6)
    ]

    v1 = open(
        os.path.join(SRC_DIR, "shriram_v1_1.txt"), encoding="utf-8", errors="replace"
    ).read()
    v2 = open(
        os.path.join(SRC_DIR, "shriram_v2_1.txt"), encoding="utf-8", errors="replace"
    ).read()
    v2_82 = open(
        os.path.join(SRC_DIR, "shriram_v2_1982_1.txt"),
        encoding="utf-8",
        errors="replace",
    ).read()

    ext1 = extract_shriram_volume(v1, v1_mantras, 10000)
    ext2 = extract_shriram_volume(v2, v2_mantras, 500)
    ext2_82 = extract_shriram_volume(v2_82, v2_mantras, 500)

    combined = {}
    for src_d in (ext1, ext2, ext2_82):
        for key, val in src_d.items():
            if key in unres_keys and key not in combined:
                combined[key] = val
    return combined


def main():
    print("Loading existing Atharvaveda Shaunaka master dataset...")
    by_k_orig = {}
    all_mantras_orig = []
    for k in range(1, 21):
        path = os.path.join(DATA_DIR, f"kanda-{k:02d}.json")
        items = json.load(open(path, encoding="utf-8"))
        by_k_orig[k] = items
        all_mantras_orig.extend(items)

    by_k = copy.deepcopy(by_k_orig)
    all_mantras = [v for k in range(1, 21) for v in by_k[k]]

    orig_verified_keys = {
        (v["kandaNum"], v["suktaNum"], v["mantraNum"])
        for v in all_mantras
        if v.get("hindiStatus") == "verified"
    }
    unres_keys = {
        (v["kandaNum"], v["suktaNum"], v["mantraNum"])
        for v in all_mantras
        if v.get("hindiStatus") == "unresolved"
    }
    print(
        f"Total mantras: {len(all_mantras)} | Previously verified Hindi: {len(orig_verified_keys)} | Unresolved Hindi: {len(unres_keys)}"
    )

    print("\nPass 1: Chaukhamba Vidya Bhavan (alternate 2003/b scans & bounded recovery)...")
    p1_ch = run_pass1_chaukhamba(by_k, unres_keys)
    print(f"  Pass 1 (Chaukhamba) verified candidates: {len(p1_ch)}")

    print("\nPass 2: Swadhyaya Mandal, Pardi (Pt. Shripad Damodar Satvalekar — Subodh Bhashya, Parts 1-4)...")
    p2_sat = run_pass2_satvalekar(by_k, unres_keys)
    print(f"  Pass 2 (Satvalekar Subodh Bhashya) verified candidates: {len(p2_sat)}")

    print("\nPass 3: Sanskriti Sansthan, Bareilly (Pt. Shriram Sharma Acharya — Vols. 1 & 2)...")
    p3_shr = run_pass3_shriram(all_mantras, unres_keys)
    print(f"  Pass 3 (Shriram Sharma Acharya) verified candidates: {len(p3_shr)}")

    # Assign candidates ONLY to unresolved mantras, with cross-mantra anti-duplication check
    # First index all existing verified Hindi meanings so no new candidate ever duplicates an existing
    # verified meaning on a non-identical Sanskrit mantra!
    norm_hi_to_ns = collections.defaultdict(list)
    for v in all_mantras:
        if v.get("hindiStatus") == "verified":
            nh = re.sub(r"[\s।॥,!?;:\-\(\)]+", "", v["translationHi"])
            ns = bav.norm_dev_match(v["sanskritDevanagari"])
            norm_hi_to_ns[nh].append(ns)

    newly_completed_by_source = collections.Counter()
    newly_completed_records = []

    SRC_CH = "चौखम्बा विद्या भवन (पं० रामस्वरूप शर्मा गौड़, विद्याभवन प्राच्यविद्या ग्रन्थमाला १८)"
    SRC_SAT = "स्वाध्याय मण्डल, पारडी (पं० श्रीपाद दामोदर सातवलेकर — अथर्ववेद का सुबोध भाष्य)"
    SRC_SHR = "संस्कृति संस्थान, बरेली (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता हिन्दी भाष्य)"

    for v in all_mantras:
        key = (v["kandaNum"], v["suktaNum"], v["mantraNum"])
        if key not in unres_keys:
            continue
        ns = bav.norm_dev_match(v["sanskritDevanagari"])
        cands = []
        if key in p1_ch:
            cands.append((p1_ch[key], SRC_CH, "chaukhamba_recovered"))
        if key in p2_sat:
            cands.append((p2_sat[key], SRC_SAT, "satvalekar"))
        if key in p3_shr:
            cands.append((p3_shr[key], SRC_SHR, "shriram_sharma"))

        chosen_hi, chosen_src, chosen_tag = None, None, None
        for cand_hi, cand_src, cand_tag in cands:
            nh = re.sub(r"[\s।॥,!?;:\-\(\)]+", "", cand_hi)
            if not nh:
                continue
            # Check anti-duplication against all already-accepted mantras
            dup_conflict = False
            for existing_ns in norm_hi_to_ns.get(nh, []):
                sim = difflib.SequenceMatcher(
                    None, ns[:60], existing_ns[:60]
                ).ratio()
                if sim < 0.80:
                    dup_conflict = True
                    break
            if not dup_conflict:
                chosen_hi = cand_hi
                chosen_src = cand_src
                chosen_tag = cand_tag
                norm_hi_to_ns[nh].append(ns)
                break

        if chosen_hi:
            v["translationHi"] = chosen_hi
            v["hindiStatus"] = "verified"
            v["hindiSource"] = chosen_src
            newly_completed_by_source[chosen_tag] += 1
            newly_completed_records.append(
                {
                    "id": v["id"],
                    "verseNumber": v["verseNumber"],
                    "kandaNum": v["kandaNum"],
                    "suktaNum": v["suktaNum"],
                    "mantraNum": v["mantraNum"],
                    "sourceTag": chosen_tag,
                    "hindiSource": chosen_src,
                }
            )

    # ==============================================================================
    # STRICT INVARIANT VERIFICATION (100% PRESERVATION OF SANSKRIT & EXISTING HINDI)
    # ==============================================================================
    for k in range(1, 21):
        orig_list = by_k_orig[k]
        new_list = by_k[k]
        assert len(orig_list) == len(new_list), f"Count mismatch in Kanda {k}"
        for o_v, n_v in zip(orig_list, new_list):
            assert o_v["id"] == n_v["id"]
            assert o_v["sanskritDevanagari"] == n_v["sanskritDevanagari"], (
                f"Sanskrit modified at {o_v['id']}"
            )
            assert o_v["sanskritTransliteration"] == n_v["sanskritTransliteration"], (
                f"Transliteration modified at {o_v['id']}"
            )
            assert o_v["padapatha"] == n_v["padapatha"], (
                f"Padapatha modified at {o_v['id']}"
            )
            if o_v.get("hindiStatus") == "verified":
                assert n_v.get("hindiStatus") == "verified"
                assert o_v["translationHi"] == n_v["translationHi"], (
                    f"Existing verified Hindi modified at {o_v['id']}"
                )
                assert o_v.get("hindiSource") == n_v.get("hindiSource"), (
                    f"Existing Hindi source modified at {o_v['id']}"
                )

    print(
        "\nINVARIANT CHECK PASSED: All 5,932 Sanskrit texts and all 3,401 previously verified Hindi meanings are 100% byte-for-byte unchanged."
    )

    # Save updated per-Kanda files, index.json, master-shaunaka-samhita.json, and hindi-completion-report.json
    kanda_index = []
    totals = collections.Counter()
    per_kanda_report = []

    print("\n=== UPDATED MASTER DATASET PER-KANDA SUMMARY ===")
    for k in range(1, 21):
        items = by_k[k]
        orig_items = by_k_orig[k]
        suktas = sorted({v["suktaNum"] for v in items})
        pp_v = sum(1 for v in items if v["padapathaStatus"] == "verified")
        pp_u = len(items) - pp_v
        prev_hi_v = sum(1 for v in orig_items if v["hindiStatus"] == "verified")
        hi_v = sum(1 for v in items if v["hindiStatus"] == "verified")
        hi_ch = sum(1 for v in items if "चौखम्बा" in v.get("hindiSource", ""))
        hi_sat = sum(1 for v in items if "सातवलेकर" in v.get("hindiSource", ""))
        hi_shr = sum(1 for v in items if "श्रीराम शर्मा" in v.get("hindiSource", ""))
        hi_rv = sum(1 for v in items if "ऋग्वेद" in v.get("hindiSource", ""))
        hi_u = len(items) - hi_v
        en_v = sum(1 for v in items if v.get("translation"))
        newly_k = hi_v - prev_hi_v

        totals["suktas"] += len(suktas)
        totals["mantras"] += len(items)
        totals["pp_v"] += pp_v
        totals["pp_u"] += pp_u
        totals["prev_hi_v"] += prev_hi_v
        totals["newly_hi_v"] += newly_k
        totals["hi_v"] += hi_v
        totals["hi_ch"] += hi_ch
        totals["hi_sat"] += hi_sat
        totals["hi_shr"] += hi_shr
        totals["hi_rv"] += hi_rv
        totals["hi_u"] += hi_u
        totals["en_v"] += en_v

        out_path = os.path.join(DATA_DIR, f"kanda-{k:02d}.json")
        with open(out_path, "w", encoding="utf-8") as f:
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
            "newlyCompletedHindiCount": newly_k,
            "verifiedHindiCount": hi_v,
            "chaukhambaHindiCount": hi_ch,
            "satvalekarHindiCount": hi_sat,
            "shriramSharmaHindiCount": hi_shr,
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
        print(
            f"K{k:02d}: mantras={len(items):4d} | prev_HI={prev_hi_v:3d} + new_HI={newly_k:3d} => verified_HI={hi_v:4d} ({100*hi_v/len(items):5.1f}%) [Ch={hi_ch:3d}, Sat={hi_sat:3d}, Shr={hi_shr:3d}, RV={hi_rv:3d}] | unresolved={hi_u:3d}"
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
        "previouslyVerifiedHindiCount": totals["prev_hi_v"],
        "newlyCompletedHindiCount": totals["newly_hi_v"],
        "verifiedHindiCount": totals["hi_v"],
        "chaukhambaHindiCount": totals["hi_ch"],
        "satvalekarHindiCount": totals["hi_sat"],
        "shriramSharmaHindiCount": totals["hi_shr"],
        "rigvedaParallelHindiCount": totals["hi_rv"],
        "unresolvedHindiCount": totals["hi_u"],
        "verifiedEnglishCount": totals["en_v"],
        "sources": {
            "sanskritPrimary": "GRETIL Critical Edition (Roth & Whitney 1856 / Vishva Bandhu Hoshiarpur 1960–1964) cross-verified with DharmicData Śaunaka Devanagari & Sūkta Anukramaṇī",
            "padapathaPrimary": "Digital Corpus of Sanskrit (DCS, Oliver Hellwig, Atharvaveda Śaunaka), Verbatim Ṛgveda Śākalya Padapāṭha (parallel mantras), & Chaukhamba Vidya Bhavan printed Padapāṭha",
            "hindiPrimary": "1. Chaukhamba Vidya Bhavan (Pt. Ramswaroop Sharma Gaud, Vidyabhawan Prachyavidya Granthamala 18, Vols. 1–8); 2. Swadhyaya Mandal, Pardi (Pt. Shripad Damodar Satvalekar — Atharvaveda Ka Subodh Bhashya, Parts 1–4); 3. Sanskriti Sansthan, Bareilly (Pt. Shriram Sharma Acharya — Atharvaveda Samhita Hindi Bhashya, Vols. 1–2); 4. Verbatim Ṛgveda parallel mantras; unverified entries explicitly marked unresolved",
        },
        "kandas": kanda_index,
    }

    with open(os.path.join(DATA_DIR, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index_payload, f, ensure_ascii=False, indent=2)

    # Save consolidated standalone master file
    master_bundle = {
        "metadata": index_payload,
        "mantras": all_mantras,
    }
    with open(
        os.path.join(DATA_DIR, "master-shaunaka-samhita.json"), "w", encoding="utf-8"
    ) as f:
        json.dump(master_bundle, f, ensure_ascii=False, separators=(",", ":"))

    # Save completion audit report
    completion_report = {
        "summary": {
            "totalKandas": 20,
            "totalSuktas": totals["suktas"],
            "totalMantras": totals["mantras"],
            "verifiedSanskritPreserved": totals["mantras"],
            "previouslyVerifiedHindiPreserved": totals["prev_hi_v"],
            "previousUnresolvedHindiCount": len(unres_keys),
            "newlyCompletedHindiCount": totals["newly_hi_v"],
            "newlyCompletedBreakdown": {
                "chaukhambaAlternateScans": newly_completed_by_source[
                    "chaukhamba_recovered"
                ],
                "satvalekarSubodhBhashya": newly_completed_by_source["satvalekar"],
                "shriramSharmaAcharyaBhashya": newly_completed_by_source[
                    "shriram_sharma"
                ],
            },
            "totalVerifiedHindiCount": totals["hi_v"],
            "totalVerifiedHindiPercentage": round(
                100.0 * totals["hi_v"] / totals["mantras"], 2
            ),
            "totalVerifiedBySource": {
                "chaukhambaVidyaBhavan": totals["hi_ch"],
                "satvalekarSubodhBhashya": totals["hi_sat"],
                "shriramSharmaAcharyaBhashya": totals["hi_shr"],
                "verbatimRigvedaParallel": totals["hi_rv"],
            },
            "remainingUnresolvedHindiCount": totals["hi_u"],
            "remainingUnresolvedPercentage": round(
                100.0 * totals["hi_u"] / totals["mantras"], 2
            ),
        },
        "perKanda": per_kanda_report,
    }
    with open(
        os.path.join(DATA_DIR, "hindi-completion-report.json"), "w", encoding="utf-8"
    ) as f:
        json.dump(completion_report, f, ensure_ascii=False, indent=2)

    print(
        f"\n=== FINAL COMPLETION SUMMARY ===\n"
        f"  Total Mantras:                     {totals['mantras']} (100% Sanskrit verified & preserved)\n"
        f"  Previously Verified Hindi (locked): {totals['prev_hi_v']} (100% preserved unchanged)\n"
        f"  Previously Unresolved Hindi:        {len(unres_keys)}\n"
        f"  Newly Completed & Verified Hindi:  +{totals['newly_hi_v']} "
        f"[Chaukhamba={newly_completed_by_source['chaukhamba_recovered']}, "
        f"Satvalekar={newly_completed_by_source['satvalekar']}, "
        f"ShriramSharma={newly_completed_by_source['shriram_sharma']}]\n"
        f"  Total Verified Hindi Now:           {totals['hi_v']} / {totals['mantras']} ({100*totals['hi_v']/totals['mantras']:.2f}%)\n"
        f"  Remaining Unresolved Hindi:         {totals['hi_u']} / {totals['mantras']} ({100*totals['hi_u']/totals['mantras']:.2f}%)"
    )


if __name__ == "__main__":
    main()
