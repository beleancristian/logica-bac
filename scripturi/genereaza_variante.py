# genereaza subiecte.html din lista de variante (rulat o data; pagina se poate apoi edita de mana)
P=[(2015,"iulie","09"),(2015,"august","02"),(2016,"iulie","10"),(2018,"august","01"),(2019,"iulie","04"),(2019,"august","02"),
(2020,"","02"),(2020,"","05"),(2020,"","06"),(2021,"","01"),(2021,"","04"),(2022,"","04"),(2022,"","05"),(2023,"","05"),(2023,"","07"),
(2024,"sesiunea specială","04"),(2024,"iulie","03"),(2024,"august","08"),(2025,"sesiunea specială","06"),(2025,"iunie","01"),(2025,"august","04"),
(2026,"sesiunea specială","04"),(2026,"iunie-iulie","03"),(2026,"rezervă iunie","05"),(2026,"august","01")]
rows=[]
for y,s,v in reversed(P):
    if y in (2020,2021,2022,2023):
        links=f'<a href="subiecte/edu_E_d_logica_{y}_{v}_LRO.pdf">subiect și barem</a>'
        sub=bar=f"subiecte/edu_E_d_logica_{y}_{v}_LRO.pdf"
    else:
        sub=f"subiecte/E_d_logica_{y}_var_{v}_LRO.pdf"; bar=f"subiecte/E_d_logica_{y}_bar_{v}_LRO.pdf"
        links=f'<a href="subiecte/E_d_logica_{y}_var_{v}_LRO.pdf">subiect</a> · <a href="subiecte/E_d_logica_{y}_bar_{v}_LRO.pdf">barem</a>'
    nume=f"{y} {s} varianta {v}".replace("  "," ")
    rows.append(f'<tr><td class="mono">{y}</td><td>{s or "-"}</td><td class="mono">{v}</td><td>{links}</td><td><button type="button" class="chip ph" data-sub="{sub}" data-bar="{bar}" data-name="{nume}">3 ore</button></td></tr>')
import os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(os.path.join(root, "continut", "variante.html"), "w", encoding="utf8").write("\n".join(rows))
print(len(rows))
