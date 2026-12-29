# Biblia — Architektura Słowa / The Bible — Architecture of the Word

🌐 **Wersja online (GitHub Pages):** https://matuszg.github.io/biblia-architektura-slowa/

Interaktywna analiza grafowa całej Biblii (**31 102 wersetów**, **1 189 rozdziałów**, **341 528 powiązań**), porównanie algorytmiczne z literaturą światową, test kanonu na **85 tekstach**, uczciwy audyt przekładów (**28 przypadków**: 9 ST i 19 NT, w tym analiza rodzin rękopisów), paszporty wszystkich **66 ksiąg**, leksykon **48 kluczowych pojęć hebrajskich i greckich (Strong)** oraz czytnik wielojęzyczny (**15 pełnych wydań**, w tym oryginał hebrajsko-grecki z wyrównaniem Psalmów i Joela).

## Struktura aplikacji (od ogółu do szczegółu)

- **🏠 Start:** strona główna z celem projektu, kluczowymi liczbami, **Daily Verse Bridge (ST ↔ NT)** z losowaniem i generatorem **karty graficznej PNG (1200×675)**, 10-sekundowym łańcuchem wersetów oraz przyciskiem **`?`** (szybki przewodnik).
- **1. Cały obraz**
  - **Tęcza & Oś czasu:** wykres łukowy 1 189 rozdziałów (bez martwej strefy `min=3`, 1-kliknięciowe soczewki filtrujące, rozwinięty paszport wybranej księgi) oraz oś historyczna (~1800 p.n.e. – 95 n.e.).
  - **66 Ksiąg:** graf kołowy z kartą paszportową wybranej księgi i interaktywna macierz ciepła 66×66 z przybliżeniem.
  - **Motywy:** graf współwystępowania **72 postaci, miejsc i motywów teologicznych** (dokładne zliczenia z KJV) oraz interaktywny **Leksykon 48 słów hebrajskich i greckich Stronga (24 ST + 24 NT)** otwierający werset od razu z tekstem oryginalnym.
- **2. Badania i dowody**
  - **Porównanie:** ten sam algorytm TF-IDF zastosowany wobec Biblii, Szekspira, *Wojny i pokoju* Tołstoja, Homera, Koranu, Dantego i antologii 4 autorów + mapy samopodobieństwa 40×40.
  - **Test Kanonu (85 tekstów):** 66 ksiąg kanonu + 7 deuterokanonicznych ST + 1 Księga Henocha + 4 pisma Ojców Apostolskich (*Didache*, *1 Klemensa*, *Barnaby*, *Ignacego*) + 7 odrzuconych ewangelii gnostyckich/NT (modele KJV-norm i współczesny WEB).
  - **Metodologia:** modele zerowe (ER i CFG przy progu ≥1, ≥3, ≥10), 7 wspólnot Louvain, test bez ksiąg paralelnych (`obs / shuffle`) oraz **ścisła kontrola długości tekstu** (okna po 340 tokenów × 25).
- **3. Tekst i studium**
  - **Czytnik (15 wydań):** do 3 przekładów naraz, rozwijany **Przewodnik po księdze (Paszport 66 Ksiąg)** z klikalnym planem rozdziałów, wątkiem chrystologicznym, wersetem-zwornikiem i głównym mostem ST ↔ NT, baner różnic numeracji wersetów (wersyfikacja PL vs WLC/LXX), **pełna konkordancja bez limitu 80** z histogramem na 66 ksiąg i wyszukiwaniem bez polskich znaków (`foldText`), **Inspektor Kontekstu 360°** (`Odsyłacze` / `Kontekst` z automatycznym rozpoznawaniem rdzeni hebrajskich i greckich Stronga / `Ślady i not.`), eksport wersetu jako **karty graficznej PNG**, mobilna szuflada *bottom-sheet*, **Omnibox (`Ctrl+K` / `/`)**, zakładki, notatki z kopią zapasową JSON/Markdown oraz PWA offline (`manifest.json` + `sw.js`).
  - **Audyt Przekładów (28 przypadków: 9 ST + 19 NT):** oryginał hebrajski/grecki, klasyczne przekłady (UBG, YLT, KJV) i NWT z jawnym podziałem na `distinctive` / `debated` / `agrees` (w tym omówienie wariantów tekstowych ST i NT, np. Iz 7:14 czy 1 Tm 3:16).
  - **Ścieżki i Węzły:** **12 tematycznych ścieżek studium (70 kroków)**, **Pathfinder (A → B)** szukający najkrótszej ścieżki między księgami, **Quiz: Skąd pochodzi to powiązanie?**, **Tracker postępu czytania (1 189 rozdziałów)**, 60 najsilniejszych mostów ST ↔ NT oraz 40 wersetów-zworników.

## Typografia, Motywy i UX

- **Dwa motywy (WCAG 2.1 AA):** domyślny ciemny **Midnight Manuscript** oraz ciepły jasny **Warm Vellum** (`[data-theme="light"]`, przełącznik `☀ / ☾` w nagłówku z pełnym przerysowaniem wykresów Canvas).
- **Czcionki:** `Lora` (nagłówki i liczby, `text-wrap: balance`), `Literata` (tekst Biblii, `text-wrap: pretty`), `Frank Ruhl Libre` (hebrajski WLC, RTL), `Inter` (interfejs i tabele), `Cinzel` (znak marki).
- **Nawigacja:** dwupoziomowy pasek kategorii z autorskimi ikonami SVG, pasek powrotu po skokach do wersetów, nawigacja krok po kroku na dole każdej zakładki, obsługa Wstecz/Dalej w przeglądarce.
- **Dostępność, ruch i bezpieczeństwo:** przełącznik języka z ostrymi **flagami SVG (`PL` / `EN`)**, 28 dwujęzycznych dymków (`[data-tip]`) z inteligentnym opóźnieniem sekwencyjnym i **Słownikiem pojęć prostym językiem**, pełna obsługa klawiatury (`Tab`, focus trap w modalu, link „Przejdź do treści”, `aria-live`, `role="img"` na canvasach), `@media (prefers-reduced-motion: reduce)`, `@media (hover: hover)`, brak `transition: all`, **ścisłe CSP (`script-src 'self';`, zero inline'owych handlerów)**, `0 px` poziomego overflow (`320 / 375 / 768 / 1440 px`) oraz tryb druku (`@media print`).

## Uruchomienie lokalne, odtworzenie analiz i audyt

```bash
pip install -r requirements.txt
python -m http.server 8765 --directory web
```

Odtworzenie danych źródłowych i automatyczna weryfikacja spójności (Python 3.10+, `networkx`, `numpy`, `scipy`, `requests`):

```bash
python scripts/download_data.py
python scripts/download_apocrypha.py
python scripts/analyze_all.py
python scripts/analyze_canon_test.py
python scripts/build_extra_analytics.py
python scripts/build_translation_audit.py
python scripts/build_book_guides_and_lexicon.py
python scripts/analyze_robustness.py
python scripts/audit_pipeline.py
```

Workflow GitHub Pages (`.github/workflows/pages.yml`) automatycznie uruchamia `node --check web/app.js` oraz `python scripts/audit_pipeline.py` przed każdym wdrożeniem.

## Źródła danych

- **Odsyłacze biblijne:** [OpenBible.info Cross-References](https://www.openbible.info/labs/cross-references/) (CC-BY 4.0)
- **Teksty Biblii:** wydania otwarte i domena publiczna (`thiagobodruk/bible`)
- **Literatura i teksty pozakanoniczne:** [Project Gutenberg](https://www.gutenberg.org/), Gnosis Archive, Early Christian Writings
