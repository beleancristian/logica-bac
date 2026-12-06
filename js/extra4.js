/* ================= 18 nov 2026, seara: greșelile mele, cartonașele, harta cărții, ce ai scris, programa, mărimea textului ================= */

/* ---------- 1. greșelile mele ---------- */
function wrongKeys(){var s=prog().srs||{};return Object.keys(s).filter(function(k){return s[k].b===0;});}
(function mistakes(){
  var host=$("greseli");if(!host)return;
  function paint(){
    var ks=wrongKeys(),qs=ks.filter(function(k){return k.indexOf("g:")!==0;}),gs=ks.filter(function(k){return k.indexOf("g:")===0&&GEN[k.slice(2)];});
    if(!ks.length){setH(host,'<div class="widget"><h2>Nicio greșeală de refăcut</h2><p>Ori n-ai greșit nimic încă, ori le-ai refăcut pe toate. Când greșești o întrebare, o găsești aici.</p><p><a href="#bac">Dă un test de 10 →</a></p></div>');return;}
    setH(host,'<div class="widget"><div class="gr-h"><h2>'+qs.length+(qs.length===1?' întrebare':' de întrebări')+' din lecții</h2><span class="gr-left" aria-live="polite"></span></div><div class="gr-qs"></div></div>'+
      (gs.length?'<div class="widget"><h2>Tipuri de exerciții la care ai greșit</h2><p class="hint">Aici primești un exercițiu nou de același tip. Când îl nimerești, tipul iese din listă.</p><div class="gr-gs"></div></div>':''));
    var box=host.querySelector(".gr-qs"),left=host.querySelector(".gr-left"),n=qs.length;
    function upd(){left.textContent=n?"mai ai "+n:"gata, le-ai refăcut pe toate";}
    qs.forEach(function(k){var it=quizItem(k);if(!it){n--;return;}var d=document.createElement("div");box.appendChild(d);
      mcq(d,it,function(ok){srsRec(k,ok);if(ok){n--;d.classList.add("gr-done");upd();}});});
    upd();
    var gb=host.querySelector(".gr-gs");
    gs.forEach(function(k){var K=GEN[k.slice(2)],w=document.createElement("div");w.className="gr-g";
      setH(w,'<div class="gr-gt"><b>'+escH(K.label)+'</b><span>capitolul '+K.cap+'</span></div><div class="gr-gq"></div><button type="button" class="chip">Alt exercițiu de acest tip</button>');
      function one(){var q=w.querySelector(".gr-gq");q.replaceChildren();var it=genItem(k);mcq(q,it,function(ok){srsRec(k,ok);recEx(K.cap,ok);if(ok)w.classList.add("gr-done");});}
      w.querySelector("button").addEventListener("click",one);one();gb.appendChild(w);});
  }
  paint();
  window.addEventListener("hashchange",function(){if(location.hash==="#greseli")paint();});
})();
/* numărul greșelilor, în cardul „Azi” */
(function mistakesBadge(){
  var t=$("home-today");if(!t)return;
  function put(){var n=wrongKeys().length,old=t.querySelector(".gr-badge");if(old)old.remove();if(!n)return;
    var a=document.createElement("a");a.className="gr-badge";a.href="#greseli";a.textContent="Greșelile mele: "+n+" de refăcut →";var h=t.querySelector(".td-h");if(h)h.parentNode.insertBefore(a,h.nextSibling);}
  put();window.addEventListener("hashchange",function(){if(!location.hash||location.hash==="#acasa")setTimeout(put,50);});
})();

