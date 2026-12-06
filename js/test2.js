/* ================= 18 nov 2026: cele 6 idei din pagina de istorie a lui Marius (Cristian: „Toate 6”) ================= */
var NB="̄";

/* ---------- 1. întrebări de așezat pe grupe și de pus în ordine ---------- */
var SP_TERMS={vid:["centaur","unicorn","sirenă","zmeu","cal înaripat"],singular:["Dunărea","Carpații","capitala României","Luna, satelitul Pământului","cel mai înalt munte din România"],general:["elev","râu","carte","munte","oraș"]};
var SP_COMP=[
  {q:"Obversa conversei propoziției SeP",s:["Citești cerința de la coadă: primul pas e conversa.","Conversa: SeP → PeS.","Obversa rezultatului: PeS → PaS"+NB+".","Scrii rezultatul în limbaj natural."]},
  {q:"Conversa obversei propoziției SoP",s:["Citești cerința de la coadă: primul pas e obversa.","Obversa: SoP → SiP"+NB+".","Conversa rezultatului: SiP"+NB+" → P"+NB+"iS.","Scrii rezultatul în limbaj natural."]},
  {q:"Conversa obversei propoziției SaP",s:["Citești cerința de la coadă: primul pas e obversa.","Obversa: SaP → SeP"+NB+".","Conversa rezultatului: SeP"+NB+" → P"+NB+"eS.","Scrii rezultatul în limbaj natural."]},
  {q:"Obversa conversei propoziției SiP",s:["Citești cerința de la coadă: primul pas e conversa.","Conversa: SiP → PiS.","Obversa rezultatului: PiS → PoS"+NB+".","Scrii rezultatul în limbaj natural."]},
  {q:"Obversa conversei propoziției SaP",s:["Citești cerința de la coadă: primul pas e conversa.","Conversa, prin accident: SaP → PiS.","Obversa rezultatului: PiS → PoS"+NB+".","Scrii rezultatul în limbaj natural."]}
];
var SPECIAL={
  1:[function(){var it=[];["vid","singular","general"].forEach(function(g){shuffle(SP_TERMS[g]).slice(0,2).forEach(function(t){it.push({t:"„"+t+"”",g:g});});});
      return {kind:"sort",q:"Așază fiecare termen la grupa lui, după extensiune.",groups:["vid","singular","general"],items:shuffle(it),e:"Vid: nu numește niciun obiect care există. Singular: numește un singur obiect. General: numește mai multe obiecte.",les:"c1l3"};}],
  2:[function(){var p=pick(PAIRS),used={},it=[],ts=shuffle(["A","E","I","O"]).concat(shuffle(["A","E","I","O"]).slice(0,2));
      ts.forEach(function(t){var n={A:3,E:2,I:3,O:2}[t],v=rnd(n),g=0;while(used[t+v]&&g++<6)v=(v+1)%n;used[t+v]=1;it.push({t:sentence(t,p,v),g:t});});
      return {kind:"sort",q:"Așază fiecare propoziție la tipul ei.",groups:["A","E","I","O"],items:shuffle(it),e:"„Toți”, „orice”, „fiecare” dau A; „niciun” și „nu există niciun” dau E; „unii”, „există”, „câțiva” dau I; „unii ... nu” și „nu toți” dau O.",les:"c2l2"};}],
  3:[function(){var c=pick(SP_COMP);return {kind:"order",q:"Pune în ordine pașii pentru: „"+c.q+"”.",steps:c.s,e:"Ordinea se citește de la coadă spre cap: ultimul cuvânt din cerință e primul pas. La fiecare pas scrii forma, iar la sfârșit traduci.",les:"c3l5"};}],
  4:[function(){var it=[],seen={};
      while(it.length<3){var f=pick([1,2,3,4]),m=pick(STRONG[f]),k=m+"-"+f;if(seen[k])continue;seen[k]=1;it.push({t:k,g:"valid"});}
      while(it.length<6){var f2=pick([1,2,3,4]),T3="AEIO",m2=T3[rnd(4)]+T3[rnd(4)]+T3[rnd(4)],k2=m2+"-"+f2;if(seen[k2]||sylValid(f2,m2[0],m2[1],m2[2]))continue;seen[k2]=1;it.push({t:k2,g:"nevalid"});}
      return {kind:"sort",q:"Așază fiecare mod la locul lui: valid sau nevalid.",groups:["valid","nevalid"],items:shuffle(it),e:"Treci prin reguli: mediul distribuit măcar o dată, niciun termen distribuit doar în concluzie, nu două negative, nu două particulare, calitatea și cantitatea concluziei potrivite cu premisele.",les:"c4l3"};},
     function(){var f=pick([1,2,3,4]),m=pick(STRONG[f]);return {kind:"order",q:"Verifici cu diagrame Venn modul "+m+"-"+f+". Pune pașii în ordine.",steps:["Desenezi trei cercuri și le notezi S, P și M.","Desenezi premisa universală, prin hașurare.","Desenezi premisa particulară, cu un x (dacă există).","Te uiți dacă desenul arată deja concluzia.","Scrii decizia: modul e valid sau nevalid."],e:"Întâi universalele, apoi particularele. Pentru concluzie nu desenezi nimic: doar verifici.",les:"c4l4"};}]
};
function specialQ(host,it,onAns){
  var w=document.createElement("div");w.className="qitem sp";
  setH(w,'<div class="tag">'+(it.tag||"")+'</div><div class="qt">'+it.q+'</div><div class="sp-body"></div><div class="sp-foot"></div><div class="expl" hidden></div>');
  var body=w.querySelector(".sp-body"),foot=w.querySelector(".sp-foot"),ex=w.querySelector(".expl"),done=false;
  function finish(ok,extra){done=true;ex.hidden=false;setH(ex,(ok?"<b>Corect.</b> ":"<b>Nu chiar.</b> ")+(extra||"")+it.e+(it.les?lesLink(it.les):""));onAns(ok);}
  if(it.kind==="sort"){
    var pickd={};
    it.items.forEach(function(x,i){var r=document.createElement("div");r.className="sp-row";setH(r,'<span class="sp-t">'+escH(x.t)+'</span><span class="sp-g">'+it.groups.map(function(g){return '<button type="button" class="chip" data-g="'+g+'" aria-pressed="false">'+g+'</button>';}).join("")+'</span>');
      each(r.querySelectorAll("[data-g]"),function(b){b.addEventListener("click",function(){if(done)return;pickd[i]=b.dataset.g;each(r.querySelectorAll("[data-g]"),function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});upd();});});body.appendChild(r);});
    setH(foot,'<span class="sp-left"></span><button type="button" class="btn sp-check" disabled>Verifică</button>');
    var left=foot.querySelector(".sp-left"),chk=foot.querySelector(".sp-check");
    function upd(){var n=it.items.length-Object.keys(pickd).length;left.textContent=n?"Mai ai de așezat: "+n:"Toate sunt așezate.";chk.disabled=!!n;}
    upd();
    chk.addEventListener("click",function(){if(done)return;var ok=true;chk.disabled=true;
      each(body.children,function(r,i){var good=pickd[i]===it.items[i].g;if(!good)ok=false;r.classList.add(good?"sp-ok":"sp-ko");
        each(r.querySelectorAll("[data-g]"),function(c){c.disabled=true;if(c.dataset.g===it.items[i].g)c.classList.add("sp-right");});});
      finish(ok,ok?"":"Locul corect e marcat la fiecare rând. ");});
  }else{
    var order=shuffle(it.steps.map(function(_,i){return i;}));if(order.every(function(v,i){return v===i;}))order.reverse();
    function draw(){setH(body,'<div class="sp-end">primul pas</div>'+order.map(function(k,i){return '<div class="sp-step" data-k="'+k+'"><span class="sp-num">'+(i+1)+'</span><span class="sp-t">'+escH(it.steps[k])+'</span><span class="sp-mv"><button type="button" class="chip" data-mv="-1" aria-label="Mută mai sus"'+(i===0||done?" disabled":"")+'>↑</button><button type="button" class="chip" data-mv="1" aria-label="Mută mai jos"'+(i===order.length-1||done?" disabled":"")+'>↓</button></span></div>';}).join("")+'<div class="sp-end">ultimul pas</div>');
      each(body.querySelectorAll(".sp-step"),function(r,i){each(r.querySelectorAll("[data-mv]"),function(b){b.addEventListener("click",function(){var j=i+(+b.dataset.mv),t=order[i];order[i]=order[j];order[j]=t;
        var els=[].slice.call(body.querySelectorAll(".sp-step"));vzFlip(els,draw,300);});});});}
    draw();setH(foot,'<span></span><button type="button" class="btn sp-check">Verifică ordinea</button>');
    var ck=foot.querySelector(".sp-check");
    ck.addEventListener("click",function(){if(done)return;ck.disabled=true;var ok=order.every(function(v,i){return v===i;});done=true;draw();
      each(body.querySelectorAll(".sp-step"),function(r,i){r.classList.add(order[i]===i?"sp-ok":"sp-ko");});done=false;
      finish(ok,ok?"":"Ordinea bună: "+it.steps.map(function(s,i){return (i+1)+". "+s;}).join(" ")+" ");});
  }
  host.appendChild(w);
}

