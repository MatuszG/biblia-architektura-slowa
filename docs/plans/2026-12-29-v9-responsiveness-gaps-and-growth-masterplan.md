# Audyt Responsywności, Analiza Luk i Plan Rozwoju Aplikacji (`v9`) — „Spójniej, Więcej i Lepiej”

**Zakres raportu:**
1. Twardy stress-test responsywności i ergonomii na **7 rzeczywistych rozdzielczościach** (`320×568`, `375×667`, `650×900`, `865×900`, `1030×800`, `1200×800`, `1366×640`).
2. Analiza luk spójności, pokrycia treści biblijnej i brakujących funkcji w całej aplikacji.
3. Strategiczny plan rozwoju w 4 filarach (**Spójniej · Więcej · Lepiej na każdym ekranie · Niezawodniej**).

---

## Część I — Co z responsywnością? (Wyniki testów na żywo w przeglądarce)

> [!TIP]
> **Fundament techniczny trzyma świetnie:** Na wszystkich **10 zakładkach** w obu językach (`PL` i `EN`) strona utrzymuje **`0 px` poziomego przewijania dokumentu** nawet na ekstremalnie wąskim ekranie **`320×568 px`** (odpowiednik 200% zoomu WCAG 1.4.10 Reflow). Tabele przewijają się wyłącznie wewnątrz własnych kontenerów `.table-wrap`.

Prawdziwa responsywność to jednak nie tylko brak poziomego paska przewijania, ale **wygoda czytania i dotykania na telefonie, tablecie i niskim ekranie laptopa**. Stress-test ujawnił **6 realnych problemów ergonomicznych**, które warto naprawić w pierwszej kolejności:

### Macierz 6 wykrytych problemów responsywności

