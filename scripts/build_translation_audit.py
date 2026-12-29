import os
import json

from io_utils import read_json, atomic_write_json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")

EDITIONS = [
    {"code": "pl_ubg", "label": "Polski — Uwspółcześniona Biblia Gdańska (UBG)", "label_pl": "Polski — Uwspółcześniona Biblia Gdańska (UBG)", "label_en": "Polish — Updated Gdańsk Bible (UBG)", "lang": "PL", "rtl": False},
    {"code": "en_kjv", "label": "English — King James Version (KJV)", "label_pl": "English — King James Version (KJV)", "label_en": "English — King James Version (KJV)", "lang": "EN", "rtl": False},
    {"code": "en_ylt98", "label": "English — Young's Literal Translation (Dosłowny)", "label_pl": "English — Young's Literal Translation (Dosłowny)", "label_en": "English — Young's Literal Translation (Literal)", "lang": "EN", "rtl": False},
    {"code": "en_web", "label": "English — World English Bible (WEB)", "label_pl": "English — World English Bible (WEB)", "label_en": "English — World English Bible (WEB)", "lang": "EN", "rtl": False},
    {"code": "en_asv", "label": "English — American Standard Version (ASV 1901)", "label_pl": "English — American Standard Version (ASV 1901)", "label_en": "English — American Standard Version (ASV 1901)", "lang": "EN", "rtl": False},
    {"code": "en_bbe", "label": "English — Basic English (BBE)", "label_pl": "English — Basic English (BBE)", "label_en": "English — Basic English (BBE)", "lang": "EN", "rtl": False},
    {"code": "de_sch1951", "label": "Deutsch — Schlachter 1951", "label_pl": "Deutsch — Schlachter 1951", "label_en": "Deutsch — Schlachter 1951", "lang": "DE", "rtl": False},
    {"code": "es_rvr1960", "label": "Español — Reina-Valera 1960", "label_pl": "Español — Reina-Valera 1960", "label_en": "Español — Reina-Valera 1960", "lang": "ES", "rtl": False},
    {"code": "fr_apee", "label": "Français — La Bible de l'Épée", "label_pl": "Français — La Bible de l'Épée", "label_en": "Français — La Bible de l'Épée", "lang": "FR", "rtl": False},
    {"code": "it_irb20", "label": "Italiano — Riveduta 2020", "label_pl": "Italiano — Riveduta 2020", "label_en": "Italiano — Riveduta 2020", "lang": "IT", "rtl": False},
    {"code": "pt_nvi", "label": "Português — Nova Versão Internacional", "label_pl": "Português — Nova Versão Internacional", "label_en": "Português — Nova Versão Internacional", "lang": "PT", "rtl": False},
    {"code": "cs_bkr", "label": "Čeština — Bible kralická", "label_pl": "Čeština — Bible kralická", "label_en": "Čeština — Bible kralická", "lang": "CS", "rtl": False},
    {"code": "la_vulg", "label": "Latina — Vulgata", "label_pl": "Latina — Vulgata", "label_en": "Latina — Vulgate", "lang": "LA", "rtl": False},
    {"code": "el_fpb", "label": "Ελληνικά — Modern Greek", "label_pl": "Ελληνικά — Modern Greek", "label_en": "Ελληνικά — Modern Greek", "lang": "EL", "rtl": False},
    {"code": "orig_he_grc", "label": "Oryginał — Hebrajski (WLC) + Grecki (TR)", "label_pl": "Oryginał — Hebrajski (WLC) + Grecki (TR)", "label_en": "Original — Hebrew (WLC) + Greek (TR)", "lang": "HE/GRC", "rtl_ot": True},
]

atomic_write_json(os.path.join(WEB_DATA, "editions.json"), EDITIONS, indent=2)

def load_ed(code):
    return read_json(os.path.join(WEB_BIBLES, f"{code}.json"))

pl_ubg = load_ed("pl_ubg")
en_kjv = load_ed("en_kjv")
en_ylt = load_ed("en_ylt98")
en_web = load_ed("en_web")
orig = load_ed("orig_he_grc")

def vtxt(bible, b, c, v):
    return bible[b][c - 1][v - 1]

