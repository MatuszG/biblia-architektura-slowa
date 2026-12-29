"""
Builds deterministic, data-backed bilingual Book Passports for all 66 Bible books
(web/data/book_guides.json) and a 48-term Hebrew & Greek Theological Lexicon with
Strong's numbers and real occurrence counts from orig_he_grc.json (web/data/orig_lexicon.json).
"""
import os
import re
import unicodedata

from io_utils import read_json, atomic_write_json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB_DATA = os.path.join(ROOT, "web", "data")
WEB_BIBLES = os.path.join(WEB_DATA, "bibles")
XREF_DIR = os.path.join(WEB_DATA, "xrefs")

GRAPH = read_json(os.path.join(WEB_DATA, "bible_graph.json"))
BOOKS = GRAPH["books"]
ORIG = read_json(os.path.join(WEB_BIBLES, "orig_he_grc.json"))
KJV = read_json(os.path.join(WEB_BIBLES, "en_kjv.json"))


def fold_orig(s: str) -> str:
    """Strip Hebrew niqqud/cantillation and Greek diacritics/accents, lowercase, normalize final forms."""
    decomposed = unicodedata.normalize("NFD", s)
    stripped = re.sub(r"[\u0300-\u036f\u0591-\u05C7]", "", decomposed).lower()
    # Normalize Hebrew final letters (ך ם ן ף ץ -> כ מ נ פ צ) and Greek final sigma (ς -> σ)
    trans = str.maketrans({"ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ", "ς": "σ"})
    return stripped.translate(trans)


