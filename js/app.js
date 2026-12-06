(function(){
"use strict";
function $(id){return document.getElementById(id);}
function setH(el,s){var r=document.createRange();r.selectNodeContents(el);el.replaceChildren(r.createContextualFragment(s));}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function q_(s){return "„"+s.replace(/\.$/,"")+"”";}
function rnd(n){return Math.floor(Math.random()*n);}
function pick(a){return a[rnd(a.length)];}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function each(list,fn){Array.prototype.forEach.call(list,fn);}

/* ================= termeni și propoziții ================= */
// gs = genul la singular, gp = genul la plural (neutrul: m la singular, f la plural)
function T(sg,pl,art,gs,gp){return {sg:sg,pl:pl,art:art,gs:gs,gp:gp};}
function non(t){return {sg:"non-"+t.sg,pl:"non-"+t.pl,art:"non-"+t.art,gs:t.gs,gp:t.gp};}
var PAIRS=[
  [T("elev","elevi","elevii","m","m"),T("sportiv de performanță","sportivi de performanță","sportivii de performanță","m","m")],
  [T("carte","cărți","cărțile","f","f"),T("roman polițist","romane polițiste","romanele polițiste","m","f")],
  [T("oraș","orașe","orașele","m","f"),T("capitală de județ","capitale de județ","capitalele de județ","f","f")],
  [T("film","filme","filmele","m","f"),T("comedie","comedii","comediile","f","f")],
  [T("profesor","profesori","profesorii","m","m"),T("diriginte","diriginți","diriginții","m","m")],
  [T("plantă","plante","plantele","f","f"),T("specie ocrotită","specii ocrotite","speciile ocrotite","f","f")],
  [T("muzician","muzicieni","muzicienii","m","m"),T("compozitor","compozitori","compozitorii","m","m")],
  [T("mașină","mașini","mașinile","f","f"),T("vehicul electric","vehicule electrice","vehiculele electrice","m","f")],
  [T("poezie","poezii","poeziile","f","f"),T("sonet","sonete","sonetele","m","f")],
  [T("sportiv","sportivi","sportivii","m","m"),T("campion național","campioni naționali","campionii naționali","m","m")],
  [T("lac","lacuri","lacurile","m","f"),T("lac glaciar","lacuri glaciare","lacurile glaciare","m","f")],
  [T("tânăr","tineri","tinerii","m","m"),T("elev de liceu","elevi de liceu","elevii de liceu","m","m")]
];
function sent(t,S,P,v){
  var toti=S.gp==="m"?"toți":"toate",unii=S.gp==="m"?"unii":"unele",niciun=S.gs==="m"?"niciun":"nicio",cativa=S.gp==="m"?"câțiva":"câteva",s;
  v=v||0;
  if(t==="A")s=[toti+" "+S.art+" sunt "+P.pl,"orice "+S.sg+" este "+P.sg,"fiecare "+S.sg+" este "+P.sg][v%3];
  if(t==="E")s=[niciun+" "+S.sg+" nu este "+P.sg,"nu există "+niciun+" "+S.sg+" care să fie "+P.sg][v%2];
  if(t==="I")s=[unii+" "+S.pl+" sunt "+P.pl,"există "+S.pl+" care sunt "+P.pl,cativa+" "+S.pl+" sunt "+P.pl][v%3];
  if(t==="O")s=[unii+" "+S.pl+" nu sunt "+P.pl,"nu "+toti+" "+S.art+" sunt "+P.pl][v%2];
  return cap(s)+".";
}
function sentence(t,p,v){return sent(t,p[0],p[1],v);}
var FORMAL={A:"SaP",E:"SeP",I:"SiP",O:"SoP"};
var NAME={A:"universală afirmativă",E:"universală negativă",I:"particulară afirmativă",O:"particulară negativă"};
var TYPES=["A","E","I","O"];
function isNeg(t){return t==="E"||t==="O";}
function isPart(t){return t==="I"||t==="O";}
function distS(t){return t==="A"||t==="E";}
function distP(t){return t==="E"||t==="O";}

/* ================= întrebări ================= */
function mcq(host,item,onAns){
  var w=document.createElement("div");w.className="qitem";
  setH(w,(item.tag?'<div class="tag">'+item.tag+'</div>':'')+'<div class="qt"></div><div class="opts"></div><div class="expl" hidden></div>');
  setH(w.querySelector(".qt"),item.q);
  var opts=w.querySelector(".opts"),ex=w.querySelector(".expl");
  item.o.forEach(function(t,i){
    var b=document.createElement("button");b.type="button";b.className="opt";b.textContent=t;
    b.addEventListener("click",function(){
      var ok=i===item.a;
      each(opts.children,function(x,j){x.disabled=true;if(j===item.a)x.classList.add("right");});
      if(!ok)b.classList.add("wrong");
      ex.hidden=false;setH(ex,(ok?"<b>Corect.</b> ":"<b>Nu chiar.</b> ")+item.e+(item.pf&&typeof proofBox==="function"&&proofBox(item.les,item.pf)||(item.les&&!item.inl?lesLink(item.les):"")));
      if(onAns)onAns(ok);
    });
    opts.appendChild(b);
  });
  host.appendChild(w);
}
// amestecă variantele, păstrând răspunsul corect
function mix(q,o,a,e,tag){var idx=shuffle(o.map(function(_,i){return i;}));return {q:q,o:idx.map(function(i){return o[i];}),a:idx.indexOf(a),e:e,tag:tag};}

/* ================= capitolul 2: pătratul ================= */
function deduce(k,v){
  var r={A:null,E:null,I:null,O:null};r[k]=v;
  r[{A:"O",O:"A",E:"I",I:"E"}[k]]=!v;
  if(k==="A"&&v){r.E=false;r.I=true;}
  if(k==="E"&&v){r.A=false;r.O=true;}
  if(k==="I"&&!v){r.O=true;r.A=false;}
  if(k==="O"&&!v){r.I=true;r.E=false;}
  return r;
}
var RELNAME={AE:"contrare",AI:"subalterne",AO:"contradictorii",EI:"contradictorii",EO:"subalterne",IO:"subcontrare"};
function rel(a,b){return RELNAME[[a,b].sort().join("")];}
function why(g,v,k,res){
  var r=rel(g,k);
  if(res===null){
    if(r==="contrare")return "contrarele pot fi amândouă false";
    if(r==="subcontrare")return "subcontrarele pot fi amândouă adevărate";
    return (g==="A"||g==="E")?"falsul supraalternei nu coboară":"adevărul subalternei nu urcă";
  }
  if(r==="contradictorii")return "contradictoriile au valori opuse";
  if(r==="contrare")return "contrarele nu pot fi ambele adevărate";
  if(r==="subcontrare")return "subcontrarele nu pot fi ambele false";
  return res?"adevărul coboară de la "+g:"falsul urcă de la "+g;
}
(function square(){
  var sqPair=$("sq-pair"),sqEl=$("square");if(!sqEl)return;
  var sq={pair:0,given:"A",val:true};
  PAIRS.forEach(function(p,i){var o=document.createElement("option");o.value=String(i);o.textContent=cap(p[0].pl)+" și "+p[1].pl;sqPair.appendChild(o);});
  sqPair.addEventListener("change",function(){sq.pair=+sqPair.value;render();});
  $("sq-reset").addEventListener("click",function(){sq.given=null;render();});
  function vt(x){return x===true?"adevărată":x===false?"falsă":"nu se știe";}
  function vc(x){return x===true?"v-t":x===false?"v-f":"v-u";}
  function corner(k){
    var p=PAIRS[sq.pair],res=sq.given?deduce(sq.given,sq.val):{A:null,E:null,I:null,O:null},isG=sq.given===k,x=res[k];
    var b=document.createElement("button");b.type="button";
    b.className="corner"+(isG?" given":"")+(x===true?" c-t":x===false?" c-f":"");
    var w=!sq.given?"atinge ca să spui ce știi":isG?"asta știi tu":why(sq.given,sq.val,k,x);
    setH(b,'<div class="row1"><span class="letter t'+k+'">'+k+'</span><span class="val '+vc(x)+'">'+(sq.given?vt(x):"?")+'</span></div><span class="formal">'+FORMAL[k]+'</span><span class="sent">'+sentence(k,p)+'</span><span class="why">'+w+'</span>');
    b.setAttribute("aria-label",k+". "+sentence(k,p)+" "+(sq.given?vt(x):"valoare necunoscută"));
    b.addEventListener("click",function(){
      if(sq.given!==k){sq.given=k;sq.val=true;}else if(sq.val===true){sq.val=false;}else{sq.given=null;}
      render();
    });
    return b;
  }
  function relCell(c,t){var d=document.createElement("div");d.className="rel "+c;d.textContent=t;return d;}
  function render(){
    sqEl.replaceChildren();
    sqEl.appendChild(corner("A"));sqEl.appendChild(relCell("h","contrare"));sqEl.appendChild(corner("E"));
    sqEl.appendChild(relCell("v","subalterne"));
    var x=document.createElement("div");x.className="rel x";
    setH(x,'<svg viewBox="0 0 56 36" aria-hidden="true"><line x1="4" y1="3" x2="52" y2="33" style="stroke:currentColor;stroke-width:2"/><line x1="52" y1="3" x2="4" y2="33" style="stroke:currentColor;stroke-width:2"/></svg><span>contradictorii</span>');
    sqEl.appendChild(x);
    sqEl.appendChild(relCell("v","subalterne"));
    sqEl.appendChild(corner("I"));sqEl.appendChild(relCell("h","subcontrare"));sqEl.appendChild(corner("O"));
    if(VZ_READY)sqFlow(sqEl,sq.given);
  }
  render();
})();
(function deduceTable(){
  var tb=$("deduce-tbl");if(!tb)return;
  TYPES.forEach(function(k){[true,false].forEach(function(v){
    var r=deduce(k,v),tr=document.createElement("tr"),h='<td><b class="mono t'+k+'">'+k+'</b> e '+(v?"adevărată":"falsă")+'</td>';
    TYPES.forEach(function(c){var x=r[c];h+='<td class="mono '+(x===true?"c-true":x===false?"c-false":"c-unk")+'">'+(c===k?"·":x===true?"A":x===false?"F":"?")+'</td>';});
    setH(tr,h);tb.appendChild(tr);
  });});
})();
(function anatomy(){
  var aB=$("anat-btns"),aEl=$("anat");if(!aB)return;
  var ANAT=[
    [["Unii","cuantor","q"],["elevi performanți","subiect logic","s"],["sunt","copulă","c"],["olimpici internaționali","predicat logic","p"]],
    [["Toate","cuantor","q"],["semnele de circulație","subiect logic","s"],["sunt","copulă","c"],["benefice evitării accidentelor","predicat logic","p"]],
    [["Niciun","cuantor","q"],["cerc","subiect logic","s"],["nu este","copulă","c"],["figură geometrică cu laturi și unghiuri","predicat logic","p"]],
    [["Unii","cuantor","q"],["tineri","subiect logic","s"],["nu sunt","copulă","c"],["elevi de liceu","predicat logic","p"]]
  ];
  function render(i){
    setH(aEl,ANAT[i].map(function(x){return '<span class="part p-'+x[2]+'"><b>'+x[0]+'</b><small>'+x[1]+'</small></span>';}).join(""));
    each(aB.children,function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false");});
  }
  ANAT.forEach(function(a,i){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=a[0][0]+" "+a[1][0]+"…";b.addEventListener("click",function(){render(i);});aB.appendChild(b);});
  render(0);
})();
function circ(cx,cy,r,dist,col){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" style="fill:none;stroke:'+col+';stroke-width:'+(dist?3.5:2)+(dist?'':';stroke-dasharray:6 5')+'"/>';}
function lab(x,y,t,col,size){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+col+';font-family:JetBrains Mono,monospace;font-weight:700;font-size:'+(size||18)+'px">'+t+'</text>';}
(function euler(){
  var euB=$("eu-btns"),euS=$("eu-svg"),euC=$("eu-cap");if(!euB)return;
  var EU={
    A:{cap:"A · Toți elevii sunt sportivi. Cercul elevilor stă întreg în cel al sportivilor. Vorbim despre toți elevii (S distribuit), dar nu despre toți sportivii (P nedistribuit).",S:1,P:0},
    E:{cap:"E · Niciun elev nu este sportiv. Cercurile nu se ating. Fiecare elev e în afara întregii clase a sportivilor: ambii termeni sunt distribuiți.",S:1,P:1},
    I:{cap:"I · Unii elevi sunt sportivi. Vorbim doar despre zona comună: o parte din elevi și o parte din sportivi. Niciun termen nu e distribuit.",S:0,P:0},
    O:{cap:"O · Unii elevi nu sunt sportivi. Vorbim doar despre o parte din elevi (S nedistribuit), pe care îi scoatem din toată clasa sportivilor (P distribuit).",S:0,P:1}
  };
  function render(k){
    var d=EU[k],sC="var(--tA)",pC="var(--tE)",h="";
    var defs='<defs><pattern id="eu-hat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" style="stroke:var(--muted);stroke-width:2"/></pattern><clipPath id="eu-cS"><circle cx="150" cy="110" r="70"/></clipPath><mask id="eu-mO"><rect width="420" height="230" style="fill:#fff"/><circle cx="250" cy="110" r="80" style="fill:#000"/></mask></defs>';
    if(k==="A"){h=circ(210,115,95,d.P,pC)+circ(185,120,48,d.S,sC)+lab(185,126,"S",sC)+lab(275,62,"P",pC);}
    else if(k==="E"){h=circ(110,115,70,d.S,sC)+circ(305,115,75,d.P,pC)+lab(110,121,"S",sC)+lab(305,121,"P",pC);}
    else{
      var hat=k==="I"?'<g clip-path="url(#eu-cS)"><circle cx="250" cy="110" r="80" style="fill:url(#eu-hat)"/></g>':'<circle cx="150" cy="110" r="70" style="fill:url(#eu-hat)" mask="url(#eu-mO)"/>';
      h=hat+circ(150,110,70,d.S,sC)+circ(250,110,80,d.P,pC)+lab(100,62,"S",sC)+lab(305,55,"P",pC);
    }
    setH(euS,'<svg viewBox="0 0 420 230" role="img" aria-label="Diagrama pentru tipul '+k+'">'+defs+h+'</svg>');
    euC.textContent=d.cap;
    each(euB.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k?"true":"false");});
  }
  TYPES.forEach(function(k){var b=document.createElement("button");b.type="button";b.className="chip";b.dataset.k=k;setH(b,'<b class="mono t'+k+'">'+k+'</b> '+NAME[k]);b.addEventListener("click",function(){render(k);});euB.appendChild(b);});
  render("O");
})();

/* ================= capitolul 1 ================= */
var RELS={
  ident:{name:"identitate",cap:"Identitate: A și B au exact aceleași obiecte. Exemplu: „Eminescu” și „autorul Luceafărului”.",tv:{A:true,E:false,I:true,O:false}},
  sub:{name:"A subordonat lui B",cap:"Subordonare: A (specia) e cuprins în B (genul). Exemplu: A = licean, B = elev.",tv:{A:true,E:false,I:true,O:false}},
  supra:{name:"A supraordonat lui B",cap:"Supraordonare: A (genul) îl cuprinde pe B (specia). Exemplu: A = elev, B = licean.",tv:{A:false,E:false,I:true,O:true}},
  incr:{name:"încrucișare",cap:"Încrucișare: A și B au o parte din obiecte comune. Exemplu: A = profesor, B = părinte.",tv:{A:false,E:false,I:true,O:true}},
  contrar:{name:"contrarietate",cap:"Contrarietate: A și B nu au nimic comun și mai rămân obiecte în gen. Exemplu: A = alb, B = negru, genul = culoare.",tv:{A:false,E:true,I:false,O:true}},
  contrad:{name:"contradicție",cap:"Contradicție: A și B nu au nimic comun și împreună acoperă tot genul. Exemplu: A = vertebrat, B = nevertebrat.",tv:{A:false,E:true,I:false,O:true}}
};
var RELKEYS=Object.keys(RELS);
var AB=[T("A","A","A","m","m"),T("B","B","B","m","m")];
function abSent(t){return {A:"Toți A sunt B.",E:"Niciun A nu este B.",I:"Unii A sunt B.",O:"Unii A nu sunt B."}[t];}
(function relWidget(){
  var bb=$("rel-btns");if(!bb)return;
  var aC="var(--tA)",bC="var(--tE)";
  function draw(k){
    var h="",defs='<defs><pattern id="rl-hat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" style="stroke:var(--tE);stroke-width:1.5"/></pattern><mask id="rl-m"><rect width="420" height="230" style="fill:#fff"/><circle cx="210" cy="118" r="70" style="fill:#000"/></mask></defs>';
    if(k==="ident")h=circ(205,115,85,1,aC)+circ(215,115,85,1,bC)+lab(210,121,"A = B","var(--ink)");
    if(k==="sub")h=circ(220,115,100,1,bC)+circ(185,125,50,1,aC)+lab(185,131,"A",aC)+lab(285,70,"B",bC);
    if(k==="supra")h=circ(220,115,100,1,aC)+circ(185,125,50,1,bC)+lab(185,131,"B",bC)+lab(285,70,"A",aC);
    if(k==="incr")h=circ(165,115,80,1,aC)+circ(255,115,80,1,bC)+lab(130,121,"A",aC)+lab(290,121,"B",bC);
    if(k==="contrar")h=circ(210,115,108,0,"var(--muted)")+circ(155,115,46,1,aC)+circ(265,115,46,1,bC)+lab(155,121,"A",aC)+lab(265,121,"B",bC)+lab(210,40,"gen","var(--muted)",13);
    if(k==="contrad")h='<rect x="30" y="12" width="360" height="206" rx="10" style="fill:url(#rl-hat);stroke:var(--muted);stroke-width:2" mask="url(#rl-m)"/><rect x="30" y="12" width="360" height="206" rx="10" style="fill:none;stroke:var(--muted);stroke-width:2"/>'+circ(210,118,70,1,aC)+lab(210,124,"A",aC)+'<text x="60" y="40" style="fill:var(--tE);font-family:JetBrains Mono,monospace;font-weight:700;font-size:15px">B = non-A</text>';
    setH($("rel-svg"),'<svg viewBox="0 0 420 230" role="img" aria-label="Diagrama Euler: '+RELS[k].name+'">'+defs+h+'</svg>');
    $("rel-cap").textContent=RELS[k].cap;
    setH($("rel-truth"),TYPES.map(function(t){var v=RELS[k].tv[t];return '<div><span class="formal">'+t+' · A'+t.toLowerCase()+'B</span><span>'+abSent(t)+'</span><span class="val '+(v?"v-t":"v-f")+'" style="justify-self:start">'+(v?"adevărată":"falsă")+'</span></div>';}).join(""));
    each(bb.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k?"true":"false");});
  }
  RELKEYS.forEach(function(k){var b=document.createElement("button");b.type="button";b.className="chip";b.dataset.k=k;b.textContent=RELS[k].name;b.addEventListener("click",function(){draw(k);});bb.appendChild(b);});
  draw("incr");
})();
var SHAPES=[
  {n:"patrulater oarecare",pts:"6,44 58,8 74,52 22,70",par:0,right:0,eq:0},
  {n:"trapez",pts:"6,62 74,62 58,16 22,16",par:0,right:0,eq:0},
  {n:"deltoid",pts:"40,4 66,28 40,74 14,28",par:0,right:0,eq:0},
  {n:"trapez dreptunghic",pts:"10,12 46,12 72,66 10,66",par:0,right:1,eq:0},
  {n:"paralelogram",pts:"4,62 54,62 76,18 26,18",par:1,right:0,eq:0},
  {n:"romb",pts:"40,4 70,39 40,74 10,39",par:1,right:0,eq:1},
  {n:"dreptunghi",pts:"4,20 76,20 76,60 4,60",par:1,right:1,eq:0},
  {n:"pătrat",pts:"12,8 72,8 72,68 12,68",par:1,right:1,eq:1}
];
(function extWidget(){
  var pr=$("ext-props");if(!pr)return;
  var PROPS=[["four","are patru laturi",1],["par","laturile opuse sunt paralele",0],["right","are un unghi drept",0],["eq","toate laturile sunt egale",0]];
  var st={par:0,right:0,eq:0};
  PROPS.forEach(function(p){
    var l=document.createElement("label"),c=document.createElement("input");c.type="checkbox";c.id="ext-"+p[0];
    if(p[2]){c.checked=true;c.disabled=true;}else{c.checked=p[0]==="right";st[p[0]]=c.checked?1:0;c.addEventListener("change",function(){st[p[0]]=c.checked?1:0;render();});}
    l.appendChild(c);l.appendChild(document.createTextNode(p[1]));pr.appendChild(l);
  });
  var sh=$("ext-shapes");
  SHAPES.forEach(function(s,i){var d=document.createElement("div");d.className="shape";d.id="sh"+i;
    setH(d,'<svg viewBox="0 0 80 78" aria-hidden="true"><polygon points="'+s.pts+'" style="fill:var(--soft);stroke:var(--ink);stroke-width:2"/></svg><span>'+s.n+'</span>');sh.appendChild(d);});
  function name(){
    var k=(st.par?"p":"")+(st.right?"r":"")+(st.eq?"e":"");
    return {"":"patrulater",p:"paralelogram",pr:"dreptunghi",pe:"romb",pre:"pătrat",r:"patrulater cu un unghi drept",e:"patrulater cu laturi egale (romb)",re:"patrulater cu laturi egale și un unghi drept (pătrat)"}[k];
  }
  function render(){
    var n=0;SHAPES.forEach(function(s,i){var ok=(!st.par||s.par)&&(!st.right||s.right)&&(!st.eq||s.eq);$("sh"+i).classList.toggle("out",!ok);if(ok)n++;});
    $("ext-name").textContent=name();$("ext-int").textContent=String(1+st.par+st.right+st.eq);$("ext-n").textContent=String(n);
  }
  render();
})();

