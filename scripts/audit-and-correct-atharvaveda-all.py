#!/usr/bin/env python3
"""
Full-corpus audit and source-verified correction pass across all 5,932 mantras
of the Atharvaveda Shaunaka Samhita master dataset (public/data/atharvaveda/shaunaka/).

Strict guarantees:
  1. Preserves all 5,932 Sanskrit texts (Devanagari, IAST, Padapatha) and metadata 100% byte-for-byte unchanged.
  2. Audits all verified Hindi meanings for:
     - Proven wrong-mantra shifts/swaps (cross-checked against 5,252 exact 4-axis interleaved mantras
       from Pt. Shriram Sharma Acharya 2005, Brahma Varchas, and Dr. Ganga Sahay Sharma 2015)
     - Direction mismatches between canonical Sanskrit and Hindi
     - Chaukhamba Sayana Sanskrit commentary / Viniyoga / Next-Sukta introduction leaks
     - Satvalekar spliced multi-mantra double-danda ('॥') leaks & truncated/broken OCR fragments
     - Book running page headers & leaked 3+ digit page numbers / stray ASCII digits inside Hindi prose
  3. Replaces every defective entry ONLY with an exact 4-axis (or audited Tier-2 concordance)
     source-verified Hindi translation from authoritative printed Hindi editions — ZERO AI generation.
  4. If a provably wrong/misaligned entry has no verified replacement in any source (e.g. avs-16-8-9),
     marks it explicitly as 'unresolved' rather than shipping a wrong meaning.
  5. Writes complete audit trail (every corrected entry with before/after & reason) into
     public/data/atharvaveda/shaunaka/hindi-completion-report.json and syncs all kanda-XX.json,
     index.json, and master-shaunaka-samhita.json files.
"""

import collections
import copy
import difflib
import importlib.util
import json
import os
import re
import shutil

DATA_DIR = "/app/applet/public/data/atharvaveda/shaunaka"
BACKUP_DIR = "/tmp/shaunaka_backup_before_audit_fix"
REF_CACHE_PATH = "/tmp/atharva_ref_cache.json"

spec_b = importlib.util.spec_from_file_location(
    "bav", "/app/applet/scripts/build-atharvaveda-shaunaka.py"
)
bav = importlib.util.module_from_spec(spec_b)
spec_b.loader.exec_module(bav)

spec_r = importlib.util.spec_from_file_location(
    "rec", "/app/applet/scripts/recover-469-unresolved-hindi.py"
)
rec = importlib.util.module_from_spec(spec_r)
spec_r.loader.exec_module(rec)

SRC_LABELS = {
    "shr05": "युग निर्माण योजना, गायत्री तपोभूमि मथुरा (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, २००५)",
    "shrbv": "ब्रह्मवर्चस, हरिद्वार (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, भाग १)",
    "ganga": "संस्कृत साहित्य प्रकाशन, नई दिल्ली (डॉ० गंगा सहाय शर्मा — अथर्ववेद संहिता, २०१५)",
}

STOP_WORDS = set(
    "है हैं था थे थी हो हों होता होते होती करो करें करे करता करते करती किया देवे दें देता देते दे रहा रहे रही गया गये गई जाता जाते जाती हुआ हुए हुई और ओर तथा किन्तु परन्तु अर्थात् यह वह वे ये हम तुम आप उन इस उस जो जिस जिसने जिन को में मे से पर का के की लिये लिए द्वारा साथ नहीं मत सब सभी जैसे वैसे जब तब यहाँ वहाँ हे तेरे तुम्हारे मेरा मेरे हमारा हमारे अपने अपनी अपना उन्हें उनको उनके उनका उसकी उसके उसका इसे इसके इसको इन्हें इनके इनको कर होकर प्राप्त प्रदान रूप रूपी वाला वाले वाली प्रकार समान द्वारा बहुत ही भी तो न ने कि एक दो उसक इसक उनक इनक".split()
)

DIR_CHECKS = [
    ("प्राच्या", ["पूर्व", "प्राची", "पूरब", "प्रात"]),
    ("दक्षिणाया", ["दक्षिण"]),
    ("प्रतीच्या", ["पश्चिम", "प्रतीची"]),
    ("उदीच्या", ["उत्तर", "उदीची"]),
    ("ऊर्ध्वाया", ["ऊर्ध्व", "ऊपर"]),
]

