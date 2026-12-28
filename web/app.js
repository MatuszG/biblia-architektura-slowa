// Biblia — Architektura Słowa (v5)
// 10-panel interactive Bible graph, literature benchmark, 85-book canon test, 18-case translation audit & 15-language reader

const I18N = {
  pl: {
    docTitle: "Biblia — Architektura Słowa | Graf Powiązań, Analiza i 15 Wydań",
    skipToMain: "Przejdź do treści",
    ariaBrand: "Strona główna",
    ariaHelp: "O projekcie i pomoc",
    ariaMainNav: "Kategorie główne",
    ariaSubNav: "Widoki w kategorii",
    ariaSearchScope: "Zakres wyszukiwania",
    ariaBookSelect: "Wybierz księgę",
    ariaChapSelect: "Wybierz rozdział",
    ariaTheme: "Przełącz motyw jasny / ciemny",
    ariaArcCanvas: "Interaktywny wykres łukowy 1 189 rozdziałów Biblii i ich powiązań",
    ariaNetCanvas: "Graf kołowy i macierz ciepła 66×66 powiązań między księgami Biblii",
    ariaEntCanvas: "Graf współwystępowania 42 postaci, miejsc i motywów teologicznych w Biblii",
    ariaSparkCanvas: "Wykres występowania wybranego pojęcia w 66 księgach Biblii",
    ariaCanonCanvas: "Mapa semantyczna 2D (PCA/SVD) 85 ksiąg kanonicznych i pozakanonicznych",
    presetPlOrig: "PL + Hebr./Gr.",
    presetPlEnOrig: "3× PL + EN + Oryg.",
    loadingEdition: "Ładowanie wybranego wydania Biblii...",
    missingVerseNotice: "Brak odpowiednika (inna numeracja w tym wydaniu)",
    appTitle: "Biblia — Architektura Słowa",
    appSubtitle: "341 528 powiązań · 85 ksiąg w teście kanonu · 15 wydań",
    tabStart: "Start",
    catNavHome: "Start",
    catNavOverview: "1. Cały obraz",
    catNavEvidence: "2. Badania i dowody",
    catNavStudy: "3. Tekst i studium",
    tabArc: "Tęcza",
    tabNetwork: "66 Ksiąg",
    tabEntities: "Motywy",
    tabReader: "Czytnik (15)",
    tabCompare: "Porównanie",
    tabCanon: "Test Kanonu",
    tabAudit: "Audyt",
    tabHubs: "Ścieżki",
    tabMethod: "Metodologia",
    heroEyebrow: "Otwarty projekt analityczny i edukacyjny",
    heroTitle: "Poznaj architekturę Słowa Bożego",
    heroLead: "Sprawdzamy na twardych danych, jak ściśle powiązana jest cała Biblia — i dajemy proste narzędzie do czytania jej w 15 wydaniach językowych.",
    heroCtaArc: "Zobacz Tęczę Powiązań",
    heroCtaReader: "Otwórz Czytnik (15 wydań)",
    heroCtaHow: "Jak czytać te dane? (?)",
    hs1: "powiązań między wersetami",
    hs2: "rozpiętość powstawania (~40 autorów)",
    hs3: "w tym hebrajski i grecki oryginał",
    hs4: "w niezależnym teście kanonu",
    pillar1Title: "Po co?",
    pillar1Text: "Pomóc ludziom odkrywać niezwykłą spójność Biblii, porównywać przekłady z oryginałem i uczyć się Słowa Bożego bez zgadywania.",
    pillar2Title: "Jak to działa?",
    pillar2Text: "Wszystkie 31 102 wersety sprawdziliśmy komputerowo: mapą powiązań, analizą ważności słów (TF-IDF) i porównaniem z siecią losową. Każdy wynik da się odtworzyć.",
    pillar3Title: "Uczciwie i bez manipulacji",
    pillar3Text: "Pokazujemy też ograniczenia metody, kontrolę długości tekstu oraz miejsca, w których wśród biblistów trwa realny spór.",
    exploreTitle: "Od czego chcesz zacząć?",
    exploreSub: "Wybierz jeden z 9 modułów — wszystkie są darmowe i działają prosto w przeglądarce.",
    dailyTitle: "Werset i most dnia (ST ↔ NT)",
    dailySub: "Prawdziwe połączenie z 60 najwyżej ocenianych mostów między Starym a Nowym Testamentem.",
    btnShuffleDaily: "Losuj inny",
    presetsLabel: "Szybkie zestawy:",
    xrefAll: "Wszystkie",
    xrefOt: "Tylko ST",
    xrefNt: "Tylko NT",
    btnResetStudy: "Wyczyść postęp",
    chainTitle: "Przykład w 10 sekund: jedna nić przez 1 500 lat",
    chainSub: "Kliknij dowolny werset poniżej, aby otworzyć go równolegle po polsku, angielsku i w oryginale.",
    helpTitle: "O projekcie — szybko i konkretnie",
    helpTabAbout: "O projekcie",
    helpTabGlossary: "Słownik pojęć (prostym językiem)",
    glossaryTitle: "Słownik pojęć — prostym językiem",
    glossarySub: "Nie musisz być programistą ani statystykiem. Każde użyte na stronie pojęcie wyjaśniamy w jednym prostym zdaniu:",
    nullLegendPlain: "<strong>Skróty:</strong> C = skupienie w prawdziwej Biblii · ER = sieć całkowicie losowa · CFG = losowa, ale z taką samą liczbą połączeń na rozdział · L = średnia liczba kroków między rozdziałami.",
    helpGoMethod: "Zobacz pełną metodologię",
    helpClose: "Zamknij",
    verdictAll: "Wszystkie oceny (18)",
    verdictDistinctive: "Unikalne dla NWT (6)",
    verdictDebated: "Spór naukowy (11)",
    verdictAgrees: "Zgodne z oryginałem (1)",
    methodPageTitle: "Metodologia i testy odporności",
    methodPageIntro: "Niezależne testy sprawdzające, które wnioski naprawdę się bronią — modele losowe, usunięcie paraleli i kontrola długości tekstu.",
    nullTitle: "A. Graf rozdziałów kontra modele losowe",
    nullDesc: "Porównanie klasteryzacji (C) i średniej ścieżki (L) z grafami losowymi o identycznej liczbie krawędzi (ER) i stopniach wierzchołków (CFG).",
    louvainTitle: "A2. 7 wspólnot wykrytych bez nadzoru (Louvain, próg ≥3)",
    litRobTitle: "B. Odporność porównania literackiego (bez ksiąg paralelnych + test przetasowania)",
    litRobDesc: "Co się dzieje po usunięciu znanych tekstów paralelnych (1–2 Kronik, Marek, Łukasz, Juda)? Wskaźnik <code>obs / shuffle</code> porównuje liczbę motywów długodystansowych z losową permutacją 120 segmentów: wartości bliskie 0,1 oznaczają dzieło posklejane z osobnych bloków (antologia).",
    canonLenTitle: "C. Test Kanonu ze ścisłą kontrolą długości (okna po 340 tokenów × 25)",
    canonLenDesc: "Dłuższe księgi naturalnie zawyżają wynik TF-IDF. Równe okna 340 tokenów ujawniają, że 1 Księga Henocha (16 769 tok.) spada z +1,04σ do −1,51σ, a krótki list Ignacego (688 tok.) wraca z −1,00σ do +0,01σ.",
    thThreshold: "Próg",
    thEdges: "Krawędzie",
    thLr25: "Motywy ≥25% / 100k",
    thAllRec: "Wszystkie powt. / 100k",
    thZFull: "Z (pełny tekst)",
    thZLen: "Z (kontrola 340 tok.)",
    thDelta: "Zmiana",
    loadingData: "Ładowanie danych grafu biblijnego, analiz i przekładów...",
    arcTitle: "Tęcza Powiązań Biblijnych (1 189 rozdziałów)",
    arcDesc: "Łuki łączą rozdziały ze sobą powiązane cytatami, aluzjami i proroctwami. Przełącz na „Oś czasu”, by zobaczyć skoki przez stulecia.",
    modeCanon: "Układ kanoniczny",
    modeTimeline: "Oś czasu (~1800 p.n.e.–95 n.e.)",
    filterTestament: "Zakres:",
    optAll: "Wszystkie powiązania",
    optOtNt: "Tylko ST ↔ NT",
    optOt: "Tylko Stary Testament",
    optNt: "Tylko Nowy Testament",
    filterBook: "Księga:",
    optAllBooks: "Wszystkie 66 ksiąg",
    minStrength: "Min. siła:",
    legClose: "Bliskie księgi",
    legMid: "Średni dystans",
    legFar: "Daleki dystans",
    legCross: "Stary ↔ Nowy Testament",
    topoTitle: "Topologia sieci i modele zerowe",
    topoDesc: "Przy progu ≥1 rozdziały dzieli średnio 1,80 kroku (σ = <strong>1,65</strong> względem losowego grafu ER) — duża część tego efektu wynika z gęstości (20% par). Prawdziwa struktura „Małego Świata” ujawnia się po odfiltrowaniu szumu: przy progu ≥10 indeks σ rośnie do <strong>37,61</strong> (ER) i <strong>13,20</strong> (CFG). Szczegóły w zakładce <strong>Metodologia</strong>.",
    selectedBookTitle: "Wybrana księga",
    arcBookHint: "Kliknij na pasek księgi pod wykresem lub wybierz ją z listy powyżej, aby zobaczyć jej autora, epokę, statystyki oraz najsilniej powiązane księgi.",
    netTitle: "Graf Powiązań 66 Ksiąg Biblii",
    netDesc: "Przełączaj między grafem kołowym a macierzą ciepła 66×66. Kliknij dowolną księgę, aby zbadać jej połączenia przez stulecia.",
    modeCircle: "Graf kołowy",
    modeMatrix: "Macierz 66×66",
    edgeThresh: "Próg:",
    netSelectPrompt: "Wybierz księgę na grafie",
    entTitle: "Graf Wiedzy: Postacie, Miejsca i Motywy Teologiczne",
    entDesc: "Dokładne zliczenia z całego tekstu KJV (31 102 wersetów): 42 kluczowe pojęcia połączone według współwystępowania w tych samych wersetach. Kliknij dowolny węzeł, aby zobaczyć jego rozkład w 66 księgach i przejść wprost do tekstu.",
    catAll: "Wszystkie (42)",
    catPerson: "Postacie",
    catPlace: "Miejsca",
    catTheme: "Motywy teologiczne",
    entBookDist: "Rozkład występowania (66 ksiąg)",
    entTopBooks: "Najczęstsze księgi",
    entCooccur: "Współwystępuje z",
    entSamples: "Przykładowe wersety",
    langPrimary: "1:",
    langSecondary: "2:",
    langTertiary: "3:",
    diffToggle: "Podświetl różnice",
    scopeAll: "Cała Biblia",
    scopeOt: "ST",
    scopeNt: "NT",
    btnSearch: "Szukaj",
    notesDrawerTitle: "Twoje zakładki i notatki ze studium",
    notesDrawerDesc: "Zapisywane lokalnie w Twojej przeglądarce — możesz je w każdej chwili wyeksportować do pliku Markdown.",
    btnExportNotes: "Eksportuj (.md)",
    readerHint: "Kliknij werset, aby zbadać jego odsyłacze po prawej, zapisać zakładkę, notatkę lub skopiować link. Skróty klawiszowe: ← / → przełączają rozdziały.",
    xrefTitle: "Odsyłacze wersetu",
    xrefPrompt: "Kliknij werset po lewej stronie, aby zbadać jego powiązania w całej Biblii.",
    btnCopyVerse: "Kopiuj werset",
    btnShareLink: "Kopiuj link",
    btnBookmark: "☆ Zakładka",
    btnBookmarked: "★ Zapisano",
    btnSaveNote: "Zapisz notatkę",
    compTitle: "Porównanie z literaturą światową",
    compIntro: "Wszystkie 7 dzieł (120 równych części każde) przeszło przez identyczną analizę ważności słów (TF-IDF) — bez ręcznych odsyłaczy biblijnych.",
    chipTfidf: "Analiza słów (TF-IDF)",
    chipTrigrams: "3-wyrazowe frazy (≥25%)",
    chipDens: "Gęstość sieci",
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
    canonTitle: "Test Kanonu (85 ksiąg): Apokryfy i Ojcowie Apostolscy",
    canonIntro: "Co się stanie, gdy do 66 ksiąg Biblii dodamy teksty pozakanoniczne? Poniżej wyniki automatycznej analizy słów (TF-IDF).",
    moreHow: "Jak dokładnie sprawdziliśmy te 85 tekstów? (prostym językiem)",
    canonIntroFull: "Do 66 ksiąg kanonu dołożyliśmy osobno: 7 ksiąg deuterokanonicznych ST, 1 Księgę Henocha, 4 ortodoksyjne pisma Ojców Apostolskich (Didache, 1 Klemensa, Barnaby, Ignacego) jako grupę kontrolną oraz 7 odrzuconych ewangelii gnostyckich / apokryfów NT. Komputer policzył podobieństwo używanych słów i dwuwyrazowych zwrotów we wspólnej puli 41 561 pojęć — a potem sprawdziliśmy to samo na współczesnym przekładzie angielskim (WEB) oraz na równych próbkach po 340 słów.",
    thScenario: "Scenariusz eksperymentu",
    thBooksCnt: "Księgi",
    thMeanSim: "Średnia spójność",
    thGraphDens: "Gęstość grafu",
    thOtNtBridge: "Most ST ↔ NT",
    canonMapTitle: "Mapa semantyczna 85 ksiąg (PCA / SVD 2D)",
    canonMapDesc: "Włączaj lub ukrywaj grupy poniżej. Najedź na punkt, aby zobaczyć Z-score dla obu modeli (KJV-norm i współczesny WEB) oraz najbliższych sąsiadów w kanonie.",
    legCanonOt: "Kanon ST (39)",
    legCanonNt: "Kanon NT (27)",
    legDeutero: "Deuterok. + Henoch (8)",
    legFathers: "Ojcowie Apostolscy (4)",
    legGnostic: "Apokryfy NT / Gnost. (7)",
    gospelShowdownTitle: "4 Ewangelie Kanoniczne vs. 7 Odrzuconych Ewangelii",
    gospelShowdownDesc: "Wszystkie 7 odrzuconych ewangelii osiąga ujemny Z-score zarówno w modelu KJV-norm, jak i we współczesnym przekładzie WEB.",
    apoDetailTitle: "Szczegółowy raport wszystkich 19 tekstów pozakanonicznych",
    apoHonestNote: "Uwaga metodologiczna: krótkie pisma (np. <em>Ewangelia Marii</em> — 346 tokenów, <em>Ignacy</em> — 688 tokenów) naturalnie mają niższą surową zbieżność leksykalną w TF-IDF, natomiast długie apokryfy gnostyckie (<em>Ewangelia Filipa</em> — 3 163 tok., <em>Apokryf Jana</em> — 3 014 tok.) są porównywalne długością do <em>1 Klemensa</em> (4 916 tok.) i <em>Listu Barnaby</em> (3 541 tok.), a mimo to konsekwentnie odstają od kanonu.",
    thBook: "Księga",
    thGroup: "Grupa",
    thEra: "Epoka",
    thTokens: "Tokeny",
    thCanonFit: "Spójność",
    thZscore: "Z (KJV / WEB)",
    thOtFit: "Więź ze ST",
    thNeighbors: "Najbliższe księgi",
    auditTitle: "Audyt Przekładów (18 przypadków)",
    auditIntro: "Oryginał hebrajski/grecki, klasyczne przekłady (UBG, YLT, KJV) oraz NWT — z jawną oceną, czy dana różnica jest unikalna dla NWT, czy stanowi spór naukowy.",
    auditAll: "Wszystkie (18)",
    auditDeity: "Bóstwo Chrystusa",
    auditName: "Imię Boże i Duch",
    auditProphecy: "Proroctwa ST ↔ NT",
    auditOther: "Krzyż i wieczność",
    pathsTitle: "Ścieżki Nauki — poznaj spójność Słowa Bożego krok po kroku",
    pathsDesc: "Wyselekcjonowane wędrówki tematyczne przez Stary i Nowy Testament. Odhaczaj przeczytane wersety — Twój postęp zapisuje się lokalnie w przeglądarce.",
    ctTitle: "Najsilniejsze mosty: Stary ↔ Nowy Testament",
    ctDesc: "Najwyżej oceniane powiązania łączące proroctwa, psalmy i zapowiedzi Starego Testamentu z ich wypełnieniem w Nowym Testamencie.",
    hubsTitle: "Najważniejsze „węzły” (Hubs) całej Biblii",
    hubsDesc: "Wersety o największej liczbie połączeń w całym grafie biblijnym — teologiczne zworniki całej Księgi. Kliknij dowolny, aby otworzyć go w czytniku.",
    footerText: "Dane odsyłaczy: OpenBible.info (CC-BY 4.0) · 15 wydań Biblii (UBG, KJV, YLT, WEB, ASV, BBE, Schlachter, RVR, APEE, Riveduta, NVI, Kralická, Vulgata, Modern Greek, WLC+TR) · Porównania: Project Gutenberg, Gnosis Archive, Early Christian Writings.",
    noneOpt: "— Brak —",
    readBookBtn: "Otwórz w czytniku",
    linksCount: "powiązań",
    yearsApart: "lat różnicy",
    ot: "ST",
    nt: "NT",
  },
  en: {
    docTitle: "The Bible — Architecture of the Word | Cross-Reference Graph, Analysis & 15 Editions",
    skipToMain: "Skip to main content",
    ariaBrand: "Home page",
    ariaHelp: "About & Help",
    ariaMainNav: "Main categories",
    ariaSubNav: "Category views",
    ariaSearchScope: "Search scope",
    ariaBookSelect: "Select book",
    ariaChapSelect: "Select chapter",
    ariaTheme: "Toggle light / dark theme",
    ariaArcCanvas: "Interactive arc diagram of all 1,189 Bible chapters and their cross-references",
    ariaNetCanvas: "Circular network and 66×66 heatmap matrix of Bible book connections",
    ariaEntCanvas: "Co-occurrence graph of 42 biblical people, places, and theological motifs",
    ariaSparkCanvas: "Distribution chart of the selected concept across all 66 Bible books",
    ariaCanonCanvas: "2D semantic map (PCA/SVD) of 85 canonical and extra-canonical books",
    presetPlOrig: "PL + Heb./Grk.",
    presetPlEnOrig: "3× PL + EN + Orig.",
    loadingEdition: "Loading selected Bible edition...",
    missingVerseNotice: "No parallel verse (different versification in this edition)",
    appTitle: "The Bible — Architecture of the Word",
    appSubtitle: "341,528 links · 85-book canon test · 15 editions",
    tabStart: "Home",
    catNavHome: "Home",
    catNavOverview: "1. Big Picture",
    catNavEvidence: "2. Evidence & Tests",
    catNavStudy: "3. Text & Study",
    tabArc: "Arcs",
    tabNetwork: "66 Books",
    tabEntities: "Motifs",
    tabReader: "Reader (15)",
    tabCompare: "Compare",
    tabCanon: "Canon Test",
    tabAudit: "Audit",
    tabHubs: "Paths",
    tabMethod: "Methodology",
    heroEyebrow: "Open analytical & Bible study project",
    heroTitle: "Explore the architecture of God's Word",
    heroLead: "Hard data showing how tightly Scripture connects across 1,500 years — paired with a clean 15-edition multilingual reader.",
    heroCtaArc: "View the Arc Rainbow",
    heroCtaReader: "Open Reader (15 editions)",
    heroCtaHow: "How to read this? (?)",
    hs1: "verse cross-references",
    hs2: "composition span (~40 authors)",
    hs3: "incl. Hebrew & Greek originals",
    hs4: "in the independent canon test",
    pillar1Title: "Why?",
    pillar1Text: "To help anyone explore Scripture's unity, compare translations directly against the original languages, and study God's Word clearly.",
    pillar2Title: "How?",
    pillar2Text: "All 31,102 verses run through link graphs, word-weight analysis (TF-IDF), and random baselines. Every number is reproducible from public scripts.",
    pillar3Title: "Honest & transparent",
    pillar3Text: "We disclose limitations, length controls, parallel-text removals, and passages where scholars genuinely disagree.",
    exploreTitle: "Where would you like to start?",
    exploreSub: "Pick any of the 9 modules — free, open-source, and running right in your browser.",
    dailyTitle: "Daily Verse Bridge (OT ↔ NT)",
    dailySub: "A real link from the top 60 highest-voted Old-to-New Testament bridges.",
    btnShuffleDaily: "Shuffle",
    presetsLabel: "Quick presets:",
    xrefAll: "All",
    xrefOt: "OT only",
    xrefNt: "NT only",
    btnResetStudy: "Reset progress",
    chainTitle: "10-second example: one thread across 1,500 years",
    chainSub: "Click any verse below to open it side-by-side in Polish, English, and the original text.",
    helpTitle: "About this project — at a glance",
    helpTabAbout: "About",
    helpTabGlossary: "Plain-language glossary",
    glossaryTitle: "Plain-Language Glossary",
    glossarySub: "No math or coding background needed. Every term on this site explained in plain English:",
    nullLegendPlain: "<strong>Key:</strong> C = real Bible clustering · ER = completely random network · CFG = random network with the same links per chapter · L = average hops between chapters.",
    helpGoMethod: "See full methodology",
    helpClose: "Close",
    verdictAll: "All verdicts (18)",
    verdictDistinctive: "NWT-distinctive (6)",
    verdictDebated: "Scholarly debate (11)",
    verdictAgrees: "Agrees w/ original (1)",
    methodPageTitle: "Methodology & Robustness Tests",
    methodPageIntro: "Independent stress-tests checking which claims truly hold up — random null models, parallel removal, and length control.",
    nullTitle: "A. Chapter Graph vs. Random Null Models",
    nullDesc: "Comparing clustering (C) and average path length (L) against random graphs with the same edge count (ER) and degree sequence (CFG).",
    louvainTitle: "A2. 7 Unsupervised Communities (Louvain, threshold ≥3)",
    litRobTitle: "B. Literature Benchmark Robustness (minus parallels + shuffle null)",
    litRobDesc: "What happens when known parallel accounts (1–2 Chronicles, Mark, Luke, Jude) are removed? The <code>obs / shuffle</code> ratio compares long-range motifs against random permutations of the 120 segments: values near 0.1 indicate stitched, unrelated blocks (an anthology).",
    canonLenTitle: "C. Length-Controlled Canon Test (340-token windows × 25)",
    canonLenDesc: "Longer books inflate raw TF-IDF similarity. Equal 340-token windows reveal that 1 Enoch (16,769 tok.) drops from +1.04σ to −1.51σ, while short Ignatius to the Romans (688 tok.) rises from −1.00σ to +0.01σ.",
    thThreshold: "Threshold",
    thEdges: "Edges",
    thLr25: "Motifs ≥25% / 100k",
    thAllRec: "All recurring / 100k",
    thZFull: "Z (full text)",
    thZLen: "Z (340-tok. control)",
    thDelta: "Shift",
    loadingData: "Loading Bible graph, analytics, and translations...",
    arcTitle: "Bible Cross-Reference Rainbow (1,189 Chapters)",
    arcDesc: "Arcs link chapters connected by quotations, allusions, and prophecy. Switch to 'Timeline' to view links leaping across centuries.",
    modeCanon: "Canonical Order",
    modeTimeline: "Timeline (~1800 BC–95 AD)",
    filterTestament: "Scope:",
    optAll: "All connections",
    optOtNt: "OT ↔ NT only",
    optOt: "Old Testament only",
    optNt: "New Testament only",
    filterBook: "Book:",
    optAllBooks: "All 66 books",
    minStrength: "Min strength:",
    legClose: "Nearby books",
    legMid: "Mid-range",
    legFar: "Long-range",
    legCross: "Old ↔ New Testament",
    topoTitle: "Network Topology & Null Models",
    topoDesc: "At threshold ≥1 chapters sit 1.80 hops apart (σ = <strong>1.65</strong> vs. random ER graph) — largely due to high density (20% of pairs). The true small-world signal emerges after filtering noise: at threshold ≥10, σ reaches <strong>37.61</strong> (ER) and <strong>13.20</strong> (degree-preserving). See the <strong>Methodology</strong> tab for details.",
    selectedBookTitle: "Selected Book",
    arcBookHint: "Click any book bar below the diagram or select one above to inspect its author, era, statistics, and strongest connected books.",
    netTitle: "66-Book Cross-Reference Network",
    netDesc: "Toggle between the circular graph and the 66×66 heatmap matrix. Click any book to inspect its links across centuries.",
    modeCircle: "Circular Graph",
    modeMatrix: "66×66 Matrix",
    edgeThresh: "Threshold:",
    netSelectPrompt: "Select a book on the graph",
    entTitle: "Knowledge Graph: People, Places & Theological Motifs",
    entDesc: "Exact occurrence counts across all 31,102 KJV verses: 42 key concepts linked by verse-level co-occurrence. Click any node to view its 66-book distribution and jump into the text.",
    catAll: "All (42)",
    catPerson: "People",
    catPlace: "Places",
    catTheme: "Theological Themes",
    entBookDist: "Distribution across 66 books",
    entTopBooks: "Top books",
    entCooccur: "Co-occurs with",
    entSamples: "Sample verses",
    langPrimary: "1:",
    langSecondary: "2:",
    langTertiary: "3:",
    diffToggle: "Highlight diffs",
    scopeAll: "Whole Bible",
    scopeOt: "OT",
    scopeNt: "NT",
    btnSearch: "Search",
    notesDrawerTitle: "Your Bookmarks & Study Notes",
    notesDrawerDesc: "Stored locally in your browser — export to Markdown anytime.",
    btnExportNotes: "Export (.md)",
    readerHint: "Click any verse to inspect cross-references on the right, bookmark it, add a note, or copy a link. Keys: ← / → change chapters.",
    xrefTitle: "Verse Cross-References",
    xrefPrompt: "Click a verse on the left to explore its connections across the entire Bible.",
    btnCopyVerse: "Copy verse",
    btnShareLink: "Copy link",
    btnBookmark: "☆ Bookmark",
    btnBookmarked: "★ Saved",
    btnSaveNote: "Save note",
    compTitle: "World Literature Comparison",
    compIntro: "All 7 works (120 equal parts each) ran through the exact same word-weight analysis (TF-IDF) — with zero hand-curated Bible cross-references.",
    chipTfidf: "Word weighting (TF-IDF)",
    chipTrigrams: "3-word phrases (≥25%)",
    chipDens: "Network density",
    thWork: "Work",
    thAuthors: "Authors / Era",
    thWords: "Words",
    thMotifs: "Long-Dist. Motifs / 100k",
    thLrSim: "Long-Range Sim.",
    thCrossHalf: "1st ↔ 2nd Half Sim.",
    thDensity: "Graph Density",
    chartMotifsTitle: "Recurring Rare Motifs ≥ 25% Apart (per 100k words)",
    chartMotifsDesc: "Notice the Bible (~40 authors over ~1,500 years) compared against the 4-author control anthology and single-author classics.",
    methodTitle: "Methodology & Honest Interpretation",
    heatmapTitle: "Structural “DNA Fingerprints” (40×40 Self-Similarity Heatmaps)",
    heatmapDesc: "Each cell shows thematic similarity between section X and section Y. Bright off-diagonal spots reveal long-range callbacks.",
    canonTitle: "Canon Test (85 Books): Apocrypha & Apostolic Fathers",
    canonIntro: "What happens when extra-canonical writings are added to the 66-book Bible? Below are automated word-analysis (TF-IDF) results.",
    moreHow: "How exactly did we test these 85 texts? (plain language)",
    canonIntroFull: "Alongside the 66 canonical books, we separately added 7 OT Deuterocanonicals, 1 Enoch, 4 orthodox Apostolic Fathers (Didache, 1 Clement, Barnabas, Ignatius) as a control group, and 7 rejected Gnostic/NT apocryphal gospels. The computer compared shared words and 2-word phrases across 41,561 terms — then double-checked on modern English (WEB) and equal 340-word samples.",
    thScenario: "Experiment Scenario",
    thBooksCnt: "Books",
    thMeanSim: "Mean Cohesion",
    thGraphDens: "Graph Density",
    thOtNtBridge: "OT ↔ NT Bridge",
    canonMapTitle: "2D Semantic Map of 85 Books (PCA / SVD)",
    canonMapDesc: "Toggle groups below. Hover over any point to inspect Z-scores for both models (KJV-norm & modern WEB) and nearest canonical neighbors.",
    legCanonOt: "Canon OT (39)",
    legCanonNt: "Canon NT (27)",
    legDeutero: "Deuteroc. + Enoch (8)",
    legFathers: "Apostolic Fathers (4)",
    legGnostic: "Gnostic / NT Apoc. (7)",
    gospelShowdownTitle: "4 Canonical Gospels vs. 7 Rejected Gospels",
    gospelShowdownDesc: "Every rejected gospel scores a negative Z-score under both KJV-norm and modern-English WEB.",
    apoDetailTitle: "Detailed Report of All 19 Extra-Canonical Texts",
    apoHonestNote: "Methodological note: very short texts (<em>Gospel of Mary</em> — 346 tokens, <em>Ignatius</em> — 688 tokens) naturally exhibit lower raw cosine overlap in TF-IDF, whereas long Gnostic texts (<em>Gospel of Philip</em> — 3,163 tok., <em>Apocryphon of John</em> — 3,014 tok.) match the length of <em>1 Clement</em> (4,916 tok.) and <em>Barnabas</em> (3,541 tok.) yet still consistently diverge from the canon.",
    thBook: "Book",
    thGroup: "Group",
    thEra: "Era",
    thTokens: "Tokens",
    thCanonFit: "Cohesion",
    thZscore: "Z (KJV / WEB)",
    thOtFit: "OT Bridge",
    thNeighbors: "Nearest Books",
    auditTitle: "Translation Audit (18 Cases)",
    auditIntro: "Original Hebrew/Greek, classic translations (UBG, YLT, KJV), and NWT — explicitly labeled as NWT-distinctive or genuine scholarly debate.",
    auditAll: "All (18)",
    auditDeity: "Deity of Christ",
    auditName: "Divine Name & Spirit",
    auditProphecy: "OT ↔ NT Prophecy",
    auditOther: "Cross & Eternity",
    pathsTitle: "Guided Study Paths — Discover Scripture's Unity Step by Step",
    pathsDesc: "Curated thematic journeys linking Old and New Testaments. Check off verses as you read — progress is saved locally in your browser.",
    ctTitle: "Strongest Bridges: Old ↔ New Testament",
    ctDesc: "Highest-voted links connecting Old Testament prophecies, psalms, and foreshadowing with New Testament fulfillment.",
    hubsTitle: "Top Theological “Hubs” of the Bible",
    hubsDesc: "The verses with the highest total connectivity across the biblical graph. Click any hub to open it in the reader.",
    footerText: "Cross-references: OpenBible.info (CC-BY 4.0) · 15 Bible editions (UBG, KJV, YLT, WEB, ASV, BBE, Schlachter, RVR, APEE, Riveduta, NVI, Kralická, Vulgate, Modern Greek, WLC+TR) · Comparisons: Project Gutenberg, Gnosis Archive, Early Christian Writings.",
    noneOpt: "— None —",
    readBookBtn: "Open in Reader",
    linksCount: "links",
    yearsApart: "yrs apart",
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

const ENTITY_COLORS = {
  person: "#f59e0b",
  place: "#10b981",
  theme: "#38bdf8",
};

const STORAGE_KEYS = {
  bookmarks: "biblia_bookmarks_v1",
  notes: "biblia_notes_v1",
  study: "biblia_study_done_v1",
  fontSize: "biblia_reader_fs_v1",
  uiLang: "biblia_ui_lang_v1",
  readerLangs: "biblia_reader_langs_v1",
  theme: "biblia_theme_v1",
};

const SVG_ATTR = 'viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const ICONS = {
  arc: `<svg ${SVG_ATTR}><path d="M3 18a9 9 0 0 1 18 0"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M2 18h20"/></svg>`,
  network: `<svg ${SVG_ATTR}><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="17" r="2.2"/><circle cx="19" cy="17" r="2.2"/><path d="M10.8 6.9 6.2 15.1M13.2 6.9l4.6 8.2M7.2 17h9.6"/></svg>`,
  entities: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>`,
  compare: `<svg ${SVG_ATTR}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
  canon: `<svg ${SVG_ATTR}><path d="M9 3h6M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>`,
  method: `<svg ${SVG_ATTR}><path d="M4 19h16M4 5l6 6-6 6M14 15h6M14 9h6"/></svg>`,
  reader: `<svg ${SVG_ATTR}><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v18H4.5A2.5 2.5 0 0 1 2 18.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v18h6.5a2.5 2.5 0 0 0 2.5-2.5Z"/></svg>`,
  audit: `<svg ${SVG_ATTR}><circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/><path d="M8.5 11h5"/></svg>`,
  hubs: `<svg ${SVG_ATTR}><path d="M4 6h16M4 12h10M4 18h14"/><circle cx="19" cy="12" r="2"/></svg>`,
};

const DATA_CACHE_NAME = "biblia-data-v2";
const inflightFetches = new Map();

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

const savedUiLang = readStorage(STORAGE_KEYS.uiLang, "pl");
const savedReaderLangs = readStorage(STORAGE_KEYS.readerLangs, null);
const savedTheme = readStorage(STORAGE_KEYS.theme, null);

const state = {
  uiLang: savedUiLang === "en" ? "en" : "pl",
  theme: savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark",
  activeTab: "start",
  navOriginStack: [],   // [{ tab, label, scrollY }] for "← Back to ..." return pill
  graph: null,
  comparison: null,
  canonTest: null,
  translationAudit: null,
  extra: null,
  robustness: null,
  editions: [],
  biblesCache: {},
  xrefsCache: {},
  arcMode: "canon",      // "canon" | "timeline"
  arcSelectedBook: -1,
  netMode: "circle",     // "circle" | "matrix"
  netSelectedBook: 0,
  netHoveredBook: -1,
  entCategory: "all",
  entSelectedIdx: 2,     // Jesus / Christ default
  entHoveredIdx: -1,
  readerBook: 0,
  readerChap: 1,
  readerSelectedVerse: 1,
  readerTrail: [],
  langPrimary: savedReaderLangs?.p || "pl_ubg",
  langSecondary: savedReaderLangs?.s !== undefined ? savedReaderLangs.s : "en_kjv",
  langTertiary: savedReaderLangs?.t || "",
  diffMode: false,
  xrefFilter: "all",
  dailyBridgeIdx: -1,
  fontSizeRem: readStorage(STORAGE_KEYS.fontSize, 0.98),
  bookmarks: readStorage(STORAGE_KEYS.bookmarks, {}),
  notes: readStorage(STORAGE_KEYS.notes, {}),
  studyDone: readStorage(STORAGE_KEYS.study, {}),
  canonVisibleGroups: new Set(["canon_ot", "canon_nt", "deutero", "ot_apocrypha", "fathers", "nt_apocrypha"]),
  auditGroup: "all",
  auditVerdict: "all",
  auditQuery: "",
};

const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n).toLocaleString(state.uiLang === "pl" ? "pl-PL" : "en-US");
const t = (key) => I18N[state.uiLang][key] || key;
const bookName = (bIdx) => (state.uiLang === "pl" ? state.graph.books[bIdx].pl : state.graph.books[bIdx].en);
const bookAuthor = (bIdx) => {
  const b = state.graph.books[bIdx];
  return state.uiLang === "pl" ? (b.author_pl || b.author) : (b.author_en || b.author);
};
const editionLabel = (ed) => (state.uiLang === "pl" ? (ed.label_pl || ed.label) : (ed.label_en || ed.label));
const verseKey = (b, c, v) => `${b}:${c}:${v}`;
const formatYear = (y) => (y < 0 ? (state.uiLang === "pl" ? `${Math.abs(y)} p.n.e.` : `${Math.abs(y)} BC`) : (state.uiLang === "pl" ? `${y} n.e.` : `${y} AD`));

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2400);
}

