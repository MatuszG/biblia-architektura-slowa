import os
import re
import json
import math
from collections import Counter
import numpy as np
from scipy import sparse
import networkx as nx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BIBLES_DIR = os.path.join(ROOT, "data", "bibles")
APO_DIR = os.path.join(ROOT, "data", "apocrypha")
WEB_DATA = os.path.join(ROOT, "web", "data")

with open(os.path.join(WEB_DATA, "bible_graph.json"), "r", encoding="utf-8") as f:
    BIBLE_GRAPH = json.load(f)
BOOKS_META = BIBLE_GRAPH["books"]

# Normalize archaic English so KJV/Enoch/Deuterocanonicals/Fathers and modern Nag Hammadi texts
# share an even lexical playing field (zero archaic-pronoun artifact).
ARCHAIC_MAP = {
    "thou": "you", "thee": "you", "ye": "you", "thy": "your", "thine": "your",
    "hath": "has", "hast": "have", "doth": "does", "dost": "do", "art": "are",
    "wast": "was", "wert": "were", "wilt": "will", "shalt": "shall", "saith": "said",
    "spake": "spoke", "unto": "to", "thereof": "of", "therein": "in", "wherefore": "why",
    "therefore": "so", "behold": "see", "verily": "truly", "brethren": "brothers",
    "shew": "show", "shewed": "showed", "knew": "know", "cometh": "comes", "goeth": "goes",
    "sayeth": "says", "maketh": "makes", "giveth": "gives", "taketh": "takes", "liveth": "lives",
    "loveth": "loves", "knoweth": "knows", "seeth": "sees", "heareth": "hears",
    "whoso": "whoever", "whosoever": "whoever", "whatsoever": "whatever",
    "whence": "where", "hence": "here", "thither": "there", "hither": "here",
    "nay": "no", "yea": "yes", "lest": "unless", "mine": "my", "amongst": "among",
    "betwixt": "between", "straightway": "immediately", "exceeding": "greatly",
}

STOPWORDS = set("""
the and of to in a that is it for as with was on are be by this at from or an which but not have had they his her
she he we you their them were been has will would could should may might can do does did so if no yes all any some
into out up down over under again further then once here there when where why how both each few more most other such
only own same than too very just also now even still back well way much many these those our your its my me him us
who whom whose what about after before between through during without within along across behind beyond upon shall
said say saying came come went go gone made make take took one two three four five six seven eight nine ten first
second third things thing like know see saw look looked little great good long old new own part place because since
while until where when let put set get got give gave tell told ask asked call called name named nor yet thus also
""".split())


def tokenize_fair(text):
    words = re.findall(r"[a-z]{3,}", text.lower())
    out = []
    for w in words:
        w = ARCHAIC_MAP.get(w, w)
        if len(w) > 5 and w.endswith("eth") and w not in ("teeth", "truth", "death", "faith", "mouth", "youth", "earth", "birth", "fifth", "sixth", "ninth", "tenth", "north", "south", "worth"):
            w = w[:-3]
        if len(w) > 5 and w.endswith("est") and w not in ("priest", "forest", "honest", "modest", "manifest", "harvest", "tempest", "request", "contest"):
            w = w[:-3]
        if w not in STOPWORDS and len(w) >= 3:
            out.append(w)
    return out


def strip_gutenberg(text):
    s = re.search(r"\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG", text, re.I)
    if s:
        text = text[s.end():]
    e = re.search(r"\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG", text, re.I)
    if e:
        text = text[:e.start()]
    return text


def slice_between(text, start_marker, end_markers, label):
    if start_marker:
        pos = text.find(start_marker)
        if pos == -1:
            raise ValueError(f"Start marker not found for {label}: {start_marker!r}")
        text = text[pos:]
    for em in end_markers:
        pos = text.find(em)
        if pos != -1:
            text = text[:pos]
    return text.strip()


def era_to_en(era_pl):
    return era_pl.replace("p.n.e.", "BC").replace("n.e.", "AD")


