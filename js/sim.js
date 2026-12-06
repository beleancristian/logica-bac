/* ================= simularea de bac și cronometrul pentru variantele oficiale ================= */
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function fmtT(s){s=Math.max(0,Math.floor(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x;}
var DUR=3*3600;

/* ---------- cronometrul pentru o variantă oficială, rezolvată pe hârtie ---------- */
(function paper(){
  var bar=document.createElement("div");bar.className="paperbar";bar.hidden=true;document.body.appendChild(bar);
  var tick=null;
  function show(){
    var st=store("logica.hartie");if(!st){bar.hidden=true;if(tick){clearInterval(tick);tick=null;}return;}
    bar.hidden=false;
    function draw(){
      var left=DUR-(Date.now()-st.start)/1000,done=st.done||left<=0;
      setH(bar,'<div class="in"><span class="pb-name">'+st.name+'</span><b class="pb-t">'+(st.done&&left>0?"Ai terminat în "+fmtT(DUR-left):done?"Timpul s-a terminat":fmtT(left))+'</b>'+
        '<a href="'+st.sub+'" target="_blank" rel="noopener">Subiectul</a>'+(done?'<a class="pb-bar" href="'+st.bar+'" target="_blank" rel="noopener">Baremul</a>':'<button type="button" class="pb-done">Am terminat</button>')+'<button type="button" class="pb-x" aria-label="Închide cronometrul">×</button></div>');
      var d=bar.querySelector(".pb-done");if(d)d.addEventListener("click",function(){st.done=true;store("logica.hartie",st);draw();});
      bar.querySelector(".pb-x").addEventListener("click",function(){store("logica.hartie",null);show();});
      if(done&&tick){clearInterval(tick);tick=null;}
    }
    draw();if(!tick&&!st.done)tick=setInterval(draw,1000);
  }
  each(document.querySelectorAll(".ph"),function(b){b.addEventListener("click",function(){
    store("logica.hartie",{name:b.dataset.name,sub:b.dataset.sub,bar:b.dataset.bar,start:Date.now()});
    window.open(b.dataset.sub,"_blank","noopener");show();
  });});
  show();
})();

/* ---------- simularea ---------- */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
var EULER_DRAW=[
  {A:[200,120,110],B:[165,120,55],C:[235,120,55],D:[200,120,16]},
  {D:[200,120,115],A:[150,120,55],C:[140,120,22],B:[268,120,40]},
  {A:[160,120,80],B:[260,120,80],C:[112,120,24],D:[308,120,24]},
  {D:[200,120,115],A:[135,120,45],B:[225,90,32],C:[240,170,32],E:[125,120,16]},
  {"A = B":[200,120,95],C:[168,120,45],D:[228,120,45]},
  {E:[200,125,118],A:[165,105,55],B:[228,105,55],C:[196,105,14],D:[200,205,22]}
];
function eulerSVG(i){
  var d=EULER_DRAW[i],cols=["var(--c1)","var(--c2)","var(--c3)","var(--c5)","var(--c6)","var(--c4)"],h="",k=0;
  Object.keys(d).forEach(function(L){var c=d[L],col=cols[k++%6];h+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" style="fill:none;stroke:'+col+';stroke-width:2.5"/>';
    var ly=c[2]<26?c[1]+5:c[1]-c[2]+18;h+='<text x="'+c[0]+'" y="'+ly+'" text-anchor="middle" style="fill:'+col+';font-family:JetBrains Mono,monospace;font-weight:700;font-size:'+(c[2]<26?12:15)+'px">'+L+'</text>';});
  return '<svg viewBox="0 0 400 250" role="img" aria-label="Diagrama Euler model">'+h+'</svg>';
}
var DEFS=[
  ["Bicicleta este un vehicul.","adecv"],["Romanul este o carte cu peste o mie de pagini.","adecv"],["Sportivul este un om.","adecv"],
  ["Un pianist este o persoană care cântă la pian.","circ"],["Medicul este persoana care practică medicina.","circ"],["Grădinarul este omul care lucrează în grădină.","circ"],
  ["Noaptea nu este zi.","neg"],["Un pătrat nu este un cerc.","neg"],
  ["Toamna este un poem scris de natură.","clar"],["Prietenia este soarele vieții.","clar"],["Biblioteca este o fereastră spre lume.","clar"]
];
var RULES={adecv:"Definiția trebuie să fie adecvată: definitul și definitorul au aceeași extensiune.",circ:"Definiția nu trebuie să fie circulară.",neg:"Definiția nu trebuie să fie negativă atunci când poate fi afirmativă.",clar:"Definiția trebuie să fie clară, fără figuri de stil."};
var FAKERULES=["Definiția trebuie să aibă cel mult zece cuvinte.","Definitul trebuie să fie un termen singular.","Definiția trebuie să conțină un exemplu.","Definitorul trebuie să fie un termen vid."];
var RULEMODEL={adecv:"„Pătratul este un patrulater.” (prea largă)",circ:"„Muzicianul este persoana care face muzică.”",neg:"„Cercul nu este un triunghi.”",clar:"„Prietenia este soarele vieții.”"};
var PREMF=["MaP","MeP","MiP","MoP","PaM","PeM","PiM","PoM"],MINF=["SaM","SeM","SiM","SoM","MaS","MeS","MiS","MoS"],CONF=["SaP","SeP","SiP","SoP"];
function figOf(maj,min){var a=maj[0]==="M"?"MP":"PM",b=min[0]==="S"?"SM":"MS";return {"MPSM":1,"PMSM":2,"MPMS":3,"PMMS":4}[a+b];}
var VENN_OK=function(f,m){var v=vennEval(f,m[0],m[1],m[2]);return v.ok;};

function buildPaper(seed){
  var R=Math.random;Math.random=mulberry(seed);
  try{
    var I=[],add=function(it){I.push(it);};
    /* Subiectul I.A: 10 grile */
    ["intext","notiuni","tip","predsubj","tclass","tterm","relname","dist","val","constr"].forEach(function(g,i){
      var it=GEN[g].make();
      add({sec:"I.A",n:i+1,kind:"mcq",pts:2,q:it.q,o:it.o,a:it.a,e:it.e,cap:GEN[g].cap,g:g});
    });
    /* I.B: Euler cu 4-5 termeni */
    var ei=rnd(EULER.length),e=EULER[ei],L=Object.keys(e.m),props=[],seen={};
    while(props.length<8){var X=pick(L),Y=pick(L.filter(function(z){return z!==X;})),t=pick(TYPES),k=X+t+Y;if(seen[k])continue;seen[k]=1;props.push({s:ABS[t](X,Y),v:truthSets(t,e.m[X],e.m[Y]),why:relWords(X,Y,e.m[X],e.m[Y])});}
    add({sec:"I.B",n:1,kind:"self",pts:2,q:e.d+"<br>Reprezentați printr-o diagramă Euler, pe hârtie, raporturile dintre toți termenii.",model:eulerSVG(ei),crit:"Toate raporturile corecte pe o singură diagramă: 2 puncte. Cel puțin jumătate corecte: 1 punct.",cap:1});
    add({sec:"I.B",n:2,kind:"tf",pts:8,q:"Pe baza aceleiași diagrame, stabiliți dacă propozițiile sunt adevărate (A) sau false (F).",items:props,cap:1});
    /* II.A: pătratul logic */
    var used={},sq4=[];
    for(var j=0;j<4;j++){
      var p,pi;do{pi=rnd(PAIRS.length);}while(used[pi]);used[pi]=1;p=PAIRS[pi];
      var t0=pick(TYPES),ops=[["contradictoria",{A:"O",E:"I",I:"E",O:"A"}[t0]]];
      if(t0==="A"||t0==="E")ops.push(["contrara",t0==="A"?"E":"A"],["subalterna",t0==="A"?"I":"O"]);else ops.push(["subcontrara",t0==="I"?"O":"I"],["supraalterna",t0==="I"?"A":"E"]);
      var op=pick(ops),ord=shuffle(TYPES);
      sq4.push({given:sentence(t0,p),gf:FORMAL[t0],rel:op[0],ans:op[1],fo:CONF.slice(),fa:CONF.indexOf(FORMAL[op[1]].replace(/^S(.)P$/,"S$1P")),no:ord.map(function(x){return sentence(x,p);}),na:ord.indexOf(op[1])});
    }
    add({sec:"II.A",n:1,kind:"square",pts:8,q:"Construiți, atât în limbaj formal, cât și în limbaj natural, propozițiile cerute.",items:sq4,cap:2});
    /* II.B: conversa și obversa */
    var cb=[];used={};
    for(j=0;j<2;j++){
      do{pi=rnd(PAIRS.length);}while(used[pi]);used[pi]=1;p=PAIRS[pi];
      var t1=j===0?pick(["A","E","I"]):pick(TYPES),q0=mkQ(t1,p[0],p[1]);
      ["conversa","obversa"].forEach(function(o){
        var r=OPS[o].f(q0),fo,no,fa,na;
        if(o==="conversa"){fo=["PaS","PeS","PiS","PoS","nu are conversă"];fa=r?fo.indexOf(fq(r)):4;no=shuffle(TYPES.map(function(x){return sent(x,p[1],p[0]);})).concat(["Nu are conversă."]);na=r?no.indexOf(sq(r)):no.length-1;}
        else{fo=["Sa"+"P̄","Se"+"P̄","Si"+"P̄","So"+"P̄"];fa=fo.indexOf(fq(r));no=shuffle(TYPES.map(function(x){return sent(x,p[0],negT(p[1]));}));na=no.indexOf(sq(r));}
        cb.push({given:sentence(t1,p),gf:FORMAL[t1],rel:o,fo:fo,fa:fa,no:no,na:na,e:r?(o==="conversa"?"Conversa: "+FORMAL[t1]+" → "+fq(r)+".":"Obversa: "+FORMAL[t1]+" → "+fq(r)+"."):NOREASON.conv});
      });
    }
    add({sec:"II.B",n:1,kind:"square",pts:8,q:"Derivați, în limbaj formal și natural, conversa și obversa propozițiilor date.",items:cb,cap:3});
    /* II.C: operații compuse */
    var cc=[];
    for(j=0;j<2;j++){
      var it2=GEN.compus.make(),right=it2.o[it2.a],m=it2.e.match(/→ \((\w+)\) (\S+) → \((\w+)\) (\S+)\./);
      var fr=m?m[4]:"",pool=[];["S","P"].forEach(function(X){var Y=X==="S"?"P":"S";[false,true].forEach(function(nx){[false,true].forEach(function(ny){TYPES.forEach(function(t){pool.push(X+(nx?"̄":"")+t.toLowerCase()+Y+(ny?"̄":""));});});});});
      var fo2=shuffle([fr].concat(shuffle(pool.filter(function(x){return x!==fr;})).slice(0,3)));
      cc.push({q:it2.q,fo:fo2,fa:fo2.indexOf(fr),no:it2.o,na:it2.a,e:it2.e});
    }
    add({sec:"II.C",n:1,kind:"compus",pts:6,items:cc,cap:3});
    /* II.D: raționamentele a doi elevi */
    var pr=pick(PAIRS),S=pr[0],P=pr[1],good=pick([["A","conversa"],["E","conversa"],["I","conversa"],["A","obversa"],["O","obversa"]]),bad=pick(["A","O"]);
    var qg=mkQ(good[0],S,P),cg=OPS[good[1]].f(qg),qb=mkQ(bad,S,P),cbd={t:bad,s:qb.p,p:qb.s};
    var names=shuffle(["Andrei","Ioana","Matei","Daria"]).slice(0,2),swap=Math.random()<.5,st=swap?[[qb,cbd,false],[qg,cg,true]]:[[qg,cg,true],[qb,cbd,false]];
    var low=function(s){return s.replace(/\.$/,"").replace(/^./,function(x){return x.toLowerCase();});};
    var stud=st.map(function(x,ix){var sch=fq(x[0])+" → "+fq(x[1]),alts=shuffle(TYPES.filter(function(t){return t!==x[1].t;}).map(function(t){return fq(x[0])+" → "+fq({t:t,s:x[1].s,p:x[1].p});})).slice(0,3),fo=shuffle([sch].concat(alts));
      return {name:names[ix],text:"Dacă "+low(sq(x[0]))+", atunci "+low(sq(x[1]))+".",fo:fo,fa:fo.indexOf(sch),ok:x[2]};});
    var badS=stud.filter(function(s){return !s.ok;})[0],badWhy=bad==="A"?"P este nedistribuit în premisă (predicat într-o propoziție A) și distribuit în concluzie (subiect într-o propoziție A), deci se încalcă legea distribuirii termenilor.":"S este nedistribuit în premisă (subiect într-o propoziție O) și distribuit în concluzie (predicat într-o propoziție O), deci se încalcă legea distribuirii termenilor.";
    var whyO=shuffle([badWhy,"Concluzia este falsă în realitate, deci raționamentul este incorect.","Premisa este particulară, iar din particulare nu rezultă nimic.","Calitatea concluziei diferă de calitatea premisei."]);
    add({sec:"II.D",n:1,kind:"elevi",pts:8,stud:stud,whyO:whyO,whyA:whyO.indexOf(badWhy),badName:badS.name,cap:3});
    /* III.A: două moduri, schemele, silogism natural, Venn */
    var fA=pick([1,2,3,4]),mA=pick(STRONG[fA].filter(function(m){return VENN_OK(fA,m);})),fB,mB;
    do{fB=pick([1,2,3,4]);mB=pick(TYPES)+pick(TYPES)+pick(TYPES);}while(sylValid(fB,mB[0],mB[1],mB[2])||mB===mA);
    var tr=pick(TRIPLES);
    var modes=[[fA,mA],[fB,mB]].map(function(x){var F=FIG[x[0]];return {f:x[0],m:x[1],maj:F[0][0]+x[1][0].toLowerCase()+F[0][1],min:F[1][0]+x[1][1].toLowerCase()+F[1][1],con:"S"+x[1][2].toLowerCase()+"P",valid:sylValid(x[0],x[1][0],x[1][1],x[1][2]),venn:vennEval(x[0],x[1][0],x[1][1],x[1][2])};});
    add({sec:"III.A",n:1,kind:"scheme",pts:4,q:"Scrieți schemele de inferență ale modurilor "+modes[0].m+"-"+modes[0].f+" și "+modes[1].m+"-"+modes[1].f+".",modes:modes,cap:4});
    var Lnat=sylLines(fA,mA[0],mA[1],mA[2],tr);
    add({sec:"III.A",n:2,kind:"self",pts:2,q:"Construiți, în limbaj natural, un silogism corespunzător modului "+mA+"-"+fA+".",model:Lnat.map(function(x){return x.s;}).join("<br>"),crit:"Premisele și concluzia au forma cerută (tipul și poziția termenilor): 2 puncte. Câte o greșeală: 1 punct.",cap:4});
    add({sec:"III.A",n:3,kind:"venn",pts:8,q:"Verificați, prin metoda diagramelor Venn, validitatea celor două moduri. Pentru fiecare: hașurați zonele goale, puneți x unde există ceva (pe linie: marcați ambele zone) și decideți.",modes:modes,cap:4});
    /* III.B: silogism pentru o concluzie dată */
    var t3=pick(TYPES),cands=[];[1,2,3,4].forEach(function(f){STRONG[f].forEach(function(m){if(m[2]===t3)cands.push([f,m]);});});
    var g=pick(cands),tr2=pick(TRIPLES),Lb=sylLines(g[0],g[1][0],g[1][1],t3,tr2);
    add({sec:"III.B",n:1,kind:"build",pts:6,q:"Construiți un silogism valid care să aibă drept concluzie propoziția "+q_(sent(t3,tr2.S,tr2.P))+" ("+FORMAL[t3]+"). Alegeți formulele premiselor (formal), apoi scrieți-l pe hârtie în limbaj natural.",t3:t3,model:Lb.map(function(x){return x.s;}).join("<br>")+"<br><span class='formal'>"+Lb[0].f+", "+Lb[1].f+" / "+Lb[2].f+" · "+g[1]+"-"+g[0]+"</span>",cap:4});
    /* III.C: silogism dat, 4 enunțuri A/F */
    var fC=pick([1,2,3,4]),mC=Math.random()<.6?pick(STRONG[fC]):pick(TYPES)+pick(TYPES)+pick(TYPES),trC=pick(TRIPLES),LC=sylLines(fC,mC[0],mC[1],mC[2],trC),FC=FIG[fC];
    var stm=[
      ["Termenul mediu este distribuit în premisa majoră.",dist(mC[0],FC[0].indexOf("M"))],
      ["Termenul mediu este distribuit în premisa minoră.",dist(mC[1],FC[1].indexOf("M"))],
      ["Termenul major este distribuit în concluzie.",distP(mC[2])],
      ["Termenul minor este distribuit în concluzie.",distS(mC[2])],
      ["Premisa majoră este o propoziție "+NAME[mC[0]]+".",true],
      ["Premisa minoră este o propoziție "+NAME[pick(TYPES)]+".",null],
      ["Silogismul este valid.",sylValid(fC,mC[0],mC[1],mC[2])],
      ["Silogismul este construit în figura "+pick([1,2,3,4])+".",null]
    ];
    stm[5][1]=stm[5][0].indexOf(NAME[mC[1]])>=0;stm[7][1]=stm[7][0].indexOf("figura "+fC)>=0;
    var chosen=shuffle(stm).slice(0,4).map(function(x){return {s:x[0],v:x[1],why:""};});
    add({sec:"III.C",n:1,kind:"tf",pts:4,q:"Se dă silogismul:<br>"+LC[0].s+"<br>"+LC[1].s+"<br>Deci: "+LC[2].s+"<br>Stabiliți dacă enunțurile sunt adevărate (A) sau false (F).",items:chosen,expl:"Formal: "+LC[0].f+", "+LC[1].f+" / "+LC[2].f+" · "+mC+"-"+fC+".",cap:4});
    /* III.D: definiția */
    var dd=pick(DEFS),rk=dd[1],others=Object.keys(RULES).filter(function(k){return k!==rk;}),rOpts=shuffle(Object.keys(RULES).map(function(k){return RULES[k];}));
    var bOpts=shuffle(shuffle(others).slice(0,2).map(function(k){return RULES[k];}).concat(shuffle(FAKERULES).slice(0,2)));
    add({sec:"III.D",n:1,kind:"def",pts:6,def:dd[0],rk:rk,rOpts:rOpts,rA:rOpts.indexOf(RULES[rk]),bOpts:bOpts,others:others,cap:1});
    return I;
  }finally{Math.random=R;}
}

/* ---------- desenarea și notarea ---------- */
function opts(key,list,ans,dis){return '<select data-k="'+key+'"'+(dis?" disabled":"")+'><option value="">alege</option>'+list.map(function(o,i){return '<option value="'+i+'"'+(String(ans)===String(i)?" selected":"")+'>'+o+'</option>';}).join("")+'</select>';}
function decBtns(key,ans,dis){return '<span class="tfb">'+["valid","nevalid"].map(function(x){return '<label><input type="radio" name="'+key+'" data-k="'+key+'" value="'+x+'"'+(ans===x?" checked":"")+(dis?" disabled":"")+'> '+x+'</label>';}).join("")+'</span>';}
function tfBtns(key,ans,dis){return '<span class="tfb">'+["A","F"].map(function(x){return '<label><input type="radio" name="'+key+'" data-k="'+key+'" value="'+x+'"'+(ans===x?" checked":"")+(dis?" disabled":"")+'> '+x+'</label>';}).join("")+'</span>';}
var VC={S:[150,110],P:[250,110],M:[200,192]},VR=88;
function vennPick(svg,ev){var pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;var p=pt.matrixTransform(svg.getScreenCTM().inverse());
  var k=["S","P","M"].map(function(L){var dx=p.x-VC[L][0],dy=p.y-VC[L][1];return dx*dx+dy*dy<=VR*VR?"1":"0";}).join("");return k==="000"?null:k;}
function vennUser(a){var shade={};(a.sh||[]).forEach(function(r){shade[r]=1;});return {shade:shade,xs:(a.x||[]).map(function(r){return [r];})};}
function gradeItem(it,A){
  var g={pts:0,max:it.pts,lines:[]};
  function v(k){return A[k];}
  if(it.kind==="mcq"){var ok=String(v(it.id))===String(it.a);g.pts=ok?it.pts:0;g.lines.push((ok?"✓ ":"✗ Răspuns corect: ")+(ok?"":it.o[it.a]+". ")+it.e);}
  if(it.kind==="tf"){it.items.forEach(function(x,i){var ok=v(it.id+"."+i)===(x.v?"A":"F");if(ok)g.pts+=it.pts/it.items.length;g.lines.push((ok?"✓ ":"✗ ")+x.s+" → "+(x.v?"A":"F")+(x.why?" ("+x.why+")":""));});if(it.expl)g.lines.push(it.expl);}
  if(it.kind==="square"){it.items.forEach(function(x,i){var okF=String(v(it.id+"."+i+"f"))===String(x.fa),okN=String(v(it.id+"."+i+"n"))===String(x.na);g.pts+=(okF?1:0)+(okN?1:0);
    g.lines.push((okF&&okN?"✓ ":"✗ ")+cap(x.rel)+" lui "+q_(x.given)+": "+x.fo[x.fa]+", "+q_(x.no[x.na])+(x.e?" "+x.e:""));});}
  if(it.kind==="compus"){it.items.forEach(function(x,i){var okF=String(v(it.id+"."+i+"f"))===String(x.fa),okN=String(v(it.id+"."+i+"n"))===String(x.na);g.pts+=(okF?1:0)+(okN?2:0);g.lines.push((okF&&okN?"✓ ":"✗ ")+x.e);});}
  if(it.kind==="elevi"){it.stud.forEach(function(s,i){var ok=String(v(it.id+".f"+i))===String(s.fa);if(ok)g.pts+=2;g.lines.push((ok?"✓ ":"✗ ")+s.name+": "+s.fo[s.fa]+", "+(s.ok?"corect":"incorect")+".");});
    var good=it.stud.filter(function(s){return s.ok;})[0].name;if(v(it.id+".c")===good){g.pts+=2;g.lines.push("✓ Corect este raționamentul lui "+good+".");}else g.lines.push("✗ Corect este raționamentul lui "+good+".");
    if(String(v(it.id+".w"))===String(it.whyA)){g.pts+=2;g.lines.push("✓ Explicația pentru "+it.badName+": "+it.whyO[it.whyA]);}else g.lines.push("✗ Explicația pentru "+it.badName+": "+it.whyO[it.whyA]);}
  if(it.kind==="scheme"){it.modes.forEach(function(md,i){var c=0;if(PREMF[v(it.id+"."+i+"a")]===md.maj)c++;if(MINF[v(it.id+"."+i+"b")]===md.min)c++;if(CONF[v(it.id+"."+i+"c")]===md.con)c++;var p2=c===3?2:c===2?1:0;g.pts+=p2;g.lines.push((p2===2?"✓ ":"✗ ")+md.m+"-"+md.f+": "+md.maj+", "+md.min+" / "+md.con);});}
  if(it.kind==="venn"){it.modes.forEach(function(md,i){var a=v(it.id+"."+i)||{},us=(a.sh||[]).slice().sort().join(","),ms=Object.keys(md.venn.shade).sort().join(",");
    var mx={};md.venn.xs.forEach(function(c){c.forEach(function(r){mx[r]=1;});});var ux=(a.x||[]).slice().sort().join(","),mxs=Object.keys(mx).sort().join(",");
    var okD=us===ms&&ux===mxs,okV=v(it.id+"."+i+"d")===(md.valid?"valid":"nevalid");g.pts+=(okD?3:0)+(okV?1:0);
    g.lines.push((okD?"✓ ":"✗ ")+"Diagrama pentru "+md.m+"-"+md.f+(okD?" e corectă.":" nu se potrivește cu modelul de mai jos.")+" "+(okV?"✓":"✗")+" Modul e "+(md.valid?"valid":"nevalid")+".");
    g.lines.push('<span class="vmodel">'+vennSVG(md.venn)+'</span>');});}
  if(it.kind==="build"){var mj=PREMF[v(it.id+".a")],mn=MINF[v(it.id+".b")],ok=false;
    if(mj&&mn){var f=figOf(mj,mn);ok=sylValid(f,mj[1].toUpperCase(),mn[1].toUpperCase(),it.t3);}
    g.pts=ok?4:0;g.lines.push((ok?"✓ Premisele alese dau un silogism valid.":"✗ Premisele alese nu dau un silogism valid cu această concluzie.")+" Un model: <br>"+it.model);
    var sp=+(A[it.id+".self"]||0);g.pts+=sp;g.self=2;g.lines.push("Limbajul natural (notat de tine): "+sp+" din 2.");}
  if(it.kind==="def"){var okA=String(v(it.id+".a"))===String(it.rA);if(okA)g.pts+=2;g.lines.push((okA?"✓ ":"✗ ")+"Regula încălcată: "+RULES[it.rk]);
    var bo=it.bOpts[v(it.id+".b")],okB=!!bo&&it.others.some(function(k){return RULES[k]===bo;});if(okB)g.pts+=2;g.lines.push((okB?"✓ ":"✗ ")+"Altă regulă corectă ar fi: "+it.others.map(function(k){return RULES[k];}).join(" sau "));
    var sp2=+(A[it.id+".self"]||0);g.pts+=sp2;g.lines.push("Definiția construită (notată de tine): "+sp2+" din 2. Exemple: "+it.others.map(function(k){return RULEMODEL[k];}).join("; "));}
  if(it.kind==="self"){g.pts=+(A[it.id+".self"]||0);g.lines.push("Model:<br>"+it.model);g.lines.push(it.crit);}
  g.pts=Math.round(g.pts*100)/100;return g;
}
function renderItem(it,A,dis,res){
  var lab=it.sec+(it.kind==="mcq"||it.sec==="I.B"||it.sec==="III.A"?"."+it.n:"");
  var h='<div class="sitem" data-id="'+it.id+'"><div class="shead"><b>'+lab+'</b><span>'+it.pts+(it.pts===1?" punct":" puncte")+'</span></div>';
  if(it.kind==="mcq"){h+='<div class="qt">'+it.q+'</div><div class="sopts">'+it.o.map(function(o,i){return '<label><input type="radio" name="'+it.id+'" data-k="'+it.id+'" value="'+i+'"'+(String(A[it.id])===String(i)?" checked":"")+(dis?" disabled":"")+'> <span>'+"abcde"[i]+". "+o+'</span></label>';}).join("")+'</div>';}
  if(it.kind==="tf"){h+='<div class="qt">'+it.q+'</div><ol class="tfl">'+it.items.map(function(x,i){return '<li><span>'+x.s+'</span>'+tfBtns(it.id+"."+i,A[it.id+"."+i],dis)+'</li>';}).join("")+'</ol>';}
  if(it.kind==="square"){h+='<div class="qt">'+it.q+'</div><ol class="sql">'+it.items.map(function(x,i){return '<li><div><b>'+cap(x.rel)+'</b> propoziției '+q_(x.given)+' <span class="formal">('+x.gf+')</span></div><div class="row2">'+opts(it.id+"."+i+"f",x.fo,A[it.id+"."+i+"f"],dis)+opts(it.id+"."+i+"n",x.no,A[it.id+"."+i+"n"],dis)+'</div></li>';}).join("")+'</ol>';}
  if(it.kind==="compus"){h+='<div class="qt">Construiți, în limbaj formal și natural:</div><ol class="sql">'+it.items.map(function(x,i){return '<li><div>'+x.q.replace(/^Care este /,"").replace(/\?$/,"")+'</div><div class="row2">'+opts(it.id+"."+i+"f",x.fo,A[it.id+"."+i+"f"],dis)+opts(it.id+"."+i+"n",x.no,A[it.id+"."+i+"n"],dis)+'</div></li>';}).join("")+'</ol>';}
  if(it.kind==="elevi"){h+='<div class="qt">Doi elevi fac câte un raționament:</div><ol class="sql">'+it.stud.map(function(s,i){return '<li><div><b>'+s.name+'</b>: „'+s.text+'”</div><div class="row2">a) Formalizare: '+opts(it.id+".f"+i,s.fo,A[it.id+".f"+i],dis)+'</div></li>';}).join("")+'</ol>'+
    '<div class="row2">b) Raționamentul corect este al lui '+opts(it.id+".c",it.stud.map(function(s){return s.name;}),it.stud.map(function(s){return s.name;}).indexOf(A[it.id+".c"]),dis).replace(/value="(\d)"/g,function(m,i){return 'value="'+it.stud[+i].name+'"';})+'</div>'+
    '<div>c) De ce este incorect raționamentul lui '+it.badName+'?</div><div class="sopts">'+it.whyO.map(function(o,i){return '<label><input type="radio" name="'+it.id+'.w" data-k="'+it.id+'.w" value="'+i+'"'+(String(A[it.id+".w"])===String(i)?" checked":"")+(dis?" disabled":"")+'> <span>'+o+'</span></label>';}).join("")+'</div>';}
  if(it.kind==="scheme"){h+='<div class="qt">'+it.q+'</div>'+it.modes.map(function(md,i){return '<div class="row2"><b class="mono">'+md.m+"-"+md.f+'</b> majora '+opts(it.id+"."+i+"a",PREMF,A[it.id+"."+i+"a"],dis)+' minora '+opts(it.id+"."+i+"b",MINF,A[it.id+"."+i+"b"],dis)+' concluzia '+opts(it.id+"."+i+"c",CONF,A[it.id+"."+i+"c"],dis)+'</div>';}).join("");}
  if(it.kind==="venn"){h+='<div class="qt">'+it.q+'</div>'+it.modes.map(function(md,i){return '<div class="vbox"><b class="mono">'+md.m+"-"+md.f+'</b><div class="vtools"><button type="button" class="chip" data-vm="sh" data-v="'+it.id+"."+i+'" aria-pressed="true">Hașurez</button><button type="button" class="chip" data-vm="x" data-v="'+it.id+"."+i+'" aria-pressed="false">Pun x</button><button type="button" class="chip" data-vclr="'+it.id+"."+i+'">Șterge</button></div><div class="vsvg" data-v="'+it.id+"."+i+'"></div><div class="row2">Modul este '+decBtns(it.id+"."+i+"d",A[it.id+"."+i+"d"],dis)+'</div></div>';}).join("");}
  if(it.kind==="build"){h+='<div class="qt">'+it.q+'</div><div class="row2">majora '+opts(it.id+".a",PREMF,A[it.id+".a"],dis)+' minora '+opts(it.id+".b",MINF,A[it.id+".b"],dis)+' concluzia <b class="mono">S'+it.t3.toLowerCase()+'P</b></div>';}
  if(it.kind==="def"){h+='<div class="qt">Se dă definiția: '+q_(it.def)+'</div><div>a) Ce regulă de corectitudine încalcă?</div>'+opts(it.id+".a",it.rOpts,A[it.id+".a"],dis)+'<div>b) Precizați o altă regulă de corectitudine a definirii.</div>'+opts(it.id+".b",it.bOpts,A[it.id+".b"],dis)+'<div>c) Construiți, pe hârtie, o definiție care încalcă regula de la b).</div>';}
  if(it.kind==="self"){h+='<div class="qt">'+it.q+'</div><p class="hint">Se lucrează pe hârtie. Notarea o faci tu după barem, la final.</p>';}
  if(res){var g=res[it.id];h+='<div class="sres"><div class="spts">'+g.pts+' / '+g.max+' puncte</div>'+g.lines.map(function(l){return '<div>'+l+'</div>';}).join("")+'<div>'+lesLink(simLes(it))+'</div>'+
    (it.kind==="self"||it.kind==="build"||it.kind==="def"?'<label class="selfg">Punctele tale după barem: <select data-self="'+it.id+'">'+[0,1,2].filter(function(x){return x<=(it.kind==="self"?it.pts:2);}).map(function(x){return '<option'+(+(A[it.id+".self"]||0)===x?" selected":"")+'>'+x+'</option>';}).join("")+'</select></label>':"")+'</div>';}
  return h+'</div>';
}
(function simView(){
  var host=$("sim");if(!host)return;
  var KEY="logica.sim",S=store(KEY),items=null,tick=null,mode={};
  function save(){store(KEY,S);}
  var LINK=linkSeed();
  function clearLink(){LINK=0;if(location.search)try{history.replaceState(null,"",location.pathname+location.hash);}catch(e){}}
  function start(seed){S={seed:seed||(1+Math.floor(Math.random()*99999)),start:Date.now(),A:{},done:false};clearLink();save();draw();}
  function nrHTML(){return '<div class="simnr">Lucrarea nr. '+S.seed+' <button type="button" class="chip" data-share-seed="'+S.seed+'">Trimite linkul lucrării</button><span class="hint">Cine deschide linkul primește exact aceleași cerințe.</span></div>';}
  function left(){return DUR-(Date.now()-S.start)/1000;}
  function grade(){var res={},tot=0,secs={I:0,II:0,III:0},lost={},lostL={};items.forEach(function(it){var g=gradeItem(it,S.A);res[it.id]=g;tot+=g.pts;secs[it.sec.split(".")[0]]+=g.pts;var c=it.cap||0;lost[c]=(lost[c]||0)+(g.max-g.pts);var L=simLes(it);if(L)lostL[L]=(lostL[L]||0)+(g.max-g.pts);});
    Object.keys(secs).forEach(function(k){secs[k]=Math.round(secs[k]*100)/100;});return {res:res,tot:Math.round(tot*100)/100,secs:secs,lost:lost,lostL:lostL};}
  var CAPN={1:"Termenii",2:"Propozițiile categorice",3:"Inferențele imediate",4:"Silogismul",5:"Inducția",6:"Argumentarea"};
  function lostHTML(lost){var ks=Object.keys(lost).filter(function(k){return lost[k]>0.001&&CAPN[k];}).sort(function(a,b){return lost[b]-lost[a];});
    if(!ks.length)return '<p>Nu ai pierdut niciun punct. Felicitări!</p>';
    return '<div class="lost"><b>Unde ai pierdut puncte:</b>'+ks.map(function(k){return '<a href="#cap'+k+'">Capitolul '+k+' · '+CAPN[k]+' <span>−'+(Math.round(lost[k]*100)/100)+' p</span></a>';}).join("")+'</div>';}
  function lessHTML(lL){var ks=Object.keys(lL).filter(function(k){return lL[k]>0.001&&$(k);}).sort(function(a,b){return lL[b]-lL[a];});
    if(!ks.length)return "";return '<div class="lost relect"><b>Lecții de recitit:</b>'+ks.map(function(k){return '<a href="#'+k+'">Lecția '+lesNum(k)+' · '+escH(lesTitle(k))+' <span>−'+(Math.round(lL[k]*100)/100)+' p</span></a>';}).join("")+'</div>';}
  function intro(){
    setH(host,'<div class="widget simintro"><h2>Simulare de bac la logică</h2>'+(LINK?'<p class="simlink">Ai deschis linkul lucrării nr. '+LINK+'. Când apeși „Începe simularea”, primești exact aceleași cerințe.</p>':'')+'<ul><li>Lucrarea are structura bacului din 2024-2026: trei subiecte de câte 30 de puncte, plus 10 din oficiu.</li><li>Ai 3 ore. Cronometrul merge și dacă închizi pagina; lucrarea se păstrează pe acest telefon sau calculator.</li><li>Nu primești explicații pe parcurs. La final vezi nota, punctele pe fiecare cerință și ce ai greșit.</li><li>Patru cerințe (8 puncte) se scriu pe hârtie: diagrama Euler, silogismul în limbaj natural, silogismul construit și definiția. La final le compari cu modelul și îți dai singur punctele, după barem.</li><li>Ai nevoie de o foaie și un pix.</li></ul><div class="row2"><button type="button" class="btn" id="sim-start">Începe simularea</button><button type="button" class="chip" data-print-sim="1" data-seed="'+(LINK||"")+'">Lucrare pe hârtie, de tipărit</button></div><p class="hint">Lucrarea pe hârtie are aceeași structură și un barem de corectare separat. O scrii de mână, ca la examen.</p></div>');
    $("sim-start").addEventListener("click",function(){start(LINK);});
  }
  function bindVenn(){
    each(host.querySelectorAll(".vsvg"),function(box){
      var key=box.dataset.v,dis=S.done;
      function paint(){var a=S.A[key]||{sh:[],x:[]};var svgs=vennSVG(vennUser(a)).replace('<svg ','<svg data-vs="1" ');setH(box,svgs);
        if(dis)return;var svg=box.querySelector("svg");svg.style.cursor="pointer";
        svg.addEventListener("click",function(ev){var r=vennPick(svg,ev);if(!r)return;var a2=S.A[key]||{sh:[],x:[]},m=mode[key]||"sh",arr=a2[m],ix=arr.indexOf(r);if(ix>=0)arr.splice(ix,1);else arr.push(r);S.A[key]=a2;save();paint();});}
      paint();
    });
    each(host.querySelectorAll("[data-vm]"),function(b){b.addEventListener("click",function(){mode[b.dataset.v]=b.dataset.vm;each(host.querySelectorAll('[data-vm][data-v="'+b.dataset.v+'"]'),function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});});});
    each(host.querySelectorAll("[data-vclr]"),function(b){b.addEventListener("click",function(){S.A[b.dataset.vclr]={sh:[],x:[]};save();bindVennOne(b.dataset.vclr);});});
  }
  function bindVennOne(){var y=window.scrollY;draw();window.scrollTo(0,y);}
  function draw(){
    if(tick){clearInterval(tick);tick=null;}
    if(!S){intro();return;}
    items=buildPaper(S.seed);items.forEach(function(it,i){it.id="q"+i;});
    if(!S.done&&left()<=0){S.done=true;save();}
    var res=S.done?grade():null;
    if(res&&!S.logged){S.logged=true;save();recSim(Math.round((res.tot+10)/10*100)/100);}
    var head=S.done?
      '<div class="widget simres"><div class="nota">Nota: <b>'+(Math.round((res.tot+10)/10*100)/100).toFixed(2)+'</b></div><div class="secp">Subiectul I: '+res.secs.I+' / 30 · Subiectul al II-lea: '+res.secs.II+' / 30 · Subiectul al III-lea: '+res.secs.III+' / 30 · 10 din oficiu</div>'+lostHTML(res.lost)+lessHTML(res.lostL)+nrHTML()+'<p class="hint">Mai jos vezi fiecare cerință corectată. La cele scrise pe hârtie, alege punctele după model; nota se actualizează.</p><div class="row2"><button type="button" class="btn" id="sim-new">Simulare nouă</button><button type="button" class="chip" data-print-sim="1">Lucrare pe hârtie</button><a class="chip" href="#caiet" style="text-decoration:none">Caietul meu</a></div></div>'
      :'<div class="simbar"><b id="sim-t">'+fmtT(left())+'</b><span>rămase</span><button type="button" class="btn" id="sim-end">Predă lucrarea</button></div>'+(LINK&&LINK!==S.seed?'<p class="simlink">Ai deschis linkul lucrării nr. '+LINK+', dar ai deja o simulare începută. Lucrarea din link o primești după ce o predai pe aceasta, cu „Simulare nouă”.</p>':'')+nrHTML();
    var body="",secT={"I":"Subiectul I","II":"Subiectul al II-lea","III":"Subiectul al III-lea"},cur="";
    items.forEach(function(it){var s=it.sec.split(".")[0];if(s!==cur){cur=s;body+='<h2 class="simsec">'+secT[s]+' <span>30 de puncte</span></h2>';}body+=renderItem(it,S.A,S.done,res&&res.res);});
    setH(host,head+'<div class="paper">'+body+'</div>');
    if(!S.done){
      each(host.querySelectorAll("[data-k]"),function(el){el.addEventListener("change",function(){S.A[el.dataset.k]=el.value;save();});});
      var e=$("sim-end");e.addEventListener("click",function(){if(e.dataset.sure){S.done=true;S.end=Date.now();save();draw();window.scrollTo(0,0);}else{e.dataset.sure="1";e.textContent="Sigur predai?";setTimeout(function(){if(e.isConnected){delete e.dataset.sure;e.textContent="Predă lucrarea";}},4000);}});
      tick=setInterval(function(){var l=left(),t=$("sim-t");if(!t){clearInterval(tick);return;}t.textContent=fmtT(l);if(l<=0){S.done=true;save();draw();}},1000);
    }else{
      each(host.querySelectorAll("[data-self]"),function(sel){sel.addEventListener("change",function(){S.A[sel.dataset.self+".self"]=sel.value;save();var y=window.scrollY;draw();window.scrollTo(0,y);});});
      $("sim-new").addEventListener("click",function(){S=null;store(KEY,null);start(LINK);window.scrollTo(0,0);});
    }
    bindVenn();
  }
  draw();
})();

/* desenele Venn din lecții */
each(document.querySelectorAll(".fig-venn"),function(d){var m=d.dataset.mood,f=+d.dataset.fig;setH(d,vennSVG(vennEval(f,m[0],m[1],m[2])));});

each(document.querySelectorAll(".fig-euler"),function(d){setH(d,eulerSVG(+d.dataset.i));});