async function copyText(str, okMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(str);
      showToast(okMsg);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    showToast(ok ? okMsg : (state.uiLang === "pl" ? "Nie udało się skopiować do schowka." : "Could not copy to clipboard."));
    return ok;
  } catch {
    showToast(state.uiLang === "pl" ? "Nie udało się skopiować do schowka." : "Could not copy to clipboard.");
    return false;
  }
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCanvasPalette() {
  const isLight = state.theme === "light";
  return isLight ? {
    isLight: true,
    grid: "rgba(120,85,42,0.16)",
    divider: "rgba(140,82,10,0.55)",
    axisLabel: "#44403c",       // 9.1:1 on #f5f0e6
    label: "#292524",
    labelSel: "#8c520a",
    headerGold: "#8c520a",
    nodeSel: "#1c1917",
    nodeRing: "#8c520a",
    edgeMuted: "rgba(120,85,42,0.14)",
    edgeFocus: "rgba(140,82,10,0.78)",
    edgeCross: "rgba(126,34,206,0.72)",
    edgeCrossMuted: "rgba(126,34,206,0.14)",
    gnosticLbl: "#b91c1c",
    fathersLbl: "#7e22ce",
    canonLbl: "#44403c",
    sparkOt: "#b45309",
    sparkNt: "#1d4ed8",
  } : {
    isLight: false,
    grid: "rgba(148,163,184,0.16)",
    divider: "rgba(232,184,109,0.55)",
    axisLabel: "#94a3b8",       // 7.68:1 on #070b13 (WCAG AA PASS!)
    label: "#cbd5e1",
    labelSel: "#ffffff",
    headerGold: "#e8b86d",
    nodeSel: "#ffffff",
    nodeRing: "#e8b86d",
    edgeMuted: "rgba(148,163,184,0.1)",
    edgeFocus: "rgba(232,184,109,0.72)",
    edgeCross: "rgba(168,85,247,0.75)",
    edgeCrossMuted: "rgba(168,85,247,0.09)",
    gnosticLbl: "#fca5a5",
    fathersLbl: "#d8b4fe",
    canonLbl: "#cbd5e1",
    sparkOt: "#f59e0b",
    sparkNt: "#38bdf8",
  };
}

function applyTheme(mode, persist = true) {
  state.theme = mode === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  if (persist) writeStorage(STORAGE_KEYS.theme, state.theme);
  const btn = $("themeBtn");
  if (btn) btn.setAttribute("aria-pressed", String(state.theme === "light"));
  if (state.graph) {
    drawArcDiagram();
    drawNetworkView();
    drawEntityGraph();
    renderEntitySidebar(state.entSelectedIdx);
    drawCanonMap();
    renderComparison();
  }
}

function syncHeaderHeight() {
  const topbar = $("topbar");
  if (!topbar) return;
  const h = Math.ceil(topbar.getBoundingClientRect().height);
  if (h > 0) document.documentElement.style.setProperty("--header-h", `${h}px`);
}

function hydrateTips() {
  document.querySelectorAll("[data-tip]").forEach((el) => {
    if (el.tagName !== "BUTTON" && !el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
  });
}

function applyUiLang() {
  writeStorage(STORAGE_KEYS.uiLang, state.uiLang);
  document.documentElement.lang = state.uiLang;
  document.title = t("docTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[state.uiLang][key]) el.textContent = I18N[state.uiLang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (I18N[state.uiLang][key]) el.innerHTML = I18N[state.uiLang][key];
  });

  // Update localized titles & aria-labels
  const setAttr = (id, attr, key) => { const el = $(id); if (el) el.setAttribute(attr, t(key)); };
  setAttr("brandHome", "title", "ariaBrand");
  setAttr("themeBtn", "title", "ariaTheme");
  setAttr("themeBtn", "aria-label", "ariaTheme");
  setAttr("helpBtn", "aria-label", "ariaHelp");
  setAttr("helpBtn", "title", "ariaHelp");
  setAttr("mainNav", "aria-label", "ariaMainNav");
  setAttr("subnavBar", "aria-label", "ariaSubNav");
  setAttr("searchScopeSelect", "aria-label", "ariaSearchScope");
  setAttr("readerBook", "aria-label", "ariaBookSelect");
  setAttr("readerChapter", "aria-label", "ariaChapSelect");
  setAttr("arcCanvas", "aria-label", "ariaArcCanvas");
  setAttr("networkCanvas", "aria-label", "ariaNetCanvas");
  setAttr("entityCanvas", "aria-label", "ariaEntCanvas");
  setAttr("entSparkCanvas", "aria-label", "ariaSparkCanvas");
  setAttr("canonMapCanvas", "aria-label", "ariaCanonCanvas");

  const plBtn = $("langBtnPl"), enBtn = $("langBtnEn");
  if (plBtn && enBtn) {
    plBtn.classList.toggle("active", state.uiLang === "pl");
    plBtn.setAttribute("aria-pressed", String(state.uiLang === "pl"));
    enBtn.classList.toggle("active", state.uiLang === "en");
    enBtn.setAttribute("aria-pressed", String(state.uiLang === "en"));
  }
  $("bibleSearchInput").placeholder = state.uiLang === "pl"
    ? "Szukaj lub skocz (np. Jana 3:16, miłość)..."
    : "Search or jump (e.g. John 3:16, love)...";
  $("auditSearchInput").placeholder = state.uiLang === "pl" ? "Filtruj (np. Jana, Kolosan, Bóg)..." : "Filter (e.g. John, Colossians, God)...";
  $("verseNoteInput").placeholder = state.uiLang === "pl" ? "Twoja notatka do tego wersetu..." : "Your personal note on this verse...";

  if (state.graph) {
    renderNavChrome();
    populateLanguageDropdowns();
    syncPresetChips();
    renderHome();
    renderHelpModal();
    renderKPIs();
    renderTopoStats();
    populateBookDropdowns();
    drawArcDiagram();
    renderArcBookDetails(state.arcSelectedBook);
    drawNetworkView();
    renderNetworkSidebar(state.netSelectedBook);
    drawEntityGraph();
    renderEntitySidebar(state.entSelectedIdx);
    renderReaderChapter();
    selectVerseInReader(state.readerSelectedVerse, false);
    renderComparison();
    renderCanonTest();
    renderTranslationAudit();
    renderStudyPaths();
    renderHubsAndProphecies();
    renderMethodology();
    hydrateTips();
    syncHeaderHeight();
  }
}

async function fetchJsonCached(url, useCacheApi = false) {
  if (inflightFetches.has(url)) return inflightFetches.get(url);
  const promise = (async () => {
    try {
      if (useCacheApi && "caches" in window) {
        try {
          const cache = await caches.open(DATA_CACHE_NAME);
          const cached = await cache.match(url);
          if (cached && cached.ok) return await cached.json();
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
          cache.put(url, res.clone()).catch(() => {});
          return await res.json();
        } catch {}
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
      return await res.json();
    } finally {
      inflightFetches.delete(url);
    }
  })();
  inflightFetches.set(url, promise);
  return promise;
}

async function loadBibleEdition(code) {
  if (!code) return null;
  if (state.biblesCache[code]) return state.biblesCache[code];
  const data = await fetchJsonCached(`data/bibles/${code}.json`, true);
  state.biblesCache[code] = data;
  return data;
}

async function loadBookXrefs(bIdx) {
  if (state.xrefsCache[bIdx]) return state.xrefsCache[bIdx];
  const pad = String(bIdx).padStart(2, "0");
  const data = await fetchJsonCached(`data/xrefs/book_${pad}.json`, true);
  state.xrefsCache[bIdx] = data;
  return data;
}

function getVerseText(code, bIdx, chap, verse) {
  const bible = state.biblesCache[code];
  if (!bible) return "";
  return bible[bIdx]?.[chap - 1]?.[verse - 1] || "";
}

// ==================== INITIALIZATION ====================
async function init() {
  applyTheme(state.theme, false);
  document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
  updateBookmarkBadge();
  syncHeaderHeight();
  if (typeof ResizeObserver !== "undefined" && $("topbar")) {
    new ResizeObserver(syncHeaderHeight).observe($("topbar"));
  }

  try {
    const [graph, comp, editions, canon, audit, extra, rob] = await Promise.all([
      fetchJsonCached("data/bible_graph.json"),
      fetchJsonCached("data/comparison.json"),
      fetchJsonCached("data/editions.json"),
      fetchJsonCached("data/canon_test.json"),
      fetchJsonCached("data/translation_compare.json"),
      fetchJsonCached("data/extra_analytics.json"),
      fetchJsonCached("data/robustness.json"),
    ]);
    state.graph = graph;
    state.comparison = comp;
    state.editions = editions;
    state.canonTest = canon;
    state.translationAudit = audit;
    state.extra = extra;
    state.robustness = rob;

    // Validate persisted edition codes against editions.json
    const validEdCodes = new Set(editions.map((e) => e.code));
    if (!validEdCodes.has(state.langPrimary)) state.langPrimary = "pl_ubg";
    if (state.langSecondary && !validEdCodes.has(state.langSecondary)) state.langSecondary = "en_kjv";
    if (state.langTertiary && !validEdCodes.has(state.langTertiary)) state.langTertiary = "";

    // Fast First Paint: load active UI language edition immediately; prefetch secondary quietly
    const initialEd = state.uiLang === "en" ? "en_kjv" : "pl_ubg";
    await Promise.all([
      loadBibleEdition(initialEd),
      loadBookXrefs(0),
    ]);
    const bgEd = initialEd === "pl_ubg" ? "en_kjv" : "pl_ubg";
    loadBibleEdition(bgEd).catch(() => {});

    $("loadingBanner").classList.add("hidden");

    setupNavigation();
    populateBookDropdowns();
    populateLanguageDropdowns();
    setupArcControls();
    setupNetworkControls();
    setupEntityControls();
    setupReaderControls();
    setupCanonControls();
    setupAuditControls();
    setupGlobalTooltips();

    applyUiLang();

    // Restore route from URL hash if present (e.g., #reader/42/1/1)
    if (!handleHashRoute()) {
      await renderReaderChapter();
      await selectVerseInReader(1, false);
    }
    syncHeaderHeight();
  } catch (err) {
    const errMsg = state.uiLang === "pl"
      ? `Błąd ładowania danych: ${escapeHtml(err.message)}. Upewnij się, że strona działa przez serwer HTTP.`
      : `Failed to load data: ${escapeHtml(err.message)}. Make sure the app is served over HTTP.`;
    $("loadingBanner").innerHTML = `<span style="color:#f87171">${errMsg}</span>`;
    console.error(err);
  }
}

function handleHashRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return false;
  const parts = hash.split("/");
  const validTabs = ["start", "arc", "network", "entities", "reader", "compare", "canon", "audit", "hubs", "method"];
  if (!validTabs.includes(parts[0])) return false;

  if (parts[0] === "reader" && parts.length >= 2) {
    const b = Math.max(0, Math.min(65, parseInt(parts[1], 10) || 0));
    const maxCh = state.graph.books[b].chapters;
    const c = Math.max(1, Math.min(maxCh, parseInt(parts[2], 10) || 1));
    const v = Math.max(1, parseInt(parts[3], 10) || 1);
    jumpToReader(b, c, v, false);
    return true;
  }
  switchTab(parts[0], false);
  return true;
}

