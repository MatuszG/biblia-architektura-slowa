import os
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")

# Update editions.json with all 15 complete 66-book editions
EDITIONS = [
    {"code": "pl_ubg", "label": "Polski — Uwspółcześniona Biblia Gdańska (UBG)", "lang": "PL", "rtl": False},
    {"code": "en_kjv", "label": "English — King James Version (KJV)", "lang": "EN", "rtl": False},
    {"code": "en_ylt98", "label": "English — Young's Literal Translation (Dosłowny)", "lang": "EN", "rtl": False},
    {"code": "en_web", "label": "English — World English Bible (WEB)", "lang": "EN", "rtl": False},
    {"code": "en_asv", "label": "English — American Standard Version (ASV 1901)", "lang": "EN", "rtl": False},
    {"code": "en_bbe", "label": "English — Basic English (BBE)", "lang": "EN", "rtl": False},
    {"code": "de_sch1951", "label": "Deutsch — Schlachter 1951", "lang": "DE", "rtl": False},
    {"code": "es_rvr1960", "label": "Español — Reina-Valera 1960", "lang": "ES", "rtl": False},
    {"code": "fr_apee", "label": "Français — La Bible de l'Épée", "lang": "FR", "rtl": False},
    {"code": "it_irb20", "label": "Italiano — Riveduta 2020", "lang": "IT", "rtl": False},
    {"code": "pt_nvi", "label": "Português — Nova Versão Internacional", "lang": "PT", "rtl": False},
    {"code": "cs_bkr", "label": "Čeština — Bible kralická", "lang": "CS", "rtl": False},
    {"code": "la_vulg", "label": "Latina — Vulgata", "lang": "LA", "rtl": False},
    {"code": "el_fpb", "label": "Ελληνικά — Modern Greek", "lang": "EL", "rtl": False},
    {"code": "orig_he_grc", "label": "Oryginał — Hebrajski (WLC) + Grecki (TR)", "lang": "HE/GRC", "rtl_ot": True},
]

# Remove incomplete 64-book ru_synod.json from web/data/bibles if present
ru_path = os.path.join(WEB_BIBLES, "ru_synod.json")
if os.path.exists(ru_path):
    os.remove(ru_path)

with open(os.path.join(WEB_DATA, "editions.json"), "w", encoding="utf-8") as f:
    json.dump(EDITIONS, f, ensure_ascii=False, indent=2)

# Load editions to extract verbatim texts
def load_ed(code):
    return json.load(open(os.path.join(WEB_BIBLES, f"{code}.json"), encoding="utf-8"))

pl_ubg = load_ed("pl_ubg")
en_kjv = load_ed("en_kjv")
en_ylt = load_ed("en_ylt98")
en_web = load_ed("en_web")
orig = load_ed("orig_he_grc")

def vtxt(bible, b, c, v):
    return bible[b][c - 1][v - 1]

