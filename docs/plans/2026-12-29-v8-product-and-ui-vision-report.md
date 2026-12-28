# Raport Produktowy i Wizja UI/UX (v8) — „Żywe Studium Słowa”

**Zakres raportu:** Odpowiedź na pytanie o pełny dostęp do Biblii i szukanie powiązań w trakcie czytania + krytyczny przegląd produktowy i projektowy całej aplikacji (`design-critique`, `ui-compare`, `frontend-design`, `audit-as-ux-eng`).

---

## 1. Czy mamy dostęp do całej Biblii, by szukać powiązań podczas czytania?

> [!IMPORTANT]
> **Krótka odpowiedź: TAK w danych, ale tylko CZĘŚCIOWO w interfejsie.** W plikach aplikacji znajduje się **100% tekstu całej Biblii** (wszystkie 66 ksiąg, 1 189 rozdziałów, ~31 102 wersety w **15 wydaniach**, w tym oryginał hebrajski WLC i grecki TR) oraz sieć odsyłaczy obejmująca **`30 290` z `31 102` wersetów (`97,4%` całej Biblii)**. Jednak obecny pipeline i UI nakładają **4 wąskie gardła**, które mocno ograniczają szukanie powiązań w trakcie lektury.

### Co dokładnie ograniczają dziś kod i dane (twarde liczby z audytu):

