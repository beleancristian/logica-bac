/* ================= funcții adăugate pe 17 nov 2026: lucrarea pe hârtie, linkuri spre lecții, caietul, glosarul, predicțiile, exemplele, offline ================= */
var GLOSAR=/*GLOSAR*/[];
var LEXTRA=/*LEXTRA*/{};
var RMORE=/*RMORE*/{};
function lesOf(k){return ({relprop:"c1l4",relname:"c1l4",euler:"c1l4",intext:"c1l2",tterm:"c1l3",tdef:"c1l5",tclass:"c1l6",princ:"c1l1",
  tip:"c2l2",predsubj:"c2l1",dist:"c2l3",constr:"c2l5",val:"c2l4",
  conv:"c3l2",obv:"c3l3",compus:"c3l5",elevi:"c3l6",infval:"c3l6",notiuni:"c3l1",
  sylvalid:"c4l3",sylform:"c4l2",sylconcl:"c4l3",sylbuild:"c4l5",sylaf:"c4l3",
  ind:"c5l1",mill:"c5l2",fall:"c6l3",demo:"c6l2",argroles:"c6l1"})[k];}
function lesNum(id){var el=$(id),n=el&&el.querySelector(".num");return n?n.textContent:"";}
function lesLink(id){if(!id||!$(id))return "";return ' <a class="leslink" href="#'+id+'">Citește în lecția '+lesNum(id)+' →</a>';}
function simLes(it){
  if(it.g&&lesOf(it.g))return lesOf(it.g);
  return {"I.B":"c1l4","II.A":"c2l5","II.B":"c3l2","II.C":"c3l5","II.D":"c3l6","III.B":"c4l5","III.C":"c4l3","III.D":"c1l5"}[it.sec]||(it.kind==="venn"?"c4l4":it.sec==="III.A"?"c4l2":"");
}

