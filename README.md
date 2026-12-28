# Biblia — Architektura Słowa / The Bible — Architecture of the Word

🌐 **Wersja online (GitHub Pages):** https://matuszg.github.io/biblia-architektura-slowa/

Interaktywna analiza grafowa całej Biblii (**31 102 wersetów**, **1 189 rozdziałów**, **341 528 powiązań**), obiektywne porównanie algorytmiczne z literaturą światową, zweryfikowany test kanonu na **85 tekstach**, audyt przekładów (**18 przypadków**) oraz czytnik wielojęzyczny (**15 pełnych wydań**, w tym oryginał hebrajsko-grecki).

## 9 modułów aplikacji (`web/`)

1. **Tęcza Powiązań + Oś czasu:** interaktywny wykres łukowy 1 189 rozdziałów oraz przełączany widok **Osi czasu (~1800 p.n.e. – 95 n.e.)**, pokazujący skoki proroctw i cytowań między epokami.
2. **Graf 66 Ksiąg + Macierz 66×66:** kołowy graf sieciowy oraz interaktywna macierz ciepła powiązań między wszystkimi 66 księgami.
3. **Postacie i Motywy (Knowledge Graph):** dokładne zliczenia z całego tekstu KJV dla **42 postaci, miejsc i motywów teologicznych**, graf współwystępowania w wersetach, wykres rozkładu na 66 ksiąg i przykładowe wersety.
4. **Czytnik Wielojęzyczny (15 wydań):** równoległe czytanie do **3 przekładów naraz** (Polski UBG, English KJV / YLT / WEB / ASV / BBE, Deutsch Schlachter 1951, Español RVR 1960, Français APEE, Italiano Riveduta 2020, Português NVI, Čeština Bible kralická, Latina Vulgata, Modern Greek oraz **Oryginał: Hebrajski WLC + Grecki Textus Receptus**), z:
   - podświetlaniem różnic słownych między dwoma przekładami,
   - pełnotekstową wyszukiwarką z zakresem ST/NT i podświetlaniem trafień,
   - historią nawigacji po grafie odsyłaczy (breadcrumbs),
   - zakładkami, osobistymi notatkami (`localStorage`) i eksportem do Markdown (`.md`),
   - regulacją rozmiaru czcionki, skrótami klawiszowymi (`← / →`) oraz bezpośrednimi linkami `#reader/księga/rozdział/werset`.
5. **Porównanie z Literaturą Światową:** identyczny, nienadzorowany algorytm TF-IDF (120 segmentów, graf semantyczny, powracające rzadkie 3-gramy na dystansie ≥ 25% tekstu, mapy samopodobieństwa 40×40) wobec Biblii, Szekspira, *Wojny i pokoju* Tołstoja, *Iliady i Odysei* Homera, Koranu, *Boskiej Komedii* Dantego oraz wieloautorskiej antologii kontrolnej.
6. **Test Kanonu (85 ksiąg):** weryfikowany eksperyment nienadzorowany TF-IDF (41 561 wspólnych pojęć) porównujący 66 ksiąg kanonu z: 7 księgami deuterokanonicznymi ST, 1 Księgą Henocha, **4 wczesnymi ortodoksyjnymi pismami Ojców Apostolskich** (*Didache*, *1 Klemensa*, *List Barnaby*, *Ignacy*) jako grupą kontrolną oraz 7 odrzuconymi ewangeliami gnostyckimi/apokryficznymi NT — sprawdzony zarówno na KJV-norm, jak i współczesnym WEB.
7. **Audyt Przekładów (18 przypadków):** zestawienie oryginału hebrajskiego/greckiego, klasycznych przekładów (UBG, dosłowny YLT, KJV) oraz *Przekładu Nowego Świata* (Świadkowie Jehowy) z **warstwą uczciwości metodologicznej** (podział na `distinctive` / `debated` / `agrees` i wskazanie, które główne przekłady podzielają dane odczytanie, np. NRSV/RSV w Za 12:10 i Dz 20:28 czy KJV w 2 P 1:1).
8. **Ścieżki Nauki, Proroctwa i Węzły:** 5 tematycznych ścieżek studium z zapisywanym postępem, 60 najsilniejszych mostów ST ↔ NT oraz 40 najważniejszych wersetów-zworników całej Biblii.
9. **Metodologia i Testy Odporności (`scripts/analyze_robustness.py`):** modele zerowe (Erdős–Rényi i model konfiguracyjny zachowujący stopnie przy progu ≥1, ≥3, ≥10), 7 wspólnot wykrytych algorytmem Louvain (modularity `0,473`, NMI gatunku `0,613`), odporność porównania literackiego bez ksiąg paralelnych (1–2 Kronik, Marek, Łukasz, Juda) + test przetasowania segmentów oraz **test kanonu ze ścisłą kontrolą długości** (okna po 340 tokenów × 25).

## Uruchomienie lokalne

```bash
python -m http.server 8765 --directory web
```

Następnie otwórz: `http://localhost:8765`

## Odtworzenie pełnej analizy z danych źródłowych

Wymagania: Python 3.10+, `networkx`, `numpy`, `scipy`, `requests`.

```bash
python scripts/download_data.py
python scripts/download_apocrypha.py
python scripts/analyze_all.py
python scripts/analyze_canon_test.py
python scripts/build_extra_analytics.py
python scripts/build_translation_audit.py
python scripts/analyze_robustness.py
```

## Źródła danych i licencje

- **Odsyłacze biblijne:** [OpenBible.info Cross-References](https://www.openbible.info/labs/cross-references/) (CC-BY 4.0)
- **Teksty Biblii:** wydania otwarte i domena publiczna (`thiagobodruk/bible`)
- **Książki porównawcze i teksty pozakanoniczne:** [Project Gutenberg](https://www.gutenberg.org/), Gnosis Archive, Early Christian Writings
