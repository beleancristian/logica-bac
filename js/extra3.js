/* ================= 17 nov 2026, seara (continuare): căutarea, harta bacului, Azi + repetarea, fișele A4 ================= */
var BACMAP=/*BACMAP*/{};
var CAPNM={1:"Termenii",2:"Propozițiile categorice",3:"Inferențele imediate",4:"Silogismul",5:"Inducția",6:"Argumentarea"};
function allLessons(){return [].slice.call(document.querySelectorAll('[id^="v-cap"] article.lesson'));}
function lesTitle(id){var l=$(id),h=l&&l.querySelector("h2");return h?h.textContent:"";}
function capOfLes(id){return +String(id).charAt(1);}
function nfold(s){return String(s).toLowerCase().split("").map(function(c){return c.normalize("NFD").charAt(0);}).join("");}
function dec(x){return (Math.round(x*10)/10).toFixed(1).replace(".",",");}
function todayS(d){d=d||new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return todayS(d);}

/* ---------- 2. căutarea de pe prima pagină ---------- */
(function search(){
  var host=$("home-search");if(!host)return;
  setH(host,'<label class="hs-l" for="hs-q">Caută în carte</label><div class="hs-box"><input id="hs-q" type="search" placeholder="de exemplu: obversa, Venn, definiție" autocomplete="off" enterkeyhint="search"></div><div class="hs-res" id="hs-res" aria-live="polite"></div>');
  var inp=$("hs-q"),res=$("hs-res"),IDX=null;
  function build(){
    IDX=allLessons().map(function(l){
      var els=[];each(l.querySelectorAll(".text p,.text li,.box p,.box li,td,.fig p"),function(e){if(e.closest(".qitem,.pred,.terms,.real"))return;var t=e.textContent.replace(/\s+/g," ").trim();if(t.length>12)els.push({t:t,f:nfold(t)});});
      var ti=lesTitle(l.id);return {id:l.id,ti:ti,tf:nfold(ti),els:els};
    });
  }
  function snip(t,f,w){var i=f.indexOf(w),a=Math.max(0,i-50),b=Math.min(t.length,i+w.length+70);
    return (a>0?"…":"")+escH(t.slice(a,i))+"<mark>"+escH(t.slice(i,i+w.length))+"</mark>"+escH(t.slice(i+w.length,b))+(b<t.length?"…":"");}
  function run(){
    var q=nfold(inp.value.trim());if(q.length<2){res.replaceChildren();return;}
    if(!IDX)build();
    var ws=q.split(/\s+/).filter(function(w){return w.length>1;}).map(function(w){return w.length>5?w.slice(0,-1):w;}),out=[];
    IDX.forEach(function(L){
      var sc=0,hit=null;
      if(ws.every(function(w){return L.tf.indexOf(w)>=0;}))sc+=100;
      L.els.forEach(function(e){if(ws.every(function(w){return e.f.indexOf(w)>=0;})){sc+=8;if(!hit)hit=e;}});
      (typeof GLOSAR!=="undefined"?GLOSAR:[]).forEach(function(g){if(g.l===L.id&&ws.every(function(w){return nfold(g.t).indexOf(w)>=0;}))sc+=60;});
      if(sc)out.push({L:L,sc:sc,hit:hit});
    });
    out.sort(function(a,b){return b.sc-a.sc;});
    if(!out.length){setH(res,'<p class="hs-none">Nu am găsit „'+escH(inp.value.trim())+'”. Încearcă un singur cuvânt, de exemplu „conversa”.</p>');return;}
    setH(res,out.slice(0,7).map(function(o){
      var pf=o.hit?' data-pf="'+escH(o.hit.t.slice(0,90))+'"':"";
      return '<a class="hs-r leslink" href="#'+o.L.id+'"'+pf+' style="--cc:var(--c'+capOfLes(o.L.id)+')"><span class="hs-n">'+lesNum(o.L.id)+'</span><span class="hs-t">'+escH(o.L.ti)+'</span>'+(o.hit?'<span class="hs-s">'+snip(o.hit.t,o.hit.f,ws[0])+'</span>':'')+'</a>';
    }).join(""));
  }
  inp.addEventListener("input",run);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"){var a=res.querySelector("a");if(a){e.preventDefault();a.click();}}});
  window.addEventListener("hashchange",function(){if(location.hash&&location.hash!=="#acasa"){inp.value="";res.replaceChildren();}});
})();

