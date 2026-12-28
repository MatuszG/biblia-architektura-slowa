// Biblia — Architektura Słowa (Interactive Graph, Literature Comparison & Multilingual Reader)

const I18N = {
  pl: {
    appTitle: "Biblia — Architektura Słowa",
    appSubtitle: "Graf 341 528 powiązań · Analiza porównawcza · 15 wydań językowych",
    tabArc: "Tęcza Powiązań",
    tabNetwork: "Graf 66 Ksiąg",
    tabReader: "Czytnik Wielojęzyczny",
    tabCompare: "Porównanie z Książkami",
    tabCanon: "Test Kanonu (Apokryfy)",
    tabAudit: "Audyt Przekładów",
    tabHubs: "Proroctwa i Węzły",
    auditTitle: "Audyt Przekładów: Oryginał Grecko-Hebrajski vs. Klasyczne Przekłady vs. Przekład Nowego Świata (NWT)",
    auditIntro: "Porównanie kluczowych wersetów bezpośrednio z tekstem oryginalnym (hebrajski WLC / grecki Textus Receptus), dosłownym przekładem Younga (YLT), polską UBG oraz angielskim KJV/WEB — zestawione ze znanymi zmianami doktrynalnymi w Przekładzie Nowego Świata (Świadkowie Jehowy). Kliknij dowolny werset, aby zbadać jego kontekst w 15 przekładach i zobaczyć wszystkie odsyłacze.",
    canonTitle: "Eksperyment Kanonu: Co się stanie, gdy dodamy apokryfy?",
    canonIntro: "Przeprowadziliśmy test nienadzorowany (TF-IDF po normalizacji archaizmów, 81 ksiąg we wspólnej przestrzeni 40 664 pojęć): do 66 ksiąg kanonu wstrzyknęliśmy oddzielnie księgi deuterokanoniczne (ST / Septuaginta), 1 Księgę Henocha oraz 7 odrzuconych ewangelii gnostyckich i apokryficznych NT.",
    thScenario: "Scenariusz eksperymentu",
    thBooksCnt: "Księgi",
    thMeanSim: "Średnia spójność",
    thGraphDens: "Gęstość grafu",
    thOtNtBridge: "Most ST ↔ NT",
    canonMapTitle: "Mapa semantyczna 81 ksiąg (PCA / SVD 2D)",
    canonMapDesc: "Najedź na dowolny punkt, aby zobaczyć jego dopasowanie do kanonu (Z-score) i najbliższe księgi biblijne. Zwróć uwagę, jak gnostyckie apokryfy NT (czerwone) odstają od głównego rdzenia Biblii.",
    legCanonOt: "Kanon ST (39)",
    legCanonNt: "Kanon NT (27)",
    legDeutero: "Deuterokanoniczne + Henoch (8)",
    legGnostic: "Apokryfy NT / Gnostyckie (7)",
    gospelShowdownTitle: "4 Ewangelie Kanoniczne vs. 7 Odrzuconych Ewangelii",
    gospelShowdownDesc: "Porównanie zakorzenienia w całym kanonie (oraz więzi ze Starym Testamentem). Kanoniczne Ewangelie są głęboko wplecione w ST; gnostyckie apokryfy tracą tę więź i wykazują ujemny Z-score.",
    apoDetailTitle: "Szczegółowy raport wszystkich 15 ksiąg pozakanonicznych",
    thBook: "Księga",
    thGroup: "Grupa",
    thEra: "Epoka",
    thCanonFit: "Spójność z kanonem",
    thZscore: "Z-score (σ)",
    thOtFit: "Więź ze ST",
    thNeighbors: "Najbliższe księgi w kanonie",
    loadingData: "Ładowanie danych grafu biblijnego i analiz...",
    arcTitle: "Tęcza Powiązań Biblijnych (1 189 rozdziałów)",
    arcDesc: "Każdy łuk łączy dwa rozdziały posiadające wzajemne odsyłacze (cytaty, aluzje, proroctwa). Kolor łuku odpowiada odległości między księgami. Kliknij dowolną księgę na dole, aby odizolować jej sieć powiązań lub przejść do tekstu.",
    filterTestament: "Zakres:",
    optAll: "Wszystkie powiązania",
    optOtNt: "Tylko Stary ↔ Nowy Testament",
    optOt: "Tylko Stary Testament",
    optNt: "Tylko Nowy Testament",
    filterBook: "Księga:",
    optAllBooks: "Wszystkie 66 ksiąg",
    minStrength: "Min. siła:",
    legClose: "Bliskie księgi",
    legMid: "Średni dystans",
    legFar: "Daleki dystans",
    legCross: "Stary ↔ Nowy Testament",
    topoTitle: "Topologia sieci („Efekt Małego Świata”)",
    topoDesc: "Analiza teorii grafów dla 1 189 rozdziałów pokazuje, że Biblia tworzy niezwykle zwartą sieć — średnia odległość między dowolnymi dwoma rozdziałami wynosi zaledwie 1,80 kroku (maksymalna średnica grafu to 3).",
    selectedBookTitle: "Wybrana księga",
    arcBookHint: "Kliknij na pasek księgi pod wykresem lub wybierz ją z listy powyżej, aby zobaczyć jej autora, epokę, statystyki oraz najsilniej powiązane księgi.",
    netTitle: "Graf Powiązań 66 Ksiąg Biblii",
    netDesc: "Węzły ułożone kanonicznie w okręgu według kategorii. Grubość linii oznacza liczbę odsyłaczy między księgami. Kliknij księgę, aby zbadać jej połączenia przez stulecia.",
    edgeThresh: "Próg krawędzi:",
    netSelectPrompt: "Wybierz księgę na grafie",
    langPrimary: "Język 1:",
    langSecondary: "Język 2 (równolegle):",
    langTertiary: "Język 3 (opcjonalnie):",
    btnSearch: "Szukaj",
    readerHint: "Kliknij dowolny werset, aby po prawej stronie zobaczyć wszystkie jego biblijne powiązania z ponad 341 tys. odsyłaczy.",
    xrefTitle: "Odsyłacze wersetu",
    xrefPrompt: "Kliknij werset po lewej stronie, aby zbadać jego powiązania w całej Biblii.",
    compTitle: "Obiektywne porównanie algorytmiczne: Biblia a literatura światowa",
    compIntro: "Aby porównanie było w 100% uczciwe (bez używania ręcznych odsyłaczy biblistów), każde dzieło zostało podzielone na dokładnie 120 równych segmentów i przepuszczone przez ten sam algorytm TF-IDF (unigramy + bigramy, analiza grafu semantycznego oraz rzadkich powracających motywów na dystansie ≥ 25% długości tekstu).",
    thWork: "Dzieło",
    thAuthors: "Autorzy / Epoka",
    thWords: "Słowa",
    thMotifs: "Długodyst. motywy / 100k",
    thLrSim: "Spójność długodyst.",
    thCrossHalf: "Spójność 1. ↔ 2. połowa",
    thDensity: "Gęstość grafu",
    chartMotifsTitle: "Powracające rzadkie motywy na dystansie ≥ 25% dzieła (na 100 tys. słów)",
    chartMotifsDesc: "Zwróć uwagę na porównanie Biblii (~40 autorów, ~1500 lat) z wieloautorską antologią kontrolną (4 autorów z różnych epok) oraz z dziełami pojedynczych autorów.",
    methodTitle: "Wnioski metodologiczne i uczciwa interpretacja",
    heatmapTitle: "Strukturalne „linie papilarne” (mapy samopodobieństwa 40×40)",
    heatmapDesc: "Każdy kwadrat pokazuje podobieństwo treściowe między częścią X a częścią Y danego dzieła. Jasne punkty daleko od przekątnej oznaczają silne nawiązania między początkiem a końcem księgi.",
    ctTitle: "Najsilniejsze mosty: Stary ↔ Nowy Testament",
    ctDesc: "Najwyżej oceniane powiązania łączące proroctwa, psalmy i zapowiedzi Starego Testamentu z ich wypełnieniem w Nowym Testamencie — pisane w odstępie od 500 do 1500 lat.",
    hubsTitle: "Najważniejsze „węzły” (Hubs) całej Biblii",
    hubsDesc: "Wersety o największej liczbie połączeń w całym grafie biblijnym — teologiczne zworniki całej Księgi. Kliknij dowolny, aby otworzyć go w czytniku wielojęzycznym.",
    footerText: "Dane odsyłaczy: OpenBible.info (CC-BY 4.0) · Teksty Biblii: wydania otwarte i domena publiczna (UBG, KJV, BBE, Schlachter, RVR, APEE, Vulgata, WLC, TR) · Książki porównawcze: Project Gutenberg.",
    noneOpt: "— Brak —",
    readBookBtn: "Otwórz w czytniku",
    linksCount: "powiązań",
    yearsApart: "lat różnicy",
    votes: "głosów",
    ot: "ST",
    nt: "NT",
  },
  en: {
    appTitle: "The Bible — Architecture of the Word",
    appSubtitle: "341,528 Cross-References · Literature Benchmark · 15 Language Editions",
    tabArc: "Arc Rainbow",
    tabNetwork: "66-Book Graph",
    tabReader: "Multilingual Reader",
    tabCompare: "Book Comparison",
    tabCanon: "Canon Test (Apocrypha)",
    tabAudit: "Translation Audit",
    tabHubs: "Prophecies & Hubs",
    auditTitle: "Translation Audit: Original Greek/Hebrew vs. Classic Translations vs. New World Translation (NWT)",
    auditIntro: "Side-by-side comparison of landmark doctrinal verses against the original Hebrew (WLC) and Koine Greek (TR) manuscripts, Young's Literal Translation (YLT), Polish UBG, and English KJV/WEB — highlighting documented doctrinal alterations in the Jehovah's Witnesses' New World Translation (NWT).",
    canonTitle: "Canon Stress-Test: What Happens When We Inject Apocrypha?",
    canonIntro: "Using an unsupervised TF-IDF space (40,664 shared terms after normalizing archaic forms across 81 texts), we injected Deuterocanonical OT books (Septuagint), 1 Enoch, and 7 rejected Gnostic & NT Apocryphal Gospels into the 66-book Bible graph.",
    thScenario: "Experiment Scenario",
    thBooksCnt: "Books",
    thMeanSim: "Mean Cohesion",
    thGraphDens: "Graph Density",
    thOtNtBridge: "OT ↔ NT Bridge",
    canonMapTitle: "2D Semantic Map of 81 Books (PCA / SVD)",
    canonMapDesc: "Hover over any point to inspect its Canon Z-score and nearest canonical neighbors. Notice how rejected Gnostic NT Gospels (red) drift outside the biblical core.",
    legCanonOt: "Canon OT (39)",
    legCanonNt: "Canon NT (27)",
    legDeutero: "Deuterocanonical + Enoch (8)",
    legGnostic: "Gnostic / NT Apocrypha (7)",
    gospelShowdownTitle: "4 Canonical Gospels vs. 7 Rejected Gospels",
    gospelShowdownDesc: "Comparing overall canonical cohesion and Old Testament rootedness. Canonical Gospels integrate deeply with the OT; Gnostic apocrypha consistently score negative Z-scores.",
    apoDetailTitle: "Detailed Report of All 15 Extra-Canonical Books",
    thBook: "Book",
    thGroup: "Group",
    thEra: "Era",
    thCanonFit: "Canon Cohesion",
    thZscore: "Z-score (σ)",
    thOtFit: "OT Bridge",
    thNeighbors: "Nearest Canonical Neighbors",
    loadingData: "Loading Bible graph and analysis datasets...",
    arcTitle: "Bible Cross-Reference Rainbow (1,189 Chapters)",
    arcDesc: "Each arc connects two chapters linked by quotations, allusions, or fulfilled prophecy. Arc color reflects distance across Scripture. Click any book bar at the bottom to isolate its network or jump to reading.",
    filterTestament: "Scope:",
    optAll: "All connections",
    optOtNt: "Old ↔ New Testament only",
    optOt: "Old Testament only",
    optNt: "New Testament only",
    filterBook: "Book:",
    optAllBooks: "All 66 books",
    minStrength: "Min strength:",
    legClose: "Nearby books",
    legMid: "Mid-range",
    legFar: "Long-range",
    legCross: "Old ↔ New Testament",
    topoTitle: "Network Topology (“Small-World” Effect)",
    topoDesc: "Graph theory analysis of all 1,189 chapters reveals an extraordinarily tight network — the average shortest path between any two chapters is just 1.80 hops (maximum diameter: 3).",
    selectedBookTitle: "Selected Book",
    arcBookHint: "Click a book bar below the diagram or select one above to inspect its author, era, statistics, and strongest connected books.",
    netTitle: "66-Book Cross-Reference Network",
    netDesc: "Nodes arranged canonically around the circle by category. Edge thickness represents total cross-references between books. Click any book to inspect its links across centuries.",
    edgeThresh: "Edge threshold:",
    netSelectPrompt: "Select a book on the graph",
    langPrimary: "Language 1:",
    langSecondary: "Language 2 (parallel):",
    langTertiary: "Language 3 (optional):",
    btnSearch: "Search",
    readerHint: "Click any verse to inspect all of its cross-references from the 341k+ link graph on the right.",
    xrefTitle: "Verse Cross-References",
    xrefPrompt: "Click a verse on the left to explore its connections across the entire Bible.",
    compTitle: "Fair Algorithmic Comparison: The Bible vs. World Literature",
    compIntro: "To keep the comparison 100% fair (without using hand-curated biblical cross-references), every work was split into exactly 120 equal segments and analyzed with the exact same unsupervised TF-IDF algorithm (unigrams + bigrams, semantic graph density, and rare long-distance motif reuse ≥ 25% apart).",
    thWork: "Work",
    thAuthors: "Authors / Era",
    thWords: "Words",
    thMotifs: "Long-Dist. Motifs / 100k",
    thLrSim: "Long-Range Sim.",
    thCrossHalf: "1st ↔ 2nd Half Sim.",
    thDensity: "Graph Density",
    chartMotifsTitle: "Recurring Rare Motifs ≥ 25% Apart (per 100k words)",
    chartMotifsDesc: "Notice the Bible (~40 authors over ~1,500 years) compared against the 4-author control anthology across centuries and single-author classics.",
    methodTitle: "Methodology & Honest Interpretation",
    heatmapTitle: "Structural “DNA Fingerprints” (40×40 Self-Similarity Heatmaps)",
    heatmapDesc: "Each cell shows thematic similarity between section X and section Y. Bright spots far from the main diagonal reveal long-range callbacks between early and late sections.",
    ctTitle: "Strongest Bridges: Old ↔ New Testament",
    ctDesc: "Highest-voted links connecting Old Testament prophecies, psalms, and foreshadowing with New Testament fulfillment — written 500 to 1,500 years apart.",
    hubsTitle: "Top Theological “Hubs” of the Bible",
    hubsDesc: "The verses with the highest total connectivity across the entire biblical graph. Click any hub to open it in the multilingual reader.",
    footerText: "Cross-references: OpenBible.info (CC-BY 4.0) · Bible texts: open & public domain editions (UBG, KJV, BBE, Schlachter, RVR, APEE, Vulgate, WLC, TR) · Comparison texts: Project Gutenberg.",
    noneOpt: "— None —",
    readBookBtn: "Open in Reader",
    linksCount: "links",
    yearsApart: "yrs apart",
    votes: "votes",
    ot: "OT",
    nt: "NT",
  }
};

