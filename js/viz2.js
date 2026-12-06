/* ================= desenele care se mișcă, partea a doua: pătratul, Euler, conversiunea, Mill, argumentul, figurile ================= */
/* FLIP: elementele se mută lin din locul vechi în cel nou */
function vzFlip(els,mutate,dur){
  var r0=els.map(function(e){return e.getBoundingClientRect();});mutate();
  if(vzReduced()||!Element.prototype.animate)return;
  els.forEach(function(e,i){var r1=e.getBoundingClientRect(),dx=r0[i].left-r1.left,dy=r0[i].top-r1.top;
    if(dx||dy)e.animate([{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"none"}],{duration:dur||520,easing:"cubic-bezier(.2,.8,.2,1)"});});
}

/* ---------- capitolul 2: valorile curg din colțul ales ---------- */
var SQ_CELL={AE:1,AI:3,EO:5,IO:7,AO:4,EI:4};
function sqFlow(sqEl,given){
  if(!given||vzReduced())return;
  var kids=sqEl.children,cor={A:kids[0],E:kids[2],I:kids[6],O:kids[8]};
  var ord={contradictorii:0,contrare:1,subcontrare:1,subalterne:2};
  TYPES.forEach(function(k){if(k===given)return;
    var d=ord[rel(given,k)]*420+150,cell=kids[SQ_CELL[[given,k].sort().join("")]];
    cell.style.setProperty("--d",d+"ms");cell.classList.add("vz-flow");
    cor[k].style.setProperty("--d",(d+260)+"ms");cor[k].classList.add("vz-pop");
  });
  cor[given].classList.add("vz-src");
}

