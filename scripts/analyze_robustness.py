"""
Robustness & null-model checks for every headline claim in the app.

A. Chapter graph vs. random null models (Erdos-Renyi + degree-preserving configuration model),
   at several edge-strength thresholds, plus Louvain communities vs. genre labels (NMI).
B. Literature benchmark: is the Bible's "long-distance motif" score driven by known textual
   parallels (Chronicles ~ Samuel/Kings, Synoptic Gospels, Jude ~ 2 Peter)?  And is the
   "long-distance" part real structure or just recurrence? (segment-order shuffle null).
C. Canon test with LENGTH CONTROL: every text sampled in equal 340-token windows.
"""
import os
import sys
import json
import math
import random
from collections import defaultdict, Counter

import numpy as np
from scipy import sparse
from scipy.sparse.csgraph import shortest_path
import networkx as nx

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import analyze_all as AA            # noqa: E402
import analyze_canon_test as ACT    # noqa: E402

ROOT = AA.ROOT
WEB_DATA = AA.WEB_DATA
RNG_SEED = 20261228
random.seed(RNG_SEED)
np.random.seed(RNG_SEED)


# --------------------------------------------------------------------------------------
# A. CHAPTER GRAPH vs NULL MODELS
# --------------------------------------------------------------------------------------
def build_chapter_edges():
    kjv = AA.load_json_bom(os.path.join(AA.BIBLES_DIR, "en_kjv.json"))
    offsets, chap_to_book, off = [], [], 0
    for i in range(66):
        n = len(kjv[i]["chapters"])
        offsets.append(off)
        chap_to_book += [i] * n
        off += n
    edges = defaultdict(int)
    with open(os.path.join(AA.DATA_DIR, "cross_references.txt"), encoding="utf-8") as f:
        f.readline()
        for line in f:
            p = line.rstrip("\n").split("\t")
            if len(p) < 3:
                continue
            s, d = AA.parse_osis_ref(p[0]), AA.parse_osis_ref(p[1])
            if not s or not d:
                continue
            try:
                votes = int(p[2])
            except ValueError:
                continue
            if votes < 1:
                continue
            if s[1] > len(kjv[s[0]]["chapters"]) or d[1] > len(kjv[d[0]]["chapters"]):
                continue
            c1, c2 = offsets[s[0]] + s[1] - 1, offsets[d[0]] + d[1] - 1
            if c1 == c2:
                continue
            a, b = (c1, c2) if c1 < c2 else (c2, c1)
            edges[(a, b)] += 1
    return edges, chap_to_book, off


def exact_metrics(G):
    """Exact clustering coefficient C and LCC average shortest path L using SciPy C kernels (~0.05s)."""
    lcc_nodes = max(nx.connected_components(G), key=len)
    A = nx.to_scipy_sparse_array(G, format="csr", dtype=np.float64)
    A.setdiag(0)
    A.eliminate_zeros()
    deg = np.asarray(A.sum(axis=1)).ravel()
    # Exact triangles per node: T_i = ((A @ A) * A).sum(axis=1) / 2 -> C_i = 2*T_i / (d*(d-1))
    tri2 = np.asarray((A @ A).multiply(A).sum(axis=1)).ravel()
    denom = deg * (deg - 1.0)
    c_nodes = np.where(denom > 0, tri2 / np.where(denom > 0, denom, 1.0), 0.0)
    C = float(np.mean(c_nodes))

    if len(lcc_nodes) == G.number_of_nodes():
        A_lcc = A
    else:
        A_lcc = nx.to_scipy_sparse_array(G.subgraph(lcc_nodes), format="csr", dtype=np.float64)
    dist = shortest_path(A_lcc, directed=False, unweighted=True)
    n_l = dist.shape[0]
    L = float(dist.sum() / max(n_l * (n_l - 1), 1))
    return C, L, len(lcc_nodes)


