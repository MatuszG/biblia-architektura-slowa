# Audyt v6 i Plan Wdrożeniowy v7 (UI + BE) — Handoff dla Kolejnego Agenta

> **Dla agenta wdrażającego (Claude Code / Codex / Antigravity):** Przed edycją jakiegokolwiek pliku przeczytaj obowiązkowo [AGENTS.md](file:///c:/Nowe%20projekty/Biblia/AGENTS.md). Używaj `executing-plans` lub `subagent-driven-development`, realizując zadania krok po kroku (`- [ ]`) z weryfikacją po każdym zadaniu.

**Bazowy commit audytu:** `4e8b46e` (`main`, czysta synchronizacja z `origin/main`)
**Cel planu (v7):** Wyeliminować ukryte błędy wersyfikacji i cache'owania danych, uszczelnić reprodukowalność pipeline'u BE, uodpornić Czytnik i wykresy `<canvas>` na wyścigi asynchroniczne oraz urządzenia dotykowe, dodać wyszukiwanie bez znaków diakrytycznych / niqqud i zaostrzyć CSP przez eliminację `script-src 'unsafe-inline'`.
**Stos technologiczny:** Python 3.11 (`numpy`, `scipy`, `networkx`, `requests`) + czysty Vanilla HTML/CSS/JS (zero `npm` / `node_modules`) + GitHub Pages CI.

---

## Global Constraints (z `AGENTS.md`)

- **Zero nowych zależności `npm` / bundlera** — frontend pozostaje czystym, bezbudowym HTML/CSS/JS.
- **Dwa motywy przez tokeny CSS:** Midnight Manuscript (`:root`) + Warm Vellum (`[data-theme="light"]`) i `getCanvasPalette()` dla `<canvas>`; kontrast tekstu i osi `>= 4,5:1` (WCAG 2.1 AA). Zero wpisanych na sztywno ciemnych kolorów hex w JS/CSS.
- **Ruch i CSS craft:** zero `transition: all`, pełny blok `@media (prefers-reduced-motion: reduce)`, hover osłonięty przez `@media (hover: hover) and (pointer: fine)`, `0 px` poziomego overflow na `375 / 768 / 1440 px`.
- **Pełna dwujęzyczność (`PL` + `EN`)** dla każdego nowego komunikatu, `aria-label` i pola JSON.
- **Bramka przed każdym commitem:** `node --check web/app.js` oraz `python scripts/audit_pipeline.py` muszą kończyć się kodem `0`.

---

## Część I — Wyniki Audytu Technicznego (`v6`)

### Macierz znalezisk (od najwyższego priorytetu)

| ID | Priorytet | Warstwa | Miejsce w kodzie | Problem i zmierzony wpływ |
|---|---|---|---|---|
| **F-01** | **P0 Krytyczny** | BE + UI | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2176-L2208), [analyze_all.py](file:///c:/Nowe%20projekty/Biblia/scripts/analyze_all.py#L158-L176) | **Ucinanie końcowych wersetów i przesunięcie 62 Psalmów:** `renderReaderChapter()` iteruje wyłącznie po liczbie wersetów wydania `langPrimary`. Gdy jako 2./3. kolumnę włączymy `orig_he_grc` (31 149 wers.) lub `la_vulg` (31 229 wers.) przy głównym `pl_ubg` (31 102 wers.), aplikacja **po cichu ucina `175` wersetów oryginału WLC i `931` wersetów Wulgaty**. Dodatkowo w `62 / 150` Psalmach WLC liczy nagłówek psalmu jako werset 1, przesuwając całą paralelę o 1 werset bez ostrzeżenia czytelnika. |
| **F-02** | **P0 Krytyczny** | BE + Prod | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L477), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L737-L756) | **Zatrucie Browser Cache API po aktualizacjach danych:** `fetchJsonCached(url, true)` zapisuje `data/bibles/*.json` i `data/xrefs/*.json` w `caches.open("biblia-data-v2")` bez klucza wersji/hasha i bez czyszczenia starych cache'y (`biblia-data-v1`). Po jakiejkolwiek poprawce JSON na serwerze powracający użytkownicy dostają w nieskończoność przestarzały plik z dysku. |
| **F-03** | **P1 Wysoki** | BE Repro | [analyze_all.py](file:///c:/Nowe%20projekty/Biblia/scripts/analyze_all.py#L162-L167), [download_data.py](file:///c:/Nowe%20projekty/Biblia/scripts/download_data.py#L55-L92), [download_apocrypha.py](file:///c:/Nowe%20projekty/Biblia/scripts/download_apocrypha.py#L82-L91), [pages.yml](file:///c:/Nowe%20projekty/Biblia/.github/workflows/pages.yml#L29) | **Luka reprodukowalności czystego klonu i zapisu plików:** (1) `download_data.py` nie pobiera `he_wlc_joel4.json`, a `analyze_all.py` sprawdza `if os.path.exists(joel4_path)` — na czystym klonie skrypt po cichu wygeneruje niekompletnego Joela (52 zamiast 73 wers.)! (2) Brak `requirements.txt`. (3) `download_apocrypha.py` używa nieszyfrowanego `http://www.gnosis.org/...` zamiast `https://`. (4) Zapisy JSON nie są atomowe (`open(..., "w")` zamiast `tempfile` + `os.replace`), a 5 wywołań `json.load(open(...))` nie zamyka deskryptorów. (5) CI zgłasza ostrzeżenie o wycofaniu `node-version: "20"`. |
| **F-04** | **P1 Wysoki** | UI / Perf | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L763-L769), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2163-L2218) | **Wyścigi asynchroniczne (race conditions) i nieograniczony wzrost RAM:** Szybkie przełączenie przekładu (np. `el_fpb` 7,4 MB -> `en_kjv`) lub szybkie klikanie `▶` uruchamia równoległe `renderReaderChapter()` i `selectVerseInReader()` bez tokenu generacji — wolniejsze żądanie kończy się później i nadpisuje ekran starym rozdziałem. Ponadto `state.biblesCache` trzyma w RAM wszystkie otwarte wydania bez limitu (15 wydań = ~220 MB sterty JS). |
| **F-05** | **P1 Wysoki** | UI / Touch | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L1164-L1203), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L1522-L1570), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L1732-L1755), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2378-L2400) | **Zepsuta interakcja dotykowa na 4 wykresach `<canvas>`:** Wszystkie wykresy opierają dymki na `mousemove` + `mouseleave`. Na telefonach/tabletach syntetyczny `mousemove` po dotknięciu zostawia przyklejony na stałe dymek, a `#canonMapCanvas` **nie ma żadnego `click` handlera**, więc na mobile nie da się wygodnie badać ani otwierać ksiąg z mapy PCA 2D. |
| **F-06** | **P1 Wysoki** | UI / Search | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2066-L2096), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2152-L2161) | **Wyszukiwarka i `highlightDiffWords` nie obsługują diakrytyków / niqqud / Unicode:** (1) Wpisanie `milosc` lub `Mojzesz` zwraca 0 wyników w `pl_ubg`, a wyszukiwanie w `orig_he_grc` jest praktycznie niemożliwe, bo tekst WLC zawiera znaki kantylacji i samogłosek (`\u0591-\u05C7`). (2) `highlightDiffWords()` wycina wszystko poza `[a-z0-9ąćęłńóśźż]`, psując porównywanie różnic dla niemieckiego, hiszpańskiego, francuskiego, czeskiego, portugalskiego i greki. |
| **F-07** | **P2 Średni** | UI / Theme | [styles.css](file:///c:/Nowe%20projekty/Biblia/web/styles.css#L137-L141), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L495-L500), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L783) | **Niespójność `prefers-color-scheme: light`:** Blok CSS w `styles.css:137` ustawia wyłącznie `color-scheme: light` (bez jasnych tokenów!), przez co przed startem JS u użytkowników z jasnym systemem suwaki/inputy błyskają na biało na ciemnym tle `#090d16`, a potem `init()` i tak wymusza `data-theme="dark"`. |
| **F-08** | **P2 Średni** | A11y | [index.html](file:///c:/Nowe%20projekty/Biblia/web/index.html#L73-L90), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L1001), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L1478), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2227) | **Pozostałe luki A11y / klawiatury:** (1) `<span class="badge" onclick="...">` w `renderArcBookDetails` (`L1478`) oraz `<span class="trail-chip" onclick="...">` (`L2227`) nie są dostępne z klawiatury (`<button>`). (2) Przyciski `role="tab"` nie mają `aria-controls`, panele `<section class="tab-panel">` nie mają `role="tabpanel"`, a `role="tablist"` nie obsługuje strzałek `ArrowLeft`/`ArrowRight`. (3) Otwarcie `#helpModal` nie ustawia atrybutu `inert` na `<header>`, `<main>`, `<footer>`. (4) Tabela w `Test Kanonu` pokazuje tylko 19 apokryfów — użytkownik klawiatury nie może odczytać sąsiadów/Z-score dla 66 ksiąg kanonu z mapy `#canonMapCanvas`. |
| **F-09** | **P2 Średni** | UX | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2020-L2029), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2586-L2608), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2697-L2708) | **Tarcia UX i ryzyko utraty notatek:** (1) Kliknięcie „Zapisz notatkę” przy pustym polu po cichu kasuje zapisaną wcześniej notatkę i wyświetla mylący toast „Notatka zapisana lokalnie!”. (2) Brak eksportu/importu kopii zapasowej JSON dla zakładek, notatek i postępu ścieżek. (3) W `#crossTestamentList` (`Ścieżki`) kliknięcie mostu `ST ⟶ NT` zawsze otwiera tylko werset ST — brak osobnego przycisku dla wersetu NT. (4) Pusty stan w `Audyt Przekładów` nie ma przycisku „Wyczyść filtry”, a `#auditSearchInput` nie ma debounce. |
| **F-10** | **P2 Średni** | Security / Arch | [index.html](file:///c:/Nowe%20projekty/Biblia/web/index.html#L6), [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L3171-L3181) | **CSP wymaga `'unsafe-inline'` w `script-src` + monolit 3 183 linii:** Użycie inline `onclick="..."` w HTML i szablonach JS wymusza `script-src 'self' 'unsafe-inline'` oraz eksport ~11 funkcji na `window.*`. Zastąpienie `onclick` delegacją zdarzeń `data-action` pozwoli całkowicie usunąć `'unsafe-inline'` z `script-src`! |

---

## Review Focus (5 krytycznych przypadków brzegowych do przetestowania)

1. **Psalm 51 w układzie `pl_ubg` + `orig_he_grc`:** `pl_ubg` ma 19 wersetów, `orig_he_grc` ma 21 wersetów (2 wersety nagłówka masoreckiego) — werset 20 i 21 w WLC muszą być widoczne, a nad rozdziałem musi pojawić się nienachalna informacja o przesunięciu numeracji.
2. **Aktualizacja pliku JSON po wdrożeniu:** zmiana `data_version` w `editions.json` musi automatycznie pobrać świeży `bibles/*.json` i usunąć stare wpisy w `CacheStorage`.
3. **Szybkie przeklikiwanie `▶` (10 kliknięć w 1 sekundę) przy niezaładowanym 3. języku:** na ekranie może wyrenderować się wyłącznie docelowy (ostatni) rozdział, bez mrugania pośrednich rozdziałów.
4. **Wpisanie `milosc` (PL bez ogonków) oraz `בראשית` (HE bez niqqud) w wyszukiwarce Czytnika:** oba zapytania muszą zwrócić trafne wersety i poprawnie podświetlić `<mark>` na oryginalnym tekście z diakrytykami/niqqud.
5. **Dotknięcie punktu na `#canonMapCanvas` i `#arcCanvas` na ekranie dotykowym `375×812`:** brak zawieszonego dymka hover po dotknięciu poza wykresem; możliwość przejścia do księgi kanonicznej z mapy lub z przełącznika tabeli wszystkich 85 ksiąg.

---

## Część II — Plan Wdrożeniowy v7 (Zadania krok po kroku dla Agenta)

### Task 1: Reprodukowalność BE, atomowe zapisy, `data_version` i aktualizacja CI (`F-02`, `F-03`)

**Files:**
- Create: `requirements.txt`
- Create: `scripts/_io.py`
- Modify: `scripts/download_data.py`
- Modify: `scripts/download_apocrypha.py`
- Modify: `scripts/analyze_all.py`
- Modify: `scripts/analyze_canon_test.py`
- Modify: `scripts/analyze_robustness.py`
- Modify: `scripts/build_extra_analytics.py`
- Modify: `scripts/build_translation_audit.py`
- Modify: `scripts/audit_pipeline.py`
- Modify: `.github/workflows/pages.yml`

**Interfaces:**
- Produces in `scripts/_io.py`:
  - `read_json(path: str) -> Any` (z kontekstem `with open(..., encoding="utf-8-sig")`)
  - `atomic_write_json(path: str, data: Any, indent: int | None = None) -> int` (zapis do `tempfile.NamedTemporaryFile` w tym samym katalogu + `os.replace`, zwraca rozmiar w bajtach)
  - `compute_data_version(web_data_dir: str) -> str` (pierwsze 10 znaków SHA-256 po rozmiarach i skrótach plików `web/data/*.json` i `web/data/bibles/*.json`)
- Produces in `web/data/bible_graph.json`: pole `"data_version": "<10-hex>"` na najwyższym poziomie.

- [ ] **Step 1: Dodaj test w `scripts/audit_pipeline.py` wymagający `data_version`, braku `json.load(open(` w `scripts/`, braku `http://` w `download_apocrypha.py` oraz obecności `requirements.txt`**
- [ ] **Step 2: Uruchom `python scripts/audit_pipeline.py` i potwierdź `FAIL` na nowych regułach**
- [ ] **Step 3: Utwórz `requirements.txt` (`numpy>=1.26`, `scipy>=1.11`, `networkx>=3.2`, `requests>=2.31`) oraz `scripts/_io.py`**
- [ ] **Step 4: W `scripts/download_data.py` dodaj automatyczne pobieranie `data/bibles/he_wlc_joel4.json` (z `https://bolls.life/get-text/WLC/29/4/` z fallbackiem do Sefaria API i czyszczeniem tagów HTML), a w `scripts/analyze_all.py:162` zamień ciche `if os.path.exists(joel4_path)` na twardy `FileNotFoundError` z instrukcją uruchomienia `download_data.py`**
- [ ] **Step 5: W `scripts/download_apocrypha.py` przełącz URL-e `gnosis.org` na `https://www.gnosis.org/...` (z jawnym `timeout=45`); we wszystkich skryptach `scripts/*.py` zamień `open(..., "w")` na `atomic_write_json` i `json.load(open(...))` na `read_json`; zapisz `data_version` w `bible_graph.json`; w `.github/workflows/pages.yml:29` zaktualizuj `node-version: "22"`**
- [ ] **Step 6: Uruchom `python scripts/audit_pipeline.py` — oczekiwany wynik: `0 error(s)`**
- [ ] **Step 7: Commit (`git commit -m "BE: Add atomic JSON writes, Joel 4 downloader, HTTPS sources, data_version & Node 22 CI"`)**

---

### Task 2: Inwalidacja Cache API, limit pamięci LRU i ochrona przed wyścigami async (`F-02`, `F-04`, `F-07`)

**Files:**
- Modify: `web/app.js`
- Modify: `web/styles.css`
- Modify: `scripts/audit_pipeline.py`

**Interfaces:**
- Consumes: `state.graph.data_version` z Task 1.
- Produces in `web/app.js`:
  - `cleanupOldCaches(activeCacheName: string): Promise<void>`
  - `rememberEditionInHeap(code: string, data: Array): void` (LRU max `5` wydań w `state.biblesCache`, nie usuwa aktualnie wybranych `[langPrimary, langSecondary, langTertiary]`)
  - liczniki generacji `state._chapterSeq` i `state._verseSeq` w `renderReaderChapter()` i `selectVerseInReader()`.

- [ ] **Step 1: Napraw niespójność motywu startowego (`F-07`)** — usuń niekompletny blok `@media (prefers-color-scheme: light)` z `web/styles.css:137-141` (który zmieniał tylko `color-scheme: light` bez tokenów) i ustaw w `web/app.js:495`: jeśli `savedTheme` jest `null`, zachowaj domyślny motyw `"dark"` (lub odczytaj `matchMedia("(prefers-color-scheme: light)")` przed pierwszym malowaniem w `<head>`), tak by nigdy nie dochodziło do białego błysku kontrolek na ciemnym tle.
- [ ] **Step 2: Wersjonowanie Cache API (`F-02`)** — ustaw nazwę cache jako ``const cacheName = `biblia-data-${state.graph?.data_version || "v3"}` ``, dodaj `?v=${state.graph?.data_version || ""}` przy pobieraniu `data/bibles/*.json` i `data/xrefs/*.json`, oraz wywołaj `caches.keys()` po starcie aplikacji, usuwając wszystkie stare kontenery `biblia-data-*` różne od bieżącego.
- [ ] **Step 3: Ochrona przed wyścigami i LRU (`F-04`)** — w `renderReaderChapter()` i `selectVerseInReader()` inkrementuj licznik sekwencji przed `await Promise.all(...)` i przerywaj funkcję (`if (seq !== state._chapterSeq) return;`), jeśli użytkownik zdążył zmienić rozdział/język; ogranicz `state.biblesCache` do 5 ostatnio używanych wydań.
- [ ] **Step 4: Zweryfikuj `node --check web/app.js` oraz `python scripts/audit_pipeline.py`**
- [ ] **Step 5: Commit (`git commit -m "Perf/Prod: Versioned CacheStorage cleanup, async render race guards & 5-edition heap LRU"`)**

---

### Task 3: Pełna obsługa różnic wersyfikacji w Czytniku (zero uciętych wersetów + baner Psalmów WLC) (`F-01`)

**Files:**
- Modify: `web/app.js`
- Modify: `web/styles.css`
- Modify: `web/index.html`

**Interfaces:**
- Produces in `web/app.js`:
  - renderowanie `maxVerses = Math.max(...langs.map(c => state.biblesCache[c]?.[b]?.[ch - 1]?.length || 0))` wierszy zamiast długości wyłącznie `langPrimary`
  - nienachalny pasek informacyjny `#versificationBanner` nad `#versesContainer`, widoczny tylko wtedy, gdy aktywne kolumny różnią się liczbą wersetów w bieżącym rozdziale (np. Psalmy z nagłówkiem masoreckim w `orig_he_grc` lub Wulgata).

- [ ] **Step 1: Dodaj klucze `versificationDiffNote` (PL i EN) w `I18N` w `web/app.js` oraz element `<div id="versificationBanner" class="versification-banner hidden" role="note"></div>` nad `#versesContainer` w `web/index.html`**
- [ ] **Step 2: W `renderReaderChapter()` oblicz tablicę długości `lengths = langs.map(...)` i `maxVerses = Math.max(0, ...lengths)`; iteruj od `vNum = 1` do `maxVerses`, używając istniejącego `.verse-missing` dla wydań krótszych w danym rozdziale; pokaż `#versificationBanner` z podaniem liczby wersetów w poszczególnych wydaniach (np. `PL: 19 · HE/GRC: 21 — w tekście masoreckim nagłówek psalmu stanowi osobny werset`), gdy `new Set(lengths).size > 1`**
- [ ] **Step 3: Sprawdź w przeglądarce `Psalm 51` z zestawem `PL + Hebr./Gr.` — potwierdź widoczność wszystkich 21 wersetów WLC oraz banera informacyjnego w PL i EN**
- [ ] **Step 4: Commit (`git commit -m "Reader: Prevent clipping of tail verses in WLC/Vulgate and show versification shift banner"`)**

---

### Task 4: Wyszukiwanie bez diakrytyków / niqqud oraz Unicode `highlightDiffWords` (`F-06`)

**Files:**
- Modify: `web/app.js`

**Interfaces:**
- Produces in `web/app.js`:
  - ` foldText(str: string): string` — normalizacja `NFD`, usunięcie znaków łączących `[\u0300-\u036f]`, hebrajskich punktów samogłoskowych i kantylacji `[\u0591-\u05C7]`, zamiana `ł -> l`, `ß -> ss`, `toLowerCase()`
  - `highlightFoldedMatch(rawText: string, foldedQuery: string): string` — mapowanie pozycji trafienia ze złożonego tekstu z powrotem na indeksy oryginalnego stringa, tak by `<mark>` podświetlał oryginalne słowo z ogonkami/niqqud (z pełnym `escapeHtml`!).

- [ ] **Step 1: Zaimplementuj `foldText()` oraz lekki leniwy indeks `state.foldedBiblesCache[code]` (budowany przy pierwszym wyszukiwaniu w danym wydaniu, usuwany razem z LRU `state.biblesCache`)**
- [ ] **Step 2: Zaktualizuj `runSearch()` tak, by wyszukiwał po `foldText(q)` i podświetlał trafienia przez `highlightFoldedMatch()` — przetestuj dla `milosc` (`pl_ubg`), `Mojzesz` (`pl_ubg`), `αγαπη` (`orig_he_grc` NT) i `בראשית` (`orig_he_grc` ST)**
- [ ] **Step 3: W `highlightDiffWords()` (`web/app.js:2154`) zamień `w.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]/g, "")` na `foldText(w).replace(/[^\p{L}\p{N}]/gu, "")`, dzięki czemu porównywanie różnic zadziała we wszystkich 15 wydaniach**
- [ ] **Step 4: Zweryfikuj `node --check web/app.js` i przetestuj w przeglądarce**
- [ ] **Step 5: Commit (`git commit -m "Search/Diff: Add diacritic & Hebrew niqqud-insensitive search and Unicode word-diff"`)**

---

### Task 5: Ujednolicone Pointer/Touch UX na 4 wykresach `<canvas>` + tabela 85 ksiąg (`F-05`, `F-08`)

**Files:**
- Modify: `web/app.js`
- Modify: `web/index.html`
- Modify: `web/styles.css`

- [ ] **Step 1: Zastąp `mousemove` na `#arcCanvas`, `#networkCanvas`, `#entityCanvas` i `#canonMapCanvas` przez `pointermove` aktywne tylko dla `e.pointerType === "mouse"`, aby dotknięcie na telefonie nigdy nie zostawiało wiszącego dymka hover**
- [ ] **Step 2: Dodaj obsługę kliknięcia/dotknięcia (`click`) na `#canonMapCanvas`: dotknięcie punktu pokazuje czytelny pasek/kartę wybranego punktu pod wykresem (z przyciskiem „Otwórz w czytniku” dla 66 ksiąg kanonu lub szczegółami Z-score dla 19 tekstów pozakanonicznych)**
- [ ] **Step 3: Nad tabelą `#apoDetailTable` w `Test Kanonu` dodaj przełącznik `Pokaż tylko pozakanoniczne (19) / Wszystkie 85 ksiąg`, zapewniając 100% dostępności danych mapy PCA z klawiatury i czytników ekranu**
- [ ] **Step 4: Sprawdź na mobile `375×812` dotknięcie wszystkich 4 wykresów `<canvas>` — zero przyklejonych dymków, zero overflow**
- [ ] **Step 5: Commit (`git commit -m "Canvas/A11y: Add touch-safe pointer handling, clickable Canon PCA points & 85-book table toggle"`)**

---

### Task 6: Domknięcie standardu WAI-ARIA (`tablist`, `inert`, `<button>`) oraz usprawnienia UX notatek i filtrów (`F-08`, `F-09`)

**Files:**
- Modify: `web/index.html`
- Modify: `web/app.js`
- Modify: `web/styles.css`

- [ ] **Step 1: Pełna dostępność klawiaturowa pozostałych elementów (`F-08`)** — zamień `<span class="badge" onclick="...">` w `renderArcBookDetails` (`app.js:1478`) oraz `<span class="trail-chip" onclick="...">` (`app.js:2227`) na `<button type="button">`; dodaj `role="tabpanel"` na sekcjach `.tab-panel`, `aria-controls="tab-..."` na przyciskach `role="tab"` oraz obsługę klawiszy `ArrowLeft` / `ArrowRight` wewnątrz `#subnavTabs` i zakładek modala `#helpModal`; w `openHelpModal()` / `closeHelpModal()` ustawiaj/zdejmuj atrybut `inert` na `#topbar`, `#mainContent` i `footer`.
- [ ] **Step 2: Ochrona notatek + kopia zapasowa JSON (`F-09`)** — dodaj osobny przycisk „Usuń notatkę” (widoczny, gdy werset ma zapisaną notatkę) z potwierdzeniem lub rozróżnieniem komunikatu toast („Notatka usunięta” vs „Notatka zapisana”); w szufladzie `#notesDrawer` dodaj przyciski **„Kopia JSON”** i **„Importuj JSON”** (obejmujące `bookmarks`, `notes` i `studyDone` z walidacją schematu przy imporcie).
- [ ] **Step 3: Dwustronne klikanie mostów ST ↔ NT i reset filtrów Audytu (`F-09`)** — w `#crossTestamentList` (`tab-hubs`) rozdziel przyciski skoku osobno do wersetu ST i osobno do wersetu NT; w `#auditSearchInput` dodaj `150 ms` debounce, a w pustym stanie `#auditCardsGrid` dodaj przycisk „Wyczyść filtry / Reset filters”.
- [ ] **Step 4: Zweryfikuj nawigację samą klawiaturą (`Tab`, `Shift+Tab`, `ArrowLeft/Right`, `Enter`, `Escape`) oraz `python scripts/audit_pipeline.py`**
- [ ] **Step 5: Commit (`git commit -m "A11y/UX: Complete ARIA tabpanel/inert semantics, safe note deletion, JSON backup & dual OT/NT jump"`)**

---

### Task 7: Zaostrzenie CSP — eliminacja `script-src 'unsafe-inline'` i modularyzacja ES (`F-10`)

**Files:**
- Modify: `web/index.html`
- Modify: `web/app.js` (lub podział na natywne moduły ES `web/js/i18n.js`, `web/js/charts.js`, `web/js/reader.js`, `web/app.js` ładowane przez `<script type="module" src="app.js"></script>`)
- Modify: `scripts/audit_pipeline.py`

- [ ] **Step 1: Zastąp wszystkie inline atrybuty `onclick="..."` / `onchange="..."` w `web/index.html` oraz w szablonach HTML wewnątrz `web/app.js` atrybutami `data-action="..."` (np. `data-action="switch-tab" data-tab="arc"`, `data-action="jump-reader" data-b="0" data-c="1" data-v="1"`, `data-action="select-verse" data-verse="1"`) obsługiwanymi przez jeden centralny delegat `document.addEventListener("click", ...)` i `document.addEventListener("change", ...)`**
- [ ] **Step 2: Usuń eksporty `window.switchTab = ...` z końca `web/app.js` oraz usuń `'unsafe-inline'` z dyrektywy `script-src` w `<meta http-equiv="Content-Security-Policy">` w `web/index.html` (`script-src 'self';`)**
- [ ] **Step 3: Dodaj regułę regresji w `scripts/audit_pipeline.py`: błąd `FAIL`, jeśli w `web/index.html` lub `web/app.js` pojawi się `onclick=` / `onchange=` albo jeśli CSP zawiera `script-src 'self' 'unsafe-inline'`**
- [ ] **Step 4: Pełna weryfikacja w przeglądarce (`1440px`, `768px`, `375px`, oba motywy, 0 błędów konsoli i **0 naruszeń CSP**!) + `node --check web/app.js` + `python scripts/audit_pipeline.py`**
- [ ] **Step 5: Commit i push (`git commit -m "Security: Remove inline event handlers and drop unsafe-inline from script-src CSP"`)**