/* ---------- capitolul 1: cercurile Euler trase cu degetul ---------- */
(function eulerDrag(){
  var host=$("rel-svg"),bb=$("rel-btns");if(!host||!bb)return;
  var st={A:{x:165,y:115,r:80},B:{x:255,y:115,r:80}},preset="incr",anim=null;
  var TV={ident:{A:1,E:0,I:1,O:0},sub:{A:1,E:0,I:1,O:0},supra:{A:0,E:0,I:1,O:1},incr:{A:0,E:0,I:1,O:1},opoz:{A:0,E:1,I:0,O:1}};
  var POS={ident:[[210,115,85],[210,115,85]],sub:[[185,125,50],[220,115,100]],supra:[[220,115,100],[185,125,50]],incr:[[165,115,80],[255,115,80]],contrar:[[150,115,50],[270,115,50]],contrad:[[130,115,60],[290,115,60]]};
  var NAMES={ident:"identitate",sub:"subordonare: A e cuprins în B",supra:"supraordonare: A îl cuprinde pe B",incr:"încrucișare",opoz:"opoziție: nu au nimic comun"};
  var EX={ident:"„Eminescu” și „autorul Luceafărului”",sub:"A = licean, B = elev",supra:"A = elev, B = licean",incr:"A = profesor, B = părinte",opoz:"A = alb, B = negru (contrarietate, mai sunt și alte culori) sau A = vertebrat, B = nevertebrat (contradicție, împreună umplu genul)"};
  function relNow(){var a=st.A,b=st.B,d=Math.hypot(a.x-b.x,a.y-b.y);
    if(Math.abs(a.r-b.r)<=7&&d<=8)return "ident";
    if(d+a.r<=b.r+1)return "sub";if(d+b.r<=a.r+1)return "supra";if(d>=a.r+b.r-1)return "opoz";return "incr";}
  setH(host,'<svg class="vz-eu" viewBox="0 0 420 230" role="img" aria-label="Două cercuri, A și B, pe care le poți trage"><rect class="vz-gen" x="8" y="6" width="404" height="218" rx="12"/><text class="vz-gent" x="22" y="26">genul</text><circle class="vz-cb" data-k="B"/><circle class="vz-ca" data-k="A"/><text class="vz-tb">B</text><text class="vz-ta">A</text><text class="vz-hint" x="210" y="222" text-anchor="middle">trage cercurile</text></svg><label class="vz-size">Mărimea lui A <input type="range" min="30" max="110" step="1" value="80"></label>');
  var svg=host.querySelector("svg"),cA=svg.querySelector(".vz-ca"),cB=svg.querySelector(".vz-cb"),tA=svg.querySelector(".vz-ta"),tB=svg.querySelector(".vz-tb"),sz=host.querySelector("input"),last=null;
  function paint(){
    [["A",cA,tA],["B",cB,tB]].forEach(function(q){var c=st[q[0]];q[1].setAttribute("cx",c.x);q[1].setAttribute("cy",c.y);q[1].setAttribute("r",c.r);q[2].setAttribute("x",c.x+(q[0]==="A"?-c.r*.45:c.r*.45));q[2].setAttribute("y",c.y-c.r*.55+6);});
    var k=relNow();svg.classList.toggle("opoz",k==="opoz");sz.value=Math.round(st.A.r);
    if(k===last)return;last=k;
    var name=k==="opoz"&&(preset==="contrar"||preset==="contrad")?(preset==="contrar"?"contrarietate: nu au nimic comun, dar mai rămân obiecte în gen":"contradicție: nu au nimic comun și împreună umplu genul"):NAMES[k];
    $("rel-cap").textContent=cap1(name)+". Exemplu: "+EX[k]+".";
    var box=$("rel-truth"),old={};each(box.querySelectorAll("[data-t]"),function(d){old[d.dataset.t]=d.dataset.v;});
    setH(box,TYPES.map(function(t){var v=TV[k][t];return '<div data-t="'+t+'" data-v="'+v+'" class="'+(old[t]!==undefined&&old[t]!==String(v)?"vz-chg":"")+'"><span class="formal">'+t+' · A'+t.toLowerCase()+'B</span><span>'+abSent(t)+'</span><span class="val '+(v?"v-t":"v-f")+'" style="justify-self:start">'+(v?"adevărată":"falsă")+'</span></div>';}).join(""));
    each(bb.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k||(k==="opoz"&&b.dataset.k===preset)?"true":"false");});
  }
  function go(k){
    preset=k;var to=POS[k],from={A:Object.assign({},st.A),B:Object.assign({},st.B)},t0=performance.now(),D=vzReduced()?0:550;
    if(anim)cancelAnimationFrame(anim);
    (function f(now){var p=D?Math.min(1,(now-t0)/D):1,e=1-Math.pow(1-p,3);
      ["A","B"].forEach(function(L,i){st[L].x=from[L].x+(to[i][0]-from[L].x)*e;st[L].y=from[L].y+(to[i][1]-from[L].y)*e;st[L].r=from[L].r+(to[i][2]-from[L].r)*e;});
      paint();if(p<1)anim=requestAnimationFrame(f);})(t0);
  }
  each([].slice.call(bb.children),function(b){var n=b.cloneNode(true);n.addEventListener("click",function(){go(n.dataset.k);});b.replaceWith(n);});
  function pt(ev){var m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(m);}
  [cA,cB].forEach(function(c){
    c.addEventListener("pointerdown",function(ev){ev.preventDefault();c.setPointerCapture(ev.pointerId);var k=c.dataset.k,p=pt(ev),o={x:st[k].x-p.x,y:st[k].y-p.y};svg.classList.add("dragging");preset="";
      function mv(e){var q=pt(e),r=st[k].r;st[k].x=Math.max(r*.3,Math.min(420-r*.3,q.x+o.x));st[k].y=Math.max(r*.3,Math.min(230-r*.3,q.y+o.y));
        var other=st[k==="A"?"B":"A"];if(Math.abs(st[k].r-other.r)<=7&&Math.hypot(st[k].x-other.x,st[k].y-other.y)<=10){st[k].x=other.x;st[k].y=other.y;}paint();}
      function up(){c.removeEventListener("pointermove",mv);c.removeEventListener("pointerup",up);c.removeEventListener("pointercancel",up);svg.classList.remove("dragging");}
      c.addEventListener("pointermove",mv);c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up);});
  });
  sz.addEventListener("input",function(){st.A.r=+sz.value;preset="";if(Math.abs(st.A.r-st.B.r)<=4)st.A.r=st.B.r;paint();});
  go("incr");
})();