/* ---------- 2. „Mâine am test” în fiecare lecție ---------- */
each(allLessons(),function(l){
  var n=capOfLes(l.id),q=l.querySelector(".q");if(!q)return;
  var a=document.createElement("a");a.className="t10-btn";a.href="#bac";a.dataset.t10cap=n;
  setH(a,'<b>Mâine am test</b><span>10 întrebări din capitolul '+n+'</span>');
  q.parentNode.insertBefore(a,q.nextSibling);
});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-t10cap]");if(!a)return;T10_REQ=+a.dataset.t10cap;});

/* ---------- 3. șabloanele pentru răspunsurile scrise ---------- */
function tplBox(id,title,lead){var l=$(id);if(!l)return null;var q=l.querySelector(".quiz");if(!q)return null;
  var d=document.createElement("div");d.className="box tpl";setH(d,'<h3>'+title+'</h3><p class="hint">'+lead+'</p><div class="tpl-in"></div>');q.parentNode.insertBefore(d,q);return d.querySelector(".tpl-in");}
function selH(name,opts){return '<select data-s="'+name+'"><option value="">alege</option>'+opts.map(function(o){return '<option>'+escH(o)+'</option>';}).join("")+'</select>';}
/* II.D: explicația de ce un raționament e incorect */
(function tplD(){
  var host=tplBox("c3l6","Scrie explicația ca la bac (II.D.c)","Alege bucățile, apoi primești fraza întreagă, cum o scrii pe foaie.");if(!host)return;
  var TY=["universal afirmativă","universal negativă","particular afirmativă","particular negativă"];
  var CASES=[{f:"SaP → PaS",n:"lui Andrei",t:"P",p:["predicat","universal afirmativă"],c:["subiect","universal afirmativă"]},
    {f:"SoP → PoS",n:"Mariei",t:"S",p:["subiect","particular negativă"],c:["predicat","particular negativă"]},
    {f:"SiP → SaP",n:"lui Radu",t:"S",p:["subiect","particular afirmativă"],c:["subiect","universal afirmativă"]},
    {f:"SiP → PaS",n:"Ioanei",t:"P",p:["predicat","particular afirmativă"],c:["subiect","universal afirmativă"]},
    {f:"SaP → PeS",n:"lui Vlad",t:"P",p:["predicat","universal afirmativă"],c:["subiect","universal negativă"]}];
  var cur;
  function draw(){cur=pick(CASES);
    setH(host,'<p class="tpl-q">Raționamentul '+cur.n+': <b class="mono">'+cur.f+'</b> e incorect. De ce?</p>'+
      '<div class="tpl-row"><span>Termenul care încalcă regula:</span>'+selH("t",["S","P"])+'</div>'+
      '<div class="tpl-row"><span>În premisă e nedistribuit, ca</span>'+selH("pr",["subiect","predicat"])+'<span>într-o propoziție</span>'+selH("pt",TY)+'</div>'+
      '<div class="tpl-row"><span>În concluzie e distribuit, ca</span>'+selH("cr",["subiect","predicat"])+'<span>într-o propoziție</span>'+selH("ct",TY)+'</div>'+
      '<div class="row2"><button type="button" class="btn tpl-go">Verifică</button><button type="button" class="chip tpl-new">Alt raționament</button></div><div class="tpl-out" hidden></div>');
    host.querySelector(".tpl-new").addEventListener("click",draw);
    host.querySelector(".tpl-go").addEventListener("click",function(){
      var v={};each(host.querySelectorAll("select"),function(s){v[s.dataset.s]=s.value;});
      var want={t:cur.t,pr:cur.p[0],pt:cur.p[1],cr:cur.c[0],ct:cur.c[1]},bad=0;
      each(host.querySelectorAll("select"),function(s){var ok=s.value===want[s.dataset.s];s.classList.toggle("tpl-ok",ok);s.classList.toggle("tpl-ko",!ok);if(!ok)bad++;});
      var o=host.querySelector(".tpl-out");o.hidden=false;
      setH(o,(bad?'<b>Mai ai de corectat '+bad+(bad===1?' bucată':' bucăți')+'.</b> Fraza corectă este:':'<b>Corect.</b> Pe foaie scrii:')+'<blockquote>„Raționamentul '+cur.n+' este incorect, deoarece termenul '+cur.t+' este nedistribuit în premisă ('+cur.p[0]+' într-o propoziție '+cur.p[1]+') și distribuit în concluzie ('+cur.c[0]+' într-o propoziție '+cur.c[1]+'), ceea ce încalcă legea distribuirii termenilor.”</blockquote>');});
  }
  draw();
})();
/* III.D: regula încălcată, altă regulă, o definiție greșită */
(function tplDef(){
  var host=tplBox("c1l5","Scrie răspunsul ca la bac (III.D)","Alege regulile, apoi primești răspunsul complet la a), b) și c).");if(!host)return;
  var KEYS=Object.keys(RULES),cur;
  function draw(){cur=pick(DEFS);
    setH(host,'<p class="tpl-q">Se dă definiția: <b>„'+escH(cur[0].replace(/\.$/,""))+'”</b></p>'+
      '<div class="tpl-row"><span>a) Regula încălcată:</span>'+selH("a",KEYS.map(function(k){return RULES[k];}))+'</div>'+
      '<div class="tpl-row"><span>b) O altă regulă a definirii:</span>'+selH("b",KEYS.map(function(k){return RULES[k];}))+'</div>'+
      '<div class="row2"><button type="button" class="btn tpl-go">Verifică</button><button type="button" class="chip tpl-new">Altă definiție</button></div><div class="tpl-out" hidden></div>');
    host.querySelector(".tpl-new").addEventListener("click",draw);
    host.querySelector(".tpl-go").addEventListener("click",function(){
      var a=host.querySelector('[data-s="a"]'),b=host.querySelector('[data-s="b"]'),okA=a.value===RULES[cur[1]],kb=KEYS.filter(function(k){return RULES[k]===b.value;})[0],okB=!!kb&&kb!==cur[1];
      a.classList.toggle("tpl-ok",okA);a.classList.toggle("tpl-ko",!okA);b.classList.toggle("tpl-ok",okB);b.classList.toggle("tpl-ko",!okB);
      var o=host.querySelector(".tpl-out");o.hidden=false;var useB=okB?kb:KEYS.filter(function(k){return k!==cur[1];})[0];
      setH(o,(okA&&okB?'<b>Corect.</b> Pe foaie scrii:':'<b>Nu chiar.</b> '+(!okA?'Regula încălcată e alta. ':'')+(!okB?'La b) alegi o regulă diferită de cea de la a). ':'')+'Un răspuns corect:')+
        '<blockquote>a) '+RULES[cur[1]]+'<br>b) '+RULES[useB]+'<br>c) '+RULEMODEL[useB]+'</blockquote><p class="hint">La c) definiția trebuie să încalce exact regula de la b).</p>');});
  }
  draw();
})();
/* III.B: silogism valid pentru o concluzie dată */
(function tplSyl(){
  var host=tplBox("c4l5","Construiește silogismul pas cu pas (III.B)","Trei alegeri, apoi primești silogismul formal și în limbaj natural.");if(!host)return;
  var MOD={A:"AAA-1",E:"EAE-1",I:"AII-1",O:"EIO-1"},cur;
  function low(s){return s.charAt(0).toLowerCase()+s.slice(1);}
  function draw(){var tr=pick(TRIPLES),t=pick(["A","E","I","O"]);cur={tr:tr,t:t};
    setH(host,'<p class="tpl-q">Construiți un silogism valid care să aibă drept concluzie propoziția: <b>„'+escH(sent(t,tr.S,tr.P).replace(/\.$/,""))+'”</b></p>'+
      '<div class="tpl-row"><span>1. Tipul concluziei:</span>'+selH("t",["A","E","I","O"])+'</div>'+
      '<div class="tpl-row"><span>2. Modul din figura 1:</span>'+selH("m",["AAA-1","EAE-1","AII-1","EIO-1"])+'</div>'+
      '<div class="tpl-row"><span>3. Termenul mediu:</span>'+selH("M",shuffle([tr.M.pl,tr.S.pl,tr.P.pl]))+'</div>'+
      '<div class="row2"><button type="button" class="btn tpl-go">Verifică</button><button type="button" class="chip tpl-new">Altă concluzie</button></div><div class="tpl-out" hidden></div>');
    host.querySelector(".tpl-new").addEventListener("click",draw);
    host.querySelector(".tpl-go").addEventListener("click",function(){
      var want={t:t,m:MOD[t],M:tr.M.pl},bad=0;
      each(host.querySelectorAll("select"),function(s){var ok=s.value===want[s.dataset.s];s.classList.toggle("tpl-ok",ok);s.classList.toggle("tpl-ko",!ok);if(!ok)bad++;});
      var maj=(t==="A"||t==="I")?"A":"E",min=(t==="A"||t==="E")?"A":"I",S=tr.S,P=tr.P,M=tr.M;
      var o=host.querySelector(".tpl-out");o.hidden=false;
      setH(o,(bad?'<b>Mai ai de corectat '+bad+(bad===1?' alegere':' alegeri')+'.</b> '+(host.querySelector('[data-s="M"]').value&&host.querySelector('[data-s="M"]').value!==M.pl?'Termenul mediu nu poate fi un termen din concluzie. ':'')+'Un răspuns corect:':'<b>Corect.</b> Pe foaie scrii:')+
        '<blockquote><span class="mono">M'+maj.toLowerCase()+'P, S'+min.toLowerCase()+'M / S'+t.toLowerCase()+'P ('+MOD[t]+')</span><br>'+sent(maj,M,P)+' '+sent(min,S,M)+' Deci '+low(sent(t,S,P))+'</blockquote>');});
  }
  draw();
})();