/* ---------- caietul: progresul păstrat pe acest dispozitiv ---------- */
var PKEY="logica.progres";
function prog(){var p=store(PKEY)||{};p.read=p.read||{};p.quiz=p.quiz||{};p.ex=p.ex||{};p.sims=p.sims||[];return p;}
function progSave(p){store(PKEY,p);}
function recQuiz(les,ok){var p=prog(),q=p.quiz[les]||{ok:0,tot:0};q.tot++;if(ok)q.ok++;p.quiz[les]=q;progSave(p);markRead(les);}
function recEx(cap,ok){if(!cap)return;var p=prog(),e=p.ex[cap]||{ok:0,tot:0};e.tot++;if(ok)e.ok++;p.ex[cap]=e;progSave(p);}
function recSim(nota){var p=prog();p.sims.push({t:Date.now(),n:nota});progSave(p);}
function markRead(les){var p=prog();if(p.read[les])return;p.read[les]=Date.now();progSave(p);paintProgress();}
var readTimer=null;
function watchRead(view,act){if(readTimer)clearTimeout(readTimer);if(!act||!act.classList.contains("lesson"))return;readTimer=setTimeout(function(){if(!view.hidden&&!act.hidden)markRead(act.id);},15000);}
function capLessons(n){var v=$("v-cap"+n);return v&&v._parts?v._parts.filter(function(p){return p.classList.contains("lesson");}):[];}
function paintProgress(){
  var p=prog();
  each(document.querySelectorAll(".lnav a"),function(a){var id=(a.getAttribute("href")||"").slice(1);a.classList.toggle("done",!!p.read[id]);});
  for(var n=1;n<=6;n++){var ls=capLessons(n),r=ls.filter(function(l){return p.read[l.id];}).length,c=document.querySelector('.ccard[href="#cap'+n+'"]');
    if(c){var s=c.querySelector(".prg");if(!s){s=document.createElement("span");s.className="prg";c.appendChild(s);}s.textContent=r?(r+" din "+ls.length+" lecții citite"):"";}}
}
function caietHTML(){
  var p=prog(),h='<div class="widget"><h2>Ce ai făcut până acum</h2><p class="hint">Se păstrează doar pe acest telefon sau calculator.</p><div class="cbars">';
  var CN={1:"Termenii",2:"Propozițiile categorice",3:"Inferențele imediate",4:"Silogismul",5:"Inducția și analogia",6:"Argumentarea"};
  for(var n=1;n<=6;n++){var ls=capLessons(n),r=ls.filter(function(l){return p.read[l.id];}).length,q={ok:0,tot:0};ls.forEach(function(l){var x=p.quiz[l.id];if(x){q.ok+=x.ok;q.tot+=x.tot;}});var e=p.ex[n]||{ok:0,tot:0};
    var w=ls.length?Math.round(r/ls.length*100):0;
    h+='<a class="cbar" href="#cap'+n+'" style="--cc:var(--c'+n+')"><span class="cn">'+n+' · '+CN[n]+'</span><span class="ct"><i style="width:'+w+'%"></i></span><span class="cs">'+r+'/'+ls.length+' lecții'+(q.tot?' · întrebări '+q.ok+'/'+q.tot:'')+(e.tot?' · exerciții '+Math.round(e.ok/e.tot*100)+'%':'')+'</span></a>';}
  h+='</div></div>';
  h+='<div class="widget"><h2>Simulările tale</h2>';
  if(!p.sims.length)h+='<p>Nicio simulare terminată încă. <a href="#simulare">Dă prima simulare →</a></p>';
  else{var s=p.sims.slice(-12),W=320,H=140,bw=Math.min(36,(W-20)/s.length-6);
    h+='<svg viewBox="0 0 '+W+' '+(H+30)+'" class="simchart" role="img" aria-label="Notele la simulări"><line x1="0" y1="'+(H-H*5/10)+'" x2="'+W+'" y2="'+(H-H*5/10)+'" style="stroke:var(--line);stroke-dasharray:4 4"/>';
    s.forEach(function(x,i){var bh=H*x.n/10,X=10+i*(bw+6);h+='<rect x="'+X+'" y="'+(H-bh)+'" width="'+bw+'" height="'+bh+'" rx="4" style="fill:var(--c6)"/><text x="'+(X+bw/2)+'" y="'+(H-bh-4)+'" text-anchor="middle" style="fill:var(--ink);font-size:11px;font-family:JetBrains Mono,monospace">'+x.n.toFixed(2)+'</text><text x="'+(X+bw/2)+'" y="'+(H+14)+'" text-anchor="middle" style="fill:var(--muted);font-size:9px">'+new Date(x.t).toLocaleDateString("ro-RO",{day:"numeric",month:"short"})+'</text>';});
    h+='</svg><p class="hint">Linia punctată e nota 5. Ultimele '+s.length+' simulări.</p>';}
  h+='</div>'+caietMore()+caietNotes()+'<div class="row2"><button type="button" class="chip" id="prog-reset">Șterge progresul</button></div>';
  return h;
}
function paintCaiet(){var c=$("caiet");if(!c)return;setH(c,caietHTML());var b=$("prog-reset");if(b)b.addEventListener("click",function(){if(b.dataset.sure){store(PKEY,null);paintCaiet();paintProgress();}else{b.dataset.sure="1";b.textContent="Sigur ștergi tot progresul?";}});}

