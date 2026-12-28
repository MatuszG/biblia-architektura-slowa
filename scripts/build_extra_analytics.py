import os
import re
import json
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")

with open(os.path.join(WEB_DATA, "bible_graph.json"), "r", encoding="utf-8") as f:
    BIBLE_GRAPH = json.load(f)
BOOKS = BIBLE_GRAPH["books"]

kjv = json.load(open(os.path.join(WEB_BIBLES, "en_kjv.json"), encoding="utf-8"))

# Curated entities: (id, pl_label, en_label, category, regex_patterns_in_kjv)
# Categories: "person", "place", "theme"
ENTITIES = [
    # Key People
    ("god", "Bóg (God)", "God", "person", r"\bgod\b"),
    ("lord", "Pan (LORD/JHWH)", "LORD", "person", r"\blord\b"),
    ("jesus", "Jezus / Chrystus", "Jesus / Christ", "person", r"\b(?:jesus|christ)\b"),
    ("spirit", "Duch Święty / Duch", "Spirit", "person", r"\bspirit\b"),
    ("abraham", "Abraham / Abram", "Abraham", "person", r"\b(?:abraham|abram)\b"),
    ("moses", "Mojżesz", "Moses", "person", r"\bmoses\b"),
    ("david", "Dawid", "David", "person", r"\bdavid\b"),
    ("solomon", "Salomon", "Solomon", "person", r"\bsolomon\b"),
    ("isaiah", "Izajasz", "Isaiah", "person", r"\b(?:isaiah|esaias)\b"),
    ("jeremiah", "Jeremiasz", "Jeremiah", "person", r"\b(?:jeremiah|jeremias|jeremy)\b"),
    ("paul", "Paweł", "Paul", "person", r"\bpaul\b"),
    ("peter", "Piotr (Kefas)", "Peter", "person", r"\b(?:peter|cephas)\b"),
    ("john", "Jan", "John", "person", r"\bjohn\b"),
    ("israel", "Izrael / Jakub", "Israel / Jacob", "person", r"\b(?:israel|jacob)\b"),
    ("angel", "Anioł", "Angel", "person", r"\bangels?\b"),
    ("satan", "Szatan / Diabeł", "Satan / Devil", "person", r"\b(?:satan|devil)\b"),

    # Key Places
    ("jerusalem", "Jerozolima", "Jerusalem", "place", r"\bjerusalem\b"),
    ("zion", "Syjon", "Zion", "place", r"\b(?:zion|sion)\b"),
    ("egypt", "Egipt", "Egypt", "place", r"\begypt\b"),
    ("babylon", "Babilon", "Babylon", "place", r"\bbabylon\b"),
    ("jordan", "Jordan", "Jordan", "place", r"\bjordan\b"),
    ("temple", "Świątynia", "Temple", "place", r"\btemple\b"),
    ("heaven", "Niebo / Niebiosa", "Heaven", "place", r"\bheavens?\b"),
    ("galilee", "Galilea", "Galilee", "place", r"\bgalilee\b"),

    # Core Theological Motifs
    ("covenant", "Przymierze", "Covenant", "theme", r"\bcovenants?\b"),
    ("lamb", "Baranek", "Lamb", "theme", r"\blambs?\b"),
    ("shepherd", "Pasterz", "Shepherd", "theme", r"\bshepherds?\b"),
    ("blood", "Krew", "Blood", "theme", r"\bblood\b"),
    ("grace", "Łaska", "Grace", "theme", r"\bgrace\b"),
    ("faith", "Wiara", "Faith", "theme", r"\bfaith\b"),
    ("love", "Miłość", "Love", "theme", r"\blove\b|\bcharity\b"),
    ("light", "Światło", "Light", "theme", r"\blight\b"),
    ("truth", "Prawda", "Truth", "theme", r"\btruth\b"),
    ("mercy", "Miłosierdzie", "Mercy", "theme", r"\bmercy\b|\bmerciful\b"),
    ("salvation", "Zbawienie", "Salvation", "theme", r"\b(?:salvation|save|saved|saviour)\b"),
    ("sin", "Grzech", "Sin", "theme", r"\bsins?\b|\bsinners?\b"),
    ("law", "Prawo / Zakon", "Law", "theme", r"\blaw\b"),
    ("kingdom", "Królestwo", "Kingdom", "theme", r"\bkingdoms?\b"),
    ("peace", "Pokój", "Peace", "theme", r"\bpeace\b"),
    ("cross", "Krzyż", "Cross", "theme", r"\bcross\b|\bcrucifi\w*\b"),
    ("resurrection", "Zmartwychwstanie", "Resurrection", "theme", r"\bresurrection\b|\brisen from the dead\b|\braised from the dead\b|\brose again\b"),
    ("heart", "Serce", "Heart", "theme", r"\bhearts?\b"),
]

