/* ================= 18 nov 2026: testul de 10 întrebări de pe pagina Exersează (cerut de Cristian) ================= */
/* împărțirea pe capitole urmează punctele din cele 25 de variante de bac (inventar.md): c1 26%, c2 16%, c3 26%, c4 26%, c5 3%, c6 3% */
var T10_W={1:26,2:16,3:26,4:26,5:3,6:3};
var T10_REQ=0;
function t10Seed(){var m=location.search.match(/[?&]test=(\d{1,9})/);return m?+m[1]:0;}
function t10Cap(){var m=location.search.match(/[?&]cap=([1-6])/);return m?+m[1]:0;}
function t10Build(seed,onlyCap){
  var R=Math.random;Math.random=mulberry(seed);
  try{
    /* 7 locuri fixe (2,1,2,2) + 3 trase cu ponderile 6,6,6,6,3,3: în medie ies exact 2,6 / 1,6 / 2,6 / 2,6 / 0,3 / 0,3 întrebări */
    var quota=onlyCap?{}:{1:2,2:1,3:2,4:2,5:0,6:0},EXW={1:6,2:6,3:6,4:6,5:3,6:3},tot=30,ks=Object.keys(EXW);
    if(onlyCap)quota[onlyCap]=10;else for(var x=0;x<3;x++){var r=Math.random()*tot,acc=0;for(var i=0;i<ks.length;i++){acc+=EXW[ks[i]];if(r<acc){quota[ks[i]]++;break;}}}
    var items=[],nsp=0;
    Object.keys(quota).forEach(function(c){
      var keys=shuffle(GENKEYS.filter(function(k){return String(GEN[k].cap)===c;})),seen={};
      for(var n=0;n<quota[c];n++){var sp=SPECIAL[c];if(sp&&nsp<2&&Math.random()<0.3){var s2=pick(sp)();s2.cap=+c;s2.tag="Capitolul "+c+" · "+(s2.kind==="sort"?"Așază la locul lui":"Pune în ordine");items.push(s2);nsp++;continue;}
        var k=keys[n%keys.length],it=null,g=0;
        do{it=GEN[k].make();g++;}while(seen[strip(it.q)]&&g<20);seen[strip(it.q)]=1;
        it.tag="Capitolul "+c+" · "+GEN[k].label;it.les=it.les||lesOf(k);it.key=k;it.cap=+c;items.push(it);}
    });
    return items;
  }finally{Math.random=R;}
}
(function test10(){
  var host=$("test10");if(!host)return;
  var linked=t10Seed(),lcap=t10Cap();
  function run(seed,cap){cap=cap||0;
    var items=t10Build(seed,cap),done=0,ok=0,t0=Date.now(),res=[];
    setH(host,'<div class="t10-h"><div><div class="eyebrow">Testul nr. '+seed+(cap?' · capitolul '+cap:'')+'</div><b>'+(cap?'10 întrebări din capitolul '+cap:'10 întrebări, ca la bac')+'</b></div><span class="t10-c" aria-live="polite">0 din 10</span></div><div class="t10-bar"><i></i></div><div class="t10-qs"></div><div class="t10-end" hidden></div>');
    var qs=host.querySelector(".t10-qs"),cnt=host.querySelector(".t10-c"),bar=host.querySelector(".t10-bar i");
    items.forEach(function(it,i){
      var box=document.createElement("div");box.className="t10-q";setH(box,'<div class="t10-n">'+(i+1)+'</div>');qs.appendChild(box);
      (it.kind?specialQ:mcq)(box,it,function(r){done++;if(r)ok++;res[i]=r;recEx(it.cap,r);if(it.key)srsRec("g:"+it.key,r);
        cnt.textContent=done+" din 10";bar.style.width=(done*10)+"%";box.classList.add(r?"t10-ok":"t10-ko");
        if(done===10)finish();});
    });
    function finish(){
      var sec=Math.round((Date.now()-t0)/1000),mm=Math.floor(sec/60),ss=sec%60,byCap={},rel={};
      items.forEach(function(it,i){var c=it.cap;byCap[c]=byCap[c]||{ok:0,n:0};byCap[c].n++;if(res[i])byCap[c].ok++;else if(it.les)rel[it.les]=1;});
      var p=prog();p.tests=p.tests||[];p.tests.push({t:Date.now(),ok:ok,s:sec});progSave(p);
      var msg=ok===10?"Toate corecte.":ok>=8?"Foarte bine.":ok>=5?"Merge, mai e de lucru.":"Recitește lecțiile de mai jos, apoi mai dă un test.";
      var e=host.querySelector(".t10-end");e.hidden=false;
      setH(e,'<div class="t10-score"><b>'+ok+' din 10</b><span>'+msg+'</span><small>în '+(mm?mm+' min ':'')+ss+' s</small></div>'+
        '<div class="t10-caps">'+Object.keys(byCap).map(function(c){var b=byCap[c];return '<span class="'+(b.ok===b.n?"ok":"ko")+'" style="--cc:var(--c'+c+')">Cap. '+c+': '+b.ok+'/'+b.n+'</span>';}).join("")+'</div>'+
        (Object.keys(rel).length?'<div class="lost relect"><b>Lecții de recitit:</b>'+Object.keys(rel).map(function(k){return '<a href="#'+k+'">Lecția '+lesNum(k)+' · '+escH(lesTitle(k))+'</a>';}).join("")+'</div>':'')+
        '<div class="row2"><button type="button" class="btn" id="t10-new">Alt test</button><button type="button" class="chip" data-share-test="'+seed+'" data-share-cap="'+cap+'">Trimite linkul testului</button></div><p class="hint">Cine deschide linkul primește exact aceleași 10 întrebări.</p>');
      $("t10-new").addEventListener("click",function(){linked=0;run(1+Math.floor(Math.random()*99999),cap);host.scrollIntoView({block:"start",behavior:"smooth"});});
      e.scrollIntoView({block:"center",behavior:"smooth"});
    }
  }
  if(linked&&location.search)try{history.replaceState(null,"",location.pathname+location.hash);}catch(e){}
  run(linked||1+Math.floor(Math.random()*99999),linked?lcap:0);
  window.addEventListener("hashchange",function(){if(location.hash==="#bac"&&T10_REQ){var c=T10_REQ;T10_REQ=0;run(1+Math.floor(Math.random()*99999),c);}});
})();
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-share-test]");if(!b)return;
  var u=location.origin+location.pathname+"?test="+b.dataset.shareTest+(+b.dataset.shareCap?"&cap="+b.dataset.shareCap:"")+"#bac",t="Test de logică, 10 întrebări (nr. "+b.dataset.shareTest+")";
  if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return;}
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent="Linkul e copiat";},function(){prompt("Copiază linkul:",u);});else prompt("Copiază linkul:",u);
});
