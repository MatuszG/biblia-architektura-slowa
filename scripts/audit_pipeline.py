"""
Automated BE + FE Integrity & Consistency Audit for Biblia — Architektura Słowa.

Run locally or in CI (.github/workflows/pages.yml) to verify:
  1. All 15 editions in web/data/editions.json exist on disk, zero orphan files,
     exact 66 books & 1,189 chapters, zero empty verses, zero raw HTML tags.
  2. All 66 xref files exist with zero out-of-bounds book/chapter/verse targets.
  3. Exact mathematical consistency between bible_graph.json and robustness.json.
  4. Full bilingual fields (author_en, era_en, authors_en, label_en, verdict, shared_en).
  5. Every pointer in study_paths, entities.sample_refs, translation_compare, and
     top_cross_testament resolves to real verses in pl_ubg, en_kjv, and orig_he_grc.
  6. Frontend HTML/JS audit: zero duplicate I18N keys, all data-i18n / data-i18n-html /
     data-tip keys in index.html exist in app.js.
"""
import os
import re
import sys
import glob
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DIR = os.path.join(ROOT, "web")
WEB_DATA = os.path.join(WEB_DIR, "data")

ERRORS = []
WARNINGS = []


def fail(msg):
    ERRORS.append(msg)
    print(f"  [FAIL] {msg}")


def warn(msg):
    WARNINGS.append(msg)
    print(f"  [WARN] {msg}")


def ok(msg):
    print(f"  [OK]   {msg}")


def load_json(rel_path):
    p = os.path.join(WEB_DATA, rel_path)
    if not os.path.exists(p):
        fail(f"Missing required data file: web/data/{rel_path}")
        return None
    with open(p, "r", encoding="utf-8") as f:
        return json.load(f)


def audit_editions_and_bibles(graph):
    print("\n=== 1. Editions & Bible JSONs ===")
    editions = load_json("editions.json")
    if not editions:
        return None, None, None

    if len(editions) != 15:
        fail(f"Expected 15 editions in editions.json, found {len(editions)}")

    ed_codes = [e["code"] for e in editions]
    disk_files = sorted(
        os.path.basename(p)[:-5]
        for p in glob.glob(os.path.join(WEB_DATA, "bibles", "*.json"))
    )
    orphans = sorted(set(disk_files) - set(ed_codes))
    missing = sorted(set(ed_codes) - set(disk_files))
    if orphans:
        fail(f"Orphan Bible files on disk not in editions.json: {orphans}")
    if missing:
        fail(f"Missing Bible files listed in editions.json: {missing}")

    expected_ch = [b["chapters"] for b in graph["books"]]
    loaded = {}

    for e in editions:
        code = e["code"]
        if not e.get("label_pl") or not e.get("label_en"):
            fail(f"Edition {code} missing bilingual label_pl / label_en")
        p = os.path.join(WEB_DATA, "bibles", f"{code}.json")
        if not os.path.exists(p):
            continue
        data = json.load(open(p, "r", encoding="utf-8"))
        if code in ("pl_ubg", "en_kjv", "orig_he_grc"):
            loaded[code] = data
        if len(data) != 66:
            fail(f"{code}: expected 66 books, got {len(data)}")
            continue
        ch_counts = [len(b) for b in data]
        if sum(ch_counts) != 1189:
            fail(f"{code}: expected 1189 chapters, got {sum(ch_counts)}")
        ch_mis = [
            (i, ch_counts[i], expected_ch[i])
            for i in range(66)
            if ch_counts[i] != expected_ch[i]
        ]
        if ch_mis:
            fail(f"{code}: chapter-count mismatch vs KJV: {ch_mis}")
        empty_v = sum(1 for b in data for ch in b for v in ch if not str(v).strip())
        html_v = sum(1 for b in data for ch in b for v in ch if "<" in str(v) or ">" in str(v))
        if empty_v > 0:
            fail(f"{code}: {empty_v} empty verses")
        if html_v > 0:
            fail(f"{code}: {html_v} verses contain raw HTML brackets (< or >)")

    if not any("editions" in e.lower() or "1189" in e for e in ERRORS):
        ok(f"All {len(editions)} Bible editions verified: 66 books, 1,189 chapters, 0 empty/HTML verses")
    return loaded.get("pl_ubg"), loaded.get("en_kjv"), loaded.get("orig_he_grc")


def audit_xrefs(kjv):
    print("\n=== 2. Cross-Reference Shards ===")
    xfiles = sorted(glob.glob(os.path.join(WEB_DATA, "xrefs", "book_*.json")))
    if len(xfiles) != 66:
        fail(f"Expected 66 xref shards, found {len(xfiles)}")
        return
    bad = 0
    total_links = 0
    for bi, p in enumerate(xfiles):
        d = json.load(open(p, "r", encoding="utf-8"))
        for k, lst in d.items():
            for tb, tc, tv, votes in lst:
                total_links += 1
                if not (0 <= tb < 66 and 1 <= tc <= len(kjv[tb]) and 1 <= tv <= len(kjv[tb][tc - 1])):
                    bad += 1
    if bad:
        fail(f"{bad} out-of-bounds cross-reference targets")
    else:
        ok(f"All 66 xref shards verified ({total_links:,} stored directional edges, 0 out-of-bounds)")