def null_models_for_threshold(edges, n_nodes, thr, reps=3):
    G = nx.Graph()
    G.add_nodes_from(range(n_nodes))
    G.add_edges_from((a, b) for (a, b), w in edges.items() if w >= thr)
    m = G.number_of_edges()
    C, L, lcc = exact_metrics(G)
    deg = [d for _, d in G.degree()]

    er_C, er_L, cf_C, cf_L = [], [], [], []
    for r in range(reps):
        ER = nx.gnm_random_graph(n_nodes, m, seed=RNG_SEED + r)
        c, l, _ = exact_metrics(ER)
        er_C.append(c)
        er_L.append(l)
        CM = nx.Graph(nx.configuration_model(deg, seed=RNG_SEED + 100 + r))
        CM.remove_edges_from(nx.selfloop_edges(CM))
        c, l, _ = exact_metrics(CM)
        cf_C.append(c)
        cf_L.append(l)

    erC, erL = float(np.mean(er_C)), float(np.mean(er_L))
    cfC, cfL = float(np.mean(cf_C)), float(np.mean(cf_L))
    res = {
        "threshold": thr,
        "edges": m,
        "density": round(nx.density(G), 4),
        "avg_degree": round(2 * m / n_nodes, 1),
        "lcc_nodes": lcc,
        "C": round(C, 3), "L": round(L, 2),
        "C_er": round(erC, 3), "L_er": round(erL, 2),
        "C_config": round(cfC, 3), "L_config": round(cfL, 2),
        "sigma_er": round((C / max(erC, 1e-9)) / (L / max(erL, 1e-9)), 2),
        "sigma_config": round((C / max(cfC, 1e-9)) / (L / max(cfL, 1e-9)), 2),
    }
    print(f"  thr>={thr:<3d} m={m:7,d} dens={res['density']:.3f} | C={C:.3f} L={L:.2f} | "
          f"ER C={erC:.3f} L={erL:.2f} | CFG C={cfC:.3f} L={cfL:.2f} | "
          f"sigma_ER={res['sigma_er']:.2f} sigma_CFG={res['sigma_config']:.2f}")
    return res, G


def nmi(labels_a, labels_b):
    n = len(labels_a)
    ca, cb = Counter(labels_a), Counter(labels_b)
    joint = Counter(zip(labels_a, labels_b))
    I = sum((nij / n) * math.log((nij / n) / ((ca[a] / n) * (cb[b] / n))) for (a, b), nij in joint.items())
    Ha = -sum((v / n) * math.log(v / n) for v in ca.values())
    Hb = -sum((v / n) * math.log(v / n) for v in cb.values())
    return 2 * I / max(Ha + Hb, 1e-12)


def run_graph_checks():
    print("=== A. Chapter graph vs. null models ===")
    edges, chap_to_book, n_nodes = build_chapter_edges()
    results = []
    G3 = None
    for thr in (1, 3, 10):
        res, G = null_models_for_threshold(edges, n_nodes, thr)
        results.append(res)
        if thr == 3:
            G3 = G

    # Cross-testament share vs. degree-preserving expectation (weighted by link counts)
    nt_start = AA_NT_START_CHAP(chap_to_book)
    strength = np.zeros(n_nodes)
    cross_w, total_w = 0, 0
    for (a, b), w in edges.items():
        strength[a] += w
        strength[b] += w
        total_w += w
        if (a < nt_start) != (b < nt_start):
            cross_w += w
    s_ot, s_nt = strength[:nt_start].sum(), strength[nt_start:].sum()
    expected_cross = 2 * s_ot * s_nt / (s_ot + s_nt) ** 2
    observed_cross = cross_w / total_w
    print(f"  Cross-testament share: observed={observed_cross:.3f} expected(degree-preserving)={expected_cross:.3f}")

    # Louvain communities (weighted, thr>=3) vs. book & genre labels
    for (a, b), w in edges.items():
        if G3.has_edge(a, b):
            G3[a][b]["weight"] = w
    comms = nx.community.louvain_communities(G3, weight="weight", seed=RNG_SEED, resolution=1.0)
    comms = sorted(comms, key=len, reverse=True)
    modularity = nx.community.modularity(G3, comms, weight="weight")
    node_comm = {}
    for ci, cset in enumerate(comms):
        for nd in cset:
            node_comm[nd] = ci
    nodes = list(range(n_nodes))
    comm_labels = [node_comm.get(nd, -1) for nd in nodes]
    genre_labels = [AA.BOOKS_META[chap_to_book[nd]][5] for nd in nodes]
    book_labels = [chap_to_book[nd] for nd in nodes]
    testament_labels = [AA.BOOKS_META[chap_to_book[nd]][3] for nd in nodes]
    nmi_genre, nmi_book, nmi_test = nmi(comm_labels, genre_labels), nmi(comm_labels, book_labels), nmi(comm_labels, testament_labels)

    comm_out = []
    for ci, cset in enumerate(comms[:12]):
        bc = Counter(chap_to_book[nd] for nd in cset)
        gc = Counter(AA.BOOKS_META[chap_to_book[nd]][5] for nd in cset)
        tc = Counter(AA.BOOKS_META[chap_to_book[nd]][3] for nd in cset)
        comm_out.append({
            "size": len(cset),
            "top_books": [{"b": b, "chapters": c} for b, c in bc.most_common(5)],
            "top_genre_en": gc.most_common(1)[0][0],
            "ot_share": round(tc.get("OT", 0) / len(cset), 2),
        })
    print(f"  Louvain (thr>=3): {len(comms)} communities, modularity={modularity:.3f}, "
          f"NMI(genre)={nmi_genre:.3f}, NMI(book)={nmi_book:.3f}, NMI(testament)={nmi_test:.3f}")
    for c in comm_out[:8]:
        names = ", ".join(f"{AA.BOOKS_META[x['b']][0]}({x['chapters']})" for x in c["top_books"])
        print(f"    size={c['size']:4d} OT={c['ot_share']:.2f} genre={c['top_genre_en']:18s} {names}")

    return {
        "thresholds": results,
        "cross_testament": {"observed": round(observed_cross, 3), "expected": round(expected_cross, 3)},
        "communities": {
            "count": len(comms),
            "modularity": round(modularity, 3),
            "nmi_genre": round(nmi_genre, 3),
            "nmi_book": round(nmi_book, 3),
            "nmi_testament": round(nmi_test, 3),
            "top": comm_out,
        },
    }


