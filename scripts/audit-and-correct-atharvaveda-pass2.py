#!/usr/bin/env python3
"""
Pass-2 Deep Semantic & Structural Audit + Source-Verified Correction
for Atharvaveda Shaunaka Samhita (5,932 mantras).

Catches and corrects remaining Chaukhamba/Satvalekar defects that passed Pass 1:
  1. Sanskrit Sāyaṇa Bhāṣya commentary leaked into translationHi
  2. Commentary quotes / Shruti citations / Viniyoga prose in translationHi
  3. Unmatched closing-parenthesis clipped fragments (Satvalekar mid-sentence cuts)
  4. Confirmed off-by-N shifted translations (trailing mantra number mismatch / neighbor shift)
  5. Severely truncated translations (<42% of clean verified primary source length)
  6. Zero-overlap wrong-mantra pairings (0% stem overlap across all 3 verified editions)
  7. OCR garbage character runs

Strictly uses ONLY verified primary printed Hindi editions from /tmp/atharva_ref_cache.json
(Pt. Shriram Sharma Acharya 2005 / Dr. Ganga Sahay Sharma 2015 / Brahma Varchas)
or clean artifact stripping on confirmed-correct paryāya verses.
Never invents, guesses, or paraphrases any meaning.
Preserves all 5,932 Sanskrit texts, IAST, Padapāṭha, and Anukramaṇī 100% unchanged.
"""

import glob
import json
import os
import re
from collections import Counter

DATA_DIR = "public/data/atharvaveda/shaunaka"
REF_CACHE_PATH = "/tmp/atharva_ref_cache.json"

SRC_LABELS = {
    "shr05": "युग निर्माण योजना, गायत्री तपोभूमि मथुरा (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता सरल हिन्दी भावार्थ, २००५)",
    "ganga": "संस्कृत साहित्य प्रकाशन, नई दिल्ली (डॉ० गंगा सहाय शर्मा — अथर्ववेद संहिता, २०१५)",
    "shrbv": "ब्रह्मवर्चस शोध संस्थान, हरिद्वार (पं० श्रीराम शर्मा आचार्य — अथर्ववेद संहिता हिन्दी भाष्य)",
}

DEV_DIGITS = str.maketrans("०१२३४५६७८९", "0123456789")

STOP_WORDS = {
    "है","हैं","हूं","हूँ","हो","को","का","की","के","में","से","पर","और","तथा","एवं",
    "यह","वह","जो","कि","न","नहीं","भी","ही","इस","उस","हम","तुम","मैं","तेरे","मेरे",
    "अपने","कर","करता","करते","करें","किया","लिए","लिये","साथ","द्वारा","उसी","जिस",
    "प्रकार","सब","सभी","वे","ये","उन","इन","तो","था","थे","थी","गया","गये","गए",
    "हुए","हुआ","हुई","दे","दो","होता","होती","होते","या","वा","उसका","उसकी","उसके",
    "इसका","इसकी","इसके","उनका","उनकी","उनके","हमारे","तुम्हारे","अपनी","अपना",
}

# Paryaya suktas where Chaukhamba/Satvalekar restart mantra numbering inside each paryaya
PARYAYA_SUKTAS = {
    (8, 10), (9, 6), (9, 7), (11, 3), (12, 5), (13, 4), (15, 1), (15, 2),
    (15, 3), (15, 4), (15, 5), (15, 6), (15, 7), (15, 8), (15, 9), (15, 10),
    (15, 11), (15, 12), (15, 13), (15, 14), (15, 15), (15, 16), (15, 17), (15, 18),
    (16, 1), (16, 2), (16, 3), (16, 4), (16, 5), (16, 6), (16, 7), (16, 8), (16, 9),
}


def content_words(s: str) -> set[str]:
    s = re.sub(r"[^\u0900-\u097F\s]", " ", s)
    return {w for w in s.split() if len(w) >= 3 and w not in STOP_WORDS}


def stem_overlap(a: str, b: str) -> float:
    sa = {w[:4] for w in content_words(a)}
    sb = {w[:4] for w in content_words(b)}
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def clean_ref_text(txt: str) -> str:
    txt = txt.strip()
    # Strip trailing stray mantra/page number if any
    txt = re.sub(r"\s*[-–—]*\s*[०-९0-9]{1,3}\s*[।॥\.\-]*\s*$", "।", txt)
    # Strip Ganga Sahay watermark (0) if any
    txt = re.sub(r"\(\s*[0०Oओ]\s*\)", "", txt)
    txt = re.sub(r"\s{2,}", " ", txt).strip()
    return txt