# 18 landmark textual/doctrinal comparisons:
# kind = "change" (documented textual alteration/addition/shift in NWT)
# kind = "context" (exact wording matches or illuminates OT<->NT link)
# group = "deity" | "name" | "prophecy" | "other"
CASES = [
    {
        "b": 42, "c": 1, "v": 1, "kind": "change", "group": "deity",
        "ref_pl": "Jana 1:1", "ref_en": "John 1:1",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Dodanie nieokreślonego „bogiem”",
        "change_type_en": "Inserting indefinite 'a god'",
        "nwt_pl": "„Na początku było Słowo, a Słowo było u Boga i Słowo było bogiem.”",
        "nwt_en": "“In the beginning was the Word, and the Word was with God, and the Word was a god.”",
        "orig_focus": "καὶ θεὸς ἦν ὁ λόγος",
        "analysis_pl": "W grece koine rzeczownik orzecznikowy „theos” stoi przed czasownikiem „en” (reguła Colwella) — brak rodzajnika określa naturę/istotę Słowa (boskość), a nie „jednego z wielu bogów”. W innych wersetach tego samego rozdziału (J 1:6, 1:12, 1:13, 1:18) słowo „theos” też występuje bez rodzajnika, a mimo to NWT tłumaczy je tam jako „Bóg” wielką literą.",
        "analysis_en": "In Koine Greek, the predicate noun 'theos' precedes the verb 'en' (Colwell's Rule), emphasizing qualitative nature (deity), not 'one of many gods'. In the same chapter (John 1:6, 12, 13, 18), 'theos' also lacks an article, yet NWT translates it as 'God' there."
    },
    {
        "b": 50, "c": 1, "v": 16, "kind": "change", "group": "deity",
        "ref_pl": "Kolosan 1:16", "ref_en": "Colossians 1:16",
        "category_pl": "Chrystus jako Stwórca", "category_en": "Christ as Creator",
        "change_type_pl": "Wstawienie słowa „inne” (brak w rękopisach)",
        "change_type_en": "Insertion of 'other' (absent in manuscripts)",
        "nwt_pl": "„ponieważ za jego pośrednictwem zostało stworzone wszystko inne w niebiosach i na ziemi (...) Wszystko inne zostało stworzone poprzez niego i dla niego.”",
        "nwt_en": "“because by means of him all other things were created in the heavens and on the earth... All other things have been created through him and for him.”",
        "orig_focus": "ἐν αὐτῷ ἐκτίσθη τὰ πάντα",
        "analysis_pl": "W żadnym zachowanym rękopisie greckim w Kol 1:16–17 nie ma słowa „inne” (gr. allos/heteros). Tekst grecki mówi kategorycznie „ta panta” („wszystko”). W starszych wydaniach NWT słowo „[inne]” było w nawiasach kwadratowych, a w nowszym wydaniu (2013/2018) nawiasy usunięto, włączając dopisek bezpośrednio do tekstu.",
        "analysis_en": "No Greek manuscript contains the word 'other' (allos/heteros) in Col 1:16–17; the Greek states 'ta panta' ('all things'). Earlier NWT editions put '[other]' in brackets to indicate an addition, but the 2013 revision removed the brackets entirely."
    },
    {
        "b": 42, "c": 8, "v": 58, "kind": "change", "group": "name",
        "ref_pl": "Jana 8:58", "ref_en": "John 8:58",
        "category_pl": "Odwieczność / Imię Boże", "category_en": "Eternality / Divine Name",
        "change_type_pl": "Zmiana „JA JESTEM” na czas przeszły",
        "change_type_en": "Changing present 'I AM' to past tense",
        "nwt_pl": "„Jezus im rzekł: Zaprawdę, zaprawdę wam mówię: Zanim Abraham zaczął istnieć, ja już byłem.”",
        "nwt_en": "“Jesus said to them: Most truly I say to you, before Abraham came into existence, I have been.”",
        "orig_focus": "πρὶν Ἀβραὰμ γενέσθαι ἐγώ εἰμί",
        "analysis_pl": "Greckie „egō eimi” to czas teraźniejszy („JA JESTEM”), celowo zestawiony z aorystem „genesthai” (Abraham „stał się”). To bezpośrednie nawiązanie do objawienia Bożego imienia w Wj 3:14 (LXX: „egō eimi”), dlatego w kolejnym wersecie (J 8:59) słuchacze chwycili za kamienie, uznając to za roszczenie do boskości.",
        "analysis_en": "Greek 'egō eimi' is present tense ('I AM'), deliberately contrasted with 'genesthai' (Abraham 'came into being'). It directly echoes God's self-revelation in Exodus 3:14 (LXX: 'egō eimi'), explaining why listeners picked up stones in v. 59."
    },
    {
        "b": 37, "c": 12, "v": 10, "kind": "change", "group": "prophecy",
        "ref_pl": "Zachariasza 12:10", "ref_en": "Zechariah 12:10",
        "category_pl": "Proroctwo mesjańskie (ST → NT)", "category_en": "Messianic Prophecy (OT → NT)",
        "change_type_pl": "Zmiana zaimka z „na Mnie” na „na tego”",
        "change_type_en": "Changing pronoun 'on Me' to 'on the one'",
        "nwt_pl": "„I będą patrzeć na tego, którego przebili, i będą nad nim zawodzić...”",
        "nwt_en": "“They will look to the one whom they pierced, and they will wail over him...”",
        "orig_focus": "וְהִבִּיטוּ אֵלַי אֵת אֲשֶׁר־דָּקָרוּ",
        "analysis_pl": "W tekście masoreckim hebrajskim (WLC) stoi wyraźnie „elaj” (אֵלַי) — „na Mnie” (mówi sam JHWH!). Nowy Testament (J 19:37, Obj 1:7) odnosi ten werset bezpośrednio do przebitego na krzyżu Jezusa. Zmiana „na Mnie” na „na tego” usuwa bezpośrednie utożsamienie przebitego Mesjasza z JHWH.",
        "analysis_en": "The Hebrew Masoretic text (WLC) clearly reads 'elay' (אֵלַי) — 'upon Me', spoken by YHWH Himself! The New Testament (John 19:37, Rev 1:7) applies this directly to the pierced Jesus. Changing 'Me' to 'the one' obscures this OT-to-NT link."
    },
    {
        "b": 57, "c": 1, "v": 6, "kind": "change", "group": "deity",
        "ref_pl": "Hebrajczyków 1:6", "ref_en": "Hebrews 1:6",
        "category_pl": "Cześć należna Bogu (proskuneō)", "category_en": "Worship of Christ (proskuneō)",
        "change_type_pl": "Zmiana „oddają cześć/pokłon” w kolejnych wydaniach NWT",
        "change_type_en": "Changed from 'worship' to 'do obeisance' after 1961",
        "nwt_pl": "„I niech mu złożą hołd wszyscy aniołowie Boży.” (wcześniejsze ang. NWT 1950/1961 miało jeszcze: „worship him”)",
        "nwt_en": "“And let all of God's angels do obeisance to him.” (1950/1961 NWT originally read: “worship him”)",
        "orig_focus": "καὶ προσκυνησάτωσαν αὐτῷ πάντες ἄγγελοι θεοῦ",
        "analysis_pl": "Wyjątkowo wymowny przykład ewolucji doktrynalnej: w wydaniach NWT z 1950 i 1961 r. czasownik „proskuneō” w Hbr 1:6 tłumaczono jako „oddawać cześć boską” (worship). Kiedy nauczanie Towarzystwa Strażnica zakazało oddawania czci Jezusowi (1954), w późniejszych wydaniach (1970/1984/2013) zmieniono to słowo na „złożyć hołd” (do obeisance) — choć to samo słowo w odniesieniu do Ojca w Mt 4:10 nadal tłumaczą jako „wielbić/oddawać cześć”!",
        "analysis_en": "A revealing editorial shift: the 1950 and 1961 NWT editions translated 'proskuneō' in Heb 1:6 as 'worship.' After Watchtower doctrine ended worship of Jesus, later NWT editions (1970/1984/2013) replaced it with 'do obeisance' — while keeping 'worship' for the very same Greek verb when directed to the Father (e.g. Matt 4:10)."
    },
    {
        "b": 55, "c": 2, "v": 13, "kind": "change", "group": "deity",
        "ref_pl": "Tytusa 2:13", "ref_en": "Titus 2:13",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Rozdzielenie jednego podmiotu na dwie osoby",
        "change_type_en": "Splitting a single subject into two persons",
        "nwt_pl": "„szczęśliwej nadziei i chwalebnego ujawnienia się wielkiego Boga oraz naszego Wybawcy, Chrystusa Jezusa.”",
        "nwt_en": "“the happy hope and glorious manifestation of the great God and of our Savior, Jesus Christ.”",
        "orig_focus": "τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ",
        "analysis_pl": "Klasyczny przykład reguły Granville'a Sharpa w grece: jeden rodzajnik („tou”) obejmuje dwa rzeczowniki w liczbie pojedynczej połączone spójnikiem „kai” („Boga i Zbawiciela”), co w grece koine jednoznacznie wskazuje na tę samą jedną osobę — Jezusa Chrystusa.",
        "analysis_en": "A textbook case of Granville Sharp's Rule in Koine Greek: a single article ('tou') governs two singular personal nouns joined by 'kai' ('God and Savior'), identifying both titles as referring to the same one person: Jesus Christ."
    },
    {
        "b": 57, "c": 1, "v": 8, "kind": "change", "group": "deity",
        "ref_pl": "Hebrajczyków 1:8", "ref_en": "Hebrews 1:8",
        "category_pl": "Bóstwo Chrystusa (cytat z Ps 45)", "category_en": "Deity of Christ (Ps 45 quote)",
        "change_type_pl": "Zmiana wołacza „o Boże” na „Bóg jest twoim tronem”",
        "change_type_en": "Changing 'O God' to 'God is your throne'",
        "nwt_pl": "„Ale w odniesieniu do Syna: Bóg jest twoim tronem na wieki wieków...”",
        "nwt_en": "“But about the Son, he says: God is your throne forever and ever...”",
        "orig_focus": "ὁ θρόνος σου ὁ θεὸς εἰς τὸν αἰῶνα τοῦ αἰῶνος",
        "analysis_pl": "List do Hebrajczyków cytuje tu Psalm 45:7 (LXX), gdzie Ojciec zwraca się bezpośrednio do Syna w wołaczu: „Twój tron, o Boże, na wieki”. Co ciekawe, w samej Biblii to niebo jest tronem Boga (Iz 66:1), a nigdzie w Piśmie Bóg nie jest nazywany „tronem” stworzenia.",
        "analysis_en": "Hebrews quotes Psalm 45:6 (LXX), where the Father addresses the Son directly: 'Your throne, O God, is forever.' Elsewhere Scripture calls heaven God's throne (Isa 66:1), never calling God Himself a 'throne' for someone else."
    },
    {
        "b": 42, "c": 1, "v": 18, "kind": "change", "group": "deity",
        "ref_pl": "Jana 1:18", "ref_en": "John 1:18",
        "category_pl": "Natura Syna Bożego", "category_en": "Nature of the Son",
        "change_type_pl": "Dodanie słowa „[bóg]” małą literą w NWT",
        "change_type_en": "Rendering 'only-begotten god' (lowercase)",
        "nwt_pl": "„Żaden człowiek nigdy nie widział Boga; jednorodzony bóg, który zajmuje miejsce przy piersi Ojca, ten go wyjaśnił.”",
        "nwt_en": "“No man has seen God at any time; the only-begotten god who is at the Father's side is the one who has explained Him.”",
        "orig_focus": "ὁ μονογενὴς υἱός / μονογενὴς θεὸς",
        "analysis_pl": "W najstarszych manuskryptach aleksandryjskich (P66, P75, Kodeks Synajski, Watykański) występuje fraza „monogenēs theos” — „jednorodzony Bóg” (w Textus Receptus: „monogenēs huios” — jednorodzony Syn). W obu tradycjach rękopiśmiennych tekst wskazuje na unikalną boską naturę Syna; pisownia „bóg” małą literą w NWT ma osłabić tę wymowę.",
        "analysis_en": "Oldest Alexandrian manuscripts (P66, P75, Sinaiticus, Vaticanus) read 'monogenēs theos' ('only-begotten God'); Textus Receptus reads 'monogenēs huios' ('only-begotten Son'). Lowercasing 'god' in NWT obscures the deity inherent in the Alexandrian reading."
    },
    {
        "b": 44, "c": 9, "v": 5, "kind": "change", "group": "deity",
        "ref_pl": "Rzymian 9:5", "ref_en": "Romans 9:5",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Przecięcie zdania kropką, by rozdzielić doksologię",
        "change_type_en": "Breaking the sentence with a period",
        "nwt_pl": "„z nich wywodzi się Chrystus co do ciała. Bóg, który jest ponad wszystkim, niech będzie błogosławiony na wieki.”",
        "nwt_en": "“from whom the Christ sprang according to the flesh. God, who is over all, be praised forever.”",
        "orig_focus": "ὁ Χριστὸς τὸ κατὰ σάρκα ὁ ὢν ἐπὶ πάντων θεὸς εὐλογητὸς",
        "analysis_pl": "Grecka składnia „ho ōn epi pantōn theos eulogētos” naturalnie opisuje bezpośrednio Chrystusa („który jest ponad wszystkim, Bóg błogosławiony na wieki”). Przeciwny szyk słów byłby typowy dla oddzielnej doksologii w języku Pawła (gdzie „błogosławiony” stoi zwykle na początku zdania, np. 2 Kor 1:3, Ef 1:3).",
        "analysis_en": "The Greek clause 'ho ōn epi pantōn theos eulogētos' naturally modifies the immediately preceding noun, 'Christ.' Independent Pauline doxologies normally place 'blessed' (eulogētos) first in the clause (e.g., 2 Cor 1:3, Eph 1:3)."
    },
    {
        "b": 43, "c": 20, "v": 28, "kind": "change", "group": "deity",
        "ref_pl": "Dzieje 20:28", "ref_en": "Acts 20:28",
        "category_pl": "Krew Boga / Chrystusa", "category_en": "Blood of God / Christ",
        "change_type_pl": "Dopisek „swego własnego [Syna]” bez oparcia w grece",
        "change_type_en": "Inserting '[Son]' where Greek says 'his own blood'",
        "nwt_pl": "„abyście paśli zbór Boga, który On nabył krwią własnego Syna.”",
        "nwt_en": "“to shepherd the congregation of God, which he purchased with the blood of his own Son.”",
        "orig_focus": "τὴν ἐκκλησίαν τοῦ θεοῦ ἣν περιεποιήσατο διὰ τοῦ αἵματος τοῦ ἰδίου",
        "analysis_pl": "W greckim tekście stoi „dia tou haimatos tou idiou” — dosłownie „przez krew własną” (lub „swego własnego”). W tekście nie ma słowa „Syna” (huios). W kontekście zboru „Boga” werset ten wyraża prawdę o nieskończonej wartości ofiary Chrystusa — Boga wcielonego.",
        "analysis_en": "The Greek reads 'dia tou haimatos tou idiou' — literally 'through His own blood' (the word 'Son' / huios does not appear in the Greek text). Adding 'Son' alters the striking Christological statement of the verse."
    },
    {
        "b": 44, "c": 10, "v": 13, "kind": "change", "group": "name",
        "ref_pl": "Rzymian 10:13", "ref_en": "Romans 10:13",
        "category_pl": "Wstawianie „Jehowa” w NT (237×)", "category_en": "Inserting 'Jehovah' in NT (237×)",
        "change_type_pl": "Zastąpienie greckiego „Kyrios” (Pan) imieniem „Jehowa”",
        "change_type_en": "Replacing Greek 'Kyrios' (Lord) with 'Jehovah'",
        "nwt_pl": "„Bo każdy, kto wzywa imienia Jehowy, będzie wybawiony.”",
        "nwt_en": "“For everyone who calls on the name of Jehovah will be saved.”",
        "orig_focus": "πᾶς γὰρ ὃς ἂν ἐπικαλέσηται τὸ ὄνομα κυρίου σωθήσεται",
        "analysis_pl": "Wszystkie ponad 5 800 zachowanych greckich rękopisów Nowego Testamentu zawierają w tym miejscu słowo „Kyriou” (Pana), a nie tetragram. Kontekst wersetów Rz 10:9–13 jednoznacznie wskazuje, że tym „Panem”, którego imię się wzywa, jest Jezus (cytujący proroctwo Joela 3:5 o JHWH!). NWT wstawia „Jehowa” 237 razy w NT bez oparcia w greckich manuskryptach NT.",
        "analysis_en": "All 5,800+ surviving Greek NT manuscripts read 'Kyriou' (Lord), never the Tetragrammaton. Romans 10:9–13 identifies that 'Lord' as Jesus (applying Joel 2:32 about YHWH to Christ). NWT inserts 'Jehovah' 237 times in the NT without Greek NT manuscript support."
    },
    {
        "b": 0, "c": 1, "v": 2, "kind": "change", "group": "name",
        "ref_pl": "Rodzaju 1:2", "ref_en": "Genesis 1:2",
        "category_pl": "Osobowość Ducha Świętego", "category_en": "Personhood of the Holy Spirit",
        "change_type_pl": "Zamiana „Ducha Bożego” na „czynną siłę”",
        "change_type_en": "Replacing 'Spirit of God' with 'active force'",
        "nwt_pl": "„a czynna siła Boża unosiła się nad powierzchnią wód.”",
        "nwt_en": "“and God's active force was moving to and fro over the surface of the waters.”",
        "orig_focus": "וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם",
        "analysis_pl": "Hebrajskie „ruach Elohim” oznacza dosłownie „Duch Boga” (lub wiatr/tchnienie). Żadne uznane współczesne tłumaczenie akademickie nie wprowadza technicznej formuły „czynna siła” — została ona wprowadzona przez NWT, aby pozbawić Ducha Świętego cech osobowych (m.in. w Dz 5:3–4 można skłamać Duchowi Świętemu, czyli Bogu; w Ef 4:30 można Go zasmucić).",
        "analysis_en": "Hebrew 'ruach Elohim' literally means 'Spirit of God' (or breath/wind). No mainstream academic translation renders it 'active force'; NWT introduces this phrase to portray the Holy Spirit as an impersonal energy rather than a Divine Person (cf. Acts 5:3–4, Eph 4:30)."
    },
    {
        "b": 41, "c": 23, "v": 43, "kind": "change", "group": "other",
        "ref_pl": "Łukasza 23:43", "ref_en": "Luke 23:43",
        "category_pl": "Życie po śmierci", "category_en": "Afterlife / Soul",
        "change_type_pl": "Przesunięcie dwukropka po słowie „dzisiaj”",
        "change_type_en": "Moving the comma after 'today'",
        "nwt_pl": "„Zaprawdę ci dzisiaj mówię: Będziesz ze mną w raju.”",
        "nwt_en": "“Truly I tell you today, you will be with me in Paradise.”",
        "orig_focus": "ἀμήν σοι λέγω σήμερον μετ᾽ ἐμοῦ ἔσῃ ἐν τῷ παραδείσῳ",
        "analysis_pl": "W ponad 70 miejscach Ewangelii Jezus używa formuły „Zaprawdę powiadam ci/wam” (amēn soi legō) i NIGDY nie dodaje „dzisiaj mówię” (bo oczywiste jest, że mówi dzisiaj). Słowo „sēmeron” („dziś”) należy do obietnicy: „dziś będziesz ze Mną w raju”.",
        "analysis_en": "Across 70+ occurrences in the Gospels, Jesus uses the formula 'Truly I say to you' and NEVER says 'I say to you today.' The adverb 'sēmeron' ('today') naturally modifies the promise: 'today you will be with me in Paradise.'"
    },
    {
        "b": 39, "c": 25, "v": 46, "kind": "change", "group": "other",
        "ref_pl": "Mateusza 25:46", "ref_en": "Matthew 25:46",
        "category_pl": "Wieczność / Sąd ostateczny", "category_en": "Eternity / Final Judgment",
        "change_type_pl": "Zamiana „kary wiecznej” na „wieczne odcięcie”",
        "change_type_en": "Changing 'everlasting punishment' to 'cutting-off'",
        "nwt_pl": "„I ci odejdą na wieczne odcięcie, ale prawi — do życia wiecznego.”",
        "nwt_en": "“These will depart into everlasting cutting-off, but the righteous ones into everlasting life.”",
        "orig_focus": "εἰς κόλασιν αἰώνιον ... εἰς ζωὴν αἰώνιον",
        "analysis_pl": "Grecki rzeczownik „kolasis” w Nowym Testamencie i literaturze greckiej oznacza „karę/karcenie” (występuje też w 1 J 4:18, gdzie oznacza karę związaną z lękiem). Ponadto ten sam przymiotnik „aiōnios” opisuje w jednym zdaniu równolegle zarówno życie, jak i karę — nie można ich traktować asymetrycznie.",
        "analysis_en": "Greek 'kolasis' means 'punishment/correction' (cf. 1 John 4:18). Moreover, the exact same adjective 'aiōnios' ('eternal/everlasting') modifies both 'punishment' and 'life' in parallel in this single verse."
    },
    {
        "b": 49, "c": 2, "v": 6, "kind": "change", "group": "deity",
        "ref_pl": "Filipian 2:6", "ref_en": "Philippians 2:6",
        "category_pl": "Równość Chrystusa z Bogiem", "category_en": "Equality with God",
        "change_type_pl": "Zmiana sensu „być równym Bogu” na „zagarnięcie”",
        "change_type_en": "Reframing 'equal with God' as unpossessed",
        "nwt_pl": "„który chociaż istniał w postaci Bożej, nie brał pod uwagę zagarnięcia, mianowicie tego, żeby być równym Bogu.”",
        "nwt_en": "“who, although he was existing in God's form, gave no consideration to a seizure, namely, that he should be equal to God.”",
        "orig_focus": "ἐν μορφῇ θεοῦ ὑπάρχων οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ",
        "analysis_pl": "Greckie „en morphē theou hyparchōn” oznacza istnienie w rzeczywistej naturze/postaci Boga; „harpagmon” w tym kontekście znaczy, że nie uznał równości z Bogiem za coś, czego trzeba kurczowo się trzymać jako łupu, lecz uniżył samego siebie (w. 7).",
        "analysis_en": "Greek 'en morphē theou hyparchōn' denotes existing in the essential form/nature of God; He did not regard His equality with God as something to exploit/cling to, but emptied Himself (v. 7)."
    },
    {
        "b": 60, "c": 1, "v": 1, "kind": "change", "group": "deity",
        "ref_pl": "2 Piotra 1:1", "ref_en": "2 Peter 1:1",
        "category_pl": "Bóstwo Chrystusa", "category_en": "Deity of Christ",
        "change_type_pl": "Rozdzielenie tytułów Boga i Zbawiciela",
        "change_type_en": "Separating God and Savior into two figures",
        "nwt_pl": "„dzięki prawości naszego Boga i Wybawcy, Jezusa Chrystusa” (ang. 1984: „of our God and [the] Savior Jesus Christ”)",
        "nwt_en": "“by the righteousness of our God and the Savior Jesus Christ”",
        "orig_focus": "τοῦ θεοῦ ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ",
        "analysis_pl": "Identyczna konstrukcja gramatyczna jak w Tytusa 2:13 (reguła Sharpa): jeden rodzajnik „tou” łączy „Boga naszego i Zbawiciela Jezusa Chrystusa” w jedną osobę. Co znamienne, kilka wersetów dalej (2 P 1:11) dokładnie tę samą grecką składnię („tou kyriou hēmōn kai sōtēros”) NWT tłumaczy już poprawnie jako jedną osobę („naszego Pana i Wybawcy Jezusa Chrystusa”).",
        "analysis_en": "Exact same Granville Sharp construction as Titus 2:13: one article 'tou' unites 'our God and Savior Jesus Christ'. Remarkably, just ten verses later (2 Pet 1:11), the exact same Greek syntax IS translated by NWT as one person."
    },
    {
        "b": 39, "c": 27, "v": 32, "kind": "change", "group": "other",
        "ref_pl": "Mateusza 27:32", "ref_en": "Matthew 27:32",
        "category_pl": "Krzyż Chrystusa", "category_en": "Cross of Christ",
        "change_type_pl": "Zamiana „krzyża” (stauros) na „pal męki”",
        "change_type_en": "Replacing 'cross' (stauros) with 'torture stake'",
        "nwt_pl": "„przymusili go, żeby niósł jego pal męki.”",
        "nwt_en": "“This man they pressed into service to carry his torture stake.”",
        "orig_focus": "ἵνα ἄρῃ τὸν σταυρὸν αὐτοῦ",
        "analysis_pl": "Choć w klasycznej grece (kilkaset lat wcześniej) „stauros” oznaczał pal, w I wieku n.e. w Imperium Rzymskim oznaczał rzymski krzyż z belką poprzeczną (patibulum). Potwierdzają to m.in. J 20:25 („ślady gwoździ” w liczbie mnogiej w rękach, nie jednego gwoździa) oraz Mt 27:37 (tabliczka z winą „nad Jego głową”, a nie nad rękami).",
        "analysis_en": "While classical Greek centuries earlier used 'stauros' for a stake, in 1st-century Roman usage it meant a cross with a crossbar. John 20:25 confirms plural 'nails' in His hands, and Matt 27:37 places the inscription 'above His head' (not above His hands)."
    },
    {
        "b": 65, "c": 1, "v": 17, "kind": "context", "group": "prophecy",
        "ref_pl": "Objawienie 1:17–18", "ref_en": "Revelation 1:17–18",
        "category_pl": "Tytuły JHWH przypisane Jezusowi", "category_en": "YHWH Titles Applied to Jesus",
        "change_type_pl": "Tekst zgodny — kluczowe porównanie z Iz 44:6",
        "change_type_en": "Text matches — key cross-ref with Isa 44:6",
        "nwt_pl": "„Nie bój się. Ja jestem Pierwszy i Ostatni, i żyjący; i stałem się martwy, lecz oto żyję na wieki wieków.”",
        "nwt_en": "“Do not be fearful. I am the First and the Last, and the living one; and I became dead, but look! I am living forever and ever.”",
        "orig_focus": "ἐγώ εἰμι ὁ πρῶτος καὶ ὁ ἔσχατος",
        "analysis_pl": "W tym wersecie samo tłumaczenie NWT zachowuje oryginalne słowa — co czyni go niezwykle mocnym dowodem wewnętrznej spójności Biblii! W Izajasza 44:6 sam JHWH mówi: „Ja jestem pierwszy i Ja jestem ostatni, a oprócz Mnie nie ma Boga”. W Objawieniu 1:17–18 dokładnie tego samego absolutnego tytułu używa ten, który „był umarły, a oto żyje” — zmartwychwstały Jezus Chrystus.",
        "analysis_en": "Here NWT preserves the wording — making it an even stronger demonstration of Scripture's internal unity! In Isaiah 44:6, YHWH declares: 'I am the First and I am the Last; besides Me there is no God.' In Rev 1:17–18, the exact same title is spoken by the One who 'was dead, and behold, I am alive forevermore' — Jesus Christ."
    },
    {
        "b": 22, "c": 9, "v": 6, "kind": "context", "group": "prophecy",
        "ref_pl": "Izajasza 9:6 (hebr. 9:5)", "ref_en": "Isaiah 9:6",
        "category_pl": "Bóstwo Mesjasza (ST)", "category_en": "Deity of Messiah (OT)",
        "change_type_pl": "Tytuł „Potężny Bóg” (El Gibbor) w Iz 9:6 i 10:21",
        "change_type_en": "Title 'Mighty God' (El Gibbor) in Isa 9:6 & 10:21",
        "nwt_pl": "„Bo dziecko się nam narodziło (...) A jego imię będzie: Cudowny Doradca, Potężny Bóg, Wiekuisty Ojciec, Książę Pokoju.”",
        "nwt_en": "“For a child has been born to us... His name will be called Wonderful Counselor, Mighty God, Eternal Father, Prince of Peace.”",
        "orig_focus": "אֵל גִּבּוֹר (El Gibbor)",
        "analysis_pl": "Wyjątkowo ważne zestawienie wewnątrz samej księgi Izajasza: dokładnie ten sam hebrajski tytuł „El Gibbor” (אֵל גִּבּוֹר — „Bóg Mocny/Potężny”) pojawia się zaledwie jeden rozdział dalej (Iz 10:21) jako jednoznaczny tytuł samego JHWH! NWT zachowuje tu wiernie brzmienie „Potężny Bóg”, choć w teologii Strażnicy rozróżnia je od „Wszechmocnego Boga”.",
        "analysis_en": "Crucial intra-book parallel in Isaiah: the exact same Hebrew phrase 'El Gibbor' (אֵל גִּבּוֹר — 'Mighty God') appears just one chapter later (Isa 10:21) explicitly referring to YHWH Himself! NWT preserves 'Mighty God' faithfully here."
    },
    {
        "b": 32, "c": 5, "v": 2, "kind": "context", "group": "prophecy",
        "ref_pl": "Micheasza 5:2 (hebr. 5:1)", "ref_en": "Micah 5:2",
        "category_pl": "Odwieczne pochodzenie Mesjasza", "category_en": "Eternal Origin of Messiah",
        "change_type_pl": "Proroctwo miejsca narodzin (Betlejem) i wieczności",
        "change_type_en": "Bethlehem birthplace & ancient/eternal origins",
        "nwt_pl": "„A ty, Betlejem Efrata (...) z ciebie wyjdzie dla mnie ten, który ma zostać władcą w Izraelu, a jego pochodzenie sięga zamierzchłych czasów, dni odwiecznych.”",
        "nwt_en": "“And you, Bethlehem Ephrathah... from you will come out for me the one to be ruler in Israel, whose origin is from ancient times, from the days of long ago.”",
        "orig_focus": "וּמוֹצָאֹתָיו מִקֶּדֶם מִימֵי עוֹלָם",
        "analysis_pl": "Hebrajskie „mimej olam” oznacza „od dni wieczności / zamierzchłych czasów” — dokładnie tego samego słownictwa Biblia używa wobec wieczności Boga (np. Ps 90:2, Ha 1:12). Proroctwo z ok. 700 p.n.e. precyzyjnie wskazuje małe Betlejem Efrata (wypełnione w Mt 2:5–6 i Łk 2:4–7).",
        "analysis_en": "Hebrew 'mimey olam' denotes 'from days of eternity / everlasting' — the same idiom used for God's eternity (Ps 90:2, Hab 1:12). Written ~700 BC, it pinpoints Bethlehem Ephrathah (fulfilled in Matt 2:5–6)."
    },
    {
        "b": 18, "c": 102, "v": 25, "kind": "context", "group": "prophecy",
        "ref_pl": "Psalm 102:25–27 (↔ Hbr 1:10–12)", "ref_en": "Psalm 102:25–27 (↔ Heb 1:10–12)",
        "category_pl": "JHWH jako Stwórca odniesiony do Syna", "category_en": "YHWH as Creator Applied to the Son",
        "change_type_pl": "Cytat z Ps 102 o JHWH przypisany Jezusowi w Hbr 1:10",
        "change_type_en": "Ps 102 about YHWH quoted of the Son in Heb 1:10",
        "nwt_pl": "„Dawno temu położyłeś fundamenty ziemi i niebiosa są dziełem Twoich rąk.” (w Hbr 1:10 odniesione wprost do Syna!)",
        "nwt_en": "“Long ago you laid the foundations of the earth, and the heavens are the work of your hands.” (Applied to the Son in Heb 1:10!)",
        "orig_focus": "לְפָנִים הָאָרֶץ יָסַדְתָּ",
        "analysis_pl": "Jeden z najmocniejszych mostów między ST a NT w całej Biblii: w Psalmie 102 psalmista modli się bezpośrednio do JHWH jako niezmiennego Stwórcy nieba i ziemi. Autor Listu do Hebrajczyków (Hbr 1:10–12) cytuje te same słowa w odniesieniu bezpośrednio do Syna Bożego — Jezusa Chrystusa.",
        "analysis_en": "One of the strongest OT-to-NT bridges in Scripture: Psalm 102 addresses YHWH directly as the unchanging Creator of heaven and earth. Hebrews 1:10–12 quotes those exact verses directly of the Son, Jesus Christ."
    },
    {
        "b": 0, "c": 1, "v": 26, "kind": "context", "group": "name",
        "ref_pl": "Rodzaju 1:26", "ref_en": "Genesis 1:26",
        "category_pl": "Liczba mnoga „Uczyńmy” (Elohim)", "category_en": "Plural 'Let Us Make' (Elohim)",
        "change_type_pl": "Czasownik w liczbie mnogiej z podmiotem „Bóg”",
        "change_type_en": "Plural verb with singular 'God' subject",
        "nwt_pl": "„I Bóg rzekł: Uczyńmy człowieka na nasz obraz, podobnego do nas.”",
        "nwt_en": "“Then God said: Let us make man in our image, according to our likeness.”",
        "orig_focus": "וַיֹּאמֶר אֱלֹהִים נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ",
        "analysis_pl": "W pierwszym zdaniu Biblii o stworzeniu człowieka Bóg używa liczby mnogiej: „naaseh” („uczyńmy”) i „betsalmenu” („na nasz obraz”), a w kolejnym wersecie (Rdz 1:27) wraca do liczby pojedynczej: „stworzył Bóg” (bara). Trad. chrześcijańska widzi tu zapowiedź wielości osób w jednym Bogu (por. J 1:1–3, Kol 1:16), judaizm — radę niebiańską lub pluralis maiestatis.",
        "analysis_en": "At humanity's creation God speaks in the plural ('naaseh' — 'let us make', 'betsalmenu' — 'in our image'), immediately followed in v. 27 by singular 'bara' ('He created'). Christians see a hint of Trinitarian plurality (cf. John 1:1–3); Jewish commentators often see the heavenly court or plural of majesty."
    },
    {
        "b": 22, "c": 7, "v": 14, "kind": "context", "group": "prophecy",
        "ref_pl": "Izajasza 7:14 (↔ Mt 1:23)", "ref_en": "Isaiah 7:14",
        "category_pl": "Emmanuel — „Bóg z nami”", "category_en": "Immanuel — 'God With Us'",
        "change_type_pl": "Hebrajskie „almah” i greckie „parthenos” (dziewica)",
        "change_type_en": "Hebrew 'almah' & LXX/NT Greek 'parthenos' (virgin)",
        "nwt_pl": "„Dlatego sam Jehowa da wam znak: Oto młoda kobieta [przypis: dziewica] zajdzie w ciążę i urodzi syna, i nazwie go imieniem Immanuel.” (w Mt 1:23 NWT ma: „dziewica”)",
        "nwt_en": "“Therefore, Jehovah himself will give you a sign: Look! The young woman will become pregnant and will give birth to a son, and she will name him Immanuel.” (Matt 1:23: “virgin”)",
        "orig_focus": "הָעַלְמָה הָרָה ... עִמָּנוּ אֵל",
        "analysis_pl": "Hebrajskie „almah” oznacza młodą niezamężną kobietę o nienaruszonej czci (w całym ST nigdy nie opisuje mężatki), dlatego już żydowscy tłumacze Septuaginty (~200 lat przed Chrystusem!) przetłumaczyli je jednoznacznie jako „parthenos” („dziewica”), co powtarza Mt 1:23 tłumacząc imię Immanuel: „Bóg z nami”.",
        "analysis_en": "Hebrew 'almah' denotes an unmarried young woman of marriageable age (never used of a married wife in the OT). Jewish translators of the Septuagint (~200 BC, long before Christianity!) rendered it 'parthenos' ('virgin'), echoed in Matt 1:23 ('God with us')."
    },
    {
        "b": 22, "c": 44, "v": 6, "kind": "context", "group": "prophecy",
        "ref_pl": "Izajasza 44:6 (↔ Ap 1:17; 22:13)", "ref_en": "Isaiah 44:6",
        "category_pl": "„Pierwszy i Ostatni” — tytuł wyłącznie JHWH", "category_en": "'First and Last' — Exclusive Title of YHWH",
        "change_type_pl": "Fundament ST dla tytułu Chrystusa w Objawieniu",
        "change_type_en": "OT anchor for Christ's title in Revelation",
        "nwt_pl": "„Tak mówi Jehowa, Król Izraela i jego Wykupiciel, Jehowa Zastępów: Ja jestem pierwszy i ja jestem ostatni. Oprócz mnie nie ma żadnego Boga.”",
        "nwt_en": "“This is what Jehovah says, the King of Israel and his Repurchaser, Jehovah of armies: I am the first and I am the last. There is no God except me.”",
        "orig_focus": "אֲנִי רִאשׁוֹן וַאֲנִי אַחֲרוֹן וּמִבַּלְעָדַי אֵין אֱלֹהִים",
        "analysis_pl": "W Iz 44:6 sam JHWH używa tytułu „Pierwszy i Ostatni” jako dowodu ścisłego monoteizmu („oprócz Mnie nie ma Boga”). Gdy w Ap 1:17–18 oraz 22:13 zmartwychwstały Jezus przyjmuje dokładnie ten sam tytuł, utożsamia się z jedynym Bogiem Izraela.",
        "analysis_en": "In Isa 44:6 YHWH claims 'I am the First and I am the Last' specifically to assert exclusive monotheism ('besides Me there is no God'). When the risen Jesus claims this exact title in Rev 1:17–18 and 22:13, He identifies Himself within the unique identity of YHWH."
    },
    {
        "b": 18, "c": 110, "v": 1, "kind": "context", "group": "prophecy",
        "ref_pl": "Psalm 110:1 (↔ Mt 22:43–45)", "ref_en": "Psalm 110:1",
        "category_pl": "Najczęściej cytowany werset ST w NT", "category_en": "Most Quoted OT Verse in the NT",
        "change_type_pl": "„Rzekł JHWH do Pana mego (Adoni)”",
        "change_type_en": "'YHWH said unto my Lord (Adoni)'",
        "nwt_pl": "„Jehowa oświadczył mojemu Panu: Siądź po mojej prawicy, aż położę twoich nieprzyjaciół jako podnóżek dla twoich stóp.”",
        "nwt_en": "“Jehovah declared to my Lord: Sit at my right hand until I place your enemies as a stool for your feet.”",
        "orig_focus": "נְאֻם יְהוָה לַאדֹנִי שֵׁב לִימִינִי",
        "analysis_pl": "Werset cytowany lub przywoływany w Nowym Testamencie ponad 25 razy! Sam Jezus w Mt 22:41–45 pyta faryzeuszy: skoro Dawid w Duchu nazywa Mesjasza swoim „Panem” (hebr. Adoni, gr. Kyrios), to jak Mesjasz może być wyłącznie ludzkim potomkiem Dawida? Werset ukazuje rozróżnienie Osób i wywyższenie Syna na prawicę tronu Bożego.",
        "analysis_en": "Quoted or alluded to 25+ times in the NT! Jesus Himself asks in Matt 22:41–45: if David in the Spirit calls Messiah 'my Lord' (Adoni / Kyrios), how can Messiah be merely David's human son? It reveals both distinction of Persons and Messiah's enthronement at God's right hand."
    },
    {
        "b": 42, "c": 20, "v": 28, "kind": "context", "group": "deity",
        "ref_pl": "Jana 20:28", "ref_en": "John 20:28",
        "category_pl": "Wyznanie Tomasza: „Pan mój i Bóg mój!”", "category_en": "Thomas's Confession: 'My Lord and My God!'",
        "change_type_pl": "Bezpośredni zwrot „mój Bóg” skierowany do Jezusa",
        "change_type_en": "Direct address 'my God' spoken to Jesus",
        "nwt_pl": "„Odpowiadając, Tomasz rzekł do niego: Mój Pan i mój Bóg!”",
        "nwt_en": "“In answer Thomas said to him: My Lord and my God!”",
        "orig_focus": "εἶπεν αὐτῷ· ὁ κύριός μου καὶ ὁ θεός μου",
        "analysis_pl": "Tekst grecki wyklucza traktowanie tych słów jako okrzyku zdziwienia rzuconego w powietrze: stoi tu dosłownie „rzekł Mu [eipen autō]: Ten Pan mój i ten Bóg mój” (oba tytuły z rodzajnikami określonymi!). Jezus nie koryguje Tomasza (w przeciwieństwie do aniołów w Ap 19:10; 22:9), lecz chwali jego wyznanie jako wzór wiary (w. 29), tworząc klamrę z J 1:1.",
        "analysis_en": "Greek 'eipen autō' ('said to Him') with definite articles ('the Lord of me and the God of me') rules out a careless exclamation. Unlike angels who refuse worship (Rev 19:10; 22:9), Jesus commends Thomas's confession as true faith (v. 29), forming a literary inclusio with John 1:1."
    },
    {
        "b": 53, "c": 3, "v": 16, "kind": "change", "group": "deity",
        "ref_pl": "1 Tymoteusza 3:16", "ref_en": "1 Timothy 3:16",
        "category_pl": "Rodziny rękopisów: ΘΣ (Bóg) vs. ΟΣ (Ten, który)", "category_en": "Manuscript Families: ΘΣ (God) vs. ΟΣ (He Who)",
        "change_type_pl": "Różnica między Textus Receptus a kodeksami aleksandryjskimi",
        "change_type_en": "Textus Receptus vs. Alexandrian manuscripts",
        "nwt_pl": "„Został ujawniony w ciele, uznany za prawego w duchu...”",
        "nwt_en": "“He was made manifest in flesh, was declared righteous in spirit...”",
        "orig_focus": "Θεὸς ἐφανερώθη ἐν σαρκί / Ὃς ἐφανερώθη ἐν σαρκί",
        "analysis_pl": "Wzorowy przykład uczciwej krytyki tekstu: większość późniejszych rękopisów bizantyjskich (oraz Textus Receptus, KJV, UBG) ma skrót nomina sacra ΘΣ („Bóg objawiony w ciele”), natomiast najstarsze zachowane kodeksy aleksandryjskie (Synajski, Aleksandryjski prv.) mają ΟΣ („Ten, który objawił się w ciele” — różnica jednej poziomej kreski w greckiej majuskule!). Współczesne przekłady (ESV, NIV, NASB, BT, a także NWT) idą tu za starszym odczytem ΟΣ.",
        "analysis_en": "A model lesson in honest textual criticism: the Byzantine majority and Textus Receptus (KJV, UBG) read the nomen sacrum ΘΣ ('God was manifest in the flesh'), whereas the oldest Alexandrian uncials read ΟΣ ('He who was manifested' — differing by a single horizontal stroke in Greek capitals). Modern scholarly versions (ESV, NIV, NASB) share this reading with NWT."
    },
    {
        "b": 65, "c": 1, "v": 8, "kind": "change", "group": "name",
        "ref_pl": "Objawienie 1:8 (↔ Ap 22:12–13)", "ref_en": "Revelation 1:8",
        "category_pl": "Alfa i Omega — wstawienie „Jehowa” w Ap 1:8", "category_en": "Alpha & Omega — Inserting 'Jehovah' in Rev 1:8",
        "change_type_pl": "Zamiana greckiego „Kyrios ho Theos” na „Jehowa Bóg”",
        "change_type_en": "Replacing Greek 'Kyrios ho Theos' with 'Jehovah God'",
        "nwt_pl": "„Ja jestem Alfa i Omega — mówi Jehowa Bóg — Ten, który jest i który był, i który przychodzi, Wszechmocny.”",
        "nwt_en": "“I am the Alpha and the Omega, says Jehovah God, the One who is and who was and who is coming, the Almighty.”",
        "orig_focus": "Ἐγώ εἰμι τὸ Ἄλφα καὶ τὸ Ὦ, λέγει κύριος ὁ θεός",
        "analysis_pl": "Wszystkie rękopisy greckie mają tu „Kyrios ho Theos” („Pan Bóg”). NWT wstawia „Jehowa”, aby oddzielić mówiącego w Ap 1:8 od Chrystusa — jednak na końcu tej samej księgi (Ap 22:12–13, 16) dokładnie ten sam tytuł „Alfa i Omega, Pierwszy i Ostatni, Początek i Koniec” wypowiada sam przychodzący Jezus!",
        "analysis_en": "Every Greek manuscript reads 'Kyrios ho Theos' ('the Lord God'). NWT inserts 'Jehovah' to separate the speaker of Rev 1:8 from Christ — yet at the book's close (Rev 22:12–13, 16), the coming Jesus Himself declares: 'I am the Alpha and the Omega, the First and the Last, the Beginning and the End!'"
    },
]

