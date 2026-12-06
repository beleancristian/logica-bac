const fs=require('fs');const js=fs.readFileSync(process.argv[2],'utf8');
const fake={id:"v-acasa",offsetHeight:50,hidden:false,getBoundingClientRect(){return {top:0}},dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},appendChild(){},insertBefore(){},append(){},remove(){},replaceWith(){},replaceChildren(){},setAttribute(){},getAttribute(){return ""},querySelector(){return fake},querySelectorAll(){return []},closest(){return null},children:[],scrollIntoView(){},parentNode:{insertBefore(){}}};
global.document={addEventListener(){},getElementById(id){return id==="v-acasa"?fake:null},querySelectorAll(){return []},querySelector(){return fake},createElement(){return fake},createRange(){return {selectNodeContents(){},createContextualFragment(){return {}}}},createTextNode(){return fake},body:fake,documentElement:{dataset:{},style:{setProperty(){}}}};
global.window={addEventListener(){},scrollTo(){},matchMedia(){return {matches:false}}};global.navigator={onLine:true};global.location={hash:""};global.localStorage={getItem(){return null},setItem(){},removeItem(){}};
eval(js);
const L=window.__logica,T=["A","E","I","O"];let valid=[],bad=0;
for(const f of [1,2,3,4])for(const a of T)for(const b of T)for(const c of T){const v=L.sylValid(f,a,b,c),vn=L.vennEval(f,a,b,c).ok;if(v)valid.push(1);if(vn&&!v)bad++;}
let gerr=0;for(const k of Object.keys(L.GEN)){for(let i=0;i<300;i++){const it=L.GEN[k].make();if(!(it.a>=0&&it.a<it.o.length)||it.o.some(x=>!x||/undefined|NaN/.test(x))||/undefined|NaN/.test(it.q+it.e)||new Set(it.o).size!==it.o.length){gerr++;if(gerr<4)console.log("PROBLEMA",k,JSON.stringify(it).slice(0,200));}}}
console.log("moduri valide:",valid.length,"Venn mai permisiv:",bad,"tipuri de exercitii:",Object.keys(L.GEN).length,"probleme:",gerr);