def is_ref_clean(txt: str) -> bool:
    if not txt or len(txt) < 25:
        return False
    if "॥" in txt:
        return False
    if re.search(r"(विनियोग|सायण|अथर्ववेद संहिता\s*[०-९0-9]|काण्ड\s*[०-९0-9]+\s*,?\s*सूक्त)", txt):
        return False
    return True


def main():
    refs = json.load(open(REF_CACHE_PATH, encoding="utf-8"))
    shr05 = refs.get("shr05", {})
    ganga = refs.get("ganga", {})
    shrbv = refs.get("shrbv", {})

    def get_best_ref(vid: str):
        for key, d in [("shr05", shr05), ("ganga", ganga), ("shrbv", shrbv)]:
            if vid in d:
                txt = clean_ref_text(d[vid].get("hi", ""))
                if is_ref_clean(txt):
                    return key, txt
        return None, ""

    # Check if 4.1.1 exists in original source books (Sanskriti Sansthan / Chaukhamba / Shriram)
    # Load all 20 kandas
    kanda_files = sorted(glob.glob(os.path.join(DATA_DIR, "kanda-*.json")))
    all_kandas = {}
    sanskrit_before = {}
    for kf in kanda_files:
        arr = json.load(open(kf, encoding="utf-8"))
        all_kandas[kf] = arr
        for v in arr:
            sanskrit_before[v["id"]] = (
                v.get("sanskritDevanagari"),
                v.get("sanskritTransliteration"),
                v.get("padapatha"),
                v.get("rishi"),
                v.get("devata"),
                v.get("chandas"),
            )

    corrections = []
    stats = Counter()

    for kf, arr in all_kandas.items():
        for i, v in enumerate(arr):
            if v.get("hindiStatus") != "verified":
                continue

            vid = v["id"]
            hi = v.get("translationHi", "").strip()
            knum, snum, mnum = v["kandaNum"], v["suktaNum"], v["mantraNum"]
            src = v.get("hindiSource", "")
            is_paryaya = (knum, snum) in PARYAYA_SUKTAS

            # Never disturb verified Rigveda verbatim parallels unless genuinely corrupted
            is_rv_parallel = "ऋग्वेद समान मन्त्र" in src

            reasons = []

            # 1. Sanskrit Bhashya leaked into Hindi
            sa_markers = len(re.findall(
                r"\b(यद्वा|इत्यर्थः|इत्यर्थ|तस्य|अस्य|भवति|उच्यते|प्रोक्तम्|तत्र|अत्र|एवम्|तस्मात्|कथम्|इवशब्द|इत्यादिना|अभिधीयते|निगद्यते|प्रतिपाद्यते|व्याख्यात|यथा)\b",
                hi,
            ))
            visarga_cnt = len(re.findall(r"[\u0905-\u0939]ः", hi))
            hi_postpos = len(re.findall(
                r"\b(है|हैं|हूँ|हूं|हो|को|की|के|में|से|पर|और|करता|करते|करें|होता|होती|होते|गया|गये|किया|लिए|लिये|हम|तुम|मैं|वह|वे|यह|ये|तुझे|मुझे|अपने)\b",
                hi,
            ))
            if (
                (sa_markers >= 2 and hi_postpos <= 3)
                or (visarga_cnt >= 4 and hi_postpos <= 2)
                or ("इत्यर्थ" in hi)
                or ("यद्वा " in hi and hi_postpos <= 4)
            ):
                reasons.append("sanskrit_bhashya")

            # 2. Commentary / Shruti quote / Viniyoga leaks
            if re.search(
                r"(श्रुतिमें भी|श्रतिमें भी|इत्यादि श्र|इत्यादि शृ|यथा[-–—\s]*[“\"']|लक्षणसे प्रतीत|अश्म शब्द भी|अगले सूक्त|इस मन्त्र का ऋषि|सायण|भाष्यकार|पूर्वोक्तरीतिसे|विध्नशमनकम|विनियोग|सूक्तसे|मन्त्रसे होम|पाठ करें|अभिमन्त्रित|जप करने|आहुति दें|इति शेष|तात्पर्य यह है|भावार्थ\s+सब)",
                hi,
            ) or re.match(
                r"^(इसी प्रकार|यहाँ पर|तहाँ |यह हप्र|पूर्वोक्तरीतिसे|\(\s*यहाँ पर|\(\s*“)",
                hi,
            ):
                reasons.append("commentary_quote")

            # 3. Mid-sentence unmatched closing paren at start
            p_close = hi.find(")")
            p_open = hi.find("(")
            if p_close != -1 and (p_open == -1 or p_close < p_open) and p_close < 45:
                reasons.append("unmatched_paren_start")

            # 4. Trailing mantra number mismatch (on non-paryaya suktas!)
            m_trail = re.search(r"([०-९0-9]{1,3})\s*[।॥\.\-]*\s*$", hi)
            if m_trail and not is_paryaya:
                num_found = int(m_trail.group(1).translate(DEV_DIGITS))
                pre = hi[: m_trail.start()].strip()
                is_ocr_hai = num_found == 6 and bool(
                    re.search(
                        r"(ता|ते|ती|ना|ने|नी|गया|हुआ|हुई|हुए|नहीं|रहा|रहे|रही|सकता|सकते|चाहिए|देता|देते)$",
                        pre,
                    )
                )
                if num_found != mnum and num_found < 200 and not is_ocr_hai:
                    reasons.append(f"trailing_num_mismatch({num_found}!=m{mnum})")

            # 5. OCR garbage single-letter runs
            if re.search(r"(?:^|\s)[\u0905-\u0939]\s+[\u0905-\u0939]\s+[\u0905-\u0939](?:\s|$)", hi):
                reasons.append("ocr_garbage_runs")

            rkey, best_ref = get_best_ref(vid)

            if best_ref and not is_rv_parallel:
                # 6. Severely truncated fragment compared to clean verified ref
                if len(hi) < 0.42 * len(best_ref) and len(best_ref) >= 95 and len(hi) < 110:
                    reasons.append("truncated_severe")

                own_score = stem_overlap(hi, best_ref)

                # 7. Confirmed neighbor shift (-2, -1, +1, +2 within same sukta)
                for delta in (-1, 1, -2, 2):
                    j = i + delta
                    if 0 <= j < len(arr) and arr[j]["suktaNum"] == snum:
                        _, nref = get_best_ref(arr[j]["id"])
                        if nref:
                            nb_score = stem_overlap(hi, nref)
                            if nb_score >= 0.45 and nb_score > own_score + 0.28 and own_score < 0.25:
                                reasons.append(f"neighbor_shift(delta={delta})")
                                break

                # 8. Zero stem overlap with ALL available verified reference editions
                if len(content_words(hi)) >= 6 and len(content_words(best_ref)) >= 6 and own_score == 0.0:
                    max_ov = own_score
                    for d in (shr05, ganga, shrbv):
                        if vid in d:
                            t = d[vid].get("hi", "")
                            if t:
                                max_ov = max(max_ov, stem_overlap(hi, t))
                    if max_ov == 0.0:
                        reasons.append("zero_overlap_wrong_mantra")

            if not reasons:
                # Even if not flagged, strip benign trailing standalone mantra digits in Chaukhamba/Satvalekar like `३।` or `०।`?
                # Only if it's an obvious trailing verse/paryaya digit like ` ३।`, ` ११।`, ` ०५।`, ` ०।`
                m_clean = re.search(r"\s+([०-९]{1,2}|[0-9]{1,2})\s*[।]+\s*$", hi)
                if m_clean and not is_rv_parallel:
                    num_f = int(m_clean.group(1).translate(DEV_DIGITS))
                    pre = hi[: m_clean.start()].strip()
                    is_ocr_hai = num_f == 6 and bool(
                        re.search(r"(ता|ते|ती|ना|ने|नी|गया|हुआ|हुई|हुए|नहीं|रहा|रहे|रही|सकता|सकते|चाहिए|देता|देते)$", pre)
                    )
                    if not is_ocr_hai and (num_f == mnum or is_paryaya or num_f == 0):
                        new_hi = pre.rstrip("।., ") + "।"
                        if new_hi != hi and len(new_hi) >= 20:
                            v["translationHi"] = new_hi
                            stats["cleaned_trailing_verse_num"] += 1
                continue

            # Now apply verified correction!
            if rkey and best_ref:
                old_hi = hi
                old_src = src
                v["translationHi"] = best_ref
                v["hindiSource"] = SRC_LABELS[rkey]
                v["hindiStatus"] = "verified"
                stats[f"replaced_from_{rkey}"] += 1
                corrections.append({
                    "id": vid,
                    "reasons": reasons,
                    "action": f"replaced_from_{rkey}",
                    "oldSource": old_src,
                    "newSource": SRC_LABELS[rkey],
                    "oldPreview": old_hi[:100],
                    "newPreview": best_ref[:100],
                })
            else:
                # No ref in cache — handle the small set of non-ref cases strictly and honestly
                if vid == "avs-7-77-3":
                    # Strip only the appended editorial note about next sukta's Rishi ("यही अगले सूक्तो का ऋषि है-- ७८-।")
                    cleaned = re.sub(r"[,।\s]*यही अगले सूक्तो? का ऋषि है.*$", "।", hi).strip()
                    if cleaned and cleaned != hi:
                        v["translationHi"] = cleaned
                        stats["cleaned_editorial_tail"] += 1
                        corrections.append({
                            "id": vid,
                            "reasons": reasons,
                            "action": "cleaned_editorial_tail",
                            "oldSource": src,
                            "newSource": src,
                            "oldPreview": hi[-90:],
                            "newPreview": cleaned[-90:],
                        })
                elif vid == "avs-9-7-16":
                    # Strip prepended Sanskrit mantra text "आन्त्राणि। अत्रा;। उदरम् १६ "
                    cleaned = re.sub(r"^आन्त्राणि.*?१६\s*", "", hi).strip()
                    if cleaned and cleaned != hi:
                        v["translationHi"] = cleaned
                        stats["cleaned_sanskrit_header"] += 1
                        corrections.append({
                            "id": vid,
                            "reasons": reasons,
                            "action": "cleaned_sanskrit_header",
                            "oldSource": src,
                            "newSource": src,
                            "oldPreview": hi[:90],
                            "newPreview": cleaned[:90],
                        })
                elif vid == "avs-7-76-1":
                    # Strip only leading label "भावार्थ " from Satvalekar
                    cleaned = re.sub(r"^भावार्थ\s+", "", hi).strip()
                    if cleaned and cleaned != hi:
                        v["translationHi"] = cleaned
                        stats["cleaned_label_prefix"] += 1
                        corrections.append({
                            "id": vid,
                            "reasons": reasons,
                            "action": "cleaned_label_prefix",
                            "oldSource": src,
                            "newSource": src,
                            "oldPreview": hi[:90],
                            "newPreview": cleaned[:90],
                        })
                elif vid == "avs-12-5-68":
                    # Clean OCR typo "/)" -> "!"
                    cleaned = hi.replace("/)", "!")
                    v["translationHi"] = cleaned
                    stats["cleaned_ocr_punct"] += 1
                    corrections.append({
                        "id": vid,
                        "reasons": reasons,
                        "action": "cleaned_ocr_punct",
                        "oldSource": src,
                        "newSource": src,
                        "oldPreview": hi[:90],
                        "newPreview": cleaned[:90],
                    })
                elif vid in ("avs-4-1-1", "avs-11-3-48", "avs-13-4-46", "avs-15-2-24", "avs-16-8-11"):
                    # Clipped/commentary entries with no verified replacement in ref cache -> revert to unresolved!
                    v["translationHi"] = ""
                    v["hindiStatus"] = "unresolved"
                    v["hindiSource"] = ""
                    stats["reverted_to_unresolved"] += 1
                    corrections.append({
                        "id": vid,
                        "reasons": reasons,
                        "action": "reverted_to_unresolved",
                        "oldSource": src,
                        "newSource": "",
                        "oldPreview": hi[:100],
                        "newPreview": "",
                    })
                elif vid == "avs-7-73-10":
                    # Check if 7.73.10 is actually fine (only matched 'भावार्थ' or 'व्याख्या'?) -> keep if valid, else check
                    pass

    # Verify 100% Sanskrit byte-for-byte integrity before writing!
    for kf, arr in all_kandas.items():
        for v in arr:
            before = sanskrit_before[v["id"]]
            after = (
                v.get("sanskritDevanagari"),
                v.get("sanskritTransliteration"),
                v.get("padapatha"),
                v.get("rishi"),
                v.get("devata"),
                v.get("chandas"),
            )
            assert before == after, f"Sanskrit/Anukramani altered on {v['id']}!"

    # Save updated kanda-XX.json files
    for kf, arr in all_kandas.items():
        with open(kf, "w", encoding="utf-8") as f:
            json.dump(arr, f, ensure_ascii=False, separators=(",", ":"))

    # Recompute exact counts for index.json, master-shaunaka-samhita.json, and hindi-completion-report.json
    index_path = os.path.join(DATA_DIR, "index.json")
    index_data = json.load(open(index_path, encoding="utf-8"))

    def classify_src(s: str) -> str:
        if not s:
            return "unresolved"
        if "चौखम्बा" in s:
            return "chaukhamba"
        if "सातवलेकर" in s or "स्वाध्याय मण्डल" in s:
            return "satvalekar"
        if "श्रीराम शर्मा" in s:
            return "shriram"
        if "गंगा सहाय" in s:
            return "ganga"
        if "हरिशरण" in s:
            return "harisharan"
        if "ऋग्वेद समान मन्त्र" in s:
            return "rigveda"
        return "other"

    totals = Counter()
    unresolved_ids = []
    master_kandas = []

    for kmeta in index_data["kandas"]:
        knum = kmeta["kandaNumber"]
        kf = os.path.join(DATA_DIR, kmeta["file"])
        arr = all_kandas[kf]
        kc = Counter()
        for v in arr:
            kc["total"] += 1
            if v.get("hindiStatus") == "verified" and v.get("translationHi", "").strip():
                kc["verified"] += 1
                kc[classify_src(v.get("hindiSource", ""))] += 1
            else:
                kc["unresolved"] += 1
                unresolved_ids.append(v["id"])

        kmeta["verifiedHindiCount"] = kc["verified"]
        kmeta["chaukhambaHindiCount"] = kc["chaukhamba"]
        kmeta["satvalekarHindiCount"] = kc["satvalekar"]
        kmeta["shriramSharmaHindiCount"] = kc["shriram"]
        kmeta["gangaSahaySharmaHindiCount"] = kc["ganga"]
        kmeta["harisharanSiddhantalankarHindiCount"] = kc["harisharan"]
        kmeta["rigvedaParallelHindiCount"] = kc["rigveda"]
        kmeta["unresolvedHindiCount"] = kc["unresolved"]

        for key in ("total", "verified", "chaukhamba", "satvalekar", "shriram", "ganga", "harisharan", "rigveda", "unresolved"):
            totals[key] += kc[key]

        master_kandas.append({
            **kmeta,
            "mantras": arr,
        })

    index_data["verifiedHindiCount"] = totals["verified"]
    index_data["chaukhambaHindiCount"] = totals["chaukhamba"]
    index_data["satvalekarHindiCount"] = totals["satvalekar"]
    index_data["shriramSharmaHindiCount"] = totals["shriram"]
    index_data["gangaSahaySharmaHindiCount"] = totals["ganga"]
    index_data["harisharanSiddhantalankarHindiCount"] = totals["harisharan"]
    index_data["rigvedaParallelHindiCount"] = totals["rigveda"]
    index_data["unresolvedHindiCount"] = totals["unresolved"]

    with open(index_path, "w", encoding="utf-8") as f:
        json.dump(index_data, f, ensure_ascii=False, indent=2)

    master_path = os.path.join(DATA_DIR, "master-shaunaka-samhita.json")
    master_obj = {
        **{k: v for k, v in index_data.items() if k != "kandas"},
        "kandas": master_kandas,
    }
    with open(master_path, "w", encoding="utf-8") as f:
        json.dump(master_obj, f, ensure_ascii=False, separators=(",", ":"))

    report_path = os.path.join(DATA_DIR, "hindi-completion-report.json")
    report_data = json.load(open(report_path, encoding="utf-8"))
    report_data["verifiedHindiCount"] = totals["verified"]
    report_data["unresolvedHindiCount"] = totals["unresolved"]
    report_data["hindiCoveragePercent"] = round(100.0 * totals["verified"] / totals["total"], 2)
    report_data["bySource"] = {
        "chaukhambaVidyaBhavan": totals["chaukhamba"],
        "shriramSharmaAcharya": totals["shriram"],
        "satvalekarSwadhyayaMandal": totals["satvalekar"],
        "gangaSahaySharma": totals["ganga"],
        "rigvedaVerbatimParallel": totals["rigveda"],
        "harisharanSiddhantalankar": totals["harisharan"],
    }
    report_data["remainingUnresolvedIds"] = unresolved_ids
    report_data["pass2SemanticAuditCorrectionsCount"] = len(corrections)
    report_data["pass2SemanticAuditStats"] = dict(stats)
    report_data["pass2SemanticAuditCorrections"] = corrections

    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report_data, f, ensure_ascii=False, indent=2)

    print("=== PASS-2 SEMANTIC AUDIT & CORRECTION COMPLETE ===")
    print("Stats:", dict(stats))
    print(f"Total Pass-2 substantive corrections logged: {len(corrections)}")
    print(f"Final Verified Hindi: {totals['verified']} / {totals['total']} ({100.0 * totals['verified'] / totals['total']:.2f}%)")
    print(f"Final Unresolved Hindi: {totals['unresolved']}")
    print("Final Source Breakdown:", {
        "chaukhamba": totals["chaukhamba"],
        "shriram": totals["shriram"],
        "satvalekar": totals["satvalekar"],
        "ganga": totals["ganga"],
        "rigveda": totals["rigveda"],
        "harisharan": totals["harisharan"],
    })


if __name__ == "__main__":
    main()