| # | Wąskie gardło w `v6` | Miejsce w kodzie | Zmierzony efekt na prawdziwym czytaniu |
|---|---|---|---|
| **1** | **Limit 80 pierwszych trafień od Księgi Rodzaju w dół** | [app.js](file:///c:/Nowe%20projekty/Biblia/web/app.js#L2085-L2091) | Wyszukiwarka przerywa pętlę po znalezieniu 80 wersetów w kolejności kanonicznej. Wpisanie **`przymierz`** (`302` wersety w Biblii) zatrzymuje się na **Księdze Jozuego (`0 / 80` wyników z NT!)**. Wpisanie **`krew`** (`217` wers.) staje na **2 Samuela (`0` z NT!)**. Wpisanie **`zbawieni`** (`173` wers.) staje na **Izajasza (`0` z NT!)**. |
| **2** | **Sztuczny sufit `25` odsyłaczy na werset** | [analyze_all.py](file:///c:/Nowe%20projekty/Biblia/scripts/analyze_all.py#L424-L429) | Aż **`8 378` wersetów (`27,7%` połączonych wersetów — wszystkie najważniejsze wersety-zworniki jak Rdz 1:1, Iz 53:5, J 1:1, Rz 8:28)** zostaje obciętych do 25 najpopularniejszych linków. Z `683 056` krawędzi dwukierunkowych Czytnik widzi `468 768` (znika `31,4%` głębszych powiązań). |
| **3** | **Spłaszczenie zakresów wielowersetowych do 1. wersetu** | [analyze_all.py](file:///c:/Nowe%20projekty/Biblia/scripts/analyze_all.py#L214-L226) | W bazie OpenBible **`87 479` powiązań (`25,6%`)** wskazuje na całe perykopy/proroctwa (np. `Isa.52.13-Isa.53.12` lub `Ps.22.1-Ps.22.18`). `parse_osis_ref()` ucina wszystko po myślniku, więc czytelnik widzi sam werset `Iz 52:13`, tracąc informację, że odsyłacz obejmuje całą Pieśń o Cierpiącym Słudze. |
| **4** | **Brak szukania *wewnątrz* powiązań czytanego tekstu** | [index.html](file:///c:/Nowe%20projekty/Biblia/web/index.html#L406-L441) | Czytając rozdział, można jedynie kliknąć pojedynczy werset i przewijać płaską listę `<= 25` linków (`Wszystkie / ST / NT`). Nie da się zapytać: *„Gdzie ten rozdział łączy się z Listem do Hebrajczyków?”*, *„Które odsyłacze mówią o Baranku?”* ani *„Jaka ścieżka łączy ten werset z Objawieniem?”*. |

---

## 2. Główna diagnoza całej aplikacji (`design-critique` + `ui-compare`)

### Co już jest wielką siłą projektu
1. **Unikalne połączenie twardej nauki z czytaniem Pisma** — rzadko spotykane zestawienie teorii grafów, modeli zerowych, testu kanonu i audytu przekładów z 15-języcznym czytnikiem.
2. **Uczciwość intelektualna** — kontrola długości tekstu (`340` tokenów), usunięcie ksiąg paralelnych i jawne werdykty `debated` w Audycie budują ogromne zaufanie.
3. **Estetyka redakcyjna (Midnight Manuscript & Warm Vellum)** — po wdrożeniu `v6` typografia (`Lora` + `Literata` + `Frank Ruhl Libre`), oba motywy i responsywność mają poziom wydawnictwa akademickiego.

### Największy problem strukturalny: „Dwa osobne światy”
Dziś aplikacja dzieli się na **Atlas wykresów** (zakładki 1–2: Tęcza, 66 Ksiąg, Motywy, Porównanie, Test Kanonu, Metodologia) oraz **Czytnik tekstu** (zakładka 3). Przejście działa głównie **w jedną stronę** (z wykresu/karty -> skok do Czytnika), ale **gdy już czytasz Biblię, cała inteligencja grafu, motywów, audytu i ścieżek znika z pola widzenia**.

### Porównanie ze światowymi wzorcami (`ui-compare` — konwencje publiczne)

| Kryterium | Sefaria.org (złoty standard tekstu + sieci) | StepBible.org (studium oryginału) | Biblia — Architektura Słowa (`v6` dziś) | Kierunek docelowy (`v8`) |
|---|---|---|---|---|
| **Pozycja tekstu** | Tekst w centrum; kliknięcie wersu otwiera wielowarstwowy „Resource Panel” (powiązania, komentarze, tematy, wykresy) | Tekst w centrum; najechanie/kliknięcie słowa podświetla wszystkie wystąpienia tego samego słowa w rozdziale i otwiera leksykon | Czytnik jest jedną z 10 zakładek; prawy panel pokazuje tylko notatkę + płaską listę max 25 odsyłaczy | **Inspektor Kontekstu 360°** w Czytniku (Odsyłacze bez limitu + Radar Rozdziału + Odznaki Audytu/Motywów/Ścieżek) |
| **Wyszukiwanie** | Globalny pasek z podpowiedziami: referencje, tematy, pełna konkordancja z filtrem po księgach | Szybka konkordancja z podziałem na księgi, słowa greckie/hebrajskie i tematy | Wyszukiwarka ukryta wewnątrz zakładki Czytnik; twardy limit 80 trafień od Rdz 1:1 | **Globalny Omnibox (`Ctrl+K` / `/`)** w nagłówku + pełna konkordancja z histogramem 66 ksiąg |
| **Eksploracja wykresów** | Gotowe presety i soczewki tematyczne oprócz surowych filtrów | — | Surowe suwaki (`Min. siła: 3`, `Próg: 150`) wymagające od użytkownika zgadywania, co ustawić | **Kuratorowane „Soczewki” 1-klik** nad wykresem (np. *Proroctwa w Ewangeliach*, *Rdz ↔ Ap*, *Pięcioksiąg ↔ Hbr*) |

---

## 3. Co ogólnie zmieniłbym w UI i całej aplikacji — 7 kluczowych zmian

```mermaid
flowchart LR
  Omni["Globalny Omnibox (Ctrl+K / /)<br/>Werset · Słowo · Motyw · Most A→B"] --> Reader["Czytnik 360° (Serce aplikacji)"]
  Omni --> Atlas["Mapa Powiązań (Tęcza · Oś · 66×66)"]
  Omni --> Lab["Laboratorium Dowodów (Literatura · Kanon · Metodologia)"]

  Reader <--> Inspector["Prawy Inspektor Kontekstu"]
  Inspector --> Xrefs["1. Odsyłacze (pełne + zakresy + filtr po księdze/słowie)"]
  Inspector --> ChapRadar["2. Radar Rozdziału (z czym łączy się cały rozdział)"]
  Inspector --> Badges["3. Powiązane: Audyt (18) · Motywy (42) · Ścieżki (29)"]
  Inspector --> Pathfinder["4. Znajdź Most (najkrótsza ścieżka A → B w grafie)"]
```

### Zmiana 1: Przebudowa prawego panelu Czytnika w „Inspektor Kontekstu 360°”
Dziś w `.xref-panel` na stałe wyświetla się pole `textarea` notatki i rząd przycisków akcji, które zabierają ~170 px wysokości w przyklejonym panelu, spychając same odsyłacze w dół.
- **Co zmienić:**
  - Zwinąć edytor notatki do kompaktowego przycisku `✎ Dodaj notatkę` (rozwijanego tylko wtedy, gdy werset ma już notatkę lub gdy użytkownik kliknie). Zyskujemy od razu +50% miejsca na odsyłacze!
  - Dodać na górze prawego panelu 3 lekkie przełączniki kontekstu:
    1. **`Odsyłacze wersetu`** — z wyszukiwarką tekstową/filtrem księgi *wewnątrz* odsyłaczy (np. filtruj po słowie lub po dziale: *Prorocy / Ewangelie / Listy*), z obsługą pełnych zakresów (`Iz 52:13–53:12`) i przyciskiem *„Pokaż wszystkie (np. 84)”* zamiast sztywnego cięcia na 25.
    2. **`Mapa rozdziału`** — mini-podsumowanie całego czytanego rozdziału: *„Rozdział Izajasza 53 ma łącznie 412 powiązań — najsilniej z: 1 Piotra 2 (38), Mateusza 8 (24), Dziejami 8 (22), Rzymian 10 (19)”*. Dzięki temu czytając rozdział, od razu widzisz jego odbicie w reszcie Biblii!
    3. **`Ślady i notatki`** — historia przeskakiwanych wersetów (drzewko/ścieżka studium) + notatka osobista.
  - **Dwukierunkowe odznaki przy wersetach:** jeśli czytany werset występuje w **Audycie Przekładów** (np. `J 1:1`, `Kol 1:16`, `Za 12:10`) albo w **Ścieżkach Nauki**, obok numeru wersetu pojawia się subtelna klikalna pigułka (`⚖ Audyt przekładu`, `✦ Ścieżka: Proroctwa`), otwierająca kartę analizy w szufladzie/inspektorze bez opuszczania rozdziału!

### Zmiana 2: Prawdziwa Konkordancja Biblijna zamiast limitu 80 wyników
- **Co zmienić:**
  - Przeszukiwać wszystkie 31 102 wersety (w JS zajmuje to `< 18 ms` nawet po normalizacji diakrytyków/niqqud!) i zliczać **pełną statystykę** (np. *„Znaleziono **302** wersety w **41** księgach — ST: **269**, NT: **33**”*).
  - Nad wynikami pokazać **interaktywny mini-wykres słupkowy 66 ksiąg** (taki jak w zakładce `Motywy`, ale generowany na żywo dla *dowolnego* wpisanego słowa!): kliknięcie słupka np. `Hebrajczyków (19)` filtruje wyniki natychmiast do Listu do Hebrajczyków!
  - Renderować wyniki porcjami po 40 („Pokaż kolejne 40”) lub z podziałem `Stary Testament` | `Nowy Testament`, żeby Nowy Testament nigdy nie był odcinany przez Księgę Rodzaju.

### Zmiana 3: Nowe narzędzie „Znajdź Most” (Biblical Pathfinder `A ⟶ ... ⟶ B`)
Mamy w pamięci przeglądarki pełny graf powiązań, ale użytkownik nie może zadać mu pytania o drogę między dwoma fragmentami!
- **Co dodać:** Proste okienko *„Znajdź powiązanie między…”*: wybierasz Punkt A (np. `Rodzaju 22:8` — *„Bóg upatrzy sobie baranka”*) i Punkt B (np. `Objawienie 5:6` — *„Baranek jakby zabity”*). Algorytm BFS znajduje w kilka milisekund najsilniejszy łańcuch wersetów przez stulecia (np. `Rdz 22:8 ⟶ Iz 53:7 ⟶ J 1:29 ⟶ Ap 5:6`) i wyświetla pełny tekst każdego ogniwa obok siebie! To zamienia suchą statystykę „średnia ścieżka 1,80 kroku” w **namacalne, interaktywne przeżycie dla czytelnika**.

### Zmiana 4: Globalny Omnibox (`Ctrl+K` / `/`) i „Wznów czytanie” na stronie Start
- **Omnibox w głównym pasku `.topbar`:** ikona lupy z podpowiedzią `Szukaj / Skocz (/)` dostępna z każdego miejsca aplikacji (nie tylko po wejściu w `3. Tekst i studium -> Czytnik`). Obsługuje w jednym polu:
  - skok do wersetu (`J 3:16`, `Ps 23`, `Ml 4:1`),
  - szukanie słowa w całej Biblii (`przymierze`, `miłosierdzie`),
  - skok do motywu z 42 pojęć, karty z 18 przypadków Audytu lub hasła ze Słownika pojęć (`TF-IDF`, `Z-score`, `Kolosan 1:16`).
- **Karta „Kontynuuj czytanie” na stronie Start:** jeśli użytkownik czytał wcześniej np. `Izajasza 53` i ma 3 zakładki, strona Start pokazuje subtelny pasek *„Wróć do ostatniego rozdziału: Izajasza 53 · Twoje zakładki (3)”*.

### Zmiana 5: Uproszczenie Architektury Informacji (10 zakładek → czytelniejsze skupienie)
Obecne 4 kategorie główne (`Start`, `1. Cały obraz`, `2. Badania i dowody`, `3. Tekst i studium`) sprawdzają się dobrze, ale wewnątrz kategorii warto zmniejszyć rozproszenie:
- **`Tęcza` + `66 Ksiąg` mają bardzo podobny cel** (ogląd sieci połączeń kanonu). Można dodać na obu widokach **gotowe presety badawcze („Soczewki 1-klik”)** zamiast zmuszać użytkownika do ręcznego ustawiania `Zakres + Księga + Min. siła`:
  - *„Klamra stworzenia: Rodzaju ↔ Objawienie”*
  - *„Proroctwa Izajasza w Nowym Testamencie”*
  - *„Pięcioksiąg Mojżesza ↔ List do Hebrajczyków”*
  - *„Psalmy Dawida w Ewangeliach”*
- **Na urządzeniach mobilnych i małych laptopach (`< 900px`)** wykresy kołowe i macierz `66×66` są trudne do precyzyjnego klikania palcem — pod wykresem lub obok niego powinien być szybki selektor księgi/pojęcia + powiększenie (zoom) dla macierzy `66×66`.

### Zmiana 6: Tryb „Czystego Czytania” (Focus / Zen Reading Mode) w Czytniku
Gdy użytkownik chce po prostu spokojnie czytać Pismo przez 20 minut w motywie **Warm Vellum**, 3-rzędowy pasek narzędzi Czytnika (`.reader-toolbar`) zajmuje sporo miejsca nad tekstem.
- **Co zmienić:** Zwijać wiersze wyboru języków i presetów do jednej zwięzłej pigułki `Wydania: UBG + KJV + WLC/TR [Zmień ▾]`, gdy użytkownik już wybrał zestaw, oraz dodać opcjonalny przełącznik `Tryb skupienia` (ukrywający boczne rozpraszacze lub zamieniający odsyłacze w dyskretny wysuwany panel po kliknięciu wersetu).

### Zmiana 7: Interlinearny podgląd słów oryginalnych (Słownik Stronga — etap rozwojowy)
Skoro mamy już w aplikacji pełny tekst hebrajski (`WLC`) i grecki (`Textus Receptus`) oraz zakładkę `Audyt Przekładów`, naturalnym kolejnym krokiem edukacyjnym jest lekki, otwarty słownik **Strong's Hebrew & Greek** (domena publiczna JSON): kliknięcie słowa w kolumnie `orig_he_grc` pokazuje jego wymowę (transliterację), rdzeń, definicję słownikową i wszystkie wersety, w których to samo hebrajskie/greckie słowo występuje (np. `प्रोσκυνέω / proskuneō`, `רוּחַ / ruach`, `λόγος / logos`).

---

## 4. Proponowana kolejność wdrożenia (Mapa drogowa dla agentów)

| Faza | Zakres prac | Wpływ dla użytkownika | Trudność |
|---|---|---|---|
| **Faza 1 — Fundamenty `v7`** *(opisana w poprzednim planie)* | Naprawa ucinania wersetów WLC/Wulgaty, baner 62 Psalmów, wersjonowanie Cache API, normalizacja diakrytyków/niqqud, ochrona przed wyścigami async, dotyk na `<canvas>`, ścisłe CSP bez `unsafe-inline`. | Zero błędów danych, niezawodność na mobile i pełne bezpieczeństwo. | Średnia |
| **Faza 2 — Pełna Konkordancja i Czytnik 360° (`v8a`)** | Usunięcie limitu 80 wyników -> pełna konkordancja z mini-wykresem 66 ksiąg; zachowanie zakresów wielowersetowych (`Iz 52:13–53:12`) i zniesienie sztywnego limitu 25 odsyłaczy (ładowanie „Pokaż więcej”); przebudowa prawego panelu w Inspektor 360° (Odsyłacze z filtrem księgi/słowa + Mapa Rozdziału + zwijana notatka + odznaki Audytu/Ścieżek przy wersetach). | **Spełnia w 100% wizję aktywnego szukania powiązań w trakcie czytania całej Biblii.** | Średnia |
| **Faza 3 — Omnibox, Soczewki i „Znajdź Most” (`v8b`)** | Globalny `Ctrl+K` / `/` w nagłówku; presety 1-klik na `Tęczy`; interaktywny **Pathfinder (`A ⟶ B`)** znajdujący najkrótszy łańcuch powiązań między dowolnymi dwoma fragmentami Biblii; karta „Wznów czytanie” na stronie Start i zwijany pasek wydań w Czytniku. | Zjednoczenie „Atlasu wykresów” i „Czytnika” w jeden żywy organizm. | Średnia |
| **Faza 4 — Słownik Stronga / Leksykon Oryginału (`v9`)** | Integracja otwartej bazy numerów Stronga (HE/GRC) w kolumnie oryginału z transliteracją i konkordancją rdzeni. | Samodzielne badanie znaczenia słów hebrajskich i greckich przez każdego czytelnika. | Wyższa (wymaga zmapowanego korpusu ze Strongiem, ok. +4–6 MB JSON ładowanych leniwie) |