function setupNavigation() {
  $("brandHome").addEventListener("click", () => switchTab("start"));
  document.querySelectorAll(".cat-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat");
      if (cat === "home") switchTab("start");
      else {
        const last = CATEGORIES[cat].tabs.includes(state.activeTab) ? state.activeTab : CATEGORIES[cat].tabs[0];
        switchTab(last);
      }
    });
  });
  $("returnBackBtn").addEventListener("click", returnToPreviousView);
  $("returnDismissBtn").addEventListener("click", () => {
    state.navOriginStack = [];
    renderReturnBar();
  });
  window.addEventListener("hashchange", () => { handleHashRoute(); });
  $("helpBtn").addEventListener("click", openHelpModal);
  $("themeBtn")?.addEventListener("click", () => applyTheme(state.theme === "light" ? "dark" : "light", true));
  $("closeHelpBtn").addEventListener("click", closeHelpModal);
  $("helpTabAbout").addEventListener("click", () => {
    $("helpTabAbout").classList.add("active");
    $("helpTabAbout").setAttribute("aria-selected", "true");
    $("helpTabGlossary").classList.remove("active");
    $("helpTabGlossary").setAttribute("aria-selected", "false");
    $("helpGrid").classList.remove("hidden");
    $("helpGlossaryGrid").classList.add("hidden");
  });
  $("helpTabGlossary").addEventListener("click", () => {
    $("helpTabGlossary").classList.add("active");
    $("helpTabGlossary").setAttribute("aria-selected", "true");
    $("helpTabAbout").classList.remove("active");
    $("helpTabAbout").setAttribute("aria-selected", "false");
    $("helpGlossaryGrid").classList.remove("hidden");
    $("helpGrid").classList.add("hidden");
  });
  $("helpModal").addEventListener("click", (e) => { if (e.target.id === "helpModal") closeHelpModal(); });

  // Keyboard support: Enter/Space activates [role="button"][tabindex="0"] cards & rows
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("helpModal").classList.contains("hidden")) { closeHelpModal(); return; }
      if (!$("searchResultsBox").classList.contains("hidden")) $("searchResultsBox").classList.add("hidden");
      if (!$("notesDrawer").classList.contains("hidden")) $("notesDrawer").classList.add("hidden");
      return;
    }
    // Focus trap inside Help modal
    if (e.key === "Tab" && !$("helpModal").classList.contains("hidden")) {
      const focusables = $("helpModal").querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      if (focusables.length > 0) {
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement?.getAttribute("role") === "button" && document.activeElement.tagName !== "BUTTON") {
      e.preventDefault();
      document.activeElement.click();
    }
  });

  $("langBtnPl").addEventListener("click", () => {
    if (state.uiLang === "pl") return;
    state.uiLang = "pl";
    applyUiLang();
  });
  $("langBtnEn").addEventListener("click", () => {
    if (state.uiLang === "en") return;
    state.uiLang = "en";
    applyUiLang();
  });
  window.addEventListener("resize", () => {
    syncHeaderHeight();
    if (state.activeTab === "arc") drawArcDiagram();
    if (state.activeTab === "network") drawNetworkView();
    if (state.activeTab === "entities") drawEntityGraph();
    if (state.activeTab === "canon") drawCanonMap();
  });
  window.addEventListener("keydown", (e) => {
    if (state.activeTab !== "reader") return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowLeft") $("prevChapBtn").click();
    if (e.key === "ArrowRight") $("nextChapBtn").click();
    if (e.key === "/") { e.preventDefault(); $("bibleSearchInput").focus(); }
  });
}

const CATEGORIES = {
  home: { pl: "Start", en: "Home", descPl: "Przegląd całości", descEn: "Overview", tabs: ["start"] },
  overview: { pl: "1. Cały obraz", en: "1. Big Picture", descPl: "Od lotu ptaka — cała sieć Biblii", descEn: "Bird's-eye view of Scripture's network", tabs: ["arc", "network", "entities"] },
  evidence: { pl: "2. Badania i dowody", en: "2. Evidence & Tests", descPl: "Porównania, kanon i weryfikacja", descEn: "Benchmarks, canon & robustness", tabs: ["compare", "canon", "method"] },
  study: { pl: "3. Tekst i studium", en: "3. Text & Study", descPl: "Czytaj w 15 wydaniach i badaj szczegóły", descEn: "Read 15 editions and examine verses", tabs: ["reader", "audit", "hubs"] },
};

const FLOW_ORDER = ["start", "arc", "network", "entities", "compare", "canon", "method", "reader", "audit", "hubs"];

const TAB_TO_CAT = {};
Object.entries(CATEGORIES).forEach(([catKey, cat]) => cat.tabs.forEach((tKey) => { TAB_TO_CAT[tKey] = catKey; }));

const TAB_LABELS = {
  start: "tabStart", arc: "tabArc", network: "tabNetwork", entities: "tabEntities",
  compare: "tabCompare", canon: "tabCanon", method: "tabMethod",
  reader: "tabReader", audit: "tabAudit", hubs: "tabHubs",
};

function renderNavChrome() {
  const isPl = state.uiLang === "pl";
  const curCat = TAB_TO_CAT[state.activeTab] || "home";

  document.querySelectorAll(".cat-tab").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-cat") === curCat);
  });

  const subBar = $("subnavBar");
  if (curCat === "home") {
    subBar.classList.add("hidden");
  } else {
    const catMeta = CATEGORIES[curCat];
    subBar.classList.remove("hidden");
    $("subnavCrumb").textContent = `${isPl ? catMeta.pl : catMeta.en}  ›`;
    $("subnavTabs").innerHTML = catMeta.tabs.map((tk) => `
      <button type="button" role="tab" aria-selected="${tk === state.activeTab ? "true" : "false"}" class="subnav-tab ${tk === state.activeTab ? "active" : ""}" onclick="switchTab('${tk}')">
        ${t(TAB_LABELS[tk])}
      </button>`).join("");
  }

  renderReturnBar();
  renderFlowBar();
  syncHeaderHeight();
}

function renderReturnBar() {
  const bar = $("returnBar");
  if (!bar) return;
  if (state.navOriginStack.length === 0) {
    bar.classList.add("hidden");
    return;
  }
  const top = state.navOriginStack[state.navOriginStack.length - 1];
  const isPl = state.uiLang === "pl";
  bar.classList.remove("hidden");
  $("returnBackBtn").textContent = isPl ? `← Wróć do: ${top.label}` : `← Back to: ${top.label}`;
}

function returnToPreviousView() {
  const prev = state.navOriginStack.pop();
  if (!prev) return;
  switchTab(prev.tab, true, false);
  setTimeout(() => window.scrollTo({ top: prev.scrollY || 0, behavior: "smooth" }), 40);
}

function renderFlowBar() {
  const bar = $("tabFlowBar");
  if (!bar) return;
  const idx = FLOW_ORDER.indexOf(state.activeTab);
  if (state.activeTab === "start" || idx === -1) {
    bar.classList.add("hidden");
    return;
  }
  const isPl = state.uiLang === "pl";
  const prevKey = idx > 0 ? FLOW_ORDER[idx - 1] : null;
  const nextKey = idx < FLOW_ORDER.length - 1 ? FLOW_ORDER[idx + 1] : null;
  const catLabel = (tk) => {
    const ck = TAB_TO_CAT[tk];
    return isPl ? CATEGORIES[ck].pl : CATEGORIES[ck].en;
  };
  bar.classList.remove("hidden");
  bar.innerHTML = `
    ${prevKey ? `<button type="button" class="flow-btn prev" onclick="switchTab('${prevKey}')">
      <small>← ${isPl ? "Poprzedni krok" : "Previous"} · ${catLabel(prevKey)}</small>
      <strong>${t(TAB_LABELS[prevKey])}</strong>
    </button>` : `<div></div>`}
    ${nextKey ? `<button type="button" class="flow-btn next" onclick="switchTab('${nextKey}')">
      <small>${isPl ? "Następny krok" : "Next"} · ${catLabel(nextKey)} →</small>
      <strong>${t(TAB_LABELS[nextKey])}</strong>
    </button>` : `<button type="button" class="flow-btn next" onclick="switchTab('start')">
      <small>${isPl ? "Zakończono trasę" : "End of tour"} →</small>
      <strong>${isPl ? "Wróć na Start" : "Back to Home"}</strong>
    </button>`}
  `;
}

function switchTab(tabName, updateHash = true, clearOrigin = true) {
  if (clearOrigin && tabName !== state.activeTab) {
    state.navOriginStack = [];
  }
  state.activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
  renderNavChrome();

  if (updateHash) {
    const targetHash = tabName === "reader"
      ? `#reader/${state.readerBook}/${state.readerChap}/${state.readerSelectedVerse}`
      : `#${tabName}`;
    if (window.location.hash !== targetHash) history.pushState(null, "", targetHash);
  }
  window.scrollTo({ top: 0, behavior: "instant" });

  if (tabName === "arc") setTimeout(drawArcDiagram, 20);
  if (tabName === "network") setTimeout(() => { drawNetworkView(); renderNetworkSidebar(state.netSelectedBook); }, 20);
  if (tabName === "entities") setTimeout(() => { drawEntityGraph(); renderEntitySidebar(state.entSelectedIdx); }, 20);
  if (tabName === "canon") setTimeout(drawCanonMap, 20);
}

async function jumpToReader(bIdx, chap = 1, verse = 1, pushTrail = true) {
  if (state.activeTab !== "reader") {
    const originTab = state.activeTab;
    const originLabel = `${t(TAB_LABELS[originTab])} (${bookName(bIdx)} ${chap}:${verse})`;
    state.navOriginStack.push({ tab: originTab, label: originLabel, scrollY: window.scrollY });
  } else if (pushTrail) {
    const prev = [state.readerBook, state.readerChap, state.readerSelectedVerse];
    if (prev[0] !== bIdx || prev[1] !== chap || prev[2] !== verse) {
      state.readerTrail = [...state.readerTrail.slice(-5), prev];
    }
  }
  state.readerBook = bIdx;
  state.readerChap = chap;
  state.readerSelectedVerse = verse;
  $("readerBook").value = String(bIdx);
  populateChapterDropdown(bIdx, chap);
  switchTab("reader", false, false);
  const newHash = `#reader/${bIdx}/${chap}/${verse}`;
  if (window.location.hash !== newHash) history.pushState(null, "", newHash);
  await renderReaderChapter();
  await selectVerseInReader(verse, false);
  const el = document.querySelector(`.verse-row[data-verse="${verse}"]`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ==================== KPI & TOPO ====================
function renderKPIs() {
  const s = state.graph.stats;
  const isPl = state.uiLang === "pl";
  const items = [
    { val: fmt(s.positive_xrefs), lbl: isPl ? "Potwierdzonych powiązań wersetów" : "Verified Verse Cross-References" },
    { val: fmt(s.ot_nt), lbl: isPl ? `Mostów ST ↔ NT (${s.pct_cross_testament}%)` : `OT ↔ NT Bridges (${s.pct_cross_testament}%)` },
    { val: `${s.pct_verses_connected}%`, lbl: isPl ? `Wersetów w sieci (${fmt(s.unique_connected_verses)} / ${fmt(s.total_verses)})` : `Verses Connected (${fmt(s.unique_connected_verses)} / ${fmt(s.total_verses)})` },
    { val: `~${fmt(s.avg_year_span)} ${isPl ? "lat" : "yrs"}`, lbl: isPl ? "Średnia rozpiętość czasowa" : "Avg. Time Span per Link" },
    { val: `${s.avg_shortest_path}`, lbl: isPl ? "Średnia ścieżka (max 3 kroki)" : "Avg. Path (max 3 hops)" },
  ];
  $("kpiGrid").innerHTML = items.map((k) => `<div class="kpi-card"><div class="kpi-value">${k.val}</div><div class="kpi-label">${k.lbl}</div></div>`).join("");
}

function renderTopoStats() {
  const s = state.graph.stats;
  const isPl = state.uiLang === "pl";
  const rows = [
    [fmt(s.chapter_edges), isPl ? "Unikalnych krawędzi rozdziałów" : "Unique Chapter Edges", "edgesCnt"],
    [s.avg_chapter_degree, isPl ? "Średni stopień rozdziału" : "Avg. Chapter Degree", "avgDegree"],
    [s.clustering_coeff, isPl ? "Współczynnik klasteryzacji" : "Clustering Coefficient", "clustOnly"],
    [s.small_world_sigma, isPl ? "Indeks Małego Świata (σ > 1)" : "Small-World Index (σ > 1)", "sigmaNull"],
  ];
  $("topoStats").innerHTML = rows.map(([v, l, tk]) => `<div class="mini-stat"><strong>${v}</strong><span data-tip="${tk}">${l}</span></div>`).join("");
}

function populateBookDropdowns() {
  const prevArc = $("arcBookSelect").value;
  $("arcBookSelect").innerHTML = `<option value="-1">${t("optAllBooks")}</option>` +
    state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${bookName(b.id)} (${b.testament === "OT" ? t("ot") : t("nt")})</option>`).join("");
  if (prevArc) $("arcBookSelect").value = prevArc;

  $("readerBook").innerHTML = state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${bookName(b.id)}</option>`).join("");
  $("readerBook").value = String(state.readerBook);
  populateChapterDropdown(state.readerBook, state.readerChap);
}

function populateChapterDropdown(bIdx, selectedChap = 1) {
  const n = state.graph.books[bIdx].chapters;
  const label = state.uiLang === "pl" ? "Rozdział" : "Chapter";
  let html = "";
  for (let i = 1; i <= n; i++) html += `<option value="${i}">${label} ${i}</option>`;
  $("readerChapter").innerHTML = html;
  $("readerChapter").value = String(selectedChap);
}

function populateLanguageDropdowns() {
  const opts = state.editions.map((e) => `<option value="${e.code}">${escapeHtml(editionLabel(e))}</option>`).join("");
  $("langPrimary").innerHTML = opts;
  $("langSecondary").innerHTML = `<option value="">${t("noneOpt")}</option>` + opts;
  $("langTertiary").innerHTML = `<option value="">${t("noneOpt")}</option>` + opts;
  $("langPrimary").value = state.langPrimary;
  $("langSecondary").value = state.langSecondary;
  $("langTertiary").value = state.langTertiary;
}

function saveReaderLangs() {
  writeStorage(STORAGE_KEYS.readerLangs, { p: state.langPrimary, s: state.langSecondary, t: state.langTertiary });
}

function syncPresetChips() {
  let activePreset = "";
  if (state.langPrimary === "pl_ubg" && state.langSecondary === "en_kjv" && !state.langTertiary && !state.diffMode) activePreset = "pl_en";
  else if (state.langPrimary === "pl_ubg" && state.langSecondary === "orig_he_grc" && !state.langTertiary && !state.diffMode) activePreset = "pl_orig";
  else if (state.langPrimary === "pl_ubg" && state.langSecondary === "en_kjv" && state.langTertiary === "orig_he_grc" && !state.diffMode) activePreset = "pl_en_orig";
  else if (state.langPrimary === "en_kjv" && state.langSecondary === "en_ylt98" && !state.langTertiary && state.diffMode) activePreset = "kjv_ylt";
  document.querySelectorAll("#readerPresets .chip").forEach((btn) => {
    const isMatch = btn.getAttribute("data-preset") === activePreset;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });
}

// ==================== TAB 1: ARC DIAGRAM & TIMELINE ====================
function setupArcControls() {
  $("arcModeCanon").addEventListener("click", () => {
    state.arcMode = "canon";
    $("arcModeCanon").classList.add("active");
    $("arcModeTimeline").classList.remove("active");
    drawArcDiagram();
  });
  $("arcModeTimeline").addEventListener("click", () => {
    state.arcMode = "timeline";
    $("arcModeTimeline").classList.add("active");
    $("arcModeCanon").classList.remove("active");
    drawArcDiagram();
  });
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
    const padX = 28;
    const usableW = rect.width - padX * 2;
    let book = null;
    let extraLine = "";

    if (state.arcMode === "canon") {
      const chapIdx = Math.floor(((x - padX) / usableW) * state.graph.stats.total_chapters);
      if (chapIdx >= 0 && chapIdx < state.graph.stats.total_chapters) {
        book = findBookByChapOffset(chapIdx);
        extraLine = ` · ${chapIdx - book.chap_offset + 1}`;
      }
    } else {
      const year = -1850 + ((x - padX) / usableW) * 2000;
      let bestD = 90;
      for (const b of state.graph.books) {
        const d = Math.abs(b.year - year);
        if (d < bestD) { bestD = d; book = b; }
      }
    }

    if (book) {
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(x + 14, rect.width - 250)) + "px";
      tooltip.style.top = Math.max(8, e.clientY - rect.top - 60) + "px";
      tooltip.innerHTML = `<strong style="color:#e8b86d">${escapeHtml(bookName(book.id))}${escapeHtml(extraLine)}</strong><br/><span style="color:#94a3b8">${escapeHtml(bookAuthor(book.id))} · ${formatYear(book.year)}</span>`;
    } else {
      tooltip.classList.add("hidden");
    }
  });
  canvas.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padX = 28;
    const usableW = rect.width - padX * 2;
    let book = null;
    if (state.arcMode === "canon") {
      const chapIdx = Math.floor(((x - padX) / usableW) * state.graph.stats.total_chapters);
      if (chapIdx >= 0 && chapIdx < state.graph.stats.total_chapters) book = findBookByChapOffset(chapIdx);
    } else {
      const year = -1850 + ((x - padX) / usableW) * 2000;
      let bestD = 90;
      for (const b of state.graph.books) {
        const d = Math.abs(b.year - year);
        if (d < bestD) { bestD = d; book = b; }
      }
    }
    if (book) {
      state.arcSelectedBook = state.arcSelectedBook === book.id ? -1 : book.id;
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
  const W = wrap.clientWidth, H = wrap.clientHeight;
  if (W === 0 || H === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pal = getCanvasPalette();
  const padX = 28;
  const baseY = H - 58;
  const usableW = W - padX * 2;
  const filter = $("arcFilter").value;
  const minStrength = parseInt($("arcMinSlider").value, 10);
  const selBook = state.arcSelectedBook;
  const books = state.graph.books;
  const mat = state.graph.book_matrix;
  let drawn = 0;

  if (state.arcMode === "timeline") {
    const yearToX = (y) => padX + ((y + 1850) / 2000) * usableW;

    // Gridlines for centuries
    ctx.strokeStyle = pal.grid;
    ctx.fillStyle = pal.axisLabel;
    ctx.font = "10px Inter, sans-serif";
    ctx.textAlign = "center";
    for (const yr of [-1800, -1500, -1200, -900, -600, -300, 0, 100]) {
      const gx = yearToX(yr);
      ctx.beginPath(); ctx.moveTo(gx, 14); ctx.lineTo(gx, baseY); ctx.stroke();
      const lbl = yr === 0 ? "0" : formatYear(yr);
      ctx.fillText(lbl, gx, baseY + 42);
    }

    // Draw book-pair arcs leaping through time
    for (let i = 0; i < 66; i++) {
      for (let j = i + 1; j < 66; j++) {
        const cnt = mat[i][j];
        if (cnt < Math.max(minStrength * 6, 18)) continue;
        if (selBook >= 0 && i !== selBook && j !== selBook) continue;
        const isOT1 = books[i].testament === "OT";
        const isOT2 = books[j].testament === "OT";
        const isCross = isOT1 !== isOT2;
        if (filter === "ot_nt" && !isCross) continue;
        if (filter === "ot" && (!isOT1 || !isOT2)) continue;
        if (filter === "nt" && (isOT1 || isOT2)) continue;

        const x1 = yearToX(books[i].year);
        const x2 = yearToX(books[j].year);
        const midX = (x1 + x2) / 2;
        const rx = Math.max(Math.abs(x2 - x1) / 2, 3);
        const ry = Math.min(rx * 0.68, baseY - 18);
        const span = Math.abs(books[i].year - books[j].year);
        let color;
        if (isCross) color = `rgba(168,85,247,${Math.min(0.14 + cnt / 900, 0.62)})`;
        else if (span < 250) color = `rgba(245,158,11,${Math.min(0.16 + cnt / 900, 0.55)})`;
        else if (span < 700) color = `rgba(16,185,129,${Math.min(0.16 + cnt / 900, 0.55)})`;
        else color = `rgba(56,189,248,${Math.min(0.18 + cnt / 900, 0.6)})`;
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.min(0.7 + cnt / 220, 2.8);
        ctx.ellipse(midX, baseY, rx, ry, 0, Math.PI, 0, false);
        ctx.stroke();
        drawn++;
      }
    }

    // Plot book dots on timeline with non-overlapping labels
    const keyLabels = {
      0: [0, 23],     // Gen
      17: [0, 23],    // Job
      18: [0, 23],    // Ps
      22: [-14, 23],  // Isa
      26: [16, 23],   // Dan
      38: [0, 23],    // Mal
      39: [-14, 23],  // Matt
      65: [14, 23],   // Rev
    };
    books.forEach((b, idx) => {
      const bx = yearToX(b.year);
      const isSel = idx === selBook;
      const tot = mat[idx].reduce((a, v) => a + v, 0);
      const r = isSel ? 7 : Math.max(3, Math.min(6, 2.5 + Math.sqrt(tot) * 0.025));
      ctx.beginPath();
      ctx.arc(bx, baseY + 6, r, 0, Math.PI * 2);
      ctx.fillStyle = isSel ? pal.nodeSel : (CAT_COLORS[b.category_en] || pal.headerGold);
      ctx.globalAlpha = selBook >= 0 && !isSel ? 0.35 : 0.92;
      ctx.fill();
      ctx.globalAlpha = 1;
      if (isSel || keyLabels[idx]) {
        const [ox, oy] = keyLabels[idx] || [0, 23];
        ctx.fillStyle = isSel ? pal.labelSel : pal.label;
        ctx.font = isSel ? "bold 10px Inter, sans-serif" : "9px Inter, sans-serif";
        ctx.fillText(b.osis, bx + ox, baseY + oy);
      }
    });

    $("arcCountLabel").textContent = state.uiLang === "pl" ? `Oś czasu: ${fmt(drawn)} połączeń między księgami` : `Timeline: ${fmt(drawn)} book-to-book arcs`;
    return;
  }

  // Canonical Arc Diagram (1,189 chapters)
  const totalChaps = state.graph.stats.total_chapters;
  const ntStartChap = books[39].chap_offset;
  const selRange = selBook >= 0 ? [books[selBook].chap_offset, books[selBook].chap_offset + books[selBook].chapters - 1] : null;
  const chapX = (c) => padX + (c / totalChaps) * usableW;

  const arcs = state.graph.arcs;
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

    const x1 = chapX(c1), x2 = chapX(c2);
    const midX = (x1 + x2) / 2, radius = (x2 - x1) / 2;
    const distRatio = (c2 - c1) / totalChaps;
    let color;
    if (isCross) color = `rgba(168, 85, 247, ${selRange ? 0.55 : Math.min(0.14 + cnt * 0.015, 0.52)})`;
    else if (distRatio < 0.15) color = `rgba(245, 158, 11, ${selRange ? 0.55 : Math.min(0.12 + cnt * 0.012, 0.45)})`;
    else if (distRatio < 0.4) color = `rgba(16, 185, 129, ${selRange ? 0.55 : Math.min(0.12 + cnt * 0.012, 0.45)})`;
    else color = `rgba(56, 189, 248, ${selRange ? 0.55 : Math.min(0.14 + cnt * 0.014, 0.48)})`;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = selRange ? Math.min(0.8 + cnt * 0.05, 2.4) : Math.min(0.55 + cnt * 0.025, 1.6);
    ctx.ellipse(midX, baseY, radius, Math.min(radius * 0.72, baseY - 14), 0, Math.PI, 0, false);
    ctx.stroke();
    drawn++;
  }

  const ntX = chapX(ntStartChap);
  ctx.save();
  ctx.strokeStyle = pal.divider;
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(ntX, 12); ctx.lineTo(ntX, baseY + 34); ctx.stroke();
  ctx.restore();

  let lastLabelRight = -100;
  books.forEach((b, idx) => {
    const x1 = chapX(b.chap_offset), x2 = chapX(b.chap_offset + b.chapters);
    const w = Math.max(x2 - x1 - 0.8, 1.2);
    const isSel = idx === selBook;
    ctx.fillStyle = isSel ? pal.nodeSel : (CAT_COLORS[b.category_en] || pal.headerGold);
    ctx.globalAlpha = selBook >= 0 && !isSel ? 0.35 : 0.92;
    ctx.fillRect(x1, baseY + 4, w, isSel ? 16 : 12);
    ctx.globalAlpha = 1;

    const center = x1 + w / 2;
    const lbl = w > 48 ? bookName(b.id) : b.osis;
    ctx.font = isSel ? "bold 10.5px Inter, sans-serif" : "9.5px Inter, sans-serif";
    const textW = ctx.measureText(lbl).width;
    if (isSel || (w >= 14 && center - textW / 2 > lastLabelRight + 11)) {
      ctx.fillStyle = isSel ? pal.labelSel : pal.axisLabel;
      ctx.textAlign = "center";
      ctx.fillText(lbl, center, baseY + 31);
      lastLabelRight = center + textW / 2;
    }
  });

  ctx.fillStyle = pal.headerGold;
  ctx.font = "600 11px Cinzel, serif";
  ctx.textAlign = "left";
  ctx.fillText(state.uiLang === "pl" ? "STARY TESTAMENT (39 ksiąg)" : "OLD TESTAMENT (39 books)", padX, baseY + 49);
  ctx.textAlign = "right";
  ctx.fillText(state.uiLang === "pl" ? "NOWY TESTAMENT (27 ksiąg)" : "NEW TESTAMENT (27 books)", W - padX, baseY + 49);
  $("arcCountLabel").textContent = state.uiLang === "pl" ? `Wyświetlono ${fmt(drawn)} łuków` : `Showing ${fmt(drawn)} arcs`;
}