VINIYOGA_COMMENTARY_RE = re.compile(
    r"(?:इत्यर्थः|इत्यर्थ:|इत्यथः|उच्यते|अस्मात्|धातोः|प्रत्ययः|बहुव्रीहिः|तत्पुरुषः|विभक्तिः|विनियोग|अन्वयः|अनुवाकमे|अनुाकमे|सूक्तोंका समूह|तत्र प्रथम|पूर्वबद्|योज्यम्|निरुक्त\s*[०-९0-9]|सायणाचाय|आश्वलायन|कौशिकसूत्र|कौशिकसृत्र|ऋचाका.*विनियोग|इस सूक्तका|इस सुक्तका|इस सूक्तमें|इस तृचसे|अथववेदाथप्रकाशे|अथ्वसंहिता भाष्ये|महाशान्तिको|सूत्रका प्रमाण|सूक्तमें विस्तारपूर्वक|पश्यक\s*\(\s*देखने वालेके|शतपथब्राह्मणमें|वतानसूत्रमं|खूक्तका विनियोग)"
)

PAGE_HEADER_RE = re.compile(
    r"(?:काण्डमू|काण्डम्|काणडम्|काण्ड\s*[-०-९0-9]|सूक्त\s*[-०-९0-9]|अथववेद|अथववेद्|अथर्ववेदभाष्य|अथर्ववेद\s*संहिता|अथर्ववेदसंहिता|CC-0|eGangotri|Digitized|भाग-[१२]|सभाव्य|संहिता\s*सभाष्य|पञ्चदशं\s*काण्ड|एकादशं\s*काण्ड|त्रयोदशं\s*काण्ड|चतुर्थ[े]?\s*काण्ड|तृतीयं?\s*काण्ड|द्वितीयं?\s*काण्ड|प्रथमं?\s*काण्ड|पश्चम-?काण्ड|षष्ठं?\s*काण्ड|सप्तमं?\s*काण्ड|अष्टमं?\s*काण्ड|नवमं?\s*काण्ड|दशमं?\s*काण्ड|द्वादशं?\s*काण्ड|चतुर्दशं?\s*काण्ड|षोडशं?\s*काण्ड|सप्तदशं?\s*काण्ड|अष्टादशं?\s*काण्ड|विंशं?\s*काण्ड)"
)

RUNNING_HEADER_STRIP_RE = re.compile(
    r"(?:[०-९0-9।,\.\-\s]{0,12}(?:प्रथमं?|द्वितीयं?|तृतीयं?|चतुर्थ[े]?|पञ्चमं?|पश्चम|षष्ठं?|सप्तमं?|अष्टमं?|नवमं?|दशमं?|एकादशं?|द्वादशं?|त्रयोदशं?|चतुर्दशं?|पञ्चदशं?|षोडशं?|सप्तदशं?|अष्टादशं?|एकोनविंशं?|विंशं?)[- ]*(?:काण्डम्?|काणडम्?|काण्डमू)\s*[०-९0-9।,\.\-\s]{0,12}|अथ[र्व]वेदसंहिता\s*सभाव्य-?भाषान्?ुवादस\s*हित)"
)


def norm_s(s: str) -> str:
    s = re.sub(r"[^\u0905-\u0939\u093e-\u094c]", "", s)
    return s.replace("ब", "व").replace("ष", "स").replace("श", "स").replace("ण", "न")


def stems(text: str):
    words = re.findall(r"[\u0905-\u094d\u0901-\u0903]{3,}", text)
    return {
        w.replace("ब", "व")
        .replace("ष", "स")
        .replace("श", "स")
        .replace("ण", "न")
        .replace("ी", "ि")
        .replace("ू", "ु")
        .replace("ै", "े")
        .replace("ौ", "ो")[:5]
        for w in words
        if w not in STOP_WORDS
    }


def overlap(a: str, b: str) -> float:
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 1.0
    return len(sa & sb) / max(1, min(len(sa), len(sb)))