/* ---------- 4. butonul de temă ---------- */
(function theme(){
  var KEY="logica.tema",root=document.documentElement,saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
  if(saved==="light"||saved==="dark")root.dataset.theme=saved;
  var nav=document.querySelector(".top .nav");if(!nav)return;
  var b=document.createElement("button");b.type="button";b.className="tocbtn themebtn";
  function isDark(){return root.dataset.theme?root.dataset.theme==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;}
  function lab(){var d=isDark();b.textContent="◐";b.classList.toggle("dk",d);b.setAttribute("aria-label",d?"Trece la tema deschisă":"Trece la tema închisă");}
  b.addEventListener("click",function(){var t=isDark()?"light":"dark";root.dataset.theme=t;try{localStorage.setItem(KEY,t);}catch(e){}lab();});
  nav.appendChild(b);lab();
})();

/* ---------- 5. stările lecțiilor și testele, în caiet ---------- */
function lesState(p,id){var q=p.quiz[id];if(q&&q.tot>=5&&q.ok/q.tot>=0.8)return "stăpânită";if(q&&q.tot)return "încercată";if(p.read[id])return "deschisă";return "";}
function caietMore(){
  var p=prog(),ls=allLessons(),n={deschisă:0,încercată:0,stăpânită:0};
  var h='<div class="widget"><h2>Lecțiile tale</h2><p class="hint"><b>Deschisă</b>: ai citit-o. <b>Încercată</b>: ai răspuns la întrebările ei. <b>Stăpânită</b>: cel puțin 5 răspunsuri și 80% corecte.</p><div class="st-grid">';
  ls.forEach(function(l){var s=lesState(p,l.id);if(s)n[s]++;h+='<a href="#'+l.id+'" class="st st-'+(s?{"deschisă":"d","încercată":"i","stăpânită":"s"}[s]:"0")+'" style="--cc:var(--c'+capOfLes(l.id)+')"><b>'+lesNum(l.id)+'</b><span>'+(s||"necitită")+'</span></a>';});
  h+='</div><p class="hint">'+n.stăpânită+' stăpânite, '+n.încercată+' încercate, '+n.deschisă+' doar deschise, din '+ls.length+'.</p></div>';
  var ts=(p.tests||[]).slice(-10);
  h+='<div class="widget"><h2>Testele de 10 întrebări</h2>'+(ts.length?'<div class="st-tests">'+ts.map(function(t){var d=new Date(t.t);return '<span><b>'+t.ok+'/10</b><small>'+d.getDate()+"."+(d.getMonth()+1)+'</small></span>';}).join("")+'</div>':'<p>Niciun test încă. <a href="#bac">Dă primul test →</a></p>')+'</div>';
  return h;
}