function renderArcBookDetails(bIdx) {
  const box = $("arcBookDetails");
  if (bIdx < 0) { box.innerHTML = `<span class="muted">${t("arcBookHint")}</span>`; return; }
  const b = state.graph.books[bIdx];
  const topConns = state.graph.book_matrix[bIdx]
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 6);
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
      <div>
        <strong style="font-size:1.08rem;color:var(--gold)">${escapeHtml(bookName(b.id))}</strong>
        <span class="badge" style="margin-left:8px">${b.testament === "OT" ? t("ot") : t("nt")} · ${state.uiLang === "pl" ? b.category_pl : b.category_en}</span>
      </div>
      <button class="btn-primary btn-sm" onclick="jumpToReader(${b.id}, 1, 1)">${t("readBookBtn")}</button>
    </div>
    <p class="muted" style="margin-bottom:10px">${escapeHtml(bookAuthor(b.id))} · <strong>${formatYear(b.year)}</strong> · ${b.chapters} ${state.uiLang === "pl" ? "rozdz." : "ch."} · ${fmt(b.verses)} ${state.uiLang === "pl" ? "wers." : "v."}</p>
    <div class="chip-row">${topConns.map((c) => `<span class="badge" style="cursor:pointer" onclick="jumpToReader(${c.i}, 1, 1)">${bookName(c.i)}: ${fmt(c.cnt)}</span>`).join("")}</div>
  `;
}

// ==================== TAB 2: 66-BOOK NETWORK & 66×66 MATRIX ====================
let netNodePositions = [];

function setupNetworkControls() {
  $("netModeCircle").addEventListener("click", () => {
    state.netMode = "circle";
    $("netModeCircle").classList.add("active");
    $("netModeMatrix").classList.remove("active");
    $("netThreshControl").classList.remove("hidden");
    drawNetworkView();
  });
  $("netModeMatrix").addEventListener("click", () => {
    state.netMode = "matrix";
    $("netModeMatrix").classList.add("active");
    $("netModeCircle").classList.remove("active");
    $("netThreshControl").classList.add("hidden");
    drawNetworkView();
  });
  $("netThreshSlider").addEventListener("input", (e) => {
    $("netThreshVal").textContent = e.target.value;
    drawNetworkView();
  });

  const canvas = $("networkCanvas");
  const tooltip = $("netTooltip");
  const hitCircle = (mx, my) => {
    for (let i = 0; i < netNodePositions.length; i++) {
      const p = netNodePositions[i];
      if ((mx - p.x) ** 2 + (my - p.y) ** 2 <= (p.r + 5) ** 2) return i;
    }
    return -1;
  };
  const matrixGeom = (rect) => {
    const padL = 44, padT = 36, padR = 16, padB = 16;
    const size = Math.min(rect.width - padL - padR, rect.height - padT - padB);
    const ox = (rect.width - size) / 2 + 12;
    const oy = padT;
    return { ox, oy, size, cell: size / 66 };
  };

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;

    if (state.netMode === "matrix") {
      const { ox, oy, size, cell } = matrixGeom(rect);
      const col = Math.floor((mx - ox) / cell);
      const row = Math.floor((my - oy) / cell);
      if (col >= 0 && col < 66 && row >= 0 && row < 66 && mx >= ox && my >= oy && mx <= ox + size && my <= oy + size) {
        const cnt = state.graph.book_matrix[row][col];
        canvas.style.cursor = "pointer";
        tooltip.classList.remove("hidden");
        tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 240)) + "px";
        tooltip.style.top = Math.max(8, my - 48) + "px";
        tooltip.innerHTML = `<strong style="color:#e8b86d">${escapeHtml(bookName(row))} ↔ ${escapeHtml(bookName(col))}</strong><br/><span>${fmt(cnt)} ${t("linksCount")}</span>`;
      } else {
        canvas.style.cursor = "default";
        tooltip.classList.add("hidden");
      }
      return;
    }

    const hit = hitCircle(mx, my);
    if (hit !== state.netHoveredBook) { state.netHoveredBook = hit; drawNetworkView(); }
    if (hit >= 0) {
      const b = state.graph.books[hit];
      canvas.style.cursor = "pointer";
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 220)) + "px";
      tooltip.style.top = Math.max(8, my - 48) + "px";
      tooltip.innerHTML = `<strong style="color:#e8b86d">${escapeHtml(bookName(hit))}</strong><br/><span style="color:#94a3b8">${escapeHtml(bookAuthor(hit))} · ${formatYear(b.year)}</span>`;
    } else {
      canvas.style.cursor = "default";
      tooltip.classList.add("hidden");
    }
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (state.netMode === "matrix") {
      const { ox, oy, cell } = matrixGeom(rect);
      const row = Math.floor((my - oy) / cell);
      if (row >= 0 && row < 66) { state.netSelectedBook = row; drawNetworkView(); renderNetworkSidebar(row); }
      return;
    }
    const hit = hitCircle(mx, my);
    if (hit >= 0) { state.netSelectedBook = hit; drawNetworkView(); renderNetworkSidebar(hit); }
  });
}

function drawNetworkView() {
  const canvas = $("networkCanvas");
  if (!canvas || !state.graph) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  if (W === 0 || H === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pal = getCanvasPalette();
  const books = state.graph.books;
  const mat = state.graph.book_matrix;

  if (state.netMode === "matrix") {
    const padL = 44, padT = 36, padR = 16, padB = 16;
    const size = Math.min(W - padL - padR, H - padT - padB);
    const ox = (W - size) / 2 + 12;
    const oy = padT;
    const cell = size / 66;

    for (let r = 0; r < 66; r++) {
      for (let c = 0; c < 66; c++) {
        const val = mat[r][c];
        const norm = Math.min(Math.log1p(val) / Math.log1p(1500), 1);
        const isCross = books[r].testament !== books[c].testament;
        if (pal.isLight) {
          const rr = Math.floor(245 - norm * (isCross ? 115 : 85));
          const gg = Math.floor(240 - norm * (isCross ? 195 : 155));
          const bb = Math.floor(230 - norm * (isCross ? 45 : 210));
          ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        } else {
          const rr = Math.floor(10 + norm * (isCross ? 175 : 235));
          const gg = Math.floor(14 + norm * (isCross ? 85 : 175));
          const bb = Math.floor(28 + norm * (isCross ? 225 : 70));
          ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        }
        ctx.fillRect(ox + c * cell, oy + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }

    // Highlight selected book row/col
    ctx.strokeStyle = pal.isLight ? "rgba(28,25,23,0.72)" : "rgba(255,255,255,0.65)";
    ctx.lineWidth = 1;
    ctx.strokeRect(ox, oy + state.netSelectedBook * cell, size, cell);
    ctx.strokeRect(ox + state.netSelectedBook * cell, oy, cell, size);

    // OT/NT divider
    const split = 39 * cell;
    ctx.strokeStyle = pal.divider;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(ox + split, oy); ctx.lineTo(ox + split, oy + size);
    ctx.moveTo(ox, oy + split); ctx.lineTo(ox + size, oy + split);
    ctx.stroke();
    ctx.setLineDash([]);

    // Key axis labels
    ctx.fillStyle = pal.axisLabel;
    ctx.font = "9px Inter, sans-serif";
    for (const idx of [0, 4, 18, 22, 26, 39, 44, 65]) {
      ctx.textAlign = "right";
      ctx.fillText(books[idx].osis, ox - 5, oy + idx * cell + cell / 2 + 3);
      ctx.textAlign = "center";
      ctx.fillText(books[idx].osis, ox + idx * cell + cell / 2, oy - 7);
    }
    return;
  }

  // Circular Network Graph
  const cx = W / 2, cy = H / 2;
  const R = Math.min(W, H) * 0.295;
  const thresh = parseInt($("netThreshSlider").value, 10);
  const focus = state.netHoveredBook >= 0 ? state.netHoveredBook : state.netSelectedBook;

  netNodePositions = books.map((b, i) => {
    const angle = (i / 66) * Math.PI * 2 - Math.PI / 2;
    const totalLinks = mat[i].reduce((a, v) => a + v, 0);
    return {
      x: cx + Math.cos(angle) * R,
      y: cy + Math.sin(angle) * R,
      angle,
      r: Math.max(4.5, Math.min(12, 3.8 + Math.sqrt(totalLinks) * 0.042)),
      color: CAT_COLORS[b.category_en] || pal.headerGold,
    };
  });

  for (let i = 0; i < 66; i++) {
    for (let j = i + 1; j < 66; j++) {
      const w = mat[i][j];
      const isFocusEdge = i === focus || j === focus;
      if (!isFocusEdge && w < thresh) continue;
      if (isFocusEdge && w < Math.min(thresh * 0.35, 30)) continue;
      const p1 = netNodePositions[i], p2 = netNodePositions[j];
      const isCross = books[i].testament !== books[j].testament;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cx, cy, p2.x, p2.y);
      ctx.strokeStyle = isFocusEdge ? (isCross ? pal.edgeCross : pal.edgeFocus) : (isCross ? pal.edgeCrossMuted : pal.edgeMuted);
      ctx.lineWidth = isFocusEdge ? Math.min(0.8 + w / 250, 3.5) : 0.7;
      ctx.stroke();
    }
  }

  netNodePositions.forEach((p, i) => {
    const isFocus = i === focus;
    ctx.beginPath();
    ctx.arc(p.x, p.y, isFocus ? p.r + 3 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = isFocus ? pal.nodeSel : p.color;
    ctx.fill();
    if (isFocus) { ctx.strokeStyle = pal.nodeRing; ctx.lineWidth = 2.5; ctx.stroke(); }

    const lx = cx + Math.cos(p.angle) * (R + 17);
    const ly = cy + Math.sin(p.angle) * (R + 17);
    ctx.save();
    ctx.translate(lx, ly);
    let rot = p.angle, align = "left";
    if (p.angle > Math.PI / 2 && p.angle < (3 * Math.PI) / 2) { rot += Math.PI; align = "right"; }
    ctx.rotate(rot);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = isFocus ? "bold 10.5px Inter, sans-serif" : "9.2px Inter, sans-serif";
    ctx.fillStyle = isFocus ? pal.headerGold : pal.label;
    const nm = bookName(i);
    ctx.fillText(nm.length > 12 ? books[i].osis : nm, 0, 0);
    ctx.restore();
  });
}

function renderNetworkSidebar(bIdx) {
  const b = state.graph.books[bIdx];
  $("netBookTitle").textContent = bookName(bIdx);
  $("netBookMeta").innerHTML = `
    <div style="margin-bottom:8px"><span class="badge">${b.testament === "OT" ? t("ot") : t("nt")} · ${state.uiLang === "pl" ? b.category_pl : b.category_en}</span></div>
    <p>${escapeHtml(bookAuthor(bIdx))} · ${formatYear(b.year)}</p>
    <p style="margin-top:3px">${b.chapters} ${state.uiLang === "pl" ? "rozdz." : "ch."} · ${fmt(b.verses)} ${state.uiLang === "pl" ? "wers." : "v."}</p>
    <button type="button" class="btn-primary btn-sm" style="margin-top:10px;width:100%" onclick="jumpToReader(${bIdx}, 1, 1)">${t("readBookBtn")}</button>
  `;
  const conns = state.graph.book_matrix[bIdx]
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 20);
  $("netBookConnections").innerHTML = conns.map((c) => {
    const other = state.graph.books[c.i];
    return `
      <div class="conn-item" role="button" tabindex="0" onclick="state.netSelectedBook=${c.i};drawNetworkView();renderNetworkSidebar(${c.i})">
        <div><strong>${escapeHtml(bookName(c.i))}</strong><div class="muted" style="font-size:0.73rem">${other.testament === "OT" ? t("ot") : t("nt")} · ~${Math.abs(b.year - other.year)} ${t("yearsApart")}</div></div>
        <span class="badge">${fmt(c.cnt)}</span>
      </div>`;
  }).join("");
}

// ==================== TAB 3: ENTITIES & MOTIFS KNOWLEDGE GRAPH ====================
let entPositions = [];

function setupEntityControls() {
  document.querySelectorAll("#entityCategoryChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#entityCategoryChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.entCategory = btn.getAttribute("data-cat");
      drawEntityGraph();
    });
  });

  const canvas = $("entityCanvas");
  const tooltip = $("entityTooltip");
  const hit = (mx, my) => {
    for (const p of entPositions) {
      if ((mx - p.x) ** 2 + (my - p.y) ** 2 <= (p.r + 5) ** 2) return p.idx;
    }
    return -1;
  };
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const h = hit(mx, my);
    if (h !== state.entHoveredIdx) { state.entHoveredIdx = h; drawEntityGraph(); }
    if (h >= 0) {
      const ent = state.extra.entities[h];
      canvas.style.cursor = "pointer";
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 220)) + "px";
      tooltip.style.top = Math.max(8, my - 48) + "px";
      tooltip.innerHTML = `<strong style="color:#e8b86d">${escapeHtml(state.uiLang === "pl" ? ent.pl : ent.en)}</strong><br/><span>${fmt(ent.total)}× (${t("ot")}: ${fmt(ent.ot)} · ${t("nt")}: ${fmt(ent.nt)})</span>`;
    } else {
      canvas.style.cursor = "default";
      tooltip.classList.add("hidden");
    }
  });
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const h = hit(e.clientX - rect.left, e.clientY - rect.top);
    if (h >= 0) { state.entSelectedIdx = h; drawEntityGraph(); renderEntitySidebar(h); }
  });
}

function drawEntityGraph() {
  const canvas = $("entityCanvas");
  if (!canvas || !state.extra) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  if (W === 0 || H === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pal = getCanvasPalette();
  const entities = state.extra.entities;
  const visible = entities.map((e, idx) => ({ e, idx })).filter(({ e }) => state.entCategory === "all" || e.category === state.entCategory);
  const visibleSet = new Set(visible.map((v) => v.idx));
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.28;
  const focus = state.entHoveredIdx >= 0 ? state.entHoveredIdx : state.entSelectedIdx;

  entPositions = visible.map(({ e, idx }, k) => {
    const angle = (k / visible.length) * Math.PI * 2 - Math.PI / 2;
    return {
      idx, e,
      x: cx + Math.cos(angle) * R,
      y: cy + Math.sin(angle) * R,
      angle,
      r: Math.max(5.5, Math.min(15, 4.5 + Math.log1p(e.total) * 1.15)),
      color: ENTITY_COLORS[e.category] || pal.headerGold,
    };
  });
  const posByIdx = Object.fromEntries(entPositions.map((p) => [p.idx, p]));

  state.extra.entity_edges.forEach(([a, b, cnt]) => {
    if (!visibleSet.has(a) || !visibleSet.has(b)) return;
    const isF = a === focus || b === focus;
    if (!isF && cnt < 45) return;
    const p1 = posByIdx[a], p2 = posByIdx[b];
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(cx, cy, p2.x, p2.y);
    ctx.strokeStyle = isF ? pal.edgeFocus : pal.edgeMuted;
    ctx.lineWidth = isF ? Math.min(0.8 + cnt / 90, 3.2) : 0.7;
    ctx.stroke();
  });

  entPositions.forEach((p) => {
    const isF = p.idx === focus;
    ctx.beginPath();
    ctx.arc(p.x, p.y, isF ? p.r + 3 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = isF ? pal.nodeSel : p.color;
    ctx.fill();
    if (isF) { ctx.strokeStyle = pal.nodeRing; ctx.lineWidth = 2.5; ctx.stroke(); }

    const lx = cx + Math.cos(p.angle) * (R + 20);
    const ly = cy + Math.sin(p.angle) * (R + 20);
    ctx.save();
    ctx.translate(lx, ly);
    let rot = p.angle, align = "left";
    if (p.angle > Math.PI / 2 && p.angle < (3 * Math.PI) / 2) { rot += Math.PI; align = "right"; }
    ctx.rotate(rot);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = isF ? "bold 10.5px Inter, sans-serif" : "9.5px Inter, sans-serif";
    ctx.fillStyle = isF ? pal.headerGold : pal.label;
    ctx.fillText(state.uiLang === "pl" ? p.e.pl : p.e.en, 0, 0);
    ctx.restore();
  });
}

function renderEntitySidebar(idx) {
  if (!state.extra) return;
  const ent = state.extra.entities[idx];
  const isPl = state.uiLang === "pl";
  $("entSelectedTitle").textContent = isPl ? ent.pl : ent.en;
  $("entSelectedMeta").innerHTML = `
    <span class="badge">${fmt(ent.total)}×</span>
    <span class="muted" style="margin-left:6px">${t("ot")}: <strong>${fmt(ent.ot)}</strong> · ${t("nt")}: <strong>${fmt(ent.nt)}</strong></span>
  `;

  // HiDPI Sparkline across 66 books
  const sp = $("entSparkCanvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const sw = sp.clientWidth || 300, sh = 72;
  sp.width = sw * dpr;
  sp.height = sh * dpr;
  const ctx = sp.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, sw, sh);
  const pal = getCanvasPalette();
  const maxV = Math.max(...ent.per_book, 1);
  const bw = sw / 66;
  ent.per_book.forEach((v, b) => {
    const h = (v / maxV) * (sh - 10);
    ctx.fillStyle = b < 39 ? pal.sparkOt : pal.sparkNt;
    ctx.fillRect(b * bw, sh - h - 2, Math.max(bw - 0.8, 1), h);
  });

  $("entTopBooks").innerHTML = ent.top_books.map((tb) =>
    `<button type="button" class="badge" style="cursor:pointer" onclick="jumpToReader(${tb.b}, 1, 1)">${escapeHtml(bookName(tb.b))} (${fmt(tb.count)})</button>`
  ).join("");

  $("entCoList").innerHTML = ent.top_co.map((co) => {
    const other = state.extra.entities[co.idx];
    return `
      <div class="conn-item" role="button" tabindex="0" onclick="state.entSelectedIdx=${co.idx};drawEntityGraph();renderEntitySidebar(${co.idx})">
        <strong>${escapeHtml(isPl ? other.pl : other.en)}</strong>
        <span class="badge">${fmt(co.count)}</span>
      </div>`;
  }).join("");

  $("entSamples").innerHTML = ent.sample_refs.map(([b, c, v]) =>
    `<button type="button" class="chip" onclick="jumpToReader(${b}, ${c}, ${v})">${escapeHtml(bookName(b))} ${c}:${v}</button>`
  ).join("");
}

// ==================== TAB 4: MULTILINGUAL READER ====================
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
    if (state.readerChap > 1) state.readerChap--;
    else if (state.readerBook > 0) { state.readerBook--; state.readerChap = state.graph.books[state.readerBook].chapters; }
    $("readerBook").value = String(state.readerBook);
    populateChapterDropdown(state.readerBook, state.readerChap);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });
  $("nextChapBtn").addEventListener("click", () => {
    const maxCh = state.graph.books[state.readerBook].chapters;
    if (state.readerChap < maxCh) state.readerChap++;
    else if (state.readerBook < 65) { state.readerBook++; state.readerChap = 1; }
    $("readerBook").value = String(state.readerBook);
    populateChapterDropdown(state.readerBook, state.readerChap);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });

  $("fontDecBtn").addEventListener("click", () => {
    state.fontSizeRem = Math.max(0.82, +(state.fontSizeRem - 0.08).toFixed(2));
    document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
    writeStorage(STORAGE_KEYS.fontSize, state.fontSizeRem);
  });
  $("fontIncBtn").addEventListener("click", () => {
    state.fontSizeRem = Math.min(1.42, +(state.fontSizeRem + 0.08).toFixed(2));
    document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
    writeStorage(STORAGE_KEYS.fontSize, state.fontSizeRem);
  });

  $("diffModeToggle").addEventListener("change", (e) => {
    state.diffMode = e.target.checked;
    syncPresetChips();
    renderReaderChapter();
  });

  // Quick Reader Language Presets
  document.querySelectorAll("#readerPresets .chip").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const p = btn.getAttribute("data-preset");
      if (p === "pl_en") {
        state.langPrimary = "pl_ubg"; state.langSecondary = "en_kjv"; state.langTertiary = ""; state.diffMode = false;
      } else if (p === "pl_orig") {
        state.langPrimary = "pl_ubg"; state.langSecondary = "orig_he_grc"; state.langTertiary = ""; state.diffMode = false;
      } else if (p === "pl_en_orig") {
        state.langPrimary = "pl_ubg"; state.langSecondary = "en_kjv"; state.langTertiary = "orig_he_grc"; state.diffMode = false;
      } else if (p === "kjv_ylt") {
        state.langPrimary = "en_kjv"; state.langSecondary = "en_ylt98"; state.langTertiary = ""; state.diffMode = true;
      }
      saveReaderLangs();
      $("langPrimary").value = state.langPrimary;
      $("langSecondary").value = state.langSecondary;
      $("langTertiary").value = state.langTertiary;
      $("diffModeToggle").checked = state.diffMode;
      syncPresetChips();
      await renderReaderChapter();
      await selectVerseInReader(state.readerSelectedVerse, false);
      renderHubsAndProphecies();
    });
  });

  // Cross-reference OT/NT filter chips
  document.querySelectorAll("#xrefFilterChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#xrefFilterChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.xrefFilter = btn.getAttribute("data-xfilter");
      selectVerseInReader(state.readerSelectedVerse, false);
    });
  });

  $("shuffleDailyBtn").addEventListener("click", () => {
    const len = state.graph?.top_cross_testament?.length || 1;
    state.dailyBridgeIdx = (state.dailyBridgeIdx + 1 + Math.floor(Math.random() * Math.max(len - 2, 1))) % len;
    renderDailyBridge();
  });

  $("resetStudyBtn").addEventListener("click", () => {
    if (Object.keys(state.studyDone).length === 0) return;
    const msg = state.uiLang === "pl" ? "Czy na pewno wyczyścić cały postęp ścieżek nauki?" : "Clear all study path progress?";
    if (window.confirm(msg)) {
      state.studyDone = {};
      writeStorage(STORAGE_KEYS.study, state.studyDone);
      renderStudyPaths();
      showToast(state.uiLang === "pl" ? "Postęp wyczyszczony." : "Progress cleared.");
    }
  });

  const onLangChange = async () => {
    state.langPrimary = $("langPrimary").value;
    state.langSecondary = $("langSecondary").value;
    state.langTertiary = $("langTertiary").value;
    saveReaderLangs();
    syncPresetChips();
    await renderReaderChapter();
    await selectVerseInReader(state.readerSelectedVerse, false);
    renderHubsAndProphecies();
  };
  $("langPrimary").addEventListener("change", onLangChange);
  $("langSecondary").addEventListener("change", onLangChange);
  $("langTertiary").addEventListener("change", onLangChange);

  // Verse actions: Copy, Share Link, Bookmark, Note
  $("copyVerseBtn").addEventListener("click", () => {
    const txt = `${bookName(state.readerBook)} ${state.readerChap}:${state.readerSelectedVerse} — ${getVerseText(state.langPrimary, state.readerBook, state.readerChap, state.readerSelectedVerse)}`;
    copyText(txt, state.uiLang === "pl" ? "Skopiowano werset!" : "Verse copied!");
  });
  $("shareVerseBtn").addEventListener("click", () => {
    const url = `${window.location.origin}${window.location.pathname}#reader/${state.readerBook}/${state.readerChap}/${state.readerSelectedVerse}`;
    copyText(url, state.uiLang === "pl" ? "Skopiowano bezpośredni link!" : "Direct link copied!");
  });
  $("bookmarkVerseBtn").addEventListener("click", () => {
    const k = verseKey(state.readerBook, state.readerChap, state.readerSelectedVerse);
    if (state.bookmarks[k]) delete state.bookmarks[k];
    else state.bookmarks[k] = { b: state.readerBook, c: state.readerChap, v: state.readerSelectedVerse, ts: Date.now() };
    writeStorage(STORAGE_KEYS.bookmarks, state.bookmarks);
    updateBookmarkBadge();
    renderReaderChapter();
    selectVerseInReader(state.readerSelectedVerse, false);
    renderBookmarksDrawer();
  });
  $("saveNoteBtn").addEventListener("click", () => {
    const k = verseKey(state.readerBook, state.readerChap, state.readerSelectedVerse);
    const val = $("verseNoteInput").value.trim();
    if (!val) delete state.notes[k];
    else state.notes[k] = { b: state.readerBook, c: state.readerChap, v: state.readerSelectedVerse, text: val, ts: Date.now() };
    writeStorage(STORAGE_KEYS.notes, state.notes);
    updateBookmarkBadge();
    renderBookmarksDrawer();
    showToast(state.uiLang === "pl" ? "Notatka zapisana lokalnie!" : "Note saved locally!");
  });
  $("toggleNotesDrawerBtn").addEventListener("click", () => {
    $("notesDrawer").classList.toggle("hidden");
    renderBookmarksDrawer();
  });
  $("closeNotesBtn").addEventListener("click", () => $("notesDrawer").classList.add("hidden"));
  $("exportNotesBtn").addEventListener("click", exportNotesMarkdown);

  // Smart Reference Jump (e.g., "Jana 3:16", "John 3:16", "Rdz 1:1", "Ps 23", "1 Kor 13:4") + Full-Text Search
  const PL_ABBR = {
    rdz: 0, wj: 1, kpl: 2, lb: 3, pwt: 4, joz: 5, sdz: 6, rt: 7, "1sm": 8, "2sm": 9,
    "1krl": 10, "2krl": 11, "1krn": 12, "2krn": 13, ezd: 14, ne: 15, est: 16, hi: 17, ps: 18,
    prz: 19, koh: 20, kaz: 20, pnp: 21, iz: 22, jr: 23, lm: 24, ez: 25, dn: 26, oz: 27,
    jl: 28, am: 29, ab: 30, jon: 31, mi: 32, na: 33, ha: 34, so: 35, ag: 36, za: 37, ml: 38,
    mt: 39, mk: 40, lk: 41, j: 42, dz: 43, rz: 44, "1kor": 45, "2kor": 46, ga: 47, ef: 48,
    flp: 49, kol: 50, "1tes": 51, "2tes": 52, "1tm": 53, "2tm": 54, tt: 55, flm: 56, hbr: 57,
    jk: 58, "1p": 59, "2p": 60, "1j": 61, "2j": 62, "3j": 63, jud: 64, ap: 65, obj: 65,
  };
  const normBook = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[\s.]+/g, "");
  const parseVerseReference = (raw) => {
    const m = raw.trim().match(/^([1-3]?\s*[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ.]+(?:\s+[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ.]+)*)\s+(\d+)(?:[:.,\s]+(\d+))?$/);
    if (!m) return null;
    const key = normBook(m[1]);
    let bIdx = PL_ABBR[key];
    if (bIdx === undefined) {
      bIdx = state.graph.books.findIndex((b) => {
        const plN = normBook(b.pl), enN = normBook(b.en), osN = normBook(b.osis);
        return plN === key || enN === key || osN === key || (key.length >= 3 && (plN.startsWith(key) || enN.startsWith(key)));
      });
    }
    if (bIdx === undefined || bIdx < 0) return null;
    const ch = parseInt(m[2], 10);
    const v = m[3] ? parseInt(m[3], 10) : 1;
    if (ch < 1 || ch > state.graph.books[bIdx].chapters) return null;
    return { b: bIdx, c: ch, v: Math.max(1, v) };
  };

  const runSearch = async () => {
    const q = $("bibleSearchInput").value.trim();
    if (q.length < 2) return;

    const ref = parseVerseReference(q);
    if (ref) {
      $("searchResultsBox").classList.add("hidden");
      await jumpToReader(ref.b, ref.c, ref.v, true);
      showToast(`${bookName(ref.b)} ${ref.c}:${ref.v}`);
      return;
    }

    const qLow = q.toLowerCase();
    const scope = $("searchScopeSelect").value;
    const startB = scope === "nt" ? 39 : 0;
    const endB = scope === "ot" ? 39 : 66;
    const bible = await loadBibleEdition(state.langPrimary);
    const hits = [];
    for (let b = startB; b < endB && hits.length < 80; b++) {
      const chaps = bible[b];
      for (let c = 0; c < chaps.length && hits.length < 80; c++) {
        const verses = chaps[c];
        for (let v = 0; v < verses.length && hits.length < 80; v++) {
          if (verses[v].toLowerCase().includes(qLow)) hits.push({ b, c: c + 1, v: v + 1, text: verses[v] });
        }
      }
    }
    const rx = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    $("searchResultsBox").classList.remove("hidden");
    $("searchResultsTitle").textContent = `${state.uiLang === "pl" ? "Wyniki dla" : "Results for"} „${q}” (${hits.length}${hits.length === 80 ? "+" : ""})`;
    $("searchResultsList").innerHTML = hits.length === 0
      ? `<p class="muted">${state.uiLang === "pl" ? "Brak wyników w wybranym zakresie i przekładzie." : "No matches found in selected scope and translation."}</p>`
      : hits.map((h) => `
          <div class="search-hit" role="button" tabindex="0" onclick="jumpToReader(${h.b}, ${h.c}, ${h.v})">
            <strong style="color:var(--gold)">${escapeHtml(bookName(h.b))} ${h.c}:${h.v}</strong>
            <p style="font-size:0.83rem;margin-top:4px;color:var(--text-soft)">${escapeHtml(h.text).replace(rx, "<mark>$1</mark>")}</p>
          </div>`).join("");
  };
  $("bibleSearchBtn").addEventListener("click", runSearch);
  $("bibleSearchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runSearch(); });
  $("closeSearchBtn").addEventListener("click", () => $("searchResultsBox").classList.add("hidden"));
}