/* ---------- lucrarea de tipărit, cu barem ---------- */
var LIT="abcdefghij";
function strip(s){return String(s).replace(/<br>/g," ").replace(/<[^>]+>/g,"");}
function printHTML(items){
  var h='<div class="pz-head"><b>Simulare de bacalaureat · Proba E.d) Logică, argumentare și comunicare</b><br>Toate subiectele sunt obligatorii. Se acordă zece puncte din oficiu. Timpul de lucru efectiv este de trei ore.</div>';
  var bar='<div class="pz-head"><b>Barem de corectare</b> · se acordă zece puncte din oficiu; nota = punctaj total împărțit la 10.</div>';
  var cur="",secT={"I":"SUBIECTUL I","II":"SUBIECTUL al II-lea","III":"SUBIECTUL al III-lea"};
  items.forEach(function(it){
    var s=it.sec.split(".")[0],part=it.sec.split(".")[1];
    if(s!==cur){cur=s;h+='<h3 class="pz-s">'+secT[s]+' <span>(30 de puncte)</span></h3>';bar+='<h3 class="pz-s">'+secT[s]+'</h3>';}
    if(it.kind==="mcq"){
      if(it.n===1)h+='<p class="pz-c"><b>A.</b> Scrieți, pe foaia de examen, numărul fiecărui item și litera corespunzătoare răspunsului corect. Este corectă o singură variantă de răspuns. (20 de puncte)</p>';
      h+='<div class="pz-i"><b>'+it.n+'.</b> '+strip(it.q)+'<div class="pz-o">'+it.o.map(function(o,i){return LIT[i]+'. '+o;}).join('<br>')+'</div></div>';
      bar+='<span class="pz-b">'+it.n+'. '+LIT[it.a]+'</span>';if(it.n===10)bar+='<p class="pz-c">Câte 2 puncte pentru fiecare răspuns corect.</p>';
    }
    if(it.sec==="I.B"&&it.kind==="self"){h+='<p class="pz-c"><b>B.</b> '+it.q.replace(/<br>Reprezentați.*/,"")+'</p><div class="pz-i">1. Reprezentați, printr-o diagramă Euler, raporturile dintre toți termenii. (2 puncte)</div>';bar+='<p class="pz-c"><b>B.1</b> (2 puncte) Diagrama corectă:</p><div class="pz-svg">'+it.model+'</div>';}
    if(it.sec==="I.B"&&it.kind==="tf"){h+='<div class="pz-i">2. Stabiliți, pe baza diagramei, dacă propozițiile sunt adevărate (A) sau false (F). (8 puncte)<div class="pz-o">'+it.items.map(function(x,i){return LIT[i]+'. '+x.s;}).join('<br>')+'</div></div>';
      bar+='<p class="pz-c"><b>B.2</b> (8 × 1 punct) '+it.items.map(function(x,i){return LIT[i]+' - '+(x.v?"A":"F");}).join("; ")+'</p>';}
    if(it.sec==="II.A"){h+='<p class="pz-c"><b>A.</b> Construiți, atât în limbaj formal, cât și în limbaj natural: (8 puncte)</p><div class="pz-o">'+it.items.map(function(x,i){return (i+1)+'. '+x.rel+' propoziției „'+x.given.replace(/\.$/,"")+'”;';}).join('<br>')+'</div>';
      bar+='<p class="pz-c"><b>II.A</b> (4 × 2 puncte: 1 formal, 1 natural)</p><div class="pz-o">'+it.items.map(function(x,i){return (i+1)+'. '+x.fo[x.fa]+' · '+x.no[x.na];}).join('<br>')+'</div>';}
    if(it.sec==="II.B"){var giv=[];it.items.forEach(function(x){if(giv.indexOf(x.given)<0)giv.push(x.given);});
      h+='<p class="pz-c"><b>B.</b> Derivați, atât în limbaj formal, cât și în limbaj natural, conversa și obversa fiecăreia dintre propozițiile: (8 puncte)</p><div class="pz-o">'+giv.map(function(g,i){return (i+1)+'. '+g;}).join('<br>')+'</div>';
      bar+='<p class="pz-c"><b>II.B</b> (4 × 2 puncte)</p><div class="pz-o">'+it.items.map(function(x){return x.rel+' lui „'+x.given.replace(/\.$/,"")+'”: '+x.fo[x.fa]+' · '+x.no[x.na];}).join('<br>')+'</div>';}
    if(it.sec==="II.C"){h+='<p class="pz-c"><b>C.</b> Construiți, atât în limbaj formal, cât și în limbaj natural: (6 puncte)</p><div class="pz-o">'+it.items.map(function(x,i){return (i+1)+'. '+strip(x.q).replace(/^Care este /,"").replace(/\?$/,"")+';';}).join('<br>')+'</div>';
      bar+='<p class="pz-c"><b>II.C</b> (2 × 3 puncte: 1 formal, 2 natural)</p><div class="pz-o">'+it.items.map(function(x,i){return (i+1)+'. '+strip(x.e)+' '+x.no[x.na];}).join('<br>')+'</div>';}
    if(it.sec==="II.D"){h+='<p class="pz-c"><b>D.</b> Se dau raționamentele a doi elevi:</p><div class="pz-o">'+it.stud.map(function(s){return s.name+': „'+s.text+'”';}).join('<br>')+'</div><div class="pz-o">a) Formalizați cele două raționamente. (4 puncte)<br>b) Precizați care dintre ele este corect. (2 puncte)<br>c) Explicați de ce raționamentul lui '+it.badName+' este incorect. (2 puncte)</div>';
      bar+='<p class="pz-c"><b>II.D</b></p><div class="pz-o">a) '+it.stud.map(function(s){return s.name+': '+s.fo[s.fa];}).join("; ")+' (2 × 2 puncte)<br>b) Corect: '+it.stud.filter(function(s){return s.ok;})[0].name+' (2 puncte)<br>c) '+it.whyO[it.whyA]+' (2 puncte)</div>';}
    if(it.sec==="III.A"&&it.kind==="scheme"){var m=it.modes;h+='<p class="pz-c"><b>A.</b> Se dau modurile silogistice '+m[0].m+'-'+m[0].f+' și '+m[1].m+'-'+m[1].f+'.</p><div class="pz-o">a) Scrieți schemele de inferență ale celor două moduri. (4 puncte)<br>b) Construiți, în limbaj natural, un silogism corespunzător modului '+m[0].m+'-'+m[0].f+'. (2 puncte)<br>c) Verificați, prin metoda diagramelor Venn, validitatea celor două moduri. (8 puncte)</div>';
      bar+='<p class="pz-c"><b>III.A</b></p><div class="pz-o">a) '+m.map(function(x){return x.m+'-'+x.f+': '+x.maj+', '+x.min+' / '+x.con;}).join("; ")+' (2 × 2 puncte)</div>';}
    if(it.sec==="III.A"&&it.kind==="self")bar+='<div class="pz-o">b) Exemplu: '+it.model+' (2 puncte; orice silogism cu aceeași formă)</div>';
    if(it.sec==="III.A"&&it.kind==="venn")bar+='<div class="pz-o">c) (2 × 4 puncte: 3 diagrama, 1 decizia)</div><div class="pz-svg2">'+it.modes.map(function(x){return '<div>'+vennSVG(x.venn)+'<br>'+x.m+'-'+x.f+': '+(x.valid?'valid':'nevalid')+'</div>';}).join("")+'</div>';
    if(it.sec==="III.B"){h+='<p class="pz-c"><b>B.</b> '+it.q.replace(/ Alegeți formulele premiselor.*$/,"").replace("Construiți un silogism valid","Construiți, atât în limbaj formal, cât și în limbaj natural, un silogism valid")+' (6 puncte)</p>';
      bar+='<p class="pz-c"><b>III.B</b> (6 puncte) Exemplu de răspuns: '+it.model+' Se acceptă orice silogism valid cu această concluzie.</p>';}
    if(it.sec==="III.C"){h+='<p class="pz-c"><b>C.</b> '+it.q.replace(/<br>Stabiliți.*$/,"")+'</p><div class="pz-o">Stabiliți dacă enunțurile sunt adevărate (A) sau false (F): (4 puncte)<br>'+it.items.map(function(x,i){return LIT[i]+'. '+x.s;}).join('<br>')+'</div>';
      bar+='<p class="pz-c"><b>III.C</b> (4 × 1 punct) '+it.items.map(function(x,i){return LIT[i]+' - '+(x.v?"A":"F");}).join("; ")+'. '+it.expl+'</p>';}
    if(it.sec==="III.D"){h+='<p class="pz-c"><b>D.</b> Se dă definiția: „'+it.def.replace(/\.$/,"")+'”.</p><div class="pz-o">a) Precizați regula de corectitudine a definirii încălcată de această definiție. (2 puncte)<br>b) Precizați o altă regulă de corectitudine a definirii. (2 puncte)<br>c) Construiți o definiție care încalcă regula precizată la b). (2 puncte)</div>';
      bar+='<p class="pz-c"><b>III.D</b></p><div class="pz-o">a) '+RULES[it.rk]+'<br>b) De exemplu: '+it.others.map(function(k){return RULES[k];}).join(" / ")+'<br>c) De exemplu: '+it.others.map(function(k){return RULEMODEL[k];}).join("; ")+'</div>';}
  });
  return {paper:h,barem:bar};
}
function openPrint(sd){
  var z=$("printzone");if(!z){z=document.createElement("div");z.id="printzone";document.body.appendChild(z);}
  var seed=sd||(1+Math.floor(Math.random()*99999)),items=buildPaper(seed);items.forEach(function(it,i){it.id="p"+i;});
  var r=printHTML(items);
  setH(z,'<div class="pz-bar noprint"><b>Lucrarea nr. '+seed+'</b><button type="button" class="chip" data-share-seed="'+seed+'">Trimite linkul lucrării</button><button type="button" class="btn" id="pz-print">Tipărește</button><button type="button" class="chip" id="pz-bar" aria-pressed="false">Arată baremul</button><button type="button" class="chip" id="pz-new">Altă lucrare</button><button type="button" class="chip" id="pz-x">Închide</button></div><div class="pz-paper"><p class="pz-nr">Lucrarea nr. '+seed+'</p>'+r.paper+'</div><div class="pz-barem" hidden><p class="pz-nr">Lucrarea nr. '+seed+'</p>'+r.barem+'</div>');
  z.hidden=false;document.documentElement.classList.add("pz-open");window.scrollTo(0,0);
  $("pz-print").addEventListener("click",function(){window.print();});
  $("pz-bar").addEventListener("click",function(){var b=z.querySelector(".pz-barem"),on=b.hidden;b.hidden=!on;this.setAttribute("aria-pressed",on?"true":"false");this.textContent=on?"Ascunde baremul":"Arată baremul";});
  $("pz-new").addEventListener("click",function(){openPrint();});
  $("pz-x").addEventListener("click",function(){z.hidden=true;document.documentElement.classList.remove("pz-open");});
}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-print-sim]");if(t){e.preventDefault();openPrint(+t.dataset.seed||0);}});

