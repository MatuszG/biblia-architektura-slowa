# Biblia — Architektura Słowa / The Bible — Architecture of the Word

🌐 **Wersja online (GitHub Pages):** https://matuszg.github.io/biblia-architektura-slowa/

Interaktywna analiza grafowa całej Biblii (**31 102 wersetów**, **1 189 rozdziałów**, **341 528 powiązań**), porównanie algorytmiczne z literaturą światową, test kanonu na **85 tekstach**, uczciwy audyt przekładów (**18 przypadków**) oraz czytnik wielojęzyczny (**15 pełnych wydań**, w tym oryginał hebrajsko-grecki).

## Struktura aplikacji (od ogółu do szczegółu)

- **🏠 Start:** strona główna z celem projektu, 4 kluczowymi liczbami, **Daily Verse Bridge (ST ↔ NT)** z losowaniem, 10-sekundowym łańcuchem wersetów oraz przyciskiem **`?`** (szybki przewodnik).
- **1. Cały obraz**
  - **Tęcza & Oś czasu:** wykres łukowy 1 189 rozdziałów oraz oś historyczna (~1800 p.n.e. – 95 n.e.).
  - **66 Ksiąg:** graf kołowy i interaktywna macierz ciepła 66×66.
  - **Motywy:** graf współwystępowania 42 postaci, miejsc i motywów teologicznych (dokładne zliczenia z KJV).
- **2. Badania i dowody**
  - **Porównanie:** ten sam algorytm TF-IDF zastosowany wobec Biblii, Szekspira, *Wojny i pokoju* Tołstoja, Homera, Koranu, Dantego i antologii 4 autorów + mapy samopodobieństwa 40×40.
  - **Test Kanonu (85 tekstów):** 66 ksiąg kanonu + 7 deuterokanonicznych ST + 1 Księga Henocha + 4 pisma Ojców Apostolskich (*Didache*, *1 Klemensa*, *Barnaby*, *Ignacego*) + 7 odrzuconych ewangelii gnostyckich/NT (modele KJV-norm i współczesny WEB).
  - **Metodologia:** modele zerowe (ER i CFG przy progu ≥1, ≥3, ≥10), 7 wspólnot Louvain, test bez ksiąg paralelnych (`obs / shuffle`) oraz **ścisła kontrola długości tekstu** (okna po 340 tokenów × 25).
- **3. Tekst i studium**
  - **Czytnik (15 wydań):** do 3 przekładów naraz + szybkie zestawy (`PL + EN`, `PL + Oryginał`, `3× PL + EN + Oryg.`, `KJV vs YLT`), podświetlanie różnic słownych, filtr odsyłaczy (`Wszystkie / ST / NT`), wyszukiwarka pełnotekstowa i **szybki skok po referencji** (np. `Jana 3:16`, `Rdz 1:1`, `Ps 23`, skrót `/`), lokalny cache wydań (Cache API), zakładki, notatki (`localStorage` + eksport `.md`), historia przejść i pasek powrotu **`← Wróć do: …`**.
  - **Audyt Przekładów (18 przypadków):** oryginał hebrajski/grecki, klasyczne przekłady (UBG, YLT, KJV) i NWT z jawnym podziałem na `distinctive` / `debated` / `agrees`.
  - **Ścieżki i Węzły:** 5 tematycznych ścieżek studium z zapisywanym postępem (i przyciskiem resetu), 60 najsilniejszych mostów ST ↔ NT oraz 40 wersetów-zworników.

## Typografia i UX

- **Czcionki:** `Lora` (nagłówki i liczby), `Literata` (tekst Biblii), `Frank Ruhl Libre` (hebrajski WLC, RTL), `Inter` (interfejs i tabele), `Cinzel` (znak marki).
- **Nawigacja:** dwupoziomowy pasek kategorii, pasek powrotu po skokach do wersetów, nawigacja krok po kroku na dole każdej zakładki, obsługa Wstecz/Dalej w przeglądarce.
- **Dostępność i responsywność:** przełącznik języka z ostrymi **flagami SVG (`PL` / `EN`)**, 28 dwujęzycznych dymków (`[data-tip]`) i **Słownik pojęć prostym językiem**, pełna obsługa klawiatury (`Tab`, focus trap w modalu, link „Przejdź do treści”), responsywny układ mobile (`375px+`, 0 px poziomego overflow) oraz tryb druku (`@media print`).

## Uruchomienie lokalne, odtworzenie analiz i audyt

```bash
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
python scripts/analyze_robustness.py
python scripts/audit_pipeline.py
```

Workflow GitHub Pages (`.github/workflows/pages.yml`) automatycznie uruchamia `node --check web/app.js` oraz `python scripts/audit_pipeline.py` przed każdym wdrożeniem.

## Źródła danych

- **Odsyłacze biblijne:** [OpenBible.info Cross-References](https://www.openbible.info/labs/cross-references/) (CC-BY 4.0)
- **Teksty Biblii:** wydania otwarte i domena publiczna (`thiagobodruk/bible`)
- **Literatura i teksty pozakanoniczne:** [Project Gutenberg](https://www.gutenberg.org/), Gnosis Archive, Early Christian Writings