function updateBookmarkBadge() {
  const keys = new Set([...Object.keys(state.bookmarks), ...Object.keys(state.notes)]);
  $("bmCountBadge").textContent = String(keys.size);
}

function renderBookmarksDrawer() {
  const keys = Array.from(new Set([...Object.keys(state.bookmarks), ...Object.keys(state.notes)]));
  if (keys.length === 0) {
    $("bookmarksList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? "Nie masz jeszcze zakładek ani notatek. Kliknij werset w czytniku, aby je dodać." : "No bookmarks or notes yet. Select any verse to save one."}</p>`;
    return;
  }
  $("bookmarksList").innerHTML = keys.map((k) => {
    const [b, c, v] = k.split(":").map(Number);
    const note = state.notes[k]?.text || "";
    const txt = getVerseText(state.langPrimary, b, c, v);
    return `
      <div class="search-hit" role="button" tabindex="0" onclick="jumpToReader(${b}, ${c}, ${v})">
        <strong style="color:var(--gold)">${state.bookmarks[k] ? "★ " : ""}${escapeHtml(bookName(b))} ${c}:${v}</strong>
        <p style="font-size:0.8rem;color:var(--text-body);margin-top:3px">${escapeHtml(txt.slice(0, 110))}${txt.length > 110 ? "…" : ""}</p>
        ${note ? `<p style="font-size:0.78rem;color:var(--blue);margin-top:5px">${escapeHtml(note)}</p>` : ""}
      </div>`;
  }).join("");
}

function exportNotesMarkdown() {
  const keys = Array.from(new Set([...Object.keys(state.bookmarks), ...Object.keys(state.notes)]));
  if (keys.length === 0) { showToast(state.uiLang === "pl" ? "Brak notatek do eksportu." : "No notes to export."); return; }
  const isPl = state.uiLang === "pl";
  const lines = [isPl ? "# Moje Notatki Biblijne\n" : "# My Bible Study Notes\n"];
  keys.forEach((k) => {
    const [b, c, v] = k.split(":").map(Number);
    lines.push(`## ${bookName(b)} ${c}:${v}`);
    lines.push(`> ${getVerseText(state.langPrimary, b, c, v)}\n`);
    if (state.notes[k]?.text) lines.push(`${state.notes[k].text}\n`);
  });
  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = isPl ? "biblia-notatki.md" : "bible-study-notes.md";
  a.click();
  URL.revokeObjectURL(a.href);
}

function highlightDiffWords(primaryText, secondaryText) {
  if (!state.diffMode || !secondaryText) return escapeHtml(primaryText);
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]/g, "");
  const secSet = new Set(secondaryText.split(/\s+/).map(norm).filter(Boolean));
  return primaryText.split(/(\s+)/).map((tok) => {
    if (/^\s+$/.test(tok)) return tok;
    const nw = norm(tok);
    return nw.length >= 2 && !secSet.has(nw) ? `<span class="diff-word">${escapeHtml(tok)}</span>` : escapeHtml(tok);
  }).join("");
}

async function renderReaderChapter() {
  const langs = [state.langPrimary, state.langSecondary, state.langTertiary].filter(Boolean);
  const needsFetch = langs.some((c) => !state.biblesCache[c]) || !state.xrefsCache[state.readerBook];
  if (needsFetch) {
    $("versesContainer").innerHTML = `<div class="reader-loading-inline"><div class="spinner"></div><span>${escapeHtml(t("loadingEdition"))}</span></div>`;
  }
  try {
    await Promise.all([...langs.map((c) => loadBibleEdition(c)), loadBookXrefs(state.readerBook)]);
  } catch (err) {
    $("versesContainer").innerHTML = `<p class="muted" style="color:#f87171">${escapeHtml(err.message)}</p>`;
    return;
  }
  const bInfo = state.graph.books[state.readerBook];
  const verses = state.biblesCache[state.langPrimary][state.readerBook]?.[state.readerChap - 1] || [];
  const xrefs = state.xrefsCache[state.readerBook] || {};
  const langMetaMap = Object.fromEntries(state.editions.map((e) => [e.code, e]));

  $("readerHeading").textContent = `${bookName(state.readerBook)} ${state.readerChap}`;
  $("readerMetaBadge").textContent = `${bookAuthor(state.readerBook)} · ${formatYear(bInfo.year)}`;

  $("versesContainer").innerHTML = verses.map((txt, idx) => {
    const vNum = idx + 1;
    const xCount = (xrefs[`${state.readerChap}:${vNum}`] || []).length;
    const isBm = !!state.bookmarks[verseKey(state.readerBook, state.readerChap, vNum)];
    const secTxt = state.langSecondary ? getVerseText(state.langSecondary, state.readerBook, state.readerChap, vNum) : "";
    const colsHtml = langs.map((code, ci) => {
      const ed = langMetaMap[code];
      const isRtl = ed?.rtl || (ed?.rtl_ot && state.readerBook < 39);
      const rawTxt = getVerseText(code, state.readerBook, state.readerChap, vNum);
      let rendered;
      if (!rawTxt) {
        rendered = `<span class="verse-missing" title="${escapeHtml(t("missingVerseNotice"))}">— (${escapeHtml(t("missingVerseNotice"))})</span>`;
      } else if (state.diffMode && !isRtl && state.langSecondary) {
        rendered = ci === 0 ? highlightDiffWords(rawTxt, secTxt) : (ci === 1 ? highlightDiffWords(rawTxt, txt) : escapeHtml(rawTxt));
      } else {
        rendered = escapeHtml(rawTxt);
      }
      return `<div class="verse-col ${isRtl ? "rtl" : ""}">${langs.length > 1 ? `<span class="verse-lang-tag">${escapeHtml(ed?.lang || code)}</span>` : ""}<span class="verse-num">${vNum}</span>${rendered}</div>`;
    }).join("");

    return `
      <div class="verse-row ${vNum === state.readerSelectedVerse ? "selected" : ""}" role="button" tabindex="0" data-verse="${vNum}" onclick="selectVerseInReader(${vNum})">
        ${xCount > 0 ? `<span class="verse-xref-pill">⇄ ${xCount}</span>` : ""}
        ${isBm ? `<span class="verse-bm-star">★</span>` : ""}
        <div class="verse-grid">${colsHtml}</div>
      </div>`;
  }).join("");
}