/* ---------- glosarul, termenii din lecție, predicțiile, exemplele ---------- */
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");}
(function glossary(){
  var g=$("glosar");if(!g||!GLOSAR.length)return;
  setH(g,'<input type="search" id="gl-q" placeholder="Caută un termen (de exemplu: distribuit, subalternă)" aria-label="Caută un termen"><p class="hint" id="gl-n"></p><dl class="gl"></dl>');
  var dl=g.querySelector(".gl"),q=$("gl-q");
  function draw(){var v=norm(q.value.trim()),n=0,h="";
    GLOSAR.forEach(function(x){if(v&&norm(x.t).indexOf(v)<0&&norm(x.d).indexOf(v)<0)return;n++;h+='<div><dt>'+x.t+'</dt><dd>'+x.d+lesLink(x.l)+'</dd></div>';});
    setH(dl,h||'<p>Niciun termen găsit.</p>');$("gl-n").textContent=n+" termeni";}
  q.addEventListener("input",draw);draw();
})();
each(document.querySelectorAll(".lesson[id]"),function(les){
  var id=les.id,x=LEXTRA[id],quiz=les.querySelector(".quiz");
  if(x&&x.p){var q=les.querySelector(".q"),d=document.createElement("div");d.className="pred";
    setH(d,'<div class="pred-h">Înainte să citești: tu ce crezi?</div><div class="pred-q">'+x.p.q+'</div><div class="pred-o"></div><div class="pred-e" hidden></div>');
    var oo=d.querySelector(".pred-o");x.p.o.forEach(function(o,i){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=o;b.addEventListener("click",function(){
      each(oo.children,function(c,j){c.disabled=true;if(j===x.p.a)c.classList.add("pr-ok");});if(i!==x.p.a)b.classList.add("pr-no");
      var e=d.querySelector(".pred-e");e.hidden=false;setH(e,(i===x.p.a?"<b>Ai nimerit.</b> ":"<b>Nu chiar.</b> ")+x.p.e);});oo.appendChild(b);});
    if(q)q.parentNode.insertBefore(d,q.nextSibling);}
  if(x&&x.r&&quiz){var r=document.createElement("div");r.className="box real";var EX=[x.r].concat(RMORE[id]||[]),ei=EX.length>1?Math.floor(Math.random()*EX.length):0;
    function paintR(anim){var e=EX[ei];setH(r,'<h3>Din viața reală · '+e.t+'</h3><p class="rl-x">'+e.x+'</p>'+(EX.length>1?'<div class="rl-nav"><span>'+(ei+1)+' din '+EX.length+'</span><button type="button" class="chip rl-next">Alt exemplu →</button></div>':''));
      if(anim)r.querySelector(".rl-x").classList.add("rl-in");var nb=r.querySelector(".rl-next");if(nb)nb.addEventListener("click",function(){ei=(ei+1)%EX.length;paintR(true);});}
    paintR(false);quiz.parentNode.insertBefore(r,quiz);}
  var terms=GLOSAR.filter(function(t){return t.l===id;});
  if(terms.length&&quiz){var t=document.createElement("details");t.className="terms";setH(t,'<summary>Termeni din lecție ('+terms.length+')</summary><dl>'+terms.map(function(x){return '<div><dt>'+x.t+'</dt><dd>'+x.d+'</dd></div>';}).join("")+'</dl>');quiz.parentNode.insertBefore(t,quiz);}
});

