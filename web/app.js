// Biblia — Architektura Słowa (v7–v9 Unified Release)
// Zero inline event handlers (strict script-src 'self' CSP), dual theme, versioned CacheStorage,
// 5-edition LRU, async race guards, full concordance, passage ranges, Inspector 360°, Omnibox,
// Pathfinder BFS, Reading Tracker, Interactive Quiz & mobile-adaptive Canvas rendering.

const I18N = {
  pl: {
    docTitle: "Biblia — Architektura Słowa | Graf Powiązań, Analiza i 15 Wydań",
    skipToMain: "Przejdź do treści",
    ariaBrand: "Strona główna",
    ariaHelp: "O projekcie i pomoc",
    ariaOmnibox: "Szybkie wyszukiwanie i skok (Ctrl+K)",
    ariaLangSwitch: "Wybór języka",
    ariaReturnDismiss: "Ukryj pasek powrotu",
    ariaMainNav: "Kategorie główne",
    ariaSubNav: "Widoki w kategorii",
    ariaSearchScope: "Zakres wyszukiwania",
    ariaBookSelect: "Wybierz księgę",
    ariaChapSelect: "Wybierz rozdział",
    ariaPrevChap: "Poprzedni rozdział",
    ariaNextChap: "Następny rozdział",
    ariaFontGroup: "Rozmiar tekstu",
    ariaFontDec: "Zmniejsz czcionkę",
    ariaFontInc: "Powiększ czcionkę",
    ariaBookmarksDrawer: "Moje zakładki i notatki",
    ariaCloseNotes: "Zamknij panel zakładek",
    ariaCloseSearch: "Zamknij wyniki wyszukiwania",
    ariaCloseXref: "Zamknij panel odsyłaczy",
    ariaCloseOmnibox: "Zamknij wyszukiwarkę",
    ariaMarkRead: "Oznacz rozdział jako przeczytany",
    titleDiffMode: "Podświetl różnice słowne między Językiem 1 i 2 (np. KJV vs YLT)",
    ariaSearchHistCanvas: "Rozkład wyników wyszukiwania w 66 księgach Biblii",
    ariaPfBookA: "Księga początkowa",
    ariaPfChapA: "Rozdział początkowy",
    ariaPfBookB: "Księga docelowa",
    ariaPfChapB: "Rozdział końcowy",
    ariaCanonSelect: "Wybierz tekst na mapie kanonu",
    canonQuickPick: "Tekst:",
    ariaTheme: "Przełącz motyw jasny / ciemny",
    ariaArcCanvas: "Interaktywny wykres łukowy 1 189 rozdziałów Biblii i ich powiązań",
    ariaNetCanvas: "Graf kołowy i macierz ciepła 66×66 powiązań między księgami Biblii",
    ariaEntCanvas: "Graf współwystępowania postaci, miejsc i motywów teologicznych w Biblii",
    ariaSparkCanvas: "Wykres występowania wybranego pojęcia w 66 księgach Biblii",
    ariaCanonCanvas: "Mapa semantyczna 2D (PCA/SVD) 85 ksiąg kanonicznych i pozakanonicznych",
    presetPlOrig: "PL + Hebr./Gr.",
    presetPlEnOrig: "3× PL + EN + Oryg.",
    loadingEdition: "Ładowanie wybranego wydania Biblii...",
    missingVerseNotice: "Brak odpowiednika (inna numeracja w tym wydaniu)",
    appTitle: "Biblia — Architektura Słowa",
    appTitleShort: "Biblia",
    appTitleRest: "Architektura Słowa",
    appSubtitle: "341 528 powiązań · 85 ksiąg w teście kanonu · 15 wydań",
    tabStart: "Start",
    catNavHome: "Start",
    catNavOverview: "1. Cały obraz",
    catNavOverviewShort: "Obraz",
    catNavEvidence: "2. Badania i dowody",
    catNavEvidenceShort: "Dowody",
    catNavStudy: "3. Tekst i studium",
    catNavStudyShort: "Studium",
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
    heroCtaSearch: "Szukaj w całej Biblii",
    heroCtaHow: "O projekcie i metodzie",
    hsv1: "341 528",
    hsv2: "~1 500 lat",
    hsv3: "15 wydań",
    hsv4: "85 tekstów",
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
    btnBridgePng: "Karta PNG",
    lexSectionTitle: "Leksykon 48 Kluczowych Pojęć Hebrajskich i Greckich (Strong's)",
    lexSectionDesc: "Najważniejsze słowa oryginału z numeracją Stronga i dokładną liczbą wersetów w tekście masoreckim (WLC) oraz greckim (TR). Kliknij werset, aby otworzyć go równolegle z oryginałem.",
    lexFilterAll: "Wszystkie (48)",
    lexFilterOt: "Hebrajski ST (24)",
    lexFilterNt: "Grecki NT (24)",
    btnBookGuide: "Przewodnik po księdze",
    btnVersePng: "Obraz",
    presetsLabel: "Szybkie zestawy:",
    xrefAll: "Wszystkie",
    xrefOt: "Tylko ST",
    xrefNt: "Tylko NT",
    btnResetStudy: "Wyczyść postęp",
    chainTitle: "Przykład w 10 sekund: jedna nić przez 1 500 lat",
    chainSub: "Kliknij dowolny werset poniżej, aby otworzyć go równolegle po polsku, angielsku i w oryginale.",
    helpTitle: "O projekcie — szybko i konkretnie",
    helpTabAbout: "O projekcie",
    helpTabGlossary: "Słownik pojęć",
    glossaryTitle: "Słownik pojęć — prostym językiem",
    glossarySub: "Nie musisz być programistą ani statystykiem. Każde użyte na stronie pojęcie wyjaśniamy w jednym prostym zdaniu:",
    nullLegendPlain: "<strong>Skróty:</strong> C = skupienie w prawdziwej Biblii · ER = sieć całkowicie losowa · CFG = losowa, ale z taką samą liczbą połączeń na rozdział · L = średnia liczba kroków między rozdziałami.",
    helpGoMethod: "Zobacz pełną metodologię",
    helpClose: "Zamknij",
    verdictAll: "Wszystkie oceny",
    verdictDistinctive: "Unikalne dla NWT",
    verdictDebated: "Spór naukowy",
    verdictAgrees: "Zgodne z oryginałem",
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
    lensesLabel: "Soczewki:",
    lensAll: "Wszystkie",
    lensOtNt: "Mosty ST ↔ NT",
    lensGenRev: "Rodzaju ↔ Apokalipsa",
    lensIsaNt: "Izajasz → NT",
    lensPsNt: "Psalmy → NT",
    lensHebOt: "Hebrajczyków ↔ ST",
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
    matZoomLabel: "Widok macierzy:",
    mzoomAll: "Całość (66×66)",
    mzoomOt: "ST × ST",
    mzoomCross: "ST × NT",
    mzoomNt: "NT × NT",
    edgeThresh: "Próg:",
    netSelectPrompt: "Wybierz księgę na grafie",
    entTitle: "Graf Wiedzy: Postacie, Miejsca i Motywy Teologiczne",
    entDesc: "Dokładne zliczenia z całego tekstu KJV (31 102 wersetów): kluczowe pojęcia połączone według współwystępowania w tych samych wersetach. Kliknij dowolny węzeł, aby zobaczyć jego rozkład w 66 księgach i przejść wprost do tekstu.",
    catAll: "Wszystkie",
    catPerson: "Postacie",
    catPlace: "Miejsca",
    catTheme: "Motywy teologiczne",
    entQuickPick: "Wybierz pojęcie:",
    entBookDist: "Rozkład występowania (66 ksiąg)",
    entTopBooks: "Najczęstsze księgi",
    entCooccur: "Współwystępuje z",
    entSamples: "Przykładowe wersety",
    langPrimary: "1:",
    langSecondary: "2:",
    langTertiary: "3:",
    diffToggle: "Podświetl różnice",
    scopeAll: "Cała",
    scopeOt: "ST",
    scopeNt: "NT",
    btnSearch: "Szukaj",
    btnBookmarksShort: "Zakładki",
    markReadIdle: "Oznacz przeczytany",
    markReadDone: "Przeczytano",
    btnAllBooksFilter: "Wszystkie księgi",
    notesDrawerTitle: "Twoje zakładki i notatki ze studium",
    notesDrawerDesc: "Zapisywane lokalnie w Twojej przeglądarce — możesz je wyeksportować lub wczytać kopię JSON.",
    btnExportNotes: "Eksportuj (.md)",
    btnBackupJson: "Kopia (.json)",
    btnImportJson: "Importuj (.json)",
    readerHint: "Kliknij werset, aby zbadać jego odsyłacze po prawej, zapisać zakładkę, notatkę lub skopiować link. Skróty: ← / → rozdziały, / szukaj.",
    readerHintTouch: "Wybierz dowolny werset, aby zbadać jego powiązania, zapisać zakładkę, notatkę lub skopiować link.",
    readerHintKeys: "Skróty: ← / → zmieniają rozdział, / otwiera wyszukiwanie.",
    xrefTitle: "Odsyłacze wersetu",
    xtabLinks: "Odsyłacze",
    xtabRadar: "Rozdział",
    xtabTrail: "Kontekst",
    mobileShowXrefs: "Pokaż ▲",
    xrefPrompt: "Kliknij werset po lewej stronie, aby zbadać jego powiązania w całej Biblii.",
    btnCopyVerse: "Kopiuj",
    btnShareLink: "Link",
    btnBookmark: "☆ Zakładka",
    btnBookmarked: "★ Zapisano",
    btnNoteToggle: "✎ Notatka",
    btnSaveNote: "Zapisz notatkę",
    btnDeleteNote: "Usuń notatkę",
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
    canonMapDesc: "Włączaj lub ukrywaj grupy poniżej. Kliknij lub najedź na punkt, aby zobaczyć Z-score dla obu modeli (KJV-norm i współczesny WEB) oraz najbliższych sąsiadów w kanonie.",
    legCanonOt: "Kanon ST (39)",
    legCanonNt: "Kanon NT (27)",
    legDeutero: "Deuterok. + Henoch (8)",
    legFathers: "Ojcowie Apostolscy (4)",
    legGnostic: "Apokryfy NT / Gnost. (7)",
    gospelShowdownTitle: "4 Ewangelie Kanoniczne vs. 7 Odrzuconych Ewangelii",
    gospelShowdownDesc: "Wszystkie 7 odrzuconych ewangelii osiąga ujemny Z-score zarówno w modelu KJV-norm, jak i we współczesnym przekładzie WEB.",
    apoDetailTitle: "Szczegółowy raport tekstów w analizie kanonu",
    apoHonestNote: "Uwaga metodologiczna: krótkie pisma (np. <em>Ewangelia Marii</em> — 346 tokenów, <em>Ignacy</em> — 688 tokenów) naturalnie mają niższą surową zbieżność leksykalną w TF-IDF, natomiast długie apokryfy gnostyckie (<em>Ewangelia Filipa</em> — 3 163 tok., <em>Apokryf Jana</em> — 3 014 tok.) są porównywalne długością do <em>1 Klemensa</em> (4 916 tok.) i <em>Listu Barnaby</em> (3 541 tok.), a mimo to konsekwentnie odstają od kanonu.",
    ctableExtra: "Pozakanoniczne (19)",
    ctableAll: "Wszystkie (85)",
    thBook: "Księga",
    thGroup: "Grupa",
    thEra: "Epoka",
    thTokens: "Tokeny",
    thCanonFit: "Spójność",
    thZscore: "Z (KJV / WEB)",
    thOtFit: "Więź ze ST",
    thNeighbors: "Najbliższe księgi",
    auditTitle: "Audyt Przekładów (28 przypadków)",
    auditIntro: "Oryginał hebrajski/grecki, klasyczne przekłady (UBG, YLT, KJV) oraz NWT — z jawną oceną, czy dana różnica jest unikalna dla NWT, czy stanowi spór naukowy.",
    auditDeity: "Bóstwo Chrystusa",
    auditName: "Imię Boże i Duch",
    auditProphecy: "Proroctwa ST ↔ NT",
    auditOther: "Krzyż i wieczność",
    pfTitle: "Znajdź Most (najkrótsza ścieżka A → B)",
    pfDesc: "Wybierz dwie dowolne księgi Biblii (np. Rodzaju i Objawienie) — algorytm BFS w grafie 1 189 rozdziałów wskaże najsilniejszą nić powiązań między nimi.",
    pfFrom: "Od:",
    pfTo: "Do:",
    pfBtn: "Znajdź najkrótszą ścieżkę",
    quizTitle: "Quiz: Skąd pochodzi to powiązanie?",
    quizDesc: "Sprawdź się na prawdziwych mostach ST ↔ NT z naszego grafu.",
    trackerTitle: "Twój postęp czytania Biblii",
    trackerDesc: "Odhaczaj przeczytane rozdziały w Czytniku — dane zapisują się prywatnie w przeglądarce.",
    pathsTitle: "Ścieżki Nauki — poznaj spójność Słowa Bożego krok po kroku",
    pathsDesc: "Wyselekcjonowane wędrówki tematyczne przez Stary i Nowy Testament. Odhaczaj przeczytane wersety — Twój postęp zapisuje się lokalnie w przeglądarce.",
    ctTitle: "Najsilniejsze mosty: Stary ↔ Nowy Testament",
    ctDesc: "Najwyżej oceniane powiązania łączące proroctwa, psalmy i zapowiedzi Starego Testamentu z ich wypełnieniem w Nowym Testamencie.",
    hubsTitle: "Najważniejsze „węzły” (Hubs) całej Biblii",
    hubsDesc: "Wersety o największej liczbie połączeń w całym grafie biblijnym — teologiczne zworniki całej Księgi. Kliknij dowolny, aby otworzyć go w czytniku.",
    omniTitle: "Szybki skok i wyszukiwarka",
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
    ariaOmnibox: "Quick jump & search (Ctrl+K)",
    ariaLangSwitch: "Language switcher",
    ariaReturnDismiss: "Dismiss return bar",
    ariaMainNav: "Main categories",
    ariaSubNav: "Category views",
    ariaSearchScope: "Search scope",
    ariaBookSelect: "Select book",
    ariaChapSelect: "Select chapter",
    ariaPrevChap: "Previous chapter",
    ariaNextChap: "Next chapter",
    ariaFontGroup: "Text size",
    ariaFontDec: "Decrease font size",
    ariaFontInc: "Increase font size",
    ariaBookmarksDrawer: "My bookmarks & study notes",
    ariaCloseNotes: "Close bookmarks drawer",
    ariaCloseSearch: "Close search results",
    ariaCloseXref: "Close cross-references panel",
    ariaCloseOmnibox: "Close quick search",
    ariaMarkRead: "Mark chapter as read",
    titleDiffMode: "Highlight word differences between Edition 1 and Edition 2 (e.g. KJV vs YLT)",
    ariaSearchHistCanvas: "Distribution of search hits across all 66 Bible books",
    ariaPfBookA: "Starting book",
    ariaPfChapA: "Starting chapter",
    ariaPfBookB: "Target book",
    ariaPfChapB: "Target chapter",
    ariaCanonSelect: "Select text on canon map",
    canonQuickPick: "Text:",
    ariaTheme: "Toggle light / dark theme",
    ariaArcCanvas: "Interactive arc diagram of all 1,189 Bible chapters and their cross-references",
    ariaNetCanvas: "Circular network and 66×66 heatmap matrix of Bible book connections",
    ariaEntCanvas: "Co-occurrence graph of biblical people, places, and theological motifs",
    ariaSparkCanvas: "Distribution chart of the selected concept across all 66 Bible books",
    ariaCanonCanvas: "2D semantic map (PCA/SVD) of 85 canonical and extra-canonical books",
    presetPlOrig: "PL + Heb./Grk.",
    presetPlEnOrig: "3× PL + EN + Orig.",
    loadingEdition: "Loading selected Bible edition...",
    missingVerseNotice: "No parallel verse (different versification in this edition)",
    appTitle: "The Bible — Architecture of the Word",
    appTitleShort: "The Bible",
    appTitleRest: "Architecture of the Word",
    appSubtitle: "341,528 links · 85-book canon test · 15 editions",
    tabStart: "Home",
    catNavHome: "Home",
    catNavOverview: "1. Big Picture",
    catNavOverviewShort: "Overview",
    catNavEvidence: "2. Evidence & Tests",
    catNavEvidenceShort: "Evidence",
    catNavStudy: "3. Text & Study",
    catNavStudyShort: "Study",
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
    heroCtaSearch: "Search whole Bible",
    heroCtaHow: "About & Methodology",
    hsv1: "341,528",
    hsv2: "~1,500 yrs",
    hsv3: "15 editions",
    hsv4: "85 texts",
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
    btnBridgePng: "PNG Card",
    lexSectionTitle: "Lexicon of 48 Key Hebrew & Greek Terms (Strong's)",
    lexSectionDesc: "Foundational Hebrew (WLC) and Greek (TR) theological terms with Strong's numbers and exact verse counts. Click any sample verse to open it side-by-side with the original text.",
    lexFilterAll: "All (48)",
    lexFilterOt: "Hebrew OT (24)",
    lexFilterNt: "Greek NT (24)",
    btnBookGuide: "Book Guide",
    btnVersePng: "PNG",
    presetsLabel: "Quick presets:",
    xrefAll: "All",
    xrefOt: "OT only",
    xrefNt: "NT only",
    btnResetStudy: "Reset progress",
    chainTitle: "10-second example: one thread across 1,500 years",
    chainSub: "Click any verse below to open it side-by-side in Polish, English, and the original text.",
    helpTitle: "About this project — at a glance",
    helpTabAbout: "About",
    helpTabGlossary: "Glossary",
    glossaryTitle: "Plain-Language Glossary",
    glossarySub: "No math or coding background needed. Every term on this site explained in plain English:",
    nullLegendPlain: "<strong>Key:</strong> C = real Bible clustering · ER = completely random network · CFG = random network with the same links per chapter · L = average hops between chapters.",
    helpGoMethod: "See full methodology",
    helpClose: "Close",
    verdictAll: "All verdicts",
    verdictDistinctive: "NWT-distinctive",
    verdictDebated: "Scholarly debate",
    verdictAgrees: "Agrees w/ original",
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
    lensesLabel: "Lenses:",
    lensAll: "All",
    lensOtNt: "OT ↔ NT bridges",
    lensGenRev: "Genesis ↔ Revelation",
    lensIsaNt: "Isaiah → NT",
    lensPsNt: "Psalms → NT",
    lensHebOt: "Hebrews ↔ OT",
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
    matZoomLabel: "Matrix view:",
    mzoomAll: "All (66×66)",
    mzoomOt: "OT × OT",
    mzoomCross: "OT × NT",
    mzoomNt: "NT × NT",
    edgeThresh: "Threshold:",
    netSelectPrompt: "Select a book on the graph",
    entTitle: "Knowledge Graph: People, Places & Theological Motifs",
    entDesc: "Exact occurrence counts across all 31,102 KJV verses: key concepts linked by verse-level co-occurrence. Click any node to view its 66-book distribution and jump into the text.",
    catAll: "All",
    catPerson: "People",
    catPlace: "Places",
    catTheme: "Theological Themes",
    entQuickPick: "Pick concept:",
    entBookDist: "Distribution across 66 books",
    entTopBooks: "Top books",
    entCooccur: "Co-occurs with",
    entSamples: "Sample verses",
    langPrimary: "1:",
    langSecondary: "2:",
    langTertiary: "3:",
    diffToggle: "Highlight diffs",
    scopeAll: "All",
    scopeOt: "OT",
    scopeNt: "NT",
    btnSearch: "Search",
    btnBookmarksShort: "Bookmarks",
    markReadIdle: "Mark as read",
    markReadDone: "Read",
    btnAllBooksFilter: "All books",
    notesDrawerTitle: "Your Bookmarks & Study Notes",
    notesDrawerDesc: "Stored locally in your browser — export to Markdown or JSON backup anytime.",
    btnExportNotes: "Export (.md)",
    btnBackupJson: "Backup (.json)",
    btnImportJson: "Import (.json)",
    readerHint: "Click any verse to inspect cross-references on the right, bookmark it, add a note, or copy a link. Keys: ← / → chapters, / search.",
    readerHintTouch: "Select any verse to inspect its cross-references, save a bookmark, add a note, or copy a link.",
    readerHintKeys: "Keys: ← / → switch chapters, / focuses search.",
    xrefTitle: "Verse Cross-References",
    xtabLinks: "Cross-refs",
    xtabRadar: "Chapter",
    xtabTrail: "Context",
    mobileShowXrefs: "Show ▲",
    xrefPrompt: "Click a verse on the left to explore its connections across the entire Bible.",
    btnCopyVerse: "Copy",
    btnShareLink: "Link",
    btnBookmark: "☆ Bookmark",
    btnBookmarked: "★ Saved",
    btnNoteToggle: "✎ Note",
    btnSaveNote: "Save note",
    btnDeleteNote: "Delete note",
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
    canonMapDesc: "Toggle groups below. Click or hover over any point to inspect Z-scores for both models (KJV-norm & modern WEB) and nearest canonical neighbors.",
    legCanonOt: "Canon OT (39)",
    legCanonNt: "Canon NT (27)",
    legDeutero: "Deuteroc. + Enoch (8)",
    legFathers: "Apostolic Fathers (4)",
    legGnostic: "Gnostic / NT Apoc. (7)",
    gospelShowdownTitle: "4 Canonical Gospels vs. 7 Rejected Gospels",
    gospelShowdownDesc: "Every rejected gospel scores a negative Z-score under both KJV-norm and modern-English WEB.",
    apoDetailTitle: "Detailed Report of Texts in the Canon Test",
    apoHonestNote: "Methodological note: very short texts (<em>Gospel of Mary</em> — 346 tokens, <em>Ignatius</em> — 688 tokens) naturally exhibit lower raw cosine overlap in TF-IDF, whereas long Gnostic texts (<em>Gospel of Philip</em> — 3,163 tok., <em>Apocryphon of John</em> — 3,014 tok.) match the length of <em>1 Clement</em> (4,916 tok.) and <em>Barnabas</em> (3,541 tok.) yet still consistently diverge from the canon.",
    ctableExtra: "Extra-canonical (19)",
    ctableAll: "All books (85)",
    thBook: "Book",
    thGroup: "Group",
    thEra: "Era",
    thTokens: "Tokens",
    thCanonFit: "Cohesion",
    thZscore: "Z (KJV / WEB)",
    thOtFit: "OT Bridge",
    thNeighbors: "Nearest Books",
    auditTitle: "Translation Audit (28 Cases)",
    auditIntro: "Original Hebrew/Greek, classic translations (UBG, YLT, KJV), and NWT — explicitly labeled as NWT-distinctive or genuine scholarly debate.",
    auditDeity: "Deity of Christ",
    auditName: "Divine Name & Spirit",
    auditProphecy: "OT ↔ NT Prophecy",
    auditOther: "Cross & Eternity",
    pfTitle: "Pathfinder (shortest bridge A → B)",
    pfDesc: "Pick any two books/chapters (e.g. Genesis & Revelation) — BFS over the 1,189-chapter graph finds the strongest link chain connecting them.",
    pfFrom: "From:",
    pfTo: "To:",
    pfBtn: "Find shortest path",
    quizTitle: "Quiz: Where does this bridge connect?",
    quizDesc: "Test yourself on real OT ↔ NT cross-references from the graph.",
    trackerTitle: "Your Bible Reading Progress",
    trackerDesc: "Check off chapters as you read in the Reader — stored privately in your browser.",
    pathsTitle: "Guided Study Paths — Discover Scripture's Unity Step by Step",
    pathsDesc: "Curated thematic journeys linking Old and New Testaments. Check off verses as you read — progress is saved locally in your browser.",
    ctTitle: "Strongest Bridges: Old ↔ New Testament",
    ctDesc: "Highest-voted links connecting Old Testament prophecies, psalms, and foreshadowing with New Testament fulfillment.",
    hubsTitle: "Top Theological “Hubs” of the Bible",
    hubsDesc: "The verses with the highest total connectivity across the biblical graph. Click any hub to open it in the reader.",
    omniTitle: "Quick Jump & Search",
    footerText: "Cross-references: OpenBible.info (CC-BY 4.0) · 15 Bible editions (UBG, KJV, YLT, WEB, ASV, BBE, Schlachter, RVR, APEE, Riveduta, NVI, Kralická, Vulgate, Modern Greek, WLC+TR) · Comparisons: Project Gutenberg, Gnosis Archive, Early Christian Writings.",
    noneOpt: "— None —",
    readBookBtn: "Open in Reader",
    linksCount: "links",
    yearsApart: "yrs apart",
    ot: "OT",
    nt: "NT",
  },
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
  "Apocalypse": "#ec4899",
};

const ENTITY_COLORS = { person: "#f59e0b", place: "#10b981", theme: "#38bdf8" };

const STORAGE_KEYS = {
  bookmarks: "biblia_bookmarks_v1",
  notes: "biblia_notes_v1",
  study: "biblia_study_done_v1",
  readChaps: "biblia_read_chaps_v1",
  lastRead: "biblia_last_read_v1",
  fontSize: "biblia_reader_fs_v1",
  uiLang: "biblia_ui_lang_v1",
  readerLangs: "biblia_reader_langs_v1",
  theme: "biblia_theme_v1",
  quiz: "biblia_quiz_score_v1",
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

const MAX_BIBLES_IN_HEAP = 5;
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
  navOriginStack: [],
  dataVersion: "v7",
  graph: null,
  comparison: null,
  canonTest: null,
  translationAudit: null,
  extra: null,
  robustness: null,
  bookGuides: null,
  lexicon: null,
  lexFilter: "all",
  lexQuery: "",
  bookGuideOpen: false,
  editions: [],
  biblesCache: {},
  biblesLruOrder: [],
  foldedCache: {},
  xrefsCache: {},
  _chapterSeq: 0,
  _verseSeq: 0,
  arcMode: "canon",
  arcSelectedBook: -1,
  netMode: "circle",
  matrixZoom: "all",
  netSelectedBook: 0,
  netHoveredBook: -1,
  entCategory: "all",
  entSelectedIdx: 2,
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
  xrefInnerQuery: "",
  xrefShowAll: false,
  xrefTab: "links",
  dailyBridgeIdx: -1,
  fontSizeRem: readStorage(STORAGE_KEYS.fontSize, 0.98),
  bookmarks: readStorage(STORAGE_KEYS.bookmarks, {}),
  notes: readStorage(STORAGE_KEYS.notes, {}),
  studyDone: readStorage(STORAGE_KEYS.study, {}),
  readChaps: readStorage(STORAGE_KEYS.readChaps, {}),
  lastRead: readStorage(STORAGE_KEYS.lastRead, null),
  quizScore: readStorage(STORAGE_KEYS.quiz, { right: 0, total: 0 }),
  quizCurrent: null,
  canonVisibleGroups: new Set(["canon_ot", "canon_nt", "deutero", "ot_apocrypha", "fathers", "nt_apocrypha"]),
  canonTableMode: "extra",
  canonSelectedIdx: -1,
  auditGroup: "all",
  auditVerdict: "all",
  auditQuery: "",
  searchState: { query: "", foldedQ: "", hits: [], bookFilter: -1, shown: 40, perBook: [] },
  auditIndex: new Map(),
  hubIndex: new Map(),
  studyIndex: new Map(),
};

const PL_BOOK_SHORT = [
  "Rdz", "Wj", "Kpł", "Lb", "Pwt", "Joz", "Sdz", "Rt", "1Sm", "2Sm",
  "1Krl", "2Krl", "1Krn", "2Krn", "Ezd", "Ne", "Est", "Hi", "Ps", "Prz",
  "Koh", "Pnp", "Iz", "Jr", "Lm", "Ez", "Dn", "Oz", "Jl", "Am",
  "Ab", "Jon", "Mi", "Na", "Ha", "So", "Ag", "Za", "Ml",
  "Mt", "Mk", "Łk", "J", "Dz", "Rz", "1Kor", "2Kor", "Ga", "Ef",
  "Flp", "Kol", "1Tes", "2Tes", "1Tm", "2Tm", "Tt", "Flm", "Hbr", "Jk",
  "1P", "2P", "1J", "2J", "3J", "Jud", "Ap"
];

