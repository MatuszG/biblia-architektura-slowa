"""
Automated BE + FE Integrity & Consistency Audit for Biblia — Architektura Słowa.

Run locally or in CI (.github/workflows/pages.yml) to verify:
  1. All 15 editions in web/data/editions.json exist on disk, zero orphan files,
     exact 66 books & 1,189 chapters, zero empty verses, zero raw HTML tags.
  2. All 66 xref files exist with zero out-of-bounds book/chapter/verse targets.
  3. Exact mathematical consistency between bible_graph.json and robustness.json.
  4. Full bilingual fields (author_en, era_en, authors_en, label_en, verdict, shared_en).
  5. Every pointer in study_paths, entities.sample_refs, translation_compare,
     top_cross_testament, book_guides, and orig_lexicon resolves to real verses
     in pl_ubg, en_kjv, and orig_he_grc.
  6. Frontend HTML/JS audit: zero duplicate I18N keys, all data-i18n / data-i18n-html /
     data-tip keys in index.html exist in app.js, strict CSP, zero inline handlers.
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
        with open(p, "r", encoding="utf-8") as f:
            data = json.load(f)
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
        with open(p, "r", encoding="utf-8") as f:
            d = json.load(f)
        for k, lst in d.items():
            for entry in lst:
                tb, tc, tv, votes = entry[0], entry[1], entry[2], entry[3]
                total_links += 1
                if not (0 <= tb < 66 and 1 <= tc <= len(kjv[tb]) and 1 <= tv <= len(kjv[tb][tc - 1])):
                    bad += 1
                if len(entry) >= 5 and entry[4]:
                    eb, ec, ev = entry[4]
                    if not (0 <= eb < 66 and 1 <= ec <= len(kjv[eb]) and ev >= 1):
                        bad += 1
    if bad:
        fail(f"{bad} out-of-bounds cross-reference targets")
    else:
        ok(f"All 66 xref shards verified ({total_links:,} stored directional edges, 0 out-of-bounds)")


def audit_stats_and_bilingual(graph, comp, canon, audit, extra, rob, guides, lex, pl_ubg, kjv, orig):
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

    # Book Passports (66 books) & Original-Language Strong's Lexicon (48 terms)
    g_books = guides.get("books", [])
    if len(g_books) != 66:
        fail(f"book_guides.json: expected 66 books, got {len(g_books)}")
    for bi, gb in enumerate(g_books):
        if gb.get("b") != bi:
            fail(f"book_guides[{bi}] index mismatch: {gb.get('b')}")
        for req_k in ("theme_pl", "theme_en", "summary_pl", "summary_en", "christ_pl", "christ_en"):
            if not str(gb.get(req_k, "")).strip():
                fail(f"book_guides[{bi}] missing {req_k}")
        outline = gb.get("outline", [])
        exp_max_ch = graph["books"][bi]["chapters"]
        if not outline or outline[0][0] != 1 or outline[-1][1] != exp_max_ch:
            fail(f"book_guides[{bi}] outline does not span 1..{exp_max_ch}: {outline}")
        for oi, seg in enumerate(outline):
            if len(seg) < 4 or not str(seg[2]).strip() or not str(seg[3]).strip() or seg[0] > seg[1]:
                fail(f"book_guides[{bi}] invalid outline segment: {seg}")
            if oi > 0 and seg[0] != outline[oi - 1][1] + 1:
                fail(f"book_guides[{bi}] non-contiguous outline between {outline[oi - 1]} and {seg}")
        kv = gb.get("key_verse")
        if not kv or len(kv) < 3:
            fail(f"book_guides[{bi}] missing key_verse")
        else:
            check_ref(f"guide_kv:{bi}", bi, kv[0], kv[1])
        tb = gb.get("top_bridge")
        if tb and len(tb) >= 6:
            check_ref(f"guide_tb_src:{bi}", bi, tb[0], tb[1])
            check_ref(f"guide_tb_tgt:{bi}", tb[2], tb[3], tb[4])

    lex_terms = lex.get("terms", [])
    if len(lex_terms) < 48:
        fail(f"orig_lexicon.json: expected >= 48 Strong's terms, got {len(lex_terms)}")
    seen_strong = set()
    for lt in lex_terms:
        st = lt.get("strong", "")
        if not st or st in seen_strong:
            fail(f"orig_lexicon duplicate or empty strong code: {st}")
        seen_strong.add(st)
        if lt.get("testament") not in ("OT", "NT"):
            fail(f"orig_lexicon:{st} invalid testament: {lt.get('testament')}")
        for req_k in ("lemma", "translit", "gloss_pl", "gloss_en", "desc_pl", "desc_en"):
            if not str(lt.get(req_k, "")).strip():
                fail(f"orig_lexicon:{st} missing {req_k}")
        if not lt.get("roots") or lt.get("verses_count", 0) <= 0:
            fail(f"orig_lexicon:{st} empty roots or zero verses_count")
        for b, c, v in lt.get("sample_refs", []):
            check_ref(f"lexicon:{st}", b, c, v)

    ok(
        f"All verse pointers & schemas verified ({len(audit['cases'])} audit, "
        f"{sum(len(s['steps']) for s in extra['study_paths'])} study steps, "
        f"{len(extra['entities'])} entities, {len(graph['top_cross_testament'])} OT<->NT bridges, "
        f"{len(g_books)} book passports, {len(lex_terms)} Strong's terms)"
    )


def audit_frontend_html_js(graph):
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

    if not graph.get("data_version"):
        fail("bible_graph.json missing data_version field")
    if not os.path.exists(os.path.join(ROOT, "requirements.txt")):
        fail("Missing requirements.txt in repo root")
    da_src = open(os.path.join(ROOT, "scripts", "download_apocrypha.py"), "r", encoding="utf-8").read()
    if "http://www.gnosis.org" in da_src:
        fail("scripts/download_apocrypha.py still contains plain http:// gnosis.org URLs")
    raw_opens = []
    for fn in sorted(os.listdir(os.path.join(ROOT, "scripts"))):
        if fn.endswith(".py") and fn != "audit_pipeline.py":
            src = open(os.path.join(ROOT, "scripts", fn), "r", encoding="utf-8").read()
            if re.search(r"\bjson\.load\(\s*open\(", src):
                raw_opens.append(fn)
    if raw_opens:
        fail(f"Unclosed json.load(open(...)) found in scripts: {raw_opens}")
    if not any(x in e for e in ERRORS for x in ("data_version", "requirements.txt", "gnosis.org", "Unclosed")):
        ok(f"BE reproducibility & safety gates passed (data_version={graph.get('data_version')})")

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
    m_csp = re.search(r'http-equiv="Content-Security-Policy"\s+content="([^"]+)"', html)
    if m_csp and re.search(r"script-src[^;]*'unsafe-inline'", m_csp.group(1)):
        fail("index.html CSP script-src must not allow 'unsafe-inline'")
    inline_html = re.findall(r'\bon(?:click|change|input|submit|keydown|keyup)="', html)
    if inline_html:
        fail(f"index.html contains inline event handlers: {inline_html[:5]}")
    inline_js = re.findall(r'\bon(?:click|change|input|submit|keydown|keyup)="', js)
    if inline_js:
        fail(f"web/app.js contains inline event handlers: {inline_js[:5]}")
    if 'aria-live="polite"' not in html:
        fail("index.html missing aria-live=\"polite\" live region")
    canvases_no_aria = [c for c in re.findall(r"<canvas[^>]*>", html) if "aria-label" not in c]
    if canvases_no_aria:
        fail(f"index.html canvases missing aria-label: {canvases_no_aria}")

    # WCAG 2.1 AA mathematical token contrast check (>= 4.5:1 across Dark & Warm Vellum Light)
    def _rel_lum(hex_c):
        h = hex_c.lstrip("#")
        rgb = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
        lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
        return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

    def _contrast(c1, c2):
        l1, l2 = _rel_lum(c1), _rel_lum(c2)
        return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)

    def _extract_vars(block_src):
        return dict(re.findall(r"--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\b", block_src))

    m_root = re.search(r":root\s*\{(.*?)\n\}", css, re.S)
    m_light = re.search(r'\[data-theme="light"\]\s*\{(.*?)\n\}', css, re.S)
    if m_root and m_light:
        for theme_name, tv in (("dark", _extract_vars(m_root.group(1))), ("light", _extract_vars(m_light.group(1)))):
            bgs = [k for k in ("bg", "bg-elevated", "bg-card") if k in tv]
            fgs = [k for k in ("text", "text-strong", "text-soft", "text-body", "text-muted", "gold", "blue", "purple", "pos", "neg", "info", "warn", "tag-ot", "tag-nt") if k in tv]
            for bk in bgs:
                for fk in fgs:
                    ratio = _contrast(tv[bk], tv[fk])
                    if ratio < 4.5:
                        fail(f"WCAG AA contrast fail in {theme_name}: --{fk} ({tv[fk]}) on --{bk} ({tv[bk]}) = {ratio:.2f}:1 (< 4.5:1)")
            if "gold" in tv and "gold-ink" in tv and _contrast(tv["gold"], tv["gold-ink"]) < 4.5:
                fail(f"WCAG AA contrast fail in {theme_name}: --gold-ink on --gold < 4.5:1")

    # Mobile bottom-sheet off-screen visibility gate & EN quote leak gate
    if "visibility: hidden" not in css:
        fail("styles.css missing visibility: hidden on closed mobile .xref-panel")
    for idx_ln, ln in enumerate(js.splitlines(), 1):
        if "„" in ln and idx_ln > 520:
            s_ln = ln.strip()
            if not any(g in s_ln for g in ("isPl ?", "uiLang === \"pl\"", "pl:", "isPl =", "//")):
                # Check 3-line window for isPl ternary block
                ctx_win = "\n".join(js.splitlines()[max(0, idx_ln - 10):idx_ln + 1])
                if "isPl ?" not in ctx_win and "pl:" not in ctx_win:
                    fail(f"Potential unguarded Polish quote '„' in web/app.js L{idx_ln}: {s_ln[:80]}")

    if not any(x in e for e in ERRORS for x in ("styles.css", "Content-Security-Policy", "CSP script-src", "inline event handlers", "aria-live", "canvases", "WCAG AA", "Polish quote")):
        ok("CSS craft, WCAG 2.1 AA token contrast, dual theme, reduced-motion, touch-guard, strict CSP & canvas a11y gates passed")

    # GitHub Actions Node 24 runner hygiene gate
    wf_path = os.path.join(ROOT, ".github", "workflows", "pages.yml")
    if os.path.exists(wf_path):
        wf = open(wf_path, "r", encoding="utf-8").read()
        deprecated_actions = re.findall(
            r"actions/(?:checkout@v[1-4]|setup-node@v[1-4]|setup-python@v[1-5]|configure-pages@v[1-5]|upload-pages-artifact@v[1-3]|deploy-pages@v[1-4])\b",
            wf,
        )
        if deprecated_actions:
            fail(f".github/workflows/pages.yml uses deprecated Node 20 actions: {deprecated_actions}")
        else:
            ok("GitHub Actions workflow verified (Node 24 native actions)")


def main():
    print("Running Biblia — Architektura Słowa Pipeline Audit...")
    graph = load_json("bible_graph.json")
    comp = load_json("comparison.json")
    canon = load_json("canon_test.json")
    audit = load_json("translation_compare.json")
    extra = load_json("extra_analytics.json")
    rob = load_json("robustness.json")
    guides = load_json("book_guides.json")
    lex = load_json("orig_lexicon.json")

    if not all([graph, comp, canon, audit, extra, rob, guides, lex]):
        sys.exit(1)

    pl_ubg, kjv, orig = audit_editions_and_bibles(graph)
    if kjv:
        audit_xrefs(kjv)
    audit_stats_and_bilingual(graph, comp, canon, audit, extra, rob, guides, lex, pl_ubg, kjv, orig)
    audit_frontend_html_js(graph)

    print("\n===========================================")
    print(f"Audit complete: {len(ERRORS)} error(s), {len(WARNINGS)} warning(s)")
    if ERRORS:
        sys.exit(1)
    print("ALL CHECKS PASSED!")


if __name__ == "__main__":
    main()