# ---------------------------------------------------------------------------------------
# FAIRNESS LAYER: classify each case honestly.
#   distinctive = rendering essentially unique to NWT among major translations
#   debated     = genuine scholarly debate; NWT reading shared by some respected translations
#   agrees      = NWT agrees with the original wording (used to show internal biblical links)
# ---------------------------------------------------------------------------------------
FAIRNESS = {
    "John 1:1": ("distinctive",
        "Rzadkie: Moffatt i Goodspeed piszą „Słowo było boskie”; „a god” poza NWT występuje głównie w małych przekładach (np. Emphatic Diaglott). Główny nurt (KJV, NASB, ESV, NIV, UBG, BT): „Bogiem”.",
        "Rare: Moffatt and Goodspeed render 'the Word was divine'; 'a god' appears mainly in minor versions (e.g., Emphatic Diaglott). Mainstream (KJV, NASB, ESV, NIV): 'God'.", None, None),
    "Colossians 1:16": ("distinctive",
        "Żaden z głównych przekładów nie dodaje słowa „inne”.", "No major translation adds 'other'.", None, None),
    "John 8:58": ("debated",
        "Moffatt i Goodspeed: „istniałem, zanim Abraham się narodził”. Większość przekładów: „Ja jestem”.",
        "Moffatt and Goodspeed: 'I existed before Abraham was born'. Most translations: 'I am'.", None, None),
    "Zechariah 12:10": ("debated",
        "To samo odczytanie mają RSV („na tego, którego przebili”), NRSV i NABRE — opierając się na kilku rękopisach hebrajskich i na cytacie w J 19:37. Tekst masorecki (WLC) ma jednak „na Mnie”.",
        "RSV, NRSV and NABRE share this reading ('the one whom they pierced'), following some Hebrew manuscripts and the quotation in John 19:37. The Masoretic text (WLC) reads 'on Me'.",
        "Tekst masorecki (WLC) ma „elaj” (אֵלַי) — „na Mnie”, w ustach JHWH; NT (J 19:37, Ap 1:7) odnosi werset do przebitego Jezusa. Odczytanie „na tego” nie jest jednak wymysłem NWT: mają je też RSV, NRSV i NABRE, korzystając z kilku rękopisów hebrajskich i z cytatu w J 19:37. Różnica realnie osłabia utożsamienie przebitego z JHWH, ale to spór tekstologiczny, a nie fałszerstwo.",
        "The Masoretic text (WLC) reads 'elay' (אֵלַי) — 'on Me', spoken by YHWH; the NT (John 19:37, Rev 1:7) applies it to the pierced Jesus. But 'the one whom' is not an NWT invention: RSV, NRSV and NABRE adopt it too, following some Hebrew manuscripts and John 19:37. The difference does weaken the identification with YHWH, but it is a text-critical debate, not a forgery."),
    "Hebrews 1:6": ("distinctive",
        "Główny nurt: „niech Mu oddają pokłon/cześć”. Szczególne jest tu to, że NWT zmieniło własne wcześniejsze brzmienie.",
        "Mainstream: 'worship him'. What is notable is that NWT changed its own earlier wording.", None, None),
    "Titus 2:13": ("debated",
        "KJV i ASV też dopuszczają odczyt jako dwie osoby („the great God and our Saviour”). NIV, ESV, NASB, BT: jedna osoba. Reguła Sharpa jest mocnym, ale dyskutowanym argumentem.",
        "KJV and ASV are also ambiguous ('the great God and our Saviour'). NIV, ESV, NASB: one person. Sharp's rule is a strong but debated argument.", None, None),
    "Hebrews 1:8": ("debated",
        "„Bóg jest twoim tronem” podaje też Moffatt oraz przypis RSV jako możliwą alternatywę. Większość: „Twój tron, o Boże”.",
        "Moffatt and the RSV margin also offer 'God is your throne'. Most: 'Your throne, O God'.", None, None),
    "John 1:18": ("debated",
        "Odczyt „jednorodzony Bóg” (z najstarszych rękopisów) mają też NASB i ESV, ale wielką literą. Różnica w NWT dotyczy głównie zapisu małą literą.",
        "NASB and ESV also follow 'only begotten God' (oldest MSS) but capitalize it. NWT's difference is mainly the lowercase.", None, None),
    "Romans 9:5": ("debated",
        "Taką samą interpunkcję (osobna doksologia) mają RSV, NEB, Goodspeed i Moffatt. Rękopisy nie miały interpunkcji — to klasyczny spór egzegetyczny.",
        "RSV, NEB, Goodspeed and Moffatt punctuate the same way (separate doxology). Manuscripts had no punctuation — a classic exegetical debate.", None, None),
    "Acts 20:28": ("debated",
        "NRSV ma w tekście głównym dokładnie „krwią własnego Syna”. Gramatycznie „tou idiou” może znaczyć „swojego Własnego (Jedynego)”.",
        "NRSV's main text reads exactly 'the blood of his own Son'. Grammatically 'tou idiou' can mean 'of His Own (one)'.",
        "Grecki tekst: „dia tou haimatos tou idiou” — „przez krew własną” albo „przez krew Swojego Własnego”. Słowa „Syn” (huios) nie ma w tekście, ale NRSV, podobnie jak NWT, dopowiada je w tekście głównym, a wielu badaczy (np. B. Metzger) uznaje takie rozumienie za gramatycznie możliwe. To spór interpretacyjny, nie fałszerstwo specyficzne dla NWT.",
        "Greek: 'dia tou haimatos tou idiou' — 'through His own blood' or 'through the blood of His Own'. 'Son' (huios) is absent, but NRSV, like NWT, supplies it in the main text, and scholars such as B. Metzger regard that reading as grammatically possible. An interpretive debate, not an NWT-specific forgery."),
    "Romans 10:13": ("distinctive",
        "Wśród głównych przekładów tylko NWT wstawia imię Boże w NT (237×). Inne: „Pan” (Kyrios).",
        "Among major translations only NWT inserts the divine name in the NT (237×). Others: 'Lord' (Kyrios).",
        "Wszystkie zachowane greckie rękopisy tego fragmentu mają „Kyriou” (Pana), nie tetragram. Kontekst Rz 10:9–13 wskazuje, że tym „Panem” jest Jezus (Paweł odnosi do Niego proroctwo Joela 3:5 o JHWH). NWT wstawia „Jehowa” 237 razy w NT bez poparcia w greckich rękopisach NT — choć warto wiedzieć, że Paweł cytuje tu ST, gdzie w hebrajskim faktycznie stoi JHWH.",
        "All surviving Greek manuscripts of this passage read 'Kyriou' (Lord), never the Tetragrammaton. Romans 10:9–13 identifies that 'Lord' as Jesus (Paul applies Joel 2:32 about YHWH to Him). NWT inserts 'Jehovah' 237 times in the NT without Greek NT manuscript support — though Paul is quoting an OT text where the Hebrew does read YHWH."),
    "Genesis 1:2": ("debated",
        "Sformułowanie „czynna siła” jest unikalne dla NWT, ale bezosobowe ujęcie mają też NRSV i NJPS („wiatr od Boga”). Większość: „Duch Boży”.",
        "The phrase 'active force' is unique to NWT, but NRSV and NJPS also render it impersonally ('a wind from God'). Most: 'Spirit of God'.", None, None),
    "Luke 23:43": ("debated",
        "Taką interpunkcję stosują nieliczne przekłady (Rotherham, Lamsa). Rękopisy nie miały interpunkcji; większość przekładów: „dziś będziesz ze mną”.",
        "A few translations punctuate this way (Rotherham, Lamsa). Manuscripts had no punctuation; most translations: 'today you will be with me'.", None, None),
    "Matthew 25:46": ("distinctive",
        "„Wieczne odcięcie” występuje tylko w NWT. Uzasadnienie NWT: „kolasis” w klasycznej grece znaczyło pierwotnie „przycinanie” roślin.",
        "'Everlasting cutting-off' is unique to NWT. NWT's rationale: 'kolasis' in classical Greek originally meant pruning.", None, None),
    "Philippians 2:6": ("debated",
        "Słowo „harpagmos” leksykalnie może znaczyć „coś do zagarnięcia”; RSV: „nie uważał równości z Bogiem za coś, czego należy się kurczowo trzymać”. Różnica polega na tym, czy równość była już posiadana.",
        "'Harpagmos' can lexically mean 'something to be seized'; RSV: 'did not count equality with God a thing to be grasped'. The debate is whether equality was already possessed.", None, None),
    "2 Peter 1:1": ("debated",
        "Uwaga: KJV również rozdziela tu dwie osoby („of God and our Saviour Jesus Christ”) — widać to w kolumnie KJV obok! Większość nowych przekładów (NIV, ESV, NASB): jedna osoba.",
        "Note: KJV also separates two persons here ('of God and our Saviour Jesus Christ') — visible in the KJV column! Most modern translations (NIV, ESV, NASB): one person.",
        "Konstrukcja grecka jest taka sama jak w Tt 2:13 (reguła Sharpa): jeden rodzajnik „tou” łączy „Boga naszego i Zbawiciela Jezusa Chrystusa”, co sugeruje jedną osobę. W 2 P 1:11 tę samą składnię („tou kyriou hēmōn kai sōtēros”) NWT oddaje już jako jedną osobę — to realna niekonsekwencja. Uczciwie trzeba jednak dodać, że KJV także rozdziela tu dwie osoby.",
        "Same Greek construction as Titus 2:13 (Sharp's rule): one article 'tou' joins 'our God and Savior Jesus Christ', suggesting one person. In 2 Pet 1:11 NWT renders the identical syntax ('tou kyriou hēmōn kai sōtēros') as one person — a real inconsistency. To be fair, the KJV also separates two persons here."),
    "Matthew 27:32": ("distinctive",
        "„Pal męki” jest unikalny dla NWT. Wszystkie główne przekłady: „krzyż”.",
        "'Torture stake' is unique to NWT. All major translations: 'cross'.",
        "W klasycznej grece „stauros” oznaczał pal, ale w rzymskiej praktyce I wieku egzekucje odbywały się zwykle na belce poprzecznej (patibulum). Najmocniejszy dowód pochodzi z najwcześniejszej literatury chrześcijańskiej: List Barnaby 9:7 (~70–130 n.e., jest w naszym korpusie!) mówi, że krzyż ma kształt litery „T”. Podobnie pisze Justyn Męczennik (Dialog 91). Liczba mnoga „gwoździ” w J 20:25 to argument pomocniczy, nie rozstrzygający.",
        "Classical Greek 'stauros' meant a stake, but 1st-century Roman executions typically used a crossbeam (patibulum). The strongest evidence comes from the earliest Christian literature: Epistle of Barnabas 9:7 (~70–130 AD, included in our corpus!) says the cross has the shape of the letter 'T'. Justin Martyr says the same (Dialogue 91). Plural 'nails' in John 20:25 is supportive, not conclusive."),
    "Revelation 1:17–18": ("agrees",
        "NWT zachowuje tu oryginalne brzmienie.", "NWT preserves the original wording here.", None, None),
    "Isaiah 9:6": ("agrees",
        "NWT zachowuje frazę „Potężny Bóg” (El Gibbor) zgodną z oryginałem hebrajskim.", "NWT preserves 'Mighty God' (El Gibbor) matching the Hebrew.", None, None),
    "Micah 5:2": ("agrees",
        "NWT oddaje hebrajskie „mimej olam” jako „dni odwiecznych”, podobnie jak inne przekłady.", "NWT renders Hebrew 'mimey olam' similarly to classic versions.", None, None),
    "Psalm 102:25–27 (↔ Heb 1:10–12)": ("agrees",
        "NWT zachowuje treść Ps 102:25–27 i cytat w Hbr 1:10–12 — ważny most ST ↔ NT.", "NWT preserves both Ps 102:25–27 and Heb 1:10–12 — a striking OT ↔ NT bridge.", None, None),
    "Genesis 1:26": ("agrees",
        "NWT zachowuje liczbę mnogą „Uczyńmy”, zgodną z tekstem masoreckim.", "NWT preserves the plural 'Let us make', matching the Masoretic text.", None, None),
    "Isaiah 7:14": ("debated",
        "„Młoda kobieta” dla hebr. „almah” mają też NRSV, RSV i NJPS; „dziewica” (za LXX i Mt 1:23) mają KJV, ESV, NIV, NASB, UBG i BT.",
        "NRSV, RSV, and NJPS also render Hebrew 'almah' as 'young woman', while KJV, ESV, NIV, NASB follow LXX/Matt 1:23 with 'virgin'.", None, None),
    "Isaiah 44:6": ("agrees",
        "NWT zachowuje brzmienie „pierwszy i ostatni” — kluczowy punkt odniesienia dla słów Jezusa w Ap 1:17 i 22:13.",
        "NWT preserves 'the first and the last' — the crucial OT baseline for Jesus' words in Rev 1:17 and 22:13.", None, None),
    "Psalm 110:1": ("agrees",
        "NWT oddaje hebr. JHWH i Adoni podobnie jak przekłady wyróżniające PAN i Pan.",
        "NWT distinguishes YHWH and Adoni similarly to versions printing LORD and Lord.", None, None),
    "John 20:28": ("agrees",
        "NWT zachowuje dosłowne wyznanie Tomasza skierowane do Jezusa: „Mój Pan i mój Bóg!”.",
        "NWT preserves Thomas's direct confession spoken to Jesus: 'My Lord and my God!'.", None, None),
    "1 Timothy 3:16": ("debated",
        "Odczyt „Ten, który” (z kodeksów aleksandryjskich) stosują też ESV, NIV, NASB, NRSV i Biblia Tysiąclecia — to różnica rodzin rękopisów, nie ingerencja NWT.",
        "ESV, NIV, NASB, and NRSV also translate 'He who' following older Alexandrian manuscripts — a genuine manuscript-family difference, not an NWT alteration.", None, None),
    "Revelation 1:8": ("distinctive",
        "Wstawienie „Jehowa” zamiast greckiego „Kyrios” w Ap 1:8 jest specyficzne dla NWT wśród głównych przekładów.",
        "Inserting 'Jehovah' for Greek 'Kyrios' in Rev 1:8 is distinctive to NWT among major translations.", None, None),
}

missing = [c["ref_en"] for c in CASES if c["ref_en"] not in FAIRNESS]
assert not missing, f"Missing fairness verdicts: {missing}"
for c in CASES:
    verdict, sh_pl, sh_en, an_pl, an_en = FAIRNESS[c["ref_en"]]
    c["verdict"] = verdict
    c["shared_pl"] = sh_pl
    c["shared_en"] = sh_en
    if an_pl:
        c["analysis_pl"] = an_pl
        c["analysis_en"] = an_en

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
atomic_write_json(out_path, {"cases": out_cases})
print(f"Updated editions.json ({len(EDITIONS)} editions) & exported translation_compare.json ({len(out_cases)} cases)")