/* ================= capitolul 3 ================= */
var NP="P̄",NS="S̄";
function infOf(t,S,P){
  var nP=non(P),nS=non(S);
  return {
    conv:{A:{t:"I",s:P,p:S,f:"PiS",how:"prin accident"},E:{t:"E",s:P,p:S,f:"PeS",how:"simplă"},I:{t:"I",s:P,p:S,f:"PiS",how:"simplă"},O:null}[t],
    obv:{A:{t:"E",s:S,p:nP,f:"Se"+NP},E:{t:"A",s:S,p:nP,f:"Sa"+NP},I:{t:"O",s:S,p:nP,f:"So"+NP},O:{t:"I",s:S,p:nP,f:"Si"+NP}}[t],
    cpar:{A:{t:"E",s:nP,p:S,f:NP+"eS"},E:{t:"I",s:nP,p:S,f:NP+"iS"},I:null,O:{t:"I",s:nP,p:S,f:NP+"iS"}}[t],
    ctot:{A:{t:"A",s:nP,p:nS,f:NP+"a"+NS},E:{t:"O",s:nP,p:nS,f:NP+"o"+NS},I:null,O:{t:"O",s:nP,p:nS,f:NP+"o"+NS}}[t]
  };
}
var INFNAME={conv:"Conversa",obv:"Obversa",cpar:"Contrapusa parțială",ctot:"Contrapusa totală"};
var NOREASON={conv:"O nu se convertește: S, nedistribuit ca subiect al lui O, ar ajunge distribuit ca predicat al lui O.",cpar:"I nu are contrapusă: obversa ei e o propoziție O, iar O nu se convertește.",ctot:"Fără contrapusă parțială nu există nici totală."};
(function infWidget(){
  var ty=$("inf-type"),pa=$("inf-pair");if(!ty)return;
  PAIRS.forEach(function(p,i){var o=document.createElement("option");o.value=String(i);o.textContent=p[0].pl+" / "+p[1].pl;pa.appendChild(o);});
  pa.value="0";
  function render(){
    var t=ty.value,p=PAIRS[+pa.value],r=infOf(t,p[0],p[1]);
    $("inf-given").textContent=sentence(t,p)+"  ("+FORMAL[t]+")";
    var rows=$("inf-rows");rows.replaceChildren();
    ["conv","obv","cpar","ctot"].forEach(function(k){
      var d=document.createElement("div");d.className="inf-row";var x=r[k];
      if(x)setH(d,'<span class="k">'+INFNAME[k]+'</span><span>'+sent(x.t,x.s,x.p)+'</span><span></span><span class="f">'+x.f+(x.how?" · "+x.how:"")+'</span>');
      else setH(d,'<span class="k">'+INFNAME[k]+'</span><span class="no">nu are</span><span></span><span class="f">'+NOREASON[k]+'</span>');
      rows.appendChild(d);
    });
  }
  ty.addEventListener("change",render);pa.addEventListener("change",render);render();
})();