def load_extra_canonical_texts():
    extras = []

    # 1. Deuterocanonical OT books (KJV Apocrypha)
    with open(os.path.join(APO_DIR, "en_kjva.json"), "r", encoding="utf-8-sig") as f:
        kjva = json.load(f)
    deutero_map = {
        68: ("Tobiasza", "Tobit", "~200 p.n.e."),
        69: ("Judyty", "Judith", "~150 p.n.e."),
        71: ("Mądrość Salomona", "Wisdom of Solomon", "~50 p.n.e."),
        72: ("Mądrość Syracha", "Sirach (Ecclesiasticus)", "~180 p.n.e."),
        73: ("Barucha", "Baruch", "~150 p.n.e."),
        78: ("1 Machabejska", "1 Maccabees", "~100 p.n.e."),
        79: ("2 Machabejska", "2 Maccabees", "~120 p.n.e."),
    }
    for idx, (pl, en, era) in deutero_map.items():
        b = kjva[idx]
        txt = " ".join(v for ch in b["chapters"] for v in ch)
        extras.append({
            "id": f"deutero_{idx}", "name_pl": pl, "name_en": en,
            "group": "deutero",
            "group_label_pl": "Deuterokanoniczne (ST)",
            "group_label_en": "Deuterocanonical (OT)",
            "era": era, "era_pl": era, "era_en": era_to_en(era), "text": txt,
        })

    # 2. 1 Book of Enoch
    enoch_raw = strip_gutenberg(open(os.path.join(APO_DIR, "book_of_enoch.txt"), encoding="utf-8", errors="ignore").read())
    m_enoch = re.search(r"CHAPTER\s+I\b", enoch_raw)
    enoch_txt = enoch_raw[m_enoch.start():] if m_enoch else enoch_raw
    extras.append({
        "id": "apo_enoch", "name_pl": "1 Księga Henocha", "name_en": "1 Book of Enoch",
        "group": "ot_apocrypha",
        "group_label_pl": "Apokryf ST (Henoch)",
        "group_label_en": "OT Pseudepigrapha (Enoch)",
        "era": "~300–100 p.n.e.", "era_pl": "~300–100 p.n.e.", "era_en": "~300–100 BC", "text": enoch_txt,
    })

    # 3. Orthodox Apostolic Fathers (non-canonical early Christian control group!)
    fathers_specs = [
        ("didache.txt", "Didache (Nauka Apostołów)", "Didache (Teaching of the Twelve)", "~70–100 n.e.",
         "Chapter 1.", ["Early Christian Writings"]),
        ("first_clement.txt", "1 List Klemensa do Koryntian", "1 Clement (to Corinthians)", "~95 n.e.",
         "CHAPTER 1", ["Early Christian Writings"]),
        ("epistle_barnabas.txt", "List Barnaby", "Epistle of Barnabas", "~70–130 n.e.",
         "Barnabas 1:1", ["Early Christian Writings"]),
        ("ignatius_romans.txt", "Ignacy Antiocheński: Do Rzymian", "Ignatius to the Romans", "~110 n.e.",
         "THE EPISTLE OF IGNATIUS TO THE ROMANS", ["Early Christian Writings"]),
    ]
    for fn, pl, en, era, sm, ems in fathers_specs:
        raw = open(os.path.join(APO_DIR, fn), encoding="utf-8", errors="ignore").read()
        txt = slice_between(raw, sm, ems, fn)
        extras.append({
            "id": fn.replace(".txt", ""), "name_pl": pl, "name_en": en,
            "group": "fathers",
            "group_label_pl": "Ojcowie Apostolscy (Kontrola)",
            "group_label_en": "Apostolic Fathers (Control)",
            "era": era, "era_pl": era, "era_en": era_to_en(era), "text": txt,
        })

    # 4. Rejected Gnostic & Apocryphal NT Gospels (SURGICAL cleaning — no destructive regex!)
    gnostic_specs = [
        ("gospel_of_thomas.txt", "Ewangelia Tomasza (Gnostycka)", "Gospel of Thomas (Gnostic)", "~140 n.e.",
         "These are the secret sayings", ["This page was verified", "This page was modified", "| Nag Hammadi Library |"]),
        ("gospel_of_philip.txt", "Ewangelia Filipa (Gnostycka)", "Gospel of Philip (Gnostic)", "~250 n.e.",
         "A Hebrew makes another Hebrew", ["This page was verified", "This page was modified", "| Nag Hammadi Library |"]),
        ("gospel_of_truth.txt", "Ewangelia Prawdy (Gnostycka)", "Gospel of Truth (Gnostic)", "~150 n.e.",
         "The gospel of truth is joy", ["From Robert M. Grant", "Gnosticism (Harper", "| Nag Hammadi Library |"]),
        ("gospel_of_mary.txt", "Ewangelia Marii Magdaleny", "Gospel of Mary Magdalene", "~160 n.e.",
         "Will matter then", ["The Gospel of Mary", "Archive | Library"]),
        ("apocryphon_of_john.txt", "Apokryf Jana (Gnostycki)", "Apocryphon of John (Gnostic)", "~150 n.e.",
         "The teaching of the savior", ["This page was verified", "This page was modified", "| Nag Hammadi Library |"]),
        ("infancy_thomas.txt", "Ewangelia Dzieciństwa Tomasza", "Infancy Gospel of Thomas", "~150 n.e.",
         "I, Thomas the Israelite", ["Scanned and Edited"]),
        ("gospel_of_peter.txt", "Ewangelia Piotra (Apokryf)", "Gospel of Peter (Apocryphal)", "~150 n.e.",
         "But of the Jews no man washed", ["(For Fragment II", "Scanned and Edited"]),
    ]
    for fn, pl, en, era, sm, ems in gnostic_specs:
        raw = open(os.path.join(APO_DIR, fn), encoding="utf-8", errors="ignore").read()
        txt = slice_between(raw, sm, ems, fn)
        extras.append({
            "id": fn.replace(".txt", ""), "name_pl": pl, "name_en": en,
            "group": "nt_apocrypha",
            "group_label_pl": "Apokryf NT / Gnostycki",
            "group_label_en": "NT / Gnostic Apocrypha",
            "era": era, "era_pl": era, "era_en": era_to_en(era), "text": txt,
        })

    # Verify NO boilerplate truncation happened!
    print("=== Data Cleaning Integrity Audit ===")
    for e in extras:
        toks = tokenize_fair(e["text"])
        top5 = [w for w, _ in Counter(toks).most_common(5)]
        assert len(toks) >= 250, f"Too few tokens in {e['id']}: {len(toks)} (possible bad slice!)"
        print(f"  OK {e['id']:22s} | {len(e['text']):7,d} chars | {len(toks):6,d} tokens | top5={top5}")
    return extras


