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
    # Open-licensed Bible JSON sources (filenames match analyze_all.py)
    base_tb = "https://raw.githubusercontent.com/thiagobodruk/bible/master/json"
    base_gb = "https://api.getbible.net/v2"
    candidates = {
        "en_kjv": [f"{base_tb}/en_kjv.json"],
        "en_bbe": [f"{base_tb}/en_bbe.json"],
        "en_ylt98": [f"{base_gb}/ylt.json"],
        "en_web": [f"{base_gb}/web.json"],
        "en_asv": [f"{base_gb}/asv.json"],
        "de_sch1951": [f"{base_tb}/de_schlachter.json"],
        "es_rvr1960": [f"{base_tb}/es_rvr.json"],
        "fr_apee": [f"{base_tb}/fr_apee.json"],
        "it_irb20": [f"{base_gb}/riveduta.json"],
        "pt_nvi": [f"{base_tb}/pt_nvi.json"],
        "cs_bkr": [f"{base_gb}/bkr.json"],
        "la_vulg": [f"{base_gb}/vulgate.json"],
        "el_fpb": [f"{base_tb}/el_greek.json"],
        "he_wlc": [f"{base_gb}/wlc.json"],
        "grc_grctr": [f"{base_gb}/textusreceptus.json"],
    }
    for code, urls in candidates.items():
        dest = os.path.join(BIBLES_DIR, f"{code}.json")
        for u in urls:
            if download_file(u, dest):
                break

    # Polish Bible (Uwspółcześniona Biblia Gdańska / Biblia Gdańska)
    pl_dest = os.path.join(BIBLES_DIR, "pl_bg.json")
    pl_urls = [
        f"{base_tb}/pl_ubg.json",
        "https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/PolBG.json",
        "https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/PolUGd.json",
        f"{base_gb}/pbg.json",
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