/* ================= capitolul 4: silogismul ================= */
var TRIPLES=[
  {S:T("violonist","violoniști","violoniștii","m","m"),M:T("muzician","muzicieni","muzicienii","m","m"),P:T("artist","artiști","artiștii","m","m")},
  {S:T("trandafir","trandafiri","trandafirii","m","m"),M:T("floare","flori","florile","f","f"),P:T("plantă","plante","plantele","f","f")},
  {S:T("pătrat","pătrate","pătratele","m","f"),M:T("dreptunghi","dreptunghiuri","dreptunghiurile","m","f"),P:T("paralelogram","paralelograme","paralelogramele","m","f")},
  {S:T("licean","liceeni","liceenii","m","m"),M:T("elev","elevi","elevii","m","m"),P:T("persoană care învață","persoane care învață","persoanele care învață","f","f")},
  {S:T("roman","romane","romanele","m","f"),M:T("carte","cărți","cărțile","f","f"),P:T("obiect tipărit","obiecte tipărite","obiectele tipărite","m","f")},
  {S:T("pisică","pisici","pisicile","f","f"),M:T("felină","feline","felinele","f","f"),P:T("mamifer","mamifere","mamiferele","m","f")}
];
var FIG={1:[["M","P"],["S","M"]],2:[["P","M"],["S","M"]],3:[["M","P"],["M","S"]],4:[["P","M"],["M","S"]]};
function dist(t,pos){return pos===0?distS(t):distP(t);}
function sylRules(fig,t1,t2,t3){
  var F=FIG[fig],maj=F[0],min=F[1];
  var mInMaj=dist(t1,maj.indexOf("M")),mInMin=dist(t2,min.indexOf("M"));
  var pInMaj=dist(t1,maj.indexOf("P")),sInMin=dist(t2,min.indexOf("S"));
  var n1=isNeg(t1),n2=isNeg(t2),n3=isNeg(t3),p1=isPart(t1),p2=isPart(t2),p3=isPart(t3);
  return [
    {id:1,ok:mInMaj||mInMin,txt:"Termenul mediu e distribuit în cel puțin o premisă.",bad:"Termenul mediu nu e distribuit în nicio premisă."},
    {id:2,ok:!distP(t3)||pInMaj,txt:"Termenul major nu e distribuit în concluzie fără să fie distribuit în majoră.",bad:"Termenul major e distribuit în concluzie, dar nu și în premisa majoră."},
    {id:2,ok:!distS(t3)||sInMin,txt:"Termenul minor nu e distribuit în concluzie fără să fie distribuit în minoră.",bad:"Termenul minor e distribuit în concluzie, dar nu și în premisa minoră."},
    {id:3,ok:!(n1&&n2),txt:"Nu sunt două premise negative.",bad:"Ambele premise sunt negative."},
    {id:4,ok:(n1||n2)?n3:!n3,txt:"Calitatea concluziei se potrivește cu premisele.",bad:(n1||n2)?"O premisă e negativă, dar concluzia e afirmativă.":"Ambele premise sunt afirmative, dar concluzia e negativă."},
    {id:5,ok:!(p1&&p2),txt:"Nu sunt două premise particulare.",bad:"Ambele premise sunt particulare."},
    {id:6,ok:(p1||p2)?p3:true,txt:"Cantitatea concluziei se potrivește cu premisele.",bad:"O premisă e particulară, dar concluzia e universală."}
  ];
}
function sylValid(f,a,b,c){return sylRules(f,a,b,c).every(function(r){return r.ok;});}
var STRONG={1:["AAA","EAE","AII","EIO"],2:["EAE","AEE","EIO","AOO"],3:["AAI","IAI","AII","EAO","OAO","EIO"],4:["AAI","AEE","IAI","EAO","EIO"]};
function sylLines(fig,t1,t2,t3,tr){
  var F=FIG[fig],maj=F[0],min=F[1];
  return [
    {s:sent(t1,tr[maj[0]],tr[maj[1]]),f:maj[0]+t1.toLowerCase()+maj[1]},
    {s:sent(t2,tr[min[0]],tr[min[1]]),f:min[0]+t2.toLowerCase()+min[1]},
    {s:sent(t3,tr.S,tr.P),f:"S"+t3.toLowerCase()+"P"}
  ];
}
// Venn: regiuni după apartenența la S, P, M ("110" = în S, în P, nu în M)
var REG=["100","010","001","110","101","011","111"];
var IDX={S:0,P:1,M:2};
var CEN={"100":[112,82],"010":[288,82],"001":[200,250],"110":[200,62],"101":[148,170],"011":[252,170],"111":[200,130]};
function vennEval(fig,t1,t2,t3){
  var F=FIG[fig],shade={},xs=[];
  var prem=[[t1,F[0]],[t2,F[1]]];
  function inn(r,L){return r[IDX[L]]==="1";}
  prem.forEach(function(q){var t=q[0],X=q[1][0],Y=q[1][1];
    if(t==="A")REG.forEach(function(r){if(inn(r,X)&&!inn(r,Y))shade[r]=1;});
    if(t==="E")REG.forEach(function(r){if(inn(r,X)&&inn(r,Y))shade[r]=1;});
  });
  prem.forEach(function(q){var t=q[0],X=q[1][0],Y=q[1][1];
    if(t==="I"||t==="O"){var c=REG.filter(function(r){return inn(r,X)&&(t==="I"?inn(r,Y):!inn(r,Y))&&!shade[r];});if(c.length)xs.push(c);}
  });
  var ok;
  if(t3==="A")ok=REG.filter(function(r){return inn(r,"S")&&!inn(r,"P");}).every(function(r){return shade[r];});
  if(t3==="E")ok=REG.filter(function(r){return inn(r,"S")&&inn(r,"P");}).every(function(r){return shade[r];});
  if(t3==="I")ok=xs.some(function(c){return c.every(function(r){return inn(r,"S")&&inn(r,"P");});});
  if(t3==="O")ok=xs.some(function(c){return c.every(function(r){return inn(r,"S")&&!inn(r,"P");});});
  return {shade:shade,xs:xs,ok:ok};
}
var VNID=0;
function vennSVG(v){
  var u="vn"+(++VNID)+"-";
  var C={S:[150,110],P:[250,110],M:[200,192]},R=88,col={S:"var(--tA)",P:"var(--tE)",M:"var(--tI)"};
  var defs='<defs><pattern id="'+u+'hat" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--muted);stroke-width:2.2"/></pattern>';
  ["S","P","M"].forEach(function(L){defs+='<clipPath id="'+u+'c'+L+'"><circle cx="'+C[L][0]+'" cy="'+C[L][1]+'" r="'+R+'"/></clipPath>';});
  var body="";
  REG.forEach(function(r){
    if(!v.shade[r])return;
    var ins=["S","P","M"].filter(function(L){return r[IDX[L]]==="1";}),outs=["S","P","M"].filter(function(L){return r[IDX[L]]==="0";});
    defs+='<mask id="'+u+'m'+r+'"><rect width="400" height="300" style="fill:#fff"/>'+outs.map(function(L){return '<circle cx="'+C[L][0]+'" cy="'+C[L][1]+'" r="'+R+'" style="fill:#000"/>';}).join("")+'</mask>';
    var inner='<rect width="400" height="300" style="fill:url(#'+u+'hat)" mask="url(#'+u+'m'+r+')"/>';
    ins.forEach(function(L){inner='<g clip-path="url(#'+u+'c'+L+')">'+inner+'</g>';});
    body+=inner;
  });
  defs+='</defs>';
  ["S","P","M"].forEach(function(L){body+=circ(C[L][0],C[L][1],R,1,col[L]);});
  body+=lab(70,40,"S",col.S)+lab(330,40,"P",col.P)+lab(200,296,"M",col.M);
  v.xs.forEach(function(c){var p=c.length===1?CEN[c[0]]:[(CEN[c[0]][0]+CEN[c[1]][0])/2,(CEN[c[0]][1]+CEN[c[1]][1])/2];body+=lab(p[0],p[1]+7,"x","var(--ink)",22);});
  return '<svg viewBox="0 0 400 305" role="img" aria-label="Diagrama Venn a silogismului">'+defs+body+'</svg>';
}
(function sylWidget(){
  var fg=$("syl-fig");if(!fg)return;
  var m1=$("syl-m1"),m2=$("syl-m2"),m3=$("syl-m3"),tt=$("syl-terms");
  TRIPLES.forEach(function(t,i){var o=document.createElement("option");o.value=String(i);o.textContent="S = "+t.S.pl+", M = "+t.M.pl+", P = "+t.P.pl;tt.appendChild(o);});
  fg.value="2";m1.value="A";m2.value="I";m3.value="I";tt.value="0";
  function render(){
    var f=+fg.value,a=m1.value,b=m2.value,c=m3.value,tr=TRIPLES[+tt.value],L=sylLines(f,a,b,c,tr);
    setH($("syl-text"),'<span>'+L[0].s+' <span class="f">'+L[0].f+' · majora</span></span><span>'+L[1].s+' <span class="f">'+L[1].f+' · minora</span></span><span class="line"></span><span>'+L[2].s+' <span class="f">'+L[2].f+' · concluzia · '+a+b+c+'-'+f+'</span></span>');
    var rules=sylRules(f,a,b,c),valid=rules.every(function(r){return r.ok;});
    setH($("syl-verdict"),'<div class="verdict '+(valid?"v-t":"v-f")+'">'+(valid?"Valid: respectă toate regulile.":"Nevalid: încalcă cel puțin o regulă.")+'</div>');
    setH($("syl-rules"),rules.map(function(r){return '<li><span class="'+(r.ok?"ok":"ko")+'">'+(r.ok?"✓":"✗")+'</span><span>'+(r.ok?r.txt:"<b>"+r.bad+"</b>")+'</span></li>';}).join(""));
    var v=vennEval(f,a,b,c);if(VZ_READY)vennPlay($("syl-venn"),f,a,b,c,$("syl-text"));else setH($("syl-venn"),vennSVG(v));
    var capT="Diagrama Venn: hașurat = gol, x = există ceva acolo, x pe linie = nu știm în care parte. ";
    if(valid&&v.ok)capT+="Desenul arată deja concluzia, deci și Venn confirmă.";
    else if(valid&&!v.ok)capT+="Desenul nu arată concluzia decât dacă presupui că termenii nu sunt vizi (că există asemenea obiecte). În logica din manual, modul e valid.";
    else if(!valid&&!v.ok)capT+="Desenul nu arată concluzia, deci și Venn spune că nu e valid.";
    else capT+="";
    $("syl-venn-cap").textContent=capT;
  }
  [fg,m1,m2,m3,tt].forEach(function(e){e.addEventListener("change",render);});
  $("syl-rand").addEventListener("click",function(){var f=pick([1,2,3,4]),m=pick(STRONG[f]);fg.value=String(f);m1.value=m[0];m2.value=m[1];m3.value=m[2];tt.value=String(rnd(TRIPLES.length));render();});
  render();
})();