def AA_NT_START_CHAP(chap_to_book):
    return chap_to_book.index(39)


# --------------------------------------------------------------------------------------
# B. LITERATURE BENCHMARK ROBUSTNESS
# --------------------------------------------------------------------------------------
def motif_stats(text, n_segments=120, n_shuffles=30):
    tokens = AA.tokenize(text)
    total_words = len(AA.re.findall(r"[a-zA-Z]+", text))
    seg_len = max(len(tokens) // n_segments, 1)
    tri_segs = defaultdict(set)
    for i in range(n_segments):
        seg = tokens[i * seg_len:(i + 1) * seg_len]
        for k in range(len(seg) - 2):
            tri_segs[(seg[k], seg[k + 1], seg[k + 2])].add(i)
    recurring = [sorted(s) for s in tri_segs.values() if len(s) >= 2]
    lr_dist = n_segments // 4

    lengths = np.array([len(s) for s in recurring])
    flat = np.concatenate([np.array(s) for s in recurring]) if recurring else np.array([], dtype=int)
    starts = np.concatenate([[0], np.cumsum(lengths)[:-1]]) if recurring else np.array([], dtype=int)

    def span_count(perm):
        pos = perm[flat]
        mx = np.maximum.reduceat(pos, starts)
        mn = np.minimum.reduceat(pos, starts)
        return int(np.sum((mx - mn) >= lr_dist))

    observed = span_count(np.arange(n_segments))
    rng = np.random.default_rng(RNG_SEED)
    shuffled = [span_count(rng.permutation(n_segments)) for _ in range(n_shuffles)]
    exp_sh = float(np.mean(shuffled))
    return {
        "total_words": total_words,
        "recurring_per_100k": round(100000 * len(recurring) / max(total_words, 1), 1),
        "lr_motifs_per_100k": round(100000 * observed / max(total_words, 1), 1),
        "lr_observed": observed,
        "lr_expected_shuffled": round(exp_sh, 1),
        "lr_ratio_vs_shuffle": round(observed / max(exp_sh, 1e-9), 3),
    }


def run_literature_checks():
    print("\n=== B. Literature benchmark robustness ===")
    kjv = AA.load_json_bom(os.path.join(AA.BIBLES_DIR, "en_kjv.json"))

    def bible_text(exclude=()):
        return " ".join(v for i, b in enumerate(kjv) if i not in exclude for ch in b["chapters"] for v in ch)

    def rb(f):
        with open(os.path.join(AA.BOOKS_DIR, f), encoding="utf-8", errors="ignore") as fh:
            return AA.strip_gutenberg(fh.read())

    # Known textual parallels: 1-2 Chronicles (12,13) ~ Samuel/Kings; Mark (40) & Luke (41) ~ Matthew; Jude (64) ~ 2 Peter
    variants = [
        ("bible_full", "Biblia (pełna, 66 ksiąg)", "Bible (full, 66 books)", bible_text()),
        ("bible_no_chr", "Biblia bez 1–2 Kronik", "Bible minus 1–2 Chronicles", bible_text({12, 13})),
        ("bible_no_parallels", "Biblia bez paraleli (Kroniki, Marek, Łukasz, Juda)", "Bible minus parallels (Chr, Mark, Luke, Jude)", bible_text({12, 13, 40, 41, 64})),
        ("bible_ot", "Tylko Stary Testament", "Old Testament only", bible_text(set(range(39, 66)))),
        ("bible_nt", "Tylko Nowy Testament", "New Testament only", bible_text(set(range(0, 39)))),
    ]
    others = [
        ("shakespeare", "Szekspir (dzieła zebrane)", "Shakespeare (complete)", rb("shakespeare.txt")),
        ("war_peace", "Wojna i pokój", "War and Peace", rb("war_and_peace.txt")),
        ("homer", "Iliada + Odyseja", "Iliad + Odyssey", rb("iliad.txt") + "\n" + rb("odyssey.txt")),
        ("quran", "Koran (Rodwell)", "Quran (Rodwell)", rb("quran_rodwell.txt")),
        ("dante", "Boska Komedia", "Divine Comedy", rb("divine_comedy.txt")),
        ("control", "Antologia 4 autorów", "4-author anthology", "\n".join(rb(f) for f in (
            "ctrl_plato_republic.txt", "ctrl_marcus_aurelius.txt", "ctrl_pride_prejudice.txt", "ctrl_origin_species.txt"))),
    ]
    out = []
    for key, pl, en, txt in variants + others:
        st = motif_stats(txt)
        st.update({"key": key, "name_pl": pl, "name_en": en, "is_bible": key.startswith("bible")})
        out.append(st)
        print(f"  {en:46s} words={st['total_words']:7,d} | LR/100k={st['lr_motifs_per_100k']:6.1f} | "
              f"recurring/100k={st['recurring_per_100k']:7.1f} | obs/shuffle={st['lr_ratio_vs_shuffle']:.3f}")
    return out


# --------------------------------------------------------------------------------------
# C. CANON TEST WITH LENGTH CONTROL (equal 340-token windows)
# --------------------------------------------------------------------------------------
def run_length_controlled_canon(window=340, n_windows=25):
    print("\n=== C. Length-controlled canon test (equal 340-token windows) ===")
    extras = ACT.load_extra_canonical_texts()
    docs = ACT.load_canon_docs("en_kjv.json") + extras
    N = len(docs)
    toks_all = [ACT.tokenize_fair(d["text"]) for d in docs]

    # IDF + canonical book vectors from full canonical books
    def feats(toks):
        c = Counter(toks)
        c.update(f"{toks[i]}_{toks[i+1]}" for i in range(len(toks) - 1))
        return c

    full_feats = [feats(t) for t in toks_all]
    df = Counter()
    for c in full_feats:
        df.update(c.keys())
    max_df = int(0.85 * N)
    idf = {term: math.log((N + 1) / (d + 1)) + 1.0 for term, d in df.items() if 2 <= d <= max_df}

    def vec(c):
        v = {t: (1 + math.log(tf)) * idf[t] for t, tf in c.items() if t in idf}
        nrm = math.sqrt(sum(x * x for x in v.values())) or 1.0
        return {t: x / nrm for t, x in v.items()}

    canon_vecs = [vec(full_feats[i]) for i in range(66)]

    def cos(a, b):
        if len(a) > len(b):
            a, b = b, a
        return sum(x * b.get(t, 0.0) for t, x in a.items())

    rng = random.Random(RNG_SEED)
    scores = []
    for i, toks in enumerate(toks_all):
        sims = []
        if len(toks) <= window:
            starts = [0]
        else:
            starts = [rng.randint(0, len(toks) - window) for _ in range(n_windows)]
        for s in starts:
            wv = vec(feats(toks[s:s + window]))
            sims.append(np.mean([cos(wv, canon_vecs[j]) for j in range(66) if j != i]))
        scores.append(float(np.mean(sims)))

    canon_scores = np.array(scores[:66])
    mu, sd = float(canon_scores.mean()), float(canon_scores.std())
    out = []
    for i, d in enumerate(docs):
        z = (scores[i] - mu) / max(sd, 1e-9)
        out.append({"id": d["id"], "name_pl": d["name_pl"], "name_en": d["name_en"], "group": d["group"],
                    "tokens": len(toks_all[i]), "window_sim": round(scores[i], 4), "z_len_ctrl": round(z, 2)})
    print(f"  Canon window-sim mean={mu:.4f} sd={sd:.4f}")
    for r in out[66:]:
        print(f"  {r['name_en']:34s} [{r['group']:12s}] tokens={r['tokens']:6,d} sim={r['window_sim']:.4f} z={r['z_len_ctrl']:+.2f}")

    grp = defaultdict(list)
    for r in out:
        grp[r["group"]].append(r["z_len_ctrl"])
    group_means = {g: round(float(np.mean(v)), 2) for g, v in grp.items()}
    print("  Group mean z:", group_means)
    return {"window_tokens": window, "windows_per_text": n_windows, "canon_mean": round(mu, 4),
            "canon_sd": round(sd, 4), "group_mean_z": group_means, "books": out}


if __name__ == "__main__":
    result = {
        "graph": run_graph_checks(),
        "literature": run_literature_checks(),
        "canon_length_control": run_length_controlled_canon(),
        "seed": RNG_SEED,
    }
    path = os.path.join(WEB_DATA, "robustness.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, separators=(",", ":"))
    print(f"\nExported {path} ({os.path.getsize(path):,} bytes)")