| # | Rozdzielczość / Urządzenie | Gdzie | Dokładny pomiar z przeglądarki | Jak to naprawić |
|---|---|---|---|---|
| **R-01** | **Telefon `375×667`** *(Czytnik z 3 językami)* | `#tab-reader` → `.xref-panel` | Kliknięcie wersetu 1 (`y = 169..498 px`) aktualizuje panel odsyłaczy na wysokości **`y = 16 491 px`** — czyli **`15 825 px` (~24 wysokości ekranu!) pod widocznym obszarem**. Użytkownik klika werset na telefonie i na ekranie **nic się nie dzieje**. | Poniżej `1020 px` zamienić dolny `.xref-panel` w wysuwany od dołu **Mobile Bottom-Sheet Drawer** (lub pływający pasek u dołu ekranu: `⇄ Rdz 1:1 · 25 odsyłaczy [Pokaż ▲]`). |
| **R-02** | **Typowy laptop Windows `1366×640`** *(1080p przy skali 125–150% z paskami przeglądarki)* | `#tab-reader` → `#xrefList` | Przyklejony `.topbar` zajmuje `136 px`, a `.xref-panel` ma `479 px`. Stałe elementy nad listą (podgląd wersetu + 3 przyciski + stale otwarte `textarea` notatki + Zapisz + filtry) zjadają **`306,7 px`**, zostawiając liście `#xrefList` tylko **`172,3 px`** — **mieści się tylko `1` pełna karta odsyłacza z 25!** | 1) Zwinąć edytor notatki pod przycisk `✎ Notatka` (rozwijany na kliknięcie lub gdy notatka istnieje). 2) Przenieść akcje wersetu do kompaktowego paska ikon w nagłówku panelu. 3) Dodać `@media (max-height: 720px)` odchudzające `.topbar` i paddingi — lista `#xrefList` urośnie z `172 px` do **`~330 px` (3–4 karty naraz)**. |
| **R-03** | **Telefon `375×667`** *(Wykresy `<canvas>` o szer. `296 px`)* | `#arcCanvas`, `#entityCanvas`, `#networkCanvas` | • **Oś czasu (`#arcCanvas`):** wszystkie 8 etykiet stuleci (`1800 p.n.e.` … `100 n.e.`) nachodzi na siebie w nieczytelną plamę, a górne 60% wykresu jest puste.<br/>• **Motywy (`#entityCanvas`):** długie boczne napisy są ucięte na krawędziach płótna (`"...wo / Zakon"`, `"Izrael / Jaku..."`).<br/>• **Macierz 66×66 (`#networkCanvas`):** jedno pole księgi ma **`~3,25 × 3,25 px`** (nie da się trafić palcem), a pod kwadratem zionie `140 px` pustego czarnego tła. | • **Oś czasu:** przy `W < 520 px` rysować 4 podziałki (`1800 p.n.e., 1200, 600, 100 n.e.`) i wyższe łuki.<br/>• **Motywy:** zmniejszyć promień koła na wąskich ekranach, łamać długie etykiety na 2 linie lub wyświetlać kompaktową listę pigułek nad/pod wykresem.<br/>• **Macierz 66×66:** dopasować wysokość kontenera do szerokości (`aspect-ratio: 1`) + dodać na mobile przełącznik powiększenia ćwiartek (`Całość / ST×ST / ST×NT / NT×NT`). |
| **R-04** | **Mały desktop / Tablet poziomo `1030–1250×800`** | `#tab-reader` → `.verse-grid` (3 wydania) | Przy **`1200×800`** obszar tekstu ma `590 px` — `auto-fit minmax(220px, 1fr)` tworzy **asymetryczny układ `2 + 1`**: `PL` i `EN` obok siebie, a `HE/GRC` spada samotnie pod spód na pół szerokości (prawa połowa każdego wersetu świeci pustką). Przy **`1030×800`** wszystkie 3 języki spadają do pionowego stosu obok `400 px` panelu bocznego. | Zastąpić `auto-fit` jawnym atrybutem `.verse-grid[data-cols="3"]`: w przedziale `1020–1280 px` zwęzić `.xref-panel` z `400 px` do `330 px` i utrzymać **3 równe kolumny** (`minmax(0, 1fr)`), a poniżej progu przechodzić od razu w czysty układ **1-kolumnowy** (nigdy `2 + 1`). |
| **R-05** | **Mały telefon / Zoom 200% `320×568`** | `.topbar`, `#helpModal` | • Tytuł `h1` kurczy się do **`40,9 px`** (`"BIBL..."`) między logo a 4 przyciskami w nagłówku.<br/>• Pasek kategorii ucina `"2. Badania i dow..."` bez wizualnej wskazówki, że można go przesunąć palcem w bok.<br/>• W `#helpModal` przycisk `✕` spada pod tytuł, a przełącznik `O projekcie / Słownik pojęć` łamie się na 3 linie (`52 px`). | • Poniżej `380 px` ukryć tekst `PL`/`EN` obok flag SVG (zostają same wyraźne flagi -> `+48 px` dla tytułu!).<br/>• Dodać `mask-image: linear-gradient(90deg, #000 88%, transparent)` na przewijanym pasku kategorii.<br/>• W nagłówku modala wymusić `flex-wrap: nowrap`, a przełącznik zakładek modala przewijać lub układać pełną szerokością. |
| **R-06** | **Granica breakpointu `650×900`** | `#tab-reader` → `.reader-toolbar` | Tuż powyżej `640 px` pasek narzędzi Czytnika rozrasta się w pionie do **`348,5 px`** (niemal **40% wysokości ekranu** zanim zacznie się pierwszy werset!). | Zwinąć wybór 3 języków i presetów do kompaktowego paska `Wydania: UBG · KJV · Oryginał [Zmień ▾]` rozwijanego na kliknięcie (wysokość spada z `348 px` do `~68 px`). |

---

## Część II — Analiza luk w całej aplikacji („Poszukaj luk”)

Poza samą responsywnością przeanalizowałem pokrycie danych w `web/data/*.json` oraz przepływy użytkownika między modułami. Oto **7 najważniejszych luk**, przez które aplikacja nie wykorzystuje jeszcze pełni swojego potencjału:

### 1. „Martwa strefa” suwaka na Tęczy Powiązań (`#arcMinSlider`)
- **Fakt z danych:** Suwak `Min. siła` w zakładce `Tęcza` pozwala wybierać wartości od **`1` do `40`** (z domyślną wartością **`3`**), ale plik `bible_graph.json` przechowuje wyłącznie `14 000` najsilniejszych par rozdziałów, z których najsłabsza ma wagę **`5`**!
- **Skutek:** Przesuwanie suwaka między `1`, `2`, `3`, `4` i `5` **nie zmienia na wykresie ani jednego piksela**. Trzeba albo wyeksportować łuki od progu `>= 3` (`34 415` krawędzi w zwartym zapisie tablicowym), albo ustawić skalę suwaka uczciwie od `5` wzwyż.

### 2. Nierówne pokrycie ksiąg biblijnych w modułach edukacyjnych
- **Ścieżki Nauki (`5` ścieżek, `29` wersetów)** dotykają tylko **`15 z 66` ksiąg (`22,7%` Biblii)**! Całkowicie pominięte są m.in. Księgi Mądrościowe (*Hiob, Przysłowia, Kaznodzieja*), Dzieje Apostolskie, większość Proroków Mniejszych, Historia Przymierzy czy Listy Powszechne.
- **Audyt Przekładów (`18` przypadków w `13` księgach)** ma tylko **`2` przypadki ze Starego Testamentu** (`Rdz 1:2`, `Za 12:10`) wobec `16` z Nowego Testamentu! Brakuje kluczowych proroctw chrystologicznych ST (`Iz 9:6`, `Mi 5:2`, `Ps 102:25–27` ↔ `Hbr 1:10–12`) oraz uczciwego pokazania różnic między rodzinami greckich rękopisów (*Textus Receptus* vs. najstarsze kodeksy aleksandryjskie, np. `1 Tm 3:16`, `1 J 5:7–8`).
- **Graf Wiedzy (`42` pojęcia)** jest liczony wyłącznie po angielsku na tekście KJV i obejmuje tylko **`8` miejsc** oraz **`16` postaci** — brakuje m.in. *Noego, Józefa, Eliasza, Daniela, Marii, Jana Chrzciciela, Synaju, Betlejem, Golgoty, Ofiary, Przebaczenia, Modlitwy, Mądrości*.

### 3. Tylko 1 polskie wydanie wobec 5 angielskich
- Wśród 15 wydań mamy aż **5 przekładów angielskich** (`KJV, YLT, WEB, ASV, BBE`), ale tylko **1 polski** (`Uwspółcześniona Biblia Gdańska`). Dla polskiego czytelnika ogromną wartością byłoby porównanie UBG z klasyczną **Biblią Gdańską (1632)**, historyczną **Biblią Brzeską (1563)** lub innymi otwartymi polskimi przekładami (np. przekład literacki / interlinearny w domenie publicznej) — wtedy funkcja **„Podświetl różnice”** zacznie działać również **po polsku (PL vs. PL)**, a nie tylko po angielsku (`KJV vs. YLT`)!
- Dodatkowo w katalogu `/data/bibles/` czekają już gotowe, kompletne 66-księgowe wydania **arabskie (`ar_kehm`, RTL)** i **koreańskie (`ko_krv`)** — można je udostępnić jako ładowane na żądanie bez zwiększania czasu startu strony.

### 4. Brak „Paszportu Księgi” (przewodnika po każdej z 66 ksiąg)
- Dla osoby chcącej lepiej poznać Słowo Boże kliknięcie księgi pokazuje dziś tylko jedną suchą linijkę (`Izajasz · 700 p.n.e. · 66 rozdz. · 1 292 wers.`). Brakuje krótkiej, przystępnej karty księgi: **o czym jest ta księga w 2 zdaniach, jak wskazuje na Chrystusa / całość planu Bożego, podział jej rozdziałów, jej 3 najważniejsze wersety-węzły (Hubs) oraz jej najsilniejsze mosty do drugiego Testamentu**.