# 66 Curated Bilingual Book Passports:
# (theme_pl, theme_en, summary_pl, summary_en, christ_pl, christ_en, outline: [(c_start, c_end, pl, en), ...])
GUIDES_RAW = [
    # 0 Genesis
    ("Początek stworzenia, upadku i przymierza", "Origins of Creation, Fall & Covenant",
     "Opisuje stworzenie świata, upadek człowieka oraz powołanie patriarchów (Abrahama, Izaaka, Jakuba i Józefa), z których wyrośnie naród przymierza.",
     "Narrates creation, humanity's fall, and the calling of Abraham, Isaac, Jacob, and Joseph as the foundation of God's covenant people.",
     "Zapowiada Potomka niewiasty (3:15), Baranka zastępczego na górze Moria (22:8) i Króla z pokolenia Judy (49:10).",
     "Foretells the Woman's Seed (3:15), the substitute Ram on Moriah (22:8), and the royal Scepter from Judah (49:10).",
     [(1, 11, "Pradzieje świata", "Primeval History"), (12, 25, "Abraham", "Abraham"), (26, 36, "Izaak i Jakub", "Isaac & Jacob"), (37, 50, "Józef w Egipcie", "Joseph in Egypt")]),
    # 1 Exodus
    ("Odkupienie krwią Baranka i Przymierze", "Redemption by the Lamb & Sinai Covenant",
     "Ukazuje wyzwolenie Izraela z niewoli egipskiej, objawienie imienia JHWH, zawarcie przymierza na Synaju i budowę Przybytku obecności Bożej.",
     "Recounts Israel's deliverance from Egypt, the revelation of YHWH's Name, the Sinai covenant, and the Tabernacle of God's presence.",
     "Baranek paschalny (12), manna z nieba (16), skała na pustyni (17:6) i Przybytek wskazują bezpośrednio na Chrystusa (1 Kor 5:7; J 6).",
     "The Passover Lamb (12), bread from heaven (16), struck rock (17:6), and Tabernacle all prefigure Christ (1 Cor 5:7; John 6).",
     [(1, 18, "Wyjście z Egiptu", "Deliverance from Egypt"), (19, 24, "Prawo i Przymierze", "Law & Covenant"), (25, 40, "Przybytek i chwała Pana", "Tabernacle & Glory")]),
    # 2 Leviticus
    ("Świętość Boga i przebłaganie przez ofiarę", "God's Holiness & Atonement by Blood",
     "Przedstawia system ofiar, kapłaństwo, Dzień Pojednania (Jom Kippur) oraz wezwanie do świętego życia w obecności świętego Boga.",
     "Sets forth sacrifices, priesthood, the Day of Atonement (Yom Kippur), and the call to holiness before a holy God.",
     "Dzień Pojednania (16) i krew przebłagania znajdują ostateczne, jednorazowe wypełnienie w ofierze Chrystusa (Hbr 9–10).",
     "The Day of Atonement (16) and atoning blood find their once-for-all fulfillment in Christ's sacrifice (Heb 9–10).",
     [(1, 7, "Pięć głównych ofiar", "Five Offerings"), (8, 10, "Kapłaństwo Aarona", "Priesthood"), (11, 16, "Czystość i Dzień Pojednania", "Purity & Atonement"), (17, 27, "Kodeks świętości i święta", "Holiness & Feasts")]),
    # 3 Numbers
    ("Wierność Boga podczas wędrówki przez pustynię", "God's Faithfulness Through the Wilderness",
     "Kronika 40-letniej drogi od Synaju do granic Kanaanu: spisy ludu, bunty pokolenia niewiary oraz niezłomne prowadzenie Boga.",
     "Chronicles 40 years from Sinai to Moab: censuses, wilderness rebellions, and God's patient guidance of a new generation.",
     "Miedziany wąż wywyższony na pustyni zapowiada krzyż (21:9 ↔ J 3:14), a gwiazda z Jakuba — Mesjasza-Króla (24:17).",
     "The bronze serpent lifted up points directly to the Cross (21:9 ↔ John 3:14), and the Star out of Jacob to Messiah (24:17).",
     [(1, 10, "Obóz pod Synajem", "At Sinai"), (11, 21, "40 lat na pustyni", "Wilderness Years"), (22, 36, "Równiny Moabu", "Plains of Moab")]),
    # 4 Deuteronomy
    ("Odnowienie przymierza i miłość do Boga całym sercem", "Covenant Renewal & Wholehearted Love",
     "Trzy pożegnalne mowy Mojżesza nad Jordanem przypominające historię łaski Bożej, Szema (6:4–5) oraz błogosławieństwa posłuszeństwa.",
     "Moses' farewell addresses east of the Jordan recalling God's grace, the Shema (6:4–5), and covenant blessings.",
     "Zapowiada Proroka podobnego do Mojżesza (18:15 ↔ Dz 3:22); Jezus cytuje tę księgę trzykrotnie podczas kuszenia na pustyni.",
     "Promises a Prophet like Moses (18:15 ↔ Acts 3:22); Jesus quotes Deuteronomy three times to defeat temptation.",
     [(1, 11, "Pamięć i Szema", "Historical Prologue & Shema"), (12, 26, "Prawa przymierza", "Covenant Laws"), (27, 34, "Przymierze i śmierć Mojżesza", "Blessings & Moses' Death")]),
    # 5 Joshua
    ("Wypełnienie obietnic i wejście do Ziemi Obiecanej", "Promise Fulfilled in the Promised Land",
     "Opisuje przejście przez Jordan, zdobycie i podział Kanaanu oraz potwierdzenie, że nie zawiodło ani jedno dobre słowo Pana (21:45).",
     "Details crossing the Jordan, entering and dividing Canaan, proving not one good promise of the LORD failed (21:45).",
     "Imię Jozue (Jehoszua) to hebrajski odpowiednik imienia Jezus — Wodza prowadzącego lud Boży do prawdziwego odpocznienia (Hbr 4:8).",
     "Joshua (Yehoshua) shares the exact Hebrew name of Jesus, the Captain leading God's people into true rest (Heb 4:8).",
     [(1, 12, "Wejście i zdobycie ziemi", "Crossing & Conquest"), (13, 21, "Podział dziedzictwa", "Allotment of Land"), (22, 24, "Odnowienie przymierza w Sychem", "Covenant at Shechem")]),
    # 6 Judges
    ("Spirala odstępstwa i ratunek z łaski Bożej", "Cycles of Apostasy & Gracious Deliverance",
     "Pokazuje tragiczny cykl grzechu, ucisku, wołania o pomoc i wybawienia przez sędziów w epoce, gdy „każdy czynił to, co słuszne w jego oczach”.",
     "Reveals repeated cycles of sin, oppression, cry, and deliverance when 'everyone did what was right in his own eyes'.",
     "Niedoskonali wybawcy (Gedeon, Samson) budzą tęsknotę za doskonałym, wiecznym Królem i Zbawicielem.",
     "Flawed human deliverers awaken longing for a righteous, eternal King and Savior.",
     [(1, 3, "Niedokończone zdobycie", "Incomplete Conquest"), (4, 16, "Cykle dwunastu sędziów", "Cycles of Judges"), (17, 21, "Upadek moralny bez króla", "Moral Collapse")]),
    # 7 Ruth
    ("Wierna miłość (chesed) i Wykupiciel w rodowodzie Mesjasza", "Loyal Love & the Kinsman-Redeemer",
     "Poruszająca historia Moabitki Rut i Boaza w Betlejem — promień wierności i łaski pośród mrocznych czasów sędziów.",
     "The tender story of Ruth the Moabitess and Boaz in Bethlehem — a beam of covenant loyalty amid the dark era of Judges.",
     "Boaz jako krewny-wykupiciel (*goel*) zapowiada Chrystusa, a Rut wchodzi do królewskiego rodowodu Dawida i Jezusa (Mt 1:5).",
     "Boaz the kinsman-redeemer (*goel*) pictures Christ, bringing Gentile Ruth into the royal lineage of David and Jesus (Matt 1:5).",
     [(1, 1, "Powrót do Betlejem", "Return to Bethlehem"), (2, 2, "Na polu Boaza", "Boaz's Field"), (3, 4, "Wykupienie i rodowód Dawida", "Redemption & Lineage")]),
    # 8 1 Samuel
    ("Od ostatniego sędziego do namaszczenia Dawida", "From the Last Judge to David's Anointing",
     "Przejście Izraela od epoki sędziów do monarchii: modlitwa Anny, posługa Samuela, upadek nieposłusznego Saula i powołanie Dawida.",
     "Israel's transition to monarchy through Hannah's prayer, Samuel's ministry, Saul's tragic failure, and young David's anointing.",
     "Pieśń Anny po raz pierwszy ogłasza triumf Bożego „Pomazańca” — Mesjasza (2:10), zapowiedzianego w osobie pasterza z Betlejem.",
     "Hannah's prayer first proclaims the horn of God's 'Anointed' — Messiah (2:10), foreshadowed in the shepherd from Bethlehem.",
     [(1, 7, "Samuel", "Samuel"), (8, 15, "Król Saul", "King Saul"), (16, 31, "Dawid prześladowany przez Saula", "Rise of David")]),
    # 9 2 Samuel
    ("Królestwo Dawida i obietnica wiecznego tronu", "David's Reign & the Everlasting Throne",
     "Ukazuje zjednoczenie królestwa pod wodzą Dawida, przymierze dawidowe (rozdz. 7), ale też ciężki grzech króla i jego bolesne skutki.",
     "Portrays David uniting the kingdom, receiving the Davidic Covenant (ch. 7), and facing the bitter consequences of his sin.",
     "Obietnica z 2 Sm 7:12–16 o Potomku Dawida, którego tron utwierdzi Bóg na wieki, staje się fundamentem nadziei mesjańskiej NT (Łk 1:32).",
     "God's promise in 2 Sam 7:12–16 of an eternal throne for David's Son anchors New Testament Messianic proclamation (Luke 1:32).",
     [(1, 10, "Triumfy i przymierze (rozdz. 7)", "Triumphs & Covenant"), (11, 20, "Grzech i cierpienie w domu", "Sin & Turmoil"), (21, 24, "Ostatnie słowa i ołtarz", "Final Words & Altar")]),
    # 10 1 Kings
    ("Chwała świątyni Salomona i podział królestwa", "Solomon's Temple & the Divided Kingdom",
     "Od mądrości Salomona i poświęcenia Świątyni w Jerozolimie, przez bałwochwalstwo i rozpad państwa, aż po ognistą służbę Eliasza.",
     "Spans Solomon's wisdom and Temple dedication, the tragic division into Israel and Judah, and Elijah's prophetic stand on Carmel.",
     "Świątynia oraz mądrość Salomona wskazują na Tego, w którym mieszka pełnia Bóstwa i który mówi: „Tu jest ktoś większy niż Salomon” (Mt 12:42).",
     "Solomon's Temple and wisdom point beyond themselves to Christ: 'Something greater than Solomon is here' (Matt 12:42).",
     [(1, 11, "Królestwo i Świątynia Salomona", "Solomon & the Temple"), (12, 16, "Podział na Izrael i Judę", "Kingdom Divided"), (17, 22, "Prorok Eliasz", "Elijah's Ministry")]),
    # 11 2 Kings
    ("Cierpliwość proroków i sąd wygnania", "Prophetic Warnings & the Exile",
     "Dzieje obu królestw od cudów Elizeusza aż po upadek Samarii (722 p.n.e.) i Jerozolimy (586 p.n.e.) wskutek uporczywego odrzucania Słowa Bożego.",
     "Traces both kingdoms from Elisha's miracles to the fall of Samaria (722 BC) and Jerusalem (586 BC) after spurning God's prophets.",
     "Nawet w niewoli babilońskiej linia Dawida zostaje zachowana przy życiu (25:27–30), chroniąc obietnicę przyjścia Mesjasza.",
     "Even in Babylonian exile, Jechoniah's survival (25:27–30) preserves the royal lamp of David for Messiah's coming.",
     [(1, 8, "Posługa Elizeusza", "Elisha"), (9, 17, "Upadek królestwa północnego", "Fall of Israel"), (18, 25, "Ezechiasz, Jozjasz i wygnanie Judy", "Judah & Exile")]),
    # 12 1 Chronicles
    ("Rodowód obietnicy od Adama do Dawida", "Genealogy of Promise & Temple Preparation",
     "Pisana po niewoli historia przypominająca wygnańcom ich tożsamość: od Adama przez plemiona Izraela do przygotowań Dawida pod budowę Świątyni.",
     "Written post-exile to remind God's people of their roots: genealogies from Adam to David and preparations for Temple worship.",
     "Królewska linia Judy i Dawida prowadzi nieprzerwanie od stworzenia człowieka aż do narodzin Jezusa Chrystusa (Mt 1:1).",
     "Traces the unbroken royal thread from Adam through Judah and David directly toward Jesus the Messiah (Matt 1:1).",
     [(1, 9, "Rodowody od Adama", "Genealogies"), (10, 21, "Panowanie Dawida", "David's Reign"), (22, 29, "Przygotowanie Świątyni", "Temple Preparations")]),
    # 13 2 Chronicles
    ("Świątynia, przebudzenia duchowe i nadzieja powrotu", "The Temple, Revivals & Hope Beyond Exile",
     "Koncentruje się na królach Judy z linii Dawida, ukazując wielkie odnowy wiary (Asa, Jehoszafat, Ezechiasz, Jozjasz) i kończąc dekretem Cyrusa o powrocie.",
     "Focuses on Judah's Davidic kings, highlighting spiritual revivals and closing with Cyrus's decree to rebuild the Temple.",
     "Ostatnia księga Biblii hebrajskiej kończy się otwartym wezwaniem: „Niech idzie w górę!” (36:23), czekającym na prawdziwą Świątynię — Chrystusa.",
     "Closes the Hebrew canon looking forward to restoration (36:23), fulfilled in Christ, the living Temple (John 2:19–21).",
     [(1, 9, "Salomon i poświęcenie Świątyni", "Solomon's Temple"), (10, 28, "Królowie i reformy w Judzie", "Kings of Judah"), (29, 36, "Ezechiasz, Jozjasz i dekret Cyrusa", "Revivals & Return")]),
    # 14 Ezra
    ("Odbudowa ołtarza, Świątyni i posłuszeństwa Słowu", "Rebuilding the Temple & Restoring the Word",
     "Opisuje powrót resztki z Babilonu, odbudowę drugiej Świątyni pod wodzą Zorobabela oraz duchową odnowę ludu prowadzoną przez kapłana Ezdrasza.",
     "Records the remnant's return from Babylon, rebuilding the Second Temple under Zerubbabel, and Ezra's reformation around Scripture.",
     "Zachowuje naród i Jerozolimę, w której zgodnie z proroctwami narodzi się i będzie nauczał wcielony Syn Boży.",
     "Re-establishes the covenant community in Jerusalem where the promised Messiah would appear.",
     [(1, 6, "Powrót i odbudowa Świątyni", "Second Temple Built"), (7, 10, "Powrót i reforma Ezdrasza", "Ezra's Reform")]),
    # 15 Nehemiah
    ("Odbudowa murów Jerozolimy i wspólnoty przymierza", "Rebuilding Jerusalem's Walls & Covenant Life",
     "Relacja świeckiego przywódcy Nehemiasza, który wśród modlitwy i sprzeciwu w 52 dni odbudowuje mury Jerozolimy i prowadzi lud do czytania Prawa.",
     "Nehemiah's memoir of prayerful leadership, rebuilding Jerusalem's walls in 52 days, and public renewal around God's Word.",
     "Dekret o odbudowie Jerozolimy otwiera proroczy zegar 70 tygodni Daniela prowadzący wprost do przyjścia Mesjasza (Dn 9:25).",
     "The restoration of Jerusalem sets the historical marker for Daniel's 70-weeks prophecy pointing to Messiah (Dan 9:25).",
     [(1, 7, "Odbudowa murów miasta", "Rebuilding the Walls"), (8, 10, "Czytanie Prawa i pokuta", "Reading the Law"), (11, 13, "Poświęcenie i porządek", "Dedication & Reforms")]),
    # 16 Esther
    ("Ukryta opatrzność Boga ratująca swój lud", "God's Hidden Providence Preserving His People",
     "Choć imię Boga nie pada w tekście ani razu, Jego ręka widoczna jest w każdym zbiegu okoliczności ratującym Żydów przed zagładą w Persji.",
     "Though God's name never appears explicitly, His sovereign providence turns every reversal in Persia to rescue the Jewish people.",
     "Ocalenie narodu żydowskiego przed dekretem Hamana chroni linię mesjańską, a wstawiennictwo Estery z narażeniem życia ukazuje odwagę miłości.",
     "Preserves the Messianic nation from annihilation, while Esther's costly intercession before the king echoes redemptive mediation.",
     [(1, 3, "Wywyższenie Estery i spisek Hamana", "Esther & Haman's Plot"), (4, 7, "Odważne wstawiennictwo i zwrot", "Intercession & Reversal"), (8, 10, "Ocalenie i święto Purim", "Deliverance & Purim")]),
    # 17 Job
    ("Niezawinione cierpienie i suwerenna mądrość Stwórcy", "Innocent Suffering & the Creator's Majesty",
     "Dramat poetycki badający tajemnicę cierpienia sprawiedliwego, obalający płytką teologię odpłaty i prowadzący do pokornego spotkania z żywym Bogiem.",
     "Poetic drama probing righteous suffering, dismantling simplistic retribution theology, and culminating in awe before the living Creator.",
     "W środku bólu Hiob woła o Pośrednika (9:33) i wyznaje niezłomną pewność: „Ja wiem, że mój Odkupiciel żyje!” (19:25).",
     "From the ashes Job longs for a Mediator (9:33) and proclaims: 'I know that my Redeemer lives!' (19:25).",
     [(1, 2, "Prolog w niebie i próba", "Prologue & Trial"), (3, 31, "Dialogi z przyjaciółmi", "Dialogues"), (32, 37, "Mowy Elihu", "Elihu"), (38, 42, "Głos Boga z wichru i odnowa", "God Speaks & Restoration")]),
    # 18 Psalms
    ("Modlitewnik i śpiewnik ludu Bożego", "Prayerbook & Hymnal of God's People",
     "150 natchnionych pieśni obejmujących pełną skalę ludzkiego serca: od lamentu i pokuty po uwielbienie, zaufanie i królewskie proroctwa.",
     "150 inspired poems spanning every human emotion — lament, repentance, trust, thanksgiving, and royal Messianic praise.",
     "Najczęściej cytowana księga ST w Nowym Testamencie: zapowiada zmartwychwstanie (Ps 16), krzyż (Ps 22), Dobrego Pasterza (Ps 23) i wiecznego Kapłana-Króla (Ps 110).",
     "Most-quoted OT book in the NT: foretelling the Cross (Ps 22), Resurrection (Ps 16), Good Shepherd (Ps 23), and Priest-King (Ps 110).",
     [(1, 41, "Księga I", "Book I"), (42, 72, "Księga II", "Book II"), (73, 89, "Księga III", "Book III"), (90, 106, "Księga IV", "Book IV"), (107, 150, "Księga V i Hallel", "Book V & Hallel")]),
    # 19 Proverbs
    ("Praktyczna mądrość zakorzeniona w bojaźni Pana", "Practical Wisdom Rooted in Fear of the LORD",
     "Zbiór zwięzłych sentencji uczących prawości w mowie, pracy, rodzinie i relacjach, oparty na prawdzie, że „bojaźń Pana jest początkiem poznania”.",
     "Treasury of maxims guiding speech, work, family, and character on the foundation that 'the fear of the LORD is the beginning of knowledge'.",
     "Uosobiona Mądrość Boża obecna przy stworzeniu świata (rozdz. 8) znajduje pełne objawienie w Chrystusie — „mądrości Bożej” (1 Kor 1:24, 30; Kol 2:3).",
     "Personified Wisdom at creation (ch. 8) finds its ultimate embodiment in Christ, 'the wisdom of God' (1 Cor 1:24, 30; Col 2:3).",
     [(1, 9, "Wezwanie Mądrości", "Call of Wisdom"), (10, 24, "Przysłowia Salomona i mędrców", "Proverbs of Solomon"), (25, 31, "Zbiór Ezechiasza, Agur i dzielna niewiasta", "Hezekiah's Collection & Noble Wife")]),
    # 20 Ecclesiastes
    ("Marność życia „pod słońcem” bez wiecznego Boga", "Vanity 'Under the Sun' Apart from God",
     "Uczciwe poszukiwanie sensu istnienia pokazujące, że bogactwo, rozkosz i sława same w sobie są jak pogoń za wiatrem bez Stwórcy.",
     "A candid philosophical search showing wealth, pleasure, and achievement remain fleeting vapor ('hevel') apart from the Creator.",
     "Ujawnia „wieczność włożoną w serce człowieka” (3:11) — głód sensu, który zaspokaja dopiero Ten, który zwyciężył śmierć (1 Kor 15:58).",
     "Exposes 'eternity set in the human heart' (3:11), a hunger satisfied only in the Risen Lord where labor is never in vain (1 Cor 15:58).",
     [(1, 6, "Poszukiwanie sensu pod słońcem", "Search Under the Sun"), (7, 12, "Mądrość wobec przemijania i konkluzja", "Wisdom & Final Conclusion")]),
    # 21 Song of Solomon
    ("Piękno i czystość wiernej miłości oblubieńczej", "Beauty & Fidelity of Covenant Love",
     "Poetycka pieśń sławiąca dar wzajemnej, wiernej miłości małżeńskiej, której płomień jest silniejszy niż śmierć i wielkie wody (8:6–7).",
     "Lyric poetry celebrating the gift of faithful marital love — a flame stronger than death that many waters cannot quench (8:6–7).",
     "W tradycji biblijnej obrazuje także głęboką, oblubieńczą miłość Chrystusa do Jego Kościoła (Ef 5:31–32; Ap 19:7).",
     "Echoes across Scripture's broader marriage metaphor pointing to Christ's devoted love for His bride, the Church (Eph 5:31–32).",
     [(1, 3, "Tęsknota i zaślubiny", "Courtship & Wedding"), (4, 8, "Dojrzała, niezwyciężona miłość", "Enduring Love")]),
    # 22 Isaiah
    ("Święty Bóg Izraela i Cierpiący Sługa-Odkupiciel", "The Holy One of Israel & Suffering Servant",
     "Monumentalna księga prorocka łącząca ostrzeżenia przed sądem (1–39) z księgą pocieszenia, odkupienia i nowego stworzenia (40–66).",
     "Towering prophetic masterpiece uniting judgment warnings (1–39) with breathtaking comfort, redemption, and new creation (40–66).",
     "Nazywana „piątą Ewangelią”: zapowiada narodziny z dziewicy (7:14), Boga Mocnego (9:6), przebitego za nas Sługę (53) i nowe niebo (65:17).",
     "Called the 'Fifth Gospel': foretelling virgin birth (7:14), Mighty God (9:6), the Servant pierced for our sins (53), and new creation (65:17).",
     [(1, 39, "Sąd, Emmanuel i historia Ezechiasza", "Judgment & Immanuel"), (40, 55, "Księga pocieszenia i Pieśni Sługi", "Comfort & Suffering Servant"), (56, 66, "Przyszła chwała i nowe stworzenie", "Future Glory & New Heavens")]),
    # 23 Jeremiah
    ("Płaczący prorok, sąd nad Judą i Nowe Przymierze", "The Weeping Prophet & the New Covenant",
     "40 lat wiernego głoszenia pokuty przed upadkiem Jerozolimy, połączone z obietnicą odnowy po 70 latach niewoli babilońskiej.",
     "Forty years of tearful warnings before Jerusalem's fall, paired with luminous promises of return after 70 years in Babylon.",
     "Zapowiada „Sprawiedliwą Latorośl” Dawida (23:5–6) oraz **Nowe Przymierze** wypisane w sercach (31:31–34 ↔ Łk 22:20; Hbr 8).",
     "Foretells the 'Righteous Branch' (23:5–6) and the **New Covenant** written on hearts (31:31–34 ↔ Luke 22:20; Heb 8).",
     [(1, 29, "Powołanie i ostrzeżenia dla Judy", "Call & Warnings"), (30, 33, "Księga pocieszenia i Nowe Przymierze", "Book of Consolation"), (34, 52, "Upadek Jerozolimy i wyroki nad narodami", "Fall of Jerusalem & Nations")]),
    # 24 Lamentations
    ("Łzy nad zburzoną Jerozolimą i nowe miłosierdzie co rano", "Tears Over Jerusalem & Mercies New Every Morning",
     "Pięć kunsztownych pieśni akrostychicznych opłakujących zniszczenie Świątyni i miasta w 586 p.n.e. jako sprawiedliwy sąd za grzech.",
     "Five acrostic funeral poems mourning Jerusalem's 586 BC destruction while confessing God's justice.",
     "W samym geometrycznym centrum księgi rozbłyska nadzieja: „Wielka jest Twoja wierność!” (3:22–23), spełniona w płaczu i krzyżu Jezusa nad Jerozolimą (Łk 19:41).",
     "At the exact center shines 'Great is Thy faithfulness!' (3:22–23), echoed when Jesus wept over Jerusalem and bore its judgment (Luke 19:41).",
     [(1, 2, "Opustoszały Syjon", "Desolation of Zion"), (3, 3, "Nadzieja w miłosierdziu Pana", "Hope at the Center"), (4, 5, "Modlitwa o odnowienie", "Prayer for Restoration")]),
    # 25 Ezekiel
    ("Chwała Pana, nowe serce i Świątynia życia", "The Glory of the LORD, New Heart & River of Life",
     "Wizje kapłana-proroka wśród wygnańców w Babilonie: odejście chwały Bożej ze sprofanowanej Świątyni, sąd nad narodami i obietnica wskrzeszenia.",
     "Visions given among Babylonian exiles: God's glory departing a defiled Temple, judgment on nations, and breathtaking spiritual resurrection.",
     "Bóg sam szuka swoich owiec jako Dobry Pasterz (34 ↔ J 10), daje nowe serce i Ducha (36:26–27) oraz rzekę wody życia (47 ↔ Ap 22:1).",
     "God Himself comes as the Good Shepherd (34 ↔ John 10), gives a new heart and Spirit (36:26–27), and opens the river of life (47 ↔ Rev 22:1).",
     [(1, 24, "Wizja rydwanu i sąd nad Jerozolimą", "Visions & Judgment"), (25, 32, "Wyroki nad narodami", "Oracles Against Nations"), (33, 39, "Dobry Pasterz i dolina suchych kości", "New Heart & Dry Bones"), (40, 48, "Nowa Świątynia: „Pan jest tam”", "Future Temple")]),
    # 26 Daniel
    ("Suwerenność Boga nad imperiami świata i Syn Człowieczy", "God's Sovereignty Over Empires & the Son of Man",
     "Wierność Daniela i jego przyjaciół na dworze Babilonu i Persji oraz prorocza panorama mocarstw świata ustępujących wiecznemu Królestwu Boga.",
     "Faithfulness in Babylon's court paired with sweeping apocalyptic visions showing earthly empires yielding to God's eternal Kingdom.",
     "Ukazuje „Syna Człowieczego przychodzącego na obłokach” (7:13–14 — ulubiony tytuł Jezusa!), proroctwo 70 tygodni o Mesjaszu (9:26) i zmartwychwstanie (12:2).",
     "Reveals the 'Son of Man coming with the clouds' (7:13–14 — Jesus' favorite self-title!), Messiah cut off for others (9:26), and resurrection (12:2).",
     [(1, 6, "Wierność w piecu ognistym i lwiej jamie", "Court Narratives"), (7, 12, "Wizje mocarstw, 70 tygodni i końca czasów", "Apocalyptic Visions")]),
    # 27 Hosea
    ("Zdradzona, lecz niegasnąca miłość Boga do swego ludu", "God's Relentless, Redeeming Covenant Love",
     "Prorok poprzez własne bolesne małżeństwo z niewierną Gomer ukazuje dramat duchowej zdrady Izraela i zdumiewającą, wykupującą miłość Boga.",
     "Through Hosea's costly marriage to unfaithful Gomer, God reveals Israel's spiritual adultery and His own tender, redeeming love.",
     "„Z Egiptu wezwałem mojego Syna” (11:1 ↔ Mt 2:15) oraz zwycięstwo nad śmiercią: „Gdzież jest, o śmierci, twoje żądło?” (13:14 ↔ 1 Kor 15:55).",
     "Echoes in 'Out of Egypt I called My Son' (11:1 ↔ Matt 2:15) and victory over the grave (13:14 ↔ 1 Cor 15:55).",
     [(1, 3, "Małżeństwo Ozeasza jako znak", "Hosea & Gomer"), (4, 14, "Skarga przymierza i obietnica uzdrowienia", "Indictment & Healing Love")]),
    # 28 Joel
    ("Dzień Pana i wylanie Ducha Świętego na wszelkie ciało", "The Day of the LORD & Outpouring of the Spirit",
     "Plaga szarańczy staje się wezwaniem do szczerej pokuty serca („rozdzierajcie serca, a nie szaty”) i zapowiedzią wielkiego Dnia Pana.",
     "A devastating locust plague becomes a call to heartfelt repentance and a window onto the cosmic Day of the LORD.",
     "Obietnica wylania Ducha Bożego i zbawienia każdego, kto wezwie imienia Pana (2:28–32), wypełnia się w dniu Pięćdziesiątnicy (Dz 2:16–21; Rz 10:13).",
     "The promised outpouring of the Spirit and salvation for all calling on the LORD's name (2:28–32) explodes into fulfillment at Pentecost (Acts 2:16–21).",
     [(1, 2, "Plaga, pokuta i obietnica Ducha", "Repentance & Spirit Outpoured"), (3, 3, "Sąd nad narodami i odnowa Syjonu", "Day of the LORD")]),
    # 29 Amos
    ("Sprawiedliwość społeczna i odbudowa upadłego namiotu Dawida", "Righteousness Like a Mighty Stream",
     "Pasterz z Tekoa piętnuje pustą religijność połączoną z krzywdą ubogich w bogatym królestwie północnym („niech sprawiedliwość płynie jak woda”).",
     "A shepherd from Tekoa confronts empty ritual paired with oppression of the poor: 'Let justice roll down like waters' (5:24).",
     "Kończy się obietnicą podniesienia upadłego przybytku Dawida, aby wszystkie narody szukały Pana (9:11–12 ↔ Sobór Jerozolimski w Dz 15:16–17).",
     "Closes with rebuilding David's fallen booth to welcome the Gentiles (9:11–12 ↔ cited by James at the Jerusalem Council, Acts 15:16–17).",
     [(1, 2, "Sąd nad ośmioma narodami", "Oracles Against Eight Nations"), (3, 6, "Trzy kazania przeciw obłudzie", "Sermons on Justice"), (7, 9, "Pięć wizji i odnowa domu Dawida", "Visions & David's Booth")]),
    # 30 Obadiah
    ("Sąd nad pychą Edomu i królowanie Pana na Syjonie", "Pride Humbled & the LORD's Kingdom",
     "Najkrótsza księga ST ogłaszająca sąd nad Edomem (potomkami Ezawa), który cieszył się z nieszczęścia swojego brata Judy.",
     "Shortest OT book pronouncing judgment on proud Edom for gloating over brother Judah's calamity.",
     "Kończy się triumfalną zapowiedzią: „A królestwo będzie należało do Pana” (w. 21 ↔ Ap 11:15).",
     "Culminates in the declaration: 'And the kingdom shall be the LORD's' (v. 21 ↔ Rev 11:15).",
     [(1, 1, "Upadek pychy Edomu i triumf Syjonu", "Edom Judged & Zion Restored")]),
    # 31 Jonah
    ("Miłosierdzie Boga przekraczające granice Izraela", "God's Compassion for the Nations",
     "Historia uciekającego proroka, wielkiej ryby i nawrócenia wrogiej Niniwy obnażająca wąski nacjonalizm wobec bezmiaru Bożej łaski.",
     "The runaway prophet, the great fish, and Nineveh's repentance reveal God's astonishing mercy toward repentant Gentiles.",
     "Sam Jezus wskazuje „znak proroka Jonasza” — trzy dni w głębinie jako proroczy obraz swojej śmierci i zmartwychwstania (Mt 12:39–41).",
     "Jesus Himself names 'the sign of the prophet Jonah' — three days in the depths prefiguring His burial and resurrection (Matt 12:39–41).",
     [(1, 2, "Ucieczka i modlitwa z głębiny", "Flight & Prayer from the Deep"), (3, 4, "Pokuta Niniwy i lekcja miłosierdzia", "Nineveh Repents & God's Lesson")]),
    # 32 Micah
    ("Sąd, sprawiedliwość i Władca narodzony w Betlejem", "Justice, Mercy & the Ruler from Bethlehem",
     "Prorok z judzkiej wsi broni prostych ludzi przed skorumpowanymi przywódcami i wzywa do czynienia prawa, miłosierdzia i pokory przed Bogiem (6:8).",
     "Defends the oppressed against corrupt rulers and distills true religion: do justly, love mercy, and walk humbly with your God (6:8).",
     "Z niezwykłą precyzją wskazuje Betlejem Efrata jako miejsce narodzin Władcy, którego pochodzenie sięga wieczności (5:2 ↔ Mt 2:5–6), oraz Boga wrzucającego grzechy w głębiny morza (7:19).",
     "Pinpoints tiny Bethlehem Ephrathah as birthplace of the eternal Ruler (5:2 ↔ Matt 2:5–6) and praises the pardoning God (7:18–19).",
     [(1, 3, "Sąd nad Samarią i Jerozolimą", "Judgment on Capitals"), (4, 5, "Góra Pana i Władca z Betlejem", "Messiah from Bethlehem"), (6, 7, "Spór Pana i wrzucenie grzechów w morze", "Plea & Pardon")]),
    # 33 Nahum
    ("Sprawiedliwy koniec okrutnego imperium Niniwy", "Righteous Judgment on Cruel Nineveh",
     "Sto lat po Jonaszu Niniwa wróciła do brutalnego terroru; Nahum ogłasza nieuchronny upadek stolicy Asyrii i pociechę dla uciśnionych.",
     "A century after Jonah, Nineveh returned to brutality; Nahum proclaims Assyria's fall because the LORD is slow to anger yet great in power.",
     "„Oto na górach stopy zwiastującego pokój” (1:15) odbija się echem w głoszeniu Ewangelii pokoju przez Chrystusa (Rz 10:15).",
     "'Behold upon the mountains the feet of him that bringeth good tidings, that publisheth peace' (1:15 ↔ Rom 10:15).",
     [(1, 1, "Majestat i dobroć Pana (1:7)", "The LORD's Majesty"), (2, 3, "Oblężenie i upadek Niniwy", "Fall of Nineveh")]),
    # 34 Habakkuk
    ("Od trudnych pytań do życia z wiary", "From Wrestling Questions to Living by Faith",
     "Szczery dialog proroka z Bogiem o pozornym triumfie bezprawia, prowadzący od rozterki do pieśni niezachwianego zaufania (3:17–19).",
     "An honest dialogue wrestling with why evil seems unpunished, moving from perplexity to radiant worship even when the fig tree fails (3:17–19).",
     "Zdanie **„Sprawiedliwy z wiary żyć będzie”** (2:4) staje się kamieniem węgielnym trzech listów Nowego Testamentu (Rz 1:17; Ga 3:11; Hbr 10:38)!",
     "Its central oracle — **'The just shall live by his faith'** (2:4) — becomes the doctrinal cornerstone of Romans 1:17, Galatians 3:11, and Hebrews 10:38!",
     [(1, 2, "Dwa pytania proroka i dwie odpowiedzi Boga", "Dialogue & 'Live by Faith'"), (3, 3, "Modlitwa radości pośród prób", "Hymn of Trust")]),
    # 35 Zephaniah
    ("Wielki Dzień Pana i Bóg śpiewający z radości nad swoim ludem", "The Day of Battle & the Singing Savior",
     "Ostrzega Judę przed nadchodzącym dniem sądu oczyszczającego, po którym Bóg zachowa pokorną resztkę z wszystkich narodów.",
     "Warns of the sweeping Day of the LORD's purifying judgment, leading to a humble, purified remnant drawn from the nations.",
     "Objawia Pana jako potężnego Zbawiciela pośrodku Syjonu, który raduje się nad odkupionymi z głośnym śpiewem (3:17).",
     "Portrays the LORD King in Zion's midst as a mighty Savior rejoicing over His redeemed people with singing (3:17).",
     [(1, 2, "Dzień gniewu nad Judą i narodami", "Day of Judgment"), (3, 3, "Oczyszczenie narodów i pieśń radości", "Purification & Joy")]),
    # 36 Haggai
    ("Wezwanie do odbudowy Świątyni i przyszła chwała", "Put God's House First & Greater Glory Ahead",
     "Cztery krótkie poselstwa z 520 r. p.n.e. budzące powracających wygnańców z duchowego marazmu do dokończenia budowy Świątyni.",
     "Four dated messages in 520 BC stirring returned exiles to finish rebuilding God's house rather than neglecting first things.",
     "Obiecuje, że przyszła chwała skromnej drugiej Świątyni przewyższy pierwszą (2:9) — bo do niej osobiście wejdzie Książę Pokoju, Jezus (Łk 2:27)!",
     "Promises the glory of this modest Second Temple will surpass Solomon's (2:9) — fulfilled when Jesus Himself entered its courts (Luke 2:27)!",
     [(1, 1, "Wezwanie do podjęcia budowy", "Call to Rebuild"), (2, 2, "Większa chwała i sygnet Zorobabela", "Greater Glory & Signet Ring")]),
    # 37 Zechariah
    ("Nocne wizje odnowy i Król wjeżdżający na oślęciu", "Visions of Restoration & the Pierced Shepherd-King",
     "Bogata w symbolikę księga ośmiu wizji nocnych oraz proroctw mesjańskich pocieszających Jerozolimę podczas odbudowy Świątyni.",
     "Eight vivid night visions and sweeping Messianic oracles encouraging post-exilic Jerusalem toward the final triumph of God's Kingdom.",
     "Niezwykłe zagęszczenie proroctw męki Pańskiej: Król na oślęciu (9:9), 30 srebrników (11:12–13), „spojrzą na Mnie, którego przebili” (12:10) i uderzony Pasterz (13:7).",
     "Packed with Passion prophecies: the humble King on a donkey (9:9), 30 pieces of silver (11:12–13), 'look on Me whom they pierced' (12:10), and struck Shepherd (13:7).",
     [(1, 6, "Osiem wizji nocnych i Kapłan-Latorośl", "Eight Night Visions"), (7, 8, "Prawdziwy post i pokój", "True Fasting"), (9, 14, "Proroctwa o Pasterzu, Królu i Dniu Pana", "Messianic King & Final Day")]),
    # 38 Malachi
    ("Ostatni głos prorocki ST i Zwiastun przymierza", "Final OT Call & the Messenger Before the Lord",
     "Konfrontuje duchowe zobojętnienie po powrocie z niewoli (byle jakie ofiary, rozwody) i zamyka Stary Testament oczekiwaniem na Dzień Pana.",
     "Confronts post-exilic spiritual apathy in worship and marriage, closing the Old Testament canon on the threshold of Messiah's arrival.",
     "Zapowiada poprzednika (Jana Chrzciciela, 3:1; 4:5 ↔ Mk 1:2), po którym sam Pan wejdzie nagle do swojej Świątyni jako „Słońce Sprawiedliwości” (4:2).",
     "Foretells the forerunner (John the Baptist, 3:1; 4:5 ↔ Mark 1:2) preparing the way before the Lord Himself suddenly comes to His Temple.",
     [(1, 2, "Miłość Boga wobec niewierności kapłanów i ludu", "Covenant Unfaithfulness"), (3, 4, "Posłaniec przymierza i Słońce Sprawiedliwości", "The Messenger & Sun of Righteousness")]),
    # 39 Matthew
    ("Jezus jako obiecany Mesjasz-Król wypełniający Pisma", "Jesus the Promised Davidic King Fulfilling Scripture",
     "Ewangelia otwierająca Nowy Testament rodowodem od Abrahama i Dawida, zawierająca pięć wielkich mów Jezusa (w tym Kazanie na Górze) i 60+ odniesień do ST.",
     "Opens the New Testament with Abraham-to-David genealogy, five major discourses (including the Sermon on the Mount), and 60+ OT fulfillments.",
     "Ukazuje Jezusa jako Emmanuela — „Boga z nami” od pierwszego rozdziału (1:23) aż po ostatnie zdanie: „Ja jestem z wami po wszystkie dni” (28:20).",
     "Frames Jesus as Immanuel — 'God with us' from chapter 1 (1:23) to His final risen promise: 'I am with you always' (28:20).",
     [(1, 4, "Narodziny, chrzest i początek służby", "Birth & Preparation"), (5, 13, "Kazanie na Górze, cuda i przypowieści", "Kingdom Teaching & Miracles"), (14, 20, "Droga do Jerozolimy i wyznanie Piotra", "Road to Jerusalem"), (21, 28, "Męka, zmartwychwstanie i Wielki Nakaz", "Passion, Resurrection & Commission")]),
    # 40 Mark
    ("Sługa Pański w działaniu, który przyszedł oddać życie na okup", "The Servant-Son Moving Swiftly Toward the Cross",
     "Dynamiczna, zwięzła Ewangelia oparta na świadectwie Piotra, ukazująca autorytet czynów Jezusa nad chorobą, demonami, naturą i grzechem.",
     "Fast-paced, action-driven Gospel rooted in Peter's eyewitness testimony, displaying Jesus' authority over disease, demons, storms, and sin.",
     "Kluczowy werset księgi: „Syn Człowieczy nie przyszedł, aby Mu służono, lecz aby służyć i dać swoje życie na okup za wielu” (10:45).",
     "Pivots on 10:45: 'The Son of Man came not to be served, but to serve, and to give His life a ransom for many.'",
     [(1, 8, "Potężna służba w Galilei i pytanie „Kim On jest?”", "Galilean Ministry"), (9, 10, "Droga krzyża i okup za wielu", "Way of the Cross"), (11, 16, "Jerozolima, krzyż i pusty grób", "Jerusalem, Cross & Empty Tomb")]),
    # 41 Luke
    ("Zbawiciel wszystkich ludzi szukający tego, co zginęło", "The Compassionate Savior Seeking & Saving the Lost",
     "Starannie udokumentowana relacja lekarza Łukasza podkreślająca modlitwę, Ducha Świętego, troskę o ubogich i grzeszników oraz niezapomniane przypowieści.",
     "Luke's carefully researched historical narrative highlighting prayer, the Holy Spirit, parables of grace (Prodigal Son), and compassion for outcasts.",
     "Syn Człowieczy przyszedł szukać i zbawić to, co zginęło (19:10), a po zmartwychwstaniu otwiera uczniom oczy, jak całe Pismo ST mówi o Nim (24:27, 44).",
     "The Son of Man came to seek and save the lost (19:10), and risen, opens all the Scriptures from Moses and the Prophets concerning Himself (24:27).",
     [(1, 4, "Narodziny i początek posługi w mocy Ducha", "Infancy & Spirit-Anointed Start"), (5, 9, "Służba w Galilei", "Ministry in Galilee"), (10, 19, "Podróż do Jerozolimy i przypowieści łaski", "Journey & Parables"), (20, 24, "Męka, Zmartwychwstanie i droga do Emaus", "Passion & Emmaus")]),
    # 42 John
    ("Odwieczne Słowo, które stało się ciałem, abyśmy mieli życie", "The Eternal Word Made Flesh That You May Believe",
     "Głęboka Ewangelia naocznego świadka zbudowana wokół siedmiu znaków i siedmiu wyznań „JA JESTEM” prowadzących do wiary w Syna Bożego (20:31).",
     "Intimate eyewitness Gospel structured around seven miraculous signs and seven 'I AM' declarations so readers may believe and have life (20:31).",
     "Od prologu („Słowo było Bogiem”, 1:1, 14) przez „Baranka Bożego” (1:29) po wyznanie Tomasza „Pan mój i Bóg mój!” (20:28) objawia pełnię Bóstwa i człowieczeństwa Jezusa.",
     "From the Prologue ('the Word was God', 1:1, 14) and 'Lamb of God' (1:29) to Thomas's confession 'My Lord and my God!' (20:28).",
     [(1, 1, "Prolog: Słowo stało się ciałem", "Prologue"), (2, 12, "Księga Znaków", "Book of Signs"), (13, 17, "Wieczerza i modlitwa arcykapłańska", "Upper Room & High-Priestly Prayer"), (18, 21, "Krzyż („Wykonało się!”) i Zmartwychwstanie", "Passion & Resurrection")]),
    # 43 Acts
    ("Zmartwychwstały Chrystus budujący Kościół przez Ducha Świętego", "The Risen Lord Expanding His Witness to Earth's Ends",
     "Drugi tom dzieła Łukasza: od wniebowstąpienia i zesłania Ducha Świętego w Jerozolimie, przez Judeę i Samarię, aż po głoszenie Ewangelii w Rzymie (1:8).",
     "Luke's second volume tracing the Gospel's unstoppable march from Jerusalem at Pentecost through Judea, Samaria, and Paul's journeys to Rome (1:8).",
     "Głosi jedno centrum wiary apostolskiej: „Nie ma w nikim innym zbawienia” poza zmartwychwstałym Jezusem (4:12), wypełniającym obietnice proroków.",
     "Proclaims one apostolic message: 'There is salvation in no one else' than the crucified and risen Jesus (4:12).",
     [(1, 7, "Kościół w Jerozolimie i Pięćdziesiątnica", "Jerusalem & Pentecost"), (8, 12, "Judea, Samaria i nawrócenie Saula", "Judea, Samaria & Saul's Conversion"), (13, 28, "Podróże misyjne Pawła aż do Rzymu", "Paul's Missions to Rome")]),
    # 44 Romans
    ("Ewangelia sprawiedliwości Bożej przez wiarę dla wszystkich narodów", "The Cathedral of the Gospel: Justification by Faith",
     "Systematyczny wykład Ewangelii apostoła Pawła: powszechność grzechu, usprawiedliwienie darmo z łaski przez wiarę, życie w Duchu, plan wobec Izraela i etyka miłości.",
     "Paul's majestic exposition of the Gospel: universal sin, justification by grace through faith, life in the Spirit, God's faithfulness to Israel, and transformed living.",
     "Chrystus jest przebłaganiem przez krew (3:25), drugim Adamem przynoszącym życie (5:18–19) i Panem, od którego miłości nic nas nie odłączy (8:38–39).",
     "Christ is our propitiation (3:25), the Second Adam reversing death (5:18–19), and the Lord from whose love nothing can separate us (8:38–39).",
     [(1, 4, "Grzech i usprawiedliwienie przez wiarę", "Sin & Justification"), (5, 8, "Nowe życie i wolność w Duchu", "Sanctification & Assurance"), (9, 11, "Wierność Boga wobec Izraela i pogan", "God's Plan for Israel"), (12, 16, "Żywa ofiara i miłość w praktyce", "Transformed Christian Living")]),
    # 45 1 Corinthians
    ("Mądrość krzyża, czystość, miłość i zmartwychwstanie w Kościele", "The Cross, Love & Resurrection Healing a Divided Church",
     "Odpowiedź Pawła na podziały i problemy moralne w Koryncie, ukazująca jedność Ciała Chrystusa, Hymn o Miłości (rozdz. 13) i historyczność zmartwychwstania (rozdz. 15).",
     "Addresses divisions and moral challenges in Corinth through the wisdom of the Cross, the body of Christ, the Love Chapter (13), and the Resurrection (15).",
     "Chrystus ukrzyżowany jako moc i mądrość Boża (1:23–24), nasza Pascha (5:7) i pierwocina zmartwychwstałych (15:20).",
     "Proclaims Christ crucified as God's power and wisdom (1:23–24), our Passover sacrificed (5:7), and firstfruits of resurrection (15:20).",
     [(1, 6, "Jedność wokół krzyża i świętość", "Unity & Purity"), (7, 14, "Małżeństwo, Wieczerza, dary i Miłość (13)", "Worship, Gifts & Love"), (15, 16, "Triumf Zmartwychwstania", "Resurrection Victory")]),
    # 46 2 Corinthians
    ("Moc Boża doskonaląca się w ludzkiej słabości", "God's Power Perfected in Weakness & New Covenant Ministry",
     "Najbardziej osobisty list Pawła odsłaniający cenę służby Nowego Przymierza: skarb Ewangelii w naczyniach glinianych i poselstwo pojednania.",
     "Paul's most personal letter defending New Covenant ministry: treasure in clay jars, comfort in affliction, and the ministry of reconciliation.",
     "„Tego, który nie znał grzechu, za nas grzechem uczynił, abyśmy w Nim stali się sprawiedliwością Bożą” (5:21; por. 8:9; 12:9).",
     "'He made Him who knew no sin to be sin for us, that we might become the righteousness of God in Him' (5:21; cf. 8:9; 12:9).",
     [(1, 7, "Pociecha i służba pojednania", "Ministry of Reconciliation"), (8, 9, "Radosna ofiarność", "Generosity"), (10, 13, "Wystarczy ci mojej łaski", "Strength in Weakness")]),
    # 47 Galatians
    ("Karta wolności chrześcijańskiej: zbawienie wyłącznie z łaski", "Charter of Christian Freedom: Grace Alone Through Faith",
     "Żarliwa obrona prawdziwej Ewangelii przeciwko dodawaniu uczynków Zakonu jako warunku usprawiedliwienia przed Bogiem.",
     "Passionate defense of pure Gospel freedom against adding Mosaic Law observance as a requirement for justification.",
     "Chrystus wykupił nas z przekleństwa Prawa (3:13); „żyję już nie ja, ale żyje we mnie Chrystus” (2:20).",
     "Christ redeemed us from the curse of the Law (3:13); 'I have been crucified with Christ... Christ lives in me' (2:20).",
     [(1, 2, "Obrona autentycznej Ewangelii", "One True Gospel"), (3, 4, "Obietnica Abrahama kontra niewola Prawa", "Promise vs. Law"), (5, 6, "Wolność i owoc Ducha Świętego", "Walk by the Spirit")]),
    # 48 Ephesians
    ("Wieczny plan Boga: zjednoczenie wszystkiego w Chrystusie i Jego Kościele", "God's Eternal Purpose: New Humanity United in Christ",
     "Rozpoczyna się od duchowych błogosławieństw w Chrystusie i zbawienia z łaski (2:8–10), a następnie ukazuje praktyczną jedność, rodzinę i pełną zbroję Bożą.",
     "Soars through every spiritual blessing in Christ and salvation by grace (2:8–10), then grounds believers in unity, family love, and spiritual armor.",
     "Chrystus jest Głową Kościoła, naszym pokojem burzącym mur wrogości między Żydami a poganami (2:14) i Oblubieńcem miłującym Kościół (5:25).",
     "Christ is Head over all things for the Church, our Peace tearing down dividing walls (2:14), and the Bridegroom who gave Himself (5:25).",
     [(1, 3, "Bogactwo łaski i tajemnica Kościoła", "Riches in Christ"), (4, 6, "Jedność, nowe życie i zbroja Boża", "Walk in Unity & Armor of God")]),
    # 49 Philippians
    ("Niegasnąca radość w Chrystusie niezależna od okoliczności", "Unshakeable Joy in Knowing & Serving Christ",
     "Ciepły list pisany z więzienia pełen wdzięczności, wzywający do pokornej jednomyślności i pokoju Bożego przewyższającego wszelki rozum.",
     "Warm prison epistle overflowing with joy, calling believers to humble unity and the peace of God guarding heart and mind.",
     "Zawiera wielki hymn o uniżeniu i wywyższeniu Chrystusa, przed którego imieniem zegnie się każde kolano (2:5–11 ↔ Iz 45:23).",
     "Features the magnificent Carmen Christi hymn of Christ's self-emptying and exaltation as Lord over every knee and tongue (2:5–11 ↔ Isa 45:23).",
     [(1, 2, "Dla mnie żyć to Chrystus i hymn o uniżeniu", "To Live Is Christ & Hymn"), (3, 4, "Poznanie Chrystusa i pokój Boży", "Pressing On & Rejoicing Always")]),
    # 50 Colossians
    ("Absolutna wyższość i wystarczalność Chrystusa ponad wszystkim", "The Supremacy & Sufficiency of Christ Over All Creation",
     "Odpiera synkretyczną filozofię i legalizm, ukazując, że w samym Chrystusie wierzący mają pełnię zbawienia, mądrości i nowego życia.",
     "Counters hollow philosophy and legalism by unveiling Christ's cosmic supremacy and the believer's completeness in Him.",
     "„W Nim zostało stworzone wszystko... i w Nim mieszka cała pełnia Bóstwa cieleśnie” (1:15–20; 2:9).",
     "'By Him all things were created... and in Him dwells all the fullness of the Godhead bodily' (1:15–20; 2:9).",
     [(1, 2, "Hymn o Stwórcy i pełnia Bóstwa w Chrystusie", "Christ's Supremacy"), (3, 4, "Szukajcie tego, co w górze — nowe życie", "Risen Life in Practice")]),
    # 51 1 Thessalonians
    ("Wiara, miłość i żywa nadzieja powrotu Pana", "Steadfast Faith, Holiness & Hope in Christ's Return",
     "Jeden z najwcześniejszych listów Pawła umacniający młody, prześladowany zbór w czystym życiu i pewnej nadziei ponownego przyjścia Jezusa.",
     "Encourages a young persecuted church turning from idols to serve the living God and wait expectantly for His Son from heaven (1:9–10).",
     "Każdy z pięciu rozdziałów kończy się odniesieniem do powrotu Chrystusa, dzięki któremu „zawsze będziemy z Panem” (4:17).",
     "Every single chapter closes looking toward the Lord Jesus' return so that 'we shall always be with the Lord' (4:17).",
     [(1, 3, "Wdzięczność za wiarę wśród ucisku", "Faith & Encouragement"), (4, 5, "Świętość i pociecha przyjścia Pana", "Holiness & the Lord's Coming")]),
    # 52 2 Thessalonians
    ("Trzeźwa wytrwałość i wierna praca w oczekiwaniu na Dzień Pana", "Steadfastness & Truth Concerning the Day of the Lord",
     "Prostuje nieporozumienia wokół Dnia Pańskiego, wzywając do zachowania pokoju ducha, trzymania się prawdy i rzetelnej codziennej pracy.",
     "Clarifies events preceding the Day of the Lord, urging calm endurance amid persecution and faithful daily work.",
     "Zjawienie się Pana Jezusa w chwale unicestwi bezprawie i przyniesie odpocznienie wierzącym (1:7–10; 2:8).",
     "The splendor of the Lord Jesus' coming will overthrow lawlessness and glorify Him in His saints (1:7–10; 2:8).",
     [(1, 2, "Sprawiedliwy sąd i znaki przed Dniem Pana", "Judgment & Man of Sin"), (3, 3, "Modlitwa i wytrwała praca", "Prayer & Diligence")]),
    # 53 1 Timothy
    ("Zdrowa nauka i pobożny ład w domu Bożym", "Sound Doctrine & Godly Leadership in God's Household",
     "List pasterski do młodego współpracownika w Efezie o strzeżeniu czystej Ewangelii, modlitwie, kwalifikacjach starszych i opiece nad wdowami.",
     "Pastoral charge to Timothy in Ephesus regarding sound teaching, public prayer, qualified elders/deacons, and godly integrity.",
     "„Jeden jest Bóg, jeden też pośrednik między Bogiem a ludźmi, człowiek Chrystus Jezus, który wydał samego siebie na okup za wszystkich” (2:5–6).",
     "'There is one God, and one Mediator between God and men, the Man Christ Jesus, who gave Himself a ransom for all' (2:5–6).",
     [(1, 3, "Łaska dla grzeszników i ład w Kościele", "Gospel & Church Order"), (4, 6, "Wierny sługa słowa i walka wiary", "Godly Ministry")]),
    # 54 2 Timothy
    ("Ostatni testament Pawła: strzeż skarbu Słowa Bożego", "Paul's Final Charge: Preach the Word & Finish the Course",
     "Pisany z rzymskiej celi przed śmiercią męczeńską wzruszający apel o odwagę, przekazywanie Ewangelii wiernym ludziom i trwanie w natchnionym Piśmie (3:16).",
     "Written from a Roman dungeon before martyrdom: an urgent call to unashamed endurance and preaching God-breathed Scripture (3:16–17).",
     "Wzywa do pamiętania o Jezusie Chrystusie zmartwychwstałym, z rodu Dawida, który zniweczył śmierć i przyprowadził na światło życie (1:10; 2:8).",
     "Fixes eyes on Jesus Christ risen from the dead, who abolished death and awards the crown of righteousness (1:10; 2:8; 4:8).",
     [(1, 2, "Nie wstydź się świadectwa i bądź dobrym żołnierzem", "Unashamed Endurance"), (3, 4, "Natchnione Pismo i dobry bój", "God-Breathed Scripture & Finish")]),
    # 55 Titus
    ("Zdrowa nauka owocująca dobrymi uczynkami z łaski", "Grace That Saves & Trains Us for Good Works",
     "Wskazówki dla Tytusa na Krecie pokazujące nierozerwalny związek między czystą nauką Ewangelii a przemienionym, uczciwym życiem.",
     "Guides Titus in Crete on appointing elders and demonstrating how saving grace adorns sound doctrine with good works.",
     "Łaska Boża uczy nas żyć w oczekiwaniu na „objawienie się chwały wielkiego Boga i Zbawiciela naszego, Jezusa Chrystusa” (2:11–14; 3:4–7).",
     "Saving grace points us toward 'the glorious appearing of our great God and Savior Jesus Christ' (2:11–14; 3:4–7).",
     [(1, 1, "Ustanowienie starszych na Krecie", "Elders in Crete"), (2, 3, "Wychowawcza łaska Boga i nowe życie", "Saving Grace & Good Works")]),
    # 56 Philemon
    ("Ewangelia przemieniająca niewolnika w umiłowanego brata", "Forgiveness & Brotherhood in Christ",
     "Krótki, pełen taktu list wstawiający się za zbiegłym niewolnikiem Onezymem, który nawrócił się w więzieniu przy Pawle i wraca do Filemona jako brat.",
     "A tender personal appeal urging Philemon to welcome back his runaway slave Onesimus — now reborn in prison — as a beloved brother.",
     "Słowa Pawła „jeśli ci jest co winien, policz to na mój rachunek” (w. 18) są żywym obrazem zastępczego przypisania naszych długów Chrystusowi!",
     "Paul's plea — 'If he owes you anything, charge that to my account' (v. 18) — vividly mirrors Christ's substitutionary imputation!",
     [(1, 1, "Wstawiennictwo miłości za Onezymem", "Appeal for Onesimus")]),
    # 57 Hebrews
    ("Chrystus większy niż wszystko — Arcykapłan lepszego przymierza", "Christ Supreme: High Priest of the Better Covenant",
     "Mistrzowski most między Starym a Nowym Testamentem wykazujący wyższość Syna Bożego nad aniołami, Mojżeszem, kapłaństwem Aarona i cieniami ofiar ST.",
     "Masterpiece bridging Old and New Testaments, demonstrating the Son's supremacy over angels, Moses, Levitical priests, and earthly shadows.",
     "Jezus jest odblaskiem chwały Bożej (1:3), wiecznym Arcykapłanem na wzór Melchizedeka, który własną krwią wszedł raz na zawsze do Miejsca Najświętszego (9:12; 12:2).",
     "Jesus is the radiance of God's glory (1:3) and eternal High Priest who entered heaven once for all by His own blood (9:12; 12:2).",
     [(1, 4, "Wyższość Syna nad aniołami i Mojżeszem", "Supremacy of the Son"), (5, 10, "Doskonały Arcykapłan i jedna ofiara", "High Priest & Better Covenant"), (11, 13, "Bohaterowie wiary i bieg z oczami w Jezusie", "Faith & Endurance")]),
    # 58 James
    ("Żywa, autentyczna wiara widoczna w czynach, mowie i modlitwie", "Authentic Faith Proven in Action, Speech & Wisdom",
     "Praktyczny „list mądrościowy” NT uczący wytrwałości w próbach, opanowania języka, troski o ubogich i wiary, która nie jest tylko pustą deklaracją.",
     "Practical 'Proverbs of the NT' testing genuine faith through trials, impartial love, taming the tongue, wisdom from above, and prayer.",
     "Nazywa Jezusa „Panem chwały” (2:1), pokazując jak owoc życia w Nim spełnia królewskie prawo miłości i czeka na Jego przyjście (5:7–8).",
     "Honors Jesus as 'the Lord of glory' (2:1), showing living faith bearing the fruit of His royal law while awaiting His coming (5:7–8).",
     [(1, 2, "Próby, słuchanie Słowa i wiara z uczynkami", "Trials & Living Faith"), (3, 5, "Język, mądrość z góry i modlitwa wiary", "Speech, Wisdom & Prayer")]),
    # 59 1 Peter
    ("Żywa nadzieja i świętość pielgrzymów pośród cierpień", "Living Hope & Holiness for Exiles in a Hostile World",
     "Umocnienie dla chrześcijan doświadczających wrogości: ich tożsamość jako królewskiego kapłaństwa oraz naśladowanie cierpliwości i dobroci Pana.",
     "Strengthens suffering believers with their identity as a royal priesthood born again to a living hope through the resurrection.",
     "Cytuje bezpośrednio Izajasza 53, wskazując na Chrystusa jako nieskazitelnego Baranka, „który sam nasze grzechy poniósł na drzewie, a Jego ranami zostaliście uzdrowieni” (1:19; 2:22–25).",
     "Applies Isaiah 53 directly to Christ, the spotless Lamb 'who Himself bore our sins in His body on the tree; by whose stripes you were healed' (1:19; 2:22–25).",
     [(1, 2, "Żywa nadzieja i królewskie kapłaństwo", "Living Hope & Chosen People"), (3, 5, "Świadectwo w cierpieniu i troska pasterzy", "Suffering Well & Shepherding")]),
    # 60 2 Peter
    ("Wzrastanie w poznaniu Pana wobec fałszywych nauczycieli", "Growing in Grace & Truth Until the Day Star Rises",
     "Pożegnalny list Piotra wzywający do budowania dojrzałego charakteru, strzeżenia autorytetu prorockiego i apostolskiego Słowa oraz czujności przed szydercami.",
     "Peter's farewell warning against false teachers and scoffers while anchoring believers in eyewitness apostolic truth and prophetic Scripture.",
     "Świadectwo naocznego widza Boskiego majestatu Jezusa na Górze Przemienienia (1:16–18) i obietnica nowego nieba, w którym mieszka sprawiedliwość (3:13).",
     "Eyewitness testimony to Christ's majesty on the Mount of Transfiguration (1:16–18) and patience delaying judgment so more may repent (3:9, 13).",
     [(1, 1, "Cenne obietnice i pewne słowo prorockie", "Growth & Prophetic Word"), (2, 3, "Ostrzeżenie przed fałszem i Dzień Pana", "False Teachers & Day of the Lord")]),
    # 61 1 John
    ("Pewność życia wiecznego w świetle, prawdzie i miłości Boga", "Fellowship in Light, Love & Assurance of Eternal Life",
     "Sprawdza prawdziwą społeczność z Bogiem trzema nierozerwalnymi probierzami: chodzeniem w światłości, wzajemną miłością braterską i wyznawaniem wcielonego Syna.",
     "Gives believers unshakeable assurance (5:13) through three interwoven tests: walking in truth/obedience, loving one another, and confessing the incarnate Son.",
     "„Bóg jest światłością” (1:5) i „Bóg jest miłością” (4:8) — miłością objawioną w tym, że posłał swego Syna jako przebłaganie za nasze grzechy (4:10; 5:20).",
     "'God is light' (1:5) and 'God is love' (4:8) — love revealed when He sent His Son to be the propitiation for our sins (4:10; 5:20).",
     [(1, 2, "Chodzenie w światłości i nasz Orędownik", "Walking in the Light"), (3, 5, "Dzieci Boże, miłość i pewność życia w Synu", "God Is Love & Assurance")]),
    # 62 2 John
    ("Miłość zakorzeniona w prawdzie o Chrystusie", "Walking in Truth & Love Without Compromise",
     "Osobisty list przypominający, że chrześcijańska miłość i gościnność nigdy nie mogą odrywać się od prawdy nauki o wcieleniu Chrystusa.",
     "Balances warm Christian love with firm discernment against teachers denying Jesus Christ come in the flesh.",
     "Trwanie w nauce Chrystusa jest warunkiem więzi zarówno z Ojcem, jak i z Synem (w. 9).",
     "Abiding in the teaching of Christ unites the believer with both the Father and the Son (v. 9).",
     [(1, 1, "Chodzenie w prawdzie i czujność", "Truth & Love")]),
    # 63 3 John
    ("Wierna gościnność i służba dla prawdy", "Faithful Hospitality for Gospel Workers",
     "Pochwała szlachetnego Gajusza wspierającego wędrownych głosicieli Ewangelii, zestawiona z pychą żądnego władzy Diotrefesa.",
     "Commends beloved Gaius for walking in the truth and supporting missionaries, contrasting proud Diotrephes.",
     "Współpraca w gościnności czyni wierzących „współpracownikami prawdy” dla imienia Chrystusa (w. 7–8).",
     "Supporting those who go out 'for the sake of the Name' makes us fellow workers for the truth (vv. 7–8).",
     [(1, 1, "Przykład Gajusza i Demetriusza", "Gaius, Diotrephes & Demetrius")]),
    # 64 Jude
    ("Walczcie o wiarę raz na zawsze przekazaną świętym", "Contending Earnestly for the Once-Delivered Faith",
     "Krótkie, płomienne ostrzeżenie przed ludźmi zamieniającymi łaskę Boga w rozpustę, zakończone jedną z najpiękniejszych doksologii w całej Biblii.",
     "Urgent call to contend for the apostolic faith against grace-twisting infiltrators, crowned by a soaring closing doxology.",
     "Jezus Chrystus strzeże swoich wiernych od upadku, aby stawić ich bez skazy z radością przed obliczem swojej chwały (w. 1, 24–25).",
     "Closes praising Him who is able to keep you from stumbling and present you faultless with exceeding joy (vv. 24–25).",
     [(1, 1, "Walka o wiarę i doksologia", "Contend for the Faith")]),
    # 65 Revelation
    ("Triumf zabitego i żyjącego Baranka oraz Nowe Jeruzalem", "The Victory of the Slain Lamb & All Things Made New",
     "Ostatnia księga Biblii odsłaniająca niebiański tron ponad burzami historii, sąd nad złem i ostateczne zjednoczenie nieba z ziemią.",
     "Unveils the heavenly throne above earthly persecution, righteous judgment on Babylon and evil, and the marriage supper creating all things new.",
     "Domyka całą architekturę Pisma od Rodzaju 1–3: Baranek na tronie otwiera zwoje dziejów (rozdz. 5), pokonuje węża, ociera każdą łzę i przywraca Drzewo Życia (21–22).",
     "Completes every thread from Genesis 1–3: the worthy Lamb upon the throne conquers the serpent, wipes away every tear, and restores the Tree of Life (21–22).",
     [(1, 3, "Zmartwychwstały Pan i listy do 7 zborów", "Risen Christ & Seven Churches"), (4, 11, "Tron w niebie, Baranek, pieczęcie i trąby", "Throne, Seals & Trumpets"), (12, 20, "Wielki bój, upadek Babilonu i Król królów", "Cosmic Conflict & Christ's Return"), (21, 22, "Nowe niebo, Nowe Jeruzalem i Drzewo Życia", "New Creation & Tree of Life")]),
]