const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n).toLocaleString(state.uiLang === "pl" ? "pl-PL" : "en-US");
const t = (key) => I18N[state.uiLang][key] || key;
const bookName = (bIdx) => (state.uiLang === "pl" ? state.graph.books[bIdx].pl : state.graph.books[bIdx].en);
const bookShort = (bIdx) => (state.uiLang === "pl" ? (PL_BOOK_SHORT[bIdx] || state.graph.books[bIdx].osis) : state.graph.books[bIdx].osis);
const bookAuthor = (bIdx) => {
  const b = state.graph.books[bIdx];
  return state.uiLang === "pl" ? (b.author_pl || b.author) : (b.author_en || b.author);
};
const editionLabel = (ed) => (state.uiLang === "pl" ? (ed.label_pl || ed.label) : (ed.label_en || ed.label));
const verseKey = (b, c, v) => `${b}:${c}:${v}`;
const chapKey = (b, c) => `${b}:${c}`;
const formatYear = (y) => (y < 0 ? (state.uiLang === "pl" ? `${Math.abs(y)} p.n.e.` : `${Math.abs(y)} BC`) : (state.uiLang === "pl" ? `${y} n.e.` : `${y} AD`));

// Unicode diacritic + Hebrew niqqud/cantillation folding for universal search & diff
function foldText(str) {
  return String(str ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0591-\u05C7]/g, "")
    .replace(/ł/g, "l").replace(/Ł/g, "l")
    .replace(/ß/g, "ss")
    .toLowerCase();
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightFoldedMatch(rawText, foldedQuery) {
  if (!foldedQuery) return escapeHtml(rawText);
  const normChars = [];
  const rawMap = [];
  const src = String(rawText ?? "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    const f = foldText(ch);
    for (let k = 0; k < f.length; k++) {
      normChars.push(f[k]);
      rawMap.push(i);
    }
  }
  const folded = normChars.join("");
  let searchFrom = 0;
  const ranges = [];
  while (searchFrom < folded.length) {
    const pos = folded.indexOf(foldedQuery, searchFrom);
    if (pos === -1) break;
    let startRaw = rawMap[pos];
    const lastFoldIdx = pos + foldedQuery.length - 1;
    let endRaw = rawMap[lastFoldIdx] + 1;
    // Extend highlight to full word boundaries so Polish inflected forms (e.g. "miłością") don't split visually
    while (startRaw > 0 && /[\p{L}\p{N}\u0300-\u036f\u0591-\u05C7]/u.test(src[startRaw - 1])) startRaw--;
    while (endRaw < src.length && /[\p{L}\p{N}\u0300-\u036f\u0591-\u05C7]/u.test(src[endRaw])) endRaw++;
    if (ranges.length && startRaw <= ranges[ranges.length - 1][1]) {
      ranges[ranges.length - 1][1] = Math.max(ranges[ranges.length - 1][1], endRaw);
    } else {
      ranges.push([startRaw, endRaw]);
    }
    searchFrom = pos + Math.max(1, foldedQuery.length);
  }
  if (ranges.length === 0) return escapeHtml(src);
  let out = "", cursor = 0;
  for (const [s, e] of ranges) {
    out += escapeHtml(src.slice(cursor, s)) + `<mark>${escapeHtml(src.slice(s, e))}</mark>`;
    cursor = e;
  }
  out += escapeHtml(src.slice(cursor));
  return out;
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2500);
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
    showToast(ok ? okMsg : (state.uiLang === "pl" ? "Nie udało się skopiować." : "Could not copy."));
    return ok;
  } catch {
    showToast(state.uiLang === "pl" ? "Nie udało się skopiować." : "Could not copy.");
    return false;
  }
}

// ==================== THEME & CANVAS PALETTE ====================
function getCanvasPalette() {
  const isLight = state.theme === "light";
  return isLight ? {
    isLight: true,
    grid: "rgba(120,85,42,0.16)",
    divider: "rgba(140,82,10,0.55)",
    axisLabel: "#44403c",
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
    axisLabel: "#94a3b8",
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
  $("metaThemeColor")?.setAttribute("content", state.theme === "light" ? "#f6f1e7" : "#090d16");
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
    if (!$("searchResultsBox").classList.contains("hidden")) drawSearchHistogram();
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

// ==================== VERSIONED CACHE API & 5-EDITION LRU ====================
async function cleanupOldCaches(activeName) {
  if (!("caches" in window)) return;
  try {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith("biblia-data-") && k !== activeName)
        .map((k) => caches.delete(k))
    );
  } catch {}
}

function rememberEditionInHeap(code, data) {
  state.biblesCache[code] = data;
  state.biblesLruOrder = state.biblesLruOrder.filter((c) => c !== code);
  state.biblesLruOrder.push(code);
  const pinned = new Set([state.langPrimary, state.langSecondary, state.langTertiary].filter(Boolean));
  while (state.biblesLruOrder.length > MAX_BIBLES_IN_HEAP) {
    const idx = state.biblesLruOrder.findIndex((c) => !pinned.has(c));
    if (idx === -1) break;
    const evict = state.biblesLruOrder.splice(idx, 1)[0];
    delete state.biblesCache[evict];
    delete state.foldedCache[evict];
  }
}