/* ---------- 3. harta bacului (din inventarul celor 614 cerințe) ---------- */
(function bacMap(){
  var host=$("bacmap");if(!host||!BACMAP.themes)return;
  var Y=BACMAP.years,sel=null;
  function pts(t,ys){var s=0;ys.forEach(function(y){s+=t.p[y]||0;});return s;}
  function nv(ys){var s=0;ys.forEach(function(y){s+=BACMAP.nv[y]||0;});return s;}
  function draw(){
    var ys=sel?[sel]:Y,n=nv(ys),rows=BACMAP.themes.map(function(t){return {t:t,v:pts(t,ys)/n};}).sort(function(a,b){return b.v-a.v;});
    var max=rows[0].v||1,caps={};rows.forEach(function(r){caps[r.t.cap]=(caps[r.t.cap]||0)+r.v;});
    var tot=0;Object.keys(caps).forEach(function(k){tot+=caps[k];});
    var h='<div class="chipbar bm-years"><button type="button" class="chip" data-y="" aria-pressed="'+(!sel)+'">Toți anii</button>'+Y.map(function(y){return '<button type="button" class="chip" data-y="'+y+'" aria-pressed="'+(sel===y)+'">'+y+'</button>';}).join("")+'</div>';
    h+='<p class="bm-sum">'+(sel?'În '+sel+' ('+n+(n===1?' variantă':' variante')+')':'În toate cele '+n+' de variante')+', cât a valorat fiecare temă, în medie, într-o lucrare de 90 de puncte:</p>';
    h+='<div class="bm-caps" role="img" aria-label="Punctele pe capitole">'+[1,2,3,4,5,6].map(function(c){var v=caps[c]||0,w=v/tot*100;return v?'<span style="--cc:var(--c'+c+');--oc:var(--onc'+c+');flex:'+v+'" title="Capitolul '+c+': '+Math.round(w)+'%">'+(w>=5?'<b>'+c+'</b>':'')+(w>=8?'<i>'+Math.round(w)+'%</i>':'')+'</span>':'';}).join("")+'</div><p class="bm-leg">'+[1,2,3,4,5,6].map(function(c){return '<span style="--cc:var(--c'+c+')">'+c+' '+CAPNM[c].toLowerCase()+' '+Math.round((caps[c]||0)/tot*100)+'%</span>';}).join("")+'</p>';
    h+='<div class="bm-list">'+rows.map(function(r){var t=r.t,off=r.v<0.05;
      return '<a class="bm-row'+(off?' off':'')+'" href="#'+t.les+'" style="--cc:var(--c'+t.cap+')"><span class="bm-n">'+lesNum(t.les)+'</span><span class="bm-t">'+escH(t.n)+'</span><span class="bm-p">'+(off?'nu s-a cerut':dec(r.v)+' p')+'</span><span class="bm-bar"><i style="width:'+(r.v/max*100)+'%"></i></span><span class="bm-y" aria-label="Anii în care s-a cerut">'+Y.map(function(y){return '<i class="'+((t.p[y]||0)>0?'on':'')+(sel===y?' cur':'')+'" title="'+y+'"></i>';}).join("")+'</span></a>';}).join("")+'</div>';
    h+='<p class="bm-zero">Nu s-au cerut deloc între 2015 și 2026: '+BACMAP.never.map(function(x){return '<a href="#'+x.les+'">'+escH(x.n)+' ('+lesNum(x.les)+')</a>';}).join(", ")+'. Pentru 2017 nu am găsit variantele.</p>';
    setH(host.querySelector(".bm-body"),h);
    each(host.querySelectorAll("[data-y]"),function(b){b.addEventListener("click",function(){sel=b.dataset.y?+b.dataset.y:null;draw();});});
  }
  setH(host,'<div class="eyebrow">Harta bacului</div><h2>De unde vin punctele la proba de logică</h2><p>Am numărat toate cele 614 cerințe din 25 de variante oficiale (2015-2026). Alege un an ca să vezi ce s-a cerut atunci. Apasă pe un rând ca să ajungi la lecție.</p><div class="bm-body"></div>');
  draw();
})();