async function selectVerseInReader(vNum, updateHash = true) {
  state.readerSelectedVerse = vNum;
  if (updateHash && state.activeTab === "reader") {
    history.replaceState(null, "", `#reader/${state.readerBook}/${state.readerChap}/${vNum}`);
  }
  document.querySelectorAll(".verse-row").forEach((r) => r.classList.toggle("selected", parseInt(r.getAttribute("data-verse"), 10) === vNum));

  const k = verseKey(state.readerBook, state.readerChap, vNum);
  $("bookmarkVerseBtn").textContent = state.bookmarks[k] ? t("btnBookmarked") : t("btnBookmark");
  $("verseNoteInput").value = state.notes[k]?.text || "";

  // Render Breadcrumb Trail
  if (state.readerTrail.length > 0) {
    $("trailBar").classList.remove("hidden");
    $("trailBar").innerHTML = state.readerTrail.map(([tb, tc, tv]) =>
      `<span class="trail-chip" onclick="jumpToReader(${tb}, ${tc}, ${tv}, false)">${escapeHtml(bookName(tb))} ${tc}:${tv}</span> →`
    ).join(" ") + ` <strong style="color:var(--gold)">${escapeHtml(bookName(state.readerBook))} ${state.readerChap}:${vNum}</strong>`;
  } else {
    $("trailBar").classList.add("hidden");
  }

  const xrefs = await loadBookXrefs(state.readerBook);
  const allLinks = xrefs[`${state.readerChap}:${vNum}`] || [];
  const links = state.xrefFilter === "all"
    ? allLinks
    : allLinks.filter(([tb]) => state.graph.books[tb].testament === state.xrefFilter);
  const curBook = state.graph.books[state.readerBook];
  const curText = getVerseText(state.langPrimary, state.readerBook, state.readerChap, vNum);

  $("xrefTitle").textContent = `${bookName(state.readerBook)} ${state.readerChap}:${vNum}`;
  $("xrefCountBadge").textContent = state.xrefFilter === "all" ? String(allLinks.length) : `${links.length} / ${allLinks.length}`;
  $("xrefSelectedVerse").innerHTML = `<strong style="color:var(--gold)">${escapeHtml(bookName(state.readerBook))} ${state.readerChap}:${vNum}</strong><br/>${escapeHtml(curText)}`;

  if (links.length === 0) {
    if (allLinks.length > 0 && state.xrefFilter !== "all") {
      $("xrefList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? `Brak odsyłaczy w wybranym filtrze (${state.xrefFilter === "OT" ? "ST" : "NT"}), ale ten werset ma ${allLinks.length} w drugim Testamencie.` : `No cross-references in the selected filter (${state.xrefFilter}), but this verse has ${allLinks.length} in the other Testament.`} <button type="button" class="btn-ghost btn-sm" style="margin-top:8px" onclick="document.querySelector('#xrefFilterChips [data-xfilter=all]').click()">${t("xrefAll")}</button></p>`;
    } else {
      $("xrefList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? "Brak odsyłaczy dla tego wersetu." : "No recorded cross-references for this verse."}</p>`;
    }
    return;
  }
  $("xrefList").innerHTML = links.map(([tb, tc, tv, votes]) => {
    const targetBook = state.graph.books[tb];
    const isOT = targetBook.testament === "OT";
    return `
      <div class="xref-item" role="button" tabindex="0" onclick="jumpToReader(${tb}, ${tc}, ${tv}, true)">
        <div class="xref-item-top">
          <strong>${escapeHtml(bookName(tb))} ${tc}:${tv}</strong>
          <span><span class="${isOT ? "tag-ot" : "tag-nt"}">${isOT ? t("ot") : t("nt")}</span> · <span class="muted">~${Math.abs(curBook.year - targetBook.year)} ${t("yearsApart")} · ★ ${votes}</span></span>
        </div>
        <div class="xref-item-text">${escapeHtml(getVerseText(state.langPrimary, tb, tc, tv))}</div>
      </div>`;
  }).join("");
}

// ==================== TAB 5: LITERATURE COMPARISON ====================
function renderComparison() {
  const works = state.comparison.works;
  const bible = works[0], ctrl = works[works.length - 1];
  const ratio = (bible.long_dist_motifs_per_100k / ctrl.long_dist_motifs_per_100k).toFixed(1);
  const isPl = state.uiLang === "pl";

  $("compHighlight").innerHTML = isPl
    ? `
      <div class="takeaway-card">
        <div class="takeaway-metric">${bible.long_dist_motifs_per_100k}</div>
        <div class="takeaway-label">Biblia (~40 autorów, ~1 500 lat)</div>
        <div class="takeaway-sub">powracających rzadkich motywów na 100 tys. słów (≥25% dystansu)</div>
      </div>
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">${ratio}× mniej</div>
        <div class="takeaway-label">Antologia 4 autorów (${ctrl.long_dist_motifs_per_100k})</div>
        <div class="takeaway-sub">Platon, Marek Aureliusz, Austen, Darwin — ten sam algorytm</div>
      </div>
      <div class="takeaway-card is-info">
        <div class="takeaway-metric">${works[1].long_dist_motifs_per_100k} / ${works[2].long_dist_motifs_per_100k}</div>
        <div class="takeaway-label">Szekspir / Wojna i pokój</div>
        <div class="takeaway-sub">dzieła pojedynczych autorów (bez powiązań między stuleciami)</div>
      </div>`
    : `
      <div class="takeaway-card">
        <div class="takeaway-metric">${bible.long_dist_motifs_per_100k}</div>
        <div class="takeaway-label">Bible (~40 authors, ~1,500 yrs)</div>
        <div class="takeaway-sub">recurring rare motifs per 100k words (≥25% apart)</div>
      </div>
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">${ratio}× lower</div>
        <div class="takeaway-label">4-author control (${ctrl.long_dist_motifs_per_100k})</div>
        <div class="takeaway-sub">Plato, Marcus Aurelius, Austen, Darwin — same algorithm</div>
      </div>
      <div class="takeaway-card is-info">
        <div class="takeaway-metric">${works[1].long_dist_motifs_per_100k} / ${works[2].long_dist_motifs_per_100k}</div>
        <div class="takeaway-label">Shakespeare / War & Peace</div>
        <div class="takeaway-sub">single-author classics without multi-century spans</div>
      </div>`;

  $("compTable").querySelector("tbody").innerHTML = works.map((w, idx) => `
    <tr class="${idx === 0 ? "bible-row" : (idx === works.length - 1 ? "ctrl-row" : "")}">
      <td>${escapeHtml(isPl ? w.name_pl : w.name_en)}</td>
      <td><span class="muted">${escapeHtml(isPl ? (w.authors_pl || w.authors) : (w.authors_en || w.authors))}</span><br/><small class="muted">${escapeHtml(isPl ? (w.era_pl || w.era) : (w.era_en || w.era))}</small></td>
      <td>${fmt(w.total_words)}</td>
      <td><strong style="color:${idx === 0 ? "var(--gold)" : "var(--text)"}">${w.long_dist_motifs_per_100k}</strong></td>
      <td>${(w.mean_lr_sim * 100).toFixed(2)}%</td>
      <td>${(w.mean_cross_half_sim * 100).toFixed(2)}%</td>
      <td>${(w.lr_graph_density * 100).toFixed(1)}%</td>
    </tr>`).join("");

  const maxMotif = Math.max(...works.map((w) => w.long_dist_motifs_per_100k));
  $("motifsBarChart").innerHTML = works.map((w, idx) => `
    <div class="bar-row">
      <div class="bar-meta"><span>${isPl ? w.name_pl : w.name_en}</span><strong>${w.long_dist_motifs_per_100k}</strong></div>
      <div class="bar-track"><div class="bar-fill ${idx === 0 ? "is-bible" : (idx === works.length - 1 ? "is-ctrl" : "")}" style="width:${(w.long_dist_motifs_per_100k / maxMotif) * 100}%"></div></div>
    </div>`).join("");

  $("methodList").innerHTML = isPl
    ? `<li><strong>Zero faworyzowania:</strong> Nie używamy tu ręcznej bazy 341 tys. odsyłaczy biblijnych — wszystkie 7 dzieł przechodzi przez identyczny, nienadzorowany skrypt TF-IDF.</li>
       <li><strong>Powieść 1 autora:</strong> W <em>Wojnie i pokoju</em> jeden autor przez 6 lat powtarza te same imiona bohaterów, co naturalnie podnosi surowe podobieństwo leksykalne (9,15%).</li>
       <li><strong>Fenomen wieloautorski Biblii:</strong> Antologia 4 autorów z różnych epok spada do <strong>41,6</strong>. Biblia (~40 autorów, ~1500 lat) utrzymuje <strong>360,0</strong>, co dowodzi niezwykłej spójności tematycznej i świadomego nawiązywania autorów do wcześniejszych ksiąg.</li>
       <li><strong>Homer i Koran:</strong> Epika ustna Homera obfituje w stałe epitety, a Koran powstał w jednym źródle (23 lata) z regularnymi refrenami. Biblia łączy gęstość motywów z niespotykaną rozpiętością 15 stuleci.</li>`
    : `<li><strong>Zero bias:</strong> Deliberately excludes hand-curated Bible cross-references — all 7 works run through the exact same unsupervised TF-IDF pipeline.</li>
       <li><strong>Single-author novels:</strong> In <em>War and Peace</em>, one author over 6 years repeats character names, raising raw cosine overlap (9.15%).</li>
       <li><strong>Multi-author phenomenon:</strong> Combining 4 authors across eras drops motif reuse to <strong>41.6</strong>. The Bible (~40 authors, ~1,500 years) sustains <strong>360.0</strong>, showing remarkable intertextual unity across centuries.</li>
       <li><strong>Homer & Quran:</strong> Oral epic uses formulaic epithets; the Quran spans 23 years from one source with refrains. The Bible uniquely pairs dense motifs with 15 centuries of multi-author composition.</li>`;

  $("heatmapsGrid").innerHTML = works.map((w, idx) => `
    <div class="heatmap-card ${idx === 0 ? "is-bible" : ""}">
      <div><strong style="font-size:0.84rem;color:${idx === 0 ? "var(--gold)" : "var(--text)"}">${escapeHtml(isPl ? w.name_pl : w.name_en)}</strong><div class="muted" style="font-size:0.72rem">${escapeHtml(isPl ? (w.authors_pl || w.authors) : (w.authors_en || w.authors))}</div></div>
      <canvas id="heat-${idx}" class="heatmap-canvas" width="160" height="160"></canvas>
      <div class="muted" style="font-size:0.73rem">${isPl ? "Motywy:" : "Motifs:"} <strong>${w.long_dist_motifs_per_100k}</strong></div>
    </div>`).join("");

  const isLight = state.theme === "light";
  works.forEach((w, idx) => {
    const c = $(`heat-${idx}`), ctx = c.getContext("2d"), N = w.heatmap.length, cell = c.width / N;
    for (let r = 0; r < N; r++) {
      for (let col = 0; col < N; col++) {
        const norm = Math.min(w.heatmap[r][col] / 0.22, 1);
        if (isLight) {
          ctx.fillStyle = `rgb(${Math.floor(246 - norm * (idx === 0 ? 105 : 215))},${Math.floor(241 - norm * (idx === 0 ? 160 : 165))},${Math.floor(231 - norm * (idx === 0 ? 220 : 50))})`;
        } else {
          ctx.fillStyle = `rgb(${Math.floor(12 + norm * (idx === 0 ? 235 : 90))},${Math.floor(18 + norm * (idx === 0 ? 175 : 165))},${Math.floor(35 + norm * (idx === 0 ? 75 : 220))})`;
        }
        ctx.fillRect(col * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  });
}

// ==================== TAB 6: CANON TEST (85 BOOKS) ====================
let canonPoints = [];

function setupCanonControls() {
  document.querySelectorAll("#canonGroupChips input[type=checkbox]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const val = cb.value;
      if (cb.checked) {
        state.canonVisibleGroups.add(val);
        if (val === "deutero") state.canonVisibleGroups.add("ot_apocrypha");
      } else {
        state.canonVisibleGroups.delete(val);
        if (val === "deutero") state.canonVisibleGroups.delete("ot_apocrypha");
      }
      drawCanonMap();
    });
  });

  const canvas = $("canonMapCanvas"), tooltip = $("canonTooltip");
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bestD = 160;
    for (const p of canonPoints) {
      const d = (mx - p.px) ** 2 + (my - p.py) ** 2;
      if (d < bestD) { bestD = d; best = p; }
    }
    if (best) {
      const b = best.b, isPl = state.uiLang === "pl";
      const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 260)) + "px";
      tooltip.style.top = Math.max(8, my - 80) + "px";
      tooltip.innerHTML = `
        <strong style="color:#e8b86d">${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong><br/>
        <span style="color:#94a3b8">${escapeHtml(isPl ? b.group_label_pl : b.group_label_en)} · ${escapeHtml(isPl ? (b.era_pl || b.era) : (b.era_en || b.era))}</span><br/>
        <span>KJV: <strong>${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</strong> · WEB: <strong>${b.z_score_web >= 0 ? "+" : ""}${b.z_score_web}σ</strong></span><br/>
        <small style="color:#94a3b8">${isPl ? "Najbliżej:" : "Nearest:"} ${escapeHtml(nbs)}</small>
      `;
    } else tooltip.classList.add("hidden");
  });
  canvas.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
}