async function fetchJsonCached(url, useCacheApi = false) {
  const verUrl = useCacheApi && state.dataVersion ? `${url}?v=${encodeURIComponent(state.dataVersion)}` : url;
  if (inflightFetches.has(verUrl)) return inflightFetches.get(verUrl);
  const cacheName = `biblia-data-${state.dataVersion || "v7"}`;
  const promise = (async () => {
    try {
      if (useCacheApi && "caches" in window) {
        try {
          const cache = await caches.open(cacheName);
          const cached = await cache.match(verUrl);
          if (cached && cached.ok) return await cached.json();
          const res = await fetch(verUrl);
          if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
          cache.put(verUrl, res.clone()).catch(() => {});
          return await res.json();
        } catch {}
      }
      const res = await fetch(verUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
      return await res.json();
    } finally {
      inflightFetches.delete(verUrl);
    }
  })();
  inflightFetches.set(verUrl, promise);
  return promise;
}

async function loadBibleEdition(code) {
  if (!code) return null;
  if (state.biblesCache[code]) {
    rememberEditionInHeap(code, state.biblesCache[code]);
    return state.biblesCache[code];
  }
  const data = await fetchJsonCached(`data/bibles/${code}.json`, true);
  rememberEditionInHeap(code, data);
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

function getOrBuildFoldedBible(code) {
  if (state.foldedCache[code]) return state.foldedCache[code];
  const bible = state.biblesCache[code];
  if (!bible) return null;
  const folded = bible.map((book) => book.map((ch) => ch.map((v) => foldText(v))));
  state.foldedCache[code] = folded;
  return folded;
}

// ==================== INITIALIZATION ====================
function buildVerseContextIndexes() {
  state.auditIndex.clear();
  state.hubIndex.clear();
  state.studyIndex.clear();
  state.translationAudit?.cases.forEach((c) => {
    state.auditIndex.set(verseKey(c.b, c.c, c.v), c);
  });
  state.graph?.top_hubs.forEach((h, i) => {
    state.hubIndex.set(verseKey(h.b, h.c, h.v), { ...h, rank: i + 1 });
  });
  state.extra?.study_paths.forEach((sp) => {
    sp.steps.forEach((st) => {
      state.studyIndex.set(verseKey(st.b, st.c, st.v), sp);
    });
  });
}

async function init() {
  applyTheme(state.theme, false);
  document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
  updateBookmarkBadge();
  syncHeaderHeight();
  if (typeof ResizeObserver !== "undefined" && $("topbar")) {
    new ResizeObserver(syncHeaderHeight).observe($("topbar"));
  }

  try {
    // Load bible_graph first so data_version gates all versioned Bible/xref cache entries
    const graph = await fetchJsonCached("data/bible_graph.json");
    state.graph = graph;
    state.dataVersion = graph.data_version || "v7";
    cleanupOldCaches(`biblia-data-${state.dataVersion}`);

    const [comp, editions, canon, audit, extra, rob, guides, lex] = await Promise.all([
      fetchJsonCached("data/comparison.json"),
      fetchJsonCached("data/editions.json"),
      fetchJsonCached("data/canon_test.json"),
      fetchJsonCached("data/translation_compare.json"),
      fetchJsonCached("data/extra_analytics.json"),
      fetchJsonCached("data/robustness.json"),
      fetchJsonCached("data/book_guides.json"),
      fetchJsonCached("data/orig_lexicon.json"),
    ]);
    state.comparison = comp;
    state.editions = editions;
    state.canonTest = canon;
    state.translationAudit = audit;
    state.extra = extra;
    state.robustness = rob;
    state.bookGuides = guides?.books || [];
    state.lexicon = lex?.terms || [];
    buildVerseContextIndexes();

    // Bind Arc min slider cleanly to stored minimum (no dead zone!)
    const minArc = graph.stats.min_arc_weight || 3;
    const arcSlider = $("arcMinSlider");
    if (arcSlider) {
      arcSlider.min = String(minArc);
      if (parseInt(arcSlider.value, 10) < minArc) arcSlider.value = String(minArc);
      $("arcMinVal").textContent = arcSlider.value;
    }

    const validEdCodes = new Set(editions.map((e) => e.code));
    if (!validEdCodes.has(state.langPrimary)) state.langPrimary = "pl_ubg";
    if (state.langSecondary && !validEdCodes.has(state.langSecondary)) state.langSecondary = "en_kjv";
    if (state.langTertiary && !validEdCodes.has(state.langTertiary)) state.langTertiary = "";

    const initialEd = state.uiLang === "en" ? "en_kjv" : "pl_ubg";
    await Promise.all([loadBibleEdition(initialEd), loadBookXrefs(0)]);
    const bgEd = initialEd === "pl_ubg" ? "en_kjv" : "pl_ubg";
    loadBibleEdition(bgEd).catch(() => {});

    $("loadingBanner").classList.add("hidden");

    setupDelegatedActions();
    setupNavigation();
    populateBookDropdowns();
    populateLanguageDropdowns();
    populateEntityQuickSelect();
    setupArcControls();
    setupNetworkControls();
    setupEntityControls();
    setupLexiconControls();
    setupReaderControls();
    setupCanonControls();
    setupAuditControls();
    setupOmnibox();
    setupPathfinder();
    setupQuiz();
    setupGlobalTooltips();

    applyUiLang();

    if (!handleHashRoute()) {
      await renderReaderChapter();
      await selectVerseInReader(1, false);
    }
    syncHeaderHeight();

    // Register lightweight offline shell Service Worker (ignore errors on file:// or private mode)
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  } catch (err) {
    const errMsg = state.uiLang === "pl"
      ? `Błąd ładowania danych: ${escapeHtml(err.message)}. Upewnij się, że strona działa przez serwer HTTP.`
      : `Failed to load data: ${escapeHtml(err.message)}. Make sure the app is served over HTTP.`;
    $("loadingBanner").innerHTML = `<span style="color:var(--neg)">${errMsg}</span>`;
    console.error(err);
  }
}

// ==================== CENTRALIZED EVENT DELEGATION (STRICT CSP — NO INLINE onclick) ====================
function setupDelegatedActions() {
  document.addEventListener("click", (e) => {
    const el = e.target.closest?.("[data-action]");
    if (!el) return;
    const action = el.getAttribute("data-action");
    if (action === "switch-tab") {
      switchTab(el.getAttribute("data-tab"));
    } else if (action === "switch-tab-close-help") {
      closeHelpModal();
      switchTab(el.getAttribute("data-tab"));
    } else if (action === "open-help") {
      openHelpModal();
    } else if (action === "close-help") {
      closeHelpModal();
    } else if (action === "open-omnibox") {
      openOmnibox();
    } else if (action === "jump-reader") {
      const b = parseInt(el.getAttribute("data-b"), 10);
      const c = parseInt(el.getAttribute("data-c") || "1", 10);
      const v = parseInt(el.getAttribute("data-v") || "1", 10);
      const push = el.getAttribute("data-trail") !== "0";
      closeOmnibox();
      closeXrefSheet();
      jumpToReader(b, c, v, push);
    } else if (action === "jump-reader-orig") {
      const b = parseInt(el.getAttribute("data-b"), 10);
      const c = parseInt(el.getAttribute("data-c") || "1", 10);
      const v = parseInt(el.getAttribute("data-v") || "1", 10);
      if (state.langPrimary !== "orig_he_grc" && state.langSecondary !== "orig_he_grc" && state.langTertiary !== "orig_he_grc") {
        if (!state.langSecondary) state.langSecondary = "orig_he_grc";
        else state.langTertiary = "orig_he_grc";
        saveReaderLangs();
        populateLanguageDropdowns();
        syncPresetChips();
      }
      closeOmnibox();
      closeXrefSheet();
      jumpToReader(b, c, v, true);
    } else if (action === "open-lexicon-term") {
      const strong = el.getAttribute("data-strong") || "";
      closeOmnibox();
      state.lexFilter = "all";
      state.lexQuery = foldText(strong);
      switchTab("entities");
      if ($("lexSearchInput")) $("lexSearchInput").value = strong;
      document.querySelectorAll("#lexFilterChips .chip").forEach((c) => {
        const isOn = c.getAttribute("data-lex") === "all";
        c.classList.toggle("active", isOn);
        c.setAttribute("aria-pressed", String(isOn));
      });
      renderLexiconGrid();
      setTimeout(() => $("lexiconGrid")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
    } else if (action === "open-book-guide") {
      const b = parseInt(el.getAttribute("data-b"), 10);
      closeOmnibox();
      state.bookGuideOpen = true;
      jumpToReader(b, 1, 1, false).then(() => {
        $("readerBookGuide")?.classList.remove("hidden");
        $("toggleBookGuideBtn")?.setAttribute("aria-expanded", "true");
      });
    } else if (action === "select-verse") {
      const v = parseInt(el.getAttribute("data-verse"), 10);
      selectVerseInReader(v);
      if (window.innerWidth <= 1020) updateMobileXrefBar();
    } else if (action === "net-select") {
      const b = parseInt(el.getAttribute("data-b"), 10);
      state.netSelectedBook = b;
      if ($("netBookSelect")) $("netBookSelect").value = String(b);
      drawNetworkView();
      renderNetworkSidebar(b);
    } else if (action === "ent-select") {
      const idx = parseInt(el.getAttribute("data-idx"), 10);
      state.entSelectedIdx = idx;
      if ($("entityQuickSelect")) $("entityQuickSelect").value = String(idx);
      drawEntityGraph();
      renderEntitySidebar(idx);
    } else if (action === "open-audit-case") {
      e.stopPropagation();
      const q = el.getAttribute("data-q") || "";
      state.auditGroup = "all";
      state.auditVerdict = "all";
      state.auditQuery = foldText(q);
      if ($("auditSearchInput")) $("auditSearchInput").value = q;
      switchTab("audit");
      renderTranslationAudit();
    } else if (action === "open-hubs-tab") {
      e.stopPropagation();
      switchTab("hubs");
    } else if (action === "reset-audit") {
      state.auditGroup = "all";
      state.auditVerdict = "all";
      state.auditQuery = "";
      if ($("auditSearchInput")) $("auditSearchInput").value = "";
      document.querySelectorAll("#auditFilterChips .chip").forEach((c) => {
        const isOn = c.getAttribute("data-group") === "all";
        c.classList.toggle("active", isOn);
        c.setAttribute("aria-pressed", String(isOn));
      });
      document.querySelectorAll("#auditVerdictChips .chip").forEach((c) => {
        const isOn = c.getAttribute("data-verdict") === "all";
        c.classList.toggle("active", isOn);
        c.setAttribute("aria-pressed", String(isOn));
      });
      renderTranslationAudit();
    } else if (action === "reset-xfilter") {
      state.xrefFilter = "all";
      state.xrefInnerQuery = "";
      if ($("xrefInnerFilter")) $("xrefInnerFilter").value = "";
      document.querySelectorAll("#xrefFilterChips .chip").forEach((c) => {
        const isOn = c.getAttribute("data-xfilter") === "all";
        c.classList.toggle("active", isOn);
        c.setAttribute("aria-pressed", String(isOn));
      });
      selectVerseInReader(state.readerSelectedVerse, false);
    } else if (action === "xref-show-all") {
      state.xrefShowAll = true;
      selectVerseInReader(state.readerSelectedVerse, false);
    } else if (action === "search-filter-book") {
      const b = parseInt(el.getAttribute("data-b"), 10);
      state.searchState.bookFilter = state.searchState.bookFilter === b ? -1 : b;
      state.searchState.shown = 40;
      renderSearchResultsView();
    } else if (action === "omni-term") {
      const q = el.getAttribute("data-q") || "";
      closeOmnibox();
      switchTab("reader");
      $("bibleSearchInput").value = q;
      $("bibleSearchBtn").click();
    } else if (action === "omni-glossary") {
      closeOmnibox();
      openHelpModal();
      $("helpTabGlossary").click();
    } else if (action === "quiz-answer") {
      handleQuizAnswer(parseInt(el.getAttribute("data-b"), 10), el);
    } else if (action === "quiz-next") {
      renderNextQuizQuestion();
    } else if (action === "open-entity") {
      const idx = parseInt(el.getAttribute("data-idx"), 10);
      closeOmnibox();
      state.entSelectedIdx = idx;
      switchTab("entities");
      if ($("entityQuickSelect")) $("entityQuickSelect").value = String(idx);
      setTimeout(() => { drawEntityGraph(); renderEntitySidebar(idx); }, 25);
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el && el.getAttribute?.("data-action") === "toggle-study-step") {
      toggleStudyStep(el.getAttribute("data-sid"), el.checked);
    }
  });
}

// ==================== LANGUAGE, NAVIGATION & ROUTING ====================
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

  const setAttr = (id, attr, key) => { const el = $(id); if (el) el.setAttribute(attr, t(key)); };
  setAttr("brandHome", "title", "ariaBrand");
  setAttr("omniboxBtn", "title", "ariaOmnibox");
  setAttr("omniboxBtn", "aria-label", "ariaOmnibox");
  setAttr("themeBtn", "title", "ariaTheme");
  setAttr("themeBtn", "aria-label", "ariaTheme");
  setAttr("helpBtn", "aria-label", "ariaHelp");
  setAttr("helpBtn", "title", "ariaHelp");
  setAttr("langSwitchGroup", "aria-label", "ariaLangSwitch");
  setAttr("returnDismissBtn", "title", "ariaReturnDismiss");
  setAttr("returnDismissBtn", "aria-label", "ariaReturnDismiss");
  setAttr("mainNav", "aria-label", "ariaMainNav");
  setAttr("subnavBar", "aria-label", "ariaSubNav");
  setAttr("searchScopeSelect", "aria-label", "ariaSearchScope");
  setAttr("readerBook", "aria-label", "ariaBookSelect");
  setAttr("netBookSelect", "aria-label", "ariaBookSelect");
  setAttr("canonBookSelect", "aria-label", "ariaCanonSelect");
  setAttr("readerChapter", "aria-label", "ariaChapSelect");
  setAttr("prevChapBtn", "title", "ariaPrevChap");
  setAttr("prevChapBtn", "aria-label", "ariaPrevChap");
  setAttr("nextChapBtn", "title", "ariaNextChap");
  setAttr("nextChapBtn", "aria-label", "ariaNextChap");
  setAttr("fontSizeGroup", "aria-label", "ariaFontGroup");
  setAttr("fontDecBtn", "title", "ariaFontDec");
  setAttr("fontDecBtn", "aria-label", "ariaFontDec");
  setAttr("fontIncBtn", "title", "ariaFontInc");
  setAttr("fontIncBtn", "aria-label", "ariaFontInc");
  setAttr("toggleNotesDrawerBtn", "title", "ariaBookmarksDrawer");
  setAttr("toggleNotesDrawerBtn", "aria-label", "ariaBookmarksDrawer");
  setAttr("diffModeLabel", "title", "titleDiffMode");
  setAttr("closeNotesBtn", "aria-label", "ariaCloseNotes");
  setAttr("closeSearchBtn", "aria-label", "ariaCloseSearch");
  setAttr("markReadBtn", "title", "ariaMarkRead");
  setAttr("closeXrefSheetBtn", "aria-label", "ariaCloseXref");
  setAttr("closeHelpBtn", "aria-label", "helpClose");
  setAttr("closeOmniboxBtn", "aria-label", "ariaCloseOmnibox");
  setAttr("pfBookA", "aria-label", "ariaPfBookA");
  setAttr("pfChapA", "aria-label", "ariaPfChapA");
  setAttr("pfBookB", "aria-label", "ariaPfBookB");
  setAttr("pfChapB", "aria-label", "ariaPfChapB");
  setAttr("arcCanvas", "aria-label", "ariaArcCanvas");
  setAttr("networkCanvas", "aria-label", "ariaNetCanvas");
  setAttr("entityCanvas", "aria-label", "ariaEntCanvas");
  setAttr("entSparkCanvas", "aria-label", "ariaSparkCanvas");
  setAttr("canonMapCanvas", "aria-label", "ariaCanonCanvas");
  setAttr("searchHistCanvas", "aria-label", "ariaSearchHistCanvas");
  Object.entries(TAB_LABELS).forEach(([tk, lk]) => setAttr(`tab-${tk}`, "aria-label", lk));

  const plBtn = $("langBtnPl"), enBtn = $("langBtnEn");
  if (plBtn && enBtn) {
    plBtn.classList.toggle("active", state.uiLang === "pl");
    plBtn.setAttribute("aria-pressed", String(state.uiLang === "pl"));
    enBtn.classList.toggle("active", state.uiLang === "en");
    enBtn.setAttribute("aria-pressed", String(state.uiLang === "en"));
  }
  syncSearchPlaceholder();
  $("auditSearchInput").placeholder = state.uiLang === "pl" ? "Filtruj (np. Jana, Izajasz, Bóg)..." : "Filter (e.g. John, Isaiah, God)...";
  $("verseNoteInput").placeholder = state.uiLang === "pl" ? "Twoja notatka do tego wersetu..." : "Your personal note on this verse...";
  if ($("xrefInnerFilter")) $("xrefInnerFilter").placeholder = state.uiLang === "pl" ? "Filtruj odsyłacze..." : "Filter cross-refs...";
  if ($("lexSearchInput")) $("lexSearchInput").placeholder = state.uiLang === "pl" ? "Szukaj słowa (np. chesed, logos, H2617)..." : "Search term (e.g. chesed, logos, H2617)...";
  if ($("omniboxInput")) $("omniboxInput").placeholder = state.uiLang === "pl"
    ? "Wpisz werset (J 3:16), słowo (przymierze), motyw lub przypadek audytu..."
    : "Type a verse (John 3:16), word (covenant), motif or audit case...";

  if (state.graph) {
    updateDynamicCounts();
    renderNavChrome();
    populateLanguageDropdowns();
    syncPresetChips();
    updateLangsSummary();
    renderHome();
    renderHelpModal();
    renderKPIs();
    renderTopoStats();
    populateBookDropdowns();
    populateEntityQuickSelect();
    populateCanonBookSelect();
    drawArcDiagram();
    renderArcBookDetails(state.arcSelectedBook);
    drawNetworkView();
    renderNetworkSidebar(state.netSelectedBook);
    drawEntityGraph();
    renderEntitySidebar(state.entSelectedIdx);
    renderLexiconGrid();
    renderReaderChapter();
    selectVerseInReader(state.readerSelectedVerse, false);
    renderComparison();
    renderCanonTest();
    renderTranslationAudit();
    renderStudyPaths();
    renderCurrentQuizQuestion();
    renderHubsAndProphecies();
    renderReadingTracker();
    renderMethodology();
    hydrateTips();
    syncHeaderHeight();
  }
}

function syncSearchPlaceholder() {
  const inp = $("bibleSearchInput");
  if (!inp) return;
  const compact = window.innerWidth <= 440;
  inp.placeholder = state.uiLang === "pl"
    ? (compact ? "Werset / słowo (J 3:16)..." : "Werset lub słowo (np. J 3:16)...")
    : (compact ? "Search (e.g. Jn 3:16)..." : "Verse or word (e.g. Jn 3:16)...");
}

function updateDynamicCounts() {
  const isPl = state.uiLang === "pl";
  if (state.extra && $("entChipAll")) {
    $("entChipAll").textContent = `${t("catAll")} (${state.extra.entities.length})`;
  }
  if (state.translationAudit) {
    const cs = state.translationAudit.cases;
    const cnt = (v) => cs.filter((c) => c.verdict === v).length;
    if ($("auditGrpAll")) $("auditGrpAll").textContent = `${isPl ? "Wszystkie" : "All"} (${cs.length})`;
    if ($("auditVerAll")) $("auditVerAll").textContent = `${t("verdictAll")} (${cs.length})`;
    if ($("auditVerDist")) $("auditVerDist").textContent = `${t("verdictDistinctive")} (${cnt("distinctive")})`;
    if ($("auditVerDeb")) $("auditVerDeb").textContent = `${t("verdictDebated")} (${cnt("debated")})`;
    if ($("auditVerAgr")) $("auditVerAgr").textContent = `${t("verdictAgrees")} (${cnt("agrees")})`;
  }
}

const CATEGORIES = {
  home: { pl: "Start", en: "Home", tabs: ["start"] },
  overview: { pl: "1. Cały obraz", en: "1. Big Picture", tabs: ["arc", "network", "entities"] },
  evidence: { pl: "2. Badania i dowody", en: "2. Evidence & Tests", tabs: ["compare", "canon", "method"] },
  study: { pl: "3. Tekst i studium", en: "3. Text & Study", tabs: ["reader", "audit", "hubs"] },
};
const FLOW_ORDER = ["start", "arc", "network", "entities", "compare", "canon", "method", "reader", "audit", "hubs"];
const TAB_TO_CAT = {};
Object.entries(CATEGORIES).forEach(([ck, c]) => c.tabs.forEach((tk) => { TAB_TO_CAT[tk] = ck; }));
const TAB_LABELS = {
  start: "tabStart", arc: "tabArc", network: "tabNetwork", entities: "tabEntities",
  compare: "tabCompare", canon: "tabCanon", method: "tabMethod",
  reader: "tabReader", audit: "tabAudit", hubs: "tabHubs",
};

function handleHashRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return false;
  const parts = hash.split("/");
  const validTabs = Object.keys(TAB_LABELS);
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

function setBackgroundInert(isInert) {
  ["topbar", "mainContent", "siteFooter"].forEach((id) => {
    const el = $(id);
    if (el) el.inert = isInert;
  });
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

  const switchHelpTab = (tab) => {
    const isAbout = tab === "about";
    $("helpTabAbout").classList.toggle("active", isAbout);
    $("helpTabAbout").setAttribute("aria-selected", String(isAbout));
    $("helpTabGlossary").classList.toggle("active", !isAbout);
    $("helpTabGlossary").setAttribute("aria-selected", String(!isAbout));
    $("helpGrid").classList.toggle("hidden", !isAbout);
    $("helpGlossaryGrid").classList.toggle("hidden", isAbout);
  };
  $("helpTabAbout").addEventListener("click", () => switchHelpTab("about"));
  $("helpTabGlossary").addEventListener("click", () => switchHelpTab("glossary"));
  $("helpModal").addEventListener("click", (e) => { if (e.target.id === "helpModal") closeHelpModal(); });

  // Global keyboard shortcuts, arrow navigation inside tablists, focus traps
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("omniboxModal").classList.contains("hidden")) openOmnibox();
      else closeOmnibox();
      return;
    }
    if (e.key === "Escape") {
      if (!$("omniboxModal").classList.contains("hidden")) { closeOmnibox(); return; }
      if (!$("helpModal").classList.contains("hidden")) { closeHelpModal(); return; }
      if ($("xrefPanel")?.classList.contains("sheet-open")) { closeXrefSheet(); return; }
      if (!$("searchResultsBox").classList.contains("hidden")) $("searchResultsBox").classList.add("hidden");
      if (!$("notesDrawer").classList.contains("hidden")) $("notesDrawer").classList.add("hidden");
      return;
    }
    // Focus trap inside active modal or open mobile bottom-sheet
    const activeModal = !$("omniboxModal").classList.contains("hidden")
      ? $("omniboxModal")
      : (!$("helpModal").classList.contains("hidden")
        ? $("helpModal")
        : ($("xrefPanel")?.classList.contains("sheet-open") ? $("xrefPanel") : null));
    if (e.key === "Tab" && activeModal) {
      const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'))
        .filter((el) => el.offsetParent !== null);
      if (focusables.length > 0) {
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    // Arrow keys inside role="tablist"
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && document.activeElement?.getAttribute("role") === "tab") {
      const list = document.activeElement.closest('[role="tablist"]');
      if (list) {
        const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
        const cur = tabs.indexOf(document.activeElement);
        if (cur >= 0 && tabs.length > 1) {
          e.preventDefault();
          const next = tabs[(cur + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
          next.focus();
          next.click();
          return;
        }
      }
    }
    // Enter/Space activates [role="button"][tabindex="0"] non-button elements
    if ((e.key === "Enter" || e.key === " ") && document.activeElement?.getAttribute("role") === "button" && document.activeElement.tagName !== "BUTTON") {
      e.preventDefault();
      document.activeElement.click();
      return;
    }
    // Reader & global "/" shortcuts
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "/") {
      e.preventDefault();
      if (state.activeTab === "reader") $("bibleSearchInput").focus();
      else openOmnibox();
      return;
    }
    if (state.activeTab === "reader") {
      if (e.key === "ArrowLeft") $("prevChapBtn").click();
      if (e.key === "ArrowRight") $("nextChapBtn").click();
    }
  });

  $("langBtnPl").addEventListener("click", () => { if (state.uiLang !== "pl") { state.uiLang = "pl"; applyUiLang(); } });
  $("langBtnEn").addEventListener("click", () => { if (state.uiLang !== "en") { state.uiLang = "en"; applyUiLang(); } });
  window.addEventListener("resize", () => {
    syncHeaderHeight();
    syncSearchPlaceholder();
    if (window.innerWidth > 1020 && $("xrefPanel")?.classList.contains("sheet-open")) closeXrefSheet();
    if (state.activeTab === "arc") drawArcDiagram();
    if (state.activeTab === "network") drawNetworkView();
    if (state.activeTab === "entities") drawEntityGraph();
    if (state.activeTab === "canon") drawCanonMap();
  });
}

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
      <button type="button" role="tab" aria-selected="${tk === state.activeTab ? "true" : "false"}" aria-controls="tab-${tk}" class="subnav-tab ${tk === state.activeTab ? "active" : ""}" data-action="switch-tab" data-tab="${tk}">
        ${escapeHtml(t(TAB_LABELS[tk]))}
      </button>`).join("");
  }
  renderReturnBar();
  renderFlowBar();
  syncHeaderHeight();
}

function renderReturnBar() {
  const bar = $("returnBar");
  if (!bar) return;
  if (state.navOriginStack.length === 0) { bar.classList.add("hidden"); return; }
  const top = state.navOriginStack[state.navOriginStack.length - 1];
  bar.classList.remove("hidden");
  const dynLabel = (top.tab && state.graph && typeof top.b === "number")
    ? `${t(TAB_LABELS[top.tab])} (${bookName(top.b)} ${top.c}:${top.v})`
    : top.label;
  $("returnBackBtn").textContent = state.uiLang === "pl" ? `← Wróć do: ${dynLabel}` : `← Back to: ${dynLabel}`;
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
  if (state.activeTab === "start" || idx === -1) { bar.classList.add("hidden"); return; }
  const isPl = state.uiLang === "pl";
  const prevKey = idx > 0 ? FLOW_ORDER[idx - 1] : null;
  const nextKey = idx < FLOW_ORDER.length - 1 ? FLOW_ORDER[idx + 1] : null;
  const catLabel = (tk) => (isPl ? CATEGORIES[TAB_TO_CAT[tk]].pl : CATEGORIES[TAB_TO_CAT[tk]].en);
  bar.classList.remove("hidden");
  bar.innerHTML = `
    ${prevKey ? `<button type="button" class="flow-btn prev" data-action="switch-tab" data-tab="${prevKey}">
      <small>← ${isPl ? "Poprzedni krok" : "Previous"} · ${escapeHtml(catLabel(prevKey))}</small>
      <strong>${escapeHtml(t(TAB_LABELS[prevKey]))}</strong>
    </button>` : `<div></div>`}
    ${nextKey ? `<button type="button" class="flow-btn next" data-action="switch-tab" data-tab="${nextKey}">
      <small>${isPl ? "Następny krok" : "Next"} · ${escapeHtml(catLabel(nextKey))} →</small>
      <strong>${escapeHtml(t(TAB_LABELS[nextKey]))}</strong>
    </button>` : `<button type="button" class="flow-btn next" data-action="switch-tab" data-tab="start">
      <small>${isPl ? "Zakończono trasę" : "End of tour"} →</small>
      <strong>${isPl ? "Wróć na Start" : "Back to Home"}</strong>
    </button>`}
  `;
}

function switchTab(tabName, updateHash = true, clearOrigin = true) {
  if (clearOrigin && tabName !== state.activeTab) state.navOriginStack = [];
  closeXrefSheet();
  state.activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
  renderNavChrome();
  updateMobileXrefBar();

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
  if (tabName === "hubs") renderReadingTracker();
}

async function jumpToReader(bIdx, chap = 1, verse = 1, pushTrail = true) {
  if (state.activeTab !== "reader") {
    const originTab = state.activeTab;
    const originLabel = `${t(TAB_LABELS[originTab])} (${bookName(bIdx)} ${chap}:${verse})`;
    state.navOriginStack.push({ tab: originTab, b: bIdx, c: chap, v: verse, label: originLabel, scrollY: window.scrollY });
  } else if (pushTrail) {
    const prev = [state.readerBook, state.readerChap, state.readerSelectedVerse];
    if (prev[0] !== bIdx || prev[1] !== chap || prev[2] !== verse) {
      state.readerTrail = [...state.readerTrail.slice(-7), prev];
    }
  }
  state.readerBook = bIdx;
  state.readerChap = chap;
  state.readerSelectedVerse = verse;
  state.xrefShowAll = false;
  state.lastRead = { b: bIdx, c: chap, v: verse, ts: Date.now() };
  writeStorage(STORAGE_KEYS.lastRead, state.lastRead);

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
  $("kpiGrid").innerHTML = items.map((k) => `<div class="kpi-card"><div class="kpi-value">${k.val}</div><div class="kpi-label">${escapeHtml(k.lbl)}</div></div>`).join("");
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
  $("topoStats").innerHTML = rows.map(([v, l, tk]) => `<div class="mini-stat"><strong>${v}</strong><span data-tip="${tk}">${escapeHtml(l)}</span></div>`).join("");
}

function populateBookDropdowns() {
  const prevArc = $("arcBookSelect").value;
  const opts = state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${escapeHtml(bookName(b.id))} (${b.testament === "OT" ? t("ot") : t("nt")})</option>`).join("");
  $("arcBookSelect").innerHTML = `<option value="-1">${escapeHtml(t("optAllBooks"))}</option>` + opts;
  if (prevArc) $("arcBookSelect").value = prevArc;
  if ($("netBookSelect")) {
    $("netBookSelect").innerHTML = opts;
    $("netBookSelect").value = String(state.netSelectedBook);
  }
  $("readerBook").innerHTML = state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${escapeHtml(bookName(b.id))}</option>`).join("");
  $("readerBook").value = String(state.readerBook);
  populateChapterDropdown(state.readerBook, state.readerChap);
  if ($("pfBookA")) {
    const pa = $("pfBookA").value || "0", pb = $("pfBookB").value || "65";
    const pfOpts = state.graph.books.map((b) => `<option value="${b.id}">${b.id + 1}. ${escapeHtml(bookName(b.id))}</option>`).join("");
    $("pfBookA").innerHTML = pfOpts;
    $("pfBookB").innerHTML = pfOpts;
    $("pfBookA").value = pa;
    $("pfBookB").value = pb;
    populatePfChapSelect("pfChapA", parseInt(pa, 10), parseInt($("pfChapA")?.value || "1", 10));
    populatePfChapSelect("pfChapB", parseInt(pb, 10), parseInt($("pfChapB")?.value || "1", 10));
  }
}

function populatePfChapSelect(selectId, bIdx, selectedChap = 1) {
  const sel = $(selectId);
  if (!sel || !state.graph.books[bIdx]) return;
  const n = state.graph.books[bIdx].chapters;
  const prefix = state.uiLang === "pl" ? "Rozdz." : "Ch.";
  const clamped = Math.max(1, Math.min(n, selectedChap || 1));
  let html = "";
  for (let i = 1; i <= n; i++) html += `<option value="${i}">${prefix} ${i}</option>`;
  sel.innerHTML = html;
  sel.value = String(clamped);
}

function populateChapterDropdown(bIdx, selectedChap = 1) {
  const n = state.graph.books[bIdx].chapters;
  const label = state.uiLang === "pl" ? "Rozdz." : "Ch.";
  let html = "";
  for (let i = 1; i <= n; i++) html += `<option value="${i}">${label} ${i}</option>`;
  $("readerChapter").innerHTML = html;
  $("readerChapter").value = String(selectedChap);
}

function populateLanguageDropdowns() {
  const opts = state.editions.map((e) => `<option value="${e.code}">${escapeHtml(editionLabel(e))}</option>`).join("");
  $("langPrimary").innerHTML = opts;
  $("langSecondary").innerHTML = `<option value="">${escapeHtml(t("noneOpt"))}</option>` + opts;
  $("langTertiary").innerHTML = `<option value="">${escapeHtml(t("noneOpt"))}</option>` + opts;
  $("langPrimary").value = state.langPrimary;
  $("langSecondary").value = state.langSecondary;
  $("langTertiary").value = state.langTertiary;
}

function updateLangsSummary() {
  const map = Object.fromEntries(state.editions.map((e) => [e.code, e.lang]));
  const active = [state.langPrimary, state.langSecondary, state.langTertiary].filter(Boolean).map((c) => map[c] || c);
  const label = state.uiLang === "pl" ? "Wydania" : "Editions";
  if ($("langsSummaryText")) $("langsSummaryText").textContent = `${label}: ${active.join(" + ")}`;
}

function saveReaderLangs() {
  writeStorage(STORAGE_KEYS.readerLangs, { p: state.langPrimary, s: state.langSecondary, t: state.langTertiary });
  updateLangsSummary();
}

function syncPresetChips() {
  let activePreset = "";
  if (state.langPrimary === "pl_ubg" && state.langSecondary === "en_kjv" && !state.langTertiary && !state.diffMode) activePreset = "pl_en";
  else if (state.langPrimary === "pl_ubg" && state.langSecondary === "orig_he_grc" && !state.langTertiary && !state.diffMode) activePreset = "pl_orig";
  else if (state.langPrimary === "pl_ubg" && state.langSecondary === "en_kjv" && state.langTertiary === "orig_he_grc" && !state.diffMode) activePreset = "pl_en_orig";
  else if (state.langPrimary === "en_kjv" && state.langSecondary === "en_ylt98" && !state.langTertiary && state.diffMode) activePreset = "kjv_ylt";
  document.querySelectorAll("#readerPresets .chip").forEach((btn) => {
    const m = btn.getAttribute("data-preset") === activePreset;
    btn.classList.toggle("active", m);
    btn.setAttribute("aria-pressed", String(m));
  });
}

// ==================== TAB 1: ARC DIAGRAM, TIMELINE & 1-CLICK LENSES ====================
let arcLensMode = null; // null | "gen_rev" | "isa_nt" | "ps_nt" | "heb_ot"

function setupArcControls() {
  $("arcModeCanon").addEventListener("click", () => {
    state.arcMode = "canon";
    $("arcModeCanon").classList.add("active");
    $("arcModeCanon").setAttribute("aria-pressed", "true");
    $("arcModeTimeline").classList.remove("active");
    $("arcModeTimeline").setAttribute("aria-pressed", "false");
    drawArcDiagram();
  });
  $("arcModeTimeline").addEventListener("click", () => {
    state.arcMode = "timeline";
    $("arcModeTimeline").classList.add("active");
    $("arcModeTimeline").setAttribute("aria-pressed", "true");
    $("arcModeCanon").classList.remove("active");
    $("arcModeCanon").setAttribute("aria-pressed", "false");
    drawArcDiagram();
  });
  $("arcFilter").addEventListener("change", () => { arcLensMode = null; drawArcDiagram(); });
  $("arcBookSelect").addEventListener("change", (e) => {
    arcLensMode = null;
    state.arcSelectedBook = parseInt(e.target.value, 10);
    drawArcDiagram();
    renderArcBookDetails(state.arcSelectedBook);
  });
  $("arcMinSlider").addEventListener("input", (e) => {
    $("arcMinVal").textContent = e.target.value;
    drawArcDiagram();
  });

  // Curated 1-click Lenses
  document.querySelectorAll("#arcLenses .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#arcLenses .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      const lens = btn.getAttribute("data-lens");
      arcLensMode = null;
      if (lens === "all") {
        $("arcFilter").value = "all"; state.arcSelectedBook = -1; $("arcMinSlider").value = "3";
      } else if (lens === "ot_nt") {
        $("arcFilter").value = "ot_nt"; state.arcSelectedBook = -1; $("arcMinSlider").value = "3";
      } else if (lens === "gen_rev") {
        arcLensMode = "gen_rev"; $("arcFilter").value = "ot_nt"; state.arcSelectedBook = -1; $("arcMinSlider").value = "3";
      } else if (lens === "isa_nt") {
        $("arcFilter").value = "ot_nt"; state.arcSelectedBook = 22; $("arcMinSlider").value = "3";
      } else if (lens === "ps_nt") {
        $("arcFilter").value = "ot_nt"; state.arcSelectedBook = 18; $("arcMinSlider").value = "3";
      } else if (lens === "heb_ot") {
        $("arcFilter").value = "ot_nt"; state.arcSelectedBook = 57; $("arcMinSlider").value = "3";
      }
      $("arcBookSelect").value = String(state.arcSelectedBook);
      $("arcMinVal").textContent = $("arcMinSlider").value;
      drawArcDiagram();
      renderArcBookDetails(state.arcSelectedBook);
    });
  });

  const canvas = $("arcCanvas");
  const tooltip = $("arcTooltip");
  const pickArcBook = (x, usableW, padX) => {
    if (state.arcMode === "canon") {
      const chapIdx = Math.floor(((x - padX) / usableW) * state.graph.stats.total_chapters);
      if (chapIdx >= 0 && chapIdx < state.graph.stats.total_chapters) {
        const b = findBookByChapOffset(chapIdx);
        return { book: b, extraLine: ` · ${chapIdx - b.chap_offset + 1}` };
      }
      return { book: null, extraLine: "" };
    }
    const year = -1850 + ((x - padX) / usableW) * 2000;
    let best = null, bestD = 90;
    for (const b of state.graph.books) {
      const d = Math.abs(b.year - year);
      if (d < bestD) { bestD = d; best = b; }
    }
    return { book: best, extraLine: "" };
  };

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const { book, extraLine } = pickArcBook(x, rect.width - 56, 28);
    if (book) {
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(x + 14, rect.width - 250)) + "px";
      tooltip.style.top = Math.max(8, e.clientY - rect.top - 60) + "px";
      tooltip.innerHTML = `<strong class="tip-title">${escapeHtml(bookName(book.id))}${escapeHtml(extraLine)}</strong><br/><span class="tip-sub">${escapeHtml(bookAuthor(book.id))} · ${formatYear(book.year)}</span>`;
    } else tooltip.classList.add("hidden");
  });
  canvas.addEventListener("pointerleave", () => tooltip.classList.add("hidden"));
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const { book } = pickArcBook(e.clientX - rect.left, rect.width - 56, 28);
    if (book) {
      arcLensMode = null;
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
  const isNarrow = W < 520;
  const padX = isNarrow ? 18 : 28;
  const baseY = H - 56;
  const usableW = W - padX * 2;
  const filter = $("arcFilter").value;
  const minStrength = parseInt($("arcMinSlider").value, 10);
  const selBook = state.arcSelectedBook;
  const books = state.graph.books;
  const mat = state.graph.book_matrix;
  let drawn = 0;

  if (state.arcMode === "timeline") {
    const yearToX = (y) => padX + ((y + 1850) / 2000) * usableW;
    ctx.strokeStyle = pal.grid;
    ctx.fillStyle = pal.axisLabel;
    ctx.font = isNarrow ? "9.5px Inter, sans-serif" : "10px Inter, sans-serif";
    ctx.textAlign = "center";
    // R-03: 4 clean non-overlapping ticks on mobile instead of 8 colliding ticks
    const ticks = isNarrow ? [-1800, -1000, -400, 100] : [-1800, -1500, -1200, -900, -600, -300, 0, 100];
    for (const yr of ticks) {
      const gx = yearToX(yr);
      ctx.beginPath(); ctx.moveTo(gx, 14); ctx.lineTo(gx, baseY); ctx.stroke();
      ctx.fillText(yr === 0 ? "0" : formatYear(yr), gx, baseY + 42);
    }

    for (let i = 0; i < 66; i++) {
      for (let j = i + 1; j < 66; j++) {
        const cnt = mat[i][j];
        if (cnt < Math.max(minStrength * 4, 12)) continue;
        if (arcLensMode === "gen_rev" && !(i === 0 && j === 65)) continue;
        if (selBook >= 0 && i !== selBook && j !== selBook) continue;
        const isCross = books[i].testament !== books[j].testament;
        if (filter === "ot_nt" && !isCross) continue;
        if (filter === "ot" && (books[i].testament !== "OT" || books[j].testament !== "OT")) continue;
        if (filter === "nt" && (books[i].testament !== "NT" || books[j].testament !== "NT")) continue;

        const x1 = yearToX(books[i].year), x2 = yearToX(books[j].year);
        const midX = (x1 + x2) / 2;
        const rx = Math.max(Math.abs(x2 - x1) / 2, 3);
        const ry = Math.min(rx * (isNarrow ? 1.45 : 0.78), baseY - 18);
        const span = Math.abs(books[i].year - books[j].year);
        let color;
        if (isCross) color = `rgba(168,85,247,${Math.min(0.15 + cnt / 800, 0.65)})`;
        else if (span < 250) color = `rgba(245,158,11,${Math.min(0.16 + cnt / 800, 0.58)})`;
        else if (span < 700) color = `rgba(16,185,129,${Math.min(0.16 + cnt / 800, 0.58)})`;
        else color = `rgba(56,189,248,${Math.min(0.18 + cnt / 800, 0.62)})`;
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.min(0.75 + cnt / 220, 2.8);
        ctx.ellipse(midX, baseY, rx, ry, 0, Math.PI, 0, false);
        ctx.stroke();
        drawn++;
      }
    }

    const keyLabels = isNarrow
      ? { 0: [0, 21], 18: [0, 21], 22: [0, 21], 39: [-9, 20], 65: [3, 30] }
      : { 0: [0, 23], 17: [0, 23], 18: [0, 23], 22: [-14, 23], 26: [16, 23], 38: [0, 23], 39: [-14, 23], 65: [14, 23] };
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
        const [ox, oy] = keyLabels[idx] || [0, 22];
        ctx.fillStyle = isSel ? pal.labelSel : pal.label;
        ctx.font = isSel ? "bold 10px Inter, sans-serif" : "9px Inter, sans-serif";
        ctx.fillText(bookShort(idx), bx + ox, baseY + oy);
      }
    });
    $("arcCountLabel").textContent = state.uiLang === "pl" ? `Oś czasu: ${fmt(drawn)} połączeń między księgami` : `Timeline: ${fmt(drawn)} book-to-book arcs`;
    return;
  }

  // Canonical Arc Diagram (1,189 chapters)
  const totalChaps = state.graph.stats.total_chapters;
  const ntStartChap = books[39].chap_offset;
  const genEnd = books[0].chap_offset + books[0].chapters - 1;
  const revStart = books[65].chap_offset;
  const selRange = selBook >= 0 ? [books[selBook].chap_offset, books[selBook].chap_offset + books[selBook].chapters - 1] : null;
  const chapX = (c) => padX + (c / totalChaps) * usableW;

  const arcs = state.graph.arcs;
  for (let i = 0; i < arcs.length; i++) {
    const [c1, c2, cnt] = arcs[i];
    if (cnt < minStrength) continue;
    const isOT1 = c1 < ntStartChap, isOT2 = c2 < ntStartChap;
    const isCross = isOT1 !== isOT2;
    if (filter === "ot_nt" && !isCross) continue;
    if (filter === "ot" && (!isOT1 || !isOT2)) continue;
    if (filter === "nt" && (isOT1 || isOT2)) continue;
    if (arcLensMode === "gen_rev" && !(c1 <= genEnd && c2 >= revStart)) continue;
    if (selRange) {
      const in1 = c1 >= selRange[0] && c1 <= selRange[1];
      const in2 = c2 >= selRange[0] && c2 <= selRange[1];
      if (!in1 && !in2) continue;
    }

    const x1 = chapX(c1), x2 = chapX(c2);
    const midX = (x1 + x2) / 2, radius = (x2 - x1) / 2;
    const distRatio = (c2 - c1) / totalChaps;
    let color;
    if (isCross) color = `rgba(168,85,247,${selRange || arcLensMode ? 0.56 : Math.min(0.11 + cnt * 0.015, 0.50)})`;
    else if (distRatio < 0.15) color = `rgba(245,158,11,${selRange ? 0.55 : Math.min(0.10 + cnt * 0.012, 0.44)})`;
    else if (distRatio < 0.4) color = `rgba(16,185,129,${selRange ? 0.55 : Math.min(0.10 + cnt * 0.012, 0.44)})`;
    else color = `rgba(56,189,248,${selRange ? 0.55 : Math.min(0.12 + cnt * 0.014, 0.46)})`;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = selRange || arcLensMode ? Math.min(0.8 + cnt * 0.05, 2.4) : Math.min(0.5 + cnt * 0.025, 1.5);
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
    const lbl = w > 48 ? bookName(b.id) : bookShort(b.id);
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
  ctx.font = isNarrow ? "600 9.5px Cinzel, serif" : "600 11px Cinzel, serif";
  ctx.textAlign = "left";
  ctx.fillText(isNarrow ? (state.uiLang === "pl" ? "ST (39)" : "OT (39)") : (state.uiLang === "pl" ? "STARY TESTAMENT (39 ksiąg)" : "OLD TESTAMENT (39 books)"), padX, baseY + 49);
  ctx.textAlign = "right";
  ctx.fillText(isNarrow ? (state.uiLang === "pl" ? "NT (27)" : "NT (27)") : (state.uiLang === "pl" ? "NOWY TESTAMENT (27 ksiąg)" : "NEW TESTAMENT (27 books)"), W - padX, baseY + 49);
  $("arcCountLabel").textContent = state.uiLang === "pl" ? `Wyświetlono ${fmt(drawn)} łuków` : `Showing ${fmt(drawn)} arcs`;
}

function renderBookPassportHtml(bIdx, activeChap = -1, compact = false) {
  const g = state.bookGuides?.[bIdx];
  if (!g) return "";
  const isPl = state.uiLang === "pl";
  const outlineHtml = g.outline.map(([s, e, lp, le]) => {
    const rng = s === e ? `${s}` : `${s}–${e}`;
    const isAct = activeChap >= s && activeChap <= e;
    return `<button type="button" class="passport-sec-btn ${isAct ? "active" : ""}" data-action="jump-reader" data-b="${bIdx}" data-c="${s}" data-v="1">${rng} · ${escapeHtml(isPl ? lp : le)}</button>`;
  }).join("");
  const [kc, kv, kdeg] = g.key_verse || [1, 1, 0];
  const tb = g.top_bridge;
  const bridgeBtn = tb
    ? `<button type="button" class="chip" data-action="jump-reader" data-b="${tb[2]}" data-c="${tb[3]}" data-v="${tb[4]}">${isPl ? "Most" : "Bridge"}: ${escapeHtml(bookShort(bIdx))} ${tb[0]}:${tb[1]} ↔ ${escapeHtml(bookShort(tb[2]))} ${tb[3]}:${tb[4]} (★ ${tb[5]})</button>`
    : "";
  return `
    <div class="passport-theme">${escapeHtml(isPl ? g.theme_pl : g.theme_en)}</div>
    <p class="passport-summary">${escapeHtml(isPl ? g.summary_pl : g.summary_en)}</p>
    ${compact ? "" : `<div class="passport-christ"><strong>${isPl ? "Oś zbawienia i Chrystus:" : "Redemptive Thread & Christ:"}</strong> ${escapeHtml(isPl ? g.christ_pl : g.christ_en)}</div>`}
    <div class="passport-outline">${outlineHtml}</div>
    <div class="passport-Key-row">
      <button type="button" class="chip" data-action="jump-reader" data-b="${bIdx}" data-c="${kc}" data-v="${kv}">${isPl ? "Główny węzeł" : "Top Hub"}: ${escapeHtml(bookName(bIdx))} ${kc}:${kv} (${fmt(kdeg)})</button>
      ${bridgeBtn}
    </div>`;
}

function renderArcBookDetails(bIdx) {
  const box = $("arcBookDetails");
  if (bIdx < 0) { box.innerHTML = `<span class="muted">${escapeHtml(t("arcBookHint"))}</span>`; return; }
  const b = state.graph.books[bIdx];
  const topConns = state.graph.book_matrix[bIdx]
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 6);
  const passportHtml = renderBookPassportHtml(bIdx, -1, true);
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
      <div>
        <strong style="font-size:1.08rem;color:var(--gold)">${escapeHtml(bookName(b.id))}</strong>
        <span class="badge" style="margin-left:8px">${b.testament === "OT" ? t("ot") : t("nt")} · ${escapeHtml(state.uiLang === "pl" ? b.category_pl : b.category_en)}</span>
      </div>
      <button type="button" class="btn-primary btn-sm" data-action="jump-reader" data-b="${b.id}" data-c="1" data-v="1">${escapeHtml(t("readBookBtn"))}</button>
    </div>
    <p class="muted" style="margin-bottom:8px">${escapeHtml(bookAuthor(b.id))} · <strong>${formatYear(b.year)}</strong> · ${b.chapters} ${state.uiLang === "pl" ? "rozdz." : "ch."} · ${fmt(b.verses)} ${state.uiLang === "pl" ? "wers." : "v."}</p>
    ${passportHtml ? `<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">${passportHtml}</div>` : ""}
    <div class="chip-row">${topConns.map((c) => `<button type="button" class="chip" data-action="jump-reader" data-b="${c.i}" data-c="1" data-v="1">${escapeHtml(bookName(c.i))}: ${fmt(c.cnt)}</button>`).join("")}</div>
  `;
}

// ==================== TAB 2: 66-BOOK NETWORK & QUADRANT-ZOOM MATRIX ====================
let netNodePositions = [];

function matrixRange() {
  if (state.matrixZoom === "ot_ot") return { r0: 0, r1: 39, c0: 0, c1: 39 };
  if (state.matrixZoom === "ot_nt") return { r0: 0, r1: 39, c0: 39, c1: 66 };
  if (state.matrixZoom === "nt_nt") return { r0: 39, r1: 66, c0: 39, c1: 66 };
  return { r0: 0, r1: 66, c0: 0, c1: 66 };
}

function setupNetworkControls() {
  $("netModeCircle").addEventListener("click", () => {
    state.netMode = "circle";
    $("netModeCircle").classList.add("active");
    $("netModeCircle").setAttribute("aria-pressed", "true");
    $("netModeMatrix").classList.remove("active");
    $("netModeMatrix").setAttribute("aria-pressed", "false");
    $("netThreshControl").classList.remove("hidden");
    $("matrixZoomRow").classList.add("hidden");
    $("networkCanvasWrap").classList.remove("is-matrix");
    drawNetworkView();
  });
  $("netModeMatrix").addEventListener("click", () => {
    state.netMode = "matrix";
    $("netModeMatrix").classList.add("active");
    $("netModeMatrix").setAttribute("aria-pressed", "true");
    $("netModeCircle").classList.remove("active");
    $("netModeCircle").setAttribute("aria-pressed", "false");
    $("netThreshControl").classList.add("hidden");
    $("matrixZoomRow").classList.remove("hidden");
    $("networkCanvasWrap").classList.add("is-matrix");
    drawNetworkView();
  });
  $("netBookSelect")?.addEventListener("change", (e) => {
    const b = parseInt(e.target.value, 10);
    if (!Number.isNaN(b) && b >= 0 && b < 66) {
      state.netSelectedBook = b;
      drawNetworkView();
      renderNetworkSidebar(b);
    }
  });
  document.querySelectorAll("#matrixZoomRow .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#matrixZoomRow .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.matrixZoom = btn.getAttribute("data-mzoom");
      drawNetworkView();
    });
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
      if ((mx - p.x) ** 2 + (my - p.y) ** 2 <= (p.r + 6) ** 2) return i;
    }
    return -1;
  };
  const matrixGeom = (rect) => {
    const padL = 40, padT = 28, padR = 12, padB = 14;
    const { r0, r1, c0, c1 } = matrixRange();
    const nr = r1 - r0, nc = c1 - c0;
    const size = Math.max(40, Math.min(rect.width - padL - padR, rect.height - padT - padB));
    const ox = Math.round((rect.width - size + padL - padR) / 2);
    const oy = Math.round(Math.max(padT, (rect.height - size + padT - padB) / 2));
    return { ox, oy, size, cellW: size / nc, cellH: size / nr, r0, r1, c0, c1 };
  };

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (state.netMode === "matrix") {
      const { ox, oy, size, cellW, cellH, r0, r1, c0, c1 } = matrixGeom(rect);
      const col = c0 + Math.floor((mx - ox) / cellW);
      const row = r0 + Math.floor((my - oy) / cellH);
      if (col >= c0 && col < c1 && row >= r0 && row < r1 && mx >= ox && my >= oy && mx <= ox + size && my <= oy + size) {
        const cnt = state.graph.book_matrix[row][col];
        canvas.style.cursor = "pointer";
        tooltip.classList.remove("hidden");
        tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 240)) + "px";
        tooltip.style.top = Math.max(8, my - 48) + "px";
        tooltip.innerHTML = `<strong class="tip-title">${escapeHtml(bookName(row))} ↔ ${escapeHtml(bookName(col))}</strong><br/><span>${fmt(cnt)} ${escapeHtml(t("linksCount"))}</span>`;
      } else { canvas.style.cursor = "default"; tooltip.classList.add("hidden"); }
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
      tooltip.innerHTML = `<strong class="tip-title">${escapeHtml(bookName(hit))}</strong><br/><span class="tip-sub">${escapeHtml(bookAuthor(hit))} · ${formatYear(b.year)}</span>`;
    } else { canvas.style.cursor = "default"; tooltip.classList.add("hidden"); }
  });
  canvas.addEventListener("pointerleave", () => tooltip.classList.add("hidden"));
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (state.netMode === "matrix") {
      const { oy, cellH, r0, r1 } = matrixGeom(rect);
      const row = r0 + Math.floor((my - oy) / cellH);
      if (row >= r0 && row < r1) {
        state.netSelectedBook = row;
        if ($("netBookSelect")) $("netBookSelect").value = String(row);
        drawNetworkView();
        renderNetworkSidebar(row);
      }
      return;
    }
    const hit = hitCircle(mx, my);
    if (hit >= 0) {
      state.netSelectedBook = hit;
      if ($("netBookSelect")) $("netBookSelect").value = String(hit);
      drawNetworkView();
      renderNetworkSidebar(hit);
    }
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
    const padL = 40, padT = 28, padR = 12, padB = 14;
    const { r0, r1, c0, c1 } = matrixRange();
    const nr = r1 - r0, nc = c1 - c0;
    const size = Math.max(40, Math.min(W - padL - padR, H - padT - padB));
    const ox = Math.round((W - size + padL - padR) / 2);
    const oy = Math.round(Math.max(padT, (H - size + padT - padB) / 2));
    const cellW = size / nc, cellH = size / nr;

    for (let r = r0; r < r1; r++) {
      for (let c = c0; c < c1; c++) {
        const val = mat[r][c];
        const norm = Math.min(Math.log1p(val) / Math.log1p(1500), 1);
        const isCross = books[r].testament !== books[c].testament;
        if (pal.isLight) {
          ctx.fillStyle = `rgb(${Math.floor(245 - norm * (isCross ? 115 : 85))},${Math.floor(240 - norm * (isCross ? 195 : 155))},${Math.floor(230 - norm * (isCross ? 45 : 210))})`;
        } else {
          ctx.fillStyle = `rgb(${Math.floor(10 + norm * (isCross ? 175 : 235))},${Math.floor(14 + norm * (isCross ? 85 : 175))},${Math.floor(28 + norm * (isCross ? 225 : 70))})`;
        }
        ctx.fillRect(ox + (c - c0) * cellW, oy + (r - r0) * cellH, Math.ceil(cellW), Math.ceil(cellH));
      }
    }
    if (state.netSelectedBook >= r0 && state.netSelectedBook < r1) {
      ctx.strokeStyle = pal.isLight ? "rgba(28,25,23,0.72)" : "rgba(255,255,255,0.65)";
      ctx.strokeRect(ox, oy + (state.netSelectedBook - r0) * cellH, size, cellH);
    }
    if (r0 === 0 && r1 === 66) {
      const split = 39 * cellW;
      ctx.strokeStyle = pal.divider;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(ox + split, oy); ctx.lineTo(ox + split, oy + size);
      ctx.moveTo(ox, oy + split); ctx.lineTo(ox + size, oy + split);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = pal.axisLabel;
    ctx.font = "9px Inter, sans-serif";
    const step = nr > 40 ? 8 : 5;
    for (let r = r0; r < r1; r += step) {
      ctx.textAlign = "right";
      ctx.fillText(bookShort(r), ox - 5, oy + (r - r0) * cellH + cellH / 2 + 3);
    }
    for (let c = c0; c < c1; c += step) {
      ctx.textAlign = "center";
      ctx.fillText(bookShort(c), ox + (c - c0) * cellW + cellW / 2, oy - 6);
    }
    return;
  }

  // Circular Network Graph
  const cx = W / 2, cy = H / 2;
  const isNarrow = W < 440;
  const R = Math.min(W, H) * (isNarrow ? 0.30 : 0.295);
  const thresh = parseInt($("netThreshSlider").value, 10);
  const focus = state.netHoveredBook >= 0 ? state.netHoveredBook : state.netSelectedBook;

  netNodePositions = books.map((b, i) => {
    const angle = (i / 66) * Math.PI * 2 - Math.PI / 2;
    const totalLinks = mat[i].reduce((a, v) => a + v, 0);
    return {
      x: cx + Math.cos(angle) * R,
      y: cy + Math.sin(angle) * R,
      angle,
      r: Math.max(isNarrow ? 3.5 : 4.5, Math.min(isNarrow ? 8 : 12, 3.8 + Math.sqrt(totalLinks) * 0.04)),
      color: CAT_COLORS[b.category_en] || pal.headerGold,
    };
  });

  for (let i = 0; i < 66; i++) {
    for (let j = i + 1; j < 66; j++) {
      const w = mat[i][j];
      const isF = i === focus || j === focus;
      if (!isF && w < thresh) continue;
      if (isF && w < Math.min(thresh * 0.35, 30)) continue;
      const p1 = netNodePositions[i], p2 = netNodePositions[j];
      const isCross = books[i].testament !== books[j].testament;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cx, cy, p2.x, p2.y);
      ctx.strokeStyle = isF ? (isCross ? pal.edgeCross : pal.edgeFocus) : (isCross ? pal.edgeCrossMuted : pal.edgeMuted);
      ctx.lineWidth = isF ? Math.min(0.8 + w / 250, 3.4) : 0.7;
      ctx.stroke();
    }
  }

  netNodePositions.forEach((p, i) => {
    const isF = i === focus;
    ctx.beginPath();
    ctx.arc(p.x, p.y, isF ? p.r + 3 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = isF ? pal.nodeSel : p.color;
    ctx.fill();
    if (isF) { ctx.strokeStyle = pal.nodeRing; ctx.lineWidth = 2.5; ctx.stroke(); }

    if (isNarrow && !isF && i % 3 !== 0) return;
    const lx = cx + Math.cos(p.angle) * (R + (isNarrow ? 12 : 17));
    const ly = cy + Math.sin(p.angle) * (R + (isNarrow ? 12 : 17));
    ctx.save();
    ctx.translate(lx, ly);
    let rot = p.angle, align = "left";
    if (p.angle > Math.PI / 2 && p.angle < (3 * Math.PI) / 2) { rot += Math.PI; align = "right"; }
    ctx.rotate(rot);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = isF ? "bold 10px Inter, sans-serif" : (isNarrow ? "8.5px Inter, sans-serif" : "9.2px Inter, sans-serif");
    ctx.fillStyle = isF ? pal.headerGold : pal.label;
    const nm = isNarrow ? bookShort(i) : bookName(i);
    ctx.fillText(nm.length > 12 ? bookShort(i) : nm, 0, 0);
    ctx.restore();
  });
}

function renderNetworkSidebar(bIdx) {
  const b = state.graph.books[bIdx];
  const g = state.bookGuides?.[bIdx];
  const isPl = state.uiLang === "pl";
  $("netBookTitle").textContent = bookName(bIdx);
  $("netBookMeta").innerHTML = `
    <div style="margin-bottom:8px"><span class="badge">${b.testament === "OT" ? t("ot") : t("nt")} · ${escapeHtml(isPl ? b.category_pl : b.category_en)}</span></div>
    <p>${escapeHtml(bookAuthor(bIdx))} · ${formatYear(b.year)} · ${b.chapters} ${isPl ? "rozdz." : "ch."} · ${fmt(b.verses)} ${isPl ? "wers." : "v."}</p>
    ${g ? `<p style="margin-top:6px;font-size:0.81rem;color:var(--gold);font-weight:600">${escapeHtml(isPl ? g.theme_pl : g.theme_en)}</p><p style="margin-top:3px;font-size:0.8rem;color:var(--text-body);line-height:1.5">${escapeHtml(isPl ? g.summary_pl : g.summary_en)}</p>` : ""}
    <button type="button" class="btn-primary btn-sm" style="margin-top:10px;width:100%" data-action="jump-reader" data-b="${bIdx}" data-c="1" data-v="1">${escapeHtml(t("readBookBtn"))}</button>
  `;
  const conns = state.graph.book_matrix[bIdx]
    .map((cnt, i) => ({ i, cnt }))
    .filter((x) => x.i !== bIdx && x.cnt > 0)
    .sort((a, z) => z.cnt - a.cnt)
    .slice(0, 20);
  $("netBookConnections").innerHTML = conns.map((c) => {
    const other = state.graph.books[c.i];
    return `
      <div class="conn-item" role="button" tabindex="0" data-action="net-select" data-b="${c.i}">
        <div><strong>${escapeHtml(bookName(c.i))}</strong><div class="muted" style="font-size:0.73rem">${other.testament === "OT" ? t("ot") : t("nt")} · ~${Math.abs(b.year - other.year)} ${escapeHtml(t("yearsApart"))}</div></div>
        <span class="badge">${fmt(c.cnt)}</span>
      </div>`;
  }).join("");
}

// ==================== TAB 3: ENTITIES & MOTIFS KNOWLEDGE GRAPH ====================
let entPositions = [];

function populateEntityQuickSelect() {
  if (!state.extra || !$("entityQuickSelect")) return;
  const isPl = state.uiLang === "pl";
  $("entityQuickSelect").innerHTML = state.extra.entities.map((e, i) =>
    `<option value="${i}">${escapeHtml(isPl ? e.pl : e.en)} (${fmt(e.total)})</option>`
  ).join("");
  $("entityQuickSelect").value = String(state.entSelectedIdx);
}

function setupEntityControls() {
  document.querySelectorAll("#entityCategoryChips .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#entityCategoryChips .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.entCategory = btn.getAttribute("data-cat");
      drawEntityGraph();
    });
  });
  $("entityQuickSelect")?.addEventListener("change", (e) => {
    state.entSelectedIdx = parseInt(e.target.value, 10);
    drawEntityGraph();
    renderEntitySidebar(state.entSelectedIdx);
  });

  const canvas = $("entityCanvas");
  const tooltip = $("entityTooltip");
  const hit = (mx, my) => {
    for (const p of entPositions) {
      if ((mx - p.x) ** 2 + (my - p.y) ** 2 <= (p.r + 6) ** 2) return p.idx;
    }
    return -1;
  };
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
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
      tooltip.innerHTML = `<strong class="tip-title">${escapeHtml(state.uiLang === "pl" ? ent.pl : ent.en)}</strong><br/><span>${fmt(ent.total)}× (${t("ot")}: ${fmt(ent.ot)} · ${t("nt")}: ${fmt(ent.nt)})</span>`;
    } else { canvas.style.cursor = "default"; tooltip.classList.add("hidden"); }
  });
  canvas.addEventListener("pointerleave", () => tooltip.classList.add("hidden"));
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const h = hit(e.clientX - rect.left, e.clientY - rect.top);
    if (h >= 0) {
      state.entSelectedIdx = h;
      if ($("entityQuickSelect")) $("entityQuickSelect").value = String(h);
      drawEntityGraph();
      renderEntitySidebar(h);
    }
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
  const isNarrow = W < 440;
  const entities = state.extra.entities;
  const visible = entities.map((e, idx) => ({ e, idx })).filter(({ e }) => state.entCategory === "all" || e.category === state.entCategory);
  const visibleSet = new Set(visible.map((v) => v.idx));
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * (isNarrow ? 0.25 : 0.28);
  const focus = state.entHoveredIdx >= 0 ? state.entHoveredIdx : state.entSelectedIdx;

  entPositions = visible.map(({ e, idx }, k) => {
    const angle = (k / visible.length) * Math.PI * 2 - Math.PI / 2;
    return {
      idx, e,
      x: cx + Math.cos(angle) * R,
      y: cy + Math.sin(angle) * R,
      angle,
      r: Math.max(isNarrow ? 4 : 5, Math.min(isNarrow ? 10 : 14, 4 + Math.log1p(e.total) * 1.05)),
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

  entPositions.forEach((p, posIdx) => {
    const isF = p.idx === focus;
    ctx.beginPath();
    ctx.arc(p.x, p.y, isF ? p.r + 3 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = isF ? pal.nodeSel : p.color;
    ctx.fill();
    if (isF) { ctx.strokeStyle = pal.nodeRing; ctx.lineWidth = 2.5; ctx.stroke(); }

    // R-03: Avoid edge clipping on narrow mobile screens
    if (isNarrow && !isF && posIdx % 3 !== 0) return;
    const lx = cx + Math.cos(p.angle) * (R + (isNarrow ? 13 : 19));
    const ly = cy + Math.sin(p.angle) * (R + (isNarrow ? 13 : 19));
    ctx.save();
    ctx.translate(lx, ly);
    let rot = p.angle, align = "left";
    if (p.angle > Math.PI / 2 && p.angle < (3 * Math.PI) / 2) { rot += Math.PI; align = "right"; }
    ctx.rotate(rot);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.font = isF ? "bold 10px Inter, sans-serif" : (isNarrow ? "8.5px Inter, sans-serif" : "9.2px Inter, sans-serif");
    ctx.fillStyle = isF ? pal.headerGold : pal.label;
    let lbl = state.uiLang === "pl" ? p.e.pl : p.e.en;
    if (isNarrow) {
      lbl = lbl.split(" / ")[0].split(" (")[0];
      const shortMap = { "Jezus Chrystus": "Jezus", "Jesus Christ": "Jesus", "Duch Święty": "Duch Św.", "Holy Spirit": "Spirit", "Zmartwychwstanie": "Zmartwychw.", "Resurrection": "Resurr.", "Miłosierdzie": "Miłosierdz." };
      if (shortMap[lbl]) lbl = shortMap[lbl];
      else if (lbl.length > 12) lbl = lbl.slice(0, 11) + "…";
    }
    ctx.fillText(lbl, 0, 0);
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
    `<button type="button" class="chip" data-action="jump-reader" data-b="${tb.b}" data-c="1" data-v="1">${escapeHtml(bookName(tb.b))} (${fmt(tb.count)})</button>`
  ).join("");
  $("entCoList").innerHTML = ent.top_co.map((co) => {
    const other = state.extra.entities[co.idx];
    return `
      <div class="conn-item" role="button" tabindex="0" data-action="ent-select" data-idx="${co.idx}">
        <strong>${escapeHtml(isPl ? other.pl : other.en)}</strong>
        <span class="badge">${fmt(co.count)}</span>
      </div>`;
  }).join("");
  $("entSamples").innerHTML = ent.sample_refs.map(([b, c, v]) =>
    `<button type="button" class="chip" data-action="jump-reader" data-b="${b}" data-c="${c}" data-v="${v}">${escapeHtml(bookName(b))} ${c}:${v}</button>`
  ).join("");
}

// ==================== 48-TERM HEBREW & GREEK THEOLOGICAL LEXICON (STRONG'S) ====================
function foldOrigText(s) {
  const map = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ", "ς": "σ" };
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0591-\u05C7]/g, "")
    .toLowerCase()
    .replace(/[ךםןףץς]/g, (ch) => map[ch] || ch);
}

function setupLexiconControls() {
  document.querySelectorAll("#lexFilterChips .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#lexFilterChips .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.lexFilter = btn.getAttribute("data-lex");
      renderLexiconGrid();
    });
  });
  let lexTimer = null;
  $("lexSearchInput")?.addEventListener("input", (e) => {
    clearTimeout(lexTimer);
    lexTimer = setTimeout(() => {
      state.lexQuery = foldText(e.target.value.trim());
      renderLexiconGrid();
    }, 120);
  });
}

function renderLexiconGrid() {
  const box = $("lexiconGrid");
  if (!box || !state.lexicon) return;
  const isPl = state.uiLang === "pl";
  const qOrig = foldOrigText($("lexSearchInput")?.value.trim() || "");
  const terms = state.lexicon.filter((tm) => {
    if (state.lexFilter !== "all" && tm.testament !== state.lexFilter) return false;
    if (state.lexQuery) {
      const hay = foldText(`${tm.strong} ${tm.translit} ${tm.gloss_pl} ${tm.gloss_en} ${tm.desc_pl} ${tm.desc_en}`);
      const origMatch = qOrig && (foldOrigText(tm.lemma).includes(qOrig) || tm.roots.some((r) => r.includes(qOrig)));
      if (!hay.includes(state.lexQuery) && !origMatch) return false;
    }
    return true;
  });

  if (terms.length === 0) {
    box.innerHTML = `<p class="muted">${isPl ? "Brak pasujących pojęć w leksykonie." : "No lexicon terms match your filter."}</p>`;
    return;
  }

  box.innerHTML = terms.map((tm) => {
    const isOt = tm.testament === "OT";
    const samplesHtml = tm.sample_refs.map(([b, c, v]) =>
      `<button type="button" class="chip" data-action="jump-reader-orig" data-b="${b}" data-c="${c}" data-v="${v}">${escapeHtml(bookShort(b))} ${c}:${v}</button>`
    ).join("");
    return `
      <div class="lex-card">
        <div class="lex-card-top">
          <span class="lex-lemma-wrap">
            <span class="lex-lemma" ${isOt ? 'dir="rtl"' : ""}>${escapeHtml(tm.lemma)}</span>
            <span class="lex-translit">${escapeHtml(tm.translit)}</span>
          </span>
          <span>
            <span class="${isOt ? "tag-ot" : "tag-nt"}">${isOt ? t("ot") : t("nt")}</span>
            <span class="lex-strong">${escapeHtml(tm.strong)} · ${fmt(tm.verses_count)}×</span>
          </span>
        </div>
        <div class="lex-gloss">${escapeHtml(isPl ? tm.gloss_pl : tm.gloss_en)}</div>
        <p class="lex-desc">${escapeHtml(isPl ? tm.desc_pl : tm.desc_en)}</p>
        <div class="chip-row" style="margin-top:auto;padding-top:4px">${samplesHtml}</div>
      </div>`;
  }).join("");
}

async function renderVerseLexiconBox(bIdx, chap, vNum) {
  const box = $("verseLexiconBox");
  if (!box || !state.lexicon) return;
  if (!state.biblesCache["orig_he_grc"]) {
    if (state.xrefTab !== "trail") { box.innerHTML = ""; return; }
    await loadBibleEdition("orig_he_grc").catch(() => {});
  }
  const origTxt = getVerseText("orig_he_grc", bIdx, chap, vNum);
  if (!origTxt) { box.innerHTML = ""; return; }
  const folded = foldOrigText(origTxt);
  const toks = new Set(folded.match(/[\u05d0-\u05ea\u0370-\u03ff]+/g) || []);
  const test = bIdx < 39 ? "OT" : "NT";
  const matched = state.lexicon.filter((tm) => tm.testament === test && tm.roots.some((r) => toks.has(r)));
  if (matched.length === 0) { box.innerHTML = ""; return; }
  const isPl = state.uiLang === "pl";
  box.innerHTML = `<div class="mini-section-title" style="margin-top:6px">${isPl ? "Słowa oryginału w tym wersecie (Strong's)" : "Original-language terms in this verse (Strong's)"}</div>` +
    matched.map((tm) => `
      <div class="verse-lex-item">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap">
          <span><strong style="color:var(--gold);font-size:0.98rem">${escapeHtml(tm.lemma)}</strong> · <strong>${escapeHtml(tm.translit)}</strong></span>
          <button type="button" class="lex-strong" style="cursor:pointer;background:transparent" data-action="open-lexicon-term" data-strong="${escapeHtml(tm.strong)}">${escapeHtml(tm.strong)} →</button>
        </div>
        <div style="color:var(--gold);font-size:0.78rem;font-weight:600;margin:2px 0">${escapeHtml(isPl ? tm.gloss_pl : tm.gloss_en)}</div>
        <div class="muted" style="font-size:0.77rem;line-height:1.45">${escapeHtml(isPl ? tm.desc_pl : tm.desc_en)}</div>
      </div>`).join("");
}

function syncReaderBookGuide() {
  const box = $("readerBookGuide");
  if (!box) return;
  box.classList.toggle("hidden", !state.bookGuideOpen);
  $("toggleBookGuideBtn")?.setAttribute("aria-expanded", String(state.bookGuideOpen));
  if (state.bookGuideOpen) {
    box.innerHTML = renderBookPassportHtml(state.readerBook, state.readerChap, false);
  }
}

// ==================== SHAREABLE PNG CARD GENERATOR (PURE CLIENT-SIDE CANVAS) ====================
function wrapCanvasLines(ctx, text, maxW, maxLines = 6) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines = [];
  let cur = "";
  let truncated = false;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      if (lines.length === maxLines) {
        truncated = true;
        cur = "";
        break;
      }
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (truncated && lines.length > 0) {
    let last = lines[lines.length - 1].replace(/[.,;:!?…]+$/, "");
    while (last.length > 8 && ctx.measureText(`${last}…`).width > maxW) {
      last = last.slice(0, -1).trimEnd();
    }
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

function exportShareCardCanvas(drawFn, filename) {
  const W = 1200, H = 675;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const isLight = state.theme === "light";

  // Theme-matched Manuscript Background & Frame
  const bg = ctx.createLinearGradient(0, 0, W, H);
  if (isLight) {
    bg.addColorStop(0, "#fdfaf3");
    bg.addColorStop(1, "#f3ead8");
  } else {
    bg.addColorStop(0, "#0b101d");
    bg.addColorStop(1, "#131c31");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const gold = isLight ? "#8c520a" : "#e8b86d";
  const border = isLight ? "rgba(140,82,10,0.34)" : "rgba(232,184,109,0.34)";
  const textMain = isLight ? "#1c1917" : "#f1f5f9";
  const textMuted = isLight ? "#57534e" : "#94a3b8";
  const boxBg = isLight ? "rgba(255,255,255,0.72)" : "rgba(17,25,43,0.78)";

  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 34, W - 68, H - 68);

  // Header brand
  ctx.fillStyle = gold;
  ctx.font = "700 18px Cinzel, Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText(state.uiLang === "pl" ? "✦  BIBLIA — ARCHITEKTURA SŁOWA" : "✦  THE BIBLE — ARCHITECTURE OF THE WORD", 62, 74);

  drawFn(ctx, { W, H, isLight, gold, border, textMain, textMuted, boxBg });

  // Footer
  ctx.fillStyle = textMuted;
  ctx.font = "500 14px Inter, system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("matuszg.github.io/biblia-architektura-slowa", W - 62, H - 52);

  c.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 600);
    showToast(state.uiLang === "pl" ? "Pobrano kartę graficzną PNG!" : "PNG share card downloaded!");
  }, "image/png");
}

async function downloadBridgePng() {
  const list = state.graph?.top_cross_testament;
  if (!list?.length) return;
  const item = list[(state.dailyBridgeIdx >= 0 ? state.dailyBridgeIdx : 0) % list.length];
  const [ob, oc, ov] = item.ot, [nb, nc, nv] = item.nt;
  const isPl = state.uiLang === "pl";
  const lang = isPl ? "pl_ubg" : "en_kjv";
  if (!state.biblesCache[lang]) await loadBibleEdition(lang).catch(() => {});
  const oq = isPl ? "„" : "“", cq = "”";
  const otTxt = `${oq}${getVerseText(lang, ob, oc, ov)}${cq}`;
  const ntTxt = `${oq}${getVerseText(lang, nb, nc, nv)}${cq}`;

  exportShareCardCanvas((ctx, P) => {
    // Connecting golden arc across centuries
    ctx.save();
    ctx.strokeStyle = P.isLight ? "rgba(126,34,206,0.45)" : "rgba(168,85,247,0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(P.W / 2, 210, 320, 92, 0, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = P.gold;
    ctx.font = "600 16px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${t("ot")} ↔ ${t("nt")}  ·  ~${item.years_apart} ${t("yearsApart")}  ·  ★ ${item.votes}`, P.W / 2, 152);

    const drawBox = (x, ref, tag, tagCol, body) => {
      ctx.fillStyle = P.boxBg;
      ctx.strokeStyle = P.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, 200, 515, 385, 16) : ctx.rect(x, 200, 515, 385);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = tagCol;
      ctx.font = "700 14px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(tag, x + 28, 240);

      ctx.fillStyle = P.gold;
      ctx.font = "700 26px Lora, Georgia, serif";
      ctx.fillText(ref, x + 28, 276);

      ctx.fillStyle = P.textMain;
      ctx.font = "400 21px Literata, Georgia, serif";
      const lines = wrapCanvasLines(ctx, body, 458, 8);
      lines.forEach((ln, i) => ctx.fillText(ln, x + 28, 320 + i * 31));
    };

    drawBox(62, `${bookName(ob)} ${oc}:${ov}`, `${t("ot")} · ${formatYear(state.graph.books[ob].year)}`, P.isLight ? "#b45309" : "#f59e0b", otTxt);
    drawBox(623, `${bookName(nb)} ${nc}:${nv}`, `${t("nt")} · ${formatYear(state.graph.books[nb].year)}`, P.isLight ? "#1d4ed8" : "#38bdf8", ntTxt);
  }, `biblia-most-${bookShort(ob)}${oc}_${ov}-${bookShort(nb)}${nc}_${nv}.png`);
}