const CAT_COLORS = {
  "Pentateuch": "#f59e0b",
  "Historical": "#fb923c",
  "Wisdom & Poetry": "#10b981",
  "Major Prophets": "#14b8a6",
  "Minor Prophets": "#06b6d4",
  "Gospels": "#3b82f6",
  "Acts": "#6366f1",
  "Pauline Epistles": "#8b5cf6",
  "General Epistles": "#c084fc",
  "Apocalypse": "#ec4899"
};

const state = {
  uiLang: "pl",
  graph: null,
  comparison: null,
  canonTest: null,
  translationAudit: null,
  editions: [],
  biblesCache: {},      // code -> 66-book array
  xrefsCache: {},       // bookIdx -> { "c:v": [[tb,tc,tv,votes], ...] }
  arcSelectedBook: -1,
  arcHoveredChap: -1,
  netSelectedBook: 0,
  netHoveredBook: -1,
  readerBook: 0,
  readerChap: 1,
  readerSelectedVerse: 1,
  langPrimary: "pl_ubg",
  langSecondary: "en_kjv",
  langTertiary: "",
};

const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n).toLocaleString(state.uiLang === "pl" ? "pl-PL" : "en-US");

function t(key) {
  return I18N[state.uiLang][key] || key;
}

function bookName(bIdx) {
  const b = state.graph.books[bIdx];
  return state.uiLang === "pl" ? b.pl : b.en;
}

function formatYear(y) {
  if (y < 0) return state.uiLang === "pl" ? `${Math.abs(y)} p.n.e.` : `${Math.abs(y)} BC`;
  return state.uiLang === "pl" ? `${y} n.e.` : `${y} AD`;
}

function applyUiLang() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[state.uiLang][key]) {
      el.textContent = I18N[state.uiLang][key];
    }
  });
  $("uiLangToggle").textContent = state.uiLang === "pl" ? "PL → EN" : "EN → PL";
  if (state.graph) {
    renderKPIs();
    renderTopoStats();
    populateBookDropdowns();
    drawArcDiagram();
    drawNetworkGraph();
    renderNetworkSidebar(state.netSelectedBook);
    renderReaderChapter();
    renderComparison();
    renderCanonTest();
    renderTranslationAudit();
    renderHubsAndProphecies();
  }
}