def build_entities():
    print("=== Building Biblical Entity & Motif Knowledge Graph ===")
    compiled = [(e[0], re.compile(e[4], re.I)) for e in ENTITIES]
    n_ent = len(ENTITIES)

    # Load per-book cross-reference counts so sample verses pick iconic, well-connected verses
    # balanced across distinct books (and both Testaments when present!) instead of 4 consecutive Gen 1 verses.
    xref_dir = os.path.join(WEB_DATA, "xrefs")
    xref_deg = {}
    for b_idx in range(66):
        xp = os.path.join(xref_dir, f"book_{b_idx:02d}.json")
        if os.path.exists(xp):
            xd = json.load(open(xp, encoding="utf-8"))
            for cv, links in xd.items():
                c_s, v_s = cv.split(":")
                xref_deg[(b_idx, int(c_s), int(v_s))] = len(links) + (links[0][3] if links else 0)

    total_counts = [0] * n_ent
    ot_counts = [0] * n_ent
    nt_counts = [0] * n_ent
    per_book = [[0] * 66 for _ in range(n_ent)]
    cooccur = [[0] * n_ent for _ in range(n_ent)]
    candidate_refs = [[] for _ in range(n_ent)]

    for b_idx in range(66):
        is_ot = b_idx < 39
        chaps = kjv[b_idx]
        for c_idx, verses in enumerate(chaps):
            for v_idx, vtext in enumerate(verses):
                present = []
                for e_i, (_, rx) in enumerate(compiled):
                    hits = len(rx.findall(vtext))
                    if hits > 0:
                        total_counts[e_i] += hits
                        if is_ot:
                            ot_counts[e_i] += hits
                        else:
                            nt_counts[e_i] += hits
                        per_book[e_i][b_idx] += hits
                        present.append(e_i)
                        score = xref_deg.get((b_idx, c_idx + 1, v_idx + 1), 0) + hits * 15
                        candidate_refs[e_i].append((score, b_idx, c_idx + 1, v_idx + 1))
                for a_pos in range(len(present)):
                    ea = present[a_pos]
                    for b_pos in range(a_pos + 1, len(present)):
                        eb = present[b_pos]
                        cooccur[ea][eb] += 1
                        cooccur[eb][ea] += 1

    def pick_diverse_samples(cands):
        cands_sorted = sorted(cands, key=lambda x: x[0], reverse=True)
        ot_c = [x for x in cands_sorted if x[1] < 39]
        nt_c = [x for x in cands_sorted if x[1] >= 39]
        chosen, used_books = [], set()

        def take_from(pool, limit):
            for _, b, c, v in pool:
                if len(chosen) >= limit:
                    break
                if b not in used_books:
                    chosen.append([b, c, v])
                    used_books.add(b)

        if ot_c and nt_c:
            take_from(ot_c, 2)
            take_from(nt_c, 4)
        take_from(cands_sorted, 4)
        if len(chosen) < 4:
            seen = {tuple(x) for x in chosen}
            for _, b, c, v in cands_sorted:
                if len(chosen) >= 4:
                    break
                if (b, c, v) not in seen:
                    chosen.append([b, c, v])
                    seen.add((b, c, v))
        chosen.sort()
        return chosen

    entities_out = []
    for e_i, (eid, pl, en, cat, _) in enumerate(ENTITIES):
        top_books = sorted([(per_book[e_i][b], b) for b in range(66) if per_book[e_i][b] > 0], reverse=True)[:5]
        top_co = sorted([(cooccur[e_i][j], j) for j in range(n_ent) if j != e_i and cooccur[e_i][j] > 0], reverse=True)[:6]
        entities_out.append({
            "id": eid,
            "pl": pl,
            "en": en,
            "category": cat,
            "total": total_counts[e_i],
            "ot": ot_counts[e_i],
            "nt": nt_counts[e_i],
            "per_book": per_book[e_i],
            "top_books": [{"b": b, "count": cnt} for cnt, b in top_books],
            "top_co": [{"idx": j, "count": cnt} for cnt, j in top_co],
            "sample_refs": pick_diverse_samples(candidate_refs[e_i]),
        })
        print(f"  {eid:14s} | total={total_counts[e_i]:6,d} | OT={ot_counts[e_i]:5,d} | NT={nt_counts[e_i]:5,d}")

    # Build sparse edge list of strongest verse-level co-occurrences (excluding ubiquitous God/LORD self-dominance cap handled in UI)
    edges = []
    for i in range(n_ent):
        for j in range(i + 1, n_ent):
            if cooccur[i][j] >= 12:
                edges.append([i, j, cooccur[i][j]])
    edges.sort(key=lambda x: x[2], reverse=True)
    return {"entities": entities_out, "edges": edges[:260]}