### 5. Brak połączeń powrotnych z Czytnika do reszty aplikacji
- Czytając rozdział w Czytniku, użytkownik nie widzi, które wersety w tym rozdziale należą do **Top 40 Węzłów Biblii**, które są wśród **60 najsilniejszych mostów ST ↔ NT**, które mają analizę w **Audycie Przekładów**, a które należą do **Ścieżek Nauki**. Informacje te już są w załadowanych plikach JSON — wystarczy połączyć je wizualnie z wersetami!

### 6. Brak funkcji utrwalania wiedzy, dzielenia się i czytania offline
- Użytkownik nie ma:
  - prostego **Planu Czytania / śledzenia przeczytanych rozdziałów** (`1 189` rozdziałów z paskiem postępu po księgach w `localStorage`),
  - trybu **aktywnego sprawdzania wiedzy (Quiz / Fiszki biblijne)**: *„Z jakiej księgi ST pochodzi to proroctwo wypełnione w NT?”* lub *„Połącz obietnicę z wypełnieniem”* opartego na prawdziwych danych z grafu,
  - możliwości **udostępnienia estetycznej karty Mostu ST ↔ NT** (np. wygenerowania jednym kliknięciem eleganckiego obrazka PNG w stylu *Midnight Manuscript* lub *Warm Vellum* z dwoma połączonymi wersetami i łukiem `~750 lat różnicy`),
  - trybu **PWA Offline** (możliwości zapisania aplikacji na ekranie głównym telefonu i czytania Pisma bez zasięgu).

---

## Część III — Strategiczny Plan Rozwoju: „Spójniej, Więcej i Lepiej”

```mermaid
flowchart TD
  Root["Biblia — Architektura Słowa (Kierunek v7–v10)"]

  Root --> P1["1. SPÓJNIEJ<br/>Jedno środowisko studium"]
  Root --> P2["2. WIĘCEJ<br/>Głębia treści i języków"]
  Root --> P3["3. LEPIEJ NA EKRANIE<br/>Responsywność 320–1920px i PWA"]
  Root --> P4["4. NIEZAWODNIEJ<br/>Architektura, testy i bezpieczeństwo"]

  P1 --> P1a["Inspektor 360° w Czytniku + Odznaki na wersetach"]
  P1 --> P1b["Globalny Omnibox (Ctrl+K / /) + Wznów czytanie"]
  P1 --> P1c["Pathfinder A→B (Znajdź most między wersetami)"]
  P1 --> P1d["Soczewki 1-klik na Tęczy i naprawa suwaka"]

  P2 --> P2a["Pełna Konkordancja 31 102 wers. + zakresy perykop"]
  P2 --> P2b["Więcej polskich przekładów (PL vs PL diff!)"]
  P2 --> P2c["Paszporty 66 Ksiąg + 12 Ścieżek + 30+ kart Audytu"]
  P2 --> P2d["80+ Motywów (z rdzeniami HE/GRC) + Słownik Stronga"]

  P3 --> P3a["Mobile Bottom-Sheet dla odsyłaczy + kompaktowy laptop 640p"]
  P3 --> P3b["Adaptacyjne wykresy Canvas na mobile + brak układu 2+1"]
  P3 --> P3c["PWA Offline + generator kart PNG Mostów ST↔NT"]
  P3 --> P3d["Tracker 1 189 przeczytanych rozdziałów + Quiz biblijny"]

  P4 --> P4a["Natywne ES Modules (podział app.js) + ścisłe CSP"]
  P4 --> P4b["Wersjonowany CacheStorage + ochrona wyścigów async"]
  P4 --> P4c["Automatyczne testy Playwright (320..1920px) w CI"]
```

### Proponowany harmonogram wdrożenia (4 logiczne wydania)