/* ---------- 4. Azi: lecția următoare, planul până la bac, 5 întrebări de repetat ---------- */
var SRS_INT=[1,3,7,16,35];
function srsRec(key,ok){
  var p=prog();p.srs=p.srs||{};var s=p.srs[key];
  if(key.indexOf("g:")===0&&!s&&ok)return;
  s=s||{b:0};
  if(ok){s.b=Math.min(s.b+1,SRS_INT.length-1);s.d=addDays(SRS_INT[s.b]);}else{s.b=0;s.d=addDays(1);}
  p.srs[key]=s;progSave(p);
}
function quizItem(key){
  var m=String(key).match(/^(c\dl\d)\.(\d+)$/);if(!m||!QUIZ[m[1]]||!QUIZ[m[1]][+m[2]])return null;
  var q=QUIZ[m[1]][+m[2]],it=mix(q.q,q.o,q.a,q.e,"Lecția "+lesNum(m[1]));it.les=m[1];it.pf=dovOf(key)||q.p;return it;
}
function genItem(key){var k=key.slice(2),K=GEN[k];if(!K)return null;var it=K.make();it.tag=K.tag;it.les=it.les||lesOf(k);return it;}
function dailyKeys(){
  var p=prog(),srs=p.srs||{},t=todayS(),read=Object.keys(p.read),out=[];
  var due=Object.keys(srs).filter(function(k){return srs[k].d<=t;}).sort(function(a,b){return srs[a].b-srs[b].b||(srs[a].d<srs[b].d?-1:1);});
  due.forEach(function(k){if(out.length<5)out.push(k);});
  var src=read.slice(),order=allLessons().map(function(l){return l.id;}),qn=function(){var n=0;src.forEach(function(l){n+=(QUIZ[l]||[]).length;});return n;};
  for(var j=0;j<order.length&&qn()<5;j++)if(src.indexOf(order[j])<0&&!p.read[order[j]])src.push(order[j]);
  var fresh=[];
  src.forEach(function(l){(QUIZ[l]||[]).forEach(function(_,i){var k=l+"."+i;if(!srs[k]&&out.indexOf(k)<0)fresh.push(k);});});
  shuffle(fresh).forEach(function(k){if(out.length<5)out.push(k);});
  if(out.length<5){var rest=[];src.forEach(function(l){(QUIZ[l]||[]).forEach(function(_,i){var k=l+"."+i;if(out.indexOf(k)<0)rest.push(k);});});shuffle(rest).forEach(function(k){if(out.length<5)out.push(k);});}
  return out;
}
function streak(p){var n=0,d=new Date();if(!(p.daily||{})[todayS(d)])d.setDate(d.getDate()-1);while((p.daily||{})[todayS(d)]){n++;d.setDate(d.getDate()-1);}return n;}
var PHASES=[
  {to:"2027-03-01",t:"Lecțiile, de la 1.1 la 6.3",d:"Două sau trei lecții pe săptămână, cu „Verifică-te” la final. În fiecare zi, cele 5 întrebări de repetat."},
  {to:"2027-07-01",t:"Exerciții pe capitole",d:"La „Exersează”, mai ales capitolele 1, 3 și 4: împreună fac trei sferturi din notă."},
  {to:"2027-09-15",t:"Vacanța",d:"Doar cele 5 întrebări pe zi, ca să nu uiți ce ai învățat."},
  {to:"2028-03-01",t:"Variantele oficiale",d:"O variantă pe lună, cu butonul „3 ore”, apoi baremul. Între ele, exerciții din ce ai greșit."},
  {to:"2028-07-01",t:"Simulări",d:"O simulare pe săptămână. După fiecare, recitești lecțiile din „Lecții de recitit”."}
];
(function today(){
  var host=$("home-today");if(!host)return;
  function paint(){
    var p=prog(),t=todayS(),done=(p.daily||{})[t],ls=allLessons(),next=ls.filter(function(l){return !p.read[l.id];})[0];
    /* 9 dec 2026: numărătoarea până la bac a ieșit (la 78 de săptămâni spunea „ai timp”); în locul ei, ce ai făcut săptămâna asta */
    var mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-(mon.getDay()+6)%7);var monS=todayS(mon);
    var wkRead=Object.keys(p.read).filter(function(k){return p.read[k]>=mon.getTime();}).length,wkDays=Object.keys(p.daily||{}).filter(function(k){return k>=monS;}).length;
    function nr(n,o,m){return n===1?"o "+o:n+(n%100>=20||n%100===0&&n?" de ":" ")+m;}
    var wkTxt=(wkRead||wkDays)?"Săptămâna asta: "+[wkRead?nr(wkRead,"lecție citită","lecții citite"):"",wkDays?nr(wkDays,"zi cu întrebările făcute","zile cu întrebările făcute"):""].filter(Boolean).join(", "):(Object.keys(p.read).length?"Săptămâna asta n-ai făcut încă nimic.":"");
    /* 9 dec 2026: cine are deja ceva făcut vede cardul „Azi” primul, deasupra prezentării */
    if(Object.keys(p.read).length||Object.keys(p.daily||{}).length){var cov=document.querySelector("#v-acasa > .cover");if(cov&&!host.parentNode.classList.contains("td-top")){var wr=document.createElement("div");wr.className="in td-top";cov.parentNode.insertBefore(wr,cov);wr.appendChild(host);}}
    var ph=0;while(ph<PHASES.length-1&&t>=PHASES[ph].to)ph++;
    var keys=dailyKeys(),srs=p.srs||{},dueN=Object.keys(srs).filter(function(k){return srs[k].d<=t;}).length,st=streak(p);
    var h='<div class="td-h"><h2>Azi</h2>'+(wkTxt?'<span class="td-c">'+wkTxt+'</span>':'')+'</div><div class="td-g">';
    h+='<div class="td-b"><div class="td-k">Lecția următoare</div>'+(next?'<a class="td-l" href="#'+next.id+'" style="--cc:var(--c'+capOfLes(next.id)+')"><b>'+lesNum(next.id)+'</b> '+escH(lesTitle(next.id))+' →</a>':'<p>Ai citit toate cele '+ls.length+' de lecții. Acum contează repetarea și simulările.</p>')+'<p class="td-m">'+Object.keys(p.read).length+' din '+ls.length+' lecții citite</p></div>';
    h+='<div class="td-b"><div class="td-k">5 întrebări de repetat</div>';
    if(done)h+='<p><b>Gata pe azi:</b> '+done.ok+' din '+done.tot+' corecte.'+(st>1?' '+st+' zile la rând.':'')+'</p><p class="td-m">Mâine revin întrebările greșite și cele de acum câteva zile.</p><button type="button" class="chip" id="td-again">Încă 5</button>';
    else h+='<p class="td-m">'+(Object.keys(p.read).length?'Din lecțiile citite. Cele greșite revin a doua zi, cele știute după 3, 7, 16 și 35 de zile, ca să nu le uiți până la bac.':'Încă n-ai citit nicio lecție, așa că azi sunt din primele lecții.')+(dueN?' Azi ai '+Math.min(dueN,5)+' de reluat.':'')+'</p><button type="button" class="btn" id="td-go">Începe</button>'+(st?'<p class="td-m">'+st+(st===1?' zi':' zile')+' la rând</p>':'');
    h+='</div></div><div class="td-run" id="td-run" hidden></div>';
    h+='<details class="td-plan"><summary>Planul până la bac</summary><ol>'+PHASES.map(function(x,i){return '<li class="'+(i===ph?'cur':i<ph?'past':'')+'"><b>'+x.t+'</b>'+(i===ph?' <span class="td-now">acum</span>':'')+' · până în '+["martie 2027","iunie 2027","septembrie 2027","februarie 2028","iunie 2028"][i]+'<br>'+x.d+'</li>';}).join("")+'</ol></details>';
    setH(host,h);
    var go=$("td-go")||$("td-again");if(go)go.addEventListener("click",function(){runDaily(keys);});
  }
  function runDaily(keys){
    var box=$("td-run"),i=0,ok=0;box.hidden=false;
    host.querySelector(".td-g").hidden=true;
    function step(){
      box.replaceChildren();
      if(i>=keys.length){
        var p=prog();p.daily=p.daily||{};var prev=p.daily[todayS()];p.daily[todayS()]={ok:ok+(prev?prev.ok:0),tot:keys.length+(prev?prev.tot:0)};progSave(p);
        setH(box,'<p class="td-end"><b>'+ok+' din '+keys.length+' corecte.</b> '+(ok===keys.length?'Le știi pe toate.':'Cele greșite revin mâine.')+'</p><button type="button" class="btn" id="td-ok">Gata</button>');
        $("td-ok").addEventListener("click",paint);return;
      }
      var k=keys[i],it=k.indexOf("g:")===0?genItem(k):quizItem(k);if(!it){i++;step();return;}
      var top=document.createElement("div");top.className="td-step";top.textContent="Întrebarea "+(i+1)+" din "+keys.length;box.appendChild(top);
      mcq(box,it,function(r){if(r)ok++;srsRec(k,r);
        var b=document.createElement("button");b.type="button";b.className="btn td-next";b.textContent=i<keys.length-1?"Următoarea →":"Vezi cum ți-a mers";
        b.addEventListener("click",function(){i++;step();box.scrollIntoView({block:"start",behavior:"smooth"});});box.appendChild(b);});
    }
    step();
  }
  paint();
  window.addEventListener("hashchange",function(){if(!location.hash||location.hash==="#acasa")paint();});
})();