async function loadBibleEdition(code) {
  if (!code) return null;
  if (state.biblesCache[code]) return state.biblesCache[code];
  const res = await fetch(`data/bibles/${code}.json`);
  const data = await res.json();
  state.biblesCache[code] = data;
  return data;
}

async function loadBookXrefs(bIdx) {
  if (state.xrefsCache[bIdx]) return state.xrefsCache[bIdx];
  const pad = String(bIdx).padStart(2, "0");
  const res = await fetch(`data/xrefs/book_${pad}.json`);
  const data = await res.json();
  state.xrefsCache[bIdx] = data;
  return data;
}

function getVerseText(code, bIdx, chap, verse) {
  const bible = state.biblesCache[code];
  if (!bible) return "";
  const ch = bible[bIdx]?.[chap - 1];
  if (!ch) return "";
  return ch[verse - 1] || "";
}

// ==================== INITIALIZATION ====================
async function init() {
  try {
    const [graphRes, compRes, edRes, canonRes, auditRes] = await Promise.all([
      fetch("data/bible_graph.json"),
      fetch("data/comparison.json"),
      fetch("data/editions.json"),
      fetch("data/canon_test.json"),
      fetch("data/translation_compare.json"),
    ]);
    state.graph = await graphRes.json();
    state.comparison = await compRes.json();
    state.editions = await edRes.json();
    state.canonTest = await canonRes.json();
    state.translationAudit = await auditRes.json();

    // Preload Polish + English KJV for instant reader & hub previews
    await Promise.all([
      loadBibleEdition("pl_ubg"),
      loadBibleEdition("en_kjv"),
      loadBookXrefs(0),
    ]);

    $("loadingBanner").classList.add("hidden");

    setupNavigation();
    populateBookDropdowns();
    populateLanguageDropdowns();
    setupArcControls();
    setupNetworkControls();
    setupReaderControls();

    renderKPIs();
    renderTopoStats();
    drawArcDiagram();
    renderComparison();
    renderCanonTest();
    setupCanonMapHover();
    renderTranslationAudit();
    renderHubsAndProphecies();
    renderReaderChapter();
    selectVerseInReader(1);
  } catch (err) {
    $("loadingBanner").innerHTML = `<span style="color:#f87171">Błąd ładowania danych: ${err.message}. Upewnij się, że strona działa przez serwer HTTP (np. python -m http.server).</span>`;
    console.error(err);
  }
}

function setupNavigation() {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      switchTab(target);
    });
  });

  $("uiLangToggle").addEventListener("click", () => {
    state.uiLang = state.uiLang === "pl" ? "en" : "pl";
    applyUiLang();
  });

  window.addEventListener("resize", () => {
    drawArcDiagram();
    drawNetworkGraph();
    drawCanonMap();
  });
}

function switchTab(tabName) {
  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  if (tabName === "arc") setTimeout(drawArcDiagram, 30);
  if (tabName === "canon") setTimeout(drawCanonMap, 30);
  if (tabName === "network") {
    setTimeout(() => {
      drawNetworkGraph();
      renderNetworkSidebar(state.netSelectedBook);
    }, 30);
  }
}

function jumpToReader(bIdx, chap = 1, verse = 1) {
  state.readerBook = bIdx;
  state.readerChap = chap;
  state.readerSelectedVerse = verse;
  $("readerBook").value = String(bIdx);
  populateChapterDropdown(bIdx, chap);
  switchTab("reader");
  renderReaderChapter().then(() => {
    selectVerseInReader(verse);
    const el = document.querySelector(`.verse-row[data-verse="${verse}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// ==================== KPI & TOPO STATS ====================
function renderKPIs() {
  const s = state.graph.stats;
  const isPl = state.uiLang === "pl";
  const items = [
    { val: fmt(s.positive_xrefs), lbl: isPl ? "Potwierdzonych powiązań wersetów" : "Verified Verse Cross-References" },
    { val: fmt(s.ot_nt), lbl: isPl ? `Mostów Stary ↔ Nowy Testament (${s.pct_cross_testament}%)` : `Old ↔ New Testament Bridges (${s.pct_cross_testament}%)` },
    { val: `${s.pct_verses_connected}%`, lbl: isPl ? `Wersetów w sieci (${fmt(s.unique_connected_verses)} / ${fmt(s.total_verses)})` : `Verses Connected (${fmt(s.unique_connected_verses)} / ${fmt(s.total_verses)})` },
    { val: `~${fmt(s.avg_year_span)} ${isPl ? "lat" : "yrs"}`, lbl: isPl ? "Średnia rozpiętość czasowa powiązania" : "Avg. Time Span per Connection" },
    { val: `${s.avg_shortest_path}`, lbl: isPl ? "Średnia ścieżka między rozdziałami (max 3)" : "Avg. Path Between Chapters (max 3)" },
  ];
  $("kpiGrid").innerHTML = items.map((k) => `
    <div class="kpi-card">
      <div class="kpi-value">${k.val}</div>
      <div class="kpi-label">${k.lbl}</div>
    </div>
  `).join("");
}

function renderTopoStats() {
  const s = state.graph.stats;
  const isPl = state.uiLang === "pl";
  const rows = [
    [fmt(s.chapter_edges), isPl ? "Unikalnych krawędzi między rozdziałami" : "Unique Chapter-to-Chapter Edges"],
    [s.avg_chapter_degree, isPl ? "Średnia liczba powiązanych rozdziałów" : "Avg. Connected Chapters per Chapter"],
    [s.clustering_coeff, isPl ? "Współczynnik klasteryzacji" : "Clustering Coefficient"],
    [s.small_world_sigma, isPl ? "Indeks Małego Świata (σ > 1)" : "Small-World Index (σ > 1)"],
  ];
  $("topoStats").innerHTML = rows.map(([v, l]) => `
    <div class="mini-stat"><strong>${v}</strong><span>${l}</span></div>
  `).join("");
}

function populateBookDropdowns() {
  const prevArc = $("arcBookSelect").value;
  $("arcBookSelect").innerHTML = `<option value="-1">${t("optAllBooks")}</option>` +
    state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${bookName(b.id)} (${b.testament === "OT" ? t("ot") : t("nt")})</option>`).join("");
  if (prevArc) $("arcBookSelect").value = prevArc;

  $("readerBook").innerHTML = state.graph.books.map((b) =>
    `<option value="${b.id}">${b.id + 1}. ${bookName(b.id)}</option>`
  ).join("");
  $("readerBook").value = String(state.readerBook);
  populateChapterDropdown(state.readerBook, state.readerChap);
}

function populateChapterDropdown(bIdx, selectedChap = 1) {
  const n = state.graph.books[bIdx].chapters;
  let html = "";
  const label = state.uiLang === "pl" ? "Rozdział" : "Chapter";
  for (let i = 1; i <= n; i++) {
    html += `<option value="${i}">${label} ${i}</option>`;
  }
  $("readerChapter").innerHTML = html;
  $("readerChapter").value = String(selectedChap);
}

function populateLanguageDropdowns() {
  const opts = state.editions.map((e) => `<option value="${e.code}">${e.label}</option>`).join("");
  $("langPrimary").innerHTML = opts;
  $("langSecondary").innerHTML = `<option value="">${t("noneOpt")}</option>` + opts;
  $("langTertiary").innerHTML = `<option value="">${t("noneOpt")}</option>` + opts;

  $("langPrimary").value = state.langPrimary;
  $("langSecondary").value = state.langSecondary;
  $("langTertiary").value = state.langTertiary;
}

// ==================== TAB 1: ARC DIAGRAM ====================
function setupArcControls() {
  $("arcFilter").addEventListener("change", drawArcDiagram);
  $("arcBookSelect").addEventListener("change", (e) => {
    state.arcSelectedBook = parseInt(e.target.value, 10);
    drawArcDiagram();
    renderArcBookDetails(state.arcSelectedBook);
  });
  $("arcMinSlider").addEventListener("input", (e) => {
    $("arcMinVal").textContent = e.target.value;
    drawArcDiagram();
  });

  const canvas = $("arcCanvas");
  const tooltip = $("arcTooltip");

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padX = 24;
    const usableW = rect.width - padX * 2;
    const totalChaps = state.graph.stats.total_chapters;
    const chapIdx = Math.floor(((x - padX) / usableW) * totalChaps);

    if (chapIdx >= 0 && chapIdx < totalChaps) {
      const book = findBookByChapOffset(chapIdx);
      const localChap = chapIdx - book.chap_offset + 1;
      state.arcHoveredChap = chapIdx;
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.min(x + 14, rect.width - 240) + "px";
      tooltip.style.top = Math.max(e.clientY - rect.top - 58, 10) + "px";
      tooltip.innerHTML = `
        <strong style="color:#e8b86d">${bookName(book.id)} ${localChap}</strong><br/>
        <span style="color:#94a3b8">${book.author} · ${formatYear(book.year)}</span><br/>
        <span style="font-size:0.75rem;color:#38bdf8">${state.uiLang === "pl" ? "Kliknij, aby wybrać księgę" : "Click to select book"}</span>
      `;
    } else {
      tooltip.classList.add("hidden");
    }
  });

  canvas.addEventListener("mouseleave", () => {
    state.arcHoveredChap = -1;
    tooltip.classList.add("hidden");
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padX = 24;
    const usableW = rect.width - padX * 2;
    const totalChaps = state.graph.stats.total_chapters;
    const chapIdx = Math.floor(((x - padX) / usableW) * totalChaps);
    if (chapIdx >= 0 && chapIdx < totalChaps) {
      const book = findBookByChapOffset(chapIdx);
      state.arcSelectedBook = (state.arcSelectedBook === book.id) ? -1 : book.id;
      $("arcBookSelect").value = String(state.arcSelectedBook);
      drawArcDiagram();
      renderArcBookDetails(state.arcSelectedBook);
    }
  });
}

