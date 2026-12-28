import os
import zipfile
import io
import json
import requests

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
BIBLES_DIR = os.path.join(DATA_DIR, "bibles")
BOOKS_DIR = os.path.join(DATA_DIR, "books")
os.makedirs(BIBLES_DIR, exist_ok=True)
os.makedirs(BOOKS_DIR, exist_ok=True)

HEADERS = {"User-Agent": "BibliaGraphAnalyzer/1.0 (Educational Research)"}


def download_file(url: str, dest: str, timeout: int = 45) -> bool:
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        print(f"[SKIP] Already exists: {dest}")
        return True
    print(f"[GET]  {url} -> {dest}")
    try:
        r = requests.get(url, headers=HEADERS, timeout=timeout)
        r.raise_for_status()
        with open(dest, "wb") as f:
            f.write(r.content)
        print(f"       OK ({len(r.content):,} bytes)")
        return True
    except Exception as e:
        print(f"       ERR: {e}")
        return False


def download_cross_references():
    dest_txt = os.path.join(DATA_DIR, "cross_references.txt")
    if os.path.exists(dest_txt) and os.path.getsize(dest_txt) > 100000:
        print(f"[SKIP] Already exists: {dest_txt}")
        return True
    url = "https://a.openbible.info/data/cross-references.zip"
    print(f"[GET]  {url}")
    try:
        r = requests.get(url, headers=HEADERS, timeout=45)
        r.raise_for_status()
        with zipfile.ZipFile(io.BytesIO(r.content)) as zf:
            for name in zf.namelist():
                if name.endswith(".txt"):
                    with open(dest_txt, "wb") as f:
                        f.write(zf.read(name))
                    print(f"       Extracted {name} -> {dest_txt} ({os.path.getsize(dest_txt):,} bytes)")
                    return True
    except Exception as e:
        print(f"       ERR: {e}")
    return False


def download_bibles():
    # First check what JSON files exist in thiagobodruk/bible
    base = "https://raw.githubusercontent.com/thiagobodruk/bible/master/json"
    candidates = {
        "en_kjv": [f"{base}/en_kjv.json"],
        "en_bbe": [f"{base}/en_bbe.json"],
        "de_schlachter": [f"{base}/de_schlachter.json"],
        "es_rvr": [f"{base}/es_rvr.json"],
        "fr_apee": [f"{base}/fr_apee.json"],
        "ru_synodal": [f"{base}/ru_synodal.json"],
        "el_greek": [f"{base}/el_greek.json"],
        "pt_nvi": [f"{base}/pt_nvi.json"],
    }
    for code, urls in candidates.items():
        dest = os.path.join(BIBLES_DIR, f"{code}.json")
        for u in urls:
            if download_file(u, dest):
                break

    # Polish Bible: try multiple public domain / open JSON sources (UBG / Biblia Gdanska)
    pl_dest = os.path.join(BIBLES_DIR, "pl_bg.json")
    pl_urls = [
        f"{base}/pl_ubg.json",
        "https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/PolBG.json",
        "https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/PolUGd.json",
        "https://api.getbible.net/v2/pbg.json",
    ]
    for u in pl_urls:
        if download_file(u, pl_dest):
            break


def download_benchmark_books():
    books = {
        "war_and_peace": "https://www.gutenberg.org/cache/epub/2600/pg2600.txt",
        "iliad": "https://www.gutenberg.org/cache/epub/2199/pg2199.txt",
        "odyssey": "https://www.gutenberg.org/cache/epub/1727/pg1727.txt",
        "shakespeare": "https://www.gutenberg.org/cache/epub/100/pg100.txt",
        "divine_comedy": "https://www.gutenberg.org/cache/epub/8800/pg8800.txt",
        "quran_rodwell": "https://www.gutenberg.org/cache/epub/7440/pg7440.txt",
        # Control group: different authors across eras (Plato, Marcus Aurelius, Darwin, Austen)
        "ctrl_plato_republic": "https://www.gutenberg.org/cache/epub/1497/pg1497.txt",
        "ctrl_marcus_aurelius": "https://www.gutenberg.org/cache/epub/2680/pg2680.txt",
        "ctrl_origin_species": "https://www.gutenberg.org/cache/epub/1228/pg1228.txt",
        "ctrl_pride_prejudice": "https://www.gutenberg.org/cache/epub/1342/pg1342.txt",
    }
    for name, url in books.items():
        dest = os.path.join(BOOKS_DIR, f"{name}.txt")
        download_file(url, dest)


if __name__ == "__main__":
    print("=== Downloading Cross-References ===")
    download_cross_references()
    print("\n=== Downloading Multilingual Bibles ===")
    download_bibles()
    print("\n=== Downloading Benchmark Books ===")
    download_benchmark_books()
    print("\nDone!")
