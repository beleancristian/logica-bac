const fs=require('fs');const js=fs.readFileSync(process.argv[2],'utf8');
const src=fs.readFileSync(__dirname+'/test-gen.js','utf8');eval(src.split('eval(js);')[0]);
eval(js.replace("window.__logica={","window.__logica={t10Build:typeof t10Build!=='undefined'?t10Build:null,"));
const B=window.__logica.t10Build;let caps={},bad=0,sp={sort:0,order:0};const N=2000;
for(let s=1;s<=N;s++){const a=B(s),b=B(s);if(a.length!==10)bad++;if(a.map(x=>x.q).join()!==b.map(x=>x.q).join())bad++;a.forEach(x=>{caps[x.cap]=(caps[x.cap]||0)+1;if(x.kind==='sort'){sp.sort++;if(x.items.length<4||x.items.some(i=>x.groups.indexOf(i.g)<0)||new Set(x.items.map(i=>i.t)).size!==x.items.length){bad++;if(bad<4)console.log('SORT',JSON.stringify(x).slice(0,300));}}else if(x.kind==='order'){sp.order++;if(x.steps.length<3)bad++;}else if(!(x.a>=0&&x.a<x.o.length))bad++;});}
for(let c=1;c<=6;c++){const a=B(777+c,c);if(a.length!==10||a.some(x=>x.cap!==c))bad++;}
console.log('speciale',JSON.stringify(sp));console.log('teste:',N,'probleme:',bad,'pe capitole (%):',Object.keys(caps).map(c=>c+':'+(caps[c]/N/10*100).toFixed(1)).join(' '));