/* ---------- 6. silogismul trimis prin link ---------- */
(function sylLink(){
  var w=$("w-syl");if(!w)return;
  var row=document.createElement("div");row.className="row2 syl-share";
  setH(row,'<button type="button" class="chip" data-share-syl="1">Trimite silogismul</button><span class="hint">Cine deschide linkul vede exact silogismul și diagrama de aici.</span>');
  var cap=$("syl-venn-cap");cap.parentNode.insertBefore(row,cap.nextSibling);
  var m=location.search.match(/[?&]silogism=([1-4])-([AEIO]{3})-(\d{1,2})/);
  if(m){$("syl-fig").value=m[1];$("syl-m1").value=m[2][0];$("syl-m2").value=m[2][1];$("syl-m3").value=m[2][2];if(TRIPLES[+m[3]])$("syl-terms").value=m[3];
    $("syl-fig").dispatchEvent(new Event("change"));if(typeof VZ_SYLSYNC==="function")VZ_SYLSYNC();
    try{history.replaceState(null,"",location.pathname+location.hash);}catch(e){}}
})();
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-share-syl]");if(!b)return;
  var k=$("syl-fig").value+"-"+$("syl-m1").value+$("syl-m2").value+$("syl-m3").value+"-"+$("syl-terms").value;
  var u=location.origin+location.pathname+"?silogism="+k+"#cap4",t="Silogismul "+$("syl-m1").value+$("syl-m2").value+$("syl-m3").value+"-"+$("syl-fig").value;
  if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return;}
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent="Linkul e copiat";},function(){prompt("Copiază linkul:",u);});else prompt("Copiază linkul:",u);
});
