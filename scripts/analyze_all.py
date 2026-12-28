import os
import re
import json
import math
from collections import defaultdict, Counter
import numpy as np
from scipy import sparse
from scipy.sparse.csgraph import shortest_path
import networkx as nx
from io_utils import read_json, atomic_write_json, compute_data_version

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
BIBLES_DIR = os.path.join(DATA_DIR, "bibles")
BOOKS_DIR = os.path.join(DATA_DIR, "books")
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")
WEB_XREFS = os.path.join(WEB_DATA, "xrefs")

os.makedirs(WEB_BIBLES, exist_ok=True)
os.makedirs(WEB_XREFS, exist_ok=True)

# 66 canonical Protestant books metadata:
# (osis, pl_name, en_name, testament, category_pl, category_en, author_pl, author_en, year_approx)
BOOKS_META = [
    ("Gen", "Rodzaju", "Genesis", "OT", "Pięcioksiąg", "Pentateuch", "Mojżesz", "Moses", -1440),
    ("Exod", "Wyjścia", "Exodus", "OT", "Pięcioksiąg", "Pentateuch", "Mojżesz", "Moses", -1440),
    ("Lev", "Kapłańska", "Leviticus", "OT", "Pięcioksiąg", "Pentateuch", "Mojżesz", "Moses", -1440),
    ("Num", "Liczb", "Numbers", "OT", "Pięcioksiąg", "Pentateuch", "Mojżesz", "Moses", -1405),
    ("Deut", "Powtórzonego Prawa", "Deuteronomy", "OT", "Pięcioksiąg", "Pentateuch", "Mojżesz", "Moses", -1405),
    ("Josh", "Jozuego", "Joshua", "OT", "Historyczne", "Historical", "Jozue", "Joshua", -1380),
    ("Judg", "Sędziów", "Judges", "OT", "Historyczne", "Historical", "Samuel", "Samuel", -1050),
    ("Ruth", "Rut", "Ruth", "OT", "Historyczne", "Historical", "Samuel", "Samuel", -1020),
    ("1Sam", "1 Samuela", "1 Samuel", "OT", "Historyczne", "Historical", "Samuel / Gad / Natan", "Samuel / Gad / Nathan", -970),
    ("2Sam", "2 Samuela", "2 Samuel", "OT", "Historyczne", "Historical", "Gad / Natan", "Gad / Nathan", -930),
    ("1Kgs", "1 Królewska", "1 Kings", "OT", "Historyczne", "Historical", "Jeremiasz", "Jeremiah", -550),
    ("2Kgs", "2 Królewska", "2 Kings", "OT", "Historyczne", "Historical", "Jeremiasz", "Jeremiah", -550),
    ("1Chr", "1 Kronik", "1 Chronicles", "OT", "Historyczne", "Historical", "Ezdrasz", "Ezra", -430),
    ("2Chr", "2 Kronik", "2 Chronicles", "OT", "Historyczne", "Historical", "Ezdrasz", "Ezra", -430),
    ("Ezra", "Ezdrasza", "Ezra", "OT", "Historyczne", "Historical", "Ezdrasz", "Ezra", -440),
    ("Neh", "Nehemiasza", "Nehemiah", "OT", "Historyczne", "Historical", "Nehemiasz", "Nehemiah", -430),
    ("Esth", "Estery", "Esther", "OT", "Historyczne", "Historical", "Mardocheusz", "Mordecai", -465),
    ("Job", "Hioba", "Job", "OT", "Poetyckie i Mądrościowe", "Wisdom & Poetry", "Nieznany / Hiob", "Unknown / Job", -1800),
    ("Ps", "Psalmów", "Psalms", "OT", "Poetyckie i Mądrościowe", "Wisdom & Poetry", "Dawid i inni", "David & others", -1000),
    ("Prov", "Przysłów", "Proverbs", "OT", "Poetyckie i Mądrościowe", "Wisdom & Poetry", "Salomon i inni", "Solomon & others", -950),
    ("Eccl", "Kaznodziei", "Ecclesiastes", "OT", "Poetyckie i Mądrościowe", "Wisdom & Poetry", "Salomon", "Solomon", -935),
    ("Song", "Pieśń nad Pieśniami", "Song of Solomon", "OT", "Poetyckie i Mądrościowe", "Wisdom & Poetry", "Salomon", "Solomon", -965),
    ("Isa", "Izajasza", "Isaiah", "OT", "Prorocy Więksi", "Major Prophets", "Izajasz", "Isaiah", -700),
    ("Jer", "Jeremiasza", "Jeremiah", "OT", "Prorocy Więksi", "Major Prophets", "Jeremiasz", "Jeremiah", -585),
    ("Lam", "Lamentacje", "Lamentations", "OT", "Prorocy Więksi", "Major Prophets", "Jeremiasz", "Jeremiah", -586),
    ("Ezek", "Ezechiela", "Ezekiel", "OT", "Prorocy Więksi", "Major Prophets", "Ezechiel", "Ezekiel", -570),
    ("Dan", "Daniela", "Daniel", "OT", "Prorocy Więksi", "Major Prophets", "Daniel", "Daniel", -535),
    ("Hos", "Ozeasza", "Hosea", "OT", "Prorocy Mniejsi", "Minor Prophets", "Ozeasz", "Hosea", -715),
    ("Joel", "Joela", "Joel", "OT", "Prorocy Mniejsi", "Minor Prophets", "Joel", "Joel", -830),
    ("Amos", "Amosa", "Amos", "OT", "Prorocy Mniejsi", "Minor Prophets", "Amos", "Amos", -755),
    ("Obad", "Abdiasza", "Obadiah", "OT", "Prorocy Mniejsi", "Minor Prophets", "Abdiasz", "Obadiah", -586),
    ("Jonah", "Jonasza", "Jonah", "OT", "Prorocy Mniejsi", "Minor Prophets", "Jonasz", "Jonah", -760),
    ("Mic", "Micheasza", "Micah", "OT", "Prorocy Mniejsi", "Minor Prophets", "Micheasz", "Micah", -700),
    ("Nah", "Nahuma", "Nahum", "OT", "Prorocy Mniejsi", "Minor Prophets", "Nahum", "Nahum", -630),
    ("Hab", "Habakuka", "Habakkuk", "OT", "Prorocy Mniejsi", "Minor Prophets", "Habakuk", "Habakkuk", -605),
    ("Zeph", "Sofoniasza", "Zephaniah", "OT", "Prorocy Mniejsi", "Minor Prophets", "Sofoniasz", "Zephaniah", -625),
    ("Hag", "Aggeusza", "Haggai", "OT", "Prorocy Mniejsi", "Minor Prophets", "Aggeusz", "Haggai", -520),
    ("Zech", "Zachariasza", "Zechariah", "OT", "Prorocy Mniejsi", "Minor Prophets", "Zachariasz", "Zechariah", -518),
    ("Mal", "Malachiasza", "Malachi", "OT", "Prorocy Mniejsi", "Minor Prophets", "Malachiasz", "Malachi", -430),
    ("Matt", "Mateusza", "Matthew", "NT", "Ewangelie", "Gospels", "Mateusz", "Matthew", 60),
    ("Mark", "Marka", "Mark", "NT", "Ewangelie", "Gospels", "Marek", "Mark", 58),
    ("Luke", "Łukasza", "Luke", "NT", "Ewangelie", "Gospels", "Łukasz", "Luke", 61),
    ("John", "Jana", "John", "NT", "Ewangelie", "Gospels", "Jan", "John", 88),
    ("Acts", "Dzieje Apostolskie", "Acts", "NT", "Dzieje", "Acts", "Łukasz", "Luke", 63),
    ("Rom", "Rzymian", "Romans", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 57),
    ("1Cor", "1 Koryntian", "1 Corinthians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 55),
    ("2Cor", "2 Koryntian", "2 Corinthians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 56),
    ("Gal", "Galacjan", "Galatians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 49),
    ("Eph", "Efezjan", "Ephesians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 61),
    ("Phil", "Filipian", "Philippians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 61),
    ("Col", "Kolosan", "Colossians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 61),
    ("1Thess", "1 Tesaloniczan", "1 Thessalonians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 51),
    ("2Thess", "2 Tesaloniczan", "2 Thessalonians", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 51),
    ("1Tim", "1 Tymoteusza", "1 Timothy", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 64),
    ("2Tim", "2 Tymoteusza", "2 Timothy", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 66),
    ("Titus", "Tytusa", "Titus", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 64),
    ("Phlm", "Filemona", "Philemon", "NT", "Listy Pawła", "Pauline Epistles", "Paweł", "Paul", 61),
    ("Heb", "Hebrajczyków", "Hebrews", "NT", "Listy Powszechne", "General Epistles", "Nieznany (krąg Pawła)", "Unknown (Pauline circle)", 68),
    ("Jas", "Jakuba", "James", "NT", "Listy Powszechne", "General Epistles", "Jakub", "James", 48),
    ("1Pet", "1 Piotra", "1 Peter", "NT", "Listy Powszechne", "General Epistles", "Piotr", "Peter", 64),
    ("2Pet", "2 Piotra", "2 Peter", "NT", "Listy Powszechne", "General Epistles", "Piotr", "Peter", 66),
    ("1John", "1 Jana", "1 John", "NT", "Listy Powszechne", "General Epistles", "Jan", "John", 90),
    ("2John", "2 Jana", "2 John", "NT", "Listy Powszechne", "General Epistles", "Jan", "John", 90),
    ("3John", "3 Jana", "3 John", "NT", "Listy Powszechne", "General Epistles", "Jan", "John", 90),
    ("Jude", "Judy", "Jude", "NT", "Listy Powszechne", "General Epistles", "Juda", "Jude", 68),
    ("Rev", "Objawienie Jana", "Revelation", "NT", "Apokalipsa", "Apocalypse", "Jan", "John", 95),
]

OSIS_TO_IDX = {m[0]: i for i, m in enumerate(BOOKS_META)}

STOPWORDS = set("""
the and of to in a that is it for as with was on are be by this at from or an which but not have had they his her
she he we you their them were been has will would could should may might can do does did so if no yes all any some
into out up down over under again further then once here there when where why how both each few more most other such
only own same than too very just also now even still back well way much many these those our your its my me him us
who whom whose what about after before between through during without within along across behind beyond upon unto
thou thee thy thine ye shall shalt hast hath doth art wast wert wilt canst wouldst shouldst unto thereof therein
wherefore therefore wherein whereby whereof saith said say saying unto came come went go gone made make take took
one two three four five six seven eight nine ten first second third day days time man men people things thing
like know knew see saw look looked little great good long old new own part place work life world hand eyes head
""".split())


def load_json_bom(path):
    return read_json(path)


def prepare_multilingual_bibles():
    print("=== 1. Preparing Multilingual Bible Editions (15 complete 66-book editions) ===")
    editions = [
        ("pl_ubg", "Polski — Uwspółcześniona Biblia Gdańska (UBG)", "Polish — Updated Gdańsk Bible (UBG)", "PL", "pl_bg.json"),
        ("en_kjv", "English — King James Version (KJV)", "English — King James Version (KJV)", "EN", "en_kjv.json"),
        ("en_ylt98", "English — Young's Literal Translation (Dosłowny)", "English — Young's Literal Translation (Literal)", "EN", "en_ylt98.json"),
        ("en_web", "English — World English Bible (WEB)", "English — World English Bible (WEB)", "EN", "en_web.json"),
        ("en_asv", "English — American Standard Version (ASV 1901)", "English — American Standard Version (ASV 1901)", "EN", "en_asv.json"),
        ("en_bbe", "English — Basic English (BBE)", "English — Basic English (BBE)", "EN", "en_bbe.json"),
        ("de_sch1951", "Deutsch — Schlachter 1951", "Deutsch — Schlachter 1951", "DE", "de_sch1951.json"),
        ("es_rvr1960", "Español — Reina-Valera 1960", "Español — Reina-Valera 1960", "ES", "es_rvr1960.json"),
        ("fr_apee", "Français — La Bible de l'Épée", "Français — La Bible de l'Épée", "FR", "fr_apee.json"),
        ("it_irb20", "Italiano — Riveduta 2020", "Italiano — Riveduta 2020", "IT", "it_irb20.json"),
        ("pt_nvi", "Português — Nova Versão Internacional", "Português — Nova Versão Internacional", "PT", "pt_nvi.json"),
        ("cs_bkr", "Čeština — Bible kralická", "Čeština — Bible kralická", "CS", "cs_bkr.json"),
        ("la_vulg", "Latina — Vulgata", "Latina — Vulgate", "LA", "la_vulg.json"),
        ("el_fpb", "Ελληνικά — Modern Greek", "Ελληνικά — Modern Greek", "EL", "el_fpb.json"),
    ]
    manifest = []
    for code, label_pl, label_en, lang, fname in editions:
        src = os.path.join(BIBLES_DIR, fname)
        if not os.path.exists(src):
            raise FileNotFoundError(f"Missing raw Bible source: {src}")
        data = load_json_bom(src)
        assert len(data) == 66, f"Expected 66 books in {code}, got {len(data)}"
        compact = [b["chapters"] for b in data]
        assert sum(len(ch) for ch in compact) == 1189, f"Expected 1189 chapters in {code}"
        out_path = os.path.join(WEB_BIBLES, f"{code}.json")
        sz = atomic_write_json(out_path, compact)
        manifest.append({
            "code": code,
            "label": label_pl,
            "label_pl": label_pl,
            "label_en": label_en,
            "lang": lang,
            "rtl": False,
        })
        print(f"  Exported {code}: 66 books / 1189 chaps ({sz:,} bytes)")

    # Combine Original Hebrew (WLC, 39 books) + Original Koine Greek (TR, 27 books)
    # Normalize Masoretic Malachi 3:19–24 -> standard Malachi 4:1–6 so all 1,189 chapters align!
    he_path = os.path.join(BIBLES_DIR, "he_wlc.json")
    grc_path = os.path.join(BIBLES_DIR, "grc_grctr.json")
    he_data = load_json_bom(he_path)
    grc_data = load_json_bom(grc_path)
    assert len(he_data) == 39 and len(grc_data) == 27
    he_chapters = [list(b["chapters"]) for b in he_data]
    # Align Hebrew WLC Joel (upstream had [20, 27, 5] dropping Hebrew ch 4 = KJV Joel 3:1-21)
    joel4_path = os.path.join(BIBLES_DIR, "he_wlc_joel4.json")
    if len(he_chapters[28]) == 3 and len(he_chapters[28][1]) == 27 and len(he_chapters[28][2]) == 5:
        if not os.path.exists(joel4_path):
            raise FileNotFoundError(
                f"Missing {joel4_path}. Run 'python scripts/download_data.py' first to restore Hebrew WLC Joel 4."
            )
        joel4 = load_json_bom(joel4_path)
        assert len(joel4) == 21
        he_chapters[28] = [he_chapters[28][0], he_chapters[28][1] + he_chapters[28][2], joel4]
        print("  Aligned Hebrew WLC Joel 2-3 (restored Joel 4 -> 20+32+21=73 verses)")
    # Normalize Masoretic Malachi 3:19–24 -> standard Malachi 4:1–6 so all 1,189 chapters align!
    if len(he_chapters[38]) == 3 and len(he_chapters[38][2]) == 24:
        mal3 = he_chapters[38][2]
        he_chapters[38] = [he_chapters[38][0], he_chapters[38][1], mal3[:18], mal3[18:]]
        print("  Aligned Hebrew WLC Malachi 3:19-24 -> Malachi 4:1-6 (1189 chapters total)")
    orig_compact = he_chapters + [b["chapters"] for b in grc_data]
    assert len(orig_compact) == 66 and sum(len(ch) for ch in orig_compact) == 1189
    out_path = os.path.join(WEB_BIBLES, "orig_he_grc.json")
    sz = atomic_write_json(out_path, orig_compact)
    manifest.append({
        "code": "orig_he_grc",
        "label": "Oryginał — Hebrajski (WLC) + Grecki (TR)",
        "label_pl": "Oryginał — Hebrajski (WLC) + Grecki (TR)",
        "label_en": "Original — Hebrew (WLC) + Greek (TR)",
        "lang": "HE/GRC",
        "rtl_ot": True,
    })
    print(f"  Exported orig_he_grc: 66 books / 1189 chaps ({sz:,} bytes)")

    atomic_write_json(os.path.join(WEB_DATA, "editions.json"), manifest, indent=2)
    return manifest


def parse_osis_single(ref_str):
    parts = ref_str.strip().split(".")
    if len(parts) < 3:
        return None
    b = OSIS_TO_IDX.get(parts[0])
    if b is None:
        return None
    try:
        return (b, int(parts[1]), int(parts[2]))
    except ValueError:
        return None


def parse_osis_ref(ref_str):
    # Backwards-compatible start verse tuple helper
    return parse_osis_single(ref_str.split("-")[0])


def parse_osis_range(ref_str):
    # e.g. "Isa.52.13-Isa.53.12" -> ((22,52,13), (22,53,12)); single -> ((b,c,v), None)
    halves = ref_str.split("-", 1)
    start = parse_osis_single(halves[0])
    if not start:
        return None, None
    end = parse_osis_single(halves[1]) if len(halves) > 1 else None
    if end == start:
        end = None
    return start, end


def analyze_bible_cross_references():
    print("\n=== 2. Analyzing Bible Cross-Reference Graph ===")
    kjv = load_json_bom(os.path.join(BIBLES_DIR, "en_kjv.json"))

    # Build book & chapter offsets
    books_info = []
    chap_offset = 0
    total_verses = 0
    chap_to_book = []
    for idx, meta in enumerate(BOOKS_META):
        chaps = kjv[idx]["chapters"]
        n_chaps = len(chaps)
        n_verses = sum(len(c) for c in chaps)
        total_verses += n_verses
        books_info.append({
            "id": idx,
            "osis": meta[0],
            "pl": meta[1],
            "en": meta[2],
            "testament": meta[3],
            "category_pl": meta[4],
            "category_en": meta[5],
            "author": meta[6],
            "author_pl": meta[6],
            "author_en": meta[7],
            "year": meta[8],
            "chapters": n_chaps,
            "verses": n_verses,
            "chap_offset": chap_offset,
        })
        for c in range(1, n_chaps + 1):
            chap_to_book.append((idx, c))
        chap_offset += n_chaps

    total_chapters = chap_offset
    print(f"  Books: 66, Chapters: {total_chapters}, Verses: {total_verses}")

    # Parse cross_references.txt
    xref_path = os.path.join(DATA_DIR, "cross_references.txt")
    total_raw = 0
    positive_links = 0
    ot_ot = 0
    nt_nt = 0
    ot_nt = 0
    year_spans = []

    chap_edges = defaultdict(lambda: [0, 0])  # (c1, c2) -> [count, max_votes]
    book_matrix = [[0] * 66 for _ in range(66)]
    verse_degree = Counter()
    verse_xrefs = [defaultdict(list) for _ in range(66)]  # per book -> "c:v" -> list of [tb, tc, tv, votes]
    top_cross_testament = []

    with open(xref_path, "r", encoding="utf-8") as f:
        header = f.readline()
        for line in f:
            parts = line.rstrip("\n").split("\t")
            if len(parts) < 3:
                continue
            src, src_end = parse_osis_range(parts[0])
            dst, dst_end = parse_osis_range(parts[1])
            if not src or not dst:
                continue
            try:
                votes = int(parts[2])
            except ValueError:
                votes = 0
            total_raw += 1
            if votes < 1:
                continue
            positive_links += 1

            sb, sc, sv = src
            db, dc, dv = dst
            if sb == db and sc == dc and sv == dv:
                continue

            # Clamp/validate chapter and verse against KJV versification
            if sc > books_info[sb]["chapters"] or dc > books_info[db]["chapters"]:
                continue
            if sv > len(kjv[sb]["chapters"][sc - 1]) or dv > len(kjv[db]["chapters"][dc - 1]):
                continue

            s_test = books_info[sb]["testament"]
            d_test = books_info[db]["testament"]
            if s_test == "OT" and d_test == "OT":
                ot_ot += 1
            elif s_test == "NT" and d_test == "NT":
                nt_nt += 1
            else:
                ot_nt += 1
                if votes >= 25:
                    top_cross_testament.append((votes, sb, sc, sv, db, dc, dv))

            year_spans.append(abs(books_info[sb]["year"] - books_info[db]["year"]))

            c1 = books_info[sb]["chap_offset"] + (sc - 1)
            c2 = books_info[db]["chap_offset"] + (dc - 1)
            if c1 != c2:
                a, b_c = (c1, c2) if c1 < c2 else (c2, c1)
                entry = chap_edges[(a, b_c)]
                entry[0] += 1
                if votes > entry[1]:
                    entry[1] = votes

            book_matrix[sb][db] += 1
            if sb != db:
                book_matrix[db][sb] += 1

            verse_degree[(sb, sc, sv)] += 1
            verse_degree[(db, dc, dv)] += 1

            # Store bidirectional verse xrefs with optional range end [eb, ec, ev]
            src_range = [src_end[0], src_end[1], src_end[2]] if src_end else None
            dst_range = [dst_end[0], dst_end[1], dst_end[2]] if dst_end else None
            verse_xrefs[sb][f"{sc}:{sv}"].append([db, dc, dv, votes, dst_range])
            verse_xrefs[db][f"{dc}:{dv}"].append([sb, sc, sv, votes, src_range])

    print(f"  Raw rows: {total_raw:,}, Positive-vote links: {positive_links:,}")
    print(f"  OT-OT: {ot_ot:,}, NT-NT: {nt_nt:,}, Cross-Testament (OT<->NT): {ot_nt:,}")

    # Build NetworkX chapter graph to compute true graph topology metrics
    G_chap = nx.Graph()
    G_chap.add_nodes_from(range(total_chapters))
    for (c1, c2), (cnt, max_v) in chap_edges.items():
        G_chap.add_edge(c1, c2, weight=cnt, max_votes=max_v)

    largest_cc = max(nx.connected_components(G_chap), key=len)
    G_lcc = G_chap.subgraph(largest_cc)
    avg_degree = sum(dict(G_chap.degree()).values()) / total_chapters
    clustering = nx.average_clustering(G_chap)
    density = nx.density(G_chap)
    # Approximate avg shortest path on LCC (1189 nodes is fast enough for exact!)
    avg_path = nx.average_shortest_path_length(G_lcc)
    diameter = nx.diameter(G_lcc)

    # Compare clustering & path length with empirical Erdős–Rényi random graphs of exact same (n, m)
    # Using exact SciPy C-speed shortest_path + sparse matrix triangle clustering (~0.05s per graph!)
    def fast_exact_c_l(G):
        A = nx.to_scipy_sparse_array(G, format="csr", dtype=np.float64)
        A.setdiag(0)
        A.eliminate_zeros()
        deg = np.asarray(A.sum(axis=1)).ravel()
        tri2 = np.asarray((A @ A).multiply(A).sum(axis=1)).ravel()
        denom = deg * (deg - 1.0)
        c_val = float(np.mean(np.where(denom > 0, tri2 / np.where(denom > 0, denom, 1.0), 0.0)))
        lcc_n = max(nx.connected_components(G), key=len)
        A_l = A if len(lcc_n) == G.number_of_nodes() else nx.to_scipy_sparse_array(G.subgraph(lcc_n), format="csr", dtype=np.float64)
        dmat = shortest_path(A_l, directed=False, unweighted=True)
        nl = dmat.shape[0]
        l_val = float(dmat.sum() / max(nl * (nl - 1), 1))
        return c_val, l_val

    m_edges = G_chap.number_of_edges()
    er_c_vals, er_l_vals = [], []
    for rep in range(3):
        G_er = nx.gnm_random_graph(total_chapters, m_edges, seed=20261228 + rep)
        ec, el = fast_exact_c_l(G_er)
        er_c_vals.append(ec)
        er_l_vals.append(el)
    c_rand = float(np.mean(er_c_vals))
    l_rand = float(np.mean(er_l_vals))
    small_world_sigma = (clustering / max(c_rand, 1e-6)) / (avg_path / max(l_rand, 1e-6))

    print(f"  Chapter Graph: nodes={total_chapters}, edges={G_chap.number_of_edges():,}, "
          f"avg_deg={avg_degree:.1f}, clustering={clustering:.3f}, avg_path={avg_path:.2f}, "
          f"diameter={diameter}, small_world_sigma={small_world_sigma:.2f}")

    # Export ALL chapter arcs with weight >= 3 (eliminates slider dead-zone!)
    sorted_arcs = sorted(
        [(c1, c2, cnt) for (c1, c2), (cnt, max_v) in chap_edges.items() if cnt >= 3],
        key=lambda x: x[2],
        reverse=True
    )
    arc_list = [[c1, c2, cnt] for (c1, c2, cnt) in sorted_arcs]
    min_arc_weight = min((a[2] for a in arc_list), default=3)

    # Top hub verses
    top_hubs = []
    for (b, c, v), deg in verse_degree.most_common(40):
        top_hubs.append({
            "b": b, "c": c, "v": v, "deg": deg,
            "osis": f"{books_info[b]['osis']} {c}:{v}",
            "pl": f"{books_info[b]['pl']} {c}:{v}"
        })

    # Top cross-testament links (deduplicated)
    seen_ct = set()
    top_ct = []
    for votes, sb, sc, sv, db, dc, dv in sorted(top_cross_testament, reverse=True):
        # Always order OT first, NT second
        if books_info[sb]["testament"] == "NT":
            sb, sc, sv, db, dc, dv = db, dc, dv, sb, sc, sv
        key = (sb, sc, sv, db, dc, dv)
        if key in seen_ct:
            continue
        seen_ct.add(key)
        top_ct.append({
            "ot": [sb, sc, sv],
            "nt": [db, dc, dv],
            "ot_pl": f"{books_info[sb]['pl']} {sc}:{sv}",
            "nt_pl": f"{books_info[db]['pl']} {dc}:{dv}",
            "ot_en": f"{books_info[sb]['en']} {sc}:{sv}",
            "nt_en": f"{books_info[db]['en']} {dc}:{dv}",
            "votes": votes,
            "years_apart": abs(books_info[sb]["year"] - books_info[db]["year"])
        })
        if len(top_ct) >= 60:
            break

    # Export per-book verse cross-reference lookup files (ALL positive links, no 25-cap, preserving ranges!)
    total_stored = 0
    for b_idx in range(66):
        cleaned = {}
        for k, lst in verse_xrefs[b_idx].items():
            best = {}
            for tb, tc, tv, v, rng in lst:
                tk = (tb, tc, tv)
                if tk not in best or v > best[tk][0] or (v == best[tk][0] and rng and not best[tk][1]):
                    best[tk] = (v, rng)
            sorted_links = sorted(
                (
                    [tb, tc, tv, v, list(rng)] if rng else [tb, tc, tv, v]
                    for (tb, tc, tv), (v, rng) in best.items()
                ),
                key=lambda x: x[3],
                reverse=True
            )
            cleaned[k] = sorted_links
            total_stored += len(sorted_links)
        atomic_write_json(os.path.join(WEB_XREFS, f"book_{b_idx:02d}.json"), cleaned)
    print(f"  Exported 66 uncapped xref shards ({total_stored:,} directional verse edges with ranges)")

    data_ver = compute_data_version(WEB_DATA)
    bible_graph_data = {
        "data_version": data_ver,
        "stats": {
            "total_books": 66,
            "total_chapters": total_chapters,
            "total_verses": total_verses,
            "total_raw_xrefs": total_raw,
            "positive_xrefs": positive_links,
            "unique_connected_verses": len(verse_degree),
            "pct_verses_connected": round(100.0 * len(verse_degree) / total_verses, 1),
            "ot_ot": ot_ot,
            "nt_nt": nt_nt,
            "ot_nt": ot_nt,
            "pct_cross_testament": round(100.0 * ot_nt / max(positive_links, 1), 1),
            "avg_year_span": round(float(np.mean(year_spans)), 0),
            "chapter_edges": G_chap.number_of_edges(),
            "avg_chapter_degree": round(avg_degree, 1),
            "clustering_coeff": round(clustering, 3),
            "avg_shortest_path": round(avg_path, 2),
            "diameter": diameter,
            "small_world_sigma": round(small_world_sigma, 2),
            "min_arc_weight": min_arc_weight,
        },
        "books": books_info,
        "book_matrix": book_matrix,
        "arcs": arc_list,
        "top_hubs": top_hubs,
        "top_cross_testament": top_ct,
    }
    out_path = os.path.join(WEB_DATA, "bible_graph.json")
    sz = atomic_write_json(out_path, bible_graph_data)
    print(f"  Exported bible_graph.json ({sz:,} bytes, data_version={data_ver})")


def strip_gutenberg(text):
    start = re.search(r"\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG", text, re.IGNORECASE)
    if start:
        text = text[start.end():]
    end = re.search(r"\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG", text, re.IGNORECASE)
    if end:
        text = text[:end.start()]
    return text


def tokenize(text):
    words = re.findall(r"[a-z]{3,}", text.lower())
    return [w for w in words if w not in STOPWORDS]


def analyze_corpus_unsupervised(name_pl, name_en, authors_pl, authors_en, era_pl, era_en, text, n_segments=120):
    tokens = tokenize(text)
    total_words = len(re.findall(r"[a-zA-Z]+", text))
    vocab_size = len(set(tokens))
    seg_len = max(len(tokens) // n_segments, 1)
    segments = [tokens[i * seg_len:(i + 1) * seg_len] for i in range(n_segments)]

    # Build TF-IDF matrix (unigrams + bigrams) using scipy.sparse
    doc_freq = Counter()
    seg_counters = []
    for seg in segments:
        bigrams = [f"{seg[i]}_{seg[i+1]}" for i in range(len(seg) - 1)]
        c = Counter(seg)
        c.update(bigrams)
        seg_counters.append(c)
        for term in c.keys():
            doc_freq[term] += 1

    # Filter vocabulary: min_df=2, max_df=0.80 * n_segments
    max_df = int(0.80 * n_segments)
    vocab = {term: i for i, term in enumerate(t for t, df in doc_freq.items() if 2 <= df <= max_df)}
    V = len(vocab)

    rows, cols, vals = [], [], []
    idf = np.zeros(V, dtype=np.float64)
    for term, idx in vocab.items():
        idf[idx] = math.log((n_segments + 1) / (doc_freq[term] + 1)) + 1.0

    for i, c in enumerate(seg_counters):
        for term, tf in c.items():
            idx = vocab.get(term)
            if idx is not None:
                rows.append(i)
                cols.append(idx)
                vals.append((1.0 + math.log(tf)) * idf[idx])

    X = sparse.csr_matrix((vals, (rows, cols)), shape=(n_segments, V), dtype=np.float64)
    # L2 normalize rows
    norms = np.sqrt(np.asarray(X.power(2).sum(axis=1)).ravel())
    norms[norms == 0] = 1.0
    X = sparse.diags(1.0 / norms) @ X

    # Cosine similarity matrix (120 x 120)
    S = (X @ X.T).toarray()
    np.fill_diagonal(S, 0.0)

    # Metrics:
    # 1. Long-range similarity (segments >= 25% apart, i.e., |i-j| >= 30)
    lr_vals = []
    cross_half_vals = []
    half = n_segments // 2
    for i in range(n_segments):
        for j in range(i + 1, n_segments):
            if j - i >= n_segments // 4:
                lr_vals.append(S[i, j])
            if i < half and j >= half:
                cross_half_vals.append(S[i, j])

    mean_lr_sim = float(np.mean(lr_vals))
    mean_cross_half = float(np.mean(cross_half_vals))

    # 2. Long-range semantic network graph (|i-j| >= 6, sim >= 0.08)
    G = nx.Graph()
    G.add_nodes_from(range(n_segments))
    THRESH = 0.08
    for i in range(n_segments):
        for j in range(i + 6, n_segments):
            if S[i, j] >= THRESH:
                G.add_edge(i, j, weight=float(S[i, j]))

    lr_density = nx.density(G)
    lr_clustering = nx.average_clustering(G) if G.number_of_edges() > 0 else 0.0
    lr_avg_deg = sum(dict(G.degree()).values()) / n_segments

    # 3. Rare 3-gram long-distance motif reuse (3-grams appearing in segments >= 25% apart)
    trigram_segs = defaultdict(list)
    for i, seg in enumerate(segments):
        seen_in_seg = set()
        for k in range(len(seg) - 2):
            tg = (seg[k], seg[k + 1], seg[k + 2])
            if tg not in seen_in_seg:
                seen_in_seg.add(tg)
                trigram_segs[tg].append(i)
    long_dist_motifs = sum(1 for pos in trigram_segs.values() if pos[-1] - pos[0] >= n_segments // 4)
    motifs_per_100k = round(100000.0 * long_dist_motifs / max(total_words, 1), 1)

    # 4. Downsample similarity matrix to 40x40 for visual heatmap
    H = 40
    block = n_segments // H
    heat = []
    for r in range(H):
        row_vals = []
        for c in range(H):
            sub = S[r * block:(r + 1) * block, c * block:(c + 1) * block]
            row_vals.append(round(float(np.mean(sub)), 4))
        heat.append(row_vals)

    print(f"  {name_en:26s} | words={total_words:7,d} | LR_sim={mean_lr_sim:.4f} | "
          f"CrossHalf={mean_cross_half:.4f} | GraphDens={lr_density:.3f} | "
          f"Clust={lr_clustering:.3f} | Motifs/100k={motifs_per_100k:.1f}")

    return {
        "name_pl": name_pl,
        "name_en": name_en,
        "authors": authors_pl,
        "authors_pl": authors_pl,
        "authors_en": authors_en,
        "era": era_pl,
        "era_pl": era_pl,
        "era_en": era_en,
        "total_words": total_words,
        "vocab_size": vocab_size,
        "mean_lr_sim": round(mean_lr_sim, 4),
        "mean_cross_half_sim": round(mean_cross_half, 4),
        "lr_graph_density": round(lr_density, 4),
        "lr_clustering": round(lr_clustering, 4),
        "lr_avg_degree": round(lr_avg_deg, 1),
        "long_dist_motifs_per_100k": motifs_per_100k,
        "heatmap": heat,
    }


def run_benchmark_comparison():
    print("\n=== 3. Running Fair Algorithmic Comparison Across World Literature ===")
    # 1. Bible (KJV)
    kjv = load_json_bom(os.path.join(BIBLES_DIR, "en_kjv.json"))
    bible_text = " ".join(v for b in kjv for ch in b["chapters"] for v in ch)

    def read_book(fname):
        with open(os.path.join(BOOKS_DIR, fname), "r", encoding="utf-8", errors="ignore") as f:
            return strip_gutenberg(f.read())

    # Multi-author control anthology (4 completely different authors across 2,200 years)
    ctrl_text = "\n".join([
        read_book("ctrl_plato_republic.txt"),
        read_book("ctrl_marcus_aurelius.txt"),
        read_book("ctrl_pride_prejudice.txt"),
        read_book("ctrl_origin_species.txt"),
    ])

    homer_text = read_book("iliad.txt") + "\n" + read_book("odyssey.txt")

    corpora = [
        ("Biblia (KJV)", "The Bible (KJV)", "~40 autorów", "~40 authors", "~1500 lat (1440 p.n.e. – 95 n.e.)", "~1,500 yrs (1440 BC – 95 AD)", bible_text),
        ("Dzieła zebrane Szekspira", "Shakespeare Complete Works", "1 autor", "1 author", "~25 lat (1589 – 1613)", "~25 yrs (1589 – 1613)", read_book("shakespeare.txt")),
        ("Wojna i pokój (Tołstoj)", "War and Peace (Tolstoy)", "1 autor", "1 author", "~6 lat (1863 – 1869)", "~6 yrs (1863 – 1869)", read_book("war_and_peace.txt")),
        ("Iliada i Odyseja (Homer)", "Iliad & Odyssey (Homer)", "1–2 autorów", "1–2 authors", "~VIII w. p.n.e.", "~8th c. BC", homer_text),
        ("Koran (przekład Rodwella)", "The Quran (Rodwell)", "1 źródło", "1 source", "~23 lata (609 – 632 n.e.)", "~23 yrs (609 – 632 AD)", read_book("quran_rodwell.txt")),
        ("Boska Komedia (Dante)", "The Divine Comedy (Dante)", "1 autor", "1 author", "~12 lat (1308 – 1320)", "~12 yrs (1308 – 1320)", read_book("divine_comedy.txt")),
        ("Antologia 4 autorów (Kontrola)", "Multi-Author Control (4 authors)", "4 autorów (Platon, M. Aureliusz, Austen, Darwin)", "4 authors (Plato, M. Aurelius, Austen, Darwin)", "~2200 lat rozpiętości", "~2,200 yr span", ctrl_text),
    ]

    results = []
    for name_pl, name_en, authors_pl, authors_en, era_pl, era_en, txt in corpora:
        res = analyze_corpus_unsupervised(name_pl, name_en, authors_pl, authors_en, era_pl, era_en, txt)
        results.append(res)

    out_path = os.path.join(WEB_DATA, "comparison.json")
    sz = atomic_write_json(out_path, {
        "methodology": {
            "segments": 120,
            "similarity_threshold": 0.08,
            "min_segment_distance": 6,
            "long_range_distance": 30,
            "features": "TF-IDF unigrams + bigrams (English, standardized stopwords)"
        },
        "works": results
    })
    print(f"  Exported comparison.json ({sz:,} bytes)")


if __name__ == "__main__":
    prepare_multilingual_bibles()
    analyze_bible_cross_references()
    run_benchmark_comparison()
    print("\nALL ANALYSIS COMPLETE!")