function downloadVersePng() {
  const b = state.readerBook, c = state.readerChap, v = state.readerSelectedVerse;
  const bInfo = state.graph.books[b];
  const ref = `${bookName(b)} ${c}:${v}`;
  const ed1 = state.editions.find((e) => e.code === state.langPrimary);
  const isRtl1 = ed1?.rtl || (ed1?.rtl_ot && b < 39);
  const raw1 = getVerseText(state.langPrimary, b, c, v);
  const oq = state.uiLang === "pl" ? "„" : "“", cq = "”";
  const txt1 = isRtl1 ? raw1 : `${oq}${raw1}${cq}`;
  const txt2 = state.langSecondary ? getVerseText(state.langSecondary, b, c, v) : "";
  const xCnt = $("xrefCountBadge")?.textContent || "0";

  exportShareCardCanvas((ctx, P) => {
    ctx.fillStyle = P.gold;
    ctx.font = "700 40px Lora, Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(ref, 62, 152);

    ctx.fillStyle = P.textMuted;
    ctx.font = "500 17px Inter, sans-serif";
    ctx.fillText(`${bookAuthor(b)}  ·  ${formatYear(bInfo.year)}  ·  ⇄ ${xCnt} ${t("linksCount")}`, 62, 186);

    ctx.fillStyle = P.textMain;
    ctx.font = isRtl1
      ? `400 ${txt2 ? 28 : 33}px 'Frank Ruhl Libre', serif`
      : `400 ${txt2 ? 26 : 31}px Literata, Georgia, serif`;
    ctx.textAlign = isRtl1 ? "right" : "left";
    const lines1 = wrapCanvasLines(ctx, txt1, P.W - 124, txt2 ? 5 : 7);
    let y = 252;
    lines1.forEach((ln) => { ctx.fillText(ln, isRtl1 ? P.W - 62 : 62, y); y += txt2 ? 38 : 45; });

    if (txt2) {
      y += 18;
      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(62, y - 16); ctx.lineTo(P.W - 62, y - 16); ctx.stroke();
      const ed2 = state.editions.find((e) => e.code === state.langSecondary);
      const isRtl2 = ed2?.rtl || (ed2?.rtl_ot && b < 39);
      ctx.fillStyle = P.textMuted;
      ctx.font = isRtl2 ? "400 26px 'Frank Ruhl Libre', serif" : "italic 22px Literata, Georgia, serif";
      ctx.textAlign = isRtl2 ? "right" : "left";
      const lines2 = wrapCanvasLines(ctx, txt2, P.W - 124, 4);
      lines2.forEach((ln) => { ctx.fillText(ln, isRtl2 ? P.W - 62 : 62, y + 16); y += 34; });
    }
  }, `biblia-${bookShort(b)}-${c}-${v}.png`);
}