#### Wydanie 1 — Perfekcyjna Responsywność i Fundamenty Danych (`v7`)
1. **Wszystkie 6 poprawek responsywnych (`R-01..R-06`):** Mobile Bottom-Sheet na odsyłacze w Czytniku (`<= 1020 px`), zwijana notatka i kompaktowy `.xref-panel` na niskich laptopach (`1366×640`), zwijany pasek wyboru wydań (`650 px+`), eliminacja układu `2 + 1` w Czytniku 3-języcznym, czytelne osie/etykiety `<canvas>` na `375 px` oraz poprawki `320 px` (`#helpModal` i same flagi SVG).
2. **Naprawa wersyfikacji i suwaka:** brak ucinania końcowych wersetów WLC/Wulgaty + baner dla 62 Psalmów masoreckich + naprawa martwej strefy `1..5` na suwaku `Tęczy`.
3. **Inżynieria i bezpieczeństwo:** wersjonowanie Cache API (`data_version`), ochrona przed wyścigami async + limit 5 wydań LRU w RAM, `requirements.txt`, pobieranie `he_wlc_joel4.json` w `download_data.py`, ścisłe CSP bez `'unsafe-inline'` i modularyzacja `web/app.js` na natywne moduły ES.

#### Wydanie 2 — Zjednoczenie Aplikacji: Czytnik 360°, Konkordancja i Omnibox (`v8`)
1. **Pełna Konkordancja bez limitu 80 wyników** — wyszukiwanie bez polskich ogonków i hebrajskiego niqqud, pełny rozkład na słupkach 66 ksiąg i stronicowanie ST/NT.
2. **Pełne odsyłacze i zakresy wielowersetowe** (`Iz 52:13–53:12`) + **Inspektor Kontekstu 360°** w Czytniku (filtrowanie odsyłaczy po księdze/słowie, **Radar Rozdziału** pokazujący powiązania całego rozdziału, dwukierunkowe odznaki *Audyt / Ścieżka / Hub* wprost przy wersetach).
3. **Globalny Omnibox (`Ctrl+K` / `/`)** w górnym pasku, sekcja **„Wznów czytanie”** na stronie Start, **Soczewki 1-klik** na wykresach oraz narzędzie **„Znajdź Most” (Pathfinder `A ⟶ B`)**.

#### Wydanie 3 — Bogactwo Treści Biblijnej i Polskich Przekładów (`v9`)
1. **Drugi i trzeci polski przekład** (np. klasyczna *Biblia Gdańska 1632* / *Biblia Brzeska 1563* z otwartych źródeł) -> aktywacja porównywania różnic słownych **po polsku (`UBG vs. BG 1632`)**!
2. **„Paszporty 66 Ksiąg”** (zarys każdej księgi, temat przewodni, struktura rozdziałów, kluczowe wersety i mosty międzytestamentowe).
3. **Rozszerzenie Ścieżek Nauki (`5 → 12` ścieżek)** obejmujących Pięcioksiąg, Przymierza, Mądrość, Proroków, Ewangelie, Dzieje i Listy.
4. **Rozszerzenie Audytu Przekładów (`18 → 30` przypadków)** z mocną reprezentacją ST (`Iz 9:6`, `Mi 5:2`, `Ps 102:25–27`) oraz edukacyjnym wprowadzeniem do rodzin rękopisów (*Textus Receptus* vs. tradycja aleksandryjska).
5. **Rozszerzenie Grafu Wiedzy (`42 → 80` pojęć)** z kluczowymi terminami hebrajskimi i greckimi (*chesed*, *berit*, *agapē*, *logos*, *charis*).

#### Wydanie 4 — Codzienne Studium, Offline PWA i Leksykon Stronga (`v10`)
1. **Tracker lektury 1 189 rozdziałów** (wizualna siatka postępu czytania całej Biblii zapisywana prywatnie w przeglądarce + eksport/import kopii JSON razem z notatkami).
2. **Interaktywny tryb „Odkryj Połączenie” (Quiz / Fiszki z grafu)** do nauki proroctw i powiązań biblijnych.
3. **Generator kart graficznych PNG** dla wybranego wersetu lub Mostu ST ↔ NT do łatwego dzielenia się Słowem.
4. **PWA Offline-First** (czytanie bez internetu na telefonie) oraz **Słownik Stronga (HE/GRC)** po kliknięciu słowa w kolumnie oryginału.
5. **Automatyczne testy układu Playwright (`responsive-tests`)** w osobnym workflow GitHub Actions pilnujące wszystkich szerokości `320..1920 px` i `1366×640`.
