import os
import re
import json
from collections import Counter

from io_utils import read_json, atomic_write_json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")

BIBLE_GRAPH = read_json(os.path.join(WEB_DATA, "bible_graph.json"))
BOOKS = BIBLE_GRAPH["books"]

kjv = read_json(os.path.join(WEB_BIBLES, "en_kjv.json"))

# Curated entities: (id, pl_label, en_label, category, regex_patterns_in_kjv)
# Categories: "person", "place", "theme"
ENTITIES = [
    # Key People
    ("god", "Bóg", "God", "person", r"\bgod\b"),
    ("lord", "Pan (JHWH)", "LORD", "person", r"\blord\b"),
    ("jesus", "Jezus Chrystus", "Jesus Christ", "person", r"\b(?:jesus|christ)\b"),
    ("spirit", "Duch Święty", "Holy Spirit", "person", r"\bspirit\b"),
    ("abraham", "Abraham", "Abraham", "person", r"\b(?:abraham|abram)\b"),
    ("moses", "Mojżesz", "Moses", "person", r"\bmoses\b"),
    ("david", "Dawid", "David", "person", r"\bdavid\b"),
    ("solomon", "Salomon", "Solomon", "person", r"\bsolomon\b"),
    ("isaiah", "Izajasz", "Isaiah", "person", r"\b(?:isaiah|esaias)\b"),
    ("jeremiah", "Jeremiasz", "Jeremiah", "person", r"\b(?:jeremiah|jeremias|jeremy)\b"),
    ("paul", "Paweł", "Paul", "person", r"\bpaul\b"),
    ("peter", "Piotr", "Peter", "person", r"\b(?:peter|cephas)\b"),
    ("john", "Jan", "John", "person", r"\bjohn\b"),
    ("noah", "Noe", "Noah", "person", r"\b(?:noah|noe)\b"),
    ("joseph", "Józef", "Joseph", "person", r"\bjoseph\b"),
    ("elijah", "Eliasz", "Elijah", "person", r"\b(?:elijah|elias)\b"),
    ("daniel", "Daniel", "Daniel", "person", r"\bdaniel\b"),
    ("mary", "Maria", "Mary", "person", r"\bmary\b"),
    ("john_baptist", "Jan Chrzciciel", "John the Baptist", "person", r"\bjohn the baptist\b"),
    ("esther", "Estera", "Esther", "person", r"\besther\b"),
    ("job", "Hiob", "Job", "person", r"\bjob\b"),
    ("jonah", "Jonasz", "Jonah", "person", r"\b(?:jonah|jonas)\b"),
    ("timothy", "Tymoteusz", "Timothy", "person", r"\b(?:timothy|timotheus)\b"),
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
    ("sinai", "Synaj", "Sinai", "place", r"\bsinai\b"),
    ("bethlehem", "Betlejem", "Bethlehem", "place", r"\bbeth-?lehem\b"),
    ("nazareth", "Nazaret", "Nazareth", "place", r"\bnazareth\b"),
    ("wilderness", "Pustynia", "Wilderness", "place", r"\bwilderness\b"),
    ("red_sea", "Morze Czerwone", "Red Sea", "place", r"\bred sea\b"),
    ("olives", "Góra Oliwna", "Mount of Olives", "place", r"\bmount of olives\b|\bolivet\b"),
    ("calvary", "Golgota / Kalwaria", "Calvary / Golgotha", "place", r"\b(?:calvary|golgotha)\b"),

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
    ("wisdom", "Mądrość", "Wisdom", "theme", r"\bwisdom\b|\bwise\b"),
    ("prayer", "Modlitwa", "Prayer", "theme", r"\bprayers?\b|\bprayed?\b"),
    ("sacrifice", "Ofiara", "Sacrifice", "theme", r"\bsacrifices?\b|\bofferings?\b"),
    ("forgiveness", "Przebaczenie", "Forgiveness", "theme", r"\bforgive\w*\b"),
    ("promise", "Obietnica", "Promise", "theme", r"\bpromises?\b"),
    ("righteousness", "Sprawiedliwość", "Righteousness", "theme", r"\brighteous\w*\b"),
    ("holiness", "Świętość", "Holiness", "theme", r"\bholiness\b|\bholy\b"),
    ("glory", "Chwała", "Glory", "theme", r"\bglory\b|\bglorious\b"),
    ("hope", "Nadzieja", "Hope", "theme", r"\bhope\b"),
    ("repentance", "Pokuta / Nawrócenie", "Repentance", "theme", r"\brepent\w*\b"),
    ("judgment", "Sąd", "Judgment", "theme", r"\bjudg(?:e|ment|ments)\b"),
    ("eternal_life", "Życie wieczne", "Eternal Life", "theme", r"\b(?:eternal|everlasting) life\b"),
    ("word_of_god", "Słowo Boże", "Word of God", "theme", r"\bword of (?:god|the lord)\b"),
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
            xd = read_json(xp)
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
    {
        "id": "wisdom_and_heart",
        "title_pl": "Mądrość Boża i bojaźń Pana",
        "title_en": "Godly Wisdom & Fear of the LORD",
        "desc_pl": "Od Hioba przez Przysłowia i Kaznodzieję aż po List Jakuba — jedna definicja prawdziwej mądrości.",
        "desc_en": "From Job through Proverbs and Ecclesiastes to James — one portrait of true wisdom.",
        "steps": [
            {"b": 17, "c": 28, "v": 28, "note_pl": "Hiob: bojaźń Pana jest mądrością.", "note_en": "Job: the fear of the Lord, that is wisdom."},
            {"b": 19, "c": 1, "v": 7, "note_pl": "Przysłowia: początek poznania.", "note_en": "Proverbs: the beginning of knowledge."},
            {"b": 19, "c": 3, "v": 5, "note_pl": "Zaufaj Panu całym swoim sercem.", "note_en": "Trust in the LORD with all thine heart."},
            {"b": 20, "c": 12, "v": 13, "note_pl": "Kaznodzieja: konkluzja całego życia człowieka.", "note_en": "Ecclesiastes: the whole duty of man."},
            {"b": 45, "c": 1, "v": 30, "note_pl": "Chrystus stał się dla nas mądrością od Boga.", "note_en": "Christ made unto us wisdom from God."},
            {"b": 58, "c": 1, "v": 5, "note_pl": "Jakub: jeśli komu brak mądrości, niech prosi Boga.", "note_en": "James: if any lack wisdom, let him ask of God."},
        ],
    },
    {
        "id": "covenant_story",
        "title_pl": "Historia Przymierzy: od Noego do Nowego Przymierza",
        "title_en": "Story of the Covenants: Noah to the New Covenant",
        "desc_pl": "Prześledź jedną oś historii zbawienia biegnącą przez 1 500 lat i dwa Testamenty.",
        "desc_en": "Follow the single backbone of redemption history across 1,500 years and both Testaments.",
        "steps": [
            {"b": 0, "c": 9, "v": 13, "note_pl": "Przymierze z Noem — łuk na obłoku.", "note_en": "Noahic covenant — the bow in the cloud."},
            {"b": 0, "c": 12, "v": 3, "note_pl": "Obietnica dla Abrahama: błogosławieństwo dla narodów.", "note_en": "Abrahamic promise: blessing for all nations."},
            {"b": 1, "c": 19, "v": 5, "note_pl": "Przymierze na Synaju: królestwo kapłanów.", "note_en": "Sinai covenant: a kingdom of priests."},
            {"b": 9, "c": 7, "v": 16, "note_pl": "Przymierze z Dawidem: wieczny tron.", "note_en": "Davidic covenant: an everlasting throne."},
            {"b": 23, "c": 31, "v": 31, "note_pl": "Zapowiedź Nowego Przymierza (Jeremiasz).", "note_en": "The New Covenant foretold (Jeremiah)."},
            {"b": 57, "c": 8, "v": 6, "note_pl": "Chrystus Pośrednikiem lepszego przymierza.", "note_en": "Christ, Mediator of a better covenant."},
        ],
    },
    {
        "id": "spirit_and_church",
        "title_pl": "Duch Święty i narodziny Kościoła",
        "title_en": "The Holy Spirit & Birth of the Church",
        "desc_pl": "Od obietnicy proroka Joela przez Pięćdziesiątnicę w Dziejach Apostolskich do owocu Ducha.",
        "desc_en": "From Joel's prophecy through Pentecost in Acts to the fruit of the Spirit.",
        "steps": [
            {"b": 28, "c": 2, "v": 28, "note_pl": "Joel: wyleję mego Ducha na wszelkie ciało.", "note_en": "Joel: I will pour out my Spirit upon all flesh."},
            {"b": 25, "c": 36, "v": 27, "note_pl": "Ezechiel: nowy duch i serce mięsiste.", "note_en": "Ezekiel: a new spirit within you."},
            {"b": 43, "c": 2, "v": 16, "note_pl": "Dzieje: Piotr ogłasza wypełnienie Joela w Pięćdziesiątnicę.", "note_en": "Acts: Peter announces Joel fulfilled at Pentecost."},
            {"b": 47, "c": 5, "v": 22, "note_pl": "Galacjan: owoc Ducha — miłość, radość, pokój.", "note_en": "Galatians: fruit of the Spirit — love, joy, peace."},
            {"b": 48, "c": 4, "v": 3, "note_pl": "Efezjan: zachowujcie jedność Ducha w spójni pokoju.", "note_en": "Ephesians: keep the unity of the Spirit in peace."},
        ],
    },
    {
        "id": "passover_to_cross",
        "title_pl": "Od Paschy do Wieczerzy Pańskiej i Krzyża",
        "title_en": "From Passover to the Last Supper & Cross",
        "desc_pl": "Zobacz, jak krew baranka w Egipcie, Dzień Pojednania i Izajasz 53 spotykają się w jednej ofierze Chrystusa.",
        "desc_en": "Trace how the Passover lamb in Egypt, Yom Kippur, and Isaiah 53 converge in Christ's once-for-all sacrifice.",
        "steps": [
            {"b": 1, "c": 12, "v": 13, "note_pl": "Wyjścia: „Gdy ujrzę krew, ominę was”.", "note_en": "Exodus: 'When I see the blood, I will pass over you.'"},
            {"b": 2, "c": 16, "v": 30, "note_pl": "Kapłańska: przebłaganie i oczyszczenie w Dniu Pojednania.", "note_en": "Leviticus: atonement and cleansing on Yom Kippur."},
            {"b": 22, "c": 53, "v": 7, "note_pl": "Izajasz: „Jak baranek na rzeź prowadzony”.", "note_en": "Isaiah: 'Brought as a lamb to the slaughter.'"},
            {"b": 42, "c": 1, "v": 29, "note_pl": "Jan Chrzciciel: „Oto Baranek Boży, który gładzi grzech świata”.", "note_en": "John: 'Behold the Lamb of God, which taketh away the sin of the world.'"},
            {"b": 41, "c": 22, "v": 20, "note_pl": "Ostatnia Wieczerza: kielich Nowego Przymierza we krwi Jezusa.", "note_en": "Last Supper: the new covenant in Jesus' blood."},
            {"b": 57, "c": 9, "v": 12, "note_pl": "Hebrajczyków: wszedł raz na zawsze przez własną krew.", "note_en": "Hebrews: entered once for all by His own blood."},
        ],
    },
    {
        "id": "minor_prophets_in_nt",
        "title_pl": "Prorocy Mniejsi w Nowym Testamencie",
        "title_en": "The Twelve Minor Prophets in the New Testament",
        "desc_pl": "Krótkie księgi z końca Starego Testamentu okazują się gęstą siecią cytatów u Ewangelistów i Apostołów.",
        "desc_en": "Often-overlooked Minor Prophets form a dense web of direct fulfillments across the Gospels, Acts, and Epistles.",
        "steps": [
            {"b": 27, "c": 11, "v": 1, "note_pl": "Ozeasz: „Z Egiptu wezwałem mego Syna” (→ Mt 2:15).", "note_en": "Hosea: 'Out of Egypt have I called my son' (→ Matt 2:15)."},
            {"b": 29, "c": 9, "v": 11, "note_pl": "Amos: odbudowa przybytku Dawida dla narodów (→ Dz 15:16).", "note_en": "Amos: rebuilding David's fallen tabernacle (→ Acts 15:16)."},
            {"b": 31, "c": 3, "v": 5, "note_pl": "Jonasz: pokuta Niniwy na głos proroka — „tu ktoś większy niż Jonasz” (→ Mt 12:41).", "note_en": "Jonah: Nineveh repents at Jonah's preaching — 'greater than Jonas is here' (→ Matt 12:41)."},
            {"b": 34, "c": 2, "v": 4, "note_pl": "Habakuk: „Sprawiedliwy z wiary żyć będzie” (→ Rz 1:17; Ga 3:11).", "note_en": "Habakkuk: 'The just shall live by his faith' (→ Rom 1:17)."},
            {"b": 37, "c": 9, "v": 9, "note_pl": "Zachariasz: Król sprawiedliwy wjeżdżający na oślęciu (→ Mt 21:5).", "note_en": "Zechariah: lowly King riding upon a donkey (→ Matt 21:5)."},
            {"b": 38, "c": 3, "v": 1, "note_pl": "Malachiasz: posłaniec przygotowujący drogę przed Panem (→ Mk 1:2).", "note_en": "Malachi: messenger preparing the way before the Lord (→ Mark 1:2)."},
        ],
    },
    {
        "id": "prayers_in_fire",
        "title_pl": "Modlitwy w ogniu prób: od Hioba do Getsemani",
        "title_en": "Prayers Through the Fire: Job to Gethsemane",
        "desc_pl": "Jak ludzie wiary rozmawiali z Bogiem w najciemniejszych dolinach i jak sam Chrystus modlił się w cierpieniu.",
        "desc_en": "How believers poured out their hearts in life's darkest valleys — culminating in Christ's prayer in Gethsemane.",
        "steps": [
            {"b": 17, "c": 19, "v": 25, "note_pl": "Hiob pośród popiołu: „Ja wiem, że mój Odkupiciel żyje”.", "note_en": "Job from the ashes: 'I know that my redeemer liveth.'"},
            {"b": 18, "c": 42, "v": 11, "note_pl": "Psalm 42: „Czemu się smucisz, duszo moja? Zaufaj Bogu”.", "note_en": "Psalm 42: 'Why art thou cast down, O my soul? Hope thou in God.'"},
            {"b": 18, "c": 51, "v": 10, "note_pl": "Psalm 51: „Serce czyste stwórz we mnie, o Boże”.", "note_en": "Psalm 51: 'Create in me a clean heart, O God.'"},
            {"b": 26, "c": 9, "v": 18, "note_pl": "Daniel: nie dla naszej sprawiedliwości, lecz dla Twego miłosierdzia.", "note_en": "Daniel: not for our righteousnesses, but for Thy great mercies."},
            {"b": 41, "c": 22, "v": 42, "note_pl": "Getsemani: „Nie moja wola, lecz Twoja niech się stanie”.", "note_en": "Gethsemane: 'Not my will, but thine, be done.'"},
            {"b": 57, "c": 4, "v": 16, "note_pl": "Hebrajczyków: przystąpmy z ufnością do tronu łaski.", "note_en": "Hebrews: come boldly unto the throne of grace."},
        ],
    },
    {
        "id": "resurrection_hope",
        "title_pl": "Zmartwychwstanie i zwycięstwo nad śmiercią",
        "title_en": "Resurrection & Victory Over Death",
        "desc_pl": "Stopniowe odsłanianie prawdy o zmartwychwstaniu ciała od Starego Testamentu aż po pusty grób i nowe stworzenie.",
        "desc_en": "Progressive revelation of bodily resurrection from Old Testament hope to the empty tomb and New Jerusalem.",
        "steps": [
            {"b": 18, "c": 16, "v": 10, "note_pl": "Psalm 16: „Nie pozwolisz Świętemu Twemu ujrzeć skażenia” (→ Dz 2:27).", "note_en": "Psalm 16: 'Neither wilt thou suffer thine Holy One to see corruption.'"},
            {"b": 22, "c": 25, "v": 8, "note_pl": "Izajasz: Pan zniszczy śmierć na wieki i otrze łzy.", "note_en": "Isaiah: He will swallow up death in victory."},
            {"b": 26, "c": 12, "v": 2, "note_pl": "Daniel: obudzą się śpiący w prochu ziemi do życia wiecznego.", "note_en": "Daniel: sleepers in the dust shall awake to everlasting life."},
            {"b": 42, "c": 11, "v": 25, "note_pl": "Jezus: „Ja jestem zmartwychwstaniem i życiem”.", "note_en": "Jesus: 'I am the resurrection, and the life.'"},
            {"b": 45, "c": 15, "v": 55, "note_pl": "1 Koryntian 15: „Gdzież jest, o śmierci, twoje zwycięstwo?”.", "note_en": "1 Corinthians 15: 'O death, where is thy sting?'"},
            {"b": 59, "c": 1, "v": 3, "note_pl": "1 Piotra: zrodzeni na nowo do żywej nadziei przez zmartwychwstanie.", "note_en": "1 Peter: begotten again unto a lively hope by the resurrection."},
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
sz = atomic_write_json(out_path, out)
print(f"\nExported {out_path} ({sz:,} bytes)")
