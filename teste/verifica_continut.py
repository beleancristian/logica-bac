# Verifică exemplele și întrebările noi (date/exemple.json, date/intrebari.json) față de lecții.
#   python -X utf8 teste/verifica_continut.py          verificare
#   python -X utf8 teste/verifica_continut.py text 3   scrie textul simplu al lecțiilor din capitolul 3 în teste/_text.txt
import json, os, re, sys, html, subprocess
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
def lessons():
    out = {}
    for n in range(1, 7):
        s = open(os.path.join(root, "continut", f"cap{n}.html"), encoding="utf8").read()
        for m in re.finditer(r'<article class="lesson" id="(c\dl\d)">(.*?)</article>', s, re.S):
            t = re.sub(r'<div class="quiz".*', "", m.group(2), flags=re.S)
            t = html.unescape(re.sub(r"<[^>]+>", " ", t)); out[m.group(1)] = re.sub(r"\s+", " ", t).strip()
    return out
L = lessons()
if len(sys.argv) > 2 and sys.argv[1] == "text":
    c = sys.argv[2]; ex = json.load(open(os.path.join(root, "date", "lectii-extra.json"), encoding="utf8"))
    with open(os.path.join(here, "_text.txt"), "w", encoding="utf8") as f:
        for k, v in L.items():
            if k[1] == c: f.write(f"=== {k}\n{v}\n--- exemplul existent: {ex.get(k,{}).get('r',{}).get('t','')}: {ex.get(k,{}).get('r',{}).get('x','')}\n\n")
    print("scris teste/_text.txt"); sys.exit()
nsp = lambda s: re.sub(r"\s+", "", s or "")
app = open(os.path.join(root, "js", "app.js"), encoding="utf8").read()
a = app.index("var QUIZ="); b = app.index("};\nvar QMORE", a) + 2
Q = json.loads(subprocess.run(["node", "-e", app[a:b] + "\nconsole.log(JSON.stringify(QUIZ));"], capture_output=True, text=True, encoding="utf8").stdout)
QM = json.load(open(os.path.join(root, "date", "intrebari.json"), encoding="utf8")) if os.path.exists(os.path.join(root, "date", "intrebari.json")) else {}
RM = json.load(open(os.path.join(root, "date", "exemple.json"), encoding="utf8")) if os.path.exists(os.path.join(root, "date", "exemple.json")) else {}
bad = []; tot_q = tot_r = 0
for k in L:
    qs = Q.get(k, []) + QM.get(k, []); rs = RM.get(k, [])
    tot_q += len(QM.get(k, [])); tot_r += len(rs)
    seen = set(strip := [x["q"] for x in qs])
    if len(seen) != len(qs): bad.append(f"{k}: întrebări dublate")
    for i, x in enumerate(QM.get(k, [])):
        w = f"{k} întrebarea nouă {i+1}"
        if not (3 <= len(x.get("o", [])) <= 4): bad.append(w + ": nu are 3-4 variante")
        if len(set(x["o"])) != len(x["o"]): bad.append(w + ": variante dublate")
        if not isinstance(x.get("a"), int) or not 0 <= x["a"] < len(x["o"]): bad.append(w + ": răspuns în afara variantelor")
        if not x.get("e"): bad.append(w + ": fără explicație")
        if nsp(x.get("p")) not in nsp(L[k]): bad.append(w + ": propoziția-dovadă nu e în lecție: " + str(x.get("p"))[:60])
        for f in (x["q"], x["e"], *x["o"]):
            if "—" in f or "–" in f: bad.append(w + ": linie lungă")
    ts = [r["t"] for r in rs]
    if len(set(ts)) != len(ts): bad.append(f"{k}: titluri de exemple dublate")
    for j, r in enumerate(rs):
        if not r.get("t") or not r.get("x"): bad.append(f"{k} exemplul {j+1}: gol")
        if "—" in r["x"] or "–" in r["x"]: bad.append(f"{k} exemplul {j+1}: linie lungă")
    if QM.get(k) and len(qs) < 10: bad.append(f"{k}: doar {len(qs)} întrebări")
    if rs and len(rs) + 1 < 10: bad.append(f"{k}: doar {len(rs)+1} exemple")
print("întrebări noi:", tot_q, "exemple noi:", tot_r, "probleme:", len(bad))
for x in bad: print(" ", x)