/* ---------- capitolul 1, deschiderea: figurile ies din extensiune ---------- */
(function extFly(){
  var sh=$("ext-shapes"),pr=$("ext-props");if(!sh||!pr)return;
  var shapes=[].slice.call(sh.children),inn=document.createElement("div"),out=document.createElement("div");
  inn.className="vz-ext-in";out.className="vz-ext-out";
  setH(inn,'<div class="vz-ext-l">Extensiunea</div>');setH(out,'<div class="vz-ext-l">Au ieșit</div>');
  sh.classList.add("vz-ext");sh.append(inn,out);
  function place(){shapes.forEach(function(s){(s.classList.contains("out")?out:inn).appendChild(s);});out.classList.toggle("empty",!out.querySelector(".shape"));}
  place();
  pr.addEventListener("change",function(){vzFlip(shapes,place,600);
    each(document.querySelectorAll("#w-ext .meter b"),function(b){b.classList.remove("vz-bump");void b.offsetWidth;b.classList.add("vz-bump");});});
})();

/* ---------- capitolul 3: S și P își schimbă locul ---------- */
(function infStage(){
  var w=$("w-inf"),ty=$("inf-type"),pa=$("inf-pair");if(!w||!ty)return;
  var st=document.createElement("div");st.className="vz-inf";
  var rows=$("inf-rows");rows.parentNode.insertBefore(st,rows);
  var cur,busy=false;
  function tileHTML(role,txt){return '<span class="vz-t vz-'+role+'" data-role="'+role+'"><b>'+txt+'</b><i></i></span>';}
  function reset(){
    var t=ty.value;cur={t:t,s:"S",p:"P"};
    setH(st,'<div class="vz-inf-h">Încearcă pe formulă</div><div class="vz-row">'+tileHTML("s","S")+'<span class="vz-t vz-q" data-role="q"><b>'+t.toLowerCase()+'</b><i></i></span>'+tileHTML("p","P")+'</div><div class="vz-inf-msg" aria-live="polite">Propoziția dată: '+FORMAL[t]+'. Linia plină sub un termen înseamnă că e distribuit.</div><div class="vz-inf-btns"><button type="button" class="chip" data-op="conv">Conversa</button><button type="button" class="chip" data-op="obv">Obversa</button><button type="button" class="chip" data-op="cp">Contrapusa</button><button type="button" class="chip" data-op="reset">De la capăt</button></div>');
    marks();bind();
  }
  function tile(r){return st.querySelector('[data-role="'+r+'"]');}
  function marks(){var t=cur.t;tile("s").classList.toggle("dist",distS(t));tile("p").classList.toggle("dist",distP(t));
    tile("s").querySelector("i").textContent=distS(t)?"distribuit":"nedistribuit";tile("p").querySelector("i").textContent=distP(t)?"distribuit":"nedistribuit";
    tile("q").querySelector("i").textContent=NAME[t].split(" ")[0];}
  function msg(h){setH(st.querySelector(".vz-inf-msg"),h);}
  function formula(){return cur.s+cur.t.toLowerCase()+cur.p;}
  function setQ(t){var q=tile("q");cur.t=t;q.querySelector("b").textContent=t.toLowerCase();q.classList.remove("vz-swapq");void q.offsetWidth;q.classList.add("vz-swapq");}
  function conv(done){
    var t=cur.t,row=st.querySelector(".vz-row"),s=tile("s"),p=tile("p"),q=tile("q");
    if(t==="O"){
      vzFlip([s,p],function(){row.insertBefore(p,q);row.appendChild(s);},450);
      s.classList.add("vz-bad");s.querySelector("i").textContent="ar fi distribuit";msg('<b>'+formula()+' nu are conversă.</b> '+cur.s+' e nedistribuit în premisă, dar ca predicat al unei O ar deveni distribuit. Termenii se întorc la loc.');
      setTimeout(function(){vzFlip([s,p],function(){row.insertBefore(s,q);row.appendChild(p);},450);s.classList.remove("vz-bad");marks();if(done)done(false);},1500);return;
    }
    var before=formula();
    vzFlip([s,p],function(){row.insertBefore(p,q);row.appendChild(s);},520);
    p.dataset.role="s";s.dataset.role="p";var a=cur.s;cur.s=cur.p;cur.p=a;
    setTimeout(function(){var nt=t==="A"?"I":t;setQ(nt);marks();
      msg('<b>Conversa lui '+before+': '+formula()+'</b>. '+(t==="A"?'Prin accident: „toți” devine „unii”, ca să nu distribuim în concluzie un termen nedistribuit în premisă.':'Conversiune simplă: termenii își schimbă locul, iar tipul rămâne '+t+'.'));if(done)done(true);},560);
  }
  function obv(done){
    var t=cur.t,before=formula(),p=tile("p"),nt={A:"E",E:"A",I:"O",O:"I"}[t];
    setQ(nt);cur.p=cur.p.indexOf("̄")>=0?cur.p.replace("̄",""):cur.p+"̄";
    p.querySelector("b").textContent=cur.p;p.classList.remove("vz-neg");void p.offsetWidth;p.classList.add("vz-neg");marks();
    msg('<b>Obversa lui '+before+': '+formula()+'</b>. Calitatea se schimbă ('+t+' devine '+nt+'), iar predicatul e înlocuit cu contradictoriul lui.');
    if(done)setTimeout(function(){done(true);},700);
  }
  function bind(){each(st.querySelectorAll("[data-op]"),function(b){b.addEventListener("click",function(){
    if(busy)return;var op=b.dataset.op;if(op==="reset"){reset();return;}
    busy=true;var fin=function(){busy=false;};
    if(op==="conv")conv(fin);
    if(op==="obv")obv(fin);
    if(op==="cp"){var f0=formula();obv(function(){var mid=formula();setTimeout(function(){conv(function(ok){if(ok)msg('<b>Contrapusa lui '+f0+': '+formula()+'</b>. Întâi obversa ('+mid+'), apoi conversa ei.');else msg('<b>'+f0+' nu are contrapusă</b>: obversa ei, '+mid+', e o propoziție O, iar O nu se convertește.');fin();});},500);});}
  });});}
  ty.addEventListener("change",reset);pa.addEventListener("change",reset);reset();
})();