/* ---------- 5. fișa de lucru A4 pentru fiecare lecție ---------- */
function sheetItems(id){
  var out=[];shuffle(QUIZ[id]||[]).slice(0,6).forEach(function(q){out.push(mix(q.q,q.o,q.a,q.e));});
  var gens=GENKEYS.filter(function(k){return lesOf(k)===id;});
  if(!gens.length)gens=GENKEYS.filter(function(k){return GEN[k].cap===capOfLes(id);});
  var guard=0,seen={};out.forEach(function(x){seen[strip(x.q)]=1;});
  while(out.length<8&&gens.length&&guard++<60){var it=GEN[gens[guard%gens.length]].make(),s=strip(it.q);if(seen[s])continue;seen[s]=1;out.push(it);}
  return out.slice(0,8);
}
function openSheet(id){
  var z=$("printzone");if(!z){z=document.createElement("div");z.id="printzone";document.body.appendChild(z);}
  var items=sheetItems(id),l=$(id),sum="";
  each(l.querySelectorAll(".box"),function(b){var h=b.querySelector("h3");if(h&&/^Pe scurt/.test(h.textContent)&&!sum){var c=b.cloneNode(true);c.querySelector("h3").remove();sum=c.innerHTML;}});
  var h='<div class="pz-head"><b>Fișă de lucru · Lecția '+lesNum(id)+' · '+escH(lesTitle(id))+'</b><br>Logică, argumentare și comunicare · capitolul '+capOfLes(id)+' · '+CAPNM[capOfLes(id)]+'</div><p class="pz-c">Nume: ______________________ &nbsp; Data: ____________</p>';
  if(sum)h+='<div class="pz-sum"><b>De reținut</b>'+sum+'</div>';
  h+='<p class="pz-c"><b>Încercuiește litera răspunsului corect.</b></p>'+items.map(function(it,i){return '<div class="pz-i"><b>'+(i+1)+'.</b> '+strip(it.q)+'<div class="pz-o">'+it.o.map(function(o,j){return LIT[j]+'. '+escH(o);}).join('<br>')+'</div></div>';}).join("");
  h+='<p class="pz-c"><b>'+(items.length+1)+'.</b> Scrie cu cuvintele tale, în două-trei rânduri, ce ai învățat în această lecție.</p><div class="pz-lines"></div>';
  var a='<div class="pz-head"><b>Răspunsuri · Lecția '+lesNum(id)+'</b></div>'+items.map(function(it,i){return '<p class="pz-i"><b>'+(i+1)+'. '+LIT[it.a]+'</b> ('+escH(it.o[it.a])+'). '+strip(it.e)+'</p>';}).join("");
  setH(z,'<div class="pz-bar noprint"><b>Fișa lecției '+lesNum(id)+'</b><button type="button" class="btn" id="pz-print">Tipărește</button><button type="button" class="chip" id="pz-new">Alte exerciții</button><button type="button" class="chip" id="pz-x">Închide</button></div><div class="pz-paper">'+h+'</div><div class="pz-barem pz-ans">'+a+'</div>');
  z.hidden=false;document.documentElement.classList.add("pz-open");z.scrollTop=0;
  $("pz-print").addEventListener("click",function(){window.print();});
  $("pz-new").addEventListener("click",function(){openSheet(id);});
  $("pz-x").addEventListener("click",function(){z.hidden=true;document.documentElement.classList.remove("pz-open");});
}
each(allLessons(),function(l){
  var q=l.querySelector(".quiz");if(!q)return;
  var b=document.createElement("button");b.type="button";b.className="chip sheetbtn";b.textContent="Fișă de lucru de tipărit (A4, cu răspunsuri)";
  b.addEventListener("click",function(){openSheet(l.id);});q.parentNode.insertBefore(b,q.nextSibling);
});

/* ---------- 6. trimite aceeași lucrare de simulare ---------- */
function linkSeed(){var m=location.search.match(/[?&]lucrare=(\d{1,9})/);return m?+m[1]:0;}
function paperURL(n){return location.origin+location.pathname+"?lucrare="+n+"#simulare";}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-share-seed]");if(!b)return;
  var u=paperURL(b.dataset.shareSeed),t="Lucrarea de logică nr. "+b.dataset.shareSeed;
  function done(){b.textContent="Linkul e copiat";setTimeout(function(){if(b.isConnected)b.textContent="Trimite linkul lucrării";},2500);}
  if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return;}
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(done,function(){prompt("Copiază linkul:",u);});else prompt("Copiază linkul:",u);
});
