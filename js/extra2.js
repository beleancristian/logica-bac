/* ================= funcții adăugate pe 17 nov 2026, seara: propoziția-dovadă, căutarea, harta bacului, planul zilnic, fișele A4, linkul de lucrare ================= */

/* ---------- 1. propoziția din lecție care dovedește răspunsul ---------- */
/* cheia: lecția.numărul întrebării din QUIZ; valoarea: o bucată de text care apare în lecție (spațiile nu contează) */
function dovOf(k){return ({
  "c1l1.0":"Nu poți afirma și nega același lucru, în același timp și sub același raport.",
  "c1l1.1":"Orice afirmație acceptată ca adevărată trebuie să aibă un temei.",
  "c1l2.0":"dacă adaugi o însușire, intensiunea crește și extensiunea scade.",
  "c1l2.1":"Extensiunea e sfera: toate obiectele la care se aplică termenul.",
  "c1l3.0":"„centaur” e vid (nu există obiecte)",
  "c1l3.1":"„curaj” e abstract, absolut, pozitiv și simplu.",
  "c1l3.2":"„bibliotecă” (un grup luat ca întreg) e colectiv",
  "c1l4.0":"„Toți liceenii sunt elevi” e adevărată, „Toți elevii sunt liceeni” e falsă.",
  "c1l4.1":"Au o parte din obiecte comune.",
  "c1l4.2":"Nu au obiecte comune și împreună acoperă tot genul.",
  "c1l5.0":"„Pătratul este un patrulater.” (prea largă)",
  "c1l5.1":"„Pătratul este dreptunghiul (gen proxim)",
  "c1l6.0":"(lipsesc cele dreptunghice)",
  "c1l6.1":"(2 e și par, și prim)",
  "c2l1.0":"Cuantorul e doar „unii”, nu „unii elevi”.",
  "c2l1.1":"O propoziție categorică spune, fără nicio condiție, că un lucru are sau nu are o însușire.",
  "c2l2.0":"„Toți” și „niciun” fac propoziția universală, „unii” o face particulară.",
  "c2l2.1":"„Nu toți S sunt P” e de tip O, nu E.",
  "c2l2.2":"Înseamnă „Toți P sunt S”: subiectul și predicatul își schimbă locul.",
  "c2l3.0":"I nedistribuit nedistribuit",
  "c2l3.1":"O nedistribuit distribuit",
  "c2l4.0":"Falsul urcă: dacă I e falsă, și A e.",
  "c2l4.1":"Din A falsă nu rezultă E adevărată.",
  "c2l4.2":"subcontrarele (jos) nu pot fi ambele false.",
  "c2l5.0":"Contradictoria lui A e O, contrara lui E e A",
  "c2l5.1":"„Niciun om nu este persoană”, nu „Niciun om nu sunt persoane”.",
  "c3l1.0":"Când concluzia rezultă dintr-o singură premisă, inferența e imediată.",
  "c3l1.1":"un termen nedistribuit în premisă nu poate fi distribuit în concluzie.",
  "c3l2.0":"„Toți liceenii sunt elevi” → „Unii elevi sunt liceeni”.",
  "c3l2.1":"„Propoziția nu are conversă, deoarece subiectul, nedistribuit în premisă, ar deveni distribuit în concluzie.”",
  "c3l3.0":"Niciun elev nu este sportiv → Toți elevii sunt non-sportivi.",
  "c3l3.1":"Obversiunea păstrează subiectul și cantitatea",
  "c3l4.0":"Se obține în doi pași: faci obversa, apoi conversa ei.",
  "c3l4.1":"I nu are contrapusă: obversa ei e O, iar O nu se convertește.",
  "c3l5.0":"faci întâi conversa lui P, apoi obversa rezultatului.",
  "c3l5.1":"Obversa conversei obversei propoziției",
  "c3l5.2":"Nu are: subcontrara e o propoziție O, iar O nu se convertește.",
  "c3l6.0":"P nedistribuit în premisă, distribuit în concluzie",
  "c3l6.1":"Raționamentul Ioanei e corect: e conversiunea simplă a unei propoziții E.",
  "c4l1.0":"Termenul mediu (M) apare în ambele premise și lipsește din concluzie",
  "c4l1.1":"Termenul major (P) e predicatul concluziei.",
  "c4l2.0":"predicat în ambele",
  "c4l2.1":"Modul spune tipurile celor trei propoziții, în ordinea majoră, minoră, concluzie.",
  "c4l3.0":"Termenul mediu trebuie să fie distribuit în cel puțin o premisă.",
  "c4l3.1":"Din două premise negative nu rezultă nimic.",
  "c4l4.0":"Hașurat înseamnă „aici nu e nimic”.",
  "c4l4.1":"Universalele (A, E) se desenează primele, prin hașurare.",
  "c4l5.0":"EIO-1 MeP, SiM / SoP",
  "c4l5.1":"AAA-1 MaP, SaM / SaP",
  "c5l1.0":"Inducția completă: cercetezi toate cazurile unei mulțimi finite",
  "c5l1.1":"Inducția incompletă: cercetezi doar o parte și generalizezi; concluzia e probabilă.",
  "c5l2.0":"Când una crește sau scade, crește sau scade și cealaltă.",
  "c5l2.1":"Scazi din efect ce știi deja că are alte cauze.",
  "c5l3.0":"Analogia trece de la asemănarea dintre două lucruri",
  "c6l1.0":"deci, prin urmare, așadar",
  "c6l1.1":"E corect (temeinic) când e valid și, în plus, premisele sunt adevărate.",
  "c6l2.0":"Procesul de demonstrare e raționamentul sau șirul de raționamente prin care deduci teza din premise.",
  "c6l2.1":"E indirectă când arăți că opusul tezei duce la o contradicție",
  "c6l3.0":"Atacă omul, nu ce spune.",
  "c6l3.1":"Când eroarea e făcută cu intenție, ca să înșeli, se numește sofism."
})[k];}
function nsp(s){return (s||"").replace(/\s+/g,"");}
function escH(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
/* elementul cel mai mic din lecție (paragraf, rând de listă, rând de tabel) care conține textul */
function pfFind(id,pf){
  var l=$(id);if(!l||!pf)return null;var k=nsp(pf),best=null;
  each(l.querySelectorAll("p,li,tr,dd,.err-list>div"),function(el){
    if(el.closest(".qitem,.quiz,.pred,.terms,.real"))return;
    if(nsp(el.textContent).indexOf(k)<0)return;
    if(!best||el.textContent.length<best.textContent.length)best=el;
  });
  return best;
}
function pfText(el,pf){
  if(el.tagName==="TR"){var tb=el.closest("table"),hr=tb&&tb.querySelector("tr"),hd=hr&&hr!==el&&hr.querySelector("th")?[].map.call(hr.children,function(c){return c.textContent.trim();}):null;
    return [].map.call(el.children,function(c,i){var v=c.textContent.trim();return hd&&i>0&&hd[i]?hd[i]+": "+v:v;}).join(" · ");}
  if(el.parentNode.classList.contains("err-list"))return [].map.call(el.children,function(c){return c.textContent.trim();}).join(" · ");
  var t=el.textContent.replace(/\s+/g," ").trim(),ss=t.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ„])/),k=nsp(pf),all=nsp(t),at=all.indexOf(k);
  if(at<0)return pf;var pos=0,out=[];
  ss.forEach(function(x){var n=nsp(x).length,a=pos,b=pos+n;pos=b;if(b>at&&a<at+k.length)out.push(x);});
  return out.join(" ")||pf;
}
function pfShow(id,pf){
  var el=pfFind(id,pf);if(!el)return;
  each(document.querySelectorAll(".pf-hit"),function(x){x.classList.remove("pf-hit");});
  void el.offsetWidth;el.classList.add("pf-hit");
  el.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
function proofBox(id,pf){
  var el=pfFind(id,pf);if(!el)return "";
  return '<div class="proof"><div class="pf-h">Din lecția '+lesNum(id)+'</div><p class="pf-q">'+escH(pfText(el,pf))+'</p><a class="leslink" href="#'+id+'" data-pf="'+escH(pf)+'">Vezi propoziția în lecție →</a></div>';
}
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a.leslink[data-pf]");if(!a)return;
  var id=a.getAttribute("href").slice(1),pf=a.dataset.pf,l=$(id);
  if(l&&!l.hidden&&l.getClientRects().length&&!l.closest(".view").hidden){e.preventDefault();pfShow(id,pf);return;}
  var t0=Date.now();
  (function wait(){var x=$(id);if(x&&!x.hidden&&x.getClientRects().length&&!x.closest(".view").hidden){setTimeout(function(){pfShow(id,pf);},350);return;}if(Date.now()-t0<2500)requestAnimationFrame(wait);})();
});