/* ---------- capitolul 5: coloanele care nu se potrivesc se elimină rând cu rând ---------- */
(function millElim(){
  var tb=$("mill-tbl");if(!tb)return;var tok=0;
  tb.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("th button");if(!b)return;
    var my=++tok,rows=[].slice.call(tb.querySelectorAll("tbody tr")),ths=[].slice.call(tb.querySelectorAll("thead th")),n=ths.length-2,alive=[];
    for(var j=0;j<n;j++)alive.push(true);
    each(tb.querySelectorAll(".vz-kill,.vz-keep,.vz-dead"),function(x){x.classList.remove("vz-kill","vz-keep","vz-dead");});
    rows.forEach(function(r,i){
      setTimeout(function(){if(my!==tok)return;
        var tds=r.children,eff=tds[tds.length-1].textContent.trim()==="da";
        for(var j=0;j<n;j++){var has=tds[j+1].textContent.trim()==="✓";if(alive[j]&&has!==eff){alive[j]=false;tds[j+1].classList.add("vz-kill");ths[j+1].classList.add("vz-dead");}}
        r.classList.add("vz-scan");setTimeout(function(){r.classList.remove("vz-scan");},500);
        if(i===rows.length-1)setTimeout(function(){if(my!==tok)return;for(var j=0;j<n;j++)if(alive[j]){ths[j+1].classList.add("vz-keep");rows.forEach(function(rr){rr.children[j+1].classList.add("vz-keep");});}},350);
      },vzReduced()?0:300+i*450);
    });
  });
})();

/* ---------- capitolul 6: harta argumentului ---------- */
(function argMap(){
  var box=$("arg-text"),out=$("arg-out");if(!box)return;
  box.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("button");if(!b)return;
    var old=$("arg-map");if(old)old.remove();
    if(!b.classList.contains("c-ok"))return;
    var ps=[].slice.call(box.children).filter(function(x){return x!==b;}).map(function(x){return x.textContent;});
    var m=document.createElement("div");m.id="arg-map";m.className="vz-amap";
    setH(m,'<div class="vz-am-h">Harta argumentului</div><div class="vz-am-ps">'+ps.map(function(t,i){return '<div class="vz-am-p" style="--i:'+i+'"><small>premisă</small>'+escH(t)+'</div>';}).join("")+'</div><div class="vz-am-ar" aria-hidden="true"><span></span></div><div class="vz-am-c"><small>concluzie</small>'+escH(b.textContent)+'</div>');
    out.parentNode.insertBefore(m,out.nextSibling);
  });
})();