def audit_stats_and_bilingual(graph, comp, canon, audit, extra, rob, pl_ubg, kjv, orig):
    print("\n=== 3. Cross-File Mathematical Consistency & Bilingual Schema ===")
    # Graph vs Robustness exact match at thr=1
    thr1 = rob["graph"]["thresholds"][0]
    if graph["stats"]["chapter_edges"] != thr1["edges"]:
        fail(f"chapter_edges mismatch: bible_graph={graph['stats']['chapter_edges']} vs robustness={thr1['edges']}")
    if abs(graph["stats"]["clustering_coeff"] - thr1["C"]) > 0.002:
        fail(f"clustering mismatch: bible_graph={graph['stats']['clustering_coeff']} vs robustness={thr1['C']}")
    if abs(graph["stats"]["avg_shortest_path"] - thr1["L"]) > 0.02:
        fail(f"avg_path mismatch: bible_graph={graph['stats']['avg_shortest_path']} vs robustness={thr1['L']}")
    if abs(graph["stats"]["small_world_sigma"] - thr1["sigma_er"]) > 0.05:
        fail(f"small_world_sigma mismatch: bible_graph={graph['stats']['small_world_sigma']} vs robustness={thr1['sigma_er']}")
    else:
        ok(
            f"bible_graph.json <-> robustness.json match (edges={thr1['edges']:,}, "
            f"C={thr1['C']}, L={thr1['L']}, sigma_ER={thr1['sigma_er']})"
        )

    # Bilingual fields
    missing_authors = [b["osis"] for b in graph["books"] if not b.get("author_pl") or not b.get("author_en")]
    if missing_authors:
        fail(f"bible_graph books missing author_pl/author_en: {missing_authors[:5]}")
    missing_comp = [w["name_en"] for w in comp["works"] if not w.get("authors_en") or not w.get("era_en")]
    if missing_comp:
        fail(f"comparison works missing authors_en/era_en: {missing_comp}")
    missing_canon = [b["id"] for b in canon["books"] if not b.get("era_pl") or not b.get("era_en")]
    if missing_canon:
        fail(f"canon_test books missing era_pl/era_en: {missing_canon[:5]}")
    if not (missing_authors or missing_comp or missing_canon):
        ok("All bilingual data fields present (books, comparison, canon_test)")

    # Verse pointer checks across pl_ubg, en_kjv, orig_he_grc
    def check_ref(src_label, b, c, v):
        for code, bible in (("pl_ubg", pl_ubg), ("en_kjv", kjv), ("orig_he_grc", orig)):
            if not bible:
                continue
            if not (0 <= b < 66 and 1 <= c <= len(bible[b]) and 1 <= v <= len(bible[b][c - 1])):
                fail(f"{src_label} ref ({b},{c},{v}) out of bounds in {code}")
                return
            if not bible[b][c - 1][v - 1].strip():
                fail(f"{src_label} ref ({b},{c},{v}) empty in {code}")

    for c_item in audit["cases"]:
        check_ref(f"audit:{c_item['ref_en']}", c_item["b"], c_item["c"], c_item["v"])
        if c_item.get("verdict") not in ("distinctive", "debated", "agrees"):
            fail(f"audit:{c_item['ref_en']} invalid verdict: {c_item.get('verdict')}")
    for sp in extra["study_paths"]:
        for st in sp["steps"]:
            check_ref(f"study:{sp['id']}", st["b"], st["c"], st["v"])
    for ent in extra["entities"]:
        for b, c, v in ent["sample_refs"]:
            check_ref(f"entity:{ent['id']}", b, c, v)
    for bridge in graph["top_cross_testament"]:
        check_ref("top_ct_ot", *bridge["ot"])
        check_ref("top_ct_nt", *bridge["nt"])
    ok(
        f"All verse pointers verified ({len(audit['cases'])} audit, "
        f"{sum(len(s['steps']) for s in extra['study_paths'])} study steps, "
        f"{len(extra['entities'])} entities, {len(graph['top_cross_testament'])} OT<->NT bridges)"
    )


