const fs=require('fs');const js=fs.readFileSync(process.argv[2],'utf8');
const src=fs.readFileSync(__dirname+'/test-gen.js','utf8');eval(src.split('eval(js);')[0]);
eval(js);
const L=window.__logica,G=L.GEN,cap={},N=40000;
for(const k of Object.keys(G)){const s=new Set();let last=0,stableAt=0;for(let i=0;i<N;i++){const it=G[k].make();s.add(it.q+'|'+it.o.slice().sort().join('|'));}
 // estimeaza daca s-a saturat: mai rulam 5000 si vedem daca apar noi
 const before=s.size;for(let i=0;i<5000;i++){const it=G[k].make();s.add(it.q+'|'+it.o.slice().sort().join('|'));}
 const c=G[k].cap;(cap[c]=cap[c]||[]).push([k,G[k].label,s.size,s.size>before?'+':'']);}
let tot=0;for(const c of Object.keys(cap).sort()){let t=0;console.log('Capitolul '+c);for(const r of cap[c]){t+=r[2];console.log('  ',r[1],r[2]+r[3]);}console.log('   total',t);tot+=t;}
console.log('TOTAL',tot,'tipuri',Object.keys(G).length);