/* ================= capitolul 5: Mill ================= */
var MILL=[
  {name:"Banchetul",method:"concordanței",story:"Cinci colegi au avut dureri de burtă după banchetul clasei. Fiecare a mâncat altceva. Ce au mâncat toți?",
   cols:["supă","pizza","salată","prăjitură cu cremă","suc"],effect:"dureri",rows:[["Ana",[1,0,1,1,0],1],["Bogdan",[0,1,0,1,1],1],["Carla",[1,1,0,1,0],1],["Dan",[0,0,1,1,1],1],["Eva",[1,0,0,1,0],1]],ans:3,
   expl:"Prăjitura cu cremă e singura împrejurare comună tuturor cazurilor. Asta e <b>metoda concordanței</b>."},
  {name:"Cele două plante",method:"diferenței",story:"Două plante la fel, în același pământ, udate la fel, în aceeași cameră. Una crește, cealaltă nu. Care e diferența?",
   cols:["același pământ","aceeași apă","aceeași temperatură","lumină"],effect:"crește",rows:[["Planta 1",[1,1,1,1],1],["Planta 2",[1,1,1,0],0]],ans:3,
   expl:"Cazurile se potrivesc în tot, mai puțin lumina. Efectul apare doar unde e lumină. Asta e <b>metoda diferenței</b>."},
  {name:"Medicamentul",method:"unită",story:"Trei grupe de pacienți. Două grupe s-au vindecat, una nu. Ce au avut cele vindecate și n-a avut cealaltă?",
   cols:["medicament","ceai","odihnă"],effect:"vindecat",rows:[["Grupa 1",[1,1,0],1],["Grupa 2",[1,0,1],1],["Grupa 3",[0,1,1],0]],ans:0,
   expl:"Medicamentul apare în toate cazurile cu efect (concordanță) și lipsește din cazul fără efect (diferență). Asta e <b>metoda unită</b>."}
];
(function millWidget(){
  var bb=$("mill-btns");if(!bb)return;
  function render(i){
    var m=MILL[i],tb=$("mill-tbl");$("mill-story").textContent=m.story;$("mill-out").hidden=true;
    var h='<thead><tr><th>Caz</th>'+m.cols.map(function(c,j){return '<th><button type="button" data-j="'+j+'">'+c+'</button></th>';}).join("")+'<th>'+m.effect+'</th></tr></thead><tbody>';
    m.rows.forEach(function(r){h+='<tr><td>'+r[0]+'</td>'+r[1].map(function(x){return '<td>'+(x?"✓":"-")+'</td>';}).join("")+'<td><b>'+(r[2]?"da":"nu")+'</b></td></tr>';});
    setH(tb,h+'</tbody>');
    each(tb.querySelectorAll("th button"),function(b){b.addEventListener("click",function(){
      var j=+b.dataset.j,ok=j===m.ans,out=$("mill-out");
      each(tb.querySelectorAll("th"),function(th){th.classList.remove("hit","miss");});
      b.parentNode.classList.add(ok?"hit":"miss");
      out.hidden=false;setH(out,ok?"<b>Corect.</b> "+m.expl:"<b>Nu chiar.</b> Uită-te la „"+m.cols[j]+"”: nu se potrivește cu efectul în toate rândurile. Caută împrejurarea care apare exact unde apare efectul.");
    });});
    each(bb.children,function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false");});
  }
  MILL.forEach(function(m,i){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=m.name;b.addEventListener("click",function(){render(i);});bb.appendChild(b);});
  render(0);
})();

/* ================= capitolul 6: argumente ================= */
var ARGS=[
  {name:"Bacul lui Elevul",parts:[["Elevul va lua o notă bună la logică,","c"],["pentru că exersează zilnic,","p","pentru că"],["iar cine exersează zilnic la logică ia note bune.","p"]]},
  {name:"Cuprul",parts:[["Toate metalele conduc curentul electric.","p"],["Cuprul este metal.","p"],["Prin urmare, cuprul conduce curentul electric.","c","Prin urmare"]]},
  {name:"Biblioteca",parts:[["Dat fiind că biblioteca se închide la ora 18","p","Dat fiind că"],["și drumul până acolo durează o oră,","p"],["trebuie să plecăm cel târziu la ora 17.","c"]]},
  {name:"Telefonul",parts:[["Telefonul mi s-a descărcat de trei ori azi.","p"],["Așadar, bateria trebuie schimbată,","c","Așadar"],["deoarece una bună ține o zi întreagă.","p","deoarece"]]}
];
(function argWidget(){
  var bb=$("arg-btns");if(!bb)return;
  function render(i){
    var a=ARGS[i],box=$("arg-text"),out=$("arg-out");box.replaceChildren();out.hidden=true;
    a.parts.forEach(function(p){var b=document.createElement("button");b.type="button";b.textContent=p[0];
      b.addEventListener("click",function(){
        each(box.children,function(x){x.classList.remove("c-ok","c-no");});
        var ok=p[1]==="c";b.classList.add(ok?"c-ok":"c-no");out.hidden=false;
        var inds=a.parts.filter(function(x){return x[2];}).map(function(x){return '„<span class="ind">'+x[2]+'</span>” '+(x[1]==="c"?"anunță concluzia":"anunță o premisă");}).join("; ");
        setH(out,(ok?"<b>Corect.</b> Asta e concluzia; celelalte propoziții o susțin. ":"<b>Nu chiar.</b> Propoziția asta e o premisă: e dată ca motiv pentru altceva. ")+(inds?"Indicatori: "+inds+".":"Aici nu e niciun indicator, așa că te întrebi: ce încearcă textul să mă convingă?"));
      });box.appendChild(b);});
    each(bb.children,function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false");});
  }
  ARGS.forEach(function(a,i){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=a.name;b.addEventListener("click",function(){render(i);});bb.appendChild(b);});
  render(0);
})();

/* ================= întrebările din lecții ================= */
var QUIZ={
  c1l1:[
    {q:"„Am învățat tot. Capitolul 3 nu l-am deschis.” Ce principiu e încălcat?",o:["identității","noncontradicției","terțului exclus","rațiunii suficiente"],a:1,e:"Afirmi și negi același lucru (că ai învățat tot), în același timp: noncontradicție."},
    {q:"Principiul rațiunii suficiente cere ca:",o:["un termen să-și păstreze sensul","orice afirmație acceptată să aibă un temei","dintre două contradictorii una să fie adevărată","să nu afirmi și să negi același lucru"],a:1,e:"Rațiunea suficientă: nimic nu se acceptă ca adevărat fără temei."}
  ],
  c1l2:[
    {q:"Dacă termenului „caiet” i se adaugă însușirea „cu linii”, atunci:",o:["intensiunea crește, extensiunea scade","intensiunea scade, extensiunea crește","ambele rămân la fel","intensiunea crește, extensiunea rămâne la fel"],a:0,e:"O însușire în plus face termenul mai bogat (intensiune) și mai restrâns (extensiune)."},
    {q:"Extensiunea termenului „capitala României” cuprinde:",o:["toate capitalele","un singur oraș","însușirile Bucureștiului","niciun obiect"],a:1,e:"Extensiunea e mulțimea obiectelor: aici, un singur oraș, Bucureștiul."}
  ],
  c1l3:[
    {q:"Termenul „centaur” este:",o:["vid","singular","colectiv","relativ"],a:0,e:"Nu există niciun centaur, deci extensiunea lui e goală: termen vid."},
    {q:"Termenul „curaj” este, după intensiune:",o:["concret, absolut, pozitiv, simplu","abstract, absolut, pozitiv, simplu","abstract, relativ, negativ, simplu","concret, relativ, pozitiv, compus"],a:1,e:"Numește o însușire (abstract), nu depinde de altceva (absolut), nu exprimă o lipsă (pozitiv) și e un singur cuvânt (simplu)."},
    {q:"Care termen e colectiv?",o:["elev","pădure","copac","frunză"],a:1,e:"„Pădure” numește un grup de copaci luat ca întreg. Ce spui despre pădure nu spui despre fiecare copac."}
  ],
  c1l4:[
    {q:"Termenii „licean” și „elev” sunt în raport de:",o:["identitate","subordonare","încrucișare","contradicție"],a:1,e:"Toți liceenii sunt elevi, dar nu toți elevii sunt liceeni: „licean” e subordonat lui „elev”."},
    {q:"Dacă A și B sunt în raport de încrucișare, propoziția „Unii A nu sunt B” este:",o:["adevărată","falsă","nu se știe"],a:0,e:"La încrucișare, o parte din A e în afara lui B. Deci „Unii A nu sunt B” e adevărată."},
    {q:"Prin ce diferă contradicția de contrarietate?",o:["la contradicție termenii au obiecte comune","la contradicție cei doi termeni acoperă împreună tot genul","la contrarietate un termen îl cuprinde pe celălalt","nu diferă"],a:1,e:"Ambele nu au obiecte comune. La contradicție, împreună umplu tot genul; la contrarietate mai rămâne loc."}
  ],
  c1l5:[
    {q:"„Pătratul este un patrulater.” Definiția este:",o:["corectă","prea largă","prea îngustă","circulară"],a:1,e:"Definitorul cuprinde și dreptunghiuri, romburi, trapeze. Are extensiunea mai mare decât definitul: prea largă."},
    {q:"În „Pătratul este dreptunghiul cu laturile egale”, genul proxim este:",o:["pătratul","dreptunghiul","cu laturile egale","este"],a:1,e:"Genul cel mai apropiat de pătrat e dreptunghiul. „Cu laturile egale” e diferența specifică."}
  ],
  c1l6:[
    {q:"„Triunghiurile se împart în ascuțitunghice și obtuzunghice.” Ce regulă e încălcată?",o:["unicitatea criteriului","clasificarea să fie completă","clasele să se excludă","omogenitatea"],a:1,e:"Triunghiurile dreptunghice nu intră nicăieri: clasificarea lasă rest."},
    {q:"„Numerele naturale: pare, impare și prime.” Ce regulă e încălcată?",o:["clasificarea să fie completă","clasele să se excludă","definiția să fie clară","nu e nicio problemă"],a:1,e:"Numărul 2 e și par, și prim. Un obiect intră în două clase: clasele nu se exclud (și s-au amestecat două criterii)."}
  ],
  c2l1:[
    {q:"În propoziția „Unii elevi performanți sunt olimpici internaționali”, cuantorul este:",o:["unii elevi performanți","olimpici internaționali","unii","sunt"],a:2,e:"Cuantorul e doar cuvântul care spune câți: „unii”. „Elevi performanți” e subiectul logic."},
    {q:"Care dintre propoziții NU e categorică?",o:["Toți câinii sunt mamifere.","Dacă mâine e soare, mergem la munte.","Unii pești nu sunt carnivori.","Nicio pasăre nu este reptilă."],a:1,e:"„Dacă…, atunci…” pune o condiție. Propozițiile categorice spun ceva fără condiții."}
  ],
  c2l2:[
    {q:"Propoziția „Unii tineri nu sunt elevi de liceu” este:",o:["particulară afirmativă","particulară negativă","universală negativă","universală afirmativă"],a:1,e:"„Unii” o face particulară, „nu sunt” o face negativă: tipul O."},
    {q:"„Nu toate filmele sunt comedii” este de tipul:",o:["A","E","I","O"],a:3,e:"Spune că există măcar un film care nu e comedie, adică „Unele filme nu sunt comedii”: O."},
    {q:"„Doar profesorii sunt diriginți” înseamnă:",o:["Toți profesorii sunt diriginți.","Toți diriginții sunt profesori.","Unii profesori sunt diriginți.","Niciun profesor nu e diriginte."],a:1,e:"„Doar S sunt P” înseamnă „Toți P sunt S”. Termenii își schimbă locul."}
  ],
  c2l3:[
    {q:"În propoziția „Unele parcuri sunt amenajate cu flori perene”, termenii sunt:",o:["ambii distribuiți","doar predicatul distribuit","subiectul distribuit, predicatul nedistribuit","ambii nedistribuiți"],a:3,e:"E o propoziție I. Particulară, deci subiectul e nedistribuit, și afirmativă, deci predicatul e nedistribuit."},
    {q:"În ce tip de propoziție e distribuit doar predicatul?",o:["A","E","I","O"],a:3,e:"O: particulară (S nedistribuit) și negativă (P distribuit)."}
  ],
  c2l4:[
    {q:"Dacă „Unii elevi sunt sportivi” e falsă, atunci „Toți elevii sunt sportivi” este:",o:["adevărată","falsă","nu se știe"],a:1,e:"Falsul urcă: dacă subalterna I e falsă, și supraalterna A e falsă."},
    {q:"Dacă „Toate orașele sunt capitale de județ” e falsă, atunci „Niciun oraș nu este capitală de județ” este:",o:["adevărată","falsă","nu se știe"],a:2,e:"A și E sunt contrare: pot fi amândouă false. Din A falsă rezultă doar că O e adevărată."},
    {q:"Două propoziții care nu pot fi niciodată amândouă false, dar pot fi amândouă adevărate, sunt:",o:["contradictorii","contrare","subcontrare","subalterne"],a:2,e:"Acestea sunt subcontrarele, I și O."}
  ],
  c2l5:[
    {q:"Contradictoria propoziției „Nicio plantă nu este specie ocrotită” este:",o:["Toate plantele sunt specii ocrotite.","Unele plante sunt specii ocrotite.","Unele plante nu sunt specii ocrotite.","Nicio specie ocrotită nu este plantă."],a:1,e:"Dată: SeP. Contradictoria lui E e I, adică SiP: „Unele plante sunt specii ocrotite”."},
    {q:"Care e scrierea corectă a contrarei pentru „Toți muzicienii sunt compozitori”?",o:["Niciun muzician nu sunt compozitori.","Niciun muzician nu este compozitor.","Unii muzicieni nu sunt compozitori.","Toți muzicienii nu sunt compozitori."],a:1,e:"Contrara lui A e E, adică SeP. Cu „niciun” trecem la singular: „Niciun muzician nu este compozitor”."}
  ],
  c3l1:[
    {q:"O inferență imediată are:",o:["o singură premisă","două premise","trei termeni","cel puțin trei premise"],a:0,e:"Imediată înseamnă că concluzia rezultă direct dintr-o singură premisă."},
    {q:"Regula care ține toate inferențele imediate este:",o:["concluzia trebuie să fie universală","un termen nedistribuit în premisă nu poate fi distribuit în concluzie","subiectul rămâne mereu pe loc","calitatea nu se schimbă niciodată"],a:1,e:"Concluzia nu are voie să spună despre toți P ce premisa spunea doar despre unii."}
  ],
  c3l2:[
    {q:"Conversa propoziției „Toți peștii sunt animale” este:",o:["Toate animalele sunt pești.","Unele animale sunt pești.","Niciun animal nu este pește.","Nu are conversă."],a:1,e:"A se convertește prin accident: SaP → PiS."},
    {q:"Care propoziție nu are conversă?",o:["Niciun pește nu e mamifer.","Unii elevi sunt sportivi.","Unii elevi nu sunt sportivi.","Toți elevii sunt tineri."],a:2,e:"O nu se convertește: S ar trece de la nedistribuit (subiect în O) la distribuit (predicat în O)."}
  ],
  c3l3:[
    {q:"Obversa propoziției „Niciun elev nu este absent” este:",o:["Toți elevii sunt non-absenți.","Toți elevii sunt absenți.","Niciun absent nu este elev.","Unii elevi nu sunt absenți."],a:0,e:"E devine A, iar predicatul devine non-P: SeP → SaP̄."},
    {q:"La obversiune se schimbă:",o:["cantitatea și subiectul","calitatea și predicatul (devine non-P)","doar locul termenilor","nimic"],a:1,e:"Obversiunea păstrează subiectul și cantitatea, schimbă calitatea și neagă predicatul."}
  ],
  c3l4:[
    {q:"Contrapusa parțială a propoziției SaP este:",o:["P̄eS","P̄iS","PiS","nu are"],a:0,e:"SaP → (obversiune) SeP̄ → (conversiune simplă) P̄eS."},
    {q:"Care tip de propoziție nu are contrapusă?",o:["A","E","I","O"],a:2,e:"Obversa lui I e O, iar O nu se convertește."}
  ],
  c4l1:[
    {q:"Termenul care apare în ambele premise și lipsește din concluzie este:",o:["termenul major","termenul minor","termenul mediu","predicatul"],a:2,e:"Termenul mediu face legătura între premise și dispare în concluzie."},
    {q:"Premisa majoră este cea care conține:",o:["subiectul concluziei","predicatul concluziei","doar termenul mediu","cuantorul universal"],a:1,e:"Majora conține termenul major, adică predicatul concluziei."}
  ],
  c4l2:[
    {q:"În figura a doua, termenul mediu este:",o:["subiect în ambele premise","predicat în ambele premise","subiect în majoră, predicat în minoră","predicat în majoră, subiect în minoră"],a:1,e:"Figura 2: P-M, S-M. Mediul e predicat în ambele."},
    {q:"„EIO-1” înseamnă:",o:["majora E, minora I, concluzia O, figura 1","majora O, minora I, concluzia E, figura 1","trei premise","figura E"],a:0,e:"Literele sunt tipurile în ordinea majoră, minoră, concluzie; cifra e figura."}
  ],
  c4l3:[
    {q:"Silogismul AII-2 încalcă regula:",o:["termenul mediu să fie distribuit","nu două premise negative","nu două premise particulare","nicio regulă, e valid"],a:0,e:"În figura 2 mediul e predicat; în A și I predicatul nu e distribuit. Mediul nu e distribuit nicăieri."},
    {q:"Ce se poate concluziona din două premise negative?",o:["o concluzie negativă","o concluzie particulară","nimic","o concluzie afirmativă"],a:2,e:"Din două premise negative nu rezultă nimic."}
  ],
  c4l4:[
    {q:"Pe o diagramă Venn, o zonă hașurată înseamnă:",o:["acolo există cel puțin un obiect","acolo nu există niciun obiect","zona e necunoscută","concluzia"],a:1,e:"Hașurat = gol. Universalele (A, E) se desenează prin hașurare."},
    {q:"Ce desenezi întâi pe diagrama Venn?",o:["concluzia","premisele particulare","premisele universale","nu contează"],a:2,e:"Întâi universalele (hașurile), apoi particularele (x-urile), ca să știi unde mai poate sta x."}
  ],
  c3l5:[
    {q:"„Obversa conversei propoziției SeP” se face în ordinea:",o:["întâi conversa, apoi obversa","întâi obversa, apoi conversa","doar obversa","doar conversa"],a:0,e:"Se citește de la coadă: ultimul cuvânt (conversei) e primul pas."},
    {q:"Conversa obversei propoziției SaP este:",o:["P̄eS","PiS","SeP̄","nu are"],a:0,e:"SaP → (obversa) SeP̄ → (conversa simplă a lui E) P̄eS."},
    {q:"Conversa subcontrarei propoziției SiP este:",o:["nu are","PoS","PiS","SoP"],a:0,e:"Subcontrara lui SiP e SoP, iar O nu se convertește."}
  ],
  c3l6:[
    {q:"Raționamentul SaP → PaS este incorect pentru că:",o:["P e nedistribuit în premisă și distribuit în concluzie","S e nedistribuit în premisă","concluzia e particulară","premisa e negativă"],a:0,e:"În SaP predicatul P nu e distribuit; în PaS devine subiect de universală, deci distribuit."},
    {q:"Care raționament este corect?",o:["SeP → PeS","SoP → PoS","SiP → SaP","SaP → PaS"],a:0,e:"Conversiunea simplă a lui E păstrează ambii termeni distribuiți."}
  ],
  c4l5:[
    {q:"Ce mod din figura 1 folosești pentru o concluzie SoP?",o:["EIO-1","AAA-1","AII-1","EAE-1"],a:0,e:"EIO-1: MeP, SiM / SoP."},
    {q:"Pentru concluzia „Toți violoniștii sunt artiști”, care pereche de premise dă un silogism valid?",o:["Toți muzicienii sunt artiști. Toți violoniștii sunt muzicieni.","Toți artiștii sunt muzicieni. Toți violoniștii sunt muzicieni.","Unii muzicieni sunt artiști. Toți violoniștii sunt muzicieni.","Niciun muzician nu este artist. Niciun violonist nu este muzician."],a:0,e:"AAA-1: MaP, SaM / SaP, cu M = muzicieni. A doua variantă e AAA-2: M nu e distribuit nicăieri. A treia are majora particulară, deci M nedistribuit. A patra are două premise negative."}
  ],
  c5l1:[
    {q:"„Am verificat toate cele 28 de lucrări ale clasei și toate au peste 5. Deci toate lucrările clasei au peste 5.” Raționamentul este:",o:["inducție completă","inducție incompletă","analogie","deducție"],a:0,e:"S-au verificat toate cazurile dintr-o mulțime închisă: inducție completă, cu concluzie sigură."},
    {q:"Concluzia unei inducții incomplete este:",o:["sigură","probabilă","mereu falsă","o definiție"],a:1,e:"Concluzia spune ceva despre cazuri neverificate, deci e doar probabilă."}
  ],
  c5l2:[
    {q:"„Cu cât udăm mai mult planta, cu atât crește mai repede.” Metoda este:",o:["concordanței","diferenței","variațiilor concomitente","rămășițelor"],a:2,e:"Două lucruri care cresc împreună: variații concomitente."},
    {q:"„Camionul încărcat are 12 tone, marfa are 8 tone, deci camionul gol are 4 tone.” Metoda este:",o:["concordanței","rămășițelor","diferenței","unită"],a:1,e:"Din efect scazi ce cunoști; restul ține de cauza rămasă: metoda rămășițelor."}
  ],
  c5l3:[
    {q:"Analogia trece:",o:["de la general la particular","de la asemănarea în unele privințe la asemănarea în altă privință","de la toate cazurile la regulă","de la cauză la efect"],a:1,e:"A și B seamănă în x, y, z; A are w; deci probabil și B are w."}
  ],
  c6l1:[
    {q:"Care cuvânt anunță de obicei o concluzie?",o:["deoarece","întrucât","prin urmare","dat fiind că"],a:2,e:"„Prin urmare” anunță concluzia. Celelalte anunță premise."},
    {q:"Un argument valid cu o premisă falsă este:",o:["corect","valid, dar nu corect","nevalid","imposibil"],a:1,e:"Validitatea ține de formă. Corect (temeinic) înseamnă valid și cu premise adevărate."}
  ],
  c6l2:[
    {q:"Într-o demonstrație, procesul de demonstrare este:",o:["raționamentul prin care deduci teza din premise","propoziția de demonstrat","ansamblul premiselor","respingerea tezei"],a:0,e:"Teza e ce demonstrezi, fundamentul sunt premisele, procedeul e raționamentul care le leagă."},
    {q:"Reducerea la absurd este o demonstrație:",o:["directă","indirectă","inductivă","prin analogie"],a:1,e:"Arăți că opusul tezei duce la contradicție: demonstrație indirectă."}
  ],
  c6l3:[
    {q:"„Nu-l asculta pe Mihai despre mediu, el oricum aruncă hârtii pe jos.” Eroarea este:",o:["ad hominem","ad populum","post hoc","falsa dilemă"],a:0,e:"Se atacă persoana, nu ce spune despre mediu."},
    {q:"O eroare făcută cu intenție, ca să înșeli, se numește:",o:["paralogism","sofism","silogism","analogie"],a:1,e:"Sofismul e intenționat; paralogismul e făcut din greșeală."}
  ]
};
var QMORE=/*QMORE*/{};
Object.keys(QMORE).forEach(function(k){QUIZ[k]=(QUIZ[k]||[]).concat(QMORE[k]);});
each(document.querySelectorAll("[data-quiz]"),function(h){
  var head=document.createElement("h3");head.textContent="Verifică-te";h.appendChild(head);
  var all=QUIZ[h.dataset.quiz]||[],shown=0,STEP=3;
  var cnt=document.createElement("p");cnt.className="qz-cnt";h.appendChild(cnt);
  var more=document.createElement("button");more.type="button";more.className="chip qz-more";
  function show(){var end=Math.min(all.length,shown+STEP);for(var i=shown;i<end;i++)(function(it,i){it.les=h.dataset.quiz;it.inl=1;it.pf=dovOf(h.dataset.quiz+"."+i)||it.p;
      var box=document.createElement("div");box.className="qz-one";h.insertBefore(box,cnt);
      mcq(box,it,function(ok){var l=h.closest(".lesson");if(l)recQuiz(l.id,ok);srsRec(h.dataset.quiz+"."+i,ok);});})(all[i],i);
    shown=end;var left=all.length-shown;cnt.textContent=shown+" din "+all.length+" întrebări";
    more.hidden=!left;more.textContent="Încă "+Math.min(STEP,left)+(Math.min(STEP,left)===1?" întrebare":" întrebări")+" →";}
  more.addEventListener("click",function(){var first=shown;show();var nb=h.querySelectorAll(".qz-one")[first];if(nb)nb.scrollIntoView({block:"center",behavior:"smooth"});});
  h.appendChild(more);show();
});

/* ================= generatoare ================= */
function bank(items,tag){return function(){var it=pick(items);return mix(it[0],it[1],0,it[2],tag);};}
var TERMBANK=[
  ["Termenul „Dunărea” este, după extensiune:",["singular","general","vid","colectiv"],"Numește un singur obiect: singular."],
  ["Termenul „unicorn” este:",["vid","nevid","colectiv","relativ"],"Nu există unicorni: extensiunea e goală."],
  ["Termenul „frate” este:",["relativ","absolut","vid","colectiv"],"Ești frate cuiva: termenul are sens doar în raport cu altcineva."],
  ["Termenul „necinstit” este:",["negativ","pozitiv","colectiv","vid"],"Arată lipsa unei însușiri (cinstea): termen negativ."],
  ["Termenul „orchestră” este:",["colectiv","distributiv","vid","abstract"],"Numește un grup de muzicieni luat ca întreg."],
  ["Termenul „om înalt” este:",["vag","precis","vid","singular"],"Nu e clar de la ce înălțime începe: termen vag."],
  ["Termenul „bunătate” este:",["abstract","concret","colectiv","relativ"],"Numește o însușire, nu obiecte: abstract."],
  ["Termenul „elev de liceu” este, după structură:",["compus","simplu","vid","colectiv"],"E format din mai multe cuvinte: compus."],
  ["Termenul „număr par” este:",["precis","vag","vid","colectiv"],"Pentru orice număr știi exact dacă e par: precis."]
];
var DEFBANK=[
  ["„Triunghiul este figura cu trei laturi egale.” Definiția este:",["prea îngustă","prea largă","circulară","corectă"],"Lasă pe dinafară triunghiurile cu laturi diferite: definitorul cuprinde mai puțin decât definitul."],
  ["„Un fumător este o persoană care fumează.” Definiția este:",["circulară","prea largă","prea îngustă","negativă"],"Definitul se repetă, ascuns, în definitor."],
  ["„Pisica nu este câine.” Definiția este:",["negativă","circulară","prea îngustă","corectă"],"Spune doar ce nu e pisica, deși s-ar putea spune ce este."],
  ["„Arhitectura este muzică încremenită.” Definiția este:",["neclară, metaforică","prea îngustă","circulară","corectă"],"O metaforă nu spune clar ce e definitul."],
  ["„Rombul este patrulaterul cu toate laturile egale.” Definiția este:",["corectă","prea largă","prea îngustă","circulară"],"Gen proxim (patrulater) și diferență specifică (laturi egale), cu aceeași extensiune ca definitul."],
  ["„Omul este o ființă vie.” Definiția este:",["prea largă","prea îngustă","circulară","corectă"],"Și plantele și animalele sunt ființe vii: definitorul cuprinde mai mult."],
  ["În „Pătratul este dreptunghiul cu laturile egale”, definitorul este:",["dreptunghiul cu laturile egale","pătratul","este","laturile"],"Definitorul e explicația, partea de după relația de definire."]
];
var CLASSBANK=[
  ["„Elevii se împart în fete, băieți și olimpici.” Regula încălcată:",["un singur criteriu","completitudinea","definiția","omogenitatea"],"S-au amestecat două criterii: sexul și performanța."],
  ["„Mijloacele de transport sunt terestre și aeriene.” Regula încălcată:",["clasificarea să fie completă","un singur criteriu","clasele să se excludă","nu e încălcată nicio regulă"],"Lipsesc cele pe apă: clasificarea lasă rest."],
  ["„Cărțile sunt romane, cărți de buzunar și manuale.” Regula încălcată:",["un singur criteriu","completitudinea","definiția","nicio regulă"],"Genul și formatul sunt criterii diferite, iar un roman poate fi de buzunar."],
  ["Fundamentul unei clasificări este:",["criteriul după care se face împărțirea","clasa cea mai mare","definiția genului","ultima clasă"],"Fundamentul (criteriul) spune după ce împarți."]
];
var PRINCBANK=[
  ["„Nici n-am promovat, nici n-am picat.” Principiul încălcat:",["terțului exclus","identității","rațiunii suficiente","noncontradicției"],"Din două contradictorii, una e adevărată; a treia variantă nu există."],
  ["„E adevărat pentru că așa simt eu.” Principiul încălcat:",["rațiunii suficiente","identității","terțului exclus","noncontradicției"],"Afirmația nu are niciun temei."],
  ["„Banca e închisă, deci nu mă pot așeza pe ea.” (prima dată era vorba de bancă, instituția) Principiul încălcat:",["identității","noncontradicției","terțului exclus","rațiunii suficiente"],"„Bancă” își schimbă sensul pe drum."]
];
var INDBANK=[
  ["„Primele trei lebede pe care le-am văzut erau albe, deci toate lebedele sunt albe.” Raționamentul este:",["inducție incompletă","inducție completă","deducție","analogie"],"Din câteva cazuri se trage o regulă pentru toate: inducție incompletă (aici, chiar pripită)."],
  ["„Am verificat toate cele 7 zile ale săptămânii trecute și în fiecare a plouat. Deci săptămâna trecută a plouat zilnic.” Raționamentul este:",["inducție completă","inducție incompletă","analogie","deducție"],"S-au verificat toate cazurile, puține și știute: inducție completă."],
  ["„Marte are atmosferă, anotimpuri și apă înghețată, ca Pământul. Pământul are viață, deci probabil și Marte.” Raționamentul este:",["analogie","inducție completă","deducție","inducție prin simplă enumerare"],"Se trece de la asemănări la o asemănare nouă: analogie."],
  ["„Toți oamenii sunt muritori. Socrate e om. Deci Socrate e muritor.” Raționamentul este:",["deducție","inducție incompletă","analogie","inducție completă"],"Silogism: dacă premisele sunt adevărate, concluzia e sigur adevărată. Deducție."],
  ["Ce face o analogie mai puternică?",["asemănări multe și legate de concluzie","asemănări de suprafață","puține cazuri","o singură asemănare"],"Contează câte asemănări sunt și dacă au legătură cu ce concluzionezi."]
];
var MILLBANK=[
  ["„Toți elevii care au luat 10 au făcut zilnic exerciții, deși învățau în moduri diferite.” Metoda:",["concordanței","diferenței","variațiilor concomitente","rămășițelor"],"Cazuri diferite cu o singură împrejurare comună: concordanța."],
  ["„Două loturi de grâu identice; doar unul primește îngrășământ și doar el dă recoltă mare.” Metoda:",["diferenței","concordanței","rămășițelor","variațiilor concomitente"],"Cazuri identice, cu o singură diferență: metoda diferenței."],
  ["„Cu cât temperatura e mai mare, cu atât mercurul urcă mai sus în termometru.” Metoda:",["variațiilor concomitente","concordanței","diferenței","rămășițelor"],"Două mărimi care se schimbă împreună: variații concomitente."],
  ["„Astronomii au scăzut din mișcarea lui Uranus ce explicau planetele cunoscute; diferența i-a dus la descoperirea lui Neptun.” Metoda:",["rămășițelor","concordanței","diferenței","unită"],"Din efect se scade ce e deja explicat; restul cere o cauză nouă: rămășițele."],
  ["„Cei care au luat vaccinul nu s-au îmbolnăvit; cei care nu l-au luat, s-au îmbolnăvit; altfel grupele erau la fel de diferite.” Metoda:",["unită (concordanță și diferență)","rămășițelor","variațiilor concomitente","analogiei"],"Concordanța în cazurile cu efect și diferența față de cele fără efect: metoda unită."]
];
var FALLBANK=[
  ["„Nu-l asculta pe Andrei despre buget, e cel mai prost îmbrăcat din clasă.”",["ad hominem","ad populum","post hoc","echivoc"],"Se atacă persoana, nu argumentul."],
  ["„Toată lumea copiază la teză, deci nu e nimic rău.”",["ad populum","ad baculum","ad hominem","omul de paie"],"Ceva e acceptabil pentru că așa face majoritatea."],
  ["„Un actor celebru spune că suplimentul ăsta vindecă răceala.”",["ad verecundiam","ad populum","ad misericordiam","post hoc"],"Se invocă o autoritate din alt domeniu."],
  ["„Dacă nu votați propunerea mea, vă scad nota la purtare.”",["ad baculum","ad misericordiam","ad hominem","falsa dilemă"],"Amenințare în loc de motive."],
  ["„Trebuie să-mi treceți nota, altfel mama o să fie foarte supărată.”",["ad misericordiam","ad baculum","ad populum","ad ignorantiam"],"Se cere milă, nu se aduc motive."],
  ["„Nimeni n-a dovedit că nu există extratereștri în oraș, deci există.”",["ad ignorantiam","ad populum","echivoc","petitio principii"],"Lipsa dovezii contrare e luată drept dovadă."],
  ["„Am purtat tricoul verde și echipa a câștigat. De azi îl port la fiecare meci.”",["post hoc","generalizare pripită","falsa dilemă","ad populum"],"După asta, deci din cauza asta."],
  ["„Ori faci medicina, ori rămâi fără viitor.”",["falsa dilemă","panta alunecoasă","ad baculum","omul de paie"],"Se arată doar două variante, deși sunt multe."],
  ["„Vrei să scurtăm orele? Deci vrei ca elevii să nu mai învețe nimic.”",["omul de paie","ad hominem","post hoc","echivoc"],"Poziția celuilalt e deformată ca să fie atacată ușor."],
  ["„Dacă te las azi la film, mâine vrei la petrecere, poimâine pleci de acasă.”",["panta alunecoasă","falsa dilemă","post hoc","ad populum"],"Un pas mic dus fără dovezi la un dezastru."],
  ["„Spune adevărul pentru că e un om sincer, iar știm că e sincer pentru că spune adevărul.”",["cerc vicios","ad hominem","generalizare pripită","echivoc"],"Concluzia e folosită ca premisă."],
  ["„Am avut doi vecini zgomotoși, deci toți vecinii sunt zgomotoși.”",["generalizare pripită","post hoc","ad populum","falsa dilemă"],"Regulă despre toți, din două cazuri."],
  ["„Îmi spui să nu stau pe telefon, dar și tu stai seara pe el.”",["tu quoque","ad populum","omul de paie","ad ignorantiam"],"Critica e respinsă arătând că și criticul face la fel."],
  ["„Omul e liber prin natura lui. Liber înseamnă fără ocupație. Deci omul e fără ocupație.”",["echivoc","cerc vicios","falsa dilemă","ad verecundiam"],"Cuvântul „liber” are alt sens în fiecare premisă."]
];
var DEMOBANK=[
  ["Într-o demonstrație, propoziția de demonstrat se numește:",["teză","fundament","procedeu","concluzie a respingerii"],"Teza e ce vrei să arăți că e adevărat."],
  ["Fundamentul unei demonstrații este format din:",["premisele adevărate pe care te sprijini","teză","raționamentul folosit","contraexemple"],"Fundamentul = propozițiile deja acceptate ca adevărate."],
  ["Dacă arăți că premisele unei demonstrații sunt false, ai respins:",["fundamentul","teza","procedeul","nimic"],"Ai respins fundamentul. Teza poate fi totuși adevărată, doar că n-a fost demonstrată."],
  ["Demonstrația care arată că opusul tezei duce la contradicție este:",["indirectă (reducere la absurd)","directă","inductivă","prin analogie"],"Reducerea la absurd e o demonstrație indirectă."]
];
var ROLEBANK=[
  ["În „Plouă, deci luăm umbrela”, concluzia este:",["luăm umbrela","plouă","deci","nu are concluzie"],"„Deci” anunță concluzia."],
  ["În „Rămân acasă, pentru că sunt răcit”, concluzia este:",["rămân acasă","sunt răcit","pentru că","nu are concluzie"],"„Pentru că” anunță premisa; concluzia e cealaltă propoziție."],
  ["Care text e un argument?",["„Am ajuns târziu, deci am pierdut autobuzul.”","„Ieri am fost la mare.”","„Ce frumos e afară!”","„Închide fereastra.”"],"Doar primul dă un motiv pentru o concluzie."]
];

var GMORE=/*GMORE*/{};
[["tterm",TERMBANK],["tdef",DEFBANK],["tclass",CLASSBANK],["princ",PRINCBANK]].forEach(function(x){(GMORE[x[0]]||[]).forEach(function(r){x[1].push(r);});});
/* întrebările din lecții, ca exercițiu pe capitol */
function lesQ(n){return function(){var ls=Object.keys(QUIZ).filter(function(k){return k.charAt(1)===String(n)&&QUIZ[k].length;}),k=pick(ls),i=rnd(QUIZ[k].length),q=QUIZ[k][i];
  var it=mix(q.q,q.o,q.a,q.e);it.les=k;it.pf=dovOf(k+"."+i)||q.p;return it;};}
var GEN={
  q1:{cap:1,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 1",make:lesQ(1)},
  q2:{cap:2,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 2",make:lesQ(2)},
  q3:{cap:3,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 3",make:lesQ(3)},
  q4:{cap:4,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 4",make:lesQ(4)},
  q5:{cap:5,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 5",make:lesQ(5)},
  q6:{cap:6,label:"Din lecții",tag:"Întrebare din lecțiile capitolului 6",make:lesQ(6)},
  /* capitolul 1 */
  relprop:{cap:1,label:"Raporturi și propoziții",tag:"Ca la Subiectul I.B",make:function(){
    var k=pick(RELKEYS),t=pick(TYPES),v=RELS[k].tv[t];
    return {q:"Termenii A și B sunt în raport de <b>"+RELS[k].name+"</b>. Propoziția "+q_(abSent(t))+" este:",o:["adevărată","falsă"],a:v?0:1,e:RELS[k].cap+" Deci "+q_(abSent(t))+" e "+(v?"adevărată.":"falsă.")};
  }},
  relname:{cap:1,label:"Ce raport e?",tag:"Ca la Subiectul I.A",make:function(){
    var B=[["„licean” și „elev”","subordonare"],["„profesor” și „părinte”","încrucișare"],["„alb” și „negru”","contrarietate"],["„vertebrat” și „nevertebrat”","contradicție"],["„Eminescu” și „autorul Luceafărului”","identitate"],["„pătrat” și „romb”","subordonare"],["„sportiv” și „student”","încrucișare"],["„dimineață” și „seară”","contrarietate"],["„muritor” și „nemuritor”","contradicție"],["„Bucureștiul” și „capitala României”","identitate"]];
    var it=pick(B),o=["identitate","subordonare","încrucișare","contrarietate","contradicție"];
    return {q:"Termenii "+it[0]+" sunt în raport de:",o:o,a:o.indexOf(it[1]),e:"Raportul e de "+it[1]+". "+RELS[{identitate:"ident",subordonare:"sub","încrucișare":"incr",contrarietate:"contrar","contradicție":"contrad"}[it[1]]].cap};
  }},
  intext:{cap:1,label:"Intensiune și extensiune",tag:"Ca la Subiectul I.A",make:function(){
    var add=Math.random()<.6,B=[["caiet","cu linii"],["elev","de liceu"],["casă","din lemn"],["mașină","electrică"],["carte","de poezie"],["munte","vulcanic"]],it=pick(B);
    var o=["intensiunea crește, extensiunea scade","intensiunea scade, extensiunea crește","ambele rămân neschimbate","ambele cresc"];
    if(add)return mix("Dacă termenului "+q_(it[0])+" i se adaugă însușirea "+q_(it[1])+", atunci:",o,0,"O însușire în plus: intensiunea crește, extensiunea scade.");
    return mix("Dacă din termenul "+q_(it[0]+" "+it[1])+" scoatem însușirea "+q_(it[1])+", atunci:",o,1,"O însușire în minus: intensiunea scade, extensiunea crește.");
  }},
  tterm:{cap:1,label:"Tipuri de termeni",tag:"Ca la Subiectul I.A",make:bank(TERMBANK)},
  tdef:{cap:1,label:"Definiția",tag:"Ca la Subiectele I și III",make:bank(DEFBANK)},
  tclass:{cap:1,label:"Clasificarea",tag:"Ca la Subiectele I și III",make:bank(CLASSBANK)},
  princ:{cap:1,label:"Principiile logicii",tag:"Ca la Subiectul I.A",make:bank(PRINCBANK)},
  /* capitolul 2 */
  tip:{cap:2,label:"Tipul propoziției",tag:"Ca la Subiectul I.A",make:function(){
    var t=pick(TYPES),p=pick(PAIRS),v=rnd(3),s=sentence(t,p,v);
    return {q:"Propoziția "+q_(s)+" este:",o:TYPES.map(function(x){return NAME[x];}),a:TYPES.indexOf(t),
      e:"Este de tipul "+t+" ("+FORMAL[t]+"). "+(t==="A"||t==="E"?"Vorbește despre toți":"Vorbește doar despre unii")+" și "+(t==="A"||t==="I"?"afirmă.":"neagă.")+(t==="O"&&v%2===1?" „Nu toți” înseamnă „unii nu”.":"")};
  }},
  dist:{cap:2,label:"Distribuirea termenilor",tag:"Ca la Subiectul I.A",make:function(){
    var t=pick(TYPES),p=pick(PAIRS);
    return {q:"În propoziția "+q_(sentence(t,p))+":",o:["doar subiectul e distribuit","doar predicatul e distribuit","ambii termeni sunt distribuiți","niciun termen nu e distribuit"],a:{A:0,O:1,E:2,I:3}[t],
      e:"E de tipul "+t+". Subiectul e distribuit doar în universale (A, E), predicatul doar în negative (E, O)."};
  }},
  constr:{cap:2,label:"Construiește propoziția cerută",tag:"Ca la Subiectul al II-lea",make:function(){
    var t=pick(TYPES),p=pick(PAIRS),opts=[["contradictoria",{A:"O",E:"I",I:"E",O:"A"}[t]]];
    if(t==="A")opts.push(["contrara","E"],["subalterna","I"]);
    if(t==="E")opts.push(["contrara","A"],["subalterna","O"]);
    if(t==="I")opts.push(["subcontrara","O"],["supraalterna","A"]);
    if(t==="O")opts.push(["subcontrara","I"],["supraalterna","E"]);
    var ask=pick(opts),order=shuffle(TYPES);
    return {q:"Care este "+ask[0]+" propoziției "+q_(sentence(t,p))+"?",o:order.map(function(x){return sentence(x,p);}),a:order.indexOf(ask[1]),
      e:"Dată: "+FORMAL[t]+". "+cap(ask[0])+" lui "+t+" este "+ask[1]+", adică "+FORMAL[ask[1]]+": "+q_(sentence(ask[1],p))+"."};
  }},
  val:{cap:2,label:"Adevărat, fals sau nu se știe",tag:"Ca la Subiectele I și II",make:function(){
    var g=pick(TYPES),v=Math.random()<.5,p=pick(PAIRS),o=pick(TYPES.filter(function(x){return x!==g;})),r=deduce(g,v)[o];
    return {q:"Știm că "+q_(sentence(g,p))+" este "+(v?"adevărată":"falsă")+". Atunci "+q_(sentence(o,p))+" este:",o:["adevărată","falsă","nu se știe"],a:r===true?0:r===false?1:2,
      e:g+" și "+o+" sunt "+rel(g,o)+". "+cap(why(g,v,o,r))+(r===null?", deci nu se poate ști.":".")};
  }},
  /* capitolul 3 */
  conv:{cap:3,label:"Conversiunea",tag:"Ca la Subiectul al II-lea",make:function(){
    var t=pick(TYPES),p=pick(PAIRS),S=p[0],P=p[1],r=infOf(t,S,P).conv;
    var right=r?sent(r.t,r.s,r.p):"Nu are conversă.";
    var cand=TYPES.map(function(x){return sent(x,P,S);}).concat(["Nu are conversă."]).filter(function(x){return x!==right;});
    var o=[right].concat(shuffle(cand).slice(0,3));
    return mix("Care este conversa propoziției "+q_(sentence(t,p))+"?",o,0,r?("Conversa lui "+t+" e "+r.f+", "+r.how+"."):NOREASON.conv);
  }},
  obv:{cap:3,label:"Obversiunea",tag:"Ca la Subiectul al II-lea",make:function(){
    var t=pick(TYPES),p=pick(PAIRS),S=p[0],P=p[1],r=infOf(t,S,P).obv,nP=non(P);
    var right=sent(r.t,r.s,r.p);
    var cand=[sent(t,S,nP),sent({A:"E",E:"A",I:"O",O:"I"}[t],S,P),sent(r.t,nP,S),sent({A:"O",E:"I",I:"E",O:"A"}[t],S,nP)].filter(function(x,i,a){return x!==right&&a.indexOf(x)===i;});
    return mix("Care este obversa propoziției "+q_(sentence(t,p))+"?",[right].concat(cand.slice(0,3)),0,"Obversiunea schimbă calitatea și neagă predicatul: "+FORMAL[t]+" → "+r.f+".");
  }},
  infval:{cap:3,label:"Inferență validă sau nu",tag:"Ca la Subiectul al II-lea",make:function(){
    var t=pick(TYPES),p=pick(PAIRS),S=p[0],P=p[1],I=infOf(t,S,P),good=Math.random()<.5,prem,concl,e;
    if(good){
      var ks=["conv","obv","cpar","ctot"].filter(function(k){return I[k];}),k=pick(ks),x=I[k];
      prem=sentence(t,p);concl=sent(x.t,x.s,x.p);e="E validă: este "+INFNAME[k].toLowerCase()+" lui "+t+" ("+FORMAL[t]+" → "+x.f+").";
    }else{
      var bad=pick([["A","conv"],["O","conv"],["A","obvbad"],["I","cbad"]]);t=bad[0];prem=sent(t,S,P);
      if(bad[1]==="conv"&&t==="A"){concl=sent("A",P,S);e="Nu e validă: P e nedistribuit în premisă (predicat al lui A), dar distribuit în concluzie (subiect al lui A). Conversa corectă e PiS.";}
      else if(bad[1]==="conv"){concl=sent("O",P,S);e="Nu e validă: S e nedistribuit în premisă (subiect al lui O), dar distribuit în concluzie (predicat al lui O). O nu se convertește.";}
      else if(bad[1]==="obvbad"){concl=sent("A",S,non(P));e="Nu e validă: la obversiune se schimbă și calitatea. Obversa corectă a lui SaP e SeP̄.";}
      else {concl=sent("I",non(P),S);e="Nu e validă: I nu are contrapusă, pentru că obversa ei e O, iar O nu se convertește.";}
    }
    return {q:"Din "+q_(prem)+" rezultă "+q_(concl)+". Inferența este:",o:["validă","nevalidă"],a:good?0:1,e:e};
  }},
  /* capitolul 4 */
  sylvalid:{cap:4,label:"Silogism valid sau nu",tag:"Ca la Subiectul al III-lea",make:function(){
    var f=pick([1,2,3,4]),m;
    if(Math.random()<.45){m=pick(STRONG[f]);}else{do{m=pick(TYPES)+pick(TYPES)+pick(TYPES);}while(sylValid(f,m[0],m[1],m[2]));}
    var tr=pick(TRIPLES),L=sylLines(f,m[0],m[1],m[2],tr),R=sylRules(f,m[0],m[1],m[2]),broken=R.filter(function(r){return !r.ok;});
    var o=["valid","nevalid: termenul mediu nu e distribuit","nevalid: un termen e distribuit în concluzie, dar nu și în premisă","nevalid: două premise negative sau două particulare","nevalid: calitatea sau cantitatea concluziei nu se potrivește"];
    var a=0;if(broken.length){var id=broken[0].id;a=id===1?1:id===2?2:(id===3||id===5)?3:4;}
    return {q:L[0].s+"<br>"+L[1].s+"<br>Deci: "+L[2].s+"<br><span class='formal'>"+L[0].f+", "+L[1].f+" / "+L[2].f+" · "+m+"-"+f+"</span><br>Silogismul este:",o:o,a:a,
      e:broken.length?("Regulile încălcate: "+broken.map(function(r){return r.bad;}).join(" ")):("Respectă toate regulile. "+m+"-"+f+" e mod valid.")};
  }},
  sylform:{cap:4,label:"Modul și figura",tag:"Ca la Subiectul al III-lea",make:function(){
    var f=pick([1,2,3,4]),m=pick(STRONG[f]),tr=pick(TRIPLES),L=sylLines(f,m[0],m[1],m[2],tr),right=m+"-"+f,c=[right];
    while(c.length<4){var f2=pick([1,2,3,4]),m2=pick(STRONG[f2])+"-"+f2;if(c.indexOf(m2)<0)c.push(m2);}
    return mix("Ce mod și ce figură are silogismul?<br>"+L[0].s+"<br>"+L[1].s+"<br>Deci: "+L[2].s,c,0,"Formal: "+L[0].f+", "+L[1].f+" / "+L[2].f+". Tipurile dau modul "+m+", iar poziția lui M dă figura "+f+".");
  }},
  sylconcl:{cap:4,label:"Ce concluzie rezultă?",tag:"Ca la Subiectul al III-lea",make:function(){
    var f=pick([1,2,3,4]),m=pick(STRONG[f]),tr=pick(TRIPLES),L=sylLines(f,m[0],m[1],m[2],tr);
    var bad=TYPES.filter(function(x){return !sylValid(f,m[0],m[1],x);});
    var o=[sent(m[2],tr.S,tr.P)].concat(bad.map(function(x){return sent(x,tr.S,tr.P);}));
    return mix("Ce concluzie rezultă valid din premisele:<br>"+L[0].s+"<br>"+L[1].s,o,0,"Modul "+m+"-"+f+" e valid. Celelalte concluzii încalcă cel puțin o regulă.");
  }},
  /* capitolul 5 */
  ind:{cap:5,label:"Tipul raționamentului",tag:"Ca la Subiectul I.A",make:bank(INDBANK)},
  mill:{cap:5,label:"Metodele lui Mill",tag:"Ca la Subiectul I.A",make:bank(MILLBANK)},
  /* capitolul 6 */
  fall:{cap:6,label:"Erori de argumentare",tag:"Ca la Subiectul al III-lea",make:function(){var it=pick(FALLBANK);return mix(it[0]+"<br>Eroarea este:",it[1],0,it[2]);}},
  demo:{cap:6,label:"Demonstrația",tag:"Ca la Subiectul I.A",make:bank(DEMOBANK)},
  argroles:{cap:6,label:"Premise și concluzie",tag:"Ca la Subiectul al III-lea",make:bank(ROLEBANK)}
};
var GENKEYS=Object.keys(GEN);
function mountGen(host){
  var spec=host.dataset.gen,all=spec==="all",keys=all?GENKEYS.slice():spec.split(","),active={},caps={1:1,2:1,3:1,4:1,5:1,6:1};
  keys.forEach(function(k){active[k]=1;});
  var sc={ok:0,all:0,run:0};
  setH(host,'<div class="chipbar"></div><div class="score"><span>Corecte: <b class="s-ok">0</b> din <b class="s-all">0</b></span><span>La rând: <b class="s-run">0</b></span></div><div class="gen-q"></div><div><button class="btn" type="button">Alt exercițiu</button></div>');
  var bar=host.querySelector(".chipbar"),gq=host.querySelector(".gen-q");
  function pool(){return keys.filter(function(k){return all?caps[GEN[k].cap]:active[k];});}
  if(all){[1,2,3,4,5,6].forEach(function(c){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent="Capitolul "+c;b.setAttribute("aria-pressed","true");
    b.addEventListener("click",function(){var on=b.getAttribute("aria-pressed")==="true";if(on&&Object.keys(caps).filter(function(x){return caps[x];}).length===1)return;caps[c]=on?0:1;b.setAttribute("aria-pressed",on?"false":"true");});bar.appendChild(b);});}
  else keys.forEach(function(k){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=GEN[k].label;b.setAttribute("aria-pressed","true");
    b.addEventListener("click",function(){var on=b.getAttribute("aria-pressed")==="true";if(on&&keys.filter(function(x){return active[x];}).length===1)return;active[k]=on?0:1;b.setAttribute("aria-pressed",on?"false":"true");});bar.appendChild(b);});
  function upd(){host.querySelector(".s-ok").textContent=sc.ok;host.querySelector(".s-all").textContent=sc.all;host.querySelector(".s-run").textContent=sc.run;}
  function next(){var key=pick(pool()),K=GEN[key],it=K.make();it.tag=K.tag+(all?" · capitolul "+K.cap:"");it.les=it.les||lesOf(key);gq.replaceChildren();mcq(gq,it,function(ok){sc.all++;if(ok){sc.ok++;sc.run++;}else sc.run=0;upd();recEx(K.cap,ok);srsRec("g:"+key,ok);});}
  host.querySelector(".btn").addEventListener("click",next);next();
}
each(document.querySelectorAll("[data-gen]"),mountGen);

/* ================= navigare ================= */
/* părțile unei pagini (lecții, exersare) se văd una câte una */
function setupParts(){
  each(document.querySelectorAll(".view"),function(v){
    var parts=[].slice.call(v.querySelectorAll(":scope > .in > .lesson, :scope > .in > .bac"));
    if(parts.length<2)return;
    var key=v.id.slice(2);
    function label(p){var n=p.querySelector(".num"),h=p.querySelector("h2");
      if(p.classList.contains("bac"))return "Exersează";
      var t=h?h.textContent.split(":")[0]:"";return (n?n.textContent+" · ":"")+t;}
    parts.forEach(function(p,i){if(!p.id)p.id=key+"-p"+(i+1);});
    var nav=document.createElement("nav");nav.className="lnav";nav.setAttribute("aria-label","Lecțiile");
    parts.forEach(function(p){var a=document.createElement("a");a.href="#"+p.id;a.textContent=label(p);if(p.classList.contains("bac"))a.className="ex";nav.appendChild(a);});
    parts[0].parentNode.insertBefore(nav,parts[0]);
    function short(q){var n=q.querySelector(".num");return q.classList.contains("bac")?"Exersează":(n?"Lecția "+n.textContent:label(q));}
    parts.forEach(function(p,i){
      var row=document.createElement("div");row.className="nextrow";
      if(i>0){var pv=parts[i-1],b=document.createElement("a");b.className="prev";b.href="#"+pv.id;b.textContent="← "+short(pv);row.appendChild(b);}
      if(i<parts.length-1){
        var nx=parts[i+1],isEx=nx.classList.contains("bac");
        var t=document.createElement("span");t.className="nexttitle";
        var h2=nx.querySelector("h2");t.textContent=isEx?"Exerciții de bac din capitol":(h2?h2.textContent.split(":")[0]:"");
        var a=document.createElement("a");a.className="next";a.href="#"+nx.id;a.textContent=short(nx)+" →";
        row.appendChild(t);row.appendChild(a);
      }
      p.appendChild(row);
    });
    v._parts=parts;v._nav=nav;
  });
}
setupParts();
function topH(){var t=document.querySelector(".top");if(t)document.documentElement.style.setProperty("--toph",t.offsetHeight+"px");}
topH();window.addEventListener("resize",topH);
var VORDER=["acasa","cap1","cap2","cap3","cap4","cap5","cap6","bac","simulare","subiecte","glosar","caiet","greseli"];
var lastPos=null;
function reduced(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
function resolve(){
  var h=(location.hash||"").slice(1)||"acasa",view=$("v-"+h),target=null;
  if(!view){target=$(h);view=target?target.closest(".view"):null;}
  if(!view)view=$("v-acasa");
  var parts=view._parts,act=null;
  if(parts){if(target)parts.forEach(function(p){if(p===target||p.contains(target))act=p;});if(!act)act=view._last||parts[0];}
  var vi=VORDER.indexOf(view.id.slice(2)),pi=parts?parts.indexOf(act):0;
  return {view:view,target:target,act:act,pos:vi*100+pi,sameView:lastPos!==null&&Math.floor(lastPos/100)===vi};
}
function apply(r){
  var view=r.view,act=r.act;
  each(document.querySelectorAll(".view"),function(v){v.hidden=v!==view;});
  each(document.querySelectorAll(".top .dot"),function(d){d.classList.toggle("on",d.getAttribute("href")==="#"+view.id.slice(2));});
  if(view.id==="v-caiet")paintCaiet();paintProgress();
  if(view._parts){
    view._last=act;
    view._parts.forEach(function(p){p.hidden=p!==act;});
    watchRead(view,act);
    each(view._nav.children,function(a){if(a.getAttribute("href")==="#"+act.id)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");});
    var cur=view._nav.querySelector("[aria-current]");if(cur)view._nav.scrollLeft=cur.offsetLeft-16;
    if(r.target){var y=view._nav.getBoundingClientRect().top+window.scrollY-document.querySelector(".top").offsetHeight-8;window.scrollTo(0,Math.max(0,y));}
    else window.scrollTo(0,0);
  }else{if(r.target)r.target.scrollIntoView();else window.scrollTo(0,0);}
}
function route(){
  var r=resolve(),first=lastPos===null,dir=first||r.pos>=lastPos?"fwd":"back";
  var root=document.documentElement;
  root.dataset.dir=dir;root.dataset.scope=r.sameView?"part":"view";
  lastPos=r.pos;
  if(first||reduced()){apply(r);return;}
  if(document.startViewTransition&&!document.hidden){try{var vt=document.startViewTransition(function(){apply(r);});if(vt.ready)vt.ready.catch(function(){});if(vt.finished)vt.finished.catch(function(){});}catch(e){apply(r);}return;}
  apply(r);
  var el=r.sameView&&r.act?r.act:r.view;el.classList.remove("enter-fwd","enter-back");void el.offsetWidth;el.classList.add("enter-"+dir);
}
window.addEventListener("hashchange",route);route();

window.__logica={printHTML:typeof printHTML!=="undefined"?printHTML:null,buildPaper:typeof buildPaper!=="undefined"?buildPaper:null,gradeItem:typeof gradeItem!=="undefined"?gradeItem:null,deduce:deduce,sent:sent,sentence:sentence,PAIRS:PAIRS,TRIPLES:TRIPLES,sylRules:sylRules,sylValid:sylValid,vennEval:vennEval,infOf:infOf,GEN:GEN,STRONG:STRONG,RELS:RELS};
})();