assert len(GUIDES_RAW) == 66, f"Expected 66 book guides, got {len(GUIDES_RAW)}"


def build_book_guides():
    print("=== Building 66 Bilingual Book Passports (book_guides.json) ===")
    guides_out = []
    for b_idx, raw in enumerate(GUIDES_RAW):
        theme_pl, theme_en, sum_pl, sum_en, chr_pl, chr_en, outline = raw
        max_ch = BOOKS[b_idx]["chapters"]
        is_ot = BOOKS[b_idx]["testament"] == "OT"

        # Validate outline spans 1..max_ch cleanly!
        assert outline[0][0] == 1, f"Book {b_idx} outline starts at {outline[0][0]}"
        assert outline[-1][1] == max_ch, f"Book {b_idx} outline ends at {outline[-1][1]} != {max_ch}"
        for s, e, _, _ in outline:
            assert 1 <= s <= e <= max_ch, f"Book {b_idx} bad outline range {s}..{e} (max {max_ch})"

        # Compute #1 Hub verse & #1 Cross-Testament Bridge directly from xrefs/book_XX.json
        xd = read_json(os.path.join(XREF_DIR, f"book_{b_idx:02d}.json"))
        best_hub = [1, 1, 0]
        best_bridge = None
        for cv, links in xd.items():
            c_num, v_num = map(int, cv.split(":"))
            deg = len(links)
            top_v = links[0][3] if links else 0
            if (deg, top_v) > (best_hub[2], best_hub[3] if len(best_hub) > 3 else 0):
                best_hub = [c_num, v_num, deg, top_v]
            for entry in links:
                tb, tc, tv, votes = entry[0], entry[1], entry[2], entry[3]
                if (BOOKS[tb]["testament"] == "OT") != is_ot:
                    if best_bridge is None or votes > best_bridge[5]:
                        best_bridge = [c_num, v_num, tb, tc, tv, votes]

        guides_out.append({
            "b": b_idx,
            "theme_pl": theme_pl,
            "theme_en": theme_en,
            "summary_pl": sum_pl,
            "summary_en": sum_en,
            "christ_pl": chr_pl,
            "christ_en": chr_en,
            "outline": [[s, e, lp, le] for s, e, lp, le in outline],
            "key_verse": best_hub[:3],
            "top_bridge": best_bridge,
        })
    p = os.path.join(WEB_DATA, "book_guides.json")
    sz = atomic_write_json(p, {"books": guides_out})
    print(f"  Exported {p} ({sz:,} bytes, 66 books verified)")