// ==================== TAB 4: MULTILINGUAL READER, CONCORDANCE & INSPECTOR 360° ====================
let lastFocusedBeforeSheet = null;
function setSheetBackgroundInert(isInert) {
  ["topbar", "mobileXrefBar", "siteFooter"].forEach((id) => {
    const el = $(id);
    if (el) el.inert = isInert;
  });
  document.querySelectorAll("#tab-reader .reader-toolbar, #tab-reader .reader-text-card").forEach((el) => {
    el.inert = isInert;
  });
}
function openXrefSheet() {
  if (window.innerWidth > 1020) return;
  lastFocusedBeforeSheet = document.activeElement;
  $("xrefPanel")?.classList.add("sheet-open");
  $("xrefSheetBackdrop")?.classList.remove("hidden");
  $("mobileXrefBar")?.setAttribute("aria-expanded", "true");
  setSheetBackgroundInert(true);
  setTimeout(() => $("closeXrefSheetBtn")?.focus?.(), 20);
}
function closeXrefSheet() {
  const wasOpen = $("xrefPanel")?.classList.contains("sheet-open");
  $("xrefPanel")?.classList.remove("sheet-open");
  $("xrefSheetBackdrop")?.classList.add("hidden");
  $("mobileXrefBar")?.setAttribute("aria-expanded", "false");
  setSheetBackgroundInert(false);
  if (wasOpen && lastFocusedBeforeSheet) {
    lastFocusedBeforeSheet.focus?.();
    lastFocusedBeforeSheet = null;
  }
}
function updateMobileXrefBar() {
  const bar = $("mobileXrefBar");
  if (!bar) return;
  const show = state.activeTab === "reader" && window.innerWidth <= 1020;
  bar.classList.toggle("hidden", !show);
  if (show && state.graph) {
    const cnt = $("xrefCountBadge")?.textContent || "0";
    $("mobileXrefLabel").textContent = `⇄ ${bookName(state.readerBook)} ${state.readerChap}:${state.readerSelectedVerse} · ${cnt}`;
  }
}

function parseVerseReference(raw) {
  const PL_ABBR = {
    rdz: 0, wj: 1, kpl: 2, lb: 3, pwt: 4, joz: 5, sdz: 6, rt: 7, "1sm": 8, "2sm": 9,
    "1krl": 10, "2krl": 11, "1krn": 12, "2krn": 13, ezd: 14, ne: 15, est: 16, hi: 17, ps: 18,
    prz: 19, koh: 20, kaz: 20, pnp: 21, iz: 22, jr: 23, lm: 24, ez: 25, dn: 26, oz: 27,
    jl: 28, am: 29, ab: 30, jon: 31, mi: 32, na: 33, ha: 34, so: 35, ag: 36, za: 37, ml: 38,
    mt: 39, mk: 40, lk: 41, j: 42, dz: 43, rz: 44, "1kor": 45, "2kor": 46, ga: 47, ef: 48,
    flp: 49, kol: 50, "1tes": 51, "2tes": 52, "1tm": 53, "2tm": 54, tt: 55, flm: 56, hbr: 57,
    jk: 58, "1p": 59, "2p": 60, "1j": 61, "2j": 62, "3j": 63, jud: 64, ap: 65, obj: 65,
  };
  const normBook = (s) => foldText(s).replace(/[\s.]+/g, "");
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
}

function setupReaderControls() {
  $("readerBook").addEventListener("change", (e) => {
    state.readerBook = parseInt(e.target.value, 10);
    state.readerChap = 1;
    state.xrefShowAll = false;
    populateChapterDropdown(state.readerBook, 1);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });
  $("readerChapter").addEventListener("change", (e) => {
    state.readerChap = parseInt(e.target.value, 10);
    state.xrefShowAll = false;
    renderReaderChapter().then(() => selectVerseInReader(1));
  });
  $("prevChapBtn").addEventListener("click", () => {
    if (state.readerChap > 1) state.readerChap--;
    else if (state.readerBook > 0) { state.readerBook--; state.readerChap = state.graph.books[state.readerBook].chapters; }
    state.xrefShowAll = false;
    $("readerBook").value = String(state.readerBook);
    populateChapterDropdown(state.readerBook, state.readerChap);
    renderReaderChapter().then(() => selectVerseInReader(1));
  });
  $("nextChapBtn").addEventListener("click", () => {
    const maxCh = state.graph.books[state.readerBook].chapters;
    if (state.readerChap < maxCh) state.readerChap++;
    else if (state.readerBook < 65) { state.readerBook++; state.readerChap = 1; }
    state.xrefShowAll = false;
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

  // Reading Tracker toggle for current chapter
  $("markReadBtn")?.addEventListener("click", () => {
    const ck = chapKey(state.readerBook, state.readerChap);
    if (state.readChaps[ck]) delete state.readChaps[ck];
    else state.readChaps[ck] = Date.now();
    writeStorage(STORAGE_KEYS.readChaps, state.readChaps);
    syncMarkReadBtn();
    renderReadingTracker();
    showToast(state.readChaps[ck]
      ? (state.uiLang === "pl" ? "Rozdział oznaczony jako przeczytany!" : "Chapter marked as read!")
      : (state.uiLang === "pl" ? "Usunięto oznaczenie rozdziału." : "Chapter unmarked."));
  });

  // Book Passport toggle in Reader
  $("toggleBookGuideBtn")?.addEventListener("click", () => {
    state.bookGuideOpen = !state.bookGuideOpen;
    syncReaderBookGuide();
  });

  // Shareable PNG cards
  $("downloadBridgePngBtn")?.addEventListener("click", downloadBridgePng);
  $("downloadVersePngBtn")?.addEventListener("click", downloadVersePng);

  // R-06: Collapsible Edition Picker Bar
  $("toggleLangsBtn")?.addEventListener("click", () => {
    const drawer = $("readerLangDrawer");
    const open = drawer.classList.toggle("hidden") === false;
    $("toggleLangsBtn").setAttribute("aria-expanded", String(open));
  });

  // R-01: Mobile Bottom-Sheet drawer open/close
  $("mobileXrefBar")?.addEventListener("click", openXrefSheet);
  $("closeXrefSheetBtn")?.addEventListener("click", closeXrefSheet);
  $("xrefSheetBackdrop")?.addEventListener("click", closeXrefSheet);

  // Inspector 360° tabs (Links / Chapter Radar / Trail & Context)
  document.querySelectorAll(".xref-mode-tabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-xtab");
      state.xrefTab = tab;
      document.querySelectorAll(".xref-mode-tabs .seg-btn").forEach((b) => {
        const isOn = b === btn;
        b.classList.toggle("active", isOn);
        b.setAttribute("aria-selected", String(isOn));
      });
      $("xrefPaneLinks").classList.toggle("hidden", tab !== "links");
      $("xrefPaneRadar").classList.toggle("hidden", tab !== "radar");
      $("xrefPaneTrail").classList.toggle("hidden", tab !== "trail");
      if (tab === "radar") renderChapterRadar();
      if (tab === "trail") renderVerseLexiconBox(state.readerBook, state.readerChap, state.readerSelectedVerse);
    });
  });

  // Collapsible Note Editor (R-02)
  $("toggleNoteEditorBtn")?.addEventListener("click", () => {
    const w = $("noteEditorWrap");
    w.classList.toggle("hidden");
    if (!w.classList.contains("hidden")) $("verseNoteInput").focus();
  });

  $("diffModeToggle").addEventListener("change", (e) => {
    state.diffMode = e.target.checked;
    syncPresetChips();
    renderReaderChapter();
  });

  document.querySelectorAll("#readerPresets .chip").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const p = btn.getAttribute("data-preset");
      if (p === "pl_en") { state.langPrimary = "pl_ubg"; state.langSecondary = "en_kjv"; state.langTertiary = ""; state.diffMode = false; }
      else if (p === "pl_orig") { state.langPrimary = "pl_ubg"; state.langSecondary = "orig_he_grc"; state.langTertiary = ""; state.diffMode = false; }
      else if (p === "pl_en_orig") { state.langPrimary = "pl_ubg"; state.langSecondary = "en_kjv"; state.langTertiary = "orig_he_grc"; state.diffMode = false; }
      else if (p === "kjv_ylt") { state.langPrimary = "en_kjv"; state.langSecondary = "en_ylt98"; state.langTertiary = ""; state.diffMode = true; }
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

  document.querySelectorAll("#xrefFilterChips .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#xrefFilterChips .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.xrefFilter = btn.getAttribute("data-xfilter");
      selectVerseInReader(state.readerSelectedVerse, false);
    });
  });

  let xrefFilterTimer = null;
  $("xrefInnerFilter")?.addEventListener("input", (e) => {
    clearTimeout(xrefFilterTimer);
    xrefFilterTimer = setTimeout(() => {
      state.xrefInnerQuery = foldText(e.target.value.trim());
      selectVerseInReader(state.readerSelectedVerse, false);
    }, 120);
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
    if (!val) {
      if (state.notes[k]) {
        showToast(state.uiLang === "pl" ? "Aby usunąć notatkę, użyj przycisku „Usuń notatkę”." : "Use 'Delete note' to remove an existing note.");
      }
      return;
    }
    state.notes[k] = { b: state.readerBook, c: state.readerChap, v: state.readerSelectedVerse, text: val, ts: Date.now() };
    writeStorage(STORAGE_KEYS.notes, state.notes);
    $("deleteNoteBtn").classList.remove("hidden");
    updateBookmarkBadge();
    renderBookmarksDrawer();
    showToast(state.uiLang === "pl" ? "Notatka zapisana lokalnie!" : "Note saved locally!");
  });
  $("deleteNoteBtn")?.addEventListener("click", () => {
    const k = verseKey(state.readerBook, state.readerChap, state.readerSelectedVerse);
    if (!state.notes[k]) return;
    delete state.notes[k];
    writeStorage(STORAGE_KEYS.notes, state.notes);
    $("verseNoteInput").value = "";
    $("deleteNoteBtn").classList.add("hidden");
    updateBookmarkBadge();
    renderBookmarksDrawer();
    showToast(state.uiLang === "pl" ? "Notatka usunięta." : "Note deleted.");
  });
  $("toggleNotesDrawerBtn").addEventListener("click", () => {
    $("notesDrawer").classList.toggle("hidden");
    renderBookmarksDrawer();
  });
  $("closeNotesBtn").addEventListener("click", () => $("notesDrawer").classList.add("hidden"));
  $("exportNotesBtn").addEventListener("click", exportNotesMarkdown);
  $("exportBackupBtn")?.addEventListener("click", exportBackupJson);
  $("importBackupBtn")?.addEventListener("click", () => $("importBackupFile")?.click());
  $("importBackupFile")?.addEventListener("change", importBackupJson);

  // Full Concordance Search (NO 80-hit cap!) + Diacritic & Niqqud-insensitive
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
    const foldedQ = foldText(q);
    const scope = $("searchScopeSelect").value;
    const startB = scope === "nt" ? 39 : 0;
    const endB = scope === "ot" ? 39 : 66;
    await loadBibleEdition(state.langPrimary);
    const bible = state.biblesCache[state.langPrimary];
    const foldedBible = getOrBuildFoldedBible(state.langPrimary);
    const hits = [];
    const perBook = new Array(66).fill(0);
    for (let b = startB; b < endB; b++) {
      const chaps = foldedBible[b];
      for (let c = 0; c < chaps.length; c++) {
        const verses = chaps[c];
        for (let v = 0; v < verses.length; v++) {
          if (verses[v].includes(foldedQ)) {
            hits.push({ b, c: c + 1, v: v + 1, text: bible[b][c][v] });
            perBook[b]++;
          }
        }
      }
    }
    state.searchState = { query: q, foldedQ, hits, bookFilter: -1, shown: 40, perBook };
    $("searchResultsBox").classList.remove("hidden");
    renderSearchResultsView();
  };
  $("bibleSearchBtn").addEventListener("click", runSearch);
  $("bibleSearchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runSearch(); });
  $("closeSearchBtn").addEventListener("click", () => $("searchResultsBox").classList.add("hidden"));
  $("searchClearBookBtn")?.addEventListener("click", () => {
    state.searchState.bookFilter = -1;
    state.searchState.shown = 40;
    renderSearchResultsView();
  });
  $("searchShowMoreBtn")?.addEventListener("click", () => {
    state.searchState.shown += 40;
    renderSearchResultsView();
  });
}

function drawSearchHistogram() {
  const c = $("searchHistCanvas");
  if (!c) return;
  const perBook = state.searchState.perBook;
  if (!perBook || perBook.length !== 66) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth || 760, h = 58;
  c.width = w * dpr;
  c.height = h * dpr;
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const pal = getCanvasPalette();
  const maxV = Math.max(...perBook, 1);
  const bw = w / 66;
  perBook.forEach((cnt, b) => {
    const bh = cnt > 0 ? Math.max(3, (cnt / maxV) * (h - 10)) : 0;
    ctx.fillStyle = state.searchState.bookFilter === b ? pal.headerGold : (b < 39 ? pal.sparkOt : pal.sparkNt);
    if (state.searchState.bookFilter >= 0 && state.searchState.bookFilter !== b) ctx.globalAlpha = 0.35;
    ctx.fillRect(b * bw, h - bh - 3, Math.max(bw - 1, 1), bh);
    ctx.globalAlpha = 1;
  });
}

function renderSearchResultsView() {
  const isPl = state.uiLang === "pl";
  const ss = state.searchState;
  const otHits = ss.hits.filter((h) => h.b < 39).length;
  const ntHits = ss.hits.length - otHits;
  const booksWithHits = ss.perBook.map((cnt, b) => ({ b, cnt })).filter((x) => x.cnt > 0).sort((a, z) => z.cnt - a.cnt);

  const oq = isPl ? "„" : "“";
  $("searchResultsTitle").textContent = `${isPl ? "Wyniki dla" : "Results for"} ${oq}${ss.query}” (${fmt(ss.hits.length)})`;
  $("searchResultsStats").textContent = ss.hits.length === 0
    ? ""
    : (isPl
      ? `ST: ${fmt(otHits)} · NT: ${fmt(ntHits)} · w ${booksWithHits.length} księgach — wybierz księgę poniżej, aby zawęzić`
      : `OT: ${fmt(otHits)} · NT: ${fmt(ntHits)} · across ${booksWithHits.length} books — tap any book pill below to filter`);

  $("searchClearBookBtn")?.classList.toggle("hidden", ss.bookFilter < 0);
  const histWrap = $("searchHistWrap");
  if (histWrap) histWrap.classList.toggle("hidden", ss.hits.length === 0);
  if (ss.hits.length > 0) {
    $("searchHistBooks").innerHTML = booksWithHits.slice(0, 12).map(({ b, cnt }) =>
      `<button type="button" class="chip ${ss.bookFilter === b ? "active" : ""}" data-action="search-filter-book" data-b="${b}">${escapeHtml(bookName(b))} (${cnt})</button>`
    ).join("");
    drawSearchHistogram();
  } else {
    $("searchHistBooks").innerHTML = "";
  }

  const filtered = ss.bookFilter >= 0 ? ss.hits.filter((h) => h.b === ss.bookFilter) : ss.hits;
  const slice = filtered.slice(0, ss.shown);
  $("searchResultsList").innerHTML = filtered.length === 0
    ? `<div class="search-empty-state"><strong>${isPl ? "Brak dopasowań w wybranym zakresie i wydaniu." : "No matches in the selected scope and edition."}</strong><br/><span class="muted">${isPl ? "Spróbuj wpisać krótszy rdzeń słowa (np. „przymierz” zamiast pełnej odmiany) albo przełącz zakres na „Cała”." : "Try a shorter word stem or switch the scope to 'All'."}</span></div>`
    : slice.map((h) => `
        <div class="search-hit" role="button" tabindex="0" data-action="jump-reader" data-b="${h.b}" data-c="${h.c}" data-v="${h.v}">
          <strong style="color:var(--gold)">${escapeHtml(bookName(h.b))} ${h.c}:${h.v}</strong>
          <p style="font-size:0.83rem;margin-top:4px;color:var(--text-soft)">${highlightFoldedMatch(h.text, ss.foldedQ)}</p>
        </div>`).join("");

  const rem = filtered.length - slice.length;
  $("searchMoreWrap").classList.toggle("hidden", rem <= 0);
  if (rem > 0) {
    $("searchShowMoreBtn").textContent = isPl ? `Pokaż kolejne ${Math.min(40, rem)} (pozostało ${fmt(rem)})` : `Show next ${Math.min(40, rem)} (${fmt(rem)} left)`;
  }
}

function syncMarkReadBtn() {
  const btn = $("markReadBtn");
  if (!btn) return;
  const isDone = !!state.readChaps[chapKey(state.readerBook, state.readerChap)];
  btn.classList.toggle("is-read", isDone);
  if ($("markReadIcon")) $("markReadIcon").textContent = isDone ? "✓" : "○";
  if ($("markReadLabel")) $("markReadLabel").textContent = isDone ? t("markReadDone") : t("markReadIdle");
  btn.title = state.uiLang === "pl"
    ? (isDone ? "Przeczytano (kliknij, aby cofnąć)" : "Oznacz rozdział jako przeczytany")
    : (isDone ? "Read (click to undo)" : "Mark chapter as read");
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
      <div class="search-hit" role="button" tabindex="0" data-action="jump-reader" data-b="${b}" data-c="${c}" data-v="${v}">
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
  downloadBlob(lines.join("\n"), "text/markdown;charset=utf-8", isPl ? "biblia-notatki.md" : "bible-study-notes.md");
}

function exportBackupJson() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    bookmarks: state.bookmarks,
    notes: state.notes,
    studyDone: state.studyDone,
    readChaps: state.readChaps,
  };
  downloadBlob(JSON.stringify(payload, null, 2), "application/json", "biblia-kopia-studium.json");
  showToast(state.uiLang === "pl" ? "Wyeksportowano kopię zapasową JSON." : "JSON backup exported.");
}

function importBackupJson(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast(state.uiLang === "pl" ? "Plik jest za duży (maks. 2 MB)." : "Backup file too large (max 2 MB).");
    e.target.value = "";
    return;
  }
  const isPlainObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  const validVerseKey = (k) => {
    const m = /^(\d+):(\d+):(\d+)$/.exec(k);
    if (!m || !state.graph?.books) return null;
    const b = Number(m[1]), c = Number(m[2]), v = Number(m[3]);
    if (b < 0 || b >= 66 || c < 1 || c > state.graph.books[b].chapters || v < 1 || v > 200) return null;
    return [b, c, v];
  };
  const validChapKey = (k) => {
    const m = /^(\d+):(\d+)$/.exec(k);
    if (!m || !state.graph?.books) return false;
    const b = Number(m[1]), c = Number(m[2]);
    return b >= 0 && b < 66 && c >= 1 && c <= state.graph.books[b].chapters;
  };
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!isPlainObj(data)) throw new Error("Invalid format");
      if (isPlainObj(data.bookmarks)) {
        for (const [k, val] of Object.entries(data.bookmarks)) {
          const ref = validVerseKey(k);
          if (ref && val) state.bookmarks[k] = { b: ref[0], c: ref[1], v: ref[2], ts: Number(val.ts) || Date.now() };
        }
        writeStorage(STORAGE_KEYS.bookmarks, state.bookmarks);
      }
      if (isPlainObj(data.notes)) {
        for (const [k, val] of Object.entries(data.notes)) {
          const ref = validVerseKey(k);
          const txt = isPlainObj(val) && typeof val.text === "string" ? val.text.trim().slice(0, 4000) : "";
          if (ref && txt) state.notes[k] = { b: ref[0], c: ref[1], v: ref[2], text: txt, ts: Number(val.ts) || Date.now() };
        }
        writeStorage(STORAGE_KEYS.notes, state.notes);
      }
      if (isPlainObj(data.studyDone)) {
        for (const [k, val] of Object.entries(data.studyDone)) {
          if (/^[a-z0-9_]{2,64}$/i.test(k) && val) state.studyDone[k] = true;
        }
        writeStorage(STORAGE_KEYS.study, state.studyDone);
      }
      if (isPlainObj(data.readChaps)) {
        for (const [k, val] of Object.entries(data.readChaps)) {
          if (validChapKey(k) && val) state.readChaps[k] = Number(val) || Date.now();
        }
        writeStorage(STORAGE_KEYS.readChaps, state.readChaps);
      }
      updateBookmarkBadge();
      renderBookmarksDrawer();
      renderStudyPaths();
      renderReadingTracker();
      syncMarkReadBtn();
      renderReaderChapter();
      showToast(state.uiLang === "pl" ? "Kopia zapasowa wczytana!" : "Backup imported!");
    } catch {
      showToast(state.uiLang === "pl" ? "Nieprawidłowy plik kopii JSON." : "Invalid JSON backup file.");
    } finally {
      e.target.value = "";
    }
  };
  reader.readAsText(file);
}

function downloadBlob(content, mime, filename) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 500);
}

function highlightDiffWords(primaryText, secondaryText) {
  if (!state.diffMode || !secondaryText) return escapeHtml(primaryText);
  const norm = (w) => foldText(w).replace(/[^\p{L}\p{N}]/gu, "");
  const secSet = new Set(secondaryText.split(/\s+/).map(norm).filter(Boolean));
  return primaryText.split(/(\s+)/).map((tok) => {
    if (/^\s+$/.test(tok)) return tok;
    const nw = norm(tok);
    return nw.length >= 2 && !secSet.has(nw) ? `<span class="diff-word">${escapeHtml(tok)}</span>` : escapeHtml(tok);
  }).join("");
}

async function renderReaderChapter() {
  const seq = ++state._chapterSeq;
  const langs = [state.langPrimary, state.langSecondary, state.langTertiary].filter(Boolean);
  const needsFetch = langs.some((c) => !state.biblesCache[c]) || !state.xrefsCache[state.readerBook];
  if (needsFetch) {
    $("versesContainer").innerHTML = `<div class="reader-loading-inline"><div class="spinner"></div><span>${escapeHtml(t("loadingEdition"))}</span></div>`;
  }
  try {
    await Promise.all([...langs.map((c) => loadBibleEdition(c)), loadBookXrefs(state.readerBook)]);
  } catch (err) {
    if (seq !== state._chapterSeq) return;
    $("versesContainer").innerHTML = `<p class="muted" style="color:var(--neg)">${escapeHtml(err.message)}</p>`;
    return;
  }
  if (seq !== state._chapterSeq) return;

  const bInfo = state.graph.books[state.readerBook];
  const xrefs = state.xrefsCache[state.readerBook] || {};
  const langMetaMap = Object.fromEntries(state.editions.map((e) => [e.code, e]));

  // F-01: Render max verse count across ALL active editions (zero clipped WLC / Vulgate tail verses!)
  const lengths = langs.map((c) => state.biblesCache[c]?.[state.readerBook]?.[state.readerChap - 1]?.length || 0);
  const maxVerses = Math.max(0, ...lengths);
  const distinctLens = new Set(lengths);
  const vBanner = $("versificationBanner");
  if (vBanner) {
    if (distinctLens.size > 1) {
      const parts = langs.map((c, i) => `${langMetaMap[c]?.lang || c}: ${lengths[i]}`).join(" · ");
      const isPs = state.readerBook === 18;
      vBanner.classList.remove("hidden");
      vBanner.textContent = state.uiLang === "pl"
        ? `Różna numeracja wersetów (${parts})${isPs ? " — w hebrajskim tekście masoreckim nagłówek psalmu jest osobnym wersetem." : " — wyświetlamy pełny zakres wszystkich wybranych wydań."}`
        : `Different versification (${parts})${isPs ? " — Hebrew Masoretic text counts the psalm superscription as a separate verse." : " — showing full verse range across selected editions."}`;
    } else {
      vBanner.classList.add("hidden");
    }
  }

  $("readerHeading").textContent = `${bookName(state.readerBook)} ${state.readerChap}`;
  $("readerMetaBadge").textContent = `${bookAuthor(state.readerBook)} · ${formatYear(bInfo.year)}`;
  syncMarkReadBtn();
  syncReaderBookGuide();

  const rows = [];
  for (let vNum = 1; vNum <= maxVerses; vNum++) {
    const vk = verseKey(state.readerBook, state.readerChap, vNum);
    const xCount = (xrefs[`${state.readerChap}:${vNum}`] || []).length;
    const isBm = !!state.bookmarks[vk];
    const hasAudit = state.auditIndex.has(vk);
    const hasHub = state.hubIndex.has(vk);
    const primaryTxt = getVerseText(state.langPrimary, state.readerBook, state.readerChap, vNum);
    const secTxt = state.langSecondary ? getVerseText(state.langSecondary, state.readerBook, state.readerChap, vNum) : "";

    const colsHtml = langs.map((code, ci) => {
      const ed = langMetaMap[code];
      const isRtl = ed?.rtl || (ed?.rtl_ot && state.readerBook < 39);
      const rawTxt = getVerseText(code, state.readerBook, state.readerChap, vNum);
      let rendered;
      if (!rawTxt) rendered = `<span class="verse-missing" title="${escapeHtml(t("missingVerseNotice"))}">—</span>`;
      else if (state.diffMode && !isRtl && state.langSecondary) {
        rendered = ci === 0 ? highlightDiffWords(rawTxt, secTxt) : (ci === 1 ? highlightDiffWords(rawTxt, primaryTxt) : escapeHtml(rawTxt));
      } else rendered = escapeHtml(rawTxt);
      return `<div class="verse-col ${isRtl ? "rtl" : ""}">${langs.length > 1 ? `<span class="verse-lang-tag">${escapeHtml(ed?.lang || code)}</span>` : ""}<span class="verse-num">${vNum}</span>${rendered}</div>`;
    }).join("");

    const auditCaseForVerse = hasAudit ? state.auditIndex.get(vk) : null;
    const isPl = state.uiLang === "pl";
    const ctxBadges = (hasAudit || hasHub)
      ? `<span class="verse-context-badges">${hasAudit ? `<button type="button" class="v-ctx-pill is-audit" data-action="open-audit-case" data-q="${escapeHtml(auditCaseForVerse.ref_en)}" title="${isPl ? "Otwórz w Audycie Przekładów" : "Open in Translation Audit"}">${isPl ? "Audyt" : "Audit"}</button>` : ""}${hasHub ? `<button type="button" class="v-ctx-pill is-hub" data-action="open-hubs-tab" title="${isPl ? "Werset-zwornik (Top 40 Hubs)" : "Top-40 Bible Hub verse"}">#${state.hubIndex.get(vk).rank} Hub</button>` : ""}</span>`
      : "";
    const headLeft = `${isBm ? `<span class="verse-bm-star" title="${state.uiLang === "pl" ? "Zapisano w zakładkach" : "Bookmarked"}">★</span>` : ""}${ctxBadges}`;
    const headRight = xCount > 0 ? `<span class="verse-xref-pill">⇄ ${xCount}</span>` : "";
    const rowHead = (headLeft || headRight)
      ? `<div class="verse-row-head"><div class="verse-head-left">${headLeft}</div><div class="verse-head-right">${headRight}</div></div>`
      : "";

    rows.push(`
      <div class="verse-row ${vNum === state.readerSelectedVerse ? "selected" : ""}" role="button" tabindex="0" data-action="select-verse" data-verse="${vNum}">
        ${rowHead}
        <div class="verse-grid" data-cols="${langs.length}">${colsHtml}</div>
      </div>`);
  }
  $("versesContainer").innerHTML = rows.join("");
  if (state.xrefTab === "radar") renderChapterRadar();
}