/* ---------- 2. cartonașele cu termenii ---------- */
(function flash(){
  var gl=$("glosar");if(!gl||typeof GLOSAR==="undefined"||!GLOSAR.length)return;
  var bar=document.createElement("div");bar.className="fl-bar";
  setH(bar,'<button type="button" class="chip" data-m="list" aria-pressed="true">Lista</button><button type="button" class="chip" data-m="cards" aria-pressed="false">Cartonașe</button>');
  var fc=document.createElement("div");fc.className="widget fl";fc.hidden=true;
  gl.parentNode.insertBefore(bar,gl);gl.parentNode.insertBefore(fc,gl.nextSibling);
  gl.classList.remove("lift");
  var deck=[],cur=null,known=0,capSel=0;
  function start(){deck=shuffle(GLOSAR.filter(function(g){return !capSel||capOfLes(g.l)===capSel;}));known=0;next();}
  function next(){
    cur=deck.shift();
    if(!cur){setH(fc,'<div class="fl-done"><b>Le-ai trecut pe toate.</b><p>'+known+' le știai din prima.</p><button type="button" class="btn" id="fl-again">Încă o dată</button></div>');$("fl-again").addEventListener("click",start);return;}
    setH(fc,'<div class="fl-top"><select aria-label="Capitolul"><option value="0">Toate capitolele</option>'+[1,2,3,4,5,6].map(function(c){return '<option value="'+c+'"'+(capSel===c?' selected':'')+'>Capitolul '+c+'</option>';}).join("")+'</select><span>mai sunt '+(deck.length+1)+'</span></div>'+
      '<button type="button" class="fl-card" aria-label="Întoarce cartonașul"><span class="fl-f"><small>Ce înseamnă?</small><b>'+escH(cur.t)+'</b><em>atinge ca să întorci</em></span><span class="fl-b"><small>'+escH(cur.t)+'</small>'+cur.d+(cur.l&&$(cur.l)?'<em>Lecția '+lesNum(cur.l)+'</em>':'')+'</span></button>'+
      '<div class="fl-act" hidden><button type="button" class="chip" data-k="0">Mai încerc</button><button type="button" class="btn" data-k="1">Știam</button></div>');
    var card=fc.querySelector(".fl-card"),act=fc.querySelector(".fl-act");
    card.addEventListener("click",function(){card.classList.toggle("on");act.hidden=false;});
    each(act.querySelectorAll("[data-k]"),function(b){b.addEventListener("click",function(){if(b.dataset.k==="1")known++;else deck.splice(Math.min(3,deck.length),0,cur);next();});});
    fc.querySelector("select").addEventListener("change",function(e){capSel=+e.target.value;start();});
  }
  each(bar.querySelectorAll("[data-m]"),function(b){b.addEventListener("click",function(){var cards=b.dataset.m==="cards";
    each(bar.children,function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    fc.hidden=!cards;each(gl.parentNode.querySelectorAll("#glosar"),function(x){x.hidden=cards;});if(cards&&!cur)start();});});
})();

/* ---------- 3. harta cărții pe copertă ---------- */
(function harta(){
  var host=$("harta");if(!host)return;
  var ST=[[1,"Termenii","cuvintele cu care lucrezi"],[2,"Propozițiile","din doi termeni faci o propoziție"],[3,"Inferențele","dintr-o propoziție scoți alta"],[4,"Silogismul","din două propoziții scoți a treia"]];
  function paint(){
    var p=prog();
    function pct(n){var ls=capLessons(n);if(!ls.length)return 0;return ls.filter(function(l){return p.read[l.id];}).length/ls.length;}
    var h='<div class="eyebrow">Harta cărții</div><h2>Fiecare capitol se sprijină pe cel de dedesubt</h2><div class="hr-wrap"><div class="hr-steps">';
    ST.forEach(function(s,i){var v=pct(s[0]);h+='<a class="hr-st" href="#cap'+s[0]+'" style="--cc:var(--c'+s[0]+');--onc:var(--onc'+s[0]+');--i:'+i+';--p:'+Math.round(v*100)+'%"><span class="hr-n">'+s[0]+'</span><span class="hr-t"><b>'+s[1]+'</b><small>'+s[2]+'</small></span><span class="hr-p"><i></i></span></a>';});
    h+='</div><div class="hr-side">'+[[5,"Inducția","din cazuri, o regulă probabilă"],[6,"Argumentarea","folosește tot ce e dedesubt"]].map(function(s,i){var v=pct(s[0]);return '<a class="hr-st hr-sm" href="#cap'+s[0]+'" style="--cc:var(--c'+s[0]+');--onc:var(--onc'+s[0]+');--i:'+(4+i)+';--p:'+Math.round(v*100)+'%"><span class="hr-n">'+s[0]+'</span><span class="hr-t"><b>'+s[1]+'</b><small>'+s[2]+'</small></span><span class="hr-p"><i></i></span></a>';}).join("")+'</div></div>';
    h+='<p class="hint">Din termeni faci propoziții, dintr-o propoziție scoți alta prin inferență, iar două propoziții legate printr-un termen comun dau silogismul. Bara de sub fiecare capitol arată cât ai citit din el.</p>';
    setH(host,h);host.classList.remove("go");vzInView(host,function(){host.classList.add("go");});
  }
  paint();window.addEventListener("hashchange",function(){if(!location.hash||location.hash==="#acasa")paint();});
})();

/* ---------- 4. ce ai scris tu, păstrat în caiet ---------- */
var NOTE_Q="Scrie tu un exemplu din ziua ta pentru ce ai învățat aici. Nu se corectează, dar rămâne în caiet.";
each(allLessons(),function(l){
  var q=l.querySelector(".quiz");if(!q)return;
  var d=document.createElement("div");d.className="box note";
  setH(d,'<h3>Exemplul tău</h3><p class="hint">'+NOTE_Q+'</p><textarea rows="3" placeholder="De exemplu: ..."></textarea><span class="note-s" aria-live="polite"></span>');
  var ta=d.querySelector("textarea"),st=d.querySelector(".note-s"),t=null;
  var p=prog();ta.value=(p.notes||{})[l.id]||"";
  ta.addEventListener("input",function(){if(t)clearTimeout(t);st.textContent="";t=setTimeout(function(){var p2=prog();p2.notes=p2.notes||{};var v=ta.value.trim();if(v)p2.notes[l.id]=v;else delete p2.notes[l.id];progSave(p2);st.textContent="Salvat pe acest telefon.";},600);});
  q.parentNode.insertBefore(d,q);
});
function caietNotes(){
  var n=prog().notes||{},ks=allLessons().map(function(l){return l.id;}).filter(function(k){return n[k];});
  return '<div class="widget"><h2>Ce ai scris</h2>'+(ks.length?ks.map(function(k){return '<div class="cn-n"><a href="#'+k+'">Lecția '+lesNum(k)+' · '+escH(lesTitle(k))+'</a><p>'+escH(n[k])+'</p></div>';}).join(""):'<p>Încă nimic. La fiecare lecție, deasupra întrebărilor, ai caseta „Exemplul tău”.</p>')+'</div>';
}

/* ---------- 5. programa de bac, rând cu rând ---------- */
(function programa(){
  var host=$("programa");if(!host)return;
  var R=[
    ["Societate, comunicare și argumentare","Argumentarea și structura argumentării; analiza logică a argumentelor",["c6l1"]],
    ["","Termenii: definire, tipuri de termeni",["c1l2","c1l3"]],
    ["","Raporturi între termeni",["c1l4"]],
    ["","Propoziții: definire, structură",["c2l1"]],
    ["","Tipuri de propoziții categorice",["c2l2","c2l3"]],
    ["","Raporturi între propoziții categorice",["c2l4","c2l5"]],
    ["","Raționamente: definire, structură, tipuri",["c3l1","c5l1"]],
    ["","Definirea: caracterizare, corectitudine",["c1l5"]],
    ["","Clasificarea: caracterizare, corectitudine",["c1l6"]],
    ["Argumentarea deductivă","Inferențe imediate cu propoziții categorice: conversiunea și obversiunea",["c3l2","c3l3","c3l5","c3l6"]],
    ["","Silogismul: caracterizare generală",["c4l1"]],
    ["","Figuri și moduri silogistice",["c4l2","c4l3","c4l5"]],
    ["","Verificarea validității prin diagrame Venn",["c4l4"]],
    ["","Demonstrația",["c6l2"]],
    ["Argumentarea nedeductivă","Inducția completă și inducția incompletă",["c5l1"]],
    ["Argumentarea corectă","Evaluarea validității argumentelor; erorile de argumentare",["c6l1","c6l3"]]
  ];
  var h='<div class="eyebrow">Programa de bac</div><h2>Fiecare rând din programă, cu lecțiile lui</h2><p class="pg-lead">Apasă pe numărul unei lecții ca să ajungi la ea.</p><div class="tbl-wrap"><table><thead><tr><th>Din programă</th><th>Lecțiile</th></tr></thead><tbody>';
  R.forEach(function(r){h+=(r[0]?'<tr class="pg-grp"><td colspan="2">'+r[0]+'</td></tr>':'')+'<tr><td>'+r[1]+'</td><td>'+r[2].map(function(k){return '<a href="#'+k+'">'+lesNum(k)+'</a>';}).join(" ")+'</td></tr>';});
  h+='</tbody></table></div><p class="hint">În carte, dar nu în programa de examen (le ai pentru înțelegere): principiile logicii (1.1), contrapoziția (3.6), metodele lui Mill (5.2) și analogia (5.3).</p><p class="hint">Conținuturile sunt după programa de examen la „Logică, argumentare și comunicare”, așa cum le rezumă Știrile ProTV. Textul oficial e publicat de Centrul Național de Curriculum și Evaluare.</p>';
  setH(host,h);
})();

/* ---------- 6. mărimea textului ---------- */
(function fontSize(){
  var KEY="logica.text",root=document.documentElement,S=[0.9,1,1.12,1.25],i=1;
  try{var v=+localStorage.getItem(KEY);if(v>=0&&v<S.length)i=v;}catch(e){}
  function set(){root.style.fontSize=(S[i]*100)+"%";try{localStorage.setItem(KEY,String(i));}catch(e){}}
  set();
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-fs]");if(!b)return;var d=+b.dataset.fs;i=d===0?1:Math.max(0,Math.min(S.length-1,i+d));set();});
})();

