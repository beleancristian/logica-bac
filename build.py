# Asambleaza cartea de logica.
# Rulare (din acest folder): python -X utf8 build.py
# Iese: dist/index.html + dist/imagini/ si dist/logica-9.html (aceeasi pagina, pentru artifact)
import os, re, shutil
here = os.path.dirname(os.path.abspath(__file__))
def r(n):
    with open(os.path.join(here, n), encoding="utf8") as f:
        return f.read()

IMGDIR = os.path.join(here, "imagini")
DIST = os.path.join(here, "dist")

def img_file(name):
    for ext in (".webp", ".jpg", ".png"):
        if os.path.exists(os.path.join(IMGDIR, name + ext)):
            return name + ext
    return None

def hero(name):
    f = img_file(name)
    return f'<figure class="hero-img"><img src="imagini/{f}" alt="" width="1536" height="1024"></figure>' if f else ""

def thumb(name):
    f = img_file(name)
    return f'<img src="imagini/{f}" alt="" loading="lazy" width="768" height="512">' if f else ""

CAPS = [
    (1, "cap1-termeni", "q1,euler,relprop,relname,intext,tterm,tdef,tclass,princ", "<b>La bac:</b> un sfert din puncte. Euler cu 5 termeni și definiția greșită apar la fiecare variantă."),
    (2, "cap2-propozitii", "q2,tip,predsubj,dist,constr,val", "<b>La bac:</b> 16% din puncte. Pătratul logic, cu patru propoziții de construit, apare la fiecare variantă."),
    (3, "cap3-inferente", "q3,conv,obv,compus,elevi,infval,notiuni", "<b>La bac:</b> un sfert din puncte. Conversa, obversa, operațiile compuse și raționamentele celor doi elevi apar la fiecare variantă. Contrapoziția nu s-a cerut între 2015 și 2026."),
    (4, "cap4-silogism", "q4,sylbuild,sylvalid,sylaf,sylform,sylconcl", "<b>La bac:</b> un sfert din puncte, aproape tot Subiectul al III-lea. Schemele, Venn și silogismul pentru o concluzie dată apar la fiecare variantă."),
    (5, "cap5-inductie", "q5,ind,mill", "<b>La bac:</b> sub 3% din puncte, doar grile despre inducția completă și incompletă. Metodele lui Mill și analogia nu s-au cerut între 2015 și 2026."),
    (6, "cap6-argumentare", "q6,fall,demo,argroles", "<b>La bac:</b> sub 3% din puncte, doar grile despre demonstrație. Erorile de argumentare nu mai apar din 2019."),
]

def chapter(n, img, gen, note):
    s = r(f"continut/cap{n}.html")
    a = s.index('<section class="chap-head">')
    b = s.index("</section>", a)
    head = s[a + len('<section class="chap-head">'):b]
    m = re.search(r'<div class="(widget|square-box)"', head)
    assert m, f"cap{n}: nu gasesc desenul interactiv"
    intro, widget = head[:m.start()], head[m.start():]
    rest = s[b + len("</section>"):]
    prev = f'<a href="#cap{n-1}">← Capitolul {n-1}</a>' if n > 1 else '<a href="#acasa">← Cuprins</a>'
    nxt = f'<a href="#cap{n+1}">Capitolul {n+1} →</a>' if n < 6 else '<a href="#bac">Exersează pentru bac →</a>'
    return f'''  <main class="view" id="v-cap{n}" hidden>
    <section class="band"><div class="in"><div class="bignum">{n}</div>{intro}<p class="bacnote">{note}</p>{hero(img)}</div></section>
    <div class="in">
      <div class="lift">{widget}</div>
{rest}
      <section class="bac"><div class="eyebrow">Exersează capitolul {n}</div><div class="gen" data-gen="{gen}"></div></section>
      <nav class="pager">{prev}{nxt}</nav>
    </div>
  </main>
'''

def extra_js():
    import json as _j
    e = r("js/extra.js")
    gp, lp = os.path.join(here, "date", "glosar.json"), os.path.join(here, "date", "lectii-extra.json")
    if os.path.exists(gp):
        e = e.replace("/*GLOSAR*/[]", _j.dumps(_j.load(open(gp, encoding="utf8")), ensure_ascii=False))
    ep = os.path.join(here, "date", "exemple.json")
    e = e.replace("/*RMORE*/{}", _j.dumps(_j.load(open(ep, encoding="utf8")) if os.path.exists(ep) else {}, ensure_ascii=False))
    if os.path.exists(lp):
        e = e.replace("/*LEXTRA*/{}", _j.dumps(_j.load(open(lp, encoding="utf8")), ensure_ascii=False))
    return e