function formatXrefLabel(tb, tc, tv, rng) {
  const startLbl = `${bookName(tb)} ${tc}:${tv}`;
  if (!rng) return startLbl;
  const [eb, ec, ev] = rng;
  if (eb === tb && ec === tc) return `${startLbl}–${ev}`;
  if (eb === tb) return `${startLbl}–${ec}:${ev}`;
  return `${startLbl} – ${bookName(eb)} ${ec}:${ev}`;
}

async function selectVerseInReader(vNum, updateHash = true) {
  const seq = ++state._verseSeq;
  state.readerSelectedVerse = vNum;
  if (updateHash && state.activeTab === "reader") {
    history.replaceState(null, "", `#reader/${state.readerBook}/${state.readerChap}/${vNum}`);
  }
  document.querySelectorAll(".verse-row").forEach((r) => r.classList.toggle("selected", parseInt(r.getAttribute("data-verse"), 10) === vNum));

  const vk = verseKey(state.readerBook, state.readerChap, vNum);
  $("bookmarkVerseBtn").textContent = state.bookmarks[vk] ? t("btnBookmarked") : t("btnBookmark");
  const existingNote = state.notes[vk]?.text || "";
  $("verseNoteInput").value = existingNote;
  $("deleteNoteBtn")?.classList.toggle("hidden", !existingNote);
  if (existingNote) $("noteEditorWrap")?.classList.remove("hidden");

  // Trail & context badges pane
  if (state.readerTrail.length > 0) {
    $("trailBar").innerHTML = state.readerTrail.map(([tb, tc, tv]) =>
      `<button type="button" class="trail-chip" data-action="jump-reader" data-b="${tb}" data-c="${tc}" data-v="${tv}" data-trail="0">${escapeHtml(bookName(tb))} ${tc}:${tv}</button> →`
    ).join(" ") + ` <strong style="color:var(--gold)">${escapeHtml(bookName(state.readerBook))} ${state.readerChap}:${vNum}</strong>`;
  } else {
    $("trailBar").innerHTML = `<span class="muted">${state.uiLang === "pl" ? "Kliknij dowolny odsyłacz, aby zbudować ścieżkę wędrówki." : "Click any cross-reference to build a study trail."}</span>`;
  }
  const extraItems = [];
  const auditCase = state.auditIndex.get(vk);
  if (auditCase) {
    extraItems.push(`<div class="conn-item" role="button" tabindex="0" data-action="open-audit-case" data-q="${escapeHtml(auditCase.ref_en)}"><div><strong>${state.uiLang === "pl" ? "Audyt przekładów" : "Translation Audit"}</strong><div class="muted" style="font-size:0.75rem">${escapeHtml(state.uiLang === "pl" ? auditCase.category_pl : auditCase.category_en)}</div></div><span class="badge">→</span></div>`);
  }
  const hubInfo = state.hubIndex.get(vk);
  if (hubInfo) {
    extraItems.push(`<div class="conn-item"><div><strong>#${hubInfo.rank} ${state.uiLang === "pl" ? "Węzeł (Hub) Biblii" : "Bible Hub Verse"}</strong><div class="muted" style="font-size:0.75rem">${fmt(hubInfo.deg)} ${escapeHtml(t("linksCount"))}</div></div><span class="badge">★</span></div>`);
  }
  const spInfo = state.studyIndex.get(vk);
  if (spInfo) {
    extraItems.push(`<div class="conn-item" role="button" tabindex="0" data-action="switch-tab" data-tab="hubs"><div><strong>${state.uiLang === "pl" ? "Ścieżka nauki" : "Study Path"}</strong><div class="muted" style="font-size:0.75rem">${escapeHtml(state.uiLang === "pl" ? spInfo.title_pl : spInfo.title_en)}</div></div><span class="badge">→</span></div>`);
  }
  if ($("verseExtraBadges")) $("verseExtraBadges").innerHTML = extraItems.join("");
  renderVerseLexiconBox(state.readerBook, state.readerChap, vNum);

  const xrefs = await loadBookXrefs(state.readerBook);
  if (seq !== state._verseSeq) return;
  const allLinks = xrefs[`${state.readerChap}:${vNum}`] || [];
  const curBook = state.graph.books[state.readerBook];
  const curText = getVerseText(state.langPrimary, state.readerBook, state.readerChap, vNum);

  let links = state.xrefFilter === "all" ? allLinks : allLinks.filter((e) => state.graph.books[e[0]].testament === state.xrefFilter);
  if (state.xrefInnerQuery) {
    links = links.filter((e) => {
      const refStr = foldText(`${bookName(e[0])} ${e[1]}:${e[2]}`);
      const txtStr = foldText(getVerseText(state.langPrimary, e[0], e[1], e[2]));
      return refStr.includes(state.xrefInnerQuery) || txtStr.includes(state.xrefInnerQuery);
    });
  }

  $("xrefTitle").textContent = `${bookName(state.readerBook)} ${state.readerChap}:${vNum}`;
  $("xrefCountBadge").textContent = links.length === allLinks.length ? String(allLinks.length) : `${links.length} / ${allLinks.length}`;
  $("xrefSelectedVerse").innerHTML = `<strong style="color:var(--gold)">${escapeHtml(bookName(state.readerBook))} ${state.readerChap}:${vNum}</strong><br/>${escapeHtml(curText)}`;
  updateMobileXrefBar();

  if (links.length === 0) {
    if (allLinks.length > 0) {
      $("xrefList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? `Brak dopasowań w filtrze, ale werset ma ${allLinks.length} odsyłaczy.` : `No matches for filter (${allLinks.length} total).`} <button type="button" class="btn-ghost btn-sm" style="margin-top:8px" data-action="reset-xfilter">${escapeHtml(t("xrefAll"))}</button></p>`;
    } else {
      $("xrefList").innerHTML = `<p class="muted">${state.uiLang === "pl" ? "Brak odsyłaczy dla tego wersetu." : "No recorded cross-references for this verse."}</p>`;
    }
    return;
  }

  const limit = state.xrefShowAll ? links.length : Math.min(25, links.length);
  const shown = links.slice(0, limit);
  const moreBtn = links.length > limit
    ? `<button type="button" class="btn-ghost btn-sm" style="width:100%" data-action="xref-show-all">${state.uiLang === "pl" ? `Pokaż wszystkie (${links.length})` : `Show all (${links.length})`}</button>`
    : "";

  $("xrefList").innerHTML = shown.map((entry) => {
    const [tb, tc, tv, votes, rng] = entry;
    const targetBook = state.graph.books[tb];
    const isOT = targetBook.testament === "OT";
    const lbl = formatXrefLabel(tb, tc, tv, rng);
    return `
      <div class="xref-item" role="button" tabindex="0" data-action="jump-reader" data-b="${tb}" data-c="${tc}" data-v="${tv}">
        <div class="xref-item-top">
          <strong>${escapeHtml(lbl)}</strong>
          <span class="xref-item-meta">
            <span class="${isOT ? "tag-ot" : "tag-nt"}">${isOT ? t("ot") : t("nt")}</span>
            <span class="muted xref-nowrap">~${Math.abs(curBook.year - targetBook.year)} ${escapeHtml(t("yearsApart"))}</span>
            <span class="muted xref-nowrap">★ ${votes}</span>
          </span>
        </div>
        <div class="xref-item-text">${escapeHtml(getVerseText(state.langPrimary, tb, tc, tv))}</div>
      </div>`;
  }).join("") + moreBtn;
}

function renderChapterRadar() {
  const box = $("chapRadarBox");
  if (!box || !state.xrefsCache[state.readerBook]) return;
  const xrefs = state.xrefsCache[state.readerBook];
  const prefix = `${state.readerChap}:`;
  const targetChaps = new Map();
  let totalLinks = 0;
  Object.entries(xrefs).forEach(([cv, lst]) => {
    if (!cv.startsWith(prefix)) return;
    lst.forEach(([tb, tc]) => {
      totalLinks++;
      const k = `${tb}:${tc}`;
      targetChaps.set(k, (targetChaps.get(k) || 0) + 1);
    });
  });
  const top = Array.from(targetChaps.entries())
    .sort((a, z) => z[1] - a[1])
    .filter(([k]) => k !== `${state.readerBook}:${state.readerChap}`)
    .slice(0, 15);
  const isPl = state.uiLang === "pl";
  box.innerHTML = `<div class="muted" style="font-size:0.8rem;margin-bottom:6px">${isPl ? `Rozdział ${bookName(state.readerBook)} ${state.readerChap} ma łącznie <strong>${fmt(totalLinks)}</strong> odsyłaczy. Najsilniej łączy się z:` : `${bookName(state.readerBook)} ${state.readerChap} has <strong>${fmt(totalLinks)}</strong> total links. Top connected chapters:`}</div>` +
    top.map(([k, cnt]) => {
      const [tb, tc] = k.split(":").map(Number);
      const isOT = state.graph.books[tb].testament === "OT";
      return `<div class="conn-item" role="button" tabindex="0" data-action="jump-reader" data-b="${tb}" data-c="${tc}" data-v="1">
        <div><strong>${escapeHtml(bookName(tb))} ${tc}</strong> <span class="${isOT ? "tag-ot" : "tag-nt"}">${isOT ? t("ot") : t("nt")}</span></div>
        <span class="badge">${fmt(cnt)}</span>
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
      <div class="takeaway-card"><div class="takeaway-metric">${bible.long_dist_motifs_per_100k}</div><div class="takeaway-label">Biblia (~40 autorów, ~1 500 lat)</div><div class="takeaway-sub">powracających rzadkich motywów na 100 tys. słów (≥25% dystansu)</div></div>
      <div class="takeaway-card is-neg"><div class="takeaway-metric">${ratio}× mniej</div><div class="takeaway-label">Antologia 4 autorów (${ctrl.long_dist_motifs_per_100k})</div><div class="takeaway-sub">Platon, Marek Aureliusz, Austen, Darwin — ten sam algorytm</div></div>
      <div class="takeaway-card is-info"><div class="takeaway-metric">${works[1].long_dist_motifs_per_100k} / ${works[2].long_dist_motifs_per_100k}</div><div class="takeaway-label">Szekspir / Wojna i pokój</div><div class="takeaway-sub">dzieła pojedynczych autorów (bez powiązań między stuleciami)</div></div>`
    : `
      <div class="takeaway-card"><div class="takeaway-metric">${bible.long_dist_motifs_per_100k}</div><div class="takeaway-label">Bible (~40 authors, ~1,500 yrs)</div><div class="takeaway-sub">recurring rare motifs per 100k words (≥25% apart)</div></div>
      <div class="takeaway-card is-neg"><div class="takeaway-metric">${ratio}× lower</div><div class="takeaway-label">4-author control (${ctrl.long_dist_motifs_per_100k})</div><div class="takeaway-sub">Plato, Marcus Aurelius, Austen, Darwin — same algorithm</div></div>
      <div class="takeaway-card is-info"><div class="takeaway-metric">${works[1].long_dist_motifs_per_100k} / ${works[2].long_dist_motifs_per_100k}</div><div class="takeaway-label">Shakespeare / War & Peace</div><div class="takeaway-sub">single-author classics without multi-century spans</div></div>`;

  $("compTable").querySelector("tbody").innerHTML = works.map((w, idx) => `
    <tr class="${idx === 0 ? "bible-row" : (idx === works.length - 1 ? "ctrl-row" : "")}">
      <td>${escapeHtml(isPl ? w.name_pl : w.name_en)}</td>
      <td class="td-wide" data-label="${escapeHtml(t("thAuthors"))}"><span class="muted">${escapeHtml(isPl ? (w.authors_pl || w.authors) : (w.authors_en || w.authors))}</span> · <small class="muted">${escapeHtml(isPl ? (w.era_pl || w.era) : (w.era_en || w.era))}</small></td>
      <td data-label="${escapeHtml(t("thWords"))}">${fmt(w.total_words)}</td>
      <td data-label="${escapeHtml(t("thMotifs"))}"><strong style="color:${idx === 0 ? "var(--gold)" : "var(--text)"}">${w.long_dist_motifs_per_100k}</strong></td>
      <td data-label="${escapeHtml(t("thLrSim"))}">${(w.mean_lr_sim * 100).toFixed(2)}%</td>
      <td data-label="${escapeHtml(t("thCrossHalf"))}">${(w.mean_cross_half_sim * 100).toFixed(2)}%</td>
      <td data-label="${escapeHtml(t("thDensity"))}">${(w.lr_graph_density * 100).toFixed(1)}%</td>
    </tr>`).join("");

  const maxMotif = Math.max(...works.map((w) => w.long_dist_motifs_per_100k));
  $("motifsBarChart").innerHTML = works.map((w, idx) => `
    <div class="bar-row">
      <div class="bar-meta"><span>${escapeHtml(isPl ? w.name_pl : w.name_en)}</span><strong>${w.long_dist_motifs_per_100k}</strong></div>
      <div class="bar-track"><div class="bar-fill ${idx === 0 ? "is-bible" : (idx === works.length - 1 ? "is-ctrl" : "")}" style="width:${(w.long_dist_motifs_per_100k / maxMotif) * 100}%"></div></div>
    </div>`).join("");

  $("methodList").innerHTML = isPl
    ? `<li><strong>Zero faworyzowania:</strong> Nie używamy tu ręcznej bazy 341 tys. odsyłaczy biblijnych — wszystkie 7 dzieł przechodzi przez identyczny, nienadzorowany skrypt TF-IDF.</li>
       <li><strong>Powieść 1 autora:</strong> W <em>Wojnie i pokoju</em> jeden autor przez 6 lat powtarza te same imiona bohaterów, co naturalnie podnosi surowe podobieństwo leksykalne (9,15%).</li>
       <li><strong>Fenomen wieloautorski Biblii:</strong> Antologia 4 autorów z różnych epok spada do <strong>41,6</strong>. Biblia (~40 autorów, ~1500 lat) utrzymuje <strong>360,0</strong>, co dowodzi niezwykłej spójności tematycznej.</li>
       <li><strong>Homer i Koran:</strong> Epika ustna Homera obfituje w stałe epitety, a Koran powstał w jednym źródle (23 lata) z regularnymi refrenami. Biblia łączy gęstość motywów z rozpiętością 15 stuleci.</li>`
    : `<li><strong>Zero bias:</strong> Deliberately excludes hand-curated Bible cross-references — all 7 works run through the exact same unsupervised TF-IDF pipeline.</li>
       <li><strong>Single-author novels:</strong> In <em>War and Peace</em>, one author over 6 years repeats character names, raising raw cosine overlap (9.15%).</li>
       <li><strong>Multi-author phenomenon:</strong> Combining 4 authors across eras drops motif reuse to <strong>41.6</strong>. The Bible (~40 authors, ~1,500 years) sustains <strong>360.0</strong>.</li>
       <li><strong>Homer & Quran:</strong> Oral epic uses formulaic epithets; the Quran spans 23 years from one source with refrains. The Bible uniquely pairs dense motifs with 15 centuries of composition.</li>`;

  $("heatmapsGrid").innerHTML = works.map((w, idx) => `
    <div class="heatmap-card ${idx === 0 ? "is-bible" : ""}">
      <div><strong style="font-size:0.84rem;color:${idx === 0 ? "var(--gold)" : "var(--text)"}">${escapeHtml(isPl ? w.name_pl : w.name_en)}</strong><div class="muted" style="font-size:0.72rem">${escapeHtml(isPl ? (w.authors_pl || w.authors) : (w.authors_en || w.authors))}</div></div>
      <canvas id="heat-${idx}" class="heatmap-canvas" width="160" height="160" role="img" aria-label="${escapeHtml(isPl ? w.name_pl : w.name_en)}"></canvas>
      <div class="muted" style="font-size:0.73rem">${isPl ? "Motywy:" : "Motifs:"} <strong>${w.long_dist_motifs_per_100k}</strong></div>
    </div>`).join("");

  const isLight = state.theme === "light";
  works.forEach((w, idx) => {
    const c = $(`heat-${idx}`), ctx = c.getContext("2d"), N = w.heatmap.length, cell = c.width / N;
    for (let r = 0; r < N; r++) {
      for (let col = 0; col < N; col++) {
        const norm = Math.min(w.heatmap[r][col] / 0.22, 1);
        ctx.fillStyle = isLight
          ? `rgb(${Math.floor(246 - norm * (idx === 0 ? 105 : 215))},${Math.floor(241 - norm * (idx === 0 ? 160 : 165))},${Math.floor(231 - norm * (idx === 0 ? 220 : 50))})`
          : `rgb(${Math.floor(12 + norm * (idx === 0 ? 235 : 90))},${Math.floor(18 + norm * (idx === 0 ? 175 : 165))},${Math.floor(35 + norm * (idx === 0 ? 75 : 220))})`;
        ctx.fillRect(col * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  });
}

// ==================== TAB 6: CANON TEST (85 BOOKS + CLICKABLE PCA + FULL TABLE) ====================
let canonPoints = [];

function populateCanonBookSelect() {
  const sel = $("canonBookSelect");
  if (!sel || !state.canonTest) return;
  const isPl = state.uiLang === "pl";
  const prev = sel.value || String(state.canonSelectedIdx);
  sel.innerHTML = `<option value="-1">${isPl ? "— Wybierz z 85 tekstów —" : "— Pick from 85 texts —"}</option>` +
    state.canonTest.books.map((b, i) => `<option value="${i}">${i + 1}. ${escapeHtml(isPl ? b.name_pl : b.name_en)} (${b.z_score >= 0 ? "+" : ""}${b.z_score}σ)</option>`).join("");
  if (prev && Number(prev) >= -1 && Number(prev) < state.canonTest.books.length) sel.value = prev;
  if (state.canonSelectedIdx >= 0 && state.canonTest.books[state.canonSelectedIdx]) {
    renderCanonSelectedBar(state.canonTest.books[state.canonSelectedIdx]);
  }
}

function renderCanonSelectedBar(b) {
  const bar = $("canonSelectedBar");
  if (!bar) return;
  if (!b) { bar.classList.add("hidden"); return; }
  const isPl = state.uiLang === "pl";
  const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
  bar.classList.remove("hidden");
  bar.innerHTML = `
    <div>
      <strong style="color:var(--gold)">${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong>
      <span class="muted"> · ${escapeHtml(isPl ? b.group_label_pl : b.group_label_en)} · KJV <strong>${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</strong> / WEB <strong>${b.z_score_web >= 0 ? "+" : ""}${b.z_score_web}σ</strong></span>
      <div class="muted" style="font-size:0.76rem">${isPl ? "Najbliżej:" : "Nearest:"} ${escapeHtml(nbs)}</div>
    </div>
    ${b.idx < 66 ? `<button type="button" class="btn-primary btn-sm" data-action="jump-reader" data-b="${b.idx}" data-c="1" data-v="1">${escapeHtml(t("readBookBtn"))}</button>` : ""}
  `;
}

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
  $("canonBookSelect")?.addEventListener("change", (e) => {
    const idx = parseInt(e.target.value, 10);
    state.canonSelectedIdx = idx;
    const b = idx >= 0 ? state.canonTest?.books[idx] : null;
    if (b && !state.canonVisibleGroups.has(b.group)) {
      state.canonVisibleGroups.add(b.group);
      document.querySelectorAll("#canonGroupChips input[type=checkbox]").forEach((cb) => {
        if (cb.value === b.group || (cb.value === "deutero" && b.group === "ot_apocrypha")) cb.checked = true;
      });
    }
    renderCanonSelectedBar(b);
    drawCanonMap();
  });
  document.querySelectorAll("#canonTableToggle .seg-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#canonTableToggle .seg-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.canonTableMode = btn.getAttribute("data-ctable");
      renderCanonTable();
    });
  });

  const canvas = $("canonMapCanvas"), tooltip = $("canonTooltip");
  const findNearest = (mx, my) => {
    let best = null, bestD = 260;
    for (const p of canonPoints) {
      const d = (mx - p.px) ** 2 + (my - p.py) ** 2;
      if (d < bestD) { bestD = d; best = p; }
    }
    return best;
  };
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const best = findNearest(mx, my);
    if (best) {
      const b = best.b, isPl = state.uiLang === "pl";
      const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
      canvas.style.cursor = "pointer";
      tooltip.classList.remove("hidden");
      tooltip.style.left = Math.max(8, Math.min(mx + 14, rect.width - 260)) + "px";
      tooltip.style.top = Math.max(8, my - 80) + "px";
      tooltip.innerHTML = `<strong class="tip-title">${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong><br/><span class="tip-sub">${escapeHtml(isPl ? b.group_label_pl : b.group_label_en)} · ${escapeHtml(isPl ? (b.era_pl || b.era) : (b.era_en || b.era))}</span><br/><span>KJV: <strong>${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</strong> · WEB: <strong>${b.z_score_web >= 0 ? "+" : ""}${b.z_score_web}σ</strong></span><br/><small class="tip-sub">${isPl ? "Najbliżej:" : "Nearest:"} ${escapeHtml(nbs)}</small>`;
    } else { canvas.style.cursor = "default"; tooltip.classList.add("hidden"); }
  });
  canvas.addEventListener("pointerleave", () => tooltip.classList.add("hidden"));
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const best = findNearest(e.clientX - rect.left, e.clientY - rect.top);
    state.canonSelectedIdx = best ? best.b.idx : -1;
    if ($("canonBookSelect")) $("canonBookSelect").value = String(state.canonSelectedIdx);
    renderCanonSelectedBar(best ? best.b : null);
    drawCanonMap();
  });
}