/* ---------- 7. lecția citită cu voce (probă: doar 3.2) ---------- */
var LVOICE=/*LVOICE*/{};
Object.keys(LVOICE).forEach(function(id){var l=$(id),q=l&&l.querySelector(".q");if(!q)return;
  var d=document.createElement("div");d.className="lvoice";
  var v=LVOICE[id];setH(d,'<b>Ascultă lecția'+(v.d?' ('+v.d+')':'')+'</b><audio controls preload="none" src="'+v.f+'"></audio>'+(v.old?'<details class="lv-old"><summary>Prima variantă, pentru comparație</summary><audio controls preload="none" src="'+v.old+'"></audio></details>':''));
  var anchor=l.querySelector(".t10-btn")||q;anchor.parentNode.insertBefore(d,anchor.nextSibling);});

/* ---------- 8. lista lecțiilor fără derulare laterală (Cristian, 18 nov): număr + titlu; pe telefon doar numărul, titlul la lecția deschisă ---------- */
setTimeout(function(){
  each(document.querySelectorAll(".lnav a"),function(a){
    var t=a.textContent,i=t.indexOf(" · ");if(i<0||a.querySelector(".ln-n"))return;
    a.title=t;a.setAttribute("aria-label",t);
    setH(a,'<span class="ln-n">'+escH(t.slice(0,i))+'</span><span class="ln-t"> · '+escH(t.slice(i+3))+'</span>');
  });
},0);