# 12 landmark textual/doctrinal comparison cases (academic fair-use short quotes + manuscript analysis)
# Book indices: Gen=0, Zech=37, Matt=39, Luke=41, John=42, Acts=43, Rom=44, Phil=49, Col=50, Titus=55, Heb=57, 2Pet=60, Rev=65
CASES = [
    {
        "b": 42, "c": 1, "v": 1,
        "ref_pl": "Jana 1:1", "ref_en": "John 1:1",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Zmiana znaczenia (dodanie nieokreślonego „bogiem”)",
        "change_type_en": "Semantic shift (inserting indefinite 'a god')",
        "nwt_pl": "„Na początku było Słowo, a Słowo było u Boga i Słowo było bogiem.”",
        "nwt_en": "“In the beginning was the Word, and the Word was with God, and the Word was a god.”",
        "orig_focus": "καὶ θεὸς ἦν ὁ λόγος",
        "analysis_pl": "W grece koine rzeczownik orzecznikowy „theos” stoi przed czasownikiem „en” (reguła Colwella) — brak rodzajnika określa naturę/istotę Słowa (boskość), a nie „jednego z wielu bogów”. W innych wersetach tego samego rozdziału (J 1:6, 1:12, 1:13, 1:18) słowo „theos” też występuje bez rodzajnika, a mimo to NWT tłumaczy je tam jako „Bóg” wielką literą.",
        "analysis_en": "In Koine Greek, the predicate noun 'theos' precedes the verb 'en' (Colwell's Rule), emphasizing qualitative nature (deity), not 'one of many gods'. In the same chapter (John 1:6, 12, 13, 18), 'theos' also appears without an article, yet NWT translates it as 'God' there."
    },
    {
        "b": 50, "c": 1, "v": 16,
        "ref_pl": "Kolosan 1:16", "ref_en": "Colossians 1:16",
        "category_pl": "Chrystus jako Stwórca", "category_en": "Christ as Creator",
        "change_type_pl": "Wstawienie słowa „inne” (brak w rękopisach)",
        "change_type_en": "Insertion of word 'other' (absent in manuscripts)",
        "nwt_pl": "„ponieważ za jego pośrednictwem zostało stworzone wszystko inne w niebiosach i na ziemi (...) Wszystko inne zostało stworzone poprzez niego i dla niego.”",
        "nwt_en": "“because by means of him all other things were created in the heavens and on the earth... All other things have been created through him and for him.”",
        "orig_focus": "ἐν αὐτῷ ἐκτίσθη τὰ πάντα",
        "analysis_pl": "W żadnym zachowanym rękopisie greckim w Kol 1:16–17 nie ma słowa „inne” (gr. allos/heteros). Tekst grecki mówi kategorycznie „ta panta” („wszystko”). W starszych wydaniach NWT słowo „[inne]” było w nawiasach kwadratowych, a w nowszym wydaniu (2013/2018) nawiasy usunięto, włączając dopisek bezpośrednio do tekstu.",
        "analysis_en": "No Greek manuscript contains the word 'other' (allos/heteros) in Col 1:16–17; the Greek states 'ta panta' ('all things'). Earlier NWT editions put '[other]' in brackets to indicate an addition, but the 2013 revision removed the brackets entirely."
    },
    {
        "b": 42, "c": 8, "v": 58,
        "ref_pl": "Jana 8:58", "ref_en": "John 8:58",
        "category_pl": "Odwieczność / Imię Boże", "category_en": "Eternality / Divine Name",
        "change_type_pl": "Zmiana czasu teraźniejszego „JA JESTEM” na przeszły",
        "change_type_en": "Changing present tense 'I AM' to past tense",
        "nwt_pl": "„Jezus im rzekł: Zaprawdę, zaprawdę wam mówię: Zanim Abraham zaczął istnieć, ja już byłem.”",
        "nwt_en": "“Jesus said to them: Most truly I say to you, before Abraham came into existence, I have been.”",
        "orig_focus": "πρὶν Ἀβραὰμ γενέσθαι ἐγώ εἰμί",
        "analysis_pl": "Greckie „egō eimi” to czas teraźniejszy („JA JESTEM”), celowo zestawiony z aorystem „genesthai” (Abraham „stał się”). To bezpośrednie nawiązanie do objawienia Bożego imienia w Wj 3:14 (LXX: „egō eimi”), dlatego w kolejnym wersecie (J 8:59) słuchacze chwycili za kamienie, uznając to za roszczenie do boskości.",
        "analysis_en": "Greek 'egō eimi' is present tense ('I AM'), deliberately contrasted with 'genesthai' (Abraham 'came into being'). It directly echoes God's self-revelation in Exodus 3:14 (LXX: 'egō eimi'), explaining why listeners immediately picked up stones in v. 59."
    },
    {
        "b": 37, "c": 12, "v": 10,
        "ref_pl": "Zachariasza 12:10", "ref_en": "Zechariah 12:10",
        "category_pl": "Proroctwo mesjańskie (ST → NT)", "category_en": "Messianic Prophecy (OT → NT)",
        "change_type_pl": "Zmiana zaimka z „na Mnie” na „na tego”",
        "change_type_en": "Changing pronoun from 'on Me' to 'on the one'",
        "nwt_pl": "„I będą patrzeć na tego, którego przebili, i będą nad nim zawodzić...”",
        "nwt_en": "“They will look to the one whom they pierced, and they will wail over him...”",
        "orig_focus": "וְהִבִּיטוּ אֵלַי אֵת אֲשֶׁר־דָּקָרוּ",
        "analysis_pl": "W tekście masoreckim hebrajskim (WLC) stoi wyraźnie „elaj” (אֵלַי) — „na Mnie” (mówi sam JHWH!). Nowy Testament (J 19:37, Obj 1:7) odnosi ten werset bezpośrednio do przebitego na krzyżu Jezusa. Zmiana „na Mnie” na „na tego” usuwa bezpośrednie utożsamienie przebitego Mesjasza z JHWH.",
        "analysis_en": "The Hebrew Masoretic text (WLC) clearly reads 'elay' (אֵלַי) — 'upon Me', spoken by YHWH Himself! The New Testament (John 19:37, Rev 1:7) applies this directly to the pierced Jesus. Changing 'Me' to 'the one' obscures this OT-to-NT identification."
    },
    {
        "b": 55, "c": 2, "v": 13,
        "ref_pl": "Tytusa 2:13", "ref_en": "Titus 2:13",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Rozdzielenie jednego podmiotu na dwie osoby",
        "change_type_en": "Splitting a single grammatical subject into two",
        "nwt_pl": "„szczęśliwej nadziei i chwalebnego ujawnienia się wielkiego Boga oraz naszego Wybawcy, Chrystusa Jezusa.”",
        "nwt_en": "“the happy hope and glorious manifestation of the great God and of our Savior, Jesus Christ.”",
        "orig_focus": "τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ",
        "analysis_pl": "Klasyczny przykład reguły Granville'a Sharpa w grece: jeden rodzajnik („tou”) obejmuje dwa rzeczowniki w liczbie pojedynczej połączone spójnikiem „kai” („Boga i Zbawiciela”), co w grece koine jednoznacznie wskazuje na tę samą jedną osobę — Jezusa Chrystusa.",
        "analysis_en": "A textbook case of Granville Sharp's Rule in Koine Greek: a single article ('tou') governs two singular personal nouns joined by 'kai' ('God and Savior'), grammatically identifying both titles as referring to the same one person: Jesus Christ."
    },
    {
        "b": 57, "c": 1, "v": 8,
        "ref_pl": "Hebrajczyków 1:8", "ref_en": "Hebrews 1:8",
        "category_pl": "Bóstwo Chrystusa (cytat z Ps 45)", "category_en": "Deity of Christ (Ps 45 quote)",
        "change_type_pl": "Przekształcenie wołacza „o Boże” w „Bóg jest twoim tronem”",
        "change_type_en": "Turning vocative 'O God' into 'God is your throne'",
        "nwt_pl": "„Ale w odniesieniu do Syna: Bóg jest twoim tronem na wieki wieków...”",
        "nwt_en": "“But about the Son, he says: God is your throne forever and ever...”",
        "orig_focus": "ὁ θρόνος σου ὁ θεὸς εἰς τὸν αἰῶνα τοῦ αἰῶνος",
        "analysis_pl": "List do Hebrajczyków cytuje tu Psalm 45:7 (LXX), gdzie Ojciec zwraca się bezpośrednio do Syna w wołaczu: „Twój tron, o Boże, na wieki”. Co ciekawe, w samej Biblii to niebo jest tronem Boga (Iz 66:1), a nigdzie w Piśmie Bóg nie jest nazywany „tronem” stworzenia.",
        "analysis_en": "Hebrews quotes Psalm 45:6 (LXX), where the Father addresses the Son directly: 'Your throne, O God, is forever.' Scripture elsewhere calls heaven God's throne (Isa 66:1), never calling God Himself a 'throne' for someone else."
    },
    {
        "b": 41, "c": 23, "v": 43,
        "ref_pl": "Łukasza 23:43", "ref_en": "Luke 23:43",
        "category_pl": "Życie po śmierci", "category_en": "Afterlife / Soul",
        "change_type_pl": "Przesunięcie dwukropka/przecinka po słowie „dzisiaj”",
        "change_type_en": "Moving the comma after the word 'today'",
        "nwt_pl": "„Zaprawdę ci dzisiaj mówię: Będziesz ze mną w raju.”",
        "nwt_en": "“Truly I tell you today, you will be with me in Paradise.”",
        "orig_focus": "ἀμήν σοι λέγω σήμερον μετ᾽ ἐμοῦ ἔσῃ ἐν τῷ παραδείσῳ",
        "analysis_pl": "W ponad 70 miejscach Ewangelii Jezus używa formuły „Zaprawdę powiadam ci/wam” (amēn soi legō) i NIGDY nie dodaje „dzisiaj mówię” (bo oczywiste jest, że mówi dzisiaj). Słowo „sēmeron” („dziś”) należy do obietnicy: „dziś będziesz ze Mną w raju”.",
        "analysis_en": "Across 70+ occurrences in the Gospels, Jesus uses the formula 'Truly I say to you' and NEVER says 'I say to you today.' The adverb 'sēmeron' ('today') naturally modifies the promise: 'today you will be with me in Paradise.'"
    },
    {
        "b": 44, "c": 10, "v": 13,
        "ref_pl": "Rzymian 10:13", "ref_en": "Romans 10:13",
        "category_pl": "Wstawianie „Jehowa” w NT (237×)", "category_en": "Inserting 'Jehovah' in NT (237×)",
        "change_type_pl": "Zastąpienie greckiego „Kyrios” (Pan) imieniem „Jehowa”",
        "change_type_en": "Replacing Greek 'Kyrios' (Lord) with 'Jehovah'",
        "nwt_pl": "„Bo każdy, kto wzywa imienia Jehowy, będzie wybawiony.”",
        "nwt_en": "“For everyone who calls on the name of Jehovah will be saved.”",
        "orig_focus": "πᾶς γὰρ ὃς ἂν ἐπικαλέσηται τὸ ὄνομα κυρίου σωθήσεται",
        "analysis_pl": "Wszystkie ponad 5 800 zachowanych greckich rękopisów Nowego Testamentu zawierają w tym miejscu słowo „Kyriou” (Pana), a nie tetragram. Co więcej, kontekst wersetów Rz 10:9–13 jednoznacznie wskazuje, że tym „Panem”, którego imię się wzywa, jest Jezus (cytujący proroctwo Joela 3:5 o JHWH!). NWT wstawia „Jehowa” 237 razy w NT bez oparcia w greckich manuskryptach NT.",
        "analysis_en": "All 5,800+ surviving Greek New Testament manuscripts read 'Kyriou' (Lord), never the Tetragrammaton. Furthermore, Romans 10:9–13 identifies that 'Lord' as Jesus (applying Joel 2:32 about YHWH to Christ). NWT inserts 'Jehovah' 237 times in the NT without Greek NT manuscript support."
    },
    {
        "b": 49, "c": 2, "v": 6,
        "ref_pl": "Filipian 2:6", "ref_en": "Philippians 2:6",
        "category_pl": "Równość Chrystusa z Bogiem", "category_en": "Equality with God",
        "change_type_pl": "Zmiana sensu „być równym Bogu” na „zagarnięcie”",
        "change_type_en": "Reframing 'equal with God' as something not possessed",
        "nwt_pl": "„który chociaż istniał w postaci Bożej, nie brał pod uwagę zagarnięcia, mianowicie tego, żeby być równym Bogu.”",
        "nwt_en": "“who, although he was existing in God's form, gave no consideration to a seizure, namely, that he should be equal to God.”",
        "orig_focus": "ἐν μορφῇ θεοῦ ὑπάρχων οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ",
        "analysis_pl": "Greckie „en morphē theou hyparchōn” oznacza istnienie w rzeczywistej naturze/postaci Boga; „harpagmon” w tym kontekście znaczy, że nie uznał równości z Bogiem za coś, czego trzeba kurczowo się trzymać jako łupu, lecz uniżył samego siebie (w. 7).",
        "analysis_en": "Greek 'en morphē theou hyparchōn' denotes existing in the essential form/nature of God; He did not regard His equality with God as something to exploit/cling to, but emptied Himself (v. 7)."
    },
    {
        "b": 60, "c": 1, "v": 1,
        "ref_pl": "2 Piotra 1:1", "ref_en": "2 Peter 1:1",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Rozdzielenie tytułów Boga i Zbawiciela",
        "change_type_en": "Separating God and Savior into two figures",
        "nwt_pl": "„dzięki prawości naszego Boga i Wybawcy, Jezusa Chrystusa” (w wyd. ang. 1984: „of our God and [the] Savior Jesus Christ”)",
        "nwt_en": "“by the righteousness of our God and the Savior Jesus Christ”",
        "orig_focus": "τοῦ θεοῦ ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ",
        "analysis_pl": "Identyczna konstrukcja gramatyczna jak w Tytusa 2:13 (reguła Sharpa): jeden rodzajnik „tou” łączy „Boga naszego i Zbawiciela Jezusa Chrystusa” w jedną osobę. Co znamienne, kilka wersetów dalej (2 P 1:11) dokładnie tę samą grecką składnię („tou kyriou hēmōn kai sōtēros”) NWT tłumaczy już poprawnie jako jedną osobę („naszego Pana i Wybawcy Jezusa Chrystusa”).",
        "analysis_en": "Exact same Granville Sharp construction as Titus 2:13: one article 'tou' unites 'our God and Savior Jesus Christ'. Remarkably, just ten verses later (2 Pet 1:11), the exact same Greek syntax ('tou kyriou hēmōn kai sōtēros') IS translated by NWT as one person."
    },
    {
        "b": 39, "c": 27, "v": 32,
        "ref_pl": "Mateusza 27:32", "ref_en": "Matthew 27:32",
        "category_pl": "Krzyż Chrystusa", "category_en": "Cross of Christ",
        "change_type_pl": "Zamiana „krzyża” (stauros) na „pal męki”",
        "change_type_en": "Replacing 'cross' (stauros) with 'torture stake'",
        "nwt_pl": "„przymusili go, żeby niósł jego pal męki.”",
        "nwt_en": "“This man they pressed into service to carry his torture stake.”",
        "orig_focus": "ἵνα ἄρῃ τὸν σταυρὸν αὐτοῦ",
        "analysis_pl": "Choć w klasycznej grece (kilkaset lat wcześniej) „stauros” oznaczał pal, w I wieku n.e. w Imperium Rzymskim oznaczał rzymski krzyż z belką poprzeczną (patibulum). Potwierdzają to m.in. J 20:25 („ślady gwoździ” w liczbie mnogiej w rękach, nie jednego gwoździa) oraz Mt 27:37 (tabliczka z winą „nad Jego głową”, a nie nad rękami).",
        "analysis_en": "While classical Greek centuries earlier used 'stauros' for a stake, in 1st-century Roman usage it referred to a cross with a crossbar. John 20:25 confirms plural 'nails' in His hands (not one nail), and Matt 27:37 places the inscription 'above His head' (not above His hands)."
    },
    {
        "b": 65, "c": 1, "v": 17,
        "ref_pl": "Objawienie 1:17–18", "ref_en": "Revelation 1:17–18",
        "category_pl": "Tytuły JHWH przypisane Jezusowi", "category_en": "YHWH Titles Applied to Jesus",
        "change_type_pl": "Porównanie z Iz 44:6 („Pierwszy i Ostatni”)",
        "change_type_en": "Cross-reference with Isa 44:6 ('First and Last')",
        "nwt_pl": "„Nie bój się. Ja jestem Pierwszy i Ostatni, i żyjący; i stałem się martwy, lecz oto żyję na wieki wieków.”",
        "nwt_en": "“Do not be fearful. I am the First and the Last, and the living one; and I became dead, but look! I am living forever and ever.”",
        "orig_focus": "ἐγώ εἰμι ὁ πρῶτος καὶ ὁ ἔσχατος",
        "analysis_pl": "W Izajasza 44:6 sam JHWH mówi: „Ja jestem pierwszy i Ja jestem ostatni, a oprócz Mnie nie ma Boga”. Tutaj w Objawieniu 1:17–18 dokładnie tego samego absolutnego tytułu („Pierwszy i Ostatni”) używa ten, który „był umarły, a oto żyje” — zmartwychwstały Jezus Chrystus. To potężny dowód wewnętrznej spójności grafu ST ↔ NT.",
        "analysis_en": "In Isaiah 44:6, YHWH declares: 'I am the First and I am the Last; besides Me there is no God.' Here in Rev 1:17–18, the exact same absolute title ('the First and the Last') is spoken by the One who 'was dead, and behold, I am alive forevermore' — Jesus Christ."
    },
]

out_cases = []
for item in CASES:
    b, c, v = item["b"], item["c"], item["v"]
    out_cases.append({
        **item,
        "orig_text": vtxt(orig, b, c, v),
        "ubg_text": vtxt(pl_ubg, b, c, v),
        "kjv_text": vtxt(en_kjv, b, c, v),
        "ylt_text": vtxt(en_ylt, b, c, v),
        "web_text": vtxt(en_web, b, c, v),
    })

out_path = os.path.join(WEB_DATA, "translation_compare.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump({"cases": out_cases}, f, ensure_ascii=False, separators=(",", ":"))
print(f"Updated editions.json ({len(EDITIONS)} editions) & exported translation_compare.json ({len(out_cases)} cases)")