function renderCanonTable() {
  if (!state.canonTest) return;
  const isPl = state.uiLang === "pl";
  const rows = state.canonTableMode === "all" ? state.canonTest.books : state.canonTest.books.slice(66);
  $("apoDetailTable").querySelector("tbody").innerHTML = rows.map((b) => {
    const cls = b.group === "nt_apocrypha" ? "ctrl-row" : (b.group === "fathers" ? "fathers-row" : "");
    const nbs = b.top_canon_neighbors.map((n) => `${isPl ? n.pl : n.en} (${(n.sim * 100).toFixed(0)}%)`).join(", ");
    return `
      <tr class="${cls}">
        <td>${b.idx < 66 ? `<button type="button" class="btn-ghost btn-sm" data-action="jump-reader" data-b="${b.idx}" data-c="1" data-v="1">${escapeHtml(isPl ? b.name_pl : b.name_en)}</button>` : `<strong>${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong>`}</td>
        <td data-label="${escapeHtml(t("thGroup"))}"><span class="muted">${escapeHtml(isPl ? b.group_label_pl : b.group_label_en)}</span></td>
        <td data-label="${escapeHtml(t("thEra"))}"><span class="muted">${escapeHtml(isPl ? (b.era_pl || b.era) : (b.era_en || b.era))}</span></td>
        <td data-label="${escapeHtml(t("thTokens"))}">${fmt(b.words)}</td>
        <td data-label="${escapeHtml(t("thCanonFit"))}">${(b.sim_canon * 100).toFixed(2)}%</td>
        <td data-label="${escapeHtml(t("thZscore"))}"><span class="${b.z_score < 0 ? "delta-neg" : "delta-pos"}">${b.z_score >= 0 ? "+" : ""}${b.z_score}σ</span> / <span class="${b.z_score_web < 0 ? "delta-neg" : "delta-pos"}">${b.z_score_web >= 0 ? "+" : ""}${b.z_score_web}σ</span></td>
        <td data-label="${escapeHtml(t("thOtFit"))}">${(b.sim_ot * 100).toFixed(2)}%</td>
        <td class="td-wide" data-label="${escapeHtml(t("thNeighbors"))}"><small class="muted">${escapeHtml(nbs)}</small></td>
      </tr>`;
  }).join("");
}

function renderCanonTest() {
  if (!state.canonTest) return;
  const isPl = state.uiLang === "pl";
  const scs = state.canonTest.scenarios;
  const scGnostic = scs[4], scFathers = scs[3];

  $("canonHighlight").innerHTML = isPl
    ? `
      <div class="takeaway-card is-neg"><div class="takeaway-metric">−1,13σ (${scGnostic.delta_dens_pct}%)</div><div class="takeaway-label">7 ewangelii gnostyckich / NT</div><div class="takeaway-sub">Wszystkie 7 ma ujemny wynik także po kontroli długości (340 tok.)</div></div>
      <div class="takeaway-card is-pos"><div class="takeaway-metric">−0,15σ (+${scFathers.delta_ot_nt_pct}%)</div><div class="takeaway-label">Ojcowie Apostolscy (kontrola)</div><div class="takeaway-sub">Blisko kanonu; 1 Klemens i Barnaba wzmacniają most ST ↔ NT</div></div>
      <div class="takeaway-card is-info"><div class="takeaway-metric">+1,04σ → −1,51σ</div><div class="takeaway-label">Poprawka długości: 1 Henoch</div><div class="takeaway-sub">Ignacy (688 tok.) wraca z −1,00σ do +0,01σ — szczegóły w Metodologii</div></div>`
    : `
      <div class="takeaway-card is-neg"><div class="takeaway-metric">−1.13σ (${scGnostic.delta_dens_pct}%)</div><div class="takeaway-label">7 Gnostic / NT apocrypha</div><div class="takeaway-sub">All 7 remain negative even under 340-token length control</div></div>
      <div class="takeaway-card is-pos"><div class="takeaway-metric">−0.15σ (+${scFathers.delta_ot_nt_pct}%)</div><div class="takeaway-label">Apostolic Fathers (control)</div><div class="takeaway-sub">Inside canonical range; 1 Clement & Barnabas lift OT ↔ NT</div></div>
      <div class="takeaway-card is-info"><div class="takeaway-metric">+1.04σ → −1.51σ</div><div class="takeaway-label">Length fix: 1 Enoch</div><div class="takeaway-sub">Short Ignatius (688 tok.) recovers from −1.00σ to +0.01σ</div></div>`;

  const fmtD = (val) => `<span class="${val > 0 ? "delta-pos" : (val < 0 ? "delta-neg" : "delta-neu")}">${val > 0 ? "+" : ""}${val}%</span>`;
  $("canonScenarioTable").querySelector("tbody").innerHTML = scs.map((sc, i) => `
    <tr class="${i === 0 ? "bible-row" : (i === 3 ? "fathers-row" : (i === 4 ? "ctrl-row" : ""))}">
      <td>${escapeHtml(isPl ? sc.name_pl : sc.name_en)}</td>
      <td data-label="${escapeHtml(t("thBooksCnt"))}">${sc.book_count}</td>
      <td data-label="${escapeHtml(t("thMeanSim"))}">${(sc.mean_sim * 100).toFixed(2)}% ${i > 0 ? `(${fmtD(sc.delta_sim_pct)})` : ""}</td>
      <td data-label="${escapeHtml(t("thGraphDens"))}">${(sc.graph_density * 100).toFixed(1)}% ${i > 0 ? `(${fmtD(sc.delta_dens_pct)})` : ""}</td>
      <td data-label="${escapeHtml(t("thOtNtBridge"))}">${(sc.ot_nt_bridge * 100).toFixed(2)}% ${i > 0 ? `(${fmtD(sc.delta_ot_nt_pct)})` : ""}</td>
    </tr>`).join("");

  const gospels = state.canonTest.gospel_compare;
  const maxG = Math.max(...gospels.map((g) => g.sim_canon));
  $("gospelShowdownChart").innerHTML = gospels.map((g) => {
    const isCanon = g.group === "canon_nt";
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${isCanon ? "✦ " : ""}${escapeHtml(isPl ? g.name_pl : g.name_en)}</span>
          <span><strong style="color:${isCanon ? "var(--gold)" : "var(--neg)"}">${(g.sim_canon * 100).toFixed(2)}%</strong>
          <small class="muted"> (${g.z_score >= 0 ? "+" : ""}${g.z_score}σ / WEB ${g.z_score_web >= 0 ? "+" : ""}${g.z_score_web}σ)</small></span>
        </div>
        <div class="bar-track"><div class="bar-fill ${isCanon ? "is-bible" : "is-ctrl"}" style="width:${(g.sim_canon / maxG) * 100}%"></div></div>
      </div>`;
  }).join("");

  renderCanonTable();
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
  const pad = W < 440 ? 28 : 42, isPl = state.uiLang === "pl";
  ctx.strokeStyle = pal.grid;
  ctx.beginPath(); ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2); ctx.moveTo(W / 2, pad); ctx.lineTo(W / 2, H - pad); ctx.stroke();

  const colors = { canon_ot: "#d97706", canon_nt: "#0284c7", deutero: "#059669", ot_apocrypha: "#059669", fathers: "#9333ea", nt_apocrypha: "#dc2626" };
  canonPoints = state.canonTest.books
    .filter((b) => state.canonVisibleGroups.has(b.group))
    .map((b) => ({ b, px: pad + ((b.x + 1) / 2) * (W - pad * 2), py: pad + ((1 - b.y) / 2) * (H - pad * 2) }));

  canonPoints.forEach(({ b, px, py }) => {
    const isSel = b.idx === state.canonSelectedIdx;
    ctx.fillStyle = colors[b.group] || "#fff";
    ctx.beginPath();
    if (b.group === "nt_apocrypha") { ctx.moveTo(px, py - 6.5); ctx.lineTo(px + 6, py + 5); ctx.lineTo(px - 6, py + 5); ctx.closePath(); ctx.fill(); }
    else if (b.group === "deutero" || b.group === "ot_apocrypha") { ctx.moveTo(px, py - 5.5); ctx.lineTo(px + 5.5, py); ctx.lineTo(px, py + 5.5); ctx.lineTo(px - 5.5, py); ctx.closePath(); ctx.fill(); }
    else if (b.group === "fathers") ctx.fillRect(px - 4.5, py - 4.5, 9, 9);
    else { ctx.arc(px, py, isSel ? 5.8 : 4.3, 0, Math.PI * 2); ctx.fill(); }
    if (isSel) {
      ctx.save();
      ctx.strokeStyle = pal.nodeRing;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(px, py, 9.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  });

  const placedBoxes = [];
  const labelCandidates = canonPoints.filter(({ b }) =>
    b.group === "nt_apocrypha" || b.group === "fathers" || b.idx === 0 || b.idx === 18 || b.idx === 39 || b.idx === 42 || b.idx === 65
  );
  const shortLabel = (b) => {
    const map = {
      gospel_of_thomas: isPl ? "Tomasz" : "Thomas", gospel_of_philip: isPl ? "Filip" : "Philip",
      gospel_of_truth: isPl ? "Prawda" : "Truth", gospel_of_mary: isPl ? "Maria M." : "Mary M.",
      apocryphon_of_john: isPl ? "Ap. Jana" : "Ap. John", infancy_thomas: isPl ? "Dziec. Tom." : "Inf. Thos.",
      gospel_of_peter: isPl ? "Piotr" : "Peter", didache: "Didache",
      first_clement: isPl ? "1 Klem." : "1 Clem.", epistle_barnabas: isPl ? "Barnaba" : "Barnabas",
      ignatius_romans: isPl ? "Ignacy" : "Ignatius",
    };
    return map[b.id] || (isPl ? b.name_pl : b.name_en);
  };
  ctx.font = "bold 9px Inter, sans-serif";
  const haloColor = pal.isLight ? "rgba(250,246,238,0.92)" : "rgba(7,10,18,0.9)";
  labelCandidates.forEach(({ b, px, py }) => {
    const lbl = shortLabel(b);
    const w = ctx.measureText(lbl).width + 12, h = 16;
    const offsets = [[8, 3], [-w - 4, 3], [8, -10], [-w - 4, -10], [8, 15], [-w - 4, 15], [-w / 2, -12], [-w / 2, 17]];
    for (const [dx, dy] of offsets) {
      const bx = px + dx, by = py + dy - h + 3;
      if (bx < 6 || bx + w > W - 6 || by < 14 || by + h > H - 14) continue;
      if (!placedBoxes.some((r) => !(bx + w < r.x || bx > r.x + r.w || by + h < r.y || by > r.y + r.h))) {
        placedBoxes.push({ x: bx, y: by, w, h });
        ctx.save();
        ctx.lineJoin = "round";
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = haloColor;
        ctx.textAlign = "left";
        ctx.strokeText(lbl, bx + 3, py + dy);
        ctx.fillStyle = b.group === "nt_apocrypha" ? pal.gnosticLbl : (b.group === "fathers" ? pal.fathersLbl : pal.canonLbl);
        ctx.fillText(lbl, bx + 3, py + dy);
        ctx.restore();
        break;
      }
    }
  });
  ctx.fillStyle = pal.axisLabel;
  ctx.font = "600 9px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(isPl ? "← Klaster ST (Hebrajski)" : "← OT Cluster", 10, H - 8);
  ctx.textAlign = "right";
  ctx.fillText(isPl ? "Klaster NT (Grecki) →" : "NT Cluster →", W - 10, H - 8);
}

// ==================== TAB 7: TRANSLATION AUDIT (22 CASES) ====================
function setupAuditControls() {
  document.querySelectorAll("#auditFilterChips .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#auditFilterChips .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.auditGroup = btn.getAttribute("data-group");
      renderTranslationAudit();
    });
  });
  document.querySelectorAll("#auditVerdictChips .chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      document.querySelectorAll("#auditVerdictChips .chip").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.auditVerdict = btn.getAttribute("data-verdict");
      renderTranslationAudit();
    });
  });
  let auditTimer = null;
  $("auditSearchInput").addEventListener("input", (e) => {
    clearTimeout(auditTimer);
    auditTimer = setTimeout(() => {
      state.auditQuery = foldText(e.target.value.trim());
      renderTranslationAudit();
    }, 150);
  });
}

function renderTranslationAudit() {
  if (!state.translationAudit) return;
  const isPl = state.uiLang === "pl";
  const cases = state.translationAudit.cases.filter((c) => {
    if (state.auditGroup !== "all" && c.group !== state.auditGroup) return false;
    if (state.auditVerdict !== "all" && c.verdict !== state.auditVerdict) return false;
    if (state.auditQuery) {
      const blob = foldText(`${c.ref_pl} ${c.ref_en} ${c.category_pl} ${c.category_en} ${c.analysis_pl} ${c.analysis_en} ${c.shared_pl || ""} ${c.ubg_text}`);
      if (!blob.includes(state.auditQuery)) return false;
    }
    return true;
  });

  if (cases.length === 0) {
    $("auditCardsGrid").innerHTML = `<p class="muted">${isPl ? "Brak wyników dla wybranego filtra." : "No cases match your filter."} <button type="button" class="btn-ghost btn-sm" style="margin-left:8px" data-action="reset-audit">${isPl ? "Wyczyść filtry" : "Reset filters"}</button></p>`;
    return;
  }

  $("auditCardsGrid").innerHTML = cases.map((c) => {
    const isRtlOrig = c.b < 39;
    const verdict = c.verdict || "distinctive";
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
          <div class="audit-head-main">
            <div class="audit-head-badges">
              <strong style="font-size:1.08rem;color:var(--gold)">${escapeHtml(isPl ? c.ref_pl : c.ref_en)}</strong>
              <span class="badge">${escapeHtml(isPl ? c.category_pl : c.category_en)}</span>
              <span class="badge" style="${badgeStyle}">${verdictLabel}</span>
            </div>
            <div class="audit-change-note">${escapeHtml(isPl ? c.change_type_pl : c.change_type_en)}</div>
          </div>
          <button type="button" class="btn-primary btn-sm" data-action="jump-reader" data-b="${c.b}" data-c="${c.c}" data-v="${c.v}">${isPl ? "Otwórz w czytniku" : "Open in Reader"}</button>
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

// ==================== TAB 8: PATHFINDER, QUIZ, TRACKER, STUDY PATHS & HUBS ====================
function setupPathfinder() {
  $("pfBookA")?.addEventListener("change", (e) => populatePfChapSelect("pfChapA", parseInt(e.target.value, 10), 1));
  $("pfBookB")?.addEventListener("change", (e) => populatePfChapSelect("pfChapB", parseInt(e.target.value, 10), 1));
  $("pfFindBtn")?.addEventListener("click", runPathfinder);
}

function runPathfinder() {
  const bA = parseInt($("pfBookA").value, 10);
  const bB = parseInt($("pfBookB").value, 10);
  const cA = Math.max(1, Math.min(state.graph.books[bA].chapters, parseInt($("pfChapA").value, 10) || 1));
  const cB = Math.max(1, Math.min(state.graph.books[bB].chapters, parseInt($("pfChapB").value, 10) || 1));
  const start = state.graph.books[bA].chap_offset + cA - 1;
  const goal = state.graph.books[bB].chap_offset + cB - 1;
  const box = $("pfResult");
  const isPl = state.uiLang === "pl";
  if (start === goal) {
    box.innerHTML = `<span class="muted">${isPl ? "Wybrałeś ten sam rozdział." : "You picked the same chapter."}</span>`;
    return;
  }

  // Weighted-preference BFS using chapter arcs (strongest bridges first)
  const adj = new Map();
  for (const [u, v, w] of state.graph.arcs) {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push([v, w]);
    adj.get(v).push([u, w]);
  }
  adj.forEach((lst) => lst.sort((a, z) => z[1] - a[1]));

  const queue = [start];
  const prev = new Map([[start, null]]);
  let found = false;
  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur === goal) { found = true; break; }
    const nbrs = adj.get(cur) || [];
    for (const [nxt] of nbrs) {
      if (!prev.has(nxt)) {
        prev.set(nxt, cur);
        queue.push(nxt);
      }
    }
  }
  if (!found) {
    box.innerHTML = `<span class="muted">${isPl ? "Brak ścieżki o wadze ≥3 między tymi rozdziałami — spróbuj inny rozdział." : "No path found at weight ≥3 between these chapters."}</span>`;
    return;
  }
  const path = [];
  for (let cur = goal; cur !== null; cur = prev.get(cur)) path.push(cur);
  path.reverse();
  box.innerHTML = path.map((chIdx, idx) => {
    const b = findBookByChapOffset(chIdx);
    const ch = chIdx - b.chap_offset + 1;
    return `<button type="button" class="chain-step" data-action="jump-reader" data-b="${b.id}" data-c="${ch}" data-v="1">
      <strong>${escapeHtml(bookName(b.id))} ${ch}</strong>
      <span>${formatYear(b.year)} · ${b.testament === "OT" ? t("ot") : t("nt")}</span>
    </button>${idx < path.length - 1 ? `<span class="chain-arrow">→</span>` : ""}`;
  }).join("");
}

function setupQuiz() {
  renderNextQuizQuestion();
}

function renderNextQuizQuestion() {
  const list = state.graph?.top_cross_testament || [];
  if (list.length < 4 || !$("quizBody")) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  const [ob, oc, ov] = pick.ot, [nb, nc, nv] = pick.nt;

  const choices = new Set([ob]);
  while (choices.size < 4) {
    const randB = Math.floor(Math.random() * 39);
    choices.add(randB);
  }
  const shuffled = Array.from(choices).sort(() => Math.random() - 0.5);
  state.quizCurrent = { answerB: ob, ob, oc, ov, nb, nc, nv, choices: shuffled, answered: false, chosenB: -1 };
  renderCurrentQuizQuestion();
}

function renderCurrentQuizQuestion() {
  const q = state.quizCurrent;
  if (!q || !$("quizBody")) return;
  const isPl = state.uiLang === "pl";
  const lang = state.biblesCache[isPl ? "pl_ubg" : "en_kjv"] ? (isPl ? "pl_ubg" : "en_kjv") : state.langPrimary;
  const ntTxt = getVerseText(lang, q.nb, q.nc, q.nv) || `${bookName(q.nb)} ${q.nc}:${q.nv}`;
  const openQ = isPl ? "„" : "“", closeQ = "”";

  $("quizScoreBadge").textContent = `${state.quizScore.right} / ${state.quizScore.total}`;
  $("quizBody").innerHTML = `
    <div class="quiz-question"><strong>${escapeHtml(bookName(q.nb))} ${q.nc}:${q.nv}:</strong> ${openQ}${escapeHtml(ntTxt.slice(0, 175))}${ntTxt.length > 175 ? "…" : ""}${closeQ}</div>
    <p class="muted" style="font-size:0.8rem;margin-bottom:8px">${isPl ? "Z której księgi Starego Testamentu pochodzi najsilniejszy odpowiednik tego wersetu?" : "Which Old Testament book contains the strongest link to this verse?"}</p>
    <div class="quiz-options">
      ${q.choices.map((b) => {
        const cls = q.answered ? (b === q.answerB ? "is-right" : (b === q.chosenB ? "is-wrong" : "")) : "";
        return `<button type="button" class="quiz-opt ${cls}" data-action="quiz-answer" data-b="${b}">${escapeHtml(bookName(b))}</button>`;
      }).join("")}
    </div>
    <div id="quizFeedback" class="muted" style="font-size:0.8rem">${q.answered ? renderQuizFeedbackHtml(q) : ""}</div>
  `;
}

function renderQuizFeedbackHtml(q) {
  const isPl = state.uiLang === "pl";
  const isRight = q.chosenB === q.answerB;
  return `${isRight ? (isPl ? "Dobrze!" : "Correct!") : (isPl ? "Nie tym razem." : "Not quite.")} <strong>${escapeHtml(bookName(q.ob))} ${q.oc}:${q.ov}</strong>
    <div class="hub-jump-row">
      <button type="button" class="btn-ghost btn-sm" data-action="jump-reader" data-b="${q.ob}" data-c="${q.oc}" data-v="${q.ov}">${isPl ? "Otwórz werset ST" : "Open OT verse"}</button>
      <button type="button" class="btn-primary btn-sm" data-action="quiz-next">${isPl ? "Następne pytanie →" : "Next question →"}</button>
    </div>`;
}

function handleQuizAnswer(chosenB) {
  const q = state.quizCurrent;
  if (!q || q.answered) return;
  q.answered = true;
  q.chosenB = chosenB;
  const isRight = chosenB === q.answerB;
  state.quizScore.total++;
  if (isRight) state.quizScore.right++;
  writeStorage(STORAGE_KEYS.quiz, state.quizScore);
  renderCurrentQuizQuestion();
}

function renderReadingTracker() {
  if (!state.graph || !$("trackerBooksGrid")) return;
  const totalChaps = state.graph.stats.total_chapters;
  const readCount = Object.keys(state.readChaps).length;
  $("trackerTotalBadge").textContent = `${fmt(readCount)} / ${fmt(totalChaps)}`;
  $("trackerTotalBar").style.width = `${Math.min(100, (readCount / totalChaps) * 100)}%`;

  $("trackerBooksGrid").innerHTML = state.graph.books.map((b) => {
    let done = 0;
    for (let c = 1; c <= b.chapters; c++) if (state.readChaps[chapKey(b.id, c)]) done++;
    const cls = done === b.chapters ? "is-done" : (done > 0 ? "is-part" : "");
    return `<button type="button" class="tracker-pill ${cls}" data-action="jump-reader" data-b="${b.id}" data-c="1" data-v="1" title="${escapeHtml(bookName(b.id))}: ${done}/${b.chapters}">${escapeHtml(bookShort(b.id))}<br/>${done}/${b.chapters}</button>`;
  }).join("");
}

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
          <input type="checkbox" ${isDone ? "checked" : ""} data-action="toggle-study-step" data-sid="${sid}" aria-label="${isPl ? "Zakończ krok" : "Complete step"}" />
          <div class="study-step-body" role="button" tabindex="0" data-action="jump-reader" data-b="${st.b}" data-c="${st.c}" data-v="${st.v}">
            <strong>${escapeHtml(bookName(st.b))} ${st.c}:${st.v}</strong> — ${escapeHtml(isPl ? st.note_pl : st.note_en)}
          </div>
        </div>`;
    }).join("");
    return `<div class="study-path-card"><div><h3 style="margin-bottom:3px">${escapeHtml(isPl ? sp.title_pl : sp.title_en)}</h3><p class="muted" style="font-size:0.8rem">${escapeHtml(isPl ? sp.desc_pl : sp.desc_en)}</p></div><div style="display:flex;flex-direction:column;gap:6px">${stepsHtml}</div></div>`;
  }).join("");
  $("studyProgressBadge").textContent = `${doneSteps} / ${totalSteps}`;
}

function renderHubsAndProphecies() {
  const lang = state.biblesCache[state.langPrimary] ? state.langPrimary : (state.uiLang === "en" ? "en_kjv" : "pl_ubg");
  $("crossTestamentList").innerHTML = state.graph.top_cross_testament.map((item) => {
    const [ob, oc, ov] = item.ot, [nb, nc, nv] = item.nt;
    const otTxt = getVerseText(lang, ob, oc, ov), ntTxt = getVerseText(lang, nb, nc, nv);
    return `
      <div class="hub-card">
        <div class="hub-top">
          <span class="hub-ref">${escapeHtml(bookName(ob))} ${oc}:${ov} ⟶ ${escapeHtml(bookName(nb))} ${nc}:${nv}</span>
          <span class="badge">~${item.years_apart} ${escapeHtml(t("yearsApart"))} · ★ ${item.votes}</span>
        </div>
        <div class="hub-verse-preview"><span class="tag-ot">${t("ot")}:</span> ${escapeHtml(otTxt.slice(0, 125))}${otTxt.length > 125 ? "…" : ""}<br/><span class="tag-nt">${t("nt")}:</span> ${escapeHtml(ntTxt.slice(0, 125))}${ntTxt.length > 125 ? "…" : ""}</div>
        <div class="hub-jump-row">
          <button type="button" class="btn-ghost btn-sm" data-action="jump-reader" data-b="${ob}" data-c="${oc}" data-v="${ov}">${t("ot")}: ${escapeHtml(bookName(ob))} ${oc}:${ov}</button>
          <button type="button" class="btn-ghost btn-sm" data-action="jump-reader" data-b="${nb}" data-c="${nc}" data-v="${nv}">${t("nt")}: ${escapeHtml(bookName(nb))} ${nc}:${nv}</button>
        </div>
      </div>`;
  }).join("");

  $("topHubsList").innerHTML = state.graph.top_hubs.map((h, i) => `
    <div class="hub-card" role="button" tabindex="0" data-action="jump-reader" data-b="${h.b}" data-c="${h.c}" data-v="${h.v}">
      <div class="hub-top">
        <span class="hub-ref">#${i + 1} · ${escapeHtml(bookName(h.b))} ${h.c}:${h.v}</span>
        <span class="badge">${fmt(h.deg)} ${escapeHtml(t("linksCount"))} · ${state.graph.books[h.b].testament === "OT" ? t("ot") : t("nt")}</span>
      </div>
      <div class="hub-verse-preview">${escapeHtml(getVerseText(lang, h.b, h.c, h.v))}</div>
    </div>`).join("");
}

// ==================== GLOBAL OMNIBOX (Ctrl+K / /) ====================
let lastFocusedBeforeOmni = null;
function openOmnibox() {
  lastFocusedBeforeOmni = document.activeElement;
  $("omniboxModal").classList.remove("hidden");
  setBackgroundInert(true);
  $("omniboxInput").value = "";
  renderOmniboxResults("");
  setTimeout(() => $("omniboxInput").focus(), 20);
}
function closeOmnibox() {
  if ($("omniboxModal").classList.contains("hidden")) return;
  $("omniboxModal").classList.add("hidden");
  setBackgroundInert(false);
  lastFocusedBeforeOmni?.focus?.();
  lastFocusedBeforeOmni = null;
}

function setupOmnibox() {
  $("omniboxBtn")?.addEventListener("click", openOmnibox);
  $("closeOmniboxBtn")?.addEventListener("click", closeOmnibox);
  $("omniboxModal")?.addEventListener("click", (e) => { if (e.target.id === "omniboxModal") closeOmnibox(); });
  $("omniboxInput")?.addEventListener("input", (e) => renderOmniboxResults(e.target.value));
  $("omniboxInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = $("omniboxResults")?.querySelector(".omni-item");
      if (first) first.click();
    }
  });
}

function renderOmniboxResults(raw) {
  const isPl = state.uiLang === "pl";
  const q = raw.trim();
  const fq = foldText(q);
  const items = [];

  if (!q) {
    items.push(
      `<button type="button" class="omni-item" data-action="jump-reader" data-b="0" data-c="1" data-v="1"><span><strong>${escapeHtml(bookName(0))} 1:1</strong> — ${isPl ? "Początek stworzenia" : "Creation"}</span><small>${t("tabReader")}</small></button>`,
      `<button type="button" class="omni-item" data-action="jump-reader" data-b="42" data-c="1" data-v="1"><span><strong>${escapeHtml(bookName(42))} 1:1</strong> — ${isPl ? "Słowo (Logos)" : "The Word"}</span><small>${t("tabReader")}</small></button>`,
      `<button type="button" class="omni-item" data-action="omni-term" data-q="${isPl ? "przymierz" : "covenant"}"><span><strong>${isPl ? "Szukaj: „przymierze”" : "Search: 'covenant'"}</strong></span><small>${isPl ? "Konkordancja" : "Concordance"}</small></button>`,
      `<button type="button" class="omni-item" data-action="omni-glossary"><span><strong>${isPl ? "Słownik pojęć (TF-IDF, Z-score, σ)" : "Glossary (TF-IDF, Z-score, σ)"}</strong></span><small>${isPl ? "Pomoc" : "Help"}</small></button>`
    );
    $("omniboxResults").innerHTML = items.join("");
    return;
  }

  const ref = parseVerseReference(q);
  if (ref) {
    items.push(`<button type="button" class="omni-item" data-action="jump-reader" data-b="${ref.b}" data-c="${ref.c}" data-v="${ref.v}"><span><strong>${escapeHtml(bookName(ref.b))} ${ref.c}:${ref.v}</strong></span><small>${isPl ? "Skocz do wersetu" : "Jump to verse"}</small></button>`);
  }
  items.push(`<button type="button" class="omni-item" data-action="omni-term" data-q="${escapeHtml(q)}"><span><strong>${isPl ? "Szukaj w całej Biblii:" : "Full concordance search:"}</strong> ${isPl ? "„" : "“"}${escapeHtml(q)}”</span><small>${isPl ? "Pełna konkordancja" : "All 66 books"}</small></button>`);

  if (state.bookGuides) {
    state.graph.books
      .filter((b) => foldText(`${b.pl} ${b.en} ${PL_BOOK_SHORT[b.id] || ""} ${b.osis}`).includes(fq))
      .slice(0, 2)
      .forEach((b) => {
        const g = state.bookGuides[b.id];
        if (g) {
          items.push(`<button type="button" class="omni-item" data-action="open-book-guide" data-b="${b.id}"><span><strong>${escapeHtml(bookName(b.id))}</strong> — ${escapeHtml(isPl ? g.theme_pl : g.theme_en)}</span><small>${isPl ? "Przewodnik" : "Book Guide"}</small></button>`);
        }
      });
  }
  if (state.lexicon) {
    const qOrig = foldOrigText(q);
    state.lexicon
      .filter((tm) => foldText(`${tm.strong} ${tm.translit} ${tm.gloss_pl} ${tm.gloss_en}`).includes(fq) || (qOrig.length >= 2 && foldOrigText(tm.lemma).includes(qOrig)))
      .slice(0, 3)
      .forEach((tm) => {
        items.push(`<button type="button" class="omni-item" data-action="open-lexicon-term" data-strong="${escapeHtml(tm.strong)}"><span><strong>${escapeHtml(tm.lemma)} · ${escapeHtml(tm.translit)}</strong> (${escapeHtml(tm.strong)}) — ${escapeHtml(isPl ? tm.gloss_pl : tm.gloss_en)}</span><small>Strong's</small></button>`);
      });
  }
  if (state.extra) {
    state.extra.entities
      .map((e, idx) => ({ e, idx }))
      .filter(({ e }) => foldText(`${e.pl} ${e.en}`).includes(fq))
      .slice(0, 4)
      .forEach(({ e, idx }) => {
        items.push(`<button type="button" class="omni-item" data-action="open-entity" data-idx="${idx}"><span><strong>${escapeHtml(isPl ? e.pl : e.en)}</strong> (${fmt(e.total)}×)</span><small>${t("tabEntities")}</small></button>`);
      });
  }
  if (state.translationAudit) {
    state.translationAudit.cases
      .filter((c) => foldText(`${c.ref_pl} ${c.ref_en} ${c.category_pl} ${c.category_en}`).includes(fq))
      .slice(0, 4)
      .forEach((c) => {
        items.push(`<button type="button" class="omni-item" data-action="open-audit-case" data-q="${escapeHtml(c.ref_en)}"><span><strong>${escapeHtml(isPl ? c.ref_pl : c.ref_en)}</strong> — ${escapeHtml(isPl ? c.category_pl : c.category_en)}</span><small>${t("tabAudit")}</small></button>`);
      });
  }
  $("omniboxResults").innerHTML = items.join("");
}