function renderCanonTest() {
  if (!state.canonTest) return;
  const isPl = state.uiLang === "pl";
  const scs = state.canonTest.scenarios;
  const scGnostic = scs[4];
  const scFathers = scs[3];

  $("canonHighlight").innerHTML = isPl
    ? `
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">−1,13σ (${scGnostic.delta_dens_pct}%)</div>
        <div class="takeaway-label">7 ewangelii gnostyckich / NT</div>
        <div class="takeaway-sub">Wszystkie 7 ma ujemny wynik także po kontroli długości (340 tok.)</div>
      </div>
      <div class="takeaway-card is-pos">
        <div class="takeaway-metric">−0,15σ (+${scFathers.delta_ot_nt_pct}%)</div>
        <div class="takeaway-label">Ojcowie Apostolscy (kontrola)</div>
        <div class="takeaway-sub">Blisko kanonu; 1 Klemens i Barnaba wzmacniają most ST ↔ NT</div>
      </div>
      <div class="takeaway-card is-info">
        <div class="takeaway-metric">+1,04σ → −1,51σ</div>
        <div class="takeaway-label">Poprawka długości: 1 Henoch</div>
        <div class="takeaway-sub">Ignacy (688 tok.) wraca z −1,00σ do +0,01σ — szczegóły w Metodologii</div>
      </div>`
    : `
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">−1.13σ (${scGnostic.delta_dens_pct}%)</div>
        <div class="takeaway-label">7 Gnostic / NT apocrypha</div>
        <div class="takeaway-sub">All 7 remain negative even under 340-token length control</div>
      </div>
      <div class="takeaway-card is-pos">
        <div class="takeaway-metric">−0.15σ (+${scFathers.delta_ot_nt_pct}%)</div>
        <div class="takeaway-label">Apostolic Fathers (control)</div>
        <div class="takeaway-sub">Inside canonical range; 1 Clement & Barnabas lift OT ↔ NT</div>
      </div>
      <div class="takeaway-card is-info">
        <div class="takeaway-metric">+1.04σ → −1.51σ</div>
        <div class="takeaway-label">Length fix: 1 Enoch</div>
        <div class="takeaway-sub">Short Ignatius (688 tok.) recovers from −1.00σ to +0.01σ</div>
      </div>`;

  const fmtD = (val) => `<span class="${val > 0 ? "delta-pos" : (val < 0 ? "delta-neg" : "delta-neu")}">${val > 0 ? "+" : ""}${val}%</span>`;
  $("canonScenarioTable").querySelector("tbody").innerHTML = scs.map((sc, i) => `
    <tr class="${i === 0 ? "bible-row" : (i === 3 ? "fathers-row" : (i === 4 ? "ctrl-row" : ""))}">
      <td>${isPl ? sc.name_pl : sc.name_en}</td>
      <td>${sc.book_count}</td>
      <td>${(sc.mean_sim * 100).toFixed(2)}% ${i > 0 ? `(${fmtD(sc.delta_sim_pct)})` : ""}</td>
      <td>${(sc.graph_density * 100).toFixed(1)}% ${i > 0 ? `(${fmtD(sc.delta_dens_pct)})` : ""}</td>
      <td>${(sc.ot_nt_bridge * 100).toFixed(2)}% ${i > 0 ? `(${fmtD(sc.delta_ot_nt_pct)})` : ""}</td>
    </tr>`).join("");

  const gospels = state.canonTest.gospel_compare;
  const maxG = Math.max(...gospels.map((g) => g.sim_canon));
  $("gospelShowdownChart").innerHTML = gospels.map((g) => {
    const isCanon = g.group === "canon_nt";
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${isCanon ? "✦ " : ""}${isPl ? g.name_pl : g.name_en}</span>
          <span><strong style="color:${isCanon ? "var(--gold)" : "var(--neg)"}">${(g.sim_canon * 100).toFixed(2)}%</strong>
          <small class="muted"> (${g.z_score >= 0 ? "+" : ""}${g.z_score}σ / WEB ${g.z_score_web >= 0 ? "+" : ""}${g.z_score_web}σ)</small></span>
        </div>
        <div class="bar-track"><div class="bar-fill ${isCanon ? "is-bible" : "is-ctrl"}" style="width:${(g.sim_canon / maxG) * 100}%"></div></div>
      </div>`;
  }).join("");

  $("apoDetailTable").querySelector("tbody").innerHTML = state.canonTest.books.slice(66).map((b) => {
    const cls = b.group === "nt_apocrypha" ? "ctrl-row" : (b.group === "fathers" ? "fathers-row" : "");
    const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
    return `
      <tr class="${cls}">
        <td><strong>${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong></td>
        <td><span class="muted">${escapeHtml(isPl ? b.group_label_pl : b.group_label_en)}</span></td>
        <td><span class="muted">${escapeHtml(isPl ? (b.era_pl || b.era) : (b.era_en || b.era))}</span></td>
        <td>${fmt(b.words)}</td>
        <td>${(b.sim_canon * 100).toFixed(2)}%</td>
        <td><span class="${b.z_score < 0 ? "delta-neg" : "delta-pos"}">${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</span> / <span class="${b.z_score_web < 0 ? "delta-neg" : "delta-pos"}">${b.z_score_web >= 0 ? "+" : ""}${b.z_score_web}σ</span></td>
        <td>${(b.sim_ot * 100).toFixed(2)}%</td>
        <td><small class="muted">${escapeHtml(nbs)}</small></td>
      </tr>`;
  }).join("");

  drawCanonMap();
}

function drawCanonMap() {
  const canvas = $("canonMapCanvas");
  if (!canvas || !state.canonTest) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  if (W === 0 || H === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pal = getCanvasPalette();
  const pad = 42, isPl = state.uiLang === "pl";
  ctx.strokeStyle = pal.grid;
  ctx.beginPath(); ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2); ctx.moveTo(W / 2, pad); ctx.lineTo(W / 2, H - pad); ctx.stroke();

  const colors = { canon_ot: "#d97706", canon_nt: "#0284c7", deutero: "#059669", ot_apocrypha: "#059669", fathers: "#9333ea", nt_apocrypha: "#dc2626" };
  canonPoints = state.canonTest.books
    .filter((b) => state.canonVisibleGroups.has(b.group))
    .map((b) => ({ b, px: pad + ((b.x + 1) / 2) * (W - pad * 2), py: pad + ((1 - b.y) / 2) * (H - pad * 2) }));

  // Draw shapes
  canonPoints.forEach(({ b, px, py }) => {
    ctx.fillStyle = colors[b.group] || "#fff";
    ctx.beginPath();
    if (b.group === "nt_apocrypha") {
      ctx.moveTo(px, py - 6.5); ctx.lineTo(px + 6, py + 5); ctx.lineTo(px - 6, py + 5); ctx.closePath(); ctx.fill();
    } else if (b.group === "deutero" || b.group === "ot_apocrypha") {
      ctx.moveTo(px, py - 5.5); ctx.lineTo(px + 5.5, py); ctx.lineTo(px, py + 5.5); ctx.lineTo(px - 5.5, py); ctx.closePath(); ctx.fill();
    } else if (b.group === "fathers") {
      ctx.fillRect(px - 4.5, py - 4.5, 9, 9);
    } else {
      ctx.arc(px, py, 4.3, 0, Math.PI * 2); ctx.fill();
    }
  });

  // Collision-free label placement for notable books
  const placedBoxes = [];
  const labelCandidates = canonPoints.filter(({ b }) =>
    b.group === "nt_apocrypha" || b.group === "fathers" || b.idx === 0 || b.idx === 18 || b.idx === 39 || b.idx === 42 || b.idx === 65
  );
  const shortLabel = (b) => {
    const map = {
      gospel_of_thomas: isPl ? "Tomasz" : "Thomas",
      gospel_of_philip: isPl ? "Filip" : "Philip",
      gospel_of_truth: isPl ? "Prawda" : "Truth",
      gospel_of_mary: isPl ? "Maria M." : "Mary M.",
      apocryphon_of_john: isPl ? "Ap. Jana" : "Ap. John",
      infancy_thomas: isPl ? "Dziec. Tom." : "Inf. Thos.",
      gospel_of_peter: isPl ? "Piotr" : "Peter",
      didache: "Didache",
      first_clement: isPl ? "1 Klem." : "1 Clem.",
      epistle_barnabas: isPl ? "Barnaba" : "Barnabas",
      ignatius_romans: isPl ? "Ignacy" : "Ignatius",
    };
    return map[b.id] || (isPl ? b.name_pl : b.name_en);
  };
  ctx.font = "bold 9px Inter, sans-serif";
  labelCandidates.forEach(({ b, px, py }) => {
    const lbl = shortLabel(b);
    const w = ctx.measureText(lbl).width + 8, h = 14;
    const offsets = [[7, 3], [-w - 5, 3], [7, -9], [-w - 5, -9], [7, 14], [-w - 5, 14], [-w / 2, -11], [-w / 2, 16]];
    for (const [dx, dy] of offsets) {
      const bx = px + dx, by = py + dy - h + 2;
      if (bx < 4 || bx + w > W - 4 || by < 4 || by + h > H - 4) continue;
      const hit = placedBoxes.some((r) => !(bx + w < r.x || bx > r.x + r.w || by + h < r.y || by > r.y + r.h));
      if (!hit) {
        placedBoxes.push({ x: bx, y: by, w, h });
        ctx.fillStyle = b.group === "nt_apocrypha" ? pal.gnosticLbl : (b.group === "fathers" ? pal.fathersLbl : pal.canonLbl);
        ctx.textAlign = "left";
        ctx.fillText(lbl, bx + 2, py + dy);
        break;
      }
    }
  });
}

// ==================== TAB 7: TRANSLATION AUDIT (18 CASES) ====================
function setupAuditControls() {
  document.querySelectorAll("#auditFilterChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#auditFilterChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.auditGroup = btn.getAttribute("data-group");
      renderTranslationAudit();
    });
  });
  document.querySelectorAll("#auditVerdictChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#auditVerdictChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.auditVerdict = btn.getAttribute("data-verdict");
      renderTranslationAudit();
    });
  });
  $("auditSearchInput").addEventListener("input", (e) => {
    state.auditQuery = e.target.value.trim().toLowerCase();
    renderTranslationAudit();
  });
}

function renderTranslationAudit() {
  if (!state.translationAudit) return;
  const isPl = state.uiLang === "pl";
  const cases = state.translationAudit.cases.filter((c) => {
    if (state.auditGroup !== "all" && c.group !== state.auditGroup) return false;
    if (state.auditVerdict !== "all" && c.verdict !== state.auditVerdict) return false;
    if (state.auditQuery) {
      const blob = `${c.ref_pl} ${c.ref_en} ${c.category_pl} ${c.analysis_pl} ${c.analysis_en} ${c.shared_pl || ""} ${c.ubg_text}`.toLowerCase();
      if (!blob.includes(state.auditQuery)) return false;
    }
    return true;
  });

  if (cases.length === 0) {
    $("auditCardsGrid").innerHTML = `<p class="muted">${isPl ? "Brak wyników dla wybranego filtra." : "No cases match your filter."}</p>`;
    return;
  }

  $("auditCardsGrid").innerHTML = cases.map((c) => {
    const isRtlOrig = c.b < 39;
    const verdict = c.verdict || (c.kind === "context" ? "agrees" : "distinctive");
    const verdictLabel = isPl
      ? { distinctive: "Unikalne dla NWT", debated: "Spór naukowy", agrees: "Zgodne z oryginałem" }[verdict]
      : { distinctive: "NWT-distinctive", debated: "Scholarly debate", agrees: "Agrees w/ original" }[verdict];
    const badgeStyle = verdict === "agrees"
      ? "border-color:var(--info);color:var(--info);background:rgba(56,189,248,0.12)"
      : verdict === "debated"
        ? "border-color:var(--warn);color:var(--warn);background:rgba(245,158,11,0.12)"
        : "border-color:var(--neg);color:var(--neg);background:var(--row-ctrl)";
    const nwtBoxCls = verdict === "agrees" ? "is-context" : (verdict === "debated" ? "is-debated" : "is-nwt");
    return `
      <div class="audit-card">
        <div class="audit-card-head">
          <div>
            <strong style="font-size:1.05rem;color:var(--gold)">${escapeHtml(isPl ? c.ref_pl : c.ref_en)}</strong>
            <span class="badge" style="margin-left:8px">${escapeHtml(isPl ? c.category_pl : c.category_en)}</span>
            <span class="badge" style="margin-left:6px;${badgeStyle}">${verdictLabel}</span>
            <span class="muted" style="margin-left:8px;font-size:0.78rem">${escapeHtml(isPl ? c.change_type_pl : c.change_type_en)}</span>
          </div>
          <button type="button" class="btn-primary btn-sm" onclick="jumpToReader(${c.b}, ${c.c}, ${c.v})">${isPl ? "Otwórz w czytniku" : "Open in Reader"}</button>
        </div>
        <div class="audit-compare-cols">
          <div class="audit-box is-orig">
            <span class="audit-box-label">${isPl ? "Oryginał (Hebrajski WLC / Grecki TR)" : "Original (Hebrew WLC / Greek TR)"}</span>
            <div style="${isRtlOrig ? "direction:rtl;text-align:right;font-size:1.05rem;" : ""}">${escapeHtml(c.orig_text)}</div>
            <span class="audit-orig-focus">${escapeHtml(c.orig_focus)}</span>
          </div>
          <div class="audit-box">
            <span class="audit-box-label">${isPl ? "Klasyczne przekłady (UBG · Dosłowny YLT · KJV)" : "Classic Translations (YLT · KJV · UBG)"}</span>
            <div><strong>UBG:</strong> ${escapeHtml(c.ubg_text)}</div>
            <div style="margin-top:5px;color:var(--text-body)"><strong>YLT:</strong> ${escapeHtml(c.ylt_text)}</div>
            <div style="margin-top:4px;color:var(--text-muted);font-size:0.8rem"><strong>KJV:</strong> ${escapeHtml(c.kjv_text)}</div>
          </div>
          <div class="audit-box ${nwtBoxCls}">
            <span class="audit-box-label">${isPl ? "Przekład Nowego Świata (NWT — Świadkowie Jehowy)" : "New World Translation (NWT — Jehovah's Witnesses)"}</span>
            <div>${escapeHtml(isPl ? c.nwt_pl : c.nwt_en)}</div>
          </div>
        </div>
        <div class="audit-analysis"><strong>${isPl ? "Analiza rękopiśmienna i gramatyczna:" : "Manuscript & Grammatical Analysis:"}</strong> ${escapeHtml(isPl ? c.analysis_pl : c.analysis_en)}</div>
        ${(c.shared_pl || c.shared_en) ? `<div class="audit-shared-note"><strong>${isPl ? "Kontekst porównawczy przekładów:" : "Cross-translation context:"}</strong> ${escapeHtml(isPl ? c.shared_pl : c.shared_en)}</div>` : ""}
      </div>`;
  }).join("");
}

// ==================== TAB 8: STUDY PATHS, PROPHECIES & HUBS ====================
function toggleStudyStep(stepId, checked) {
  if (checked) state.studyDone[stepId] = true;
  else delete state.studyDone[stepId];
  writeStorage(STORAGE_KEYS.study, state.studyDone);
  renderStudyPaths();
}

function renderStudyPaths() {
  if (!state.extra) return;
  const isPl = state.uiLang === "pl";
  let totalSteps = 0, doneSteps = 0;

  $("studyPathsGrid").innerHTML = state.extra.study_paths.map((sp) => {
    const stepsHtml = sp.steps.map((st, idx) => {
      const sid = `${sp.id}_${idx}`;
      const isDone = !!state.studyDone[sid];
      totalSteps++;
      if (isDone) doneSteps++;
      return `
        <div class="study-step ${isDone ? "done" : ""}">
          <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleStudyStep('${sid}', this.checked)" aria-label="${isPl ? "Zakończ krok" : "Complete step"}" />
          <div class="study-step-body" role="button" tabindex="0" onclick="jumpToReader(${st.b}, ${st.c}, ${st.v})">
            <strong>${escapeHtml(bookName(st.b))} ${st.c}:${st.v}</strong> — ${escapeHtml(isPl ? st.note_pl : st.note_en)}
          </div>
        </div>`;
    }).join("");
    return `
      <div class="study-path-card">
        <div>
          <h3 style="margin-bottom:3px">${isPl ? sp.title_pl : sp.title_en}</h3>
          <p class="muted" style="font-size:0.8rem">${isPl ? sp.desc_pl : sp.desc_en}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">${stepsHtml}</div>
      </div>`;
  }).join("");
  $("studyProgressBadge").textContent = `${doneSteps} / ${totalSteps}`;
}

function renderHubsAndProphecies() {
  const lang = state.biblesCache[state.langPrimary] ? state.langPrimary : (state.uiLang === "en" ? "en_kjv" : "pl_ubg");
  $("crossTestamentList").innerHTML = state.graph.top_cross_testament.map((item) => {
    const [ob, oc, ov] = item.ot, [nb, nc, nv] = item.nt;
    const otTxt = getVerseText(lang, ob, oc, ov), ntTxt = getVerseText(lang, nb, nc, nv);
    return `
      <div class="hub-card" role="button" tabindex="0" onclick="jumpToReader(${ob}, ${oc}, ${ov})">
        <div class="hub-top">
          <span class="hub-ref">${escapeHtml(bookName(ob))} ${oc}:${ov} ⟶ ${escapeHtml(bookName(nb))} ${nc}:${nv}</span>
          <span class="badge">~${item.years_apart} ${t("yearsApart")} · ★ ${item.votes}</span>
        </div>
        <div class="hub-verse-preview"><span class="tag-ot">${t("ot")}:</span> ${escapeHtml(otTxt.slice(0, 130))}${otTxt.length > 130 ? "…" : ""}<br/><span class="tag-nt">${t("nt")}:</span> ${escapeHtml(ntTxt.slice(0, 130))}${ntTxt.length > 130 ? "…" : ""}</div>
      </div>`;
  }).join("");

  $("topHubsList").innerHTML = state.graph.top_hubs.map((h, i) => `
    <div class="hub-card" role="button" tabindex="0" onclick="jumpToReader(${h.b}, ${h.c}, ${h.v})">
      <div class="hub-top">
        <span class="hub-ref">#${i + 1} · ${escapeHtml(bookName(h.b))} ${h.c}:${h.v}</span>
        <span class="badge">${fmt(h.deg)} ${t("linksCount")} · ${state.graph.books[h.b].testament === "OT" ? t("ot") : t("nt")}</span>
      </div>
      <div class="hub-verse-preview">${escapeHtml(getVerseText(lang, h.b, h.c, h.v))}</div>
    </div>`).join("");
}

// ==================== TAB 9: METHODOLOGY & ROBUSTNESS ====================
function renderMethodology() {
  if (!state.robustness || !state.canonTest) return;
  const r = state.robustness;
  const isPl = state.uiLang === "pl";
  const t10 = r.graph.thresholds[2];
  const noPar = r.literature.find((x) => x.key === "bible_no_parallels");
  const ctrl = r.literature.find((x) => x.key === "control");
  const lc = r.canon_length_control;

  $("methodSummaryBox").innerHTML = isPl
    ? `
      <div class="takeaway-card is-pos">
        <div class="takeaway-metric">σ = ${t10.sigma_er} / ${t10.sigma_config}</div>
        <div class="takeaway-label">Silne powiązania (próg ≥10)</div>
        <div class="takeaway-sub">Louvain odtwarza gatunki (NMI ${r.graph.communities.nmi_genre}) i łączy Apokalipsę z Danielem</div>
      </div>
      <div class="takeaway-card">
        <div class="takeaway-metric">${noPar.lr_motifs_per_100k} (${(noPar.lr_motifs_per_100k / ctrl.lr_motifs_per_100k).toFixed(1)}×)</div>
        <div class="takeaway-label">Biblia bez paraleli</div>
        <div class="takeaway-sub">Bez 1–2 Kronik, Marka, Łukasza i Judy nadal daleko przed antologią (${ctrl.lr_motifs_per_100k})</div>
      </div>
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">${lc.group_mean_z.nt_apocrypha}σ</div>
        <div class="takeaway-label">Apokryfy NT (340 tok.)</div>
        <div class="takeaway-sub">Kontrola długości: Ojcowie Ap. ${lc.group_mean_z.fathers}σ, Deuterok. +${lc.group_mean_z.deutero}σ</div>
      </div>`
    : `
      <div class="takeaway-card is-pos">
        <div class="takeaway-metric">σ = ${t10.sigma_er} / ${t10.sigma_config}</div>
        <div class="takeaway-label">Strong links (threshold ≥10)</div>
        <div class="takeaway-sub">Louvain recovers genres (NMI ${r.graph.communities.nmi_genre}) and joins Rev + Dan</div>
      </div>
      <div class="takeaway-card">
        <div class="takeaway-metric">${noPar.lr_motifs_per_100k} (${(noPar.lr_motifs_per_100k / ctrl.lr_motifs_per_100k).toFixed(1)}×)</div>
        <div class="takeaway-label">Bible minus parallels</div>
        <div class="takeaway-sub">Without Chr, Mark, Luke & Jude, still far above the 4-author control (${ctrl.lr_motifs_per_100k})</div>
      </div>
      <div class="takeaway-card is-neg">
        <div class="takeaway-metric">${lc.group_mean_z.nt_apocrypha}σ</div>
        <div class="takeaway-label">NT apocrypha (340 tok.)</div>
        <div class="takeaway-sub">Length control: Fathers ${lc.group_mean_z.fathers}σ, Deuteroc. +${lc.group_mean_z.deutero}σ</div>
      </div>`;

  $("nullModelsTable").querySelector("tbody").innerHTML = r.graph.thresholds.map((tRow) => `
    <tr>
      <td><strong>≥ ${tRow.threshold}</strong></td>
      <td>${fmt(tRow.edges)}</td>
      <td><strong>${tRow.C}</strong> / ${tRow.C_er} / ${tRow.C_config}</td>
      <td>${tRow.L} / ${tRow.L_er} / ${tRow.L_config}</td>
      <td><strong class="delta-pos">${tRow.sigma_er}</strong> / <strong style="color:var(--info)">${tRow.sigma_config}</strong></td>
    </tr>`).join("");

  const ct = r.graph.cross_testament;
  $("crossExpNote").innerHTML = isPl
    ? `<strong>Udział mostów ST ↔ NT:</strong> obserwowany <strong>${(ct.observed * 100).toFixed(1)}%</strong> wobec losowego (zachowującego stopnie) <strong>${(ct.expected * 100).toFixed(1)}%</strong>. Księgi wciąż chętniej łączą się w obrębie swojego Testamentu — ale ponad jedna piąta całej sieci (72 224 powiązania) przekracza granicę między Testamentami.`
    : `<strong>Cross-testament share (OT ↔ NT):</strong> observed <strong>${(ct.observed * 100).toFixed(1)}%</strong> vs. degree-preserving expectation <strong>${(ct.expected * 100).toFixed(1)}%</strong>. Books cluster preferentially within their own Testament, yet over one fifth of all links (72,224) cross between Testaments.`;

  const cm = r.graph.communities;
  $("louvainMetrics").innerHTML = isPl
    ? `<span data-tip="modularity">Modularność:</span> <strong>${cm.modularity}</strong> · <span data-tip="nmiTip">NMI</span> (gatunek): <strong>${cm.nmi_genre}</strong> · NMI (księga): <strong>${cm.nmi_book}</strong> · NMI (Testament): <strong>${cm.nmi_testament}</strong>`
    : `<span data-tip="modularity">Modularity:</span> <strong>${cm.modularity}</strong> · <span data-tip="nmiTip">NMI</span> (genre): <strong>${cm.nmi_genre}</strong> · NMI (book): <strong>${cm.nmi_book}</strong> · NMI (Testament): <strong>${cm.nmi_testament}</strong>`;

  const genrePl = {
    "Historical": "Historyczne",
    "Wisdom & Poetry": "Mądrościowe i poetyckie",
    "Gospels": "Ewangelie",
    "Major Prophets": "Prorocy Więksi",
    "Pentateuch": "Pięcioksiąg",
    "Apocalypse": "Apokalipsa",
  };
  $("louvainList").innerHTML = cm.top.map((c, idx) => {
    const booksStr = c.top_books.map((tb) => `${bookName(tb.b)} (${tb.chapters})`).join(", ");
    const isMix = c.ot_share > 0.1 && c.ot_share < 0.9;
    const gLabel = isPl ? (genrePl[c.top_genre_en] || c.top_genre_en) : c.top_genre_en;
    return `
      <div class="conn-item" style="${isMix ? "border-color:rgba(168,85,247,0.55);background:rgba(168,85,247,0.08)" : ""}">
        <div>
          <strong>#${idx + 1} · ${gLabel}</strong> <span class="muted">(${c.size} ${isPl ? "rozdz." : "ch."} · ${isPl ? "ST:" : "OT:"} ${Math.round(c.ot_share * 100)}%)</span>
          <div class="muted" style="font-size:0.75rem">${booksStr}</div>
        </div>
        ${isMix ? `<span class="badge" style="color:var(--purple);border-color:var(--purple);background:var(--row-fathers)">${isPl ? "ST+NT" : "OT+NT"}</span>` : ""}
      </div>`;
  }).join("");

  $("litRobTable").querySelector("tbody").innerHTML = r.literature.map((row) => {
    const cls = row.key === "bible_full" ? "bible-row" : (row.key === "control" ? "ctrl-row" : (row.is_bible ? "fathers-row" : ""));
    return `
      <tr class="${cls}">
        <td>${isPl ? row.name_pl : row.name_en}</td>
        <td>${fmt(row.total_words)}</td>
        <td><strong>${row.lr_motifs_per_100k}</strong></td>
        <td>${row.recurring_per_100k}</td>
        <td><strong>${row.lr_ratio_vs_shuffle.toFixed(3)}</strong></td>
      </tr>`;
  }).join("");

  // C. Length-controlled canon test table
  const rawById = Object.fromEntries(state.canonTest.books.map((b) => [b.id, b]));
  const grpLabels = isPl
    ? { canon_ot: "Kanon ST", canon_nt: "Kanon NT", deutero: "Deuterok.", ot_apocrypha: "Henoch (ST)", fathers: "Ojcowie Ap.", nt_apocrypha: "Apokryfy NT" }
    : { canon_ot: "Canon OT", canon_nt: "Canon NT", deutero: "Deuteroc.", ot_apocrypha: "1 Enoch (OT)", fathers: "Apostolic Fathers", nt_apocrypha: "NT Apocrypha" };
  const fmtZ = (z) => `${z >= 0 ? "+" : ""}${Number(z).toFixed(2)}σ`;
  $("lenGroupMeans").innerHTML = Object.entries(lc.group_mean_z)
    .map(([g, z]) => `<span class="badge">${grpLabels[g] || g}: ${fmtZ(z)}</span>`).join(" ");

  $("canonLenTable").querySelector("tbody").innerHTML = lc.books.slice(66).map((b) => {
    const raw = rawById[b.id];
    const rawZ = raw ? raw.z_score : 0;
    const diff = +(b.z_len_ctrl - rawZ).toFixed(2);
    const cls = b.group === "nt_apocrypha" ? "ctrl-row" : (b.group === "fathers" ? "fathers-row" : "");
    return `
      <tr class="${cls}">
        <td><strong>${isPl ? b.name_pl : b.name_en}</strong></td>
        <td><span class="muted">${grpLabels[b.group] || b.group}</span></td>
        <td>${fmt(b.tokens)}</td>
        <td><span class="${rawZ < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(rawZ)}</span></td>
        <td><strong class="${b.z_len_ctrl < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(b.z_len_ctrl)}</strong></td>
        <td><span class="${diff < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(diff)}</span></td>
      </tr>`;
  }).join("");
}

// ==================== TAB 0: HOME & HELP MODAL (?) ====================
let lastFocusedBeforeModal = null;
function openHelpModal() {
  lastFocusedBeforeModal = document.activeElement;
  $("helpModal").classList.remove("hidden");
  setTimeout(() => $("closeHelpBtn")?.focus(), 20);
}
function closeHelpModal() {
  $("helpModal").classList.add("hidden");
  lastFocusedBeforeModal?.focus?.();
  lastFocusedBeforeModal = null;
}

function renderHome() {
  const isPl = state.uiLang === "pl";
  const groups = [
    {
      titlePl: "1. Cały obraz", titleEn: "1. The Big Picture",
      subPl: "Zacznij tutaj — zobacz strukturę całej Biblii z lotu ptaka.", subEn: "Start here — see Scripture's whole network at a glance.",
      items: [
        { tab: "arc", badge: "1 189", tPl: "Tęcza i Oś czasu", tEn: "Arcs & Timeline", dPl: "Połączenia między rozdziałami oraz łuki proroctw w czasie.", dEn: "Chapter links and prophecies leaping across centuries." },
        { tab: "network", badge: "66×66", tPl: "Graf 66 Ksiąg", tEn: "66-Book Graph", dPl: "Kołowa sieć i macierz ciepła między każdą parą ksiąg.", dEn: "Circular network and heatmap matrix for every pair of books." },
        { tab: "entities", badge: "42", tPl: "Postacie i Motywy", tEn: "People & Motifs", dPl: "Dokładne zliczenia kluczowych pojęć (Bóg, Przymierze, Baranek, Łaska…).", dEn: "Exact counts for 42 key people, places, and themes." },
      ],
    },
    {
      titlePl: "2. Badania i dowody", titleEn: "2. Evidence & Tests",
      subPl: "Sprawdź porównanie z innymi książkami, test kanonu i modele losowe.", subEn: "Check literary benchmarks, canon testing, and null models.",
      items: [
        { tab: "compare", badge: "7", tPl: "Porównanie z książkami", tEn: "Book Comparison", dPl: "Biblia vs. Szekspir, Tołstoj, Homer, Koran, Dante i kontrola.", dEn: "Bible vs. Shakespeare, Tolstoy, Homer, Quran, Dante & control." },
        { tab: "canon", badge: "85", tPl: "Test Kanonu", tEn: "Canon Test", dPl: "Co się dzieje po dodaniu apokryfów gnostyckich i Ojców Apostolskich.", dEn: "What happens when Gnostic apocrypha & Apostolic Fathers are added." },
        { tab: "method", badge: "σ", tPl: "Metodologia", tEn: "Methodology", dPl: "Modele losowe, Louvain, test bez paraleli i kontrola długości.", dEn: "Null models, Louvain, parallel-free & length-controlled tests." },
      ],
    },
    {
      titlePl: "3. Tekst i studium", titleEn: "3. Text & Study",
      subPl: "Wejdź w sam tekst — czytaj w 15 wydaniach, porównuj i notuj.", subEn: "Dive into the text — read 15 editions, audit translations & take notes.",
      items: [
        { tab: "reader", badge: "15", tPl: "Czytnik Wielojęzyczny", tEn: "Multilingual Reader", dPl: "Do 3 przekładów naraz (w tym hebrajski i grecki), odsyłacze i notatki.", dEn: "Up to 3 editions side-by-side (incl. Hebrew & Greek) with cross-refs." },
        { tab: "audit", badge: "18", tPl: "Audyt Przekładów", tEn: "Translation Audit", dPl: "Oryginał vs. UBG/YLT/KJV vs. NWT — z uczciwymi ocenami sporów.", dEn: "Original vs. UBG/YLT/KJV vs. NWT with transparent verdicts." },
        { tab: "hubs", badge: "29", tPl: "Ścieżki i Węzły", tEn: "Paths & Hubs", dPl: "5 krótkich ścieżek nauki oraz najsilniejsze mosty ST ↔ NT.", dEn: "5 guided study paths plus strongest OT ↔ NT bridges." },
      ],
    },
  ];

  $("homeModulesGrid").className = "";
  $("homeModulesGrid").innerHTML = groups.map((g) => `
    <div class="mod-group-block">
      <div class="mod-group-header">
        <h4>${isPl ? g.titlePl : g.titleEn}</h4>
        <span>${isPl ? g.subPl : g.subEn}</span>
      </div>
      <div class="modules-grid" style="margin-bottom:0">
        ${g.items.map((m) => `
          <div class="module-card" role="button" tabindex="0" onclick="switchTab('${m.tab}')">
            <div class="module-card-top">
              <span class="module-card-title"><span class="mod-icon">${ICONS[m.tab] || ""}</span>${isPl ? m.tPl : m.tEn}</span>
              <span class="badge">${m.badge}</span>
            </div>
            <p>${isPl ? m.dPl : m.dEn}</p>
          </div>`).join("")}
      </div>
    </div>`).join("");

  const chain = [
    { b: 0, c: 1, v: 1, label: isPl ? "~1440 p.n.e." : "~1440 BC", hintPl: "Początek stworzenia nieba i ziemi", hintEn: "Beginning of heaven and earth" },
    { b: 18, c: 33, v: 6, label: isPl ? "~1000 p.n.e." : "~1000 BC", hintPl: "Stworzone przez Słowo Pana", hintEn: "Made by the Word of the LORD" },
    { b: 42, c: 1, v: 1, label: isPl ? "~88 n.e." : "~88 AD", hintPl: "Słowo było na początku i było Bogiem", hintEn: "The Word was in the beginning" },
    { b: 65, c: 21, v: 1, label: isPl ? "~95 n.e." : "~95 AD", hintPl: "Nowe niebo i nowa ziemia", hintEn: "A new heaven and a new earth" },
  ];
  $("featuredChain").innerHTML = chain.map((s, i) => `
    <div class="chain-step" role="button" tabindex="0" onclick="jumpToReader(${s.b}, ${s.c}, ${s.v})">
      <strong>${escapeHtml(bookName(s.b))} ${s.c}:${s.v} <small class="muted">(${s.label})</small></strong>
      <span>${isPl ? s.hintPl : s.hintEn}</span>
    </div>${i < chain.length - 1 ? `<span class="chain-arrow">→</span>` : ""}
  `).join("");
  renderDailyBridge();
}

async function renderDailyBridge() {
  const list = state.graph?.top_cross_testament;
  if (!list || list.length === 0) return;
  if (state.dailyBridgeIdx < 0) {
    const d = new Date();
    state.dailyBridgeIdx = (d.getFullYear() * 366 + d.getMonth() * 31 + d.getDate()) % list.length;
  }
  const item = list[state.dailyBridgeIdx % list.length];
  const [ob, oc, ov] = item.ot, [nb, nc, nv] = item.nt;
  const lang = state.uiLang === "pl" ? "pl_ubg" : "en_kjv";
  if (!state.biblesCache[lang]) await loadBibleEdition(lang).catch(() => {});
  const otTxt = getVerseText(lang, ob, oc, ov);
  const ntTxt = getVerseText(lang, nb, nc, nv);
  $("dailyBridgeBox").innerHTML = `
    <div class="daily-verse-card" role="button" tabindex="0" onclick="jumpToReader(${ob}, ${oc}, ${ov})">
      <div class="daily-verse-head"><strong>${escapeHtml(bookName(ob))} ${oc}:${ov}</strong><span class="tag-ot">${t("ot")}</span></div>
      <div class="daily-verse-text">${escapeHtml(otTxt)}</div>
    </div>
    <div class="daily-bridge-mid"><span>⇄</span>~${item.years_apart} ${t("yearsApart")}<br/><small class="muted">★ ${item.votes}</small></div>
    <div class="daily-verse-card" role="button" tabindex="0" onclick="jumpToReader(${nb}, ${nc}, ${nv})">
      <div class="daily-verse-head"><strong>${escapeHtml(bookName(nb))} ${nc}:${nv}</strong><span class="tag-nt">${t("nt")}</span></div>
      <div class="daily-verse-text">${escapeHtml(ntTxt)}</div>
    </div>`;
}

function renderHelpModal() {
  const isPl = state.uiLang === "pl";
  const items = isPl ? [
    ["O co tu chodzi?", "Pokazujemy spójność całej Biblii na otwartych danych oraz ułatwiamy jej czytanie równolegle po polsku, angielsku, w innych językach i w oryginale (hebrajski + grecki)."],
    ["Jak czytać liczbę σ (sigma) i Z-score?", "Z-score mówi, czy dany tekst pasuje do średniej kanonu. 0σ to środek normy; wartości ujemne (np. −1,5σ) oznaczają wyraźne odstawanie od reszty ksiąg."],
    ["Czy wyniki są uczciwe?", "Tak. Do porównań z innymi książkami i apokryfami nie używamy ręcznych odsyłaczy biblistów — wszystko liczy ten sam algorytm TF-IDF, a wyniki sprawdzamy na modelach losowych."],
    ["Skąd pochodzą dane?", "Odsyłacze: OpenBible.info (CC-BY 4.0). Teksty: domena publiczna / otwarte wydania (UBG, KJV, YLT, WEB, WLC, TR). Książki: Project Gutenberg, Gnosis Archive, Early Christian Writings."],
  ] : [
    ["What is this?", "We explore the internal unity of the Bible using open data, paired with a clean reader across 15 editions including Hebrew and Greek originals."],
    ["What do σ (sigma) and Z-score mean?", "Z-score shows how close a text sits to the canon average. 0σ is average; negative values (like −1.5σ) mean a clear divergence from the core."],
    ["Is the comparison fair?", "Yes. Literature and canon tests deliberately exclude hand-curated cross-references — everything runs through the same TF-IDF pipeline plus null-model checks."],
    ["Where do the data come from?", "Cross-references: OpenBible.info (CC-BY 4.0). Bibles: public-domain/open editions. Benchmarks: Project Gutenberg, Gnosis Archive, Early Christian Writings."],
  ];
  $("helpGrid").innerHTML = items.map(([h, p]) => `<div class="help-item"><h3>${h}</h3><p>${p}</p></div>`).join("");
  const glossary = isPl ? [
    ["TF-IDF (analiza ważności słów)", "Wyobraź sobie, że komputer skreśla nudne słowa jak „i”, „oraz”, „jest”, a wzmacnia te rzadkie, które naprawdę wyróżniają dany temat (np. „przymierze”, „baranek”, „odkupienie”). Na tej podstawie porównuje teksty bez ludzkich uprzedzeń."],
    ["3-gramy (3-wyrazowe frazy)", "Zestawy trzech kolejnych ważnych słów obok siebie. Jeśli taka sama rzadka trójka pojawia się np. na początku i na końcu książki (≥25% długości tekstu), traktujemy ją jako powracający motyw."],
    ["Z-score (odchylenie σ)", "Pokazuje, jak bardzo tekst pasuje do średniej 66 ksiąg Biblii. 0σ = idealnie w środku; od −1σ do +1σ = normalny zakres; poniżej −1σ = tekst wyraźnie odstaje jak „ciało obce”."],
    ["Modele zerowe (ER i CFG)", "Sztuczne, losowe „kopie” sieci o takiej samej wielkości. ER łączy rozdziały zupełnie na ślepo; CFG losuje połączenia, ale zostawia każdemu rozdziałowi tyle samo linków co w Biblii. Dzięki temu wiemy, co jest przypadkiem, a co prawdziwą strukturą."],
    ["Indeks Małego Świata (σ)", "Sprawdza, czy sieć tworzy zwarte grupy tematyczne, a jednocześnie pozwala szybko przejść z każdego rozdziału do każdego innego. Wartość wyraźnie powyżej 1 oznacza strukturę, której nie dałby przypadek."],
    ["Wspólnoty Louvain i Modularność", "Algorytm, który sam grupuje rozdziały w „dzielnice” tematyczne bez zaglądania do spisu treści. Modularność (0–1) mówi, jak wyraźnie te dzielnice się od siebie oddzielają (0,47 to bardzo mocny podział)."],
    ["NMI (trafność grupowania)", "Skala od 0 (całkowity przypadek) do 1 (idealne dopasowanie) mówiąca, jak dobrze grupy znalezione przez komputer pokrywają się z prawdziwymi gatunkami ksiąg."],
    ["Mapa 2D (PCA / SVD)", "Spłaszcza tysiące wymiarów słownictwa do zwykłego wykresu z kropkami. Kropki leżące blisko siebie mówią o podobnych tematach; kropki daleko na uboczu używają zupełnie innego języka."],
    ["Test przetasowania (obs / shuffle)", "Porównujemy prawdziwą kolejność książki z jej losowo wymieszanymi fragmentami. W posklejanej antologii różnych autorów wskaźnik spada blisko 0,12, bo autorzy nie nawiązują do siebie nawzajem."],
    ["Kontrola długości (okna po 340 słów)", "Długa księga zawsze ma większą szansę użyć wspólnych słów niż krótki list. Dlatego z każdego tekstu losujemy 25 równych kawałków po 340 słów — wtedy test mierzy treść, a nie objętość."],
  ] : [
    ["TF-IDF (word-weight analysis)", "Imagine a computer crossing out filler words like 'the', 'and', 'is', and spotlighting distinctive words that define a topic (like 'covenant', 'lamb', 'redemption'). This lets us compare books automatically with zero human bias."],
    ["3-grams (3-word phrases)", "Three consecutive meaningful words. When the same rare triple reappears far away (≥25% of the book apart), it counts as a long-distance recurring motif."],
    ["Z-score (σ units)", "Measures how closely a book fits the 66-book Bible average. 0σ = right in the middle; −1σ to +1σ = normal range; below −1σ = a clear statistical outlier."],
    ["Null models (ER & CFG)", "Synthetic random copies of the network built for comparison. ER connects chapters completely blindly; CFG randomizes links while keeping each chapter's exact link count. This separates real design from chance."],
    ["Small-World Index (σ)", "Checks whether chapters cluster into tight themes while still remaining only a few hops apart. Values well above 1 mean far more structure than chance produces."],
    ["Louvain communities & Modularity", "An algorithm that groups chapters into thematic neighborhoods without seeing the table of contents. Modularity (0–1) shows how cleanly those groups separate (0.47 is very clear)."],
    ["NMI (clustering match)", "A 0-to-1 score (0 = random, 1 = exact match) measuring how closely the computer's unsupervised groups align with real biblical genres."],
    ["2D Map (PCA / SVD)", "Flattens 41,000+ vocabulary dimensions into a readable scatter plot. Nearby dots share vocabulary and themes; distant outliers speak a different conceptual language."],
    ["Shuffle test (obs / shuffle)", "Compares real text order against randomly shuffled chunks. A stitched multi-author anthology drops near ~0.12 because separate authors don't echo one another."],
    ["Length control (340-word windows)", "Longer books naturally share more words than short letters. Sampling 25 equal 340-word windows ensures the test measures content, not book length."],
  ];
  const gHtml = glossary.map(([h, p]) => `<div class="help-item"><h3>${h}</h3><p>${p}</p></div>`).join("");
  if ($("helpGlossaryGrid")) $("helpGlossaryGrid").innerHTML = gHtml;
  if ($("glossaryGrid")) $("glossaryGrid").innerHTML = gHtml;
}

// ==================== GLOBAL SMART TOOLTIPS (hover / focus / tap) ====================
const TIPS = {
  arcMinStrength: {
    pl: ["Minimalna siła łuku", "Pokazuje tylko pary rozdziałów mające co najmniej tyle wspólnych odsyłaczy. Przesuń w prawo, aby odsiać słabsze powiązania i zobaczyć sam „szkielet” Biblii."],
    en: ["Minimum arc strength", "Shows only chapter pairs sharing at least this many cross-references. Slide right to filter out noise and see Scripture's core backbone."],
  },
  netEdgeThresh: {
    pl: ["Próg krawędzi (księga ↔ księga)", "Minimalna liczba odsyłaczy między dwiema księgami, by narysować linię w grafie kołowym. Wyższy próg zostawia tylko najsilniejsze mosty."],
    en: ["Edge threshold (book ↔ book)", "Minimum cross-references between two books to draw a line on the circular graph. Higher values keep only the strongest links."],
  },
  lrMotifs: {
    pl: ["Długodystansowe motywy / 100k słów", "Liczba rzadkich 3-wyrazowych fraz powracających w fragmentach oddalonych od siebie o co najmniej 25% długości tekstu (przeliczone na 100 tys. słów, by uczciwie porównywać krótkie i długie dzieła)."],
    en: ["Long-distance motifs / 100k words", "Count of rare 3-word phrases recurring in segments at least 25% of the work apart (normalized per 100k words so short and long books compare fairly)."],
  },
  lrSim: {
    pl: ["Spójność długodystansowa", "Średnie podobieństwo kosinusowe TF-IDF między segmentami oddalonymi o ≥25% długości tekstu. Im wyżej, tym częściej odległe części dzieła mówią o tym samym."],
    en: ["Long-range similarity", "Average TF-IDF cosine similarity between segments ≥25% apart. Higher means distant parts of the text share more vocabulary and themes."],
  },
  crossHalf: {
    pl: ["Spójność 1. ↔ 2. połowa", "Jak mocno pierwsza połowa dzieła (w Biblii głównie ST) zazębia się tematycznie i słownikowo z drugą połową."],
    en: ["1st ↔ 2nd half similarity", "How strongly the first half of the work overlaps thematically and lexically with the second half."],
  },
  graphDensity: {
    pl: ["Gęstość grafu", "Jaki odsetek wszystkich możliwych par segmentów/ksiąg przekroczył próg podobieństwa. Wyższa wartość = ściślej spleciona sieć."],
    en: ["Graph density", "Share of all possible node pairs exceeding the similarity threshold. Higher values mean a more tightly woven network."],
  },
  meanSim: {
    pl: ["Średnia spójność zbioru", "Średnie podobieństwo TF-IDF między każdą parą ksiąg w danym scenariuszu. Spadek po dodaniu grupy oznacza, że wprowadza ona słownictwo obce reszcie."],
    en: ["Mean collection cohesion", "Average pairwise TF-IDF similarity across all books in the scenario. A drop means the added group diverges from the rest."],
  },
  canonFit: {
    pl: ["Spójność z kanonem", "Średnie podobieństwo danego tekstu do wszystkich 66 ksiąg kanonu (0–100%)."],
    en: ["Canon cohesion", "Average TF-IDF similarity of this text against all 66 canonical books (0–100%)."],
  },
  otNtBridge: {
    pl: ["Most ST ↔ NT / Więź ze ST", "Średnie podobieństwo między księgami Starego i Nowego Testamentu. Pokazuje, jak mocno dany tekst wyrasta z języka i teologii ST."],
    en: ["OT ↔ NT bridge", "Average similarity between Old and New Testament books. Shows how deeply a text is rooted in OT language and theology."],
  },
  zScore: {
    pl: ["Z-score (odchylenie σ)", "Jak daleko tekst leży od średniej 66 ksiąg kanonu. 0σ = dokładnie na średniej; od −1σ do +1σ = typowy zakres; poniżej −1σ = wyraźnie odstaje. Podajemy oba modele: KJV-norm i współczesny WEB."],
    en: ["Z-score (σ units)", "Distance from the 66-book canon mean in standard deviations. 0σ = average; −1σ to +1σ = typical range; below −1σ = clear outlier. Shown for both KJV-norm and modern WEB."],
  },
  zLenCtrl: {
    pl: ["Z-score z kontrolą długości (340 tok.)", "Długie księgi naturalnie zawyżają wynik TF-IDF. Losujemy więc 25 równych okien po 340 tokenów z każdego tekstu, aby porównywać treść bez efektu długości."],
    en: ["Length-controlled Z (340 tokens)", "Longer texts inflate raw TF-IDF similarity. Sampling 25 equal 340-token windows per text removes length bias so style/content compare fairly."],
  },
  zDelta: {
    pl: ["Zmiana po kontroli długości", "Różnica między Z (kontrola 340 tok.) a Z (pełny tekst). Duży minus (np. 1 Henoch: −2,55σ) oznacza, że pierwotny wynik zawyżała długość księgi."],
    en: ["Shift after length control", "Difference between length-controlled Z and full-text Z. A large drop (e.g., 1 Enoch: −2.55σ) shows the raw score was inflated by length."],
  },
  pcaMap: {
    pl: ["Rzut PCA / SVD 2D", "Rzutowanie ponad 41 000 wymiarów słownictwa na płaski wykres 2D. Bliskie punkty mają podobne słownictwo i motywy; punkty na skraju wyraźnie odstają."],
    en: ["PCA / SVD 2D projection", "Projects 41,000+ vocabulary dimensions onto 2D. Nearby dots share similar words and themes; outliers drift away from the core."],
  },
  verdictDistinctive: {
    pl: ["Unikalne dla NWT", "Oddanie wersetu, którego nie stosuje żaden z głównych przekładów akademickich i kościelnych (np. „inne” w Kol 1:16 czy „pal męki”)."],
    en: ["NWT-distinctive", "A rendering absent from mainstream scholarly/church translations (e.g., 'other' in Col 1:16 or 'torture stake')."],
  },
  verdictDebated: {
    pl: ["Spór naukowy", "Uczciwe oznaczenie: podobne tłumaczenie lub interpunkcję dopuszczają również niektóre uznane przekłady (np. NRSV, RSV, KJV lub Moffatt)."],
    en: ["Scholarly debate", "Honest label: similar wording or punctuation is shared by some respected translations (e.g., NRSV, RSV, KJV, or Moffatt)."],
  },
  verdictAgrees: {
    pl: ["Zgodne z oryginałem", "W tym wersecie samo NWT zachowuje dosłowne brzmienie oryginału — pokazujemy go jako ważny most między ST a NT."],
    en: ["Agrees with original", "NWT preserves the original wording here — included to highlight a striking OT ↔ NT parallel."],
  },
  nullThresh: {
    pl: ["Próg odsyłaczy (≥1, ≥3, ≥10)", "Uwzględnia tylko pary rozdziałów mające co najmniej 1, 3 lub 10 wzajemnych odsyłaczy. Im wyższy próg, tym mniej przypadkowego szumu."],
    en: ["Link threshold (≥1, ≥3, ≥10)", "Keeps only chapter pairs with at least 1, 3, or 10 cross-references. Higher thresholds filter out weak noise."],
  },
  edgesCnt: {
    pl: ["Liczba krawędzi", "Ile unikalnych par rozdziałów (spośród 706 266 możliwych) jest połączonych na danym progu."],
    en: ["Edge count", "How many unique chapter pairs (out of 706,266 possible) remain connected at this threshold."],
  },
  avgDegree: {
    pl: ["Średni stopień wierzchołka", "Z iloma innymi rozdziałami przeciętnie łączy się jeden rozdział Biblii."],
    en: ["Average degree", "Average number of other chapters connected to a single chapter."],
  },
  clustOnly: {
    pl: ["Współczynnik klasteryzacji (C)", "Prawdopodobieństwo, że dwaj „sąsiedzi” rozdziału są też powiązani ze sobą (tworzą zwarte trójkąty tematyczne). Zakres 0–1."],
    en: ["Clustering coefficient (C)", "Probability that two neighbors of a chapter also connect to each other (forming tight thematic triangles). Range 0–1."],
  },
  clustNull: {
    pl: ["C / ER / CFG (Klasteryzacja)", "Rzeczywista klasteryzacja Biblii (C) zestawiona z grafem losowym Erdősa–Rényiego (ER) i modelem losowym zachowującym stopnie wierzchołków (CFG). Wyraźnie wyższe C oznacza prawdziwe skupiska tematyczne."],
    en: ["C / ER / CFG (Clustering)", "Observed clustering (C) vs. Erdős–Rényi random graph (ER) and degree-preserving configuration model (CFG). Much higher C proves real thematic clusters."],
  },
  pathNull: {
    pl: ["L / ER / CFG (Średnia ścieżka)", "Średnia liczba kroków między dowolnymi dwoma rozdziałami (L) porównana z modelami losowymi ER i CFG."],
    en: ["L / ER / CFG (Avg. path)", "Average hops between any two chapters (L) compared against ER and CFG random null models."],
  },
  sigmaNull: {
    pl: ["Indeks Małego Świata (σ)", "Wzór: (C / C_losowe) ÷ (L / L_losowe). Wartość σ > 1 oznacza sieć bardziej skupioną niż losowa; przy progu ≥10 Biblia osiąga dokładnie σ = 37,61 (ER) i 13,20 (CFG)."],
    en: ["Small-World Index (σ)", "Formula: (C / C_rand) ÷ (L / L_rand). σ > 1 signals more structure than random; at threshold ≥10 the Bible reaches exact σ = 37.61 (ER) and 13.20 (CFG)."],
  },
  modularity: {
    pl: ["Modularność Louvain", "Mierzy, jak wyraźnie sieć dzieli się na osobne grupy tematyczne (0 = brak podziału, 0,3–0,7 = bardzo wyraźna struktura)."],
    en: ["Louvain modularity", "Measures how cleanly a network splits into distinct thematic groups (0 = none, 0.3–0.7 = strong community structure)."],
  },
  nmiTip: {
    pl: ["NMI (Normalized Mutual Information)", "Jak dobrze grupy wykryte przez algorytm bez podpowiedzi pokrywają się z prawdziwymi gatunkami/księgami (0 = przypadek, 1 = ideał)."],
    en: ["NMI (Normalized Mutual Information)", "How closely unsupervised algorithm communities match real genres/books (0 = random, 1 = identical)."],
  },
  allRec: {
    pl: ["Wszystkie powtarzające się 3-gramy", "Liczba rzadkich 3-wyrazowych fraz występujących w co najmniej 2 segmentach (niezależnie od odległości) na 100 tys. słów."],
    en: ["All recurring 3-grams", "Rare 3-word phrases appearing in 2+ segments (at any distance) per 100k words."],
  },
  tfidfTip: {
    pl: ["TF-IDF — analiza ważności słów (prostym językiem)", "Wyobraź sobie, że komputer skreśla pospolite słowa („i”, „jest”, „oraz”), a wzmacnia słowa naprawdę niosące treść (np. „przymierze”, „baranek”, „odkupienie”). Dzięki temu porównuje Biblię z innymi książkami w 100% automatycznie i bez ludzkich uprzedzeń."],
    en: ["TF-IDF — word-weight analysis (plain English)", "Imagine a computer crossing out filler words ('the', 'and', 'is') and spotlighting meaningful words ('covenant', 'lamb', 'redemption'). That lets us compare the Bible with other books automatically with zero human bias."],
  },
  obsShuffle: {
    pl: ["Współczynnik obs / shuffle", "Stosunek motywów długodystansowych w prawdziwej kolejności tekstu do losowego przetasowania 120 segmentów. Wartość ~0,12 (antologia kontrolna) oznacza osobne, niepowiązane bloki różnych autorów."],
    en: ["obs / shuffle ratio", "Long-range motifs in actual text order divided by randomly shuffled 120 segments. Near ~0.12 (control anthology) indicates separate, unrelated author blocks."],
  },
};

function setupGlobalTooltips() {
  const tipEl = $("globalTip");
  if (!tipEl) return;

  // Warm sequential tooltip state (emil-design-engineering):
  // 160ms delay on first hover; 0ms instant switch when moving to another tooltip within 350ms
  let openTimer = null;
  let warmTimer = null;
  let isWarm = false;

  const showNow = (target, warm = false) => {
    const key = target.getAttribute("data-tip");
    const entry = TIPS[key]?.[state.uiLang];
    if (!entry) return;
    tipEl.classList.toggle("is-warm", warm);
    tipEl.innerHTML = `<strong>${escapeHtml(entry[0])}</strong>${escapeHtml(entry[1])}`;
    tipEl.classList.remove("hidden");
    isWarm = true;
    clearTimeout(warmTimer);

    const r = target.getBoundingClientRect();
    const tw = tipEl.offsetWidth || 280;
    const th = tipEl.offsetHeight || 90;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(10, Math.min(left, window.innerWidth - tw - 10));
    let top = r.top - th - 10;
    if (top < 10) top = r.bottom + 10;
    tipEl.style.left = `${left}px`;
    tipEl.style.top = `${top}px`;
  };
  const hide = () => {
    clearTimeout(openTimer);
    tipEl.classList.add("hidden");
    clearTimeout(warmTimer);
    warmTimer = setTimeout(() => { isWarm = false; }, 350);
  };

  document.addEventListener("mouseover", (e) => {
    const tEl = e.target.closest?.("[data-tip]");
    if (!tEl) return;
    clearTimeout(openTimer);
    if (isWarm) showNow(tEl, true);
    else openTimer = setTimeout(() => showNow(tEl, false), 160);
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest?.("[data-tip]")) hide();
  });
  document.addEventListener("focusin", (e) => {
    const tEl = e.target.closest?.("[data-tip]");
    if (tEl) showNow(tEl, isWarm);
  });
  document.addEventListener("focusout", (e) => {
    if (e.target.closest?.("[data-tip]")) hide();
  });
  document.addEventListener("click", (e) => {
    const tEl = e.target.closest?.("[data-tip]");
    if (tEl && tEl.tagName !== "BUTTON") {
      showNow(tEl, false);
    } else if (!tEl) {
      hide();
    }
  });
  hydrateTips();
  window.addEventListener("scroll", hide, { passive: true });
}

window.switchTab = switchTab;
window.openHelpModal = openHelpModal;
window.closeHelpModal = closeHelpModal;
window.jumpToReader = jumpToReader;
window.selectVerseInReader = selectVerseInReader;
window.drawNetworkView = drawNetworkView;
window.renderNetworkSidebar = renderNetworkSidebar;
window.drawEntityGraph = drawEntityGraph;
window.renderEntitySidebar = renderEntitySidebar;
window.toggleStudyStep = toggleStudyStep;
window.state = state;

init();