function findBookByChapOffset(chapIdx) {
  const books = state.graph.books;
  for (let i = books.length - 1; i >= 0; i--) {
    if (chapIdx >= books[i].chap_offset) return books[i];
  }
  return books[0];
}

function drawArcDiagram() {
  const canvas = $("arcCanvas");
  if (!canvas || !state.graph) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth;
  const H = wrap.clientHeight;
  if (W === 0 || H === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, W, H);

  const padX = 24;
  const baseY = H - 56;
  const usableW = W - padX * 2;
  const totalChaps = state.graph.stats.total_chapters;
  const ntStartChap = state.graph.books[39].chap_offset; // Matthew = 929

  const filter = $("arcFilter").value;
  const minStrength = parseInt($("arcMinSlider").value, 10);
  const selBook = state.arcSelectedBook;
  const selRange = selBook >= 0
    ? [state.graph.books[selBook].chap_offset, state.graph.books[selBook].chap_offset + state.graph.books[selBook].chapters - 1]
    : null;

  const chapX = (c) => padX + (c / totalChaps) * usableW;

  // Draw arcs
  const arcs = state.graph.arcs;
  let drawn = 0;

  for (let i = 0; i < arcs.length; i++) {
    const [c1, c2, cnt] = arcs[i];
    if (cnt < minStrength) continue;

    const isOT1 = c1 < ntStartChap;
    const isOT2 = c2 < ntStartChap;
    const isCross = isOT1 !== isOT2;

    if (filter === "ot_nt" && !isCross) continue;
    if (filter === "ot" && (!isOT1 || !isOT2)) continue;
    if (filter === "nt" && (isOT1 || isOT2)) continue;

    if (selRange) {
      const in1 = c1 >= selRange[0] && c1 <= selRange[1];
      const in2 = c2 >= selRange[0] && c2 <= selRange[1];
      if (!in1 && !in2) continue;
    }

    const x1 = chapX(c1);
    const x2 = chapX(c2);
    const midX = (x1 + x2) / 2;
    const radius = (x2 - x1) / 2;
    const distRatio = (c2 - c1) / totalChaps;

    let color;
    if (isCross) {
      color = `rgba(168, 85, 247, ${selRange ? 0.55 : Math.min(0.14 + cnt * 0.015, 0.52)})`;
    } else if (distRatio < 0.15) {
      color = `rgba(245, 158, 11, ${selRange ? 0.55 : Math.min(0.12 + cnt * 0.012, 0.45)})`;
    } else if (distRatio < 0.4) {
      color = `rgba(16, 185, 129, ${selRange ? 0.55 : Math.min(0.12 + cnt * 0.012, 0.45)})`;
    } else {
      color = `rgba(56, 189, 248, ${selRange ? 0.55 : Math.min(0.14 + cnt * 0.014, 0.48)})`;
    }

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = selRange ? Math.min(0.8 + cnt * 0.05, 2.4) : Math.min(0.55 + cnt * 0.025, 1.6);
    // Use elliptical arc so even widest cross-Bible arcs fit nicely inside H
    const maxR = baseY - 14;
    const ry = Math.min(radius * 0.72, maxR);
    ctx.ellipse(midX, baseY, radius, ry, 0, Math.PI, 0, false);
    ctx.stroke();
    drawn++;
  }

  // Draw OT / NT divider line
  const ntX = chapX(ntStartChap);
  ctx.save();
  ctx.strokeStyle = "rgba(232, 184, 109, 0.5)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(ntX, 12);
  ctx.lineTo(ntX, baseY + 34);
  ctx.stroke();
  ctx.restore();

  // Draw book bars along bottom with non-overlapping labels
  let lastLabelRight = -100;
  state.graph.books.forEach((b, idx) => {
    const x1 = chapX(b.chap_offset);
    const x2 = chapX(b.chap_offset + b.chapters);
    const w = Math.max(x2 - x1 - 0.8, 1.2);
    const isSel = idx === selBook;

    ctx.fillStyle = isSel ? "#ffffff" : (CAT_COLORS[b.category_en] || "#e8b86d");
    ctx.globalAlpha = selBook >= 0 && !isSel ? 0.35 : 0.9;
    ctx.fillRect(x1, baseY + 4, w, isSel ? 16 : 12);
    ctx.globalAlpha = 1;

    // Label books only when there is enough horizontal room without overlap
    const center = x1 + w / 2;
    const lbl = w > 42 ? bookName(b.id) : b.osis;
    ctx.font = isSel ? "bold 10.5px Inter, sans-serif" : "9.5px Inter, sans-serif";
    const textW = ctx.measureText(lbl).width;
    if (isSel || (w >= 14 && center - textW / 2 > lastLabelRight + 6)) {
      ctx.fillStyle = isSel ? "#ffffff" : "#94a3b8";
      ctx.textAlign = "center";
      ctx.fillText(lbl, center, baseY + 31);
      lastLabelRight = center + textW / 2;
    }
  });

  // OT / NT headers
  ctx.fillStyle = "#e8b86d";
  ctx.font = "600 11px Cinzel, serif";
  ctx.textAlign = "left";
  ctx.fillText(state.uiLang === "pl" ? "STARY TESTAMENT (39 ksiąg)" : "OLD TESTAMENT (39 books)", padX, baseY + 48);
  ctx.textAlign = "right";
  ctx.fillText(state.uiLang === "pl" ? "NOWY TESTAMENT (27 ksiąg)" : "NEW TESTAMENT (27 books)", W - padX, baseY + 48);

  $("arcCountLabel").textContent = state.uiLang === "pl"
    ? `Wyświetlono ${fmt(drawn)} łuków między rozdziałami`
    : `Showing ${fmt(drawn)} chapter-to-chapter arcs`;
}