// ==================== TAB 9: METHODOLOGY & ROBUSTNESS ====================
function renderMethodology() {
  if (!state.robustness || !state.canonTest) return;
  const r = state.robustness, isPl = state.uiLang === "pl";
  const t10 = r.graph.thresholds[2];
  const noPar = r.literature.find((x) => x.key === "bible_no_parallels");
  const ctrl = r.literature.find((x) => x.key === "control");
  const lc = r.canon_length_control;

  $("methodSummaryBox").innerHTML = isPl
    ? `
      <div class="takeaway-card is-pos"><div class="takeaway-metric">σ = ${t10.sigma_er} / ${t10.sigma_config}</div><div class="takeaway-label">Silne powiązania (próg ≥10)</div><div class="takeaway-sub">Louvain odtwarza gatunki (NMI ${r.graph.communities.nmi_genre}) i łączy Apokalipsę z Danielem</div></div>
      <div class="takeaway-card"><div class="takeaway-metric">${noPar.lr_motifs_per_100k} (${(noPar.lr_motifs_per_100k / ctrl.lr_motifs_per_100k).toFixed(1)}×)</div><div class="takeaway-label">Biblia bez paraleli</div><div class="takeaway-sub">Bez 1–2 Kronik, Marka, Łukasza i Judy nadal daleko przed antologią (${ctrl.lr_motifs_per_100k})</div></div>
      <div class="takeaway-card is-neg"><div class="takeaway-metric">${lc.group_mean_z.nt_apocrypha}σ</div><div class="takeaway-label">Apokryfy NT (340 tok.)</div><div class="takeaway-sub">Kontrola długości: Ojcowie Ap. ${lc.group_mean_z.fathers}σ, Deuterok. +${lc.group_mean_z.deutero}σ</div></div>`
    : `
      <div class="takeaway-card is-pos"><div class="takeaway-metric">σ = ${t10.sigma_er} / ${t10.sigma_config}</div><div class="takeaway-label">Strong links (threshold ≥10)</div><div class="takeaway-sub">Louvain recovers genres (NMI ${r.graph.communities.nmi_genre}) and joins Rev + Dan</div></div>
      <div class="takeaway-card"><div class="takeaway-metric">${noPar.lr_motifs_per_100k} (${(noPar.lr_motifs_per_100k / ctrl.lr_motifs_per_100k).toFixed(1)}×)</div><div class="takeaway-label">Bible minus parallels</div><div class="takeaway-sub">Without Chr, Mark, Luke & Jude, still far above the 4-author control (${ctrl.lr_motifs_per_100k})</div></div>
      <div class="takeaway-card is-neg"><div class="takeaway-metric">${lc.group_mean_z.nt_apocrypha}σ</div><div class="takeaway-label">NT apocrypha (340 tok.)</div><div class="takeaway-sub">Length control: Fathers ${lc.group_mean_z.fathers}σ, Deuteroc. +${lc.group_mean_z.deutero}σ</div></div>`;

  $("nullModelsTable").querySelector("tbody").innerHTML = r.graph.thresholds.map((tRow) => `
    <tr>
      <td><strong>${escapeHtml(t("thThreshold"))} ≥ ${tRow.threshold}</strong></td>
      <td data-label="${escapeHtml(t("thEdges"))}">${fmt(tRow.edges)}</td>
      <td data-label="C / ER / CFG"><strong>${tRow.C}</strong> / ${tRow.C_er} / ${tRow.C_config}</td>
      <td data-label="L / ER / CFG">${tRow.L} / ${tRow.L_er} / ${tRow.L_config}</td>
      <td data-label="σ (ER / CFG)"><strong class="delta-pos">${tRow.sigma_er}</strong> / <strong style="color:var(--info)">${tRow.sigma_config}</strong></td>
    </tr>`).join("");

  const ct = r.graph.cross_testament;
  $("crossExpNote").innerHTML = isPl
    ? `<strong>Udział mostów ST ↔ NT:</strong> obserwowany <strong>${(ct.observed * 100).toFixed(1)}%</strong> wobec losowego (zachowującego stopnie) <strong>${(ct.expected * 100).toFixed(1)}%</strong>.`
    : `<strong>Cross-testament share (OT ↔ NT):</strong> observed <strong>${(ct.observed * 100).toFixed(1)}%</strong> vs. degree-preserving expectation <strong>${(ct.expected * 100).toFixed(1)}%</strong>.`;

  const cm = r.graph.communities;
  $("louvainMetrics").innerHTML = isPl
    ? `<span data-tip="modularity">Modularność:</span> <strong>${cm.modularity}</strong> · <span data-tip="nmiTip">NMI</span> (gatunek): <strong>${cm.nmi_genre}</strong> · NMI (księga): <strong>${cm.nmi_book}</strong> · NMI (Testament): <strong>${cm.nmi_testament}</strong>`
    : `<span data-tip="modularity">Modularity:</span> <strong>${cm.modularity}</strong> · <span data-tip="nmiTip">NMI</span> (genre): <strong>${cm.nmi_genre}</strong> · NMI (book): <strong>${cm.nmi_book}</strong> · NMI (Testament): <strong>${cm.nmi_testament}</strong>`;

  const genrePl = { "Historical": "Historyczne", "Wisdom & Poetry": "Mądrościowe i poetyckie", "Gospels": "Ewangelie", "Major Prophets": "Prorocy Więksi", "Pentateuch": "Pięcioksiąg", "Apocalypse": "Apokalipsa" };
  $("louvainList").innerHTML = cm.top.map((c, idx) => {
    const booksStr = c.top_books.map((tb) => `${bookName(tb.b)} (${tb.chapters})`).join(", ");
    const isMix = c.ot_share > 0.1 && c.ot_share < 0.9;
    const gLabel = isPl ? (genrePl[c.top_genre_en] || c.top_genre_en) : c.top_genre_en;
    return `<div class="conn-item" style="${isMix ? "border-color:rgba(168,85,247,0.55);background:rgba(168,85,247,0.08)" : ""}"><div><strong>#${idx + 1} · ${escapeHtml(gLabel)}</strong> <span class="muted">(${c.size} ${isPl ? "rozdz." : "ch."} · ${isPl ? "ST:" : "OT:"} ${Math.round(c.ot_share * 100)}%)</span><div class="muted" style="font-size:0.75rem">${escapeHtml(booksStr)}</div></div>${isMix ? `<span class="badge" style="color:var(--purple);border-color:var(--purple);background:var(--row-fathers)">${isPl ? "ST+NT" : "OT+NT"}</span>` : ""}</div>`;
  }).join("");

  $("litRobTable").querySelector("tbody").innerHTML = r.literature.map((row) => {
    const cls = row.key === "bible_full" ? "bible-row" : (row.key === "control" ? "ctrl-row" : (row.is_bible ? "fathers-row" : ""));
    return `<tr class="${cls}"><td>${escapeHtml(isPl ? row.name_pl : row.name_en)}</td><td data-label="${escapeHtml(t("thWords"))}">${fmt(row.total_words)}</td><td data-label="${escapeHtml(t("thLr25"))}"><strong>${row.lr_motifs_per_100k}</strong></td><td data-label="${escapeHtml(t("thAllRec"))}">${row.recurring_per_100k}</td><td data-label="obs / shuffle"><strong>${row.lr_ratio_vs_shuffle.toFixed(3)}</strong></td></tr>`;
  }).join("");

  const rawById = Object.fromEntries(state.canonTest.books.map((b) => [b.id, b]));
  const grpLabels = isPl
    ? { canon_ot: "Kanon ST", canon_nt: "Kanon NT", deutero: "Deuterok.", ot_apocrypha: "Henoch (ST)", fathers: "Ojcowie Ap.", nt_apocrypha: "Apokryfy NT" }
    : { canon_ot: "Canon OT", canon_nt: "Canon NT", deutero: "Deuteroc.", ot_apocrypha: "1 Enoch (OT)", fathers: "Apostolic Fathers", nt_apocrypha: "NT Apocrypha" };
  const fmtZ = (z) => `${z >= 0 ? "+" : ""}${Number(z).toFixed(2)}σ`;
  $("lenGroupMeans").innerHTML = Object.entries(lc.group_mean_z).map(([g, z]) => `<span class="badge">${escapeHtml(grpLabels[g] || g)}: ${fmtZ(z)}</span>`).join(" ");
  $("canonLenTable").querySelector("tbody").innerHTML = lc.books.slice(66).map((b) => {
    const raw = rawById[b.id];
    const rawZ = raw ? raw.z_score : 0;
    const diff = +(b.z_len_ctrl - rawZ).toFixed(2);
    const cls = b.group === "nt_apocrypha" ? "ctrl-row" : (b.group === "fathers" ? "fathers-row" : "");
    return `<tr class="${cls}"><td><strong>${escapeHtml(isPl ? b.name_pl : b.name_en)}</strong></td><td data-label="${escapeHtml(t("thGroup"))}"><span class="muted">${escapeHtml(grpLabels[b.group] || b.group)}</span></td><td data-label="${escapeHtml(t("thTokens"))}">${fmt(b.tokens)}</td><td data-label="${escapeHtml(t("thZFull"))}"><span class="${rawZ < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(rawZ)}</span></td><td data-label="${escapeHtml(t("thZLen"))}"><strong class="${b.z_len_ctrl < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(b.z_len_ctrl)}</strong></td><td data-label="${escapeHtml(t("thDelta"))}"><span class="${diff < 0 ? "delta-neg" : "delta-pos"}">${fmtZ(diff)}</span></td></tr>`;
  }).join("");
}

// ==================== TAB 0: HOME & HELP MODAL (?) ====================
let lastFocusedBeforeModal = null;
function openHelpModal() {
  lastFocusedBeforeModal = document.activeElement;
  $("helpModal").classList.remove("hidden");
  setBackgroundInert(true);
  setTimeout(() => $("closeHelpBtn")?.focus(), 20);
}
function closeHelpModal() {
  if ($("helpModal").classList.contains("hidden")) return;
  $("helpModal").classList.add("hidden");
  setBackgroundInert(false);
  lastFocusedBeforeModal?.focus?.();
  lastFocusedBeforeModal = null;
}

function renderHome() {
  const isPl = state.uiLang === "pl";
  // Resume reading bar
  const rBar = $("resumeBar");
  if (rBar && state.lastRead && state.graph.books[state.lastRead.b]) {
    const lr = state.lastRead;
    const bmCnt = Object.keys(state.bookmarks).length;
    const bmWordPl = bmCnt === 1 ? "zakładka" : ((bmCnt % 10 >= 2 && bmCnt % 10 <= 4 && (bmCnt % 100 < 12 || bmCnt % 100 > 14)) ? "zakładki" : "zakładek");
    const bmPart = bmCnt > 0
      ? ` <span class="xref-nowrap muted">· ${bmCnt} ${isPl ? bmWordPl : (bmCnt === 1 ? "bookmark" : "bookmarks")}</span>`
      : "";
    rBar.classList.remove("hidden");
    rBar.innerHTML = `<span>${isPl ? "Kontynuuj czytanie:" : "Resume reading:"} <strong class="xref-nowrap">${escapeHtml(bookName(lr.b))} ${lr.c}:${lr.v}</strong>${bmPart}</span>
      <button type="button" class="btn-primary btn-sm" data-action="jump-reader" data-b="${lr.b}" data-c="${lr.c}" data-v="${lr.v}">${isPl ? "Otwórz rozdział →" : "Open chapter →"}</button>`;
  } else if (rBar) {
    rBar.classList.add("hidden");
  }

  const entCnt = state.extra?.entities.length || 72;
  const lexCnt = state.lexicon?.length || 48;
  const auditCnt = state.translationAudit?.cases.length || 28;
  const otAuditCnt = state.translationAudit?.cases.filter((c) => c.b < 39).length || 9;
  const pathCnt = state.extra?.study_paths.length || 12;

  const groups = [
    {
      titlePl: "1. Cały obraz", titleEn: "1. The Big Picture",
      subPl: "Zacznij tutaj — zobacz strukturę całej Biblii z lotu ptaka.", subEn: "Start here — see Scripture's whole network at a glance.",
      items: [
        { tab: "arc", badge: "1 189", tPl: "Tęcza i Oś czasu", tEn: "Arcs & Timeline", dPl: "Połączenia między rozdziałami, soczewki 1-klik oraz łuki w czasie.", dEn: "Chapter links, 1-click lenses, and prophecies across centuries." },
        { tab: "network", badge: "66×66", tPl: "Graf 66 Ksiąg", tEn: "66-Book Graph", dPl: "Kołowa sieć i macierz ciepła z powiększeniem ćwiartek ST/NT.", dEn: "Circular network and quadrant-zoom heatmap for every book pair." },
        { tab: "entities", badge: String(entCnt), tPl: "Postacie i Motywy", tEn: "People & Motifs", dPl: `${entCnt} pojęcia + leksykon ${lexCnt} słów hebrajskich i greckich (Strong).`, dEn: `${entCnt} concepts + ${lexCnt}-term Hebrew & Greek Strong's lexicon.` },
      ],
    },
    {
      titlePl: "2. Badania i dowody", titleEn: "2. Evidence & Tests",
      subPl: "Sprawdź porównanie z innymi książkami, test kanonu i modele losowe.", subEn: "Check literary benchmarks, canon testing, and null models.",
      items: [
        { tab: "compare", badge: "7", tPl: "Porównanie z książkami", tEn: "Book Comparison", dPl: "Biblia vs. Szekspir, Tołstoj, Homer, Koran, Dante i kontrola.", dEn: "Bible vs. Shakespeare, Tolstoy, Homer, Quran, Dante & control." },
        { tab: "canon", badge: "85", tPl: "Test Kanonu", tEn: "Canon Test", dPl: "Apokryfy gnostyckie, Ojcowie Apostolscy i pełna tabela 85 ksiąg.", dEn: "Gnostic apocrypha, Apostolic Fathers & full 85-book table." },
        { tab: "method", badge: "σ", tPl: "Metodologia", tEn: "Methodology", dPl: "Modele losowe, Louvain, test bez paraleli i kontrola długości.", dEn: "Null models, Louvain, parallel-free & length-controlled tests." },
      ],
    },
    {
      titlePl: "3. Tekst i studium", titleEn: "3. Text & Study",
      subPl: "Wejdź w sam tekst — czytaj w 15 wydaniach, porównuj i notuj.", subEn: "Dive into the text — read 15 editions, audit translations & take notes.",
      items: [
        { tab: "reader", badge: "15", tPl: "Czytnik 360°", tEn: "360° Reader", dPl: "Do 3 przekładów, paszporty 66 ksiąg, konkordancja i karty PNG.", dEn: "Up to 3 editions, 66 book guides, full concordance & PNG cards." },
        { tab: "audit", badge: String(auditCnt), tPl: "Audyt Przekładów", tEn: "Translation Audit", dPl: `Oryginał vs. UBG/YLT/KJV vs. NWT — w tym ${otAuditCnt} przypadków ze ST.`, dEn: `Original vs. UBG/YLT/KJV vs. NWT — incl. ${otAuditCnt} OT cases.` },
        { tab: "hubs", badge: String(pathCnt), tPl: "Ścieżki, Quiz i Most", tEn: "Paths, Quiz & Bridge", dPl: `Znajdź Most A→B, Quiz, postęp czytania i ${pathCnt} ścieżek nauki.`, dEn: `Pathfinder A→B, Quiz, reading tracker & ${pathCnt} study paths.` },
      ],
    },
  ];

  $("homeModulesGrid").className = "";
  $("homeModulesGrid").innerHTML = groups.map((g) => `
    <div class="mod-group-block">
      <div class="mod-group-header"><h4>${isPl ? g.titlePl : g.titleEn}</h4><span>${isPl ? g.subPl : g.subEn}</span></div>
      <div class="modules-grid" style="margin-bottom:0">
        ${g.items.map((m) => `<div class="module-card" role="button" tabindex="0" data-action="switch-tab" data-tab="${m.tab}"><div class="module-card-top"><span class="module-card-title"><span class="mod-icon">${ICONS[m.tab] || ""}</span>${isPl ? m.tPl : m.tEn}</span><span class="badge">${m.badge}</span></div><p>${isPl ? m.dPl : m.dEn}</p></div>`).join("")}
      </div>
    </div>`).join("");

  const chain = [
    { b: 0, c: 1, v: 1, label: isPl ? "~1440 p.n.e." : "~1440 BC", hintPl: "Początek stworzenia nieba i ziemi", hintEn: "Beginning of heaven and earth" },
    { b: 18, c: 33, v: 6, label: isPl ? "~1000 p.n.e." : "~1000 BC", hintPl: "Stworzone przez Słowo Pana", hintEn: "Made by the Word of the LORD" },
    { b: 42, c: 1, v: 1, label: isPl ? "~88 n.e." : "~88 AD", hintPl: "Słowo było na początku i było Bogiem", hintEn: "The Word was in the beginning" },
    { b: 65, c: 21, v: 1, label: isPl ? "~95 n.e." : "~95 AD", hintPl: "Nowe niebo i nowa ziemia", hintEn: "A new heaven and a new earth" },
  ];
  $("featuredChain").innerHTML = chain.map((s, i) => `
    <div class="chain-step" role="button" tabindex="0" data-action="jump-reader" data-b="${s.b}" data-c="${s.c}" data-v="${s.v}">
      <strong>${escapeHtml(bookName(s.b))} ${s.c}:${s.v} <small class="muted">(${s.label})</small></strong>
      <span>${isPl ? s.hintPl : s.hintEn}</span>
    </div>${i < chain.length - 1 ? `<span class="chain-arrow">→</span>` : ""}`).join("");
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
  $("dailyBridgeBox").innerHTML = `
    <div class="daily-verse-card" role="button" tabindex="0" data-action="jump-reader" data-b="${ob}" data-c="${oc}" data-v="${ov}">
      <div class="daily-verse-head"><strong>${escapeHtml(bookName(ob))} ${oc}:${ov}</strong><span class="tag-ot">${t("ot")}</span></div>
      <div class="daily-verse-text">${escapeHtml(getVerseText(lang, ob, oc, ov))}</div>
    </div>
    <div class="daily-bridge-mid"><span>⇄</span>~${item.years_apart} ${escapeHtml(t("yearsApart"))}<br/><small class="muted">★ ${item.votes}</small></div>
    <div class="daily-verse-card" role="button" tabindex="0" data-action="jump-reader" data-b="${nb}" data-c="${nc}" data-v="${nv}">
      <div class="daily-verse-head"><strong>${escapeHtml(bookName(nb))} ${nc}:${nv}</strong><span class="tag-nt">${t("nt")}</span></div>
      <div class="daily-verse-text">${escapeHtml(getVerseText(lang, nb, nc, nv))}</div>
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
    ["TF-IDF (analiza ważności słów)", "Komputer skreśla pospolite słowa jak „i”, „oraz”, „jest”, a wzmacnia rzadkie, niosące treść (np. „przymierze”, „baranek”, „odkupienie”). Na tej podstawie porównuje teksty bez ludzkich uprzedzeń."],
    ["3-gramy (3-wyrazowe frazy)", "Zestawy trzech kolejnych ważnych słów obok siebie. Gdy ta sama rzadka trójka wraca daleko w tekście (≥25% długości), liczymy ją jako powracający motyw."],
    ["Z-score (odchylenie σ)", "Pokazuje, jak bardzo tekst pasuje do średniej 66 ksiąg Biblii. 0σ = środek normy; poniżej −1σ = tekst wyraźnie odstaje."],
    ["Modele zerowe (ER i CFG)", "Sztuczne losowe sieci o identycznej wielkości. ER łączy rozdziały na ślepo; CFG losuje linki, ale zachowuje liczbę połączeń każdego rozdziału."],
    ["Indeks Małego Świata (σ)", "Sprawdza, czy sieć tworzy zwarte grupy tematyczne przy krótkiej ścieżce między rozdziałami. Wartość σ > 1 oznacza strukturę większą niż losowa."],
    ["Wspólnoty Louvain i Modularność", "Algorytm sam grupuje rozdziały w dzielnice tematyczne bez zaglądania do spisu treści (0,47 to bardzo wyraźny podział)."],
    ["NMI (trafność grupowania)", "Skala 0–1 mówiąca, jak dobrze grupy znalezione bez podpowiedzi pokrywają się z prawdziwymi gatunkami ksiąg."],
    ["Mapa 2D (PCA / SVD)", "Spłaszcza 41 000+ wymiarów słownictwa do płaskiego wykresu z kropkami. Bliskie kropki dzielą słownictwo i tematy."],
    ["Test przetasowania (obs / shuffle)", "Porównuje prawdziwą kolejność książki z jej losowo wymieszanymi fragmentami (~0,12 = antologia różnych autorów)."],
    ["Kontrola długości (okna po 340 słów)", "Losuje 25 równych kawałków po 340 słów z każdego tekstu, aby wynik mierzył treść, a nie objętość księgi."],
  ] : [
    ["TF-IDF (word-weight analysis)", "Crosses out filler words like 'the', 'and', 'is', and spotlights distinctive topic words ('covenant', 'lamb', 'redemption') with zero human bias."],
    ["3-grams (3-word phrases)", "Three consecutive meaningful words. Rare triples recurring ≥25% of the book apart count as long-distance motifs."],
    ["Z-score (σ units)", "Measures distance from the 66-book Bible mean. 0σ = average; below −1σ = a clear statistical outlier."],
    ["Null models (ER & CFG)", "Synthetic random networks built for comparison: ER links blindly; CFG preserves each chapter's exact link count."],
    ["Small-World Index (σ)", "Checks tight thematic clustering paired with short paths. Values well above 1 signal real structure beyond chance."],
    ["Louvain communities & Modularity", "Groups chapters into thematic neighborhoods with zero table-of-contents hints (0.47 is strong separation)."],
    ["NMI (clustering match)", "0-to-1 score showing how closely unsupervised communities align with real biblical genres."],
    ["2D Map (PCA / SVD)", "Flattens 41,000+ vocabulary dimensions into a readable scatter plot of thematic proximity."],
    ["Shuffle test (obs / shuffle)", "Compares real text order against shuffled chunks (~0.12 = stitched multi-author anthology)."],
    ["Length control (340-word windows)", "Samples 25 equal 340-word windows per text so the test measures content, not book length."],
  ];
  const gHtml = glossary.map(([h, p]) => `<div class="help-item"><h3>${h}</h3><p>${p}</p></div>`).join("");
  if ($("helpGlossaryGrid")) $("helpGlossaryGrid").innerHTML = gHtml;
  if ($("glossaryGrid")) $("glossaryGrid").innerHTML = gHtml;
}

// ==================== GLOBAL SMART TOOLTIPS (warm sequential delay) ====================
const TIPS = {
  arcMinStrength: { pl: ["Minimalna siła łuku", "Pokazuje tylko pary rozdziałów mające co najmniej tyle wspólnych odsyłaczy. Wszystkie łuki od siły 3 wzwyż są dostępne bez martwej strefy."], en: ["Minimum arc strength", "Shows only chapter pairs sharing at least this many cross-references. Every arc weight ≥3 is stored with zero dead zone."] },
  netEdgeThresh: { pl: ["Próg krawędzi (księga ↔ księga)", "Minimalna liczba odsyłaczy między dwiema księgami, by narysować linię w grafie kołowym."], en: ["Edge threshold (book ↔ book)", "Minimum cross-references between two books to draw a line on the circular graph."] },
  lrMotifs: { pl: ["Długodystansowe motywy / 100k słów", "Rzadkie 3-wyrazowe frazy powracające ≥25% długości tekstu dalej (na 100 tys. słów)."], en: ["Long-distance motifs / 100k words", "Rare 3-word phrases recurring ≥25% of the work apart (per 100k words)."] },
  lrSim: { pl: ["Spójność długodystansowa", "Średnie podobieństwo kosinusowe TF-IDF między segmentami oddalonymi o ≥25%."], en: ["Long-range similarity", "Average TF-IDF cosine similarity between segments ≥25% apart."] },
  crossHalf: { pl: ["Spójność 1. ↔ 2. połowa", "Jak mocno pierwsza połowa dzieła zazębia się tematycznie z drugą połową."], en: ["1st ↔ 2nd half similarity", "How strongly the first half overlaps thematically with the second half."] },
  graphDensity: { pl: ["Gęstość grafu", "Odsetek wszystkich możliwych par przekraczających próg podobieństwa."], en: ["Graph density", "Share of all possible node pairs exceeding the similarity threshold."] },
  meanSim: { pl: ["Średnia spójność zbioru", "Średnie podobieństwo TF-IDF między każdą parą ksiąg w scenariuszu."], en: ["Mean collection cohesion", "Average pairwise TF-IDF similarity across books in the scenario."] },
  canonFit: { pl: ["Spójność z kanonem", "Średnie podobieństwo tekstu do wszystkich 66 ksiąg kanonu (0–100%)."], en: ["Canon cohesion", "Average TF-IDF similarity against all 66 canonical books (0–100%)."] },
  otNtBridge: { pl: ["Most ST ↔ NT / Więź ze ST", "Średnie podobieństwo między księgami Starego i Nowego Testamentu."], en: ["OT ↔ NT bridge", "Average similarity between Old and New Testament books."] },
  zScore: { pl: ["Z-score (odchylenie σ)", "Jak daleko tekst leży od średniej 66 ksiąg kanonu (podajemy modele KJV-norm i WEB)."], en: ["Z-score (σ units)", "Distance from the 66-book canon mean in standard deviations (KJV-norm & WEB)."] },
  zLenCtrl: { pl: ["Z-score z kontrolą długości (340 tok.)", "25 równych okien po 340 tokenów usuwa efekt długości księgi."], en: ["Length-controlled Z (340 tokens)", "25 equal 340-token windows remove length bias for fair comparison."] },
  zDelta: { pl: ["Zmiana po kontroli długości", "Różnica między Z (340 tok.) a Z (pełny tekst)."], en: ["Shift after length control", "Difference between length-controlled Z and full-text Z."] },
  pcaMap: { pl: ["Rzut PCA / SVD 2D", "Rzutowanie ponad 41 000 wymiarów słownictwa na płaski wykres 2D."], en: ["PCA / SVD 2D projection", "Projects 41,000+ vocabulary dimensions onto 2D."] },
  verdictDistinctive: { pl: ["Unikalne dla NWT", "Oddanie wersetu nieobecne w głównych przekładach akademickich i kościelnych."], en: ["NWT-distinctive", "A rendering absent from mainstream scholarly/church translations."] },
  verdictDebated: { pl: ["Spór naukowy", "Podobne tłumaczenie lub interpunkcję dopuszczają też niektóre uznane przekłady."], en: ["Scholarly debate", "Similar wording or punctuation is shared by some respected translations."] },
  verdictAgrees: { pl: ["Zgodne z oryginałem", "W tym wersecie samo NWT zachowuje dosłowne brzmienie oryginału."], en: ["Agrees with original", "NWT preserves the original wording here — shown as an OT ↔ NT bridge."] },
  nullThresh: { pl: ["Próg odsyłaczy (≥1, ≥3, ≥10)", "Uwzględnia tylko pary rozdziałów mające co najmniej 1, 3 lub 10 wzajemnych odsyłaczy."], en: ["Link threshold (≥1, ≥3, ≥10)", "Keeps only chapter pairs with at least 1, 3, or 10 cross-references."] },
  edgesCnt: { pl: ["Liczba krawędzi", "Ile unikalnych par rozdziałów jest połączonych na danym progu."], en: ["Edge count", "Unique connected chapter pairs at this threshold."] },
  avgDegree: { pl: ["Średni stopień wierzchołka", "Z iloma innymi rozdziałami przeciętnie łączy się jeden rozdział."], en: ["Average degree", "Average number of other chapters connected to one chapter."] },
  clustOnly: { pl: ["Współczynnik klasteryzacji (C)", "Prawdopodobieństwo, że dwaj sąsiedzi rozdziału są też powiązani ze sobą."], en: ["Clustering coefficient (C)", "Probability that two neighbors of a chapter also connect to each other."] },
  clustNull: { pl: ["C / ER / CFG (Klasteryzacja)", "Klasteryzacja Biblii (C) kontra grafy losowe ER i CFG."], en: ["C / ER / CFG (Clustering)", "Observed clustering (C) vs. Erdős–Rényi (ER) and degree-preserving (CFG)."] },
  pathNull: { pl: ["L / ER / CFG (Średnia ścieżka)", "Średnia liczba kroków między dowolnymi dwoma rozdziałami (L)."], en: ["L / ER / CFG (Avg. path)", "Average hops between any two chapters (L) vs. ER and CFG."] },
  sigmaNull: { pl: ["Indeks Małego Świata (σ)", "Wzór: (C / C_losowe) ÷ (L / L_losowe). Przy progu ≥10 Biblia osiąga dokładnie σ = 37,61 (ER) i 13,20 (CFG)."], en: ["Small-World Index (σ)", "Formula: (C / C_rand) ÷ (L / L_rand). At threshold ≥10 exact σ = 37.61 (ER) and 13.20 (CFG)."] },
  modularity: { pl: ["Modularność Louvain", "Wyraźność podziału sieci na osobne grupy tematyczne (0–1)."], en: ["Louvain modularity", "How cleanly a network splits into distinct communities (0–1)."] },
  nmiTip: { pl: ["NMI (Normalized Mutual Information)", "Zgodność wykrytych grup z prawdziwymi gatunkami/księgami (0–1)."], en: ["NMI (Normalized Mutual Information)", "Alignment between unsupervised groups and real genres/books (0–1)."] },
  allRec: { pl: ["Wszystkie powtarzające się 3-gramy", "Rzadkie 3-wyrazowe frazy w ≥2 segmentach na 100 tys. słów."], en: ["All recurring 3-grams", "Rare 3-word phrases in 2+ segments per 100k words."] },
  tfidfTip: { pl: ["TF-IDF — analiza ważności słów", "Skreśla pospolite słowa („i”, „jest”, „oraz”), wzmacnia kluczowe słowa niosące treść."], en: ["TF-IDF — word-weight analysis", "Downweights filler words ('the', 'and', 'is') and highlights distinctive topic words."] },
  obsShuffle: { pl: ["Współczynnik obs / shuffle", "Stosunek motywów długodystansowych w prawdziwej kolejności do losowego przetasowania."], en: ["obs / shuffle ratio", "Long-range motifs in actual order divided by randomly shuffled segments."] },
};

function setupGlobalTooltips() {
  const tipEl = $("globalTip");
  if (!tipEl) return;
  let openTimer = null, warmTimer = null, isWarm = false;
  const showNow = (target, warm = false) => {
    const entry = TIPS[target.getAttribute("data-tip")]?.[state.uiLang];
    if (!entry) return;
    tipEl.classList.toggle("is-warm", warm);
    tipEl.innerHTML = `<strong>${escapeHtml(entry[0])}</strong>${escapeHtml(entry[1])}`;
    tipEl.classList.remove("hidden");
    isWarm = true;
    clearTimeout(warmTimer);
    const r = target.getBoundingClientRect();
    const tw = tipEl.offsetWidth || 280, th = tipEl.offsetHeight || 90;
    const left = Math.max(10, Math.min(r.left + r.width / 2 - tw / 2, window.innerWidth - tw - 10));
    const top = r.top - th - 10 < 10 ? r.bottom + 10 : r.top - th - 10;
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
  document.addEventListener("mouseout", (e) => { if (e.target.closest?.("[data-tip]")) hide(); });
  document.addEventListener("focusin", (e) => { const tEl = e.target.closest?.("[data-tip]"); if (tEl) showNow(tEl, isWarm); });
  document.addEventListener("focusout", (e) => { if (e.target.closest?.("[data-tip]")) hide(); });
  document.addEventListener("click", (e) => {
    const tEl = e.target.closest?.("[data-tip]");
    if (tEl && tEl.tagName !== "BUTTON") showNow(tEl, false);
    else if (!tEl) hide();
  });
  hydrateTips();
  window.addEventListener("scroll", hide, { passive: true });
}

init();