def compute_tfidf_similarity(docs):
    N = len(docs)
    doc_freq = Counter()
    doc_counters = []
    word_counts = []
    for d in docs:
        toks = tokenize_fair(d["text"])
        word_counts.append(len(toks))
        bigrams = [f"{toks[i]}_{toks[i+1]}" for i in range(len(toks) - 1)]
        c = Counter(toks)
        c.update(bigrams)
        doc_counters.append(c)
        for term in c.keys():
            doc_freq[term] += 1

    max_df = int(0.85 * N)
    vocab = {term: i for i, term in enumerate(t for t, df in doc_freq.items() if 2 <= df <= max_df)}
    V = len(vocab)

    idf = np.zeros(V, dtype=np.float64)
    for term, idx in vocab.items():
        idf[idx] = math.log((N + 1) / (doc_freq[term] + 1)) + 1.0

    rows, cols, vals = [], [], []
    for i, c in enumerate(doc_counters):
        for term, tf in c.items():
            idx = vocab.get(term)
            if idx is not None:
                rows.append(i)
                cols.append(idx)
                vals.append((1.0 + math.log(tf)) * idf[idx])

    X = sparse.csr_matrix((vals, (rows, cols)), shape=(N, V), dtype=np.float64)
    norms = np.sqrt(np.asarray(X.power(2).sum(axis=1)).ravel())
    norms[norms == 0] = 1.0
    X = sparse.diags(1.0 / norms) @ X
    S = (X @ X.T).toarray()
    np.fill_diagonal(S, 0.0)
    return X, S, word_counts, V