function renderArcBookDetails(bIdx) {
  const box = $("arcBookDetails");
  if (bIdx < 0) {
    box.innerHTML = `<span class="muted">${t("arcBookHint")}</span>`;
    return;
  }
  const b = state.graph.books[bIdx];
  const row = state.graph.book_matrix[bIdx];
  const topConns = row
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 5);

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
      <div>
        <strong style="font-size:1.1rem;color:#e8b86d">${bookName(b.id)}</strong>
        <span class="badge" style="margin-left:8px">${b.testament === "OT" ? t("ot") : t("nt")} · ${state.uiLang === "pl" ? b.category_pl : b.category_en}</span>
      </div>
      <button class="btn-primary" onclick="jumpToReader(${b.id}, 1, 1)">${t("readBookBtn")}</button>
    </div>
    <p class="muted" style="margin-bottom:10px">
      ${state.uiLang === "pl" ? "Autor:" : "Author:"} <strong>${b.author}</strong> ·
      ${state.uiLang === "pl" ? "Okres:" : "Era:"} <strong>${formatYear(b.year)}</strong> ·
      ${b.chapters} ${state.uiLang === "pl" ? "rozdz." : "ch."} · ${fmt(b.verses)} ${state.uiLang === "pl" ? "wers." : "v."}
    </p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      ${topConns.map((c) => `
        <span class="badge" style="cursor:pointer" onclick="jumpToReader(${c.i}, 1, 1)">
          ${bookName(c.i)}: ${fmt(c.cnt)}
        </span>
      `).join("")}
    </div>
  `;
}

// ==================== TAB 2: 66-BOOK CIRCULAR NETWORK ====================
let netNodePositions = [];

function setupNetworkControls() {
  $("netThreshSlider").addEventListener("input", (e) => {
    $("netThreshVal").textContent = e.target.value;
    drawNetworkGraph();
  });

  const canvas = $("networkCanvas");
  const tooltip = $("netTooltip");

  const hitTest = (mx, my) => {
    for (let i = 0; i < netNodePositions.length; i++) {
      const p = netNodePositions[i];
      const dx = mx - p.x;
      const dy = my - p.y;
      if (dx * dx + dy * dy <= (p.r + 5) * (p.r + 5)) return i;
    }
    return -1;
  };

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = hitTest(mx, my);
    if (hit !== state.netHoveredBook) {
      state.netHoveredBook = hit;
      drawNetworkGraph();
    }
    if (hit >= 0) {
      const b = state.graph.books[hit];
      canvas.style.cursor = "pointer";
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.min(mx + 14, rect.width - 220) + "px";
      tooltip.style.top = Math.max(my - 48, 10) + "px";
      tooltip.innerHTML = `<strong style="color:#e8b86d">${bookName(hit)}</strong><br/><span style="color:#94a3b8">${b.author} · ${formatYear(b.year)}</span>`;
    } else {
      canvas.style.cursor = "default";
      tooltip.classList.add("hidden");
    }
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
    if (hit >= 0) {
      state.netSelectedBook = hit;
      drawNetworkGraph();
      renderNetworkSidebar(hit);
    }
  });
}

function drawNetworkGraph() {
  const canvas = $("networkCanvas");
  if (!canvas || !state.graph) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth;
  const H = wrap.clientHeight;
  if (W === 0 || H === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2;
  const cy = H / 2;
  const R = Math.min(W, H) * 0.335;
  const books = state.graph.books;
  const mat = state.graph.book_matrix;
  const thresh = parseInt($("netThreshSlider").value, 10);
  const focus = state.netHoveredBook >= 0 ? state.netHoveredBook : state.netSelectedBook;

  // Compute node positions around circle
  netNodePositions = books.map((b, i) => {
    const angle = (i / 66) * Math.PI * 2 - Math.PI / 2;
    const totalLinks = mat[i].reduce((a, v) => a + v, 0);
    const r = Math.max(5, Math.min(13, 4 + Math.sqrt(totalLinks) * 0.045));
    return {
      x: cx + Math.cos(angle) * R,
      y: cy + Math.sin(angle) * R,
      angle,
      r,
      color: CAT_COLORS[b.category_en] || "#e8b86d",
    };
  });

  // Draw edges
  for (let i = 0; i < 66; i++) {
    for (let j = i + 1; j < 66; j++) {
      const w = mat[i][j];
      const isFocusedEdge = (i === focus || j === focus);
      if (!isFocusedEdge && w < thresh) continue;
      if (isFocusedEdge && w < Math.min(thresh * 0.35, 30)) continue;

      const p1 = netNodePositions[i];
      const p2 = netNodePositions[j];
      const isCross = books[i].testament !== books[j].testament;

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cx, cy, p2.x, p2.y);

      if (isFocusedEdge) {
        ctx.strokeStyle = isCross ? "rgba(168, 85, 247, 0.72)" : "rgba(232, 184, 109, 0.65)";
        ctx.lineWidth = Math.min(0.8 + w / 250, 3.6);
      } else {
        ctx.strokeStyle = isCross ? "rgba(168, 85, 247, 0.09)" : "rgba(148, 163, 184, 0.08)";
        ctx.lineWidth = 0.7;
      }
      ctx.stroke();
    }
  }

  // Draw nodes & labels
  netNodePositions.forEach((p, i) => {
    const isFocus = i === focus;
    ctx.beginPath();
    ctx.arc(p.x, p.y, isFocus ? p.r + 3 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = isFocus ? "#ffffff" : p.color;
    ctx.fill();
    if (isFocus) {
      ctx.strokeStyle = "#e8b86d";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Radial label
    const lx = cx + Math.cos(p.angle) * (R + 20);
    const ly = cy + Math.sin(p.angle) * (R + 20);
    ctx.save();
    ctx.translate(lx, ly);
    let rot = p.angle;
    let align = "left";
    if (p.angle > Math.PI / 2 && p.angle < (3 * Math.PI) / 2) {
      rot += Math.PI;
      align = "right";
    }
    ctx.rotate(rot);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = isFocus ? "bold 11px Inter, sans-serif" : "10px Inter, sans-serif";
    ctx.fillStyle = isFocus ? "#e8b86d" : "#cbd5e1";
    ctx.fillText(bookName(i), 0, 0);
    ctx.restore();
  });
}

function renderNetworkSidebar(bIdx) {
  const b = state.graph.books[bIdx];
  $("netBookTitle").textContent = bookName(bIdx);
  $("netBookMeta").innerHTML = `
    <div style="margin-bottom:10px">
      <span class="badge">${b.testament === "OT" ? t("ot") : t("nt")} · ${state.uiLang === "pl" ? b.category_pl : b.category_en}</span>
    </div>
    <p>${b.author} · ${formatYear(b.year)}</p>
    <p style="margin-top:4px">${b.chapters} ${state.uiLang === "pl" ? "rozdziałów" : "chapters"} · ${fmt(b.verses)} ${state.uiLang === "pl" ? "wersetów" : "verses"}</p>
    <button class="btn-primary" style="margin-top:12px;width:100%" onclick="jumpToReader(${bIdx}, 1, 1)">${t("readBookBtn")}</button>
  `;

  const row = state.graph.book_matrix[bIdx];
  const conns = row
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 20);

  $("netBookConnections").innerHTML = conns.map((c) => {
    const other = state.graph.books[c.i];
    const span = Math.abs(b.year - other.year);
    return `
      <div class="conn-item" onclick="state.netSelectedBook=${c.i};drawNetworkGraph();renderNetworkSidebar(${c.i})">
        <div>
          <strong>${bookName(c.i)}</strong>
          <div class="muted" style="font-size:0.74rem">${other.testament === "OT" ? t("ot") : t("nt")} · ~${span} ${t("yearsApart")}</div>
        </div>
        <span class="badge">${fmt(c.cnt)}</span>
      </div>
    `;
  }).join("");
}

// ==================== TAB 3: MULTILINGUAL READER ====================
function setupReaderControls() {
  $("readerBook").addEventListener("change", (e) => {
    state.readerBook = parseInt(e.target.value, 10);
    state.readerChap = 1;
    populateChapterDropdown(state.readerBook, 1);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });

  $("readerChapter").addEventListener("change", (e) => {
    state.readerChap = parseInt(e.target.value, 10);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });

  $("prevChapBtn").addEventListener("click", () => {
    if (state.readerChap > 1) {
      state.readerChap--;
    } else if (state.readerBook > 0) {
      state.readerBook--;
      state.readerChap = state.graph.books[state.readerBook].chapters;
    }
    $("readerBook").value = String(state.readerBook);
    populateChapterDropdown(state.readerBook, state.readerChap);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });

  $("nextChapBtn").addEventListener("click", () => {
    const maxCh = state.graph.books[state.readerBook].chapters;
    if (state.readerChap < maxCh) {
      state.readerChap++;
    } else if (state.readerBook < 65) {
      state.readerBook++;
      state.readerChap = 1;
    }
    $("readerBook").value = String(state.readerBook);
    populateChapterDropdown(state.readerBook, state.readerChap);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });

  const onLangChange = async () => {
    state.langPrimary = $("langPrimary").value;
    state.langSecondary = $("langSecondary").value;
    state.langTertiary = $("langTertiary").value;
    await renderReaderChapter();
    await selectVerseInReader(state.readerSelectedVerse);
    renderHubsAndProphecies();
  };

  $("langPrimary").addEventListener("change", onLangChange);
  $("langSecondary").addEventListener("change", onLangChange);
  $("langTertiary").addEventListener("change", onLangChange);

  const runSearch = async () => {
    const q = $("bibleSearchInput").value.trim().toLowerCase();
    if (q.length < 2) return;
    const bible = await loadBibleEdition(state.langPrimary);
    const hits = [];
    for (let b = 0; b < 66 && hits.length < 80; b++) {
      const chaps = bible[b];
      for (let c = 0; c < chaps.length && hits.length < 80; c++) {
        const verses = chaps[c];
        for (let v = 0; v < verses.length && hits.length < 80; v++) {
          if (verses[v].toLowerCase().includes(q)) {
            hits.push({ b, c: c + 1, v: v + 1, text: verses[v] });
          }
        }
      }
    }
    $("searchResultsBox").classList.remove("hidden");
    $("searchResultsTitle").textContent = `${state.uiLang === "pl" ? "Wyniki dla" : "Results for"} „${q}” (${hits.length}${hits.length === 80 ? "+" : ""})`;
    $("searchResultsList").innerHTML = hits.length === 0
      ? `<p class="muted">${state.uiLang === "pl" ? "Brak wyników w wybranym przekładzie." : "No matches found in this translation."}</p>`
      : hits.map((h) => `
          <div class="search-hit" onclick="jumpToReader(${h.b}, ${h.c}, ${h.v})">
            <strong style="color:#e8b86d">${bookName(h.b)} ${h.c}:${h.v}</strong>
            <p style="font-size:0.84rem;margin-top:4px;color:#dbe4f0">${h.text}</p>
          </div>
        `).join("");
  };

  $("bibleSearchBtn").addEventListener("click", runSearch);
  $("bibleSearchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });
  $("closeSearchBtn").addEventListener("click", () => {
    $("searchResultsBox").classList.add("hidden");
  });
}

async function renderReaderChapter() {
  const langs = [state.langPrimary, state.langSecondary, state.langTertiary].filter(Boolean);
  await Promise.all([
    ...langs.map((code) => loadBibleEdition(code)),
    loadBookXrefs(state.readerBook),
  ]);

  const bInfo = state.graph.books[state.readerBook];
  const primaryBible = state.biblesCache[state.langPrimary];
  const verses = primaryBible[state.readerBook]?.[state.readerChap - 1] || [];
  const xrefs = state.xrefsCache[state.readerBook] || {};

  $("readerHeading").textContent = `${bookName(state.readerBook)} ${state.readerChap}`;
  $("readerMetaBadge").textContent = `${bInfo.author} · ${formatYear(bInfo.year)}`;

  const langMetaMap = Object.fromEntries(state.editions.map((e) => [e.code, e]));

  $("versesContainer").innerHTML = verses.map((txt, idx) => {
    const vNum = idx + 1;
    const xCount = (xrefs[`${state.readerChap}:${vNum}`] || []).length;
    const colsHtml = langs.map((code) => {
      const ed = langMetaMap[code];
      const isRtl = ed?.rtl || (ed?.rtl_ot && state.readerBook < 39);
      const vTxt = getVerseText(code, state.readerBook, state.readerChap, vNum);
      return `
        <div class="verse-col ${isRtl ? "rtl" : ""}">
          ${langs.length > 1 ? `<span class="verse-lang-tag">${ed?.lang || code}</span>` : ""}
          <span class="verse-num">${vNum}</span>${vTxt}
        </div>
      `;
    }).join("");

    return `
      <div class="verse-row ${vNum === state.readerSelectedVerse ? "selected" : ""}" data-verse="${vNum}" onclick="selectVerseInReader(${vNum})">
        ${xCount > 0 ? `<span class="verse-xref-pill">⇄ ${xCount}</span>` : ""}
        <div class="verse-grid">${colsHtml}</div>
      </div>
    `;
  }).join("");
}

async function selectVerseInReader(vNum) {
  state.readerSelectedVerse = vNum;
  document.querySelectorAll(".verse-row").forEach((r) => {
    r.classList.toggle("selected", parseInt(r.getAttribute("data-verse"), 10) === vNum);
  });

  const xrefs = await loadBookXrefs(state.readerBook);
  const links = xrefs[`${state.readerChap}:${vNum}`] || [];
  const curBook = state.graph.books[state.readerBook];
  const curText = getVerseText(state.langPrimary, state.readerBook, state.readerChap, vNum);

  $("xrefTitle").textContent = `${bookName(state.readerBook)} ${state.readerChap}:${vNum}`;
  $("xrefCountBadge").textContent = String(links.length);
  $("xrefSelectedVerse").innerHTML = `<strong style="color:#e8b86d">${bookName(state.readerBook)} ${state.readerChap}:${vNum}</strong><br/>${curText}`;

  if (links.length === 0) {
    $("xrefList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? "Brak zarejestrowanych odsyłaczy dla tego wersetu." : "No recorded cross-references for this verse."}</p>`;
    return;
  }

  $("xrefList").innerHTML = links.map(([tb, tc, tv, votes]) => {
    const targetBook = state.graph.books[tb];
    const isOT = targetBook.testament === "OT";
    const span = Math.abs(curBook.year - targetBook.year);
    const txt = getVerseText(state.langPrimary, tb, tc, tv);
    return `
      <div class="xref-item" onclick="jumpToReader(${tb}, ${tc}, ${tv})">
        <div class="xref-item-top">
          <strong>${bookName(tb)} ${tc}:${tv}</strong>
          <span>
            <span class="${isOT ? "tag-ot" : "tag-nt"}">${isOT ? t("ot") : t("nt")}</span>
            · <span class="muted">~${span} ${t("yearsApart")} · ★ ${votes}</span>
          </span>
        </div>
        <div class="xref-item-text">${txt}</div>
      </div>
    `;
  }).join("");
}