/* ---------- fără internet ---------- */
(function offline(){
  if("serviceWorker" in navigator&&location.protocol==="https:"&&/startcurs\.ro$/.test(location.hostname)){try{navigator.serviceWorker.register("sw.js").catch(function(){});}catch(e){}}
  var b=document.createElement("div");b.className="offline";b.textContent="Fără internet: citești copia salvată pe acest dispozitiv.";b.hidden=navigator.onLine!==false;
  var top=document.querySelector(".top");if(top)top.appendChild(b);
  window.addEventListener("online",function(){b.hidden=true;});window.addEventListener("offline",function(){b.hidden=false;});
})();

/* ---------- cuprinsul complet, din meniul de sus ---------- */
(function toc(){
  var btn=$("toc-btn");if(!btn)return;
  var box=document.createElement("div");box.id="toc";box.hidden=true;box.setAttribute("role","dialog");box.setAttribute("aria-label","Cuprins");document.body.appendChild(box);
  var CN={1:"Termenii",2:"Propozițiile categorice",3:"Inferențele imediate",4:"Silogismul",5:"Inducția și analogia",6:"Argumentarea"};
  function cur(){return (location.hash||"").slice(1);}
  function build(){
    var p=prog(),here=cur(),vis=document.querySelector(".view:not([hidden])"),act=vis&&vis._last?vis._last.id:"";
    var h='<div class="toc-in"><div class="toc-head"><b>Cuprins</b><button type="button" class="toc-x" aria-label="Închide cuprinsul">×</button></div>';
    h+='<div class="toc-quick"><a href="#acasa">Prima pagină</a><a href="#bac">Exersează</a><a href="#simulare">Simulare</a><a href="#subiecte">Variantele de bac</a><a href="#glosar">Glosar</a><a href="#caiet">Caietul meu</a><a href="#greseli">Greșelile mele</a></div><div class="toc-fs">Mărimea textului <button type="button" class="chip" data-fs="-1" aria-label="Text mai mic">A−</button><button type="button" class="chip" data-fs="0" aria-label="Text normal">A</button><button type="button" class="chip" data-fs="1" aria-label="Text mai mare">A+</button></div>';
    for(var n=1;n<=6;n++){var v=$("v-cap"+n);if(!v||!v._parts)continue;
      h+='<div class="toc-cap" style="--cc:var(--c'+n+');--oc:var(--onc'+n+')"><a class="toc-ct" href="#cap'+n+'"><span>'+n+'</span>'+CN[n]+'</a><ul>';
      v._parts.forEach(function(q){var num=q.querySelector(".num"),t=q.querySelector("h2"),isEx=q.classList.contains("bac");
        var lab=isEx?"Exersează capitolul "+n:(num?num.textContent+" · ":"")+(t?t.textContent.split(":")[0]:"");
        var on=(q.id===act&&!vis.hidden&&vis.id==="v-cap"+n);
        h+='<li><a href="#'+q.id+'"'+(on?' aria-current="true"':'')+'>'+lab+(p.read[q.id]?' <i>✓</i>':'')+'</a></li>';});
      h+='</ul></div>';}
    setH(box,h+'</div>');
    box.querySelector(".toc-x").addEventListener("click",close);
  }
  function open(){build();box.hidden=false;btn.setAttribute("aria-expanded","true");document.documentElement.classList.add("toc-open");var c=box.querySelector('[aria-current]');if(c)c.scrollIntoView({block:"center"});}
  function close(){box.hidden=true;btn.setAttribute("aria-expanded","false");document.documentElement.classList.remove("toc-open");}
  btn.addEventListener("click",function(){box.hidden?open():close();});
  box.addEventListener("click",function(ev){if(ev.target===box||(ev.target.closest&&ev.target.closest("a")))close();});
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&!box.hidden)close();});
  window.addEventListener("hashchange",close);
})();
