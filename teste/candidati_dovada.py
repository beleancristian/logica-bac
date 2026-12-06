# Pentru fiecare intrebare din QUIZ, propozitiile din lectie cele mai apropiate de raspuns (de ales de mana).
import json, os, re, subprocess, html
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
app = open(os.path.join(root, "js", "app.js"), encoding="utf8").read()
a = app.index("var QUIZ="); b = app.index("};\neach(document.querySelectorAll(\"[data-quiz]\")", a) + 2
js = app[a:b] + "\nconsole.log(JSON.stringify(QUIZ));"
Q = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, encoding="utf8").stdout)

def lessons():
    out = {}
    for n in range(1, 7):
        s = open(os.path.join(root, "continut", f"cap{n}.html"), encoding="utf8").read()
        for m in re.finditer(r'<article class="lesson" id="(c\dl\d)">(.*?)</article>', s, re.S):
            out[m.group(1)] = m.group(2)
    return out

def sentences(h):
    h = re.sub(r'<div class="quiz".*', "", h, flags=re.S)
    res = []
    for m in re.finditer(r"<(p|li|td|dd)\b[^>]*>(.*?)</\1>", h, re.S):
        t = html.unescape(re.sub(r"<[^>]+>", "", m.group(2))).strip()
        t = re.sub(r"\s+", " ", t)
        for s in re.split(r"(?<=[.!?:])\s+(?=[A-ZĂÂÎȘȚ„])", t):
            if len(s) > 25: res.append(s)
    return res

W = lambda s: set(w for w in re.findall(r"[a-zăâîșț]{4,}", s.lower()))
L = lessons(); out = {}
for k, items in Q.items():
    ss = sentences(L.get(k, ""))
    for i, it in enumerate(items):
        key = W(it["q"]) | W(it["o"][it["a"]]) | W(it["e"])
        sc = sorted(ss, key=lambda s: -len(W(s) & key))
        out[f"{k}.{i}"] = {"q": it["q"], "r": it["o"][it["a"]], "c": sc[:3]}
json.dump(out, open(os.path.join(here, "_candidati.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
for k, v in out.items():
    print(k, "|", v["q"][:70], "=>", v["r"][:40]); [print("   ", j, c[:170]) for j, c in enumerate(v["c"])]
