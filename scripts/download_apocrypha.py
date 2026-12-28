import os
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APO_DIR = os.path.join(ROOT, "data", "apocrypha")
os.makedirs(APO_DIR, exist_ok=True)

HEADERS = {"User-Agent": "BibliaGraphAnalyzer/1.0 (Educational Research)"}


def get(url, dest):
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


if __name__ == "__main__":
    # 1. KJV with Deuterocanonicals / OT Apocrypha (exact same KJV translation!)
    get("https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjva.json",
        os.path.join(APO_DIR, "en_kjva.json"))

    # 2. Book of Enoch (Project Gutenberg R.H. Charles)
    get("https://www.gutenberg.org/files/77935/77935-0.txt",
        os.path.join(APO_DIR, "book_of_enoch.txt"))

    # 3. Gnostic / Nag Hammadi texts (Gospel of Thomas, Nag Hammadi library, etc.)
    base_nh = "https://raw.githubusercontent.com/No-Limits-Beyond-Imaginations/NEXT_SESSION/main/bible-analysis"
    for fname in ["thomas.txt", "nag_hammadi.txt", "enoch.txt", "hermetica.txt"]:
        get(f"{base_nh}/{fname}", os.path.join(APO_DIR, fname))

    # 4. Also check Project Gutenberg Apocryphal Gospels / Lost Books / Ante-Nicene
    # PG #6301 / #56456 / #124 (KJV Apocrypha) / #32645 (Gospel of Barnabas) / #6160
    pg_extras = {
        "pg_apocrypha_kjv.txt": "https://www.gutenberg.org/cache/epub/124/pg124.txt",
        "pg_gospel_barnabas.txt": "https://www.gutenberg.org/cache/epub/32645/pg32645.txt",
        "pg_apocryphal_nt_hone.txt": "https://www.gutenberg.org/cache/epub/66549/pg66549.txt",
    }
    for name, url in pg_extras.items():
        get(url, os.path.join(APO_DIR, name))