# harta bacului: cerintele din inventar grupate pe teme, fiecare tema legata de lectia ei
TEME = [  # (inceputul tipului din inventar, numele temei, lectia)
    ("Euler cu 4-5", "Diagrame Euler cu 4-5 termeni", "c1l4"),
    ("grilă: raportul logic dintre doi", "Raporturile dintre termeni (grilă)", "c1l4"),
    ("grilă: tipul termenului", "Tipurile de termeni (grilă)", "c1l3"),
    ("definiție:", "Definiția: regula încălcată și definiții greșite", "c1l5"),
    ("grilă: regula/structura/corectitudinea clasificării", "Clasificarea (grilă)", "c1l6"),
    ("grilă: variația intensiunii", "Intensiune și extensiune (grilă)", "c1l2"),
    ("grilă: definiția intensiunii", "Intensiune și extensiune (grilă)", "c1l2"),
    ("grilă: serie de termeni", "Intensiune și extensiune (grilă)", "c1l2"),
    ("construiește propoziții pe pătrat", "Propoziții construite pe pătratul logic", "c2l5"),
    ("grilă: raportul logic dintre propoziții", "Pătratul logic (grilă)", "c2l4"),
    ("grilă: tipul propoziției", "Tipul propoziției: A, E, I, O", "c2l2"),
    ("grilă: formula propoziției", "Tipul propoziției: A, E, I, O", "c2l2"),
    ("formula propoziției categorice date", "Tipul propoziției: A, E, I, O", "c2l2"),
    ("reprezintă o propoziție categorică prin diagrame Euler", "Tipul propoziției: A, E, I, O", "c2l2"),
    ("grilă: predicatul logic", "Subiect, predicat, cuantor (grilă)", "c2l1"),
    ("grilă: subiectul logic", "Subiect, predicat, cuantor (grilă)", "c2l1"),
    ("grilă: cuantorul", "Subiect, predicat, cuantor (grilă)", "c2l1"),
    ("conversiunea/obversiunea unor propoziții date", "Conversa și obversa unor propoziții date", "c3l2"),
    ("grilă: conversiunea/obversiunea", "Conversa și obversa unor propoziții date", "c3l2"),
    ("operații compuse", "Operații compuse: obversa conversei și celelalte", "c3l5"),
    ("formalizează raționamentele a doi elevi", "Raționamentele celor doi elevi", "c3l6"),
    ("explică (in)corectitudinea", "Raționamentele celor doi elevi", "c3l6"),
    ("precizează corectitudinea", "Raționamentele celor doi elevi", "c3l6"),
    ("grilă: clasifică un raționament", "Ce e un raționament (grilă)", "c3l1"),
    ("grilă: noțiuni generale despre raționament", "Ce e un raționament (grilă)", "c3l1"),
    ("verifică validitatea modurilor silogistice prin diagrame Venn", "Validitatea prin diagrame Venn", "c4l4"),
    ("construiește silogism valid care justifică", "Silogism pentru o concluzie dată", "c4l5"),
    ("schemele de inferență", "Schemele modurilor și silogismul pe o schemă", "c4l2"),
    ("scrie schemele de inferență", "Schemele modurilor și silogismul pe o schemă", "c4l2"),
    ("construiește un silogism în limbaj natural pe o schemă", "Schemele modurilor și silogismul pe o schemă", "c4l2"),
    ("silogism dat:", "Silogism dat: termeni, premise, distribuire", "c4l1"),
    ("grilă: identifică concluzia", "Silogism dat: termeni, premise, distribuire", "c4l1"),
    ("grilă: inducția", "Inducția completă și incompletă (grilă)", "c5l1"),
    ("grilă: demonstrația", "Demonstrația (grilă)", "c6l2"),
    ("grilă: sofism", "Erorile de argumentare (grilă)", "c6l3"),
]
NICIODATA = [("contrapoziția", "c3l4"), ("metodele lui Mill", "c5l2"), ("analogia", "c5l3")]

def bacmap():
    import json as _j
    inv = _j.load(open(os.path.join(here, "date", "subiecte-inventar.json"), encoding="utf8"))
    years = sorted({x["an"] for x in inv})
    nv = {y: len({(x["sesiune"], x["varianta"]) for x in inv if x["an"] == y}) for y in years}
    th = {}
    for x in inv:
        m = [t for t in TEME if x["tip"].startswith(t[0])]
        assert m, "tip fara tema: " + x["tip"]
        name, les = m[0][1], m[0][2]
        t = th.setdefault(name, {"n": name, "les": les, "cap": int(les[1]), "p": {}})
        t["p"][x["an"]] = t["p"].get(x["an"], 0) + x["puncte"]
    assert sum(sum(t["p"].values()) for t in th.values()) == sum(x["puncte"] for x in inv)
    return {"years": years, "nv": nv, "themes": list(th.values()), "never": [{"n": n, "les": l} for n, l in NICIODATA]}

def gmore():
    import json as _j
    gp = os.path.join(here, "date", "grile.json")
    return _j.dumps(_j.load(open(gp, encoding="utf8")) if os.path.exists(gp) else {}, ensure_ascii=False)

def qmore():
    import json as _j
    qp = os.path.join(here, "date", "intrebari.json")
    return _j.dumps(_j.load(open(qp, encoding="utf8")) if os.path.exists(qp) else {}, ensure_ascii=False)