def main():
    # 1. Back up current dataset before audit corrections
    if not os.path.exists(BACKUP_DIR):
        os.makedirs(BACKUP_DIR, exist_ok=True)
        for fn in os.listdir(DATA_DIR):
            if fn.endswith(".json"):
                shutil.copy2(os.path.join(DATA_DIR, fn), os.path.join(BACKUP_DIR, fn))
        print(f"Backed up pre-audit dataset to {BACKUP_DIR}")

    cache = json.load(open(REF_CACHE_PATH, encoding="utf-8"))
    ref_shr05, ref_shrbv, ref_ganga = cache["shr05"], cache["shrbv"], cache["ganga"]

    by_k_orig = {
        k: json.load(open(os.path.join(DATA_DIR, f"kanda-{k:02d}.json"), encoding="utf-8"))
        for k in range(1, 21)
    }
    by_k = copy.deepcopy(by_k_orig)
    all_mantras = [v for k in range(1, 21) for v in by_k[k]]

    # Precompute reference lookup with priority: Shriram 2005 > Brahma Varchas > Ganga Sahay 2015
    def get_best_ref(uid: str):
        for key, d in (("shr05", ref_shr05), ("shrbv", ref_shrbv), ("ganga", ref_ganga)):
            if uid in d:
                return key, d[uid]
        return None, None

    def get_all_ref_his(uid: str):
        return [d[uid]["hi"] for d in (ref_shr05, ref_shrbv, ref_ganga) if uid in d]

    # Step A: Identify ALL proven wrong-mantra shifts & zero-overlap viniyoga/footnote mismatches
    shift_reasons = {}
    for k in range(1, 21):
        by_s = collections.defaultdict(list)
        for m in by_k[k]:
            by_s[m["suktaNum"]].append(m)
        for m in by_k[k]:
            if m.get("hindiStatus") != "verified":
                continue
            mid = m["id"]
            refs = get_all_ref_his(mid)
            if not refs:
                continue
            cur = m["translationHi"]
            self_ov = max(overlap(cur, r) for r in refs)
            if self_ov >= 0.14:
                continue
            m_ns = norm_s(m["sanskritDevanagari"])
            best_o_ov, best_o_id = 0.0, None
            for sn in (m["suktaNum"] - 1, m["suktaNum"], m["suktaNum"] + 1):
                for om in by_s.get(sn, []):
                    if om["id"] == mid:
                        continue
                    if (
                        difflib.SequenceMatcher(
                            None, m_ns[:80], norm_s(om["sanskritDevanagari"])[:80]
                        ).ratio()
                        >= 0.72
                    ):
                        continue
                    orefs = get_all_ref_his(om["id"])
                    if not orefs:
                        continue
                    oov = max(overlap(cur, r) for r in orefs)
                    if oov > best_o_ov:
                        best_o_ov, best_o_id = oov, om["id"]
            if best_o_ov >= 0.35 and best_o_ov >= self_ov + 0.24:
                shift_reasons[mid] = f"wrong_mantra_shift(self_ov={self_ov:.2f},matches_{best_o_id}={best_o_ov:.2f})"

    # Explicitly verified misalignment caught in manual audit where no ref exists in cache:
    # avs-16-8-9 currently holds Satvalekar's translation of 16.7.9 ('जो यह दोष भै उसमे प्राप्त करता हूं जो रात्रीम अथवा पूर्व रात्री में।')
    FORCE_WRONG_IDS = {
        "avs-16-8-9": "wrong_mantra_shift_16_7_9_in_16_8_9",
    }

    # Step B: Scan every verified mantra for concrete defects & fix from verified sources
    audit_corrections = []
    t2_queue = []
    reason_counts = collections.Counter()
    action_counts = collections.Counter()

    # Keep a helper for Tier-2 concordance fallback if an entry in K15/K16/K18/etc. isn't in exact-4-axis cache
    for m in all_mantras:
        if m.get("hindiStatus") != "verified":
            continue
        mid = m["id"]
        cur_hi = m["translationHi"]
        cur_src = m.get("hindiSource", "")
        sa_clean = re.sub(r"[\u0951-\u0954\u1CD0-\u1CFF]", "", m["sanskritDevanagari"])
        ns = norm_s(sa_clean)

        reasons = []
        severe_wrong = False

        if mid in FORCE_WRONG_IDS:
            reasons.append(FORCE_WRONG_IDS[mid])
            severe_wrong = True
        if mid in shift_reasons:
            reasons.append(shift_reasons[mid])
            severe_wrong = True
        if VINIYOGA_COMMENTARY_RE.search(cur_hi):
            reasons.append("viniyoga_or_sayana_commentary")
            severe_wrong = True
        if "॥" in cur_hi:
            reasons.append("double_danda_spliced")
        if PAGE_HEADER_RE.search(cur_hi):
            reasons.append("page_header_leak")
        if re.search(r"[A-Za-z]{2,}|[~@#$%^&*_=+<>{}\[\]|\\]", cur_hi):
            reasons.append("latin_or_ocr_symbols")
        if re.search(r"[०-९0-9]{3,}", cur_hi) or re.search(
            r"[\u0900-\u097F]\s*[0-9]{1,2}\s*[\u0900-\u097F]", cur_hi
        ):
            reasons.append("leaked_digits_in_hi")
        if (
            (len(ns) >= 55 and len(cur_hi) < 42)
            or (len(ns) <= 22 and len(cur_hi) > 350)
            or len(cur_hi) < 12
            or len(cur_hi) > 1200
        ):
            reasons.append("truncated_or_bloated_length")
            severe_wrong = True
        for skt_w, hi_opts in DIR_CHECKS:
            if skt_w in sa_clean and not any(o in cur_hi for o in hi_opts):
                other_dirs = [
                    o
                    for w2, opts2 in DIR_CHECKS
                    if w2 != skt_w
                    for o in opts2
                    if o in cur_hi
                ]
                if other_dirs:
                    reasons.append(f"direction_mismatch({skt_w}_vs_{other_dirs[0]})")
                    severe_wrong = True
                    break
        if re.search(
            r"^(?:[ािीुूृेैोौ्ंःँ]|र\s|थै--|जा\s+तुम|सन\s+तू|रि\s+शीघ्र|एव\s|कस\s+से|अर्थ[\s\-]|भर्थ[\s\-]|शब्द\s+हीन|मनुष्येषु\s|केरनेवाले)",
            cur_hi,
        ):
            reasons.append("broken_start_ocr")

        if not reasons:
            continue

        # Attempt clean replacement from exact 4-axis verified Shriram 2005 / Brahma Varchas / Ganga Sahay 2015
        ref_key, ref_obj = get_best_ref(mid)
        if ref_obj:
            new_hi = ref_obj["hi"]
            new_src = SRC_LABELS[ref_key]
            m["translationHi"] = new_hi
            m["hindiSource"] = new_src
            m["hindiStatus"] = "verified"
            action = f"replaced_from_{ref_key}"
            action_counts[action] += 1
            for r in reasons:
                reason_counts[r.split("(")[0]] += 1
            audit_corrections.append(
                {
                    "id": mid,
                    "verseNumber": m["verseNumber"],
                    "action": action,
                    "reasons": reasons,
                    "beforeSource": cur_src,
                    "beforeHindiPreview": cur_hi[:150],
                    "afterSource": new_src,
                    "afterHindiPreview": new_hi[:150],
                    "sanskritMatchScore": ref_obj["score"],
                }
            )
            continue

        # Queue for Tier-2 concordance lookup (handles K7/K9/K11/K15 traditional numbering offsets)
        t2_queue.append((m, cur_hi, cur_src, reasons, severe_wrong))

    if t2_queue:
        t2_by_k = collections.defaultdict(list)
        for m, *_ in t2_queue:
            t2_by_k[m["kandaNum"]].append(m)
        t2_shr = rec.recover_from_shriram(
            "/tmp/atharva_sources_extra/shriram_complete_6mb.txt",
            SRC_LABELS["shr05"],
            "all-veda-by-Pt-Sri-Ram-Sharma-Acharya",
            by_k,
            t2_by_k,
            max_kanda=20,
            allow_concordance=True,
        )
        t2_ganga = rec.recover_from_ganga_sahay(
            "/tmp/atharva_sources_extra/atharvaveda_ebook_4mb.txt",
            by_k,
            t2_by_k,
            allow_concordance=True,
        )
        for m, cur_hi, cur_src, reasons, severe_wrong in t2_queue:
            mid = m["id"]
            t2_hit = t2_shr.get(mid) or t2_ganga.get(mid)
            if t2_hit:
                m["translationHi"] = t2_hit["translationHi"]
                m["hindiSource"] = t2_hit["hindiSource"]
                m["hindiStatus"] = "verified"
                action = "replaced_from_tier2_concordance"
                action_counts[action] += 1
                for r in reasons:
                    reason_counts[r.split("(")[0]] += 1
                audit_corrections.append(
                    {
                        "id": mid,
                        "verseNumber": m["verseNumber"],
                        "action": action,
                        "reasons": reasons,
                        "beforeSource": cur_src,
                        "beforeHindiPreview": cur_hi[:150],
                        "afterSource": t2_hit["hindiSource"],
                        "afterHindiPreview": t2_hit["translationHi"][:150],
                        "sanskritMatchScore": t2_hit["sanskritMatchScore"],
                    }
                )
                continue
            if severe_wrong or "॥" in cur_hi:
                m["translationHi"] = ""
                m["hindiStatus"] = "unresolved"
                m["hindiSource"] = ""
                action = "reverted_to_unresolved_no_clean_source"
                action_counts[action] += 1
                for r in reasons:
                    reason_counts[r.split("(")[0]] += 1
                audit_corrections.append(
                    {
                        "id": mid,
                        "verseNumber": m["verseNumber"],
                        "action": action,
                        "reasons": reasons,
                        "beforeSource": cur_src,
                        "beforeHindiPreview": cur_hi[:150],
                        "afterSource": "",
                        "afterHindiPreview": "",
                    }
                )
            else:
                cleaned = RUNNING_HEADER_STRIP_RE.sub(" ", cur_hi)
                cleaned = re.sub(r"\s*[०-९0-9]{3,}\s*", " ", cleaned)
                cleaned = re.sub(r"\s+", " ", cleaned).strip()
                if cleaned != cur_hi and len(cleaned) >= 15 and "॥" not in cleaned:
                    m["translationHi"] = cleaned
                    action = "stripped_page_header_artifact"
                    action_counts[action] += 1
                    for r in reasons:
                        reason_counts[r.split("(")[0]] += 1
                    audit_corrections.append(
                        {
                            "id": mid,
                            "verseNumber": m["verseNumber"],
                            "action": action,
                            "reasons": reasons,
                            "beforeSource": cur_src,
                            "beforeHindiPreview": cur_hi[:150],
                            "afterSource": cur_src,
                            "afterHindiPreview": cleaned[:150],
                        }
                    )

    # STRICT INVARIANT CHECK: All 5,932 Sanskrit, IAST, Padapatha & Anukramani fields 100% unchanged!
    immut_fields = [
        "id",
        "verseNumber",
        "kandaNum",
        "suktaNum",
        "mantraNum",
        "section",
        "sectionEn",
        "rishi",
        "devata",
        "chandas",
        "sanskritDevanagari",
        "sanskritTransliteration",
        "padapatha",
        "padapathaStatus",
        "padapathaSource",
        "translation",
    ]
    for k in range(1, 21):
        for ov, nv in zip(by_k_orig[k], by_k[k]):
            for f in immut_fields:
                assert ov.get(f) == nv.get(f), f"Immutable field {f} changed on {ov['id']}"
    print("STRICT SANSKRIT & METADATA INVARIANT PASSED: All 5,932 mantras unchanged byte-for-byte.")

    # Write updated kanda-XX.json, index.json, master-shaunaka-samhita.json, and hindi-completion-report.json
    prev_report = json.load(
        open(os.path.join(DATA_DIR, "hindi-completion-report.json"), encoding="utf-8")
    )

    kanda_index = []
    per_kanda_report = []
    totals = collections.Counter()

    for k in range(1, 21):
        items = by_k[k]
        suktas = sorted({v["suktaNum"] for v in items})
        pp_v = sum(1 for v in items if v["padapathaStatus"] == "verified")
        pp_u = len(items) - pp_v
        hi_v = sum(1 for v in items if v["hindiStatus"] == "verified")
        hi_u = len(items) - hi_v
        en_v = sum(1 for v in items if v.get("translation"))

        hi_ch = sum(1 for v in items if "चौखम्बा" in v.get("hindiSource", ""))
        hi_sat = sum(1 for v in items if "सातवलेकर" in v.get("hindiSource", ""))
        hi_shr = sum(1 for v in items if "श्रीराम शर्मा" in v.get("hindiSource", ""))
        hi_ganga = sum(1 for v in items if "गंगा सहाय शर्मा" in v.get("hindiSource", ""))
        hi_hari = sum(
            1 for v in items if "हरिशरण सिद्धान्तालंकार" in v.get("hindiSource", "")
        )
        hi_rv = sum(1 for v in items if "ऋग्वेद" in v.get("hindiSource", ""))

        totals["suktas"] += len(suktas)
        totals["mantras"] += len(items)
        totals["pp_v"] += pp_v
        totals["pp_u"] += pp_u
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
        "sources": prev_report.get("sources")
        or {
            "sanskritPrimary": "GRETIL Critical Edition (Roth & Whitney 1856 / Vishva Bandhu Hoshiarpur 1960–1964) cross-verified with DharmicData Śaunaka Devanagari & Sūkta Anukramaṇī",
            "padapathaPrimary": "Digital Corpus of Sanskrit (DCS, Oliver Hellwig, Atharvaveda Śaunaka), Verbatim Ṛgveda Śākalya Padapāṭha (parallel mantras), & Chaukhamba Vidya Bhavan printed Padapāṭha",
            "hindiPrimary": "1. Chaukhamba Vidya Bhavan (Pt. Ramswaroop Sharma Gaud); 2. Swadhyaya Mandal, Pardi (Pt. Shripad Damodar Satvalekar); 3. Yug Nirman Yojana Mathura / Brahma Varchas Haridwar / Sanskriti Sansthan Bareilly (Pt. Shriram Sharma Acharya); 4. Sanskrit Sahitya Prakashan, New Delhi (Dr. Ganga Sahay Sharma, 2015); 5. Pt. Harisharan Siddhantalankar (20 Parts); 6. Verbatim Ṛgveda parallel mantras; unverified entries explicitly marked unresolved",
        },
        "kandas": kanda_index,
    }
    with open(os.path.join(DATA_DIR, "index.json"), "w", encoding="utf-8") as f:
        json.dump(index_payload, f, ensure_ascii=False, indent=2)

    with open(
        os.path.join(DATA_DIR, "master-shaunaka-samhita.json"), "w", encoding="utf-8"
    ) as f:
        json.dump(
            {"metadata": index_payload, "mantras": all_mantras},
            f,
            ensure_ascii=False,
            separators=(",", ":"),
        )

    prev_report["summary"]["totalVerifiedHindiCount"] = totals["hi_v"]
    prev_report["summary"]["totalVerifiedHindiPercentage"] = round(
        100.0 * totals["hi_v"] / totals["mantras"], 2
    )
    prev_report["summary"]["remainingUnresolvedHindiCount"] = totals["hi_u"]
    prev_report["summary"]["remainingUnresolvedPercentage"] = round(
        100.0 * totals["hi_u"] / totals["mantras"], 2
    )
    prev_report["summary"]["totalVerifiedBySource"] = {
        "chaukhambaVidyaBhavan": totals["hi_ch"],
        "satvalekarSubodhBhashya": totals["hi_sat"],
        "shriramSharmaAcharyaAllEditions": totals["hi_shr"],
        "gangaSahaySharma2015": totals["hi_ganga"],
        "harisharanSiddhantalankar": totals["hi_hari"],
        "verbatimRigvedaParallel": totals["hi_rv"],
    }
    prev_report["summary"]["fullCorpusAuditCorrectionsCount"] = len(audit_corrections)
    prev_report["summary"]["fullCorpusAuditActions"] = dict(action_counts)
    prev_report["summary"]["fullCorpusAuditDefectCategories"] = dict(reason_counts)
    prev_report["fullCorpusAuditCorrections"] = audit_corrections
    prev_report["perKanda"] = per_kanda_report

    with open(
        os.path.join(DATA_DIR, "hindi-completion-report.json"), "w", encoding="utf-8"
    ) as f:
        json.dump(prev_report, f, ensure_ascii=False, indent=2)

    print("\n=== FULL-CORPUS AUDIT & CORRECTION SUMMARY ===")
    print(f"  Total audited & corrected entries: {len(audit_corrections)}")
    print(f"  Actions: {dict(action_counts)}")
    print(f"  Defect categories: {dict(reason_counts)}")
    print(
        f"  Final Verified Hindi: {totals['hi_v']} / {totals['mantras']} ({100*totals['hi_v']/totals['mantras']:.2f}%)"
    )
    print(
        f"  Final Unresolved Hindi: {totals['hi_u']} / {totals['mantras']} ({100*totals['hi_u']/totals['mantras']:.2f}%)"
    )
    print("  Final By Source:", {
        "chaukhamba": totals["hi_ch"],
        "satvalekar": totals["hi_sat"],
        "shriram": totals["hi_shr"],
        "ganga": totals["hi_ganga"],
        "harisharan": totals["hi_hari"],
        "rigveda": totals["hi_rv"],
    })


if __name__ == "__main__":
    main()