def load_canon_docs(edition_file):
    with open(os.path.join(BIBLES_DIR, edition_file), "r", encoding="utf-8-sig") as f:
        data = json.load(f)
    docs = []
    for i, b in enumerate(data):
        txt = " ".join(v for ch in b["chapters"] for v in ch)
        meta = BOOKS_META[i]
        docs.append({
            "id": f"canon_{i:02d}",
            "name_pl": meta["pl"],
            "name_en": meta["en"],
            "group": "canon_ot" if meta["testament"] == "OT" else "canon_nt",
            "group_label_pl": "Kanon ST" if meta["testament"] == "OT" else "Kanon NT",
            "group_label_en": "Canon OT" if meta["testament"] == "OT" else "Canon NT",
            "era": f"{abs(meta['year'])} p.n.e." if meta["year"] < 0 else f"{meta['year']} n.e.",
            "era_pl": f"{abs(meta['year'])} p.n.e." if meta["year"] < 0 else f"{meta['year']} n.e.",
            "era_en": f"{abs(meta['year'])} BC" if meta["year"] < 0 else f"{meta['year']} AD",
            "text": txt,
        })
    return docs


def run_canon_experiment():
    extras = load_extra_canonical_texts()

    # Model 1 (Primary): KJV (archaic-normalized) + all 19 extra texts
    docs = load_canon_docs("en_kjv.json") + extras
    N = len(docs)
    X, S, word_counts, vocab_size = compute_tfidf_similarity(docs)
    print(f"\nPrimary model (KJV normalized): {N} docs, {vocab_size:,} shared terms")

    # Model 2 (Sensitivity check): WEB (modern English!) + all 19 extra texts
    docs_web = load_canon_docs("en_web.json") + extras
    _, S_web, _, vocab_web = compute_tfidf_similarity(docs_web)

    # PCA 2D projection on centered TF-IDF
    X_dense = X.toarray()
    X_centered = X_dense - X_dense.mean(axis=0, keepdims=True)
    U, s_vals, _ = np.linalg.svd(X_centered, full_matrices=False)
    coords_2d = U[:, :2] * s_vals[:2]
    coords_2d[:, 0] /= max(np.max(np.abs(coords_2d[:, 0])), 1e-6)
    coords_2d[:, 1] /= max(np.max(np.abs(coords_2d[:, 1])), 1e-6)

    ot_idx = list(range(0, 39))
    nt_idx = list(range(39, 66))
    canon_idx = list(range(0, 66))
    gospel_idx = [39, 40, 41, 42]

    canon_cohesions = [float(np.mean([S[i, j] for j in canon_idx if j != i])) for i in canon_idx]
    mean_c = float(np.mean(canon_cohesions))
    std_c = float(np.std(canon_cohesions))

    # Sensitivity baseline (modern English WEB)
    canon_cohesions_web = [float(np.mean([S_web[i, j] for j in canon_idx if j != i])) for i in canon_idx]
    mean_web = float(np.mean(canon_cohesions_web))
    std_web = float(np.std(canon_cohesions_web))

    books_out = []
    for i, d in enumerate(docs):
        sim_canon = float(np.mean([S[i, j] for j in canon_idx if j != i]))
        sim_ot = float(np.mean([S[i, j] for j in ot_idx if j != i]))
        sim_nt = float(np.mean([S[i, j] for j in nt_idx if j != i]))
        sim_gospels = float(np.mean([S[i, j] for j in gospel_idx if j != i]))
        z_score = (sim_canon - mean_c) / max(std_c, 1e-6)

        # WEB sensitivity Z-score
        sim_canon_web = float(np.mean([S_web[i, j] for j in canon_idx if j != i]))
        z_web = (sim_canon_web - mean_web) / max(std_web, 1e-6)

        neighbors = sorted([(S[i, j], j) for j in canon_idx if j != i], reverse=True)[:3]
        top3 = [{"pl": docs[j]["name_pl"], "en": docs[j]["name_en"], "sim": round(float(sc), 3)} for sc, j in neighbors]

        books_out.append({
            "idx": i, "id": d["id"],
            "name_pl": d["name_pl"], "name_en": d["name_en"],
            "group": d["group"],
            "group_label_pl": d["group_label_pl"],
            "group_label_en": d["group_label_en"],
            "era": d["era"],
            "era_pl": d["era_pl"],
            "era_en": d["era_en"],
            "words": word_counts[i],
            "sim_canon": round(sim_canon, 4),
            "sim_ot": round(sim_ot, 4),
            "sim_nt": round(sim_nt, 4),
            "sim_gospels": round(sim_gospels, 4),
            "z_score": round(z_score, 2),
            "z_score_web": round(z_web, 2),
            "x": round(float(coords_2d[i, 0]), 4),
            "y": round(float(coords_2d[i, 1]), 4),
            "top_canon_neighbors": top3,
        })

    print(f"\nCanonical 66 avg sim_canon = {mean_c:.4f} (std = {std_c:.4f}) | WEB avg = {mean_web:.4f}")
    print("\n--- Extra-Canonical Books (KJV-norm Z vs Modern-WEB Z) ---")
    for b in books_out[66:]:
        print(f"  {b['name_en']:34s} [{b['group']:12s}] | sim={b['sim_canon']:.4f} | z_KJV={b['z_score']:+.2f} | z_WEB={b['z_score_web']:+.2f} | OT={b['sim_ot']:.4f} | NT={b['sim_nt']:.4f}")

    def eval_scenario(name_pl, name_en, indices, nt_indices_in_set):
        sub_S = S[np.ix_(indices, indices)]
        n_sub = len(indices)
        triu = sub_S[np.triu_indices(n_sub, k=1)]
        mean_sim = float(np.mean(triu))
        THRESH = 0.14
        G = nx.Graph()
        G.add_nodes_from(range(n_sub))
        for a in range(n_sub):
            for b_i in range(a + 1, n_sub):
                if sub_S[a, b_i] >= THRESH:
                    G.add_edge(a, b_i, weight=float(sub_S[a, b_i]))
        dens = nx.density(G)
        clust = nx.average_clustering(G) if G.number_of_edges() > 0 else 0.0
        ot_sub = [k for k in indices if k < 39]
        ot_nt_vals = [S[o, n] for o in ot_sub for n in nt_indices_in_set]
        ot_nt_mean = float(np.mean(ot_nt_vals)) if ot_nt_vals else 0.0
        return {
            "name_pl": name_pl, "name_en": name_en,
            "book_count": n_sub,
            "mean_sim": round(mean_sim, 4),
            "graph_density": round(dens, 4),
            "clustering": round(clust, 4),
            "ot_nt_bridge": round(ot_nt_mean, 4),
        }

    deutero_idx = [i for i, d in enumerate(docs) if d["group"] == "deutero"]
    enoch_idx = [i for i, d in enumerate(docs) if d["group"] == "ot_apocrypha"]
    fathers_idx = [i for i, d in enumerate(docs) if d["group"] == "fathers"]
    gnostic_idx = [i for i, d in enumerate(docs) if d["group"] == "nt_apocrypha"]

    base_sc = eval_scenario("Kanon 66 ksiąg (Baza)", "66-Book Canon (Baseline)", canon_idx, nt_idx)
    sc_deutero = eval_scenario("+ Księgi Deuterokanoniczne (7 ksiąg ST)", "+ Deuterocanonicals (7 OT books)", canon_idx + deutero_idx, nt_idx)
    sc_enoch = eval_scenario("+ 1 Księga Henocha", "+ 1 Book of Enoch", canon_idx + enoch_idx, nt_idx)
    sc_fathers = eval_scenario("+ Ojcowie Apostolscy (4 pisma, ~70–110 n.e.)", "+ Apostolic Fathers (4 texts, ~70–110 AD)", canon_idx + fathers_idx, nt_idx + fathers_idx)
    sc_gnostic = eval_scenario("+ Apokryfy NT i Gnostyckie (7 ewangelii)", "+ Gnostic & NT Apocrypha (7 texts)", canon_idx + gnostic_idx, nt_idx + gnostic_idx)
    sc_all = eval_scenario("+ Wszystkie 19 tekstów pozakanonicznych (85 ksiąg)", "+ All 19 Extra-Canonical Texts (85 books)", list(range(N)), nt_idx + gnostic_idx)

    scenarios = [base_sc, sc_deutero, sc_enoch, sc_fathers, sc_gnostic, sc_all]
    for sc in scenarios:
        sc["delta_sim_pct"] = round(100.0 * (sc["mean_sim"] - base_sc["mean_sim"]) / base_sc["mean_sim"], 1)
        sc["delta_dens_pct"] = round(100.0 * (sc["graph_density"] - base_sc["graph_density"]) / base_sc["graph_density"], 1)
        sc["delta_ot_nt_pct"] = round(100.0 * (sc["ot_nt_bridge"] - base_sc["ot_nt_bridge"]) / base_sc["ot_nt_bridge"], 1)

    print("\n--- Perturbation Scenarios ---")
    for sc in scenarios:
        print(f"  {sc['name_en']:46s} | mean_sim={sc['mean_sim']:.4f} ({sc['delta_sim_pct']:+.1f}%) | "
              f"dens={sc['graph_density']:.3f} ({sc['delta_dens_pct']:+.1f}%) | OT-NT={sc['ot_nt_bridge']:.4f} ({sc['delta_ot_nt_pct']:+.1f}%)")

    gospel_ot_avg = float(np.mean([books_out[i]["sim_ot"] for i in gospel_idx]))
    gospel_nt_avg = float(np.mean([books_out[i]["sim_nt"] for i in gospel_idx]))
    gospel_all_avg = float(np.mean([books_out[i]["sim_canon"] for i in gospel_idx]))
    gnostic_ot_avg = float(np.mean([books_out[i]["sim_ot"] for i in gnostic_idx]))
    gnostic_nt_avg = float(np.mean([books_out[i]["sim_nt"] for i in gnostic_idx]))
    gnostic_all_avg = float(np.mean([books_out[i]["sim_canon"] for i in gnostic_idx]))
    fathers_all_avg = float(np.mean([books_out[i]["sim_canon"] for i in fathers_idx]))
    fathers_ot_avg = float(np.mean([books_out[i]["sim_ot"] for i in fathers_idx]))
    deutero_all_avg = float(np.mean([books_out[i]["sim_canon"] for i in deutero_idx]))

    gospel_compare = [books_out[i] for i in gospel_idx] + [books_out[i] for i in gnostic_idx]

    out = {
        "summary": {
            "total_docs": N,
            "vocab_size": vocab_size,
            "vocab_size_web": vocab_web,
            "canon_mean_sim": round(mean_c, 4),
            "canon_std_sim": round(std_c, 4),
            "canon_mean_sim_web": round(mean_web, 4),
            "gospels_canon_ot_avg": round(gospel_ot_avg, 4),
            "gospels_canon_nt_avg": round(gospel_nt_avg, 4),
            "gospels_canon_all_avg": round(gospel_all_avg, 4),
            "gnostic_ot_avg": round(gnostic_ot_avg, 4),
            "gnostic_nt_avg": round(gnostic_nt_avg, 4),
            "gnostic_all_avg": round(gnostic_all_avg, 4),
            "fathers_all_avg": round(fathers_all_avg, 4),
            "fathers_ot_avg": round(fathers_ot_avg, 4),
            "deutero_all_avg": round(deutero_all_avg, 4),
        },
        "scenarios": scenarios,
        "gospel_compare": gospel_compare,
        "books": books_out,
    }

    out_path = os.path.join(WEB_DATA, "canon_test.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"\nExported {out_path} ({os.path.getsize(out_path):,} bytes)")


if __name__ == "__main__":
    run_canon_experiment()