// ==================== TAB 4: LITERATURE COMPARISON ====================
function renderComparison() {
  const works = state.comparison.works;
  const bible = works[0];
  const ctrl = works[works.length - 1];
  const ratio = (bible.long_dist_motifs_per_100k / ctrl.long_dist_motifs_per_100k).toFixed(1);
  const isPl = state.uiLang === "pl";

  $("compHighlight").innerHTML = isPl
    ? `<strong>Kluczowe odkrycie algorytmiczne:</strong> Mimo że Biblia była pisana przez <strong>~40 różnych autorów na przestrzeni ~1 500 lat</strong> (w 3 językach i wielu gatunkach literackich), zawiera <strong>${bible.long_dist_motifs_per_100k}</strong> powracających rzadkich motywów (3-gramów) na dużym dystansie na 100 tys. słów — to aż <strong>${ratio}× więcej</strong> niż wieloautorska antologia kontrolna 4 autorów (${ctrl.long_dist_motifs_per_100k}), ponad <strong>3× więcej</strong> niż Dzieła Zebrane Szekspira (${works[1].long_dist_motifs_per_100k}) i więcej niż <em>Wojna i pokój</em> Tołstoja (${works[2].long_dist_motifs_per_100k}).`
    : `<strong>Key Algorithmic Finding:</strong> Despite being written by <strong>~40 different authors across ~1,500 years</strong> (in 3 languages and diverse genres), the Bible achieves <strong>${bible.long_dist_motifs_per_100k}</strong> long-distance recurring rare motifs per 100k words — <strong>${ratio}× higher</strong> than the 4-author control anthology (${ctrl.long_dist_motifs_per_100k}), over <strong>3× higher</strong> than Shakespeare's Complete Works (${works[1].long_dist_motifs_per_100k}), and higher than Tolstoy's <em>War and Peace</em> (${works[2].long_dist_motifs_per_100k}).`;

  const tbody = $("compTable").querySelector("tbody");
  tbody.innerHTML = works.map((w, idx) => {
    const cls = idx === 0 ? "bible-row" : (idx === works.length - 1 ? "ctrl-row" : "");
    return `
      <tr class="${cls}">
        <td>${isPl ? w.name_pl : w.name_en}</td>
        <td><span class="muted">${w.authors}</span><br/><small class="muted">${w.era}</small></td>
        <td>${fmt(w.total_words)}</td>
        <td><strong style="color:${idx === 0 ? "#fbbf24" : "#e2e8f0"}">${w.long_dist_motifs_per_100k}</strong></td>
        <td>${(w.mean_lr_sim * 100).toFixed(2)}%</td>
        <td>${(w.mean_cross_half_sim * 100).toFixed(2)}%</td>
        <td>${(w.lr_graph_density * 100).toFixed(1)}%</td>
      </tr>
    `;
  }).join("");

  // Bar Chart of Long-Distance Motifs
  const maxMotif = Math.max(...works.map((w) => w.long_dist_motifs_per_100k));
  $("motifsBarChart").innerHTML = works.map((w, idx) => {
    const pct = (w.long_dist_motifs_per_100k / maxMotif) * 100;
    const fillCls = idx === 0 ? "is-bible" : (idx === works.length - 1 ? "is-ctrl" : "");
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${isPl ? w.name_pl : w.name_en}</span>
          <strong>${w.long_dist_motifs_per_100k}</strong>
        </div>
        <div class="bar-track"><div class="bar-fill ${fillCls}" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  // Honest methodology bullet points
  $("methodList").innerHTML = isPl
    ? `
      <li><strong>Zero faworyzowania:</strong> W tym porównaniu nie używamy ręcznej bazy 341 tys. odsyłaczy biblijnych — wszystkie 7 dzieł przechodzi przez identyczny, nienadzorowany skrypt TF-IDF w języku angielskim.</li>
      <li><strong>Dlaczego powieść 1 autora ma wyższą surową gęstość słownikową?</strong> W <em>Wojnie i pokoju</em> jeden autor przez 6 lat używa w kółko tych samych imion bohaterów (Pierre, Natasza, Andrzej), co naturalnie podnosi surowe podobieństwo leksykalne (9,15%).</li>
      <li><strong>Fenomen wieloautorski Biblii:</strong> Gdy połączymy 4 różnych autorów z różnych epok (Platon, M. Aureliusz, Austen, Darwin), długodystansowa powtarzalność motywów spada do zaledwie <strong>41,6</strong>. Biblia — przy <strong>~40 autorach i ~1500 latach</strong> — utrzymuje aż <strong>360,0</strong>, co dowodzi niezwykłej jedności teologicznej i świadomego nawiązywania kolejnych autorów do wcześniejszych ksiąg.</li>
      <li><strong>Homer i Koran:</strong> Epika ustna Homera obfituje w powtarzane stałe epitety, a Koran powstał w jednym źródle w ciągu 23 lat z regularnymi refrenami. Biblia łączy wysoką gęstość motywów z niespotykaną w literaturze rozpiętością 15 stuleci i dziesiątek autorów.</li>
    `
    : `
      <li><strong>Zero bias:</strong> This benchmark deliberately excludes the 341k hand-curated Bible cross-references — all 7 works are processed by the exact same unsupervised English TF-IDF pipeline.</li>
      <li><strong>Why single-author novels score higher in raw lexical overlap:</strong> In <em>War and Peace</em>, a single author writing over 6 years repeats the same character names (Pierre, Natasha, Andrei), naturally boosting raw cosine similarity (9.15%).</li>
      <li><strong>The Multi-Author Phenomenon:</strong> Combining 4 different authors across eras (Plato, Marcus Aurelius, Austen, Darwin) collapses long-distance motif reuse to just <strong>41.6</strong>. The Bible — spanning <strong>~40 authors and ~1,500 years</strong> — sustains <strong>360.0</strong>, reflecting extraordinary thematic unity and deliberate intertextuality across centuries.</li>
      <li><strong>Homer & Quran:</strong> Homer's oral epic relies on stock epithets, while the Quran comes from a single 23-year span with refrains. The Bible uniquely combines high motif continuity with 15 centuries of multi-author composition.</li>
    `;

  // Render 40x40 Self-Similarity Heatmaps
  const grid = $("heatmapsGrid");
  grid.innerHTML = works.map((w, idx) => `
    <div class="heatmap-card ${idx === 0 ? "is-bible" : ""}">
      <strong style="font-size:0.86rem;color:${idx === 0 ? "#e8b86d" : "#eef2f8"}">${isPl ? w.name_pl : w.name_en}</strong>
      <div class="muted" style="font-size:0.74rem">${w.authors}</div>
      <canvas id="heat-${idx}" class="heatmap-canvas" width="160" height="160"></canvas>
      <div class="muted" style="font-size:0.74rem">${isPl ? "Motywy:" : "Motifs:"} <strong>${w.long_dist_motifs_per_100k}</strong></div>
    </div>
  `).join("");

  works.forEach((w, idx) => {
    const c = $(`heat-${idx}`);
    const ctx = c.getContext("2d");
    const mat = w.heatmap;
    const N = mat.length;
    const cell = c.width / N;
    for (let r = 0; r < N; r++) {
      for (let col = 0; col < N; col++) {
        const val = mat[r][col];
        // Scale 0..0.22 -> color ramp
        const norm = Math.min(val / 0.22, 1);
        const red = Math.floor(12 + norm * (idx === 0 ? 235 : 90));
        const green = Math.floor(18 + norm * (idx === 0 ? 175 : 165));
        const blue = Math.floor(35 + norm * (idx === 0 ? 75 : 220));
        ctx.fillStyle = `rgb(${red},${green},${blue})`;
        ctx.fillRect(col * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  });
}

// ==================== TAB 5: CANON TEST (APOCRYPHA) ====================
let canonPoints = [];

function renderCanonTest() {
  if (!state.canonTest) return;
  const isPl = state.uiLang === "pl";
  const s = state.canonTest.summary;
  const scs = state.canonTest.scenarios;
  const scGnostic = scs[3];
  const scDeutero = scs[1];

  $("canonHighlight").innerHTML = isPl
    ? `<strong>Wynik eksperymentu — wyraźny podział na dwie grupy:</strong><br/>
       1. <strong>Odrzucone Ewangelie Gnostyckie i Apokryfy NT (7 tekstów):</strong> każda z nich ma <strong>ujemny Z-score</strong> (od <code>-0.55σ</code> aż do <code>-3.44σ</code> dla <em>Apokryfu Jana</em>). Wstrzyknięcie ich do kanonu <strong>obniża gęstość grafu Biblii o ${scGnostic.delta_dens_pct}%</strong>, spójność o <strong>${scGnostic.delta_sim_pct}%</strong> i osłabia most ST ↔ NT o <strong>${scGnostic.delta_ot_nt_pct}%</strong>. Średnia więź 4 Ewangelii kanonicznych ze Starym Testamentem (${(s.gospels_canon_ot_avg*100).toFixed(2)}%) jest ponad <strong>2,3× silniejsza</strong> niż średnia apokryfów NT (${(s.gnostic_ot_avg*100).toFixed(2)}%).<br/>
       2. <strong>Księgi Deuterokanoniczne ST (Septuaginta) i 1 Henoch:</strong> jako autentyczna literatura żydowska epoki Drugiej Świątyni dzielą słownictwo i teologię ST, dlatego nie rozbijają grafu (${scDeutero.delta_sim_pct >= 0 ? "+" : ""}${scDeutero.delta_sim_pct}% spójności) — co historycznie wyjaśnia, dlaczego były obecne w Septuagincie (kanon katolicki i prawosławny), podczas gdy ewangelie gnostyckie zostały odrzucone przez całe chrześcijaństwo.`
    : `<strong>Experiment Finding — A Sharp Divide Between Two Groups:</strong><br/>
       1. <strong>Rejected Gnostic & NT Apocryphal Gospels (7 texts):</strong> every single one scores a <strong>negative Z-score</strong> (from <code>-0.55σ</code> down to <code>-3.44σ</code> for the <em>Apocryphon of John</em>). Injecting them <strong>drops Bible graph density by ${scGnostic.delta_dens_pct}%</strong>, lowers mean cohesion by <strong>${scGnostic.delta_sim_pct}%</strong>, and weakens the OT ↔ NT bridge by <strong>${scGnostic.delta_ot_nt_pct}%</strong>. The 4 Canonical Gospels' link to the Old Testament (${(s.gospels_canon_ot_avg*100).toFixed(2)}%) is over <strong>2.3× stronger</strong> than the rejected NT gospels (${(s.gnostic_ot_avg*100).toFixed(2)}%).<br/>
       2. <strong>Deuterocanonical OT Books (Septuagint) & 1 Enoch:</strong> as authentic Second Temple Jewish literature, they share OT vocabulary and theology (${scDeutero.delta_sim_pct >= 0 ? "+" : ""}${scDeutero.delta_sim_pct}% cohesion) — explaining why they circulated in the Septuagint (Catholic/Orthodox canons), whereas Gnostic gospels were universally rejected by early Christianity.`;

  const fmtDelta = (val) => {
    if (val === 0) return `<span class="delta-neu">0.0%</span>`;
    const cls = val > 0 ? "delta-pos" : "delta-neg";
    return `<span class="${cls}">${val > 0 ? "+" : ""}${val}%</span>`;
  };

  $("canonScenarioTable").querySelector("tbody").innerHTML = scs.map((sc, i) => {
    const rowCls = i === 0 ? "bible-row" : (i === 3 ? "ctrl-row" : "");
    return `
      <tr class="${rowCls}">
        <td>${isPl ? sc.name_pl : sc.name_en}</td>
        <td>${sc.book_count}</td>
        <td>${(sc.mean_sim * 100).toFixed(2)}% ${i > 0 ? `(${fmtDelta(sc.delta_sim_pct)})` : ""}</td>
        <td>${(sc.graph_density * 100).toFixed(1)}% ${i > 0 ? `(${fmtDelta(sc.delta_dens_pct)})` : ""}</td>
        <td>${(sc.ot_nt_bridge * 100).toFixed(2)}% ${i > 0 ? `(${fmtDelta(sc.delta_ot_nt_pct)})` : ""}</td>
      </tr>
    `;
  }).join("");

  // Gospel Showdown Bar Chart
  const gospels = state.canonTest.gospel_compare;
  const maxG = Math.max(...gospels.map((g) => g.sim_canon));
  $("gospelShowdownChart").innerHTML = gospels.map((g) => {
    const isCanon = g.group === "canon_nt";
    const pct = (g.sim_canon / maxG) * 100;
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${isCanon ? "✦ " : ""}${isPl ? g.name_pl : g.name_en}</span>
          <span>
            <strong style="color:${isCanon ? "#fbbf24" : "#f87171"}">${(g.sim_canon * 100).toFixed(2)}%</strong>
            <small class="muted"> (${isPl ? "ST:" : "OT:"} ${(g.sim_ot * 100).toFixed(1)}% · ${g.z_score >= 0 ? "+" : ""}${g.z_score}σ)</small>
          </span>
        </div>
        <div class="bar-track"><div class="bar-fill ${isCanon ? "is-bible" : "is-ctrl"}" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  // Detailed 15 Extra-Canonical Books Table
  const extras = state.canonTest.books.slice(66);
  $("apoDetailTable").querySelector("tbody").innerHTML = extras.map((b) => {
    const isGnostic = b.group === "nt_apocrypha";
    const zCls = b.z_score < 0 ? "delta-neg" : "delta-pos";
    const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
    return `
      <tr class="${isGnostic ? "ctrl-row" : ""}">
        <td><strong>${isPl ? b.name_pl : b.name_en}</strong></td>
        <td><span class="muted">${isPl ? b.group_label_pl : b.group_label_en}</span></td>
        <td><span class="muted">${b.era}</span></td>
        <td>${(b.sim_canon * 100).toFixed(2)}%</td>
        <td><span class="${zCls}">${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</span></td>
        <td>${(b.sim_ot * 100).toFixed(2)}%</td>
        <td><small class="muted">${nbs}</small></td>
      </tr>
    `;
  }).join("");

  drawCanonMap();
}

function drawCanonMap() {
  const canvas = $("canonMapCanvas");
  if (!canvas || !state.canonTest) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth;
  const H = wrap.clientHeight;
  if (W === 0 || H === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pad = 34;
  const books = state.canonTest.books;
  const isPl = state.uiLang === "pl";

  // Subtle axes
  ctx.strokeStyle = "rgba(148,163,184,0.14)";
  ctx.beginPath();
  ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2);
  ctx.moveTo(W / 2, pad); ctx.lineTo(W / 2, H - pad);
  ctx.stroke();

  const colors = {
    canon_ot: "#f59e0b",
    canon_nt: "#38bdf8",
    deutero: "#10b981",
    ot_apocrypha: "#10b981",
    nt_apocrypha: "#ef4444",
  };

  canonPoints = books.map((b) => ({
    b,
    px: pad + ((b.x + 1) / 2) * (W - pad * 2),
    py: pad + ((1 - b.y) / 2) * (H - pad * 2),
  }));

  canonPoints.forEach(({ b, px, py }) => {
    const col = colors[b.group] || "#fff";
    ctx.fillStyle = col;
    ctx.beginPath();
    if (b.group === "nt_apocrypha") {
      ctx.moveTo(px, py - 6.5);
      ctx.lineTo(px + 6, py + 5);
      ctx.lineTo(px - 6, py + 5);
      ctx.closePath();
      ctx.fill();
    } else if (b.group === "deutero" || b.group === "ot_apocrypha") {
      ctx.moveTo(px, py - 5.5);
      ctx.lineTo(px + 5.5, py);
      ctx.lineTo(px, py + 5.5);
      ctx.lineTo(px - 5.5, py);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (b.group === "nt_apocrypha" || b.idx === 0 || b.idx === 18 || b.idx === 39 || b.idx === 42 || b.idx === 65) {
      ctx.font = b.group === "nt_apocrypha" ? "bold 9.5px Inter, sans-serif" : "9px Inter, sans-serif";
      ctx.fillStyle = b.group === "nt_apocrypha" ? "#fca5a5" : "#cbd5e1";
      ctx.textAlign = "left";
      const lbl = (isPl ? b.name_pl : b.name_en).replace(" (Gnostycka)", "").replace(" (Gnostic)", "").replace(" (Apokryf)", "");
      ctx.fillText(lbl, px + 7, py + 3);
    }
  });
}

function setupCanonMapHover() {
  const canvas = $("canonMapCanvas");
  const tooltip = $("canonTooltip");
  if (!canvas) return;
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let best = null;
    let bestD = 144;
    for (const p of canonPoints) {
      const d = (mx - p.px) ** 2 + (my - p.py) ** 2;
      if (d < bestD) { bestD = d; best = p; }
    }
    if (best) {
      const b = best.b;
      const isPl = state.uiLang === "pl";
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.min(mx + 14, rect.width - 230) + "px";
      tooltip.style.top = Math.max(my - 64, 10) + "px";
      tooltip.innerHTML = `
        <strong style="color:#e8b86d">${isPl ? b.name_pl : b.name_en}</strong><br/>
        <span style="color:#94a3b8">${isPl ? b.group_label_pl : b.group_label_en} · ${b.era}</span><br/>
        <span>${isPl ? "Spójność:" : "Cohesion:"} <strong>${(b.sim_canon * 100).toFixed(2)}%</strong> (${b.z_score >= 0 ? "+" : ""}${b.z_score}σ)</span>
      `;
    } else {
      tooltip.classList.add("hidden");
    }
  });
  canvas.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
}

// ==================== TAB 6: TRANSLATION AUDIT ====================
function renderTranslationAudit() {
  if (!state.translationAudit) return;
  const isPl = state.uiLang === "pl";
  const cases = state.translationAudit.cases;

  $("auditCardsGrid").innerHTML = cases.map((c) => {
    const isRtlOrig = c.b < 39;
    return `
      <div class="audit-card">
        <div class="audit-card-head">
          <div>
            <strong style="font-size:1.08rem;color:#e8b86d">${isPl ? c.ref_pl : c.ref_en}</strong>
            <span class="badge" style="margin-left:8px">${isPl ? c.category_pl : c.category_en}</span>
            <span class="badge" style="margin-left:6px;border-color:rgba(248,113,113,0.45);color:#fca5a5;background:rgba(239,68,68,0.12)">${isPl ? c.change_type_pl : c.change_type_en}</span>
          </div>
          <button class="btn-primary" onclick="jumpToReader(${c.b}, ${c.c}, ${c.v})">${isPl ? "Otwórz w czytniku + odsyłacze" : "Open in Reader + Cross-Refs"}</button>
        </div>

        <div class="audit-compare-cols">
          <div class="audit-box is-orig">
            <span class="audit-box-label">${isPl ? "Oryginał (Hebrajski WLC / Grecki TR)" : "Original (Hebrew WLC / Greek TR)"}</span>
            <div style="${isRtlOrig ? "direction:rtl;text-align:right;font-size:1.05rem;" : ""}">${c.orig_text}</div>
            <span class="audit-orig-focus">${c.orig_focus}</span>
          </div>

          <div class="audit-box">
            <span class="audit-box-label">${isPl ? "Klasyczne przekłady (UBG · Dosłowny YLT · KJV)" : "Classic Translations (YLT Literal · KJV · UBG)"}</span>
            <div><strong>UBG:</strong> ${c.ubg_text}</div>
            <div style="margin-top:6px;color:#cbd5e1"><strong>YLT:</strong> ${c.ylt_text}</div>
            <div style="margin-top:4px;color:#94a3b8;font-size:0.82rem"><strong>KJV:</strong> ${c.kjv_text}</div>
          </div>

          <div class="audit-box is-nwt">
            <span class="audit-box-label">${isPl ? "Przekład Nowego Świata (NWT — Świadkowie Jehowy)" : "New World Translation (NWT — Jehovah's Witnesses)"}</span>
            <div>${isPl ? c.nwt_pl : c.nwt_en}</div>
          </div>
        </div>

        <div class="audit-analysis">
          <strong>${isPl ? "Analiza rękopiśmienna i gramatyczna:" : "Manuscript & Grammatical Analysis:"}</strong>
          ${isPl ? c.analysis_pl : c.analysis_en}
        </div>
      </div>
    `;
  }).join("");
}

// ==================== TAB 7: PROPHECIES & HUBS ====================
function renderHubsAndProphecies() {
  const isPl = state.uiLang === "pl";
  const lang = state.langPrimary;

  // Top Cross-Testament Bridges
  $("crossTestamentList").innerHTML = state.graph.top_cross_testament.map((item) => {
    const [ob, oc, ov] = item.ot;
    const [nb, nc, nv] = item.nt;
    const otTxt = getVerseText(lang, ob, oc, ov);
    const ntTxt = getVerseText(lang, nb, nc, nv);
    return `
      <div class="hub-card" onclick="jumpToReader(${ob}, ${oc}, ${ov})">
        <div class="hub-top">
          <span class="hub-ref">${bookName(ob)} ${oc}:${ov} ⟶ ${bookName(nb)} ${nc}:${nv}</span>
          <span class="badge">~${item.years_apart} ${t("yearsApart")} · ★ ${item.votes}</span>
        </div>
        <div class="hub-verse-preview">
          <span class="tag-ot">${t("ot")}:</span> ${otTxt.slice(0, 140)}${otTxt.length > 140 ? "…" : ""}<br/>
          <span class="tag-nt">${t("nt")}:</span> ${ntTxt.slice(0, 140)}${ntTxt.length > 140 ? "…" : ""}
        </div>
      </div>
    `;
  }).join("");

  // Top Hubs
  $("topHubsList").innerHTML = state.graph.top_hubs.map((h, i) => {
    const txt = getVerseText(lang, h.b, h.c, h.v);
    const isOT = state.graph.books[h.b].testament === "OT";
    return `
      <div class="hub-card" onclick="jumpToReader(${h.b}, ${h.c}, ${h.v})">
        <div class="hub-top">
          <span class="hub-ref">#${i + 1} · ${bookName(h.b)} ${h.c}:${h.v}</span>
          <span class="badge">${fmt(h.deg)} ${t("linksCount")} · ${isOT ? t("ot") : t("nt")}</span>
        </div>
        <div class="hub-verse-preview">${txt}</div>
      </div>
    `;
  }).join("");
}

// Expose helpers for inline handlers
window.jumpToReader = jumpToReader;
window.selectVerseInReader = selectVerseInReader;
window.drawNetworkGraph = drawNetworkGraph;
window.renderNetworkSidebar = renderNetworkSidebar;
window.state = state;

init();