# Curated guided study paths (verified against KJV/UBG verse indices!)
STUDY_PATHS = [
    {
        "id": "creation_to_new",
        "title_pl": "Od stworzenia do nowego nieba",
        "title_en": "From Creation to the New Creation",
        "desc_pl": "Zobacz jak pierwsza i ostatnia księga Biblii tworzą idealną klamrę kompozycyjną (ok. 1500 lat różnicy).",
        "desc_en": "See how the first and last books of the Bible form an exact bookend across ~1,500 years.",
        "steps": [
            {"b": 0, "c": 1, "v": 1, "note_pl": "Początek czasu, materii i stworzenia.", "note_en": "The beginning of time, matter, and creation."},
            {"b": 18, "c": 33, "v": 6, "note_pl": "Stworzenie przez Słowo Pana i tchnienie Ducha.", "note_en": "Creation by the Word of the LORD and His breath."},
            {"b": 42, "c": 1, "v": 1, "note_pl": "Słowo (Logos) było na początku — i było Bogiem.", "note_en": "The Word (Logos) was in the beginning — and was God."},
            {"b": 46, "c": 5, "v": 17, "note_pl": "Nowe stworzenie w Chrystusie.", "note_en": "A new creation in Christ."},
            {"b": 65, "c": 21, "v": 1, "note_pl": "Nowe niebo i nowa ziemia — klamra z Rdz 1:1.", "note_en": "A new heaven and new earth — echoing Gen 1:1."},
            {"b": 65, "c": 22, "v": 2, "note_pl": "Powrót Drzewa Życia z ogrodu Eden.", "note_en": "The Tree of Life returns from Eden."},
        ],
    },
    {
        "id": "messianic_prophecies",
        "title_pl": "Proroctwa mesjańskie: ST → NT",
        "title_en": "Messianic Prophecies: OT → NT",
        "desc_pl": "Prześledź zapowiedzi pisane 500–1000 lat przed narodzinami Jezusa i ich wypełnienie w Nowym Testamencie.",
        "desc_en": "Trace prophecies written 500–1,000 years before Jesus and their New Testament fulfillment.",
        "steps": [
            {"b": 0, "c": 3, "v": 15, "note_pl": "Protoewangelia: potomstwo niewiasty zmiażdży głowę węża.", "note_en": "First promise: the seed of the woman will crush the serpent."},
            {"b": 32, "c": 5, "v": 2, "note_pl": "Miejsce narodzin: Betlejem Efrata (~700 p.n.e.).", "note_en": "Birthplace foretold: Bethlehem (~700 BC)."},
            {"b": 22, "c": 9, "v": 6, "note_pl": "Dziecię zwane „Bogiem Mocnym, Ojcem Wieczności”.", "note_en": "A child called 'Mighty God, Everlasting Father'."},
            {"b": 18, "c": 22, "v": 16, "note_pl": "Opis przebitych rąk i nóg (~1000 p.n.e.).", "note_en": "Pierced hands and feet described (~1000 BC)."},
            {"b": 22, "c": 53, "v": 5, "note_pl": "Cierpiący Sługa przebity za nasze grzechy (~700 p.n.e.).", "note_en": "The Suffering Servant pierced for our sins (~700 BC)."},
            {"b": 41, "c": 24, "v": 27, "note_pl": "Jezus wyjaśnia, jak całe Pismo mówi o Nim.", "note_en": "Jesus explains how all Scripture points to Him."},
        ],
    },
    {
        "id": "divine_name",
        "title_pl": "Imię i natura Boga w obu Testamentach",
        "title_en": "The Name & Nature of God Across Testaments",
        "desc_pl": "Kluczowe wersety ukazujące jedność JHWH ze Starego Testamentu z objawieniem w Chrystusie.",
        "desc_en": "Key verses connecting YHWH of the Old Testament with the revelation of Christ.",
        "steps": [
            {"b": 1, "c": 3, "v": 14, "note_pl": "Objawienie imienia: „JESTEM, KTÓRY JESTEM”.", "note_en": "God reveals His Name: 'I AM THAT I AM'."},
            {"b": 4, "c": 6, "v": 4, "note_pl": "Szema Jisrael: Pan, nasz Bóg, jest jeden.", "note_en": "The Shema: The LORD our God is one LORD."},
            {"b": 22, "c": 44, "v": 6, "note_pl": "JHWH: „Ja jestem pierwszy i ostatni”.", "note_en": "YHWH: 'I am the first, and I am the last'."},
            {"b": 42, "c": 8, "v": 58, "note_pl": "Jezus używa tego samego czasu teraźniejszego: „Ja jestem”.", "note_en": "Jesus uses the same present tense: 'I am'."},
            {"b": 42, "c": 10, "v": 30, "note_pl": "„Ja i Ojciec jedno jesteśmy.”", "note_en": "'I and my Father are one.'"},
            {"b": 65, "c": 1, "v": 17, "note_pl": "Zmartwychwstały Jezus: „Ja jestem pierwszy i ostatni”.", "note_en": "The risen Jesus: 'I am the first and the last'."},
        ],
    },
    {
        "id": "grace_and_salvation",
        "title_pl": "Łaska, wiara i odkupienie",
        "title_en": "Grace, Faith & Redemption",
        "desc_pl": "Czerwona nić Ewangelii biegnąca od Proroków przez Ewangelię do Listów Apostolskich.",
        "desc_en": "The scarlet thread of the Gospel running from the Prophets through the Epistles.",
        "steps": [
            {"b": 34, "c": 2, "v": 4, "note_pl": "„Sprawiedliwy z wiary żyć będzie” (Habakuk).", "note_en": "'The just shall live by his faith' (Habakkuk)."},
            {"b": 42, "c": 3, "v": 16, "note_pl": "Sedno Ewangelii: miłość Boga dająca Syna.", "note_en": "The heart of the Gospel: God's love in His Son."},
            {"b": 44, "c": 5, "v": 8, "note_pl": "Miłość okazana wtedy, gdy byliśmy grzesznikami.", "note_en": "Love shown while we were still sinners."},
            {"b": 48, "c": 2, "v": 8, "note_pl": "Zbawienie z łaski przez wiarę — dar Boży.", "note_en": "Saved by grace through faith — God's gift."},
            {"b": 49, "c": 2, "v": 7, "note_pl": "Uniżenie Chrystusa aż do śmierci na krzyżu.", "note_en": "Christ's humility unto death on the cross."},
        ],
    },
    {
        "id": "hope_in_trials",
        "title_pl": "Nadzieja i pociecha w trudnych chwilach",
        "title_en": "Hope & Comfort in Difficult Times",
        "desc_pl": "Wersety-kotwice łączące Psalmy, Proroków i Nowy Testament w jedną obietnicę pokoju.",
        "desc_en": "Anchor verses weaving Psalms, Prophets, and the New Testament into one promise of peace.",
        "steps": [
            {"b": 18, "c": 23, "v": 4, "note_pl": "Dolina cienia śmierci — „Ty jesteś ze mną”.", "note_en": "Valley of the shadow of death — 'thou art with me'."},
            {"b": 22, "c": 41, "v": 10, "note_pl": "„Nie bój się, bo Ja jestem z tobą”.", "note_en": "'Fear thou not; for I am with thee'."},
            {"b": 39, "c": 11, "v": 28, "note_pl": "Zaproszenie dla spracowanych i obciążonych.", "note_en": "Invitation for the weary and heavy laden."},
            {"b": 44, "c": 8, "v": 28, "note_pl": "Wszystko współdziała dla dobra miłujących Boga.", "note_en": "All things work together for good."},
            {"b": 49, "c": 4, "v": 7, "note_pl": "Pokój Boży przewyższający wszelkie zrozumienie.", "note_en": "The peace of God that surpasses understanding."},
            {"b": 65, "c": 21, "v": 4, "note_pl": "Obietnica otarcia każdej łzy.", "note_en": "Promise that God will wipe away every tear."},
        ],
    },
]

# Verify every single study path verse exists!
for sp in STUDY_PATHS:
    for st in sp["steps"]:
        txt = kjv[st["b"]][st["c"] - 1][st["v"] - 1]
        assert len(txt) > 5, f"Missing verse in {sp['id']}: {st}"

# Build key statistics for the timeline/chronology summary
ot_nt_by_book = []
mat = BIBLE_GRAPH["book_matrix"]
for i, b in enumerate(BOOKS):
    cross = sum(mat[i][j] for j in range(66) if BOOKS[j]["testament"] != b["testament"])
    total = sum(mat[i][j] for j in range(66) if j != i)
    ot_nt_by_book.append({"b": i, "cross": cross, "total": total})

ent_data = build_entities()
out = {
    "entities": ent_data["entities"],
    "entity_edges": ent_data["edges"],
    "study_paths": STUDY_PATHS,
    "book_cross_totals": ot_nt_by_book,
}

out_path = os.path.join(WEB_DATA, "extra_analytics.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print(f"\nExported {out_path} ({os.path.getsize(out_path):,} bytes)")
