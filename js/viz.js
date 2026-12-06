/* ================= 17 nov 2026, noaptea: desenele care se mișcă (cerute de Cristian: „mergi sa le faci pe toate”) ================= */
function vzReduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches;}
function vzInView(el,fn){if(!("IntersectionObserver" in window)){fn();return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();fn();}});},{threshold:.35});io.observe(el);}

/* ---------- capitolul 4: Venn pas cu pas ---------- */
var VZ_C={S:[150,110],P:[250,110],M:[200,192]},VZ_R=88;
var VZ_NAME={S:"S",P:"P",M:"M"};
function vzIn(r,L){return r[IDX[L]]==="1";}
function vennSteps(fig,t1,t2,t3){
  var F=FIG[fig],pr=[{t:t1,X:F[0][0],Y:F[0][1],n:"majora"},{t:t2,X:F[1][0],Y:F[1][1],n:"minora"}],all={},steps=[];
  var order=pr.filter(function(p){return p.t==="A"||p.t==="E";}).concat(pr.filter(function(p){return p.t==="I"||p.t==="O";}));
  order.forEach(function(p,k){
    var X=p.X,Y=p.Y,f=X+p.t.toLowerCase()+Y,pre=(k===0&&p.n==="minora"&&(p.t==="A"||p.t==="E"))?"Întâi universala, chiar dacă e minora. ":"";
    if(p.t==="A"||p.t==="E"){
      var regs=REG.filter(function(r){return vzIn(r,X)&&(p.t==="A"?!vzIn(r,Y):vzIn(r,Y));}),nw=regs.filter(function(r){return !all[r];});
      regs.forEach(function(r){all[r]=1;});
      steps.push({k:"sh",p:p,regs:nw,txt:pre+"<b>"+cap1(p.n)+" "+f+"</b> e universală, deci hașurezi: "+(p.t==="A"?"partea din "+X+" care e în afara lui "+Y:"partea comună a lui "+X+" și "+Y)+". Hașurat înseamnă „aici nu e nimic”."});
    }else{
      var cand=REG.filter(function(r){return vzIn(r,X)&&(p.t==="I"?vzIn(r,Y):!vzIn(r,Y));}),free=cand.filter(function(r){return !all[r];});
      var where=p.t==="I"?"partea comună a lui "+X+" și "+Y:"partea din "+X+" care e în afara lui "+Y,more;
      if(!free.length)more=" Toată zona e deja hașurată, deci x nu are unde sta.";
      else if(free.length===1&&cand.length===2)more=" O bucată din ea e deja hașurată, deci x stă sigur în bucata rămasă.";
      else if(free.length===2)more=" Zona e tăiată în două de cercul "+["S","P","M"].filter(function(L){return L!==X&&L!==Y;})[0]+", și nimic nu-ți spune în care bucată e. De aceea x stă pe linie.";
      else more="";
      steps.push({k:"x",p:p,regs:free,txt:"<b>"+cap1(p.n)+" "+f+"</b> e particulară, deci pui un x în "+where+"."+more});
    }
  });
  var v=vennEval(fig,t1,t2,t3),C=REG.filter(function(r){return vzIn(r,"S")&&((t3==="A"||t3==="O")?!vzIn(r,"P"):vzIn(r,"P"));});
  var cw={A:"toată partea din S care e în afara lui P să fie hașurată",E:"toată partea comună a lui S și P să fie hașurată",I:"un x sigur în partea comună a lui S și P",O:"un x sigur în partea din S care e în afara lui P"}[t3];
  steps.push({k:"c",regs:C,ok:v.ok,txt:"<b>Concluzia S"+t3.toLowerCase()+"P</b> cere "+cw+". "+(v.ok?"Pe desen exact asta se vede, deci concluzia rezultă din premise.":"Pe desen asta nu se vede, deci concluzia nu rezultă din premise.")});
  return {steps:steps,v:v};
}
function cap1(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function vzRegion(u,r,fill,cls){
  var ins=["S","P","M"].filter(function(L){return vzIn(r,L);}),outs=["S","P","M"].filter(function(L){return !vzIn(r,L);});
  var m='<mask id="'+u+'m'+r+cls+'"><rect width="400" height="305" style="fill:#fff"/>'+outs.map(function(L){return '<circle cx="'+VZ_C[L][0]+'" cy="'+VZ_C[L][1]+'" r="'+VZ_R+'" style="fill:#000"/>';}).join("")+'</mask>';
  var inner='<rect width="400" height="305" style="fill:'+fill+'" mask="url(#'+u+'m'+r+cls+')"/>';
  ins.forEach(function(L){inner='<g clip-path="url(#'+u+'c'+L+')">'+inner+'</g>';});
  return {defs:m,body:inner};
}
function vennAnimSVG(S){
  var u="vz"+(++VNID)+"-",col={S:"var(--tA)",P:"var(--tE)",M:"var(--tI)"};
  var defs='<defs><pattern id="'+u+'hat" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--muted);stroke-width:2.2"/></pattern>';
  ["S","P","M"].forEach(function(L){defs+='<clipPath id="'+u+'c'+L+'"><circle cx="'+VZ_C[L][0]+'" cy="'+VZ_C[L][1]+'" r="'+VZ_R+'"/></clipPath>';});
  var body='';
  S.steps.forEach(function(st,i){
    var g='';
    if(st.k==="sh")st.regs.forEach(function(r){var a=vzRegion(u,r,"url(#"+u+"hat)","h"+i);defs+=a.defs;g+=a.body;});
    if(st.k==="x"&&st.regs.length){var c=st.regs,p=c.length===1?CEN[c[0]]:[(CEN[c[0]][0]+CEN[c[1]][0])/2,(CEN[c[0]][1]+CEN[c[1]][1])/2];
      g+='<g class="vz-x">'+(c.length===2?'<line x1="'+CEN[c[0]][0]+'" y1="'+CEN[c[0]][1]+'" x2="'+CEN[c[1]][0]+'" y2="'+CEN[c[1]][1]+'" class="vz-xl"/>':'')+'<circle cx="'+p[0]+'" cy="'+(p[1]-1)+'" r="15" class="vz-xb"/>'+lab(p[0],p[1]+7,"x","var(--ink)",24)+'</g>';}
    if(st.k==="c")st.regs.forEach(function(r){var a=vzRegion(u,r,st.ok?"var(--vz-ok)":"var(--vz-ko)","c"+i);defs+=a.defs;g+=a.body;});
    body+='<g class="vz-l vz-'+st.k+'" data-i="'+i+'">'+g+'</g>';
  });
  defs+='</defs>';
  var circles=["S","P","M"].map(function(L){return '<circle class="vz-ci" pathLength="1" cx="'+VZ_C[L][0]+'" cy="'+VZ_C[L][1]+'" r="'+VZ_R+'" style="fill:none;stroke:'+col[L]+';stroke-width:3"/>';}).join("");
  var labs='<g class="vz-lab">'+lab(70,40,"S",col.S)+lab(330,40,"P",col.P)+lab(200,298,"M",col.M)+'</g>';
  return '<svg class="vz" viewBox="0 0 400 305" role="img" aria-label="Diagrama Venn desenată pas cu pas">'+defs+body+circles+labs+'</svg>';
}
var VZ_TOKEN=0;
function vennPlay(host,f,a,b,c,textHost){
  var my=++VZ_TOKEN,S=vennSteps(f,a,b,c),n=S.steps.length,cur=-1,timer=null;
  setH(host,'<div class="vz-box">'+vennAnimSVG(S)+'</div><div class="vz-step" aria-live="polite"></div><div class="vz-ctl"><button type="button" class="chip vz-prev" aria-label="Pasul anterior">◀</button><span class="vz-dots">'+S.steps.map(function(_,i){return '<button type="button" class="vz-dot" data-i="'+i+'" aria-label="Pasul '+(i+1)+'"></button>';}).join("")+'</span><button type="button" class="chip vz-next" aria-label="Pasul următor">▶</button><button type="button" class="chip vz-replay">Desenează din nou</button></div>');
  var svg=host.querySelector("svg"),stepBox=host.querySelector(".vz-step"),spans=textHost?textHost.querySelectorAll(":scope > span:not(.line)"):[];
  function show(i){
    cur=i;
    each(svg.querySelectorAll(".vz-l"),function(g){g.classList.toggle("on",+g.dataset.i<=i);g.classList.toggle("now",+g.dataset.i===i);});
    each(host.querySelectorAll(".vz-dot"),function(d){d.setAttribute("aria-current",+d.dataset.i===i?"step":"false");d.classList.toggle("done",+d.dataset.i<=i);});
    var st=S.steps[i];
    setH(stepBox,i<0?'<span class="vz-n">0</span><div>Trei cercuri, câte unul pentru fiecare termen. Fiecare zonă e un fel de obiecte.</div>':'<span class="vz-n'+(st.k==="c"?(st.ok?" ok":" ko"):"")+'">'+(i+1)+'</span><div>'+st.txt+'</div>');
    each(spans,function(sp,j){var on=false;if(i>=0){if(st.k==="c")on=j===2;else on=(st.p.n==="majora"?0:1)===j;}sp.classList.toggle("vz-hl",on);});
  }
  function stop(){if(timer){clearTimeout(timer);timer=null;}}
  function play(){
    stop();svg.classList.remove("drawn");void svg.offsetWidth;show(-1);
    if(vzReduced()){svg.classList.add("drawn");show(n-1);return;}
    svg.classList.add("drawn");
    var i=-1;(function nx(){if(my!==VZ_TOKEN)return;timer=setTimeout(function(){if(my!==VZ_TOKEN)return;i++;show(i);if(i<n-1)nx();},i<0?900:1900);})();
  }
  host.querySelector(".vz-prev").addEventListener("click",function(){stop();show(Math.max(-1,cur-1));});
  host.querySelector(".vz-next").addEventListener("click",function(){stop();show(Math.min(n-1,cur+1));});
  host.querySelector(".vz-replay").addEventListener("click",play);
  each(host.querySelectorAll(".vz-dot"),function(d){d.addEventListener("click",function(){stop();show(+d.dataset.i);});});
  svg.addEventListener("click",function(){stop();show(cur>=n-1?-1:cur+1);});
  if(host.dataset.seen)play();else{host.dataset.seen="1";vzInView(host,play);}
}
/* plăcuțele pentru figură și mod, în locul listelor */
(function sylTiles(){
  var w=$("w-syl");if(!w)return;
  var fg=$("syl-fig"),ms=[$("syl-m1"),$("syl-m2"),$("syl-m3")],row=fg.closest(".sel-row");
  var box=document.createElement("div");box.className="vz-tiles";
  var FS={1:["M-P","S-M"],2:["P-M","S-M"],3:["M-P","M-S"],4:["P-M","M-S"]};
  setH(box,'<div class="vz-tl">Figura<span>unde stă M</span></div><div class="vz-figs">'+[1,2,3,4].map(function(f){return '<button type="button" class="vz-fig" data-f="'+f+'"><b>'+f+'</b><span>'+FS[f][0]+'<br>'+FS[f][1]+'</span></button>';}).join("")+'</div><div class="vz-tl">Modul<span>apasă o literă ca s-o schimbi</span></div><div class="vz-mods">'+["majora","minora","concluzia"].map(function(n,i){return '<button type="button" class="vz-mod" data-i="'+i+'"><b></b><span>'+n+'</span></button>';}).join("")+'</div>');
  row.parentNode.insertBefore(box,row);row.classList.add("vz-hidden");
  var rl=$("syl-rules");if(rl){rl.parentNode.insertBefore($("syl-venn"),rl);rl.parentNode.insertBefore($("syl-venn-cap"),rl);}
  function sync(){
    each(box.querySelectorAll(".vz-fig"),function(b){b.setAttribute("aria-pressed",b.dataset.f===fg.value?"true":"false");});
    each(box.querySelectorAll(".vz-mod"),function(b){var s=ms[+b.dataset.i];b.querySelector("b").textContent=s.value;b.setAttribute("aria-label",b.querySelector("span").textContent+": "+s.value+". Apasă ca să schimbi.");});
  }
  function fire(s){s.dispatchEvent(new Event("change"));sync();}
  each(box.querySelectorAll(".vz-fig"),function(b){b.addEventListener("click",function(){fg.value=b.dataset.f;fire(fg);});});
  each(box.querySelectorAll(".vz-mod"),function(b){b.addEventListener("click",function(){var s=ms[+b.dataset.i],L="AEIO",nx=L[(L.indexOf(s.value)+1)%4];s.value=nx;b.classList.remove("flip");void b.offsetWidth;b.classList.add("flip");fire(s);});});
  $("syl-rand").addEventListener("click",function(){setTimeout(sync,0);});
  sync();
  VZ_SYLSYNC=sync;
})();
var VZ_READY=true;var VZ_SYLSYNC=VZ_SYLSYNC||null;
if($("syl-fig"))$("syl-fig").dispatchEvent(new Event("change"));