# 48 Foundational Hebrew (OT) & Greek (NT) Theological Terms with Strong's Numbers:
# (strong, testament, lemma, translit, folded_roots_for_matching, gloss_pl, gloss_en, desc_pl, desc_en)
LEXICON_RAW = [
    # --- 24 HEBREW (OT) TERMS ---
    ("H7225", "OT", "רֵאשִׁית", "reszit / bereszit", ["ראשית", "בראשית"],
     "początek, pierwociny, to co pierwsze", "beginning, firstfruits, chief",
     "Otwiera całą Biblię (Rdz 1:1 — „Na początku”) oraz opisuje początek mądrości (Prz 1:7) i pierwociny plonów poświęcone Bogu.",
     "Opens the entire Bible (Gen 1:1 — 'In the beginning') and denotes both the beginning of wisdom (Prov 1:7) and consecrated firstfruits."),
    ("H430", "OT", "אֱלֹהִים", "Elohim", ["אלהים", "אלהי", "לאלהים", "האלהים", "באלהים"],
     "Bóg, Stwórca (majestatyczna liczba mnoga)", "God, Creator (majestic plural)",
     "Rzeczownik w formie mnogiej łączący się z czasownikami w liczbie pojedynczej (np. Rdz 1:1 „stworzył Bóg”), podkreślający pełnię mocy i majestatu Stwórcy.",
     "Morphologically plural noun paired with singular verbs when referring to Israel's Creator (Gen 1:1), expressing supreme majesty and fullness of deity."),
    ("H3068", "OT", "יְהוָה", "JHWH (Jahwe)", ["יהוה", "ליהוה", "ביהוה", "ויהוה"],
     "PAN — własne imię przymierza Boga („JESTEM”)", "YHWH / LORD — God's personal covenant Name",
     "Najświętsze imię Boga objawione Mojżeszowi przy krzewie gorejącym (Wj 3:14–15), związane z czasownikiem „być” — Bóg wiecznie istniejący i wierny obietnicom.",
     "God's personal covenant Name revealed at the burning bush (Exod 3:14–15), rooted in 'to be' — the self-existent, ever-faithful Redeemer."),
    ("H1254", "OT", "בָּרָא", "bara", ["ברא", "בראת", "יברא"],
     "stwarzać (wyłącznie o działaniu Boga)", "to create (used exclusively of God)",
     "Czasownik zarezerwowany w Biblii hebrajskiej wyłącznie dla suwerennego stwórczego czynu Boga — od stworzenia wszechświata (Rdz 1:1) po stworzenie czystego serca (Ps 51:12).",
     "Verb reserved in Biblical Hebrew exclusively for divine creation — from the cosmos (Gen 1:1) to creating a clean heart (Ps 51:10)."),
    ("H7307", "OT", "רוּחַ", "ruach", ["רוח", "ורוח", "ברוח", "רוחי", "רוחו"],
     "Duch, tchnienie, wiatr", "Spirit, breath, wind",
     "Oznacza zarówno ożywiające tchnienie życia i wiatr, jak i Ducha Bożego unoszącego się nad wodami (Rdz 1:2), namaszczającego proroków i odnawiającego serca (Ez 36:27).",
     "Denotes wind, life-breath, and the Spirit of God hovering at creation (Gen 1:2), empowering prophets, and renewing human hearts (Ezek 36:27)."),
    ("H1285", "OT", "בְּרִית", "berit", ["ברית", "הברית", "בריתי", "לברית", "בברית"],
     "przymierze, uroczyste zobowiązanie", "covenant, solemn bond",
     "Oś konstrukcyjna całego Pisma: wiążąca obietnica zawarta przez Boga z Noem, Abrahamem, Izraelem, Dawidem i zapowiedziana jako Nowe Przymierze w Jr 31:31.",
     "The structural backbone of Scripture: God's binding oath with Noah, Abraham, Israel, and David, culminating in Jeremiah's New Covenant (Jer 31:31)."),
    ("H2617", "OT", "חֶסֶד", "chesed", ["חסד", "וחסד", "חסדו", "חסדך", "בחסד"],
     "wierna miłość przymierza, łaskawość, miłosierdzie", "steadfast covenant love, loyal mercy",
     "Jedno z najbogatszych słów hebrajskich: nie przelotne uczucie, lecz niezłomna, lojalna dobroć Boga wynikająca z Jego wierności przymierzu (Ps 136).",
     "One of Hebrew's richest words: not mere sentiment, but God's unfailing, loyal love anchored in covenant faithfulness (Ps 136)."),
    ("H7965", "OT", "שָׁלוֹם", "szalom", ["שלום", "ושלום", "בשלום", "לשלום"],
     "pokój, pełnia, pomyślność, pojednanie", "peace, wholeness, flourishing",
     "Znacznie więcej niż brak wojny — stan pełnej harmonii i pojednania człowieka z Bogiem, bliźnimi i stworzeniem (Lb 6:26; Iz 9:6; 53:5).",
     "Far deeper than absence of conflict — complete wholeness, restoration, and harmony with God (Num 6:26; Isa 9:6; 53:5)."),
    ("H8451", "OT", "תּוֹרָה", "tora", ["תורה", "התורה", "תורת", "בתורה", "לתורה"],
     "Prawo, pouczenie, wskazówka Boża", "Law, instruction, teaching",
     "Pochodzi od rdzenia „wskazywać drogę” — ojcowskie pouczenie Boga uczące świętego życia i prowadzące jak wychowawca do Chrystusa (Ps 19:8; Ga 3:24).",
     "From a root meaning 'to point/direct' — God's life-giving instruction revealing His character and guiding toward Christ (Ps 19:7; Gal 3:24)."),
    ("H4899", "OT", "מָשִׁיחַ", "masziach (Mesjasz)", ["משיח", "משיחו", "משיחי", "המשיח"],
     "Pomazaniec, Mesjasz, Namaszczony", "Anointed One, Messiah",
     "Określa króla, kapłana lub proroka namaszczonego oliwą do misji Bożej — w pełni oczekiwany Król-Wybawiciel z rodu Dawida (Ps 2:2; Dn 9:25–26; gr. Christos).",
     "Designates one consecrated with oil as king or priest — ultimately the promised Davidic King-Deliverer (Ps 2:2; Dan 9:25–26; Greek: Christos)."),
    ("H6666", "OT", "צְדָקָה", "cedaka / cedek", ["צדקה", "צדק", "בצדק", "וצדקה", "צדקתו"],
     "sprawiedliwość, prawość wierna przymierzu", "righteousness, justice",
     "Zgodność z charakterem i normą Boga: w Rdz 15:6 Bóg poczytuje wiarę Abrahama za sprawiedliwość (*cedaka*), co staje się fundamentem nauki Pawła w Rz 4.",
     "Right alignment with God's character and covenant; in Gen 15:6 Abraham's faith is counted as *tsedaqah*, anchoring Paul's gospel in Rom 4."),
    ("H530", "OT", "אֱמוּנָה", "emuna / amen", ["אמונה", "באמונתו", "אמונתך", "אמן"],
     "wierność, zaufanie, niezachwiana stałość", "faithfulness, steadfast trust",
     "Oznacza niezawodność i trwałe oparcie się na Bogu (od tego samego rdzenia pochodzi „Amen”). Kluczowe słowo w Ha 2:4: „Sprawiedliwy ze swej wiary/wierności żyć będzie”.",
     "Denotes firmness, reliability, and trusting reliance (sharing the root of 'Amen'); central in Hab 2:4: 'The righteous shall live by his faith.'"),
    ("H6944", "OT", "קֹדֶשׁ", "kodesz / kadosz", ["קדש", "קדוש", "הקדש", "בקדש", "קדשים"],
     "świętość, oddzielenie dla Boga", "holiness, set-apartness",
     "Wyraża absolutną czystość i transcendencję Boga („Święty, Święty, Święty” w Iz 6:3) oraz powołanie Jego ludu do życia oddzielonego od zła.",
     "Expresses God's majestic moral purity and transcendence ('Holy, holy, holy' in Isa 6:3) and His people's consecration unto Him."),
    ("H3519", "OT", "כָּבוֹד", "kabod", ["כבוד", "וכבוד", "כבודו", "לכבוד"],
     "chwała, majestat, „ciężar” obecności Bożej", "glory, honor, weighty presence",
     "Dosłownie „ciężar/waga” — widzialny blask i majestat obecności Boga napełniający Przybytek i Świątynię (Wj 40:34), objawiony w Chrystusie (J 1:14).",
     "Literally 'weightiness' — the radiant majesty of God's manifest presence filling Tabernacle and Temple (Exod 40:34), beheld in Christ (John 1:14)."),
    ("H3722", "OT", "כָּפַר", "kafar / kippur", ["כפר", "וכפר", "כפרים", "הכפרים"],
     "przebłagać, zakryć winę, pojednać", "to make atonement, cover, reconcile",
     "Kluczowy termin księgi Kapłańskiej (Kpł 16; 17:11 — Jom Kippur): pojednanie grzesznika ze świętym Bogiem poprzez przelaną krew ofiary zastępczej.",
     "Core sacrificial verb of Leviticus (Lev 16; 17:11 — Yom Kippur): reconciling sinners to a holy God through substitutionary lifeblood."),
    ("H1350", "OT", "גָּאַל", "gaal / goel", ["גאל", "גאלי", "גאלך", "וגאל"],
     "wykupić, Odkupiciel (krewny-wykupiciel)", "to redeem, Kinsman-Redeemer",
     "Prawo bliskiego krewnego (*goel*), który wykupuje zubożałego brata z długu lub niewoli (Rut 3–4; Hi 19:25; Iz 43:1) — proroczy obraz Odkupiciela.",
     "The family Kinsman-Redeemer (*goel*) who buys back a relative from bondage or debt (Ruth 3–4; Job 19:25; Isa 43:1), fulfilled in Christ."),
    ("H3444", "OT", "יְשׁוּעָה", "jeszua", ["ישועה", "ישועת", "לישועה", "בישועתך", "ישועתי"],
     "zbawienie, ratunek, wybawienie", "salvation, deliverance",
     "Boży ratunek z ucisku i grzechu; od tego samego hebrajskiego rdzenia pochodzi imię **Jezus** (*Jeszua* — „JHWH jest zbawieniem”, Mt 1:21).",
     "God's saving deliverance; the very Hebrew root of the name **Jesus** (*Yeshua* — 'YHWH saves', Matt 1:21)."),
    ("H5315", "OT", "נֶפֶשׁ", "nefesz", ["נפש", "נפשי", "נפשך", "נפשו", "לנפש"],
     "dusza, życie, cała żywa osoba", "soul, life, whole living person",
     "W antropologii hebrajskiej oznacza żywą, czującą istotę ludzką wraz z jej pragnieniami („Jak łania pragnie wody, tak dusza moja pragnie Ciebie”, Ps 42:2).",
     "In Hebrew thought, the whole living, breathing, longing person ('My soul thirsts for God', Ps 42:1–2; Deut 6:5)."),
    ("H3820", "OT", "לֵב", "lew / lewaw", ["לב", "לבב", "לבי", "לבך", "לבו", "בלב"],
     "serce (centrum myśli, woli i sumienia)", "heart (seat of mind, will & affection)",
     "W Biblii serce to nie tylko emocje, lecz wewnętrzny ster rozumu, decyzji i wierności człowieka, wymagający Bożej przemiany (Ez 36:26; Prz 4:23).",
     "In Scripture, the inner command center of intellect, will, conscience, and devotion (Prov 4:23; Ezek 36:26)."),
    ("H2451", "OT", "חָכְמָה", "chochma", ["חכמה", "וחכמה", "בחכמה", "חכמת"],
     "mądrość, umiejętność pobożnego życia", "wisdom, godly skill in living",
     "Umiejętność życia według porządku Stwórcy, zaczynająca się od bojaźni Pana (Hi 28:28; Prz 1:7; 8:22).",
     "Masterful skill in living within the Creator's moral order, rooted in the fear of the LORD (Job 28:28; Prov 1:7)."),
    ("H2580", "OT", "חֵן", "chen", ["חן", "וחן"],
     "łaska, przychylność w oczach Boga", "grace, unmerited favor",
     "Niezasłużona życzliwość wyższego wobec niższego — po raz pierwszy w Rdz 6:8 („Noe znalazł łaskę w oczach Pana”).",
     "Unmerited favor bestowed graciously — appearing first in Gen 6:8 ('Noah found grace in the eyes of the LORD')."),
    ("H1697", "OT", "דָּבָר", "dabar", ["דבר", "דברי", "דברו", "דברך", "הדבר"],
     "słowo, obietnica, wydarzenie/czyn", "word, promise, matter/act",
     "Słowo Boga w hebrajskim nie jest pustym dźwiękiem, lecz sprawczą mocą, która stwarza (Ps 33:6) i zawsze wykonuje to, po co została posłana (Iz 55:11).",
     "God's spoken word in Hebrew carries active power — creating the heavens (Ps 33:6) and never returning void (Isa 55:11)."),
    ("H5769", "OT", "עוֹלָם", "olam", ["עולם", "לעולם", "מעולם", "העולם"],
     "wieczność, czasy odwieczne, na wieki", "eternity, everlasting, age to come",
     "Wyraża nieskończone trwanie Boga („od wieków na wieki”, Ps 90:2), wieczne przymierze oraz odwieczne pochodzenie Mesjasza (Mi 5:2).",
     "Expresses unbounded duration — God's everlasting existence (Ps 90:2), eternal covenants, and Messiah's ancient origins (Mic 5:2)."),
    ("H7725", "OT", "שׁוּב", "szuw", ["שוב", "שובו", "ישוב", "ושב", "תשוב"],
     "zawrócić, nawrócić się, powrócić do Boga", "to return, repent, turn back to God",
     "Podstawowe słowo proroków oznaczające pokutę: zawrócenie z błędnej drogi z powrotem w ramiona Boga („Wróćcie do Mnie, a wrócę do was”, Za 1:3; Ml 3:7).",
     "Primary prophetic verb for repentance: turning around from sin back toward God ('Return to Me, and I will return to you', Zech 1:3)."),

    # --- 24 GREEK (NT) TERMS ---
    ("G3056", "NT", "λόγος", "logos", ["λογοσ", "λογου", "λογω", "λογον", "λογοι"],
     "Słowo, poselstwo, odwieczny Syn Boży", "Word, message, eternal divine expression",
     "W J 1:1 i 1:14 tytuł odwiecznego Syna Bożego — żywego Objawienia Boga i Stwórcy wszechświata, który przyjął ludzką naturę.",
     "In John 1:1, 14, the title of the eternal Son — God's living self-revelation and Agent of creation made flesh."),
    ("G2316", "NT", "θεός", "theos", ["θεοσ", "θεου", "θεω", "θεον"],
     "Bóg", "God",
     "W Nowym Testamencie określa jedynego prawdziwego Boga Izraela — Ojca, a w kluczowych tekstach chrystologicznych także Syna (J 1:1; 20:28; Rz 9:5; Tt 2:13; Hbr 1:8).",
     "Designates the one true God of Israel — the Father, and in landmark Christological passages the Son as well (John 1:1; 20:28; Titus 2:13; Heb 1:8)."),
    ("G2962", "NT", "κύριος", "kyrios", ["κυριοσ", "κυριου", "κυριω", "κυριον", "κυριε"],
     "Pan, Władca (w LXX odpowiednik JHWH)", "Lord, Master (LXX rendering of YHWH)",
     "W greckim Starym Testamencie (Septuagincie) oddaje święte imię JHWH; wyznanie „Jezus jest Panem” (*Kyrios Iēsous*, Rz 10:9; Flp 2:11) jest najstarszym wyznaniem wiary Kościoła.",
     "Translates YHWH across the Greek OT (LXX); confessing 'Jesus is Lord' (*Kyrios Iēsous*, Rom 10:9; Phil 2:11) is the earliest Christian creed."),
    ("G5547", "NT", "Χριστός", "Christos", ["χριστοσ", "χριστου", "χριστω", "χριστον"],
     "Chrystus, Mesjasz, Pomazaniec", "Christ, Messiah, Anointed One",
     "Dokładny grecki odpowiednik hebrajskiego *Masziach* — oczekiwany Król, Kapłan i Prorok wypełniający wszystkie obietnice Starego Testamentu.",
     "Exact Greek equivalent of Hebrew *Mashiach* — the promised Anointed King, Priest, and Prophet fulfilling Old Testament Scripture."),
    ("G4151", "NT", "πνεῦμα", "pneuma", ["πνευμα", "πνευματοσ", "πνευματι"],
     "Duch, Duch Święty, tchnienie", "Spirit, Holy Spirit, breath",
     "Odpowiednik hebrajskiego *ruach*: w NT objawia osobowego Ducha Świętego, który odradza człowieka (J 3:5–8), zamieszkuje w wierzących i uświęca Kościół.",
     "Counterpart to Hebrew *ruach*: reveals the personal Holy Spirit who regenerates (John 3:5–8), indwells, empowers, and sanctifies believers."),
    ("G26", "NT", "ἀγάπη", "agapē / agapaō", ["αγαπη", "αγαπησ", "αγαπην", "ηγαπησεν", "αγαπατε"],
     "miłość ofiarna, bezinteresowna", "self-giving, sacrificial love",
     "Miłość szukająca dobra drugiego bez względu na koszt — najpełniej zdefiniowana przez krzyż Chrystusa (J 3:16; Rz 5:8; 1 Kor 13; 1 J 4:8–10).",
     "Self-giving love seeking another's good at personal cost — supremely defined at Calvary (John 3:16; Rom 5:8; 1 Cor 13; 1 John 4:8–10)."),
    ("G5485", "NT", "χάρις", "charis", ["χαρισ", "χαριτοσ", "χαριτι", "χαριν"],
     "łaska, niezasłużony dar Boga", "grace, unmerited divine gift",
     "Darmowa przychylność i moc Boga ratująca grzesznika nie z jego własnych zasług, lecz wyłącznie ze względu na dzieło Chrystusa (Ef 2:8–9; Rz 3:24).",
     "God's free, unmerited favor rescuing and transforming sinners solely through Christ's work, never human merit (Eph 2:8–9; Rom 3:24)."),
    ("G4102", "NT", "πίστις", "pistis / pisteuō", ["πιστισ", "πιστεωσ", "πιστει", "πιστιν", "πιστευων"],
     "wiara, zaufanie, powierzenie się", "faith, trust, allegiance",
     "Nie tylko intelektualna zgoda, lecz ufne oparcie całego życia i zbawienia na osobie i obietnicy Jezusa Chrystusa (J 3:16; Rz 5:1; Hbr 11:1).",
     "More than intellectual assent — wholehearted trust and reliance resting upon Jesus Christ and His promise (John 3:16; Rom 5:1; Heb 11:1)."),
    ("G1343", "NT", "δικαιοσύνη", "dikaiosynē", ["δικαιοσυνη", "δικαιοσυνησ", "δικαιοσυνην"],
     "sprawiedliwość, usprawiedliwienie", "righteousness, justification",
     "Doskonała prawość Boga darowana grzesznikowi przez wiarę w Chrystusa (Rz 1:17; 3:21–22; 2 Kor 5:21), prowadząca do sprawiedliwego życia.",
     "God's own right standing gifted to believers through faith in Christ (Rom 1:17; 3:21–22; 2 Cor 5:21) and lived out in practice."),
    ("G4991", "NT", "σωτηρία", "sōtēria / sōtēr", ["σωτηρια", "σωτηριασ", "σωτηριαν", "σωτηρ", "σωτηροσ"],
     "zbawienie, ratunek, Zbawiciel", "salvation, rescue, Savior",
     "Pełne wyzwolenie człowieka z winy, mocy i ostatecznych skutków grzechu oraz pojednanie z Bogiem na wieczność (Dz 4:12; Ef 1:13; Hbr 2:3).",
     "Comprehensive rescue from sin's penalty, power, and presence into eternal fellowship with God (Acts 4:12; Eph 1:13)."),
    ("G225", "NT", "ἀλήθεια", "alētheia", ["αληθεια", "αληθειασ", "αληθειαν"],
     "prawda, rzeczywistość odsłonięta przez Boga", "truth, unveiled reality",
     "Niezafałszowana rzeczywistość objawiona w Słowie Bożym i ucieleśniona w osobie Jezusa: „Ja jestem drogą, prawdą i życiem” (J 14:6; 8:32; 17:17).",
     "Ultimate reality revealed in God's Word and embodied personally in Jesus: 'I am the way, the truth, and the life' (John 14:6; 8:32; 17:17)."),
    ("G1391", "NT", "δόξα", "doxa", ["δοξα", "δοξησ", "δοξην", "δοξη"],
     "chwała, blask majestatu, cześć", "glory, radiant majesty, praise",
     "Grecki odpowiednik hebrajskiego *kabod*: blask Bożej doskonałości widziany w obliczu Jezusa Chrystusa (J 1:14; 2 Kor 4:6; Ap 21:23).",
     "Greek counterpart to Hebrew *kabod*: the radiant splendor of God's character shining in the face of Jesus Christ (John 1:14; 2 Cor 4:6)."),
    ("G2222", "NT", "ζωή", "zōē", ["ζωη", "ζωησ", "ζωην"],
     "życie, życie wieczne (jakość życia Bożego)", "life, eternal life (divine life)",
     "W odróżnieniu od samego biologicznego istnienia (*bios*), oznacza duchowe, niezniszczalne życie w więzi z Bogiem przez Syna (J 10:10; 17:3; 1 J 5:12).",
     "Distinct from mere biological existence (*bios*), denotes indestructible spiritual life shared in fellowship with God through His Son (John 10:10; 17:3)."),
    ("G1515", "NT", "εἰρήνη", "eirēnē", ["ειρηνη", "ειρηνησ", "ειρηνην"],
     "pokój (pojednanie z Bogiem i pokój serca)", "peace (reconciliation with God)",
     "Nowotestamentowe wypełnienie hebrajskiego *szalom*: obiektywny pokój z Bogiem zawarty przez krew krzyża (Rz 5:1; Kol 1:20) oraz pokój wewnętrzny (Flp 4:7).",
     "NT fulfillment of *shalom*: objective peace with God won through the Cross (Rom 5:1; Col 1:20) and inner peace guarding the heart (Phil 4:7)."),
    ("G1577", "NT", "ἐκκλησία", "ekklēsia", ["εκκλησια", "εκκλησιασ", "εκκλησιαν", "εκκλησιαισ"],
     "Kościół, zgromadzenie powołanych", "Church, assembly of the called-out",
     "Nie budynek, lecz żywa wspólnota ludzi wywołanych ze świata do przynależności do Chrystusa jako Jego Ciało i Świątynia Ducha (Mt 16:18; Ef 1:22–23).",
     "Never a building in the NT, but the living assembly of people called out to belong to Christ as His Body (Matt 16:18; Eph 1:22–23)."),
    ("G932", "NT", "βασιλεία", "basileia", ["βασιλεια", "βασιλειασ", "βασιλειαν"],
     "Królestwo (królewskie panowanie Boga)", "Kingdom, royal reign of God",
     "Główny temat nauczania Jezusa: zbawcze panowanie Boga, które weszło w historię w Jego osobie, a w pełni objawi się przy Jego powrocie (Mk 1:15; Ap 11:15).",
     "Central theme of Jesus' preaching: God's saving royal rule inaugurated in Christ's ministry and consummated at His return (Mark 1:15; Rev 11:15)."),
    ("G1242", "NT", "διαθήκη", "diathēkē", ["διαθηκη", "διαθηκησ", "διαθηκην"],
     "przymierze, testament", "covenant, testament",
     "Oddaje hebrajskie *berit*: suwerenne przymierze ustanowione przez samego Boga i przypieczętowane krwią Chrystusa podczas Ostatniej Wieczerzy (Łk 22:20; Hbr 9:15).",
     "Renders Hebrew *berit*: God's sovereign covenant ratified in Christ's poured-out blood at the Last Supper (Luke 22:20; Heb 9:15)."),
    ("G3341", "NT", "μετάνοια", "metanoia / metanoeō", ["μετανοια", "μετανοιασο", "μετανοιας", "μετανοιαν", "μετανοειτε", "μετανοησατε"],
     "pokuta, upamiętanie, przemiana myślenia i serca", "repentance, transformation of mind & direction",
     "Głęboka wewnętrzna zmiana myślenia, oceny grzechu i kierunku życia — odwrócenie się od ciemności ku Bogu (Mk 1:15; Dz 2:38; 20:21).",
     "Profound inward change of mind, heart, and allegiance — turning away from sin to trust and follow God (Mark 1:15; Acts 2:38; 20:21)."),
    ("G629", "NT", "ἀπολύτρωσις", "apolytrōsis / lytron", ["απολυτρωσισ", "απολυτρωσεωσ", "απολυτρωσιν", "λυτρον"],
     "odkupienie, wyzwolenie przez zapłatę okupu", "redemption, release by ransom price",
     "Wyzwolenie niewolnika lub jeńca dzięki zapłaceniu ceny wykupu (*lytron*) — naszą ceną wykupu była przelana krew Chrystusa (Mk 10:45; Rz 3:24; Ef 1:7).",
     "Liberation from bondage by payment of a costly ransom (*lytron*) — accomplished through Christ's blood (Mark 10:45; Rom 3:24; Eph 1:7)."),
    ("G2435", "NT", "ἱλαστήριον", "hilastērion / hilasmos", ["ιλαστηριον", "ιλασμοσ"],
     "przebłagalnia, ofiara przebłagalna", "propitiation, mercy seat, atoning sacrifice",
     "W LXX oznacza złotą pokrywę Arki Przymierza kropioną krwią w Dniu Pojednania; w Rz 3:25 i 1 J 2:2 ukazuje Chrystusa uśmierzającego sprawiedliwy gniew wobec grzechu.",
     "In the LXX, the Ark's blood-sprinkled Mercy Seat on Yom Kippur; in Rom 3:25 and 1 John 2:2, Christ Himself bearing righteous wrath to reconcile us."),
    ("G3439", "NT", "μονογενής", "monogenēs", ["μονογενησ", "μονογενουσ", "μονογενη"],
     "jednorodzony, jedyny w swoim rodzaju", "only-begotten, one and only, unique",
     "Podkreśla absolutną wyjątkowość i wieczną synowską relację Jezusa z Ojcem, odróżniającą Go od wszystkich stworzeń i adoptowanych dzieci Bożych (J 1:14, 18; 3:16).",
     "Highlights Jesus' unique, eternal Sonship with the Father — utterly one-of-a-kind compared to all created beings (John 1:14, 18; 3:16)."),
    ("G386", "NT", "ἀνάστασις", "anastasis", ["αναστασισ", "αναστασεωσ", "αναστασιν"],
     "zmartwychwstanie, powstanie z martwych", "resurrection, rising from the dead",
     "Dosłownie „ponowne wstanie” — cielesne zwycięstwo Jezusa nad grobem (J 11:25; Dz 2:31; 1 Kor 15), będące gwarancją wskrzeszenia wierzących.",
     "Literally 'standing up again' — Jesus' bodily triumph over death (John 11:25; 1 Cor 15), guaranteeing our future resurrection."),
    ("G2098", "NT", "εὐαγγέλιον", "euangelion", ["ευαγγελιον", "ευαγγελιου", "ευαγγελιω"],
     "Ewangelia, Dobra Nowina o zwycięstwie", "Gospel, royal Good News",
     "W świecie starożytnym radosne ogłoszenie królewskiego zwycięstwa; w NT radosna wieść o zbawieniu dokonanym w śmierci i zmartwychwstaniu Jezusa (Rz 1:16; 1 Kor 15:1–4).",
     "Heralded royal victory news — in the NT, the saving announcement of Christ's death for our sins and triumphant resurrection (Rom 1:16; 1 Cor 15:1–4)."),
    ("G3875", "NT", "παράκλητος", "paraklētos", ["παρακλητοσ", "παρακλητον"],
     "Pocieszyciel, Orędownik, Rzecznik", "Comforter, Advocate, Helper",
     "Ten, który jest wezwany, by stanąć obok i wspierać: tytuł Ducha Świętego mieszkającego w uczniach (J 14:16, 26) oraz Jezusa wstawiającego się za nami u Ojca (1 J 2:1).",
     "One called alongside to help, defend, and comfort: used of the indwelling Holy Spirit (John 14:16, 26) and of Jesus our Advocate before the Father (1 John 2:1)."),
]