def audit_frontend_html_js():
    print("\n=== 4. Frontend HTML <-> JS Audit (I18N, Tooltips, Duplicate Keys) ===")
    html = open(os.path.join(WEB_DIR, "index.html"), "r", encoding="utf-8").read()
    js = open(os.path.join(WEB_DIR, "app.js"), "r", encoding="utf-8").read()

    # Extract PL and EN I18N blocks and detect duplicate keys
    def parse_i18n_keys(lang_code):
        m = re.search(rf"^\s+{lang_code}:\s*\{{(.*?)^\s+\}},?$", js, re.M | re.S)
        if not m:
            fail(f"Could not find I18N.{lang_code} block in web/app.js")
            return set()
        block = m.group(1)
        keys = re.findall(r"^\s+([a-zA-Z0-9_]+)\s*:", block, re.M)
        seen, dups = set(), []
        for k in keys:
            if k in seen:
                dups.append(k)
            seen.add(k)
        if dups:
            fail(f"Duplicate keys in I18N.{lang_code}: {dups}")
        return seen

    pl_keys = parse_i18n_keys("pl")
    en_keys = parse_i18n_keys("en")
    only_pl = sorted(pl_keys - en_keys)
    only_en = sorted(en_keys - pl_keys)
    if only_pl:
        fail(f"I18N keys in PL missing from EN: {only_pl}")
    if only_en:
        fail(f"I18N keys in EN missing from PL: {only_en}")

    html_i18n = set(re.findall(r'data-i18n(?:-html)?="([^"]+)"', html))
    missing_i18n = sorted(html_i18n - pl_keys)
    if missing_i18n:
        fail(f"HTML data-i18n keys missing from I18N: {missing_i18n}")

    # Extract TIPS keys and verify all data-tip attributes in HTML + JS exist
    m_tips = re.search(r"const TIPS = \{(.*?)\n\};", js, re.S)
    if not m_tips:
        fail("Could not find TIPS dictionary in web/app.js")
        tip_keys = set()
    else:
        tip_keys = set(re.findall(r"^\s{2}([a-zA-Z0-9_]+):\s*\{", m_tips.group(1), re.M))

    used_tips = {k for k in re.findall(r'data-tip="([^"]+)"', html + "\n" + js) if not k.startswith("${")}
    # Also check keys passed in renderTopoStats array
    for k in ("edgesCnt", "avgDegree", "clustOnly", "sigmaNull"):
        used_tips.add(k)
    missing_tips = sorted(used_tips - tip_keys)
    if missing_tips:
        fail(f"data-tip keys missing from TIPS: {missing_tips}")

    if not any("I18N" in e or "TIPS" in e or "data-tip" in e for e in ERRORS):
        ok(f"I18N parity verified ({len(pl_keys)} PL == {len(en_keys)} EN keys, 0 duplicates, {len(tip_keys)} tooltips)")

    # CSS Craft, Accessibility & Security regression gates
    css = open(os.path.join(WEB_DIR, "styles.css"), "r", encoding="utf-8").read()
    trans_all = [i + 1 for i, ln in enumerate(css.splitlines()) if re.search(r"transition:\s*(all\b|0?\.\d+s\b)", ln)]
    if trans_all:
        fail(f"styles.css contains transition: all / shorthand on lines {trans_all}")
    if "prefers-reduced-motion" not in css:
        fail("styles.css missing @media (prefers-reduced-motion: reduce)")
    if "hover: hover" not in css:
        fail("styles.css missing @media (hover: hover) guard for touch devices")
    if "data-theme=\"light\"" not in css:
        fail("styles.css missing light theme ([data-theme=\"light\"]) tokens")
    if "Content-Security-Policy" not in html:
        fail("index.html missing Content-Security-Policy meta tag")
    if 'aria-live="polite"' not in html:
        fail("index.html missing aria-live=\"polite\" live region")
    canvases_no_aria = [c for c in re.findall(r"<canvas[^>]*>", html) if "aria-label" not in c]
    if canvases_no_aria:
        fail(f"index.html canvases missing aria-label: {canvases_no_aria}")
    if not any(x in e for e in ERRORS for x in ("styles.css", "Content-Security-Policy", "aria-live", "canvases")):
        ok("CSS craft, dual theme, reduced-motion, touch-guard, CSP & canvas a11y gates passed")


def main():
    print("Running Biblia — Architektura Słowa Pipeline Audit...")
    graph = load_json("bible_graph.json")
    comp = load_json("comparison.json")
    canon = load_json("canon_test.json")
    audit = load_json("translation_compare.json")
    extra = load_json("extra_analytics.json")
    rob = load_json("robustness.json")

    if not all([graph, comp, canon, audit, extra, rob]):
        sys.exit(1)

    pl_ubg, kjv, orig = audit_editions_and_bibles(graph)
    if kjv:
        audit_xrefs(kjv)
    audit_stats_and_bilingual(graph, comp, canon, audit, extra, rob, pl_ubg, kjv, orig)
    audit_frontend_html_js()

    print("\n===========================================")
    print(f"Audit complete: {len(ERRORS)} error(s), {len(WARNINGS)} warning(s)")
    if ERRORS:
        sys.exit(1)
    print("ALL CHECKS PASSED!")


if __name__ == "__main__":
    main()
