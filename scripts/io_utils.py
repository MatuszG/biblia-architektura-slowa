"""Shared safe JSON I/O and data-versioning helpers for scripts/."""
import hashlib
import json
import os
import tempfile


def read_json(path):
    """Read a UTF-8 (with optional BOM) JSON file safely closing the descriptor."""
    with open(path, "r", encoding="utf-8-sig") as f:
        return json.load(f)


def atomic_write_json(path, data, indent=None):
    """Write JSON atomically via temp file in the target directory + os.replace."""
    target_dir = os.path.dirname(os.path.abspath(path))
    os.makedirs(target_dir, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=".tmp_", suffix=".json", dir=target_dir)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            if indent is not None:
                json.dump(data, f, ensure_ascii=False, indent=indent)
            else:
                json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        os.replace(tmp_path, path)
    except Exception:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass
        raise
    return os.path.getsize(path)


def compute_data_version(web_data_dir):
    """Return a deterministic 10-char SHA-256 fingerprint across exported JSON datasets."""
    h = hashlib.sha256()
    candidates = []
    for name in sorted(os.listdir(web_data_dir)):
        if name.endswith(".json") and name != "bible_graph.json":
            candidates.append(os.path.join(web_data_dir, name))
    bibles_dir = os.path.join(web_data_dir, "bibles")
    if os.path.isdir(bibles_dir):
        for name in sorted(os.listdir(bibles_dir)):
            if name.endswith(".json"):
                candidates.append(os.path.join(bibles_dir, name))
    for p in candidates:
        rel = os.path.relpath(p, web_data_dir).replace("\\", "/")
        st = os.stat(p)
        h.update(f"{rel}:{st.st_size}:".encode("utf-8"))
        with open(p, "rb") as f:
            h.update(f.read(4096))
    return h.hexdigest()[:10]
