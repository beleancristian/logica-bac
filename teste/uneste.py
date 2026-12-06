# Pune fișiere teste/_cN.json (cu cheile "r" și "q" pe lecții) în date/exemple.json și date/intrebari.json; după unire, fișierele _c se pot șterge.
import json, os, glob
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
def load(n):
    p = os.path.join(root, "date", n); return json.load(open(p, encoding="utf8")) if os.path.exists(p) else {}
R, Q = load("exemple.json"), load("intrebari.json")
for f in sorted(glob.glob(os.path.join(here, "_c*.json"))):
    d = json.load(open(f, encoding="utf8")); R.update(d.get("r", {})); Q.update(d.get("q", {}))
    print(os.path.basename(f), len(d.get("r", {})), "lecții cu exemple,", len(d.get("q", {})), "cu întrebări")
json.dump(dict(sorted(R.items())), open(os.path.join(root, "date", "exemple.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
json.dump(dict(sorted(Q.items())), open(os.path.join(root, "date", "intrebari.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
