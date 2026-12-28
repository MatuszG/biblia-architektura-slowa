"""
Download all extra-canonical texts used by scripts/analyze_canon_test.py:
  1. KJV Apocrypha (7 Deuterocanonical OT books)
  2. 1 Book of Enoch (R.H. Charles translation, Project Gutenberg)
  3. 4 Orthodox Apostolic Fathers (Early Christian Writings control group)
  4. 7 Rejected Gnostic & Apocryphal NT Gospels (Gnosis Archive)
"""
import os
import re
import html
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APO_DIR = os.path.join(ROOT, "data", "apocrypha")
os.makedirs(APO_DIR, exist_ok=True)

HEADERS = {"User-Agent": "BibliaGraphAnalyzer/1.0 (Educational Research)"}


def get_raw(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        print(f"[SKIP] {dest}")
        return True
    print(f"[GET]  {url}")
    try:
        r = requests.get(url, headers=HEADERS, timeout=45)
        r.raise_for_status()
        with open(dest, "wb") as f:
            f.write(r.content)
        print(f"       OK ({len(r.content):,} bytes)")
        return True
    except Exception as e:
        print(f"       ERR: {e}")
        return False


def get_html_as_text(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        print(f"[SKIP] {dest}")
        return True
    print(f"[GET]  {url}")
    try:
        r = requests.get(url, headers=HEADERS, timeout=45)
        r.raise_for_status()
        txt = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", r.text, flags=re.I | re.S)
        txt = re.sub(r"<[^>]+>", "\n", txt)
        txt = html.unescape(txt)
        txt = re.sub(r"\n{3,}", "\n\n", txt).strip()
        with open(dest, "w", encoding="utf-8") as f:
            f.write(txt)
        print(f"       OK ({len(txt):,} chars)")
        return True
    except Exception as e:
        print(f"       ERR: {e}")
        return False


if __name__ == "__main__":
    # 1. KJV with Deuterocanonicals / OT Apocrypha
    get_raw(
        "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjva.json",
        os.path.join(APO_DIR, "en_kjva.json"),
    )

    # 2. 1 Book of Enoch (R.H. Charles, Project Gutenberg)
    get_raw(
        "https://www.gutenberg.org/files/77935/77935-0.txt",
        os.path.join(APO_DIR, "book_of_enoch.txt"),
    )

    # 3. Orthodox Apostolic Fathers (control group, Early Christian Writings)
    fathers = {
        "didache.txt": "https://www.earlychristianwritings.com/text/didache-roberts.html",
        "first_clement.txt": "https://www.earlychristianwritings.com/text/1clement-roberts.html",
        "epistle_barnabas.txt": "https://www.earlychristianwritings.com/text/barnabas-roberts.html",
        "ignatius_romans.txt": "https://www.earlychristianwritings.com/text/ignatius-romans-roberts.html",
    }
    for fname, url in fathers.items():
        get_html_as_text(url, os.path.join(APO_DIR, fname))

    # 4. Rejected Gnostic & Apocryphal NT Gospels (Gnosis Archive)
    gnostic = {
        "gospel_of_thomas.txt": "https://www.gnosis.org/naghamm/gthlamb.html",
        "gospel_of_philip.txt": "https://www.gnosis.org/naghamm/gop.html",
        "gospel_of_truth.txt": "https://www.gnosis.org/naghamm/got.html",
        "gospel_of_mary.txt": "https://www.gnosis.org/library/marygosp.htm",
        "apocryphon_of_john.txt": "https://www.gnosis.org/naghamm/apocjn.html",
        "infancy_thomas.txt": "https://www.gnosis.org/library/inftoma.htm",
        "gospel_of_peter.txt": "https://www.gnosis.org/library/gospete.htm",
    }
    for fname, url in gnostic.items():
        get_html_as_text(url, os.path.join(APO_DIR, fname))
