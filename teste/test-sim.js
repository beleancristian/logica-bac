const fs=require('fs');const js=fs.readFileSync(process.argv[2],'utf8');
const fake={id:"v-acasa",offsetHeight:50,hidden:false,getBoundingClientRect(){return {top:0}},dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},appendChild(){},insertBefore(){},append(){},remove(){},replaceWith(){},replaceChildren(){},setAttribute(){},getAttribute(){return ""},querySelector(){return fake},querySelectorAll(){return []},closest(){return null},children:[],scrollIntoView(){},parentNode:{insertBefore(){}}};
global.document={addEventListener(){},getElementById(id){return id==="v-acasa"?fake:null},querySelectorAll(){return []},querySelector(){return fake},createElement(){return fake},createRange(){return {selectNodeContents(){},createContextualFragment(){return {}}}},createTextNode(){return fake},body:fake,documentElement:{dataset:{},style:{setProperty(){}}}};
global.window={addEventListener(){},scrollTo(){},matchMedia(){return {matches:false}}};global.navigator={onLine:true};global.location={hash:""};global.localStorage={getItem(){return null},setItem(){},removeItem(){}};
eval(js);
const L=window.__logica;let prob=0,n=0,totals=new Set();
function perfect(it){const A={};const id=it.id;
  if(it.kind==="mcq")A[id]=String(it.a);
  if(it.kind==="tf")it.items.forEach((x,i)=>A[id+"."+i]=x.v?"A":"F");
  if(it.kind==="square"||it.kind==="compus")it.items.forEach((x,i)=>{A[id+"."+i+"f"]=String(x.fa);A[id+"."+i+"n"]=String(x.na);});
  if(it.kind==="elevi"){it.stud.forEach((s,i)=>A[id+".f"+i]=String(s.fa));A[id+".c"]=it.stud.find(s=>s.ok).name;A[id+".w"]=String(it.whyA);}
  if(it.kind==="scheme")it.modes.forEach((m,i)=>{A[id+"."+i+"a"]=String(["MaP","MeP","MiP","MoP","PaM","PeM","PiM","PoM"].indexOf(m.maj));A[id+"."+i+"b"]=String(["SaM","SeM","SiM","SoM","MaS","MeS","MiS","MoS"].indexOf(m.min));A[id+"."+i+"c"]=String(["SaP","SeP","SiP","SoP"].indexOf(m.con));});
  if(it.kind==="venn")it.modes.forEach((m,i)=>{const x={};m.venn.xs.forEach(c=>c.forEach(r=>x[r]=1));A[id+"."+i]={sh:Object.keys(m.venn.shade),x:Object.keys(x)};A[id+"."+i+"d"]=m.valid?"valid":"nevalid";});
  if(it.kind==="build"){outer:for(const a of ["MaP","MeP","MiP","MoP","PaM","PeM","PiM","PoM"])for(const b of ["SaM","SeM","SiM","SoM","MaS","MeS","MiS","MoS"]){const f={"MPSM":1,"PMSM":2,"MPMS":3,"PMMS":4}[(a[0]==="M"?"MP":"PM")+(b[0]==="S"?"SM":"MS")];if(L.sylValid(f,a[1].toUpperCase(),b[1].toUpperCase(),it.t3)){A[id+".a"]=String(["MaP","MeP","MiP","MoP","PaM","PeM","PiM","PoM"].indexOf(a));A[id+".b"]=String(["SaM","SeM","SiM","SoM","MaS","MeS","MiS","MoS"].indexOf(b));break outer;}}A[id+".self"]="2";}
  if(it.kind==="def"){A[id+".a"]=String(it.rA);A[id+".b"]=String(it.bOpts.findIndex(o=>!/zece cuvinte|singular|exemplu|vid/.test(o)));A[id+".self"]="2";}
  if(it.kind==="self")A[id+".self"]=String(it.pts);
  return A;}
for(let s=1;s<=500;s++){const seed=s*7919;const P=L.buildPaper(seed);P.forEach((it,i)=>it.id="q"+i);
  const P2=JSON.stringify(L.buildPaper(seed));const P1=JSON.stringify(P.map(x=>{const y=Object.assign({},x);delete y.id;return y;}));if(P1!==P2){prob++;if(prob<4)console.log("NEDETERMINIST",seed);}
  let max=0,full=0,zero=0;const txt=JSON.stringify(P);if(/undefined|NaN|null,"/.test(txt.replace(/"v":null/g,""))){prob++;if(prob<6)console.log("TEXT",seed,txt.match(/.{60}(undefined|NaN).{40}/));}
  for(const it of P){max+=it.pts;const g=L.gradeItem(it,perfect(it)),g0=L.gradeItem(it,{});full+=g.pts;zero+=g0.pts;
    if(Math.abs(g.pts-it.pts)>1e-6){prob++;if(prob<12)console.log("NU DA MAXIM",seed,it.sec,it.kind,g.pts,"/",it.pts,g.lines.join(" | ").slice(0,300));}
    if(g0.pts!==0){prob++;if(prob<12)console.log("GOL DA PUNCTE",seed,it.sec,it.kind,g0.pts);}
    ["o","fo","no","rOpts","bOpts","whyO"].forEach(k=>{if(it[k]&&new Set(it[k]).size!==it[k].length){prob++;if(prob<12)console.log("DUBLURI",seed,it.sec,k,it[k]);}});
    if(it.items)it.items.forEach(x=>{if(x.fa!==undefined&&(x.fa<0||x.na<0)){prob++;if(prob<12)console.log("FARA RASPUNS",seed,it.sec,JSON.stringify(x).slice(0,200));}});
    if(it.kind==="mcq"&&(it.a<0||it.a>=it.o.length)){prob++;}
  }
  totals.add(max);n++;}
console.log("lucrari:",n,"punctaje totale:",[...totals],"probleme:",prob);
const P=L.buildPaper(42);P.forEach((it,i)=>it.id="q"+i);for(const it of P){console.log("--",it.sec,it.kind,it.pts+"p",(it.q||"").replace(/<br>/g," / ").replace(/<[^>]+>/g,"").slice(0,150));}
let perr=0;for(let s=1;s<=200;s++){const P=L.buildPaper(s*104729);P.forEach((it,i)=>it.id="p"+i);const r=L.printHTML(P);const t=r.paper+r.barem;if(/undefined|NaN|\[object/.test(t)){perr++;if(perr<3)console.log("TIPAR",s,t.match(/.{80}(undefined|NaN|\[object).{40}/));}}
console.log("lucrari de tiparit verificate: 200, probleme:",perr);