def build_lexicon():
    print("\n=== Building 48-Term Hebrew & Greek Theological Lexicon (orig_lexicon.json) ===")
    # Pre-load xref degree for picking iconic sample verses
    xref_deg = {}
    for b_idx in range(66):
        xd = read_json(os.path.join(XREF_DIR, f"book_{b_idx:02d}.json"))
        for cv, links in xd.items():
            c_num, v_num = map(int, cv.split(":"))
            xref_deg[(b_idx, c_num, v_num)] = len(links) + (links[0][3] if links else 0)

    # Pre-tokenize orig_he_grc.json into folded word sets per verse
    folded_verses = [[[] for _ in ORIG[b]] for b in range(66)]
    for b in range(66):
        for ci, ch in enumerate(ORIG[b]):
            folded_ch = []
            for vtxt in ch:
                f = fold_orig(vtxt)
                # Split on whitespace and Hebrew maqaf (־ \u05BE) / punctuation
                toks = set(re.findall(r"[\u05d0-\u05ea\u0370-\u03ff]+", f))
                folded_ch.append(toks)
            folded_verses[b][ci] = folded_ch

    lex_out = []
    for strong, test, lemma, translit, roots, g_pl, g_en, d_pl, d_en in LEXICON_RAW:
        f_roots = [fold_orig(r) for r in roots]
        b_range = range(0, 39) if test == "OT" else range(39, 66)
        total_verses = 0
        cands = []
        for b in b_range:
            for ci, ch_toks in enumerate(folded_verses[b]):
                for vi, toks in enumerate(ch_toks):
                    if any(r in toks for r in f_roots):
                        total_verses += 1
                        cands.append((xref_deg.get((b, ci + 1, vi + 1), 0), b, ci + 1, vi + 1))
        assert total_verses > 0, f"Zero matches in orig_he_grc.json for {strong} ({translit}): {f_roots}"
        cands.sort(key=lambda x: x[0], reverse=True)
        samples, used_b = [], set()
        for _, b, c, v in cands:
            if b not in used_b:
                samples.append([b, c, v])
                used_b.add(b)
            if len(samples) == 4:
                break
        if len(samples) < 4:
            seen = {tuple(x) for x in samples}
            for _, b, c, v in cands:
                if (b, c, v) not in seen:
                    samples.append([b, c, v])
                    seen.add((b, c, v))
                if len(samples) == 4:
                    break
        samples.sort()
        lex_out.append({
            "strong": strong,
            "testament": test,
            "lemma": lemma,
            "translit": translit,
            "roots": f_roots,
            "gloss_pl": g_pl,
            "gloss_en": g_en,
            "desc_pl": d_pl,
            "desc_en": d_en,
            "verses_count": total_verses,
            "sample_refs": samples,
        })
        print(f"  {strong:6s} | {translit:22s} | verses={total_verses:5,d} | samples={samples[:2]}")

    p = os.path.join(WEB_DATA, "orig_lexicon.json")
    sz = atomic_write_json(p, {"terms": lex_out})
    print(f"  Exported {p} ({sz:,} bytes, {len(lex_out)} terms verified)")


if __name__ == "__main__":
    build_book_guides()
    build_lexicon()