def lvoice():
    # fiecare lecție cu imagini/<id>.mp3 primește playerul, cu durata; <id>-v1.mp3 e varianta veche, pentru comparație
    import json as _j, subprocess as _sp
    v = {}
    for fn in sorted(os.listdir(IMGDIR)):
        m = re.match(r"^(c[1-6]l[1-9])\.mp3$", fn)
        if not m:
            continue
        d = float(_sp.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(IMGDIR, fn)]))
        e = {"f": "imagini/" + fn, "d": "%d:%02d" % (int(d) // 60, int(d) % 60)}
        if os.path.exists(os.path.join(IMGDIR, m.group(1) + "-v1.mp3")):
            e["old"] = "imagini/" + m.group(1) + "-v1.mp3"
        v[m.group(1)] = e
    return _j.dumps(v, ensure_ascii=False)

def extra_more():
    import json as _j
    return r("js/extra2.js") + "\n" + r("js/viz.js") + "\n" + r("js/viz2.js") + "\n" + r("js/figs.js") + "\n" + r("js/extra3.js").replace("/*BACMAP*/{}", _j.dumps(bacmap(), ensure_ascii=False), 1) + "\n" + r("js/test2.js") + "\n" + r("js/test10.js") + "\n" + r("js/extra4.js").replace("/*LVOICE*/{}", lvoice(), 1)

out = r("continut/shell.html")
sub_view = r("continut/subiecte.html").replace("{{VARIANTE}}", r("continut/variante.html")) if os.path.exists(os.path.join(here, "continut", "subiecte.html")) else ""
sub_card = r("continut/subiecte-card.html") if os.path.exists(os.path.join(here, "continut", "subiecte-card.html")) else ""
parts = {
    "{{CSS}}": r("css/style.css") + r("css/extra.css") + r("css/design.css") + r("css/extra2.css") + r("css/viz.css") + r("css/figs.css") + r("css/extra4.css"),
    "{{CHAPTERS}}": "".join(chapter(*c) for c in CAPS),
    "{{SUBIECTE_VIEW}}": sub_view,
    "{{SUBIECTE_CARD}}": sub_card,
    "{{JS}}": r("js/app.js").replace("/*QMORE*/{}", qmore(), 1).replace("/*GMORE*/{}", gmore(), 1).replace("var GENKEYS=Object.keys(GEN);", r("js/gen-bac.js") + "\nvar GENKEYS=Object.keys(GEN);", 1).replace("/* ================= navigare ================= */", r("js/sim.js") + "\n" + extra_js() + "\n" + extra_more() + "\n/*================= navigare ================= */", 1),
}
for k, v in parts.items():
    assert k in out, k
    out = out.replace(k, v)
out = re.sub(r"\{\{IMG:([\w-]+)\}\}", lambda m: hero(m.group(1)), out)
out = re.sub(r"\{\{THUMB:([\w-]+)\}\}", lambda m: thumb(m.group(1)), out)
assert "{{" not in out, re.findall(r"\{\{[^}]*\}\}", out)

os.makedirs(os.path.join(DIST, "imagini"), exist_ok=True)
with open(os.path.join(DIST, "index.html"), "w", encoding="utf8") as f:
    f.write(out)
if os.path.isdir(IMGDIR):
    for fn in os.listdir(IMGDIR):
        if fn.lower().endswith((".webp", ".jpg", ".png", ".mp3")):
            shutil.copy(os.path.join(IMGDIR, fn), os.path.join(DIST, "imagini", fn))
SUBSRC = os.path.join(here, "subiecte-bac")  # optional: the past papers as PDF
os.makedirs(os.path.join(DIST, "subiecte"), exist_ok=True)
for fn in (os.listdir(SUBSRC) if os.path.isdir(SUBSRC) else []):
    if fn.lower().endswith(".pdf"):
        shutil.copy(os.path.join(SUBSRC, fn), os.path.join(DIST, "subiecte", fn))

# lucrul fara internet: sw.js cu versiunea paginii
import hashlib
ver = hashlib.sha1(out.encode("utf8")).hexdigest()[:10]
imgs = ["imagini/" + f for f in sorted(os.listdir(os.path.join(DIST, "imagini"))) if f.endswith(".webp")]
sw = r("js/sw-sablon.js").replace("__VER__", ver).replace("__IMGS__", ", ".join('"' + x + '"' for x in imgs))
with open(os.path.join(DIST, "sw.js"), "w", encoding="utf8") as f:
    f.write(sw)
import json as _jm
_jm.dump({"name": "Logică, clasa a IX-a", "short_name": "Logică", "start_url": "./", "scope": "./", "display": "standalone",
          "background_color": "#101419", "theme_color": "#101419", "lang": "ro",
          "icons": [{"src": "imagini/icon-192.png", "sizes": "192x192", "type": "image/png"},
                    {"src": "imagini/icon-512.png", "sizes": "512x512", "type": "image/png"},
                    {"src": "imagini/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
         open(os.path.join(DIST, "manifest.webmanifest"), "w", encoding="utf8"), ensure_ascii=False)
with open(os.path.join(DIST, "logica-9.html"), "w", encoding="utf8") as f:
    f.write(out)
print("scris dist/index.html", len(out.encode("utf8")), "octeti; imagini:", sorted(os.listdir(os.path.join(DIST, "imagini"))))
