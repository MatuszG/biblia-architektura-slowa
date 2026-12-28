# Biblia — Architektura Słowa / The Bible — Architecture of the Word

Interaktywna analiza grafowa całej Biblii (**31 102 wersetów**, **1 189 rozdziałów**, **341 528 powiązań**), obiektywne porównanie algorytmiczne z literaturą światową oraz czytnik wielojęzyczny (**11 wydań**, w tym oryginał hebrajsko-grecki).

## Funkcje aplikacji (`web/`)

- **Tęcza Powiązań (Arc Diagram):** interaktywny wykres łukowy 1 189 rozdziałów z filtrowaniem (Wszystkie / Stary ↔ Nowy Testament / ST / NT), wyborem ksiąg i progiem siły.
- **Graf 66 Ksiąg:** kołowy graf sieciowy pokazujący gęstość połączeń między księgami na przestrzeni ~1 500 lat.
- **Czytnik Wielojęzyczny + Odsyłacze:** równoległe czytanie do **3 przekładów naraz** z 11 wydań (Polski UBG, English KJV & BBE, Deutsch Schlachter 1951, Español RVR 1960, Français APEE, Italiano, Português NVI, Latina Vulgata, Modern Greek oraz **Oryginał: Hebrajski WLC + Grecki Textus Receptus**), pełnotekstowa wyszukiwarka i klikalne odsyłacze przy każdym wersecie.
- **Porównanie z Literaturą Światową:** identyczny, nienadzorowany algorytm TF-IDF (120 segmentów, graf semantyczny, powracające rzadkie 3-gramy na dystansie ≥ 25% tekstu, mapy samopodobieństwa 40×40) zastosowany wobec Biblii, Szekspira, *Wojny i pokoju* Tołstoja, *Iliady i Odysei* Homera, Koranu, *Boskiej Komedii* Dantego oraz wieloautorskiej antologii kontrolnej (Platon, Marek Aureliusz, Jane Austen, Karol Darwin).
- **Proroctwa i Węzły (Hubs):** 60 najsilniejszych mostów Stary ↔ Nowy Testament oraz 40 najważniejszych wersetów-zworników całej Biblii.

## Uruchomienie lokalne

```bash
python -m http.server 8765 --directory web
```

Następnie otwórz w przeglądarce: `http://localhost:8765`

## Odtworzenie pełnej analizy z danych źródłowych

Wymagania: Python 3.10+, `networkx`, `numpy`, `scipy`, `requests`.

```bash
python scripts/download_data.py
python scripts/analyze_all.py
```

## Źródła danych i licencje

- **Odsyłacze biblijne:** [OpenBible.info Cross-References](https://www.openbible.info/labs/cross-references/) (CC-BY 4.0)
- **Teksty Biblii:** wydania otwarte i domena publiczna (`thiagobodruk/bible`: UBG, KJV, BBE, Schlachter, RVR, APEE, Vulgata, WLC, Textus Receptus)
- **Książki porównawcze:** domena publiczna z [Project Gutenberg](https://www.gutenberg.org/)
