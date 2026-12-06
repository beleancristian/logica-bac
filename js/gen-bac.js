/* ===== exerciții adăugate după inventarul celor 25 de variante de bac (16 nov 2026) ===== */
// propoziție cu termeni marcați: {t, s:{T,L,n}, p:{T,L,n}}
function negT(t){return t.base?t.base:{sg:"non-"+t.sg,pl:"non-"+t.pl,art:"non-"+t.art,gs:t.gs,gp:t.gp,base:t};}
function flipX(x){return {T:negT(x.T),L:x.L,n:!x.n};}
function mkQ(t,S,P){return {t:t,s:{T:S,L:"S",n:false},p:{T:P,L:"P",n:false}};}
function fx(x){return x.L+(x.n?"̄":"");}
function fq(q){return fx(q.s)+q.t.toLowerCase()+fx(q.p);}
function sq(q){return sent(q.t,q.s.T,q.p.T);}
var OPS={
  conversa:{gen:"conversei",f:function(q){return q.t==="O"?null:{t:q.t==="A"?"I":q.t,s:q.p,p:q.s};}},
  obversa:{gen:"obversei",f:function(q){return {t:{A:"E",E:"A",I:"O",O:"I"}[q.t],s:q.s,p:flipX(q.p)};}},
  contradictoria:{gen:"contradictoriei",f:function(q){return {t:{A:"O",E:"I",I:"E",O:"A"}[q.t],s:q.s,p:q.p};}},
  contrara:{gen:"contrarei",f:function(q){return q.t==="A"?{t:"E",s:q.s,p:q.p}:q.t==="E"?{t:"A",s:q.s,p:q.p}:null;}},
  subcontrara:{gen:"subcontrarei",f:function(q){return q.t==="I"?{t:"O",s:q.s,p:q.p}:q.t==="O"?{t:"I",s:q.s,p:q.p}:null;}},
  subalterna:{gen:"subalternei",f:function(q){return q.t==="A"?{t:"I",s:q.s,p:q.p}:q.t==="E"?{t:"O",s:q.s,p:q.p}:null;}},
  supraalterna:{gen:"supraalternei",f:function(q){return q.t==="I"?{t:"A",s:q.s,p:q.p}:q.t==="O"?{t:"E",s:q.s,p:q.p}:null;}}
};
var OPN=Object.keys(OPS);
function distinct3(right,cands){var seen={},o=[];seen[right]=1;shuffle(cands).forEach(function(c){if(c&&!seen[c]&&o.length<3){seen[c]=1;o.push(c);}});return o;}

// diagrame Euler cu 4-5 termeni: configurații gândite ca la Subiectul I.B, fiecare cu un model pe mulțimi
var EULER=[
  {d:"Termenul A este gen pentru termenii B și C. B și C se află în raport de încrucișare. Termenul D este subordonat simultan lui B și lui C.",
   m:{A:[1,2,3,4,5],B:[1,2,4],C:[2,3,4],D:[4]}},
  {d:"Termenii A și B se află în raport de opoziție. Termenul C este subordonat lui A. Termenul D este gen pentru A și pentru B.",
   m:{A:[1,2],B:[3],C:[1],D:[1,2,3,4]}},
  {d:"Termenii A și B se află în raport de încrucișare. Termenul C este subordonat lui A și se află în raport de opoziție cu B. Termenul D este subordonat lui B și se află în raport de opoziție cu A.",
   m:{A:[1,2,3],B:[3,4,5],C:[1],D:[5]}},
  {d:"Termenii A, B și C sunt specii ale genului D și se află, doi câte doi, în raport de opoziție. Termenul E este subordonat lui A.",
   m:{A:[1,2],B:[3],C:[4],D:[1,2,3,4,5],E:[1]}},
  {d:"Termenul A este identic cu termenul B. Termenul C este subordonat lui A. Termenul D este subordonat lui B și se află în raport de încrucișare cu C.",
   m:{A:[1,2,3,4],B:[1,2,3,4],C:[1,2],D:[2,3]}},
  {d:"Termenul E este gen pentru A, B, C și D. A și B se află în raport de încrucișare. C este subordonat simultan lui A și lui B. D se află în raport de opoziție cu A și cu B.",
   m:{E:[1,2,3,4,5,6],A:[1,2,3],B:[2,3,4],C:[3],D:[6]}}
];
function sub(a,b){return a.every(function(x){return b.indexOf(x)>=0;});}
function meet(a,b){return a.some(function(x){return b.indexOf(x)>=0;});}
function relWords(X,Y,a,b){
  if(sub(a,b)&&sub(b,a))return X+" și "+Y+" sunt în raport de identitate";
  if(sub(a,b))return X+" este subordonat lui "+Y;
  if(sub(b,a))return X+" este supraordonat lui "+Y+" ("+X+" e gen pentru "+Y+")";
  if(meet(a,b))return X+" și "+Y+" sunt în raport de încrucișare";
  return X+" și "+Y+" sunt în raport de opoziție";
}
var ABS={A:function(X,Y){return "Toți "+X+" sunt "+Y+".";},E:function(X,Y){return "Niciun "+X+" nu este "+Y+".";},I:function(X,Y){return "Unii "+X+" sunt "+Y+".";},O:function(X,Y){return "Unii "+X+" nu sunt "+Y+".";}};
function truthSets(t,a,b){return t==="A"?sub(a,b):t==="E"?!meet(a,b):t==="I"?meet(a,b):!sub(a,b);}

var GEN2={
  compus:{cap:3,label:"Operații compuse",tag:"Ca la Subiectul al II-lea (operații succesive)",make:function(){
    var p=pick(PAIRS),q0,o1,o2,q1,q2,tries=0;
    do{q0=mkQ(pick(TYPES),p[0],p[1]);o1=pick(OPN);o2=pick(["conversa","obversa"].concat(OPN));q1=OPS[o1].f(q0);q2=q1&&OPS[o2].f(q1);tries++;}while((!q2||o1===o2)&&tries<200);
    var right=sq(q2),c=[];
    OPN.forEach(function(a){var x=OPS[a].f(q0);if(x){c.push(sq(x));OPN.forEach(function(b){var y=OPS[b].f(x);if(y)c.push(sq(y));});}});
    return mix("Care este "+o2+" "+OPS[o1].gen+" propoziției "+q_(sq(q0))+"?",[right].concat(distinct3(right,c)),0,
      "Pas cu pas: "+fq(q0)+" → ("+o1+") "+fq(q1)+" → ("+o2+") "+fq(q2)+". Adică "+q_(right)+".");
  }},
  elevi:{cap:3,label:"Raționamentele a doi elevi",tag:"Ca la Subiectul al II-lea (formalizează și explică)",make:function(){
    var p=pick(PAIRS),S=p[0],P=p[1],t=pick(TYPES),q=mkQ(t,S,P),good=Math.random()<.5,c,ok,why_;
    if(good){var k=pick(["conversa","obversa"].filter(function(o){return OPS[o].f(q);}));c=OPS[k].f(q);ok=true;why_="E "+k+" corectă: niciun termen nedistribuit în premisă nu devine distribuit în concluzie.";}
    else{
      var bad=pick(["A","O","A2"]);
      if(bad==="A"){q=mkQ("A",S,P);c={t:"A",s:q.p,p:q.s};why_="P e nedistribuit în premisă (predicat într-o A) și distribuit în concluzie (subiect într-o A). Se încalcă legea distribuirii termenilor.";}
      else if(bad==="O"){q=mkQ("O",S,P);c={t:"O",s:q.p,p:q.s};why_="S e nedistribuit în premisă (subiect într-o O) și distribuit în concluzie (predicat într-o O). O nu se convertește.";}
      else{q=mkQ("I",S,P);c={t:"A",s:q.p,p:q.s};why_="Din „unii” nu poți trece la „toți”: P și S, nedistribuiți în premisă, ar deveni distribuiți.";}
      ok=false;
    }
    var name=pick(["Andrei","Ioana","Matei","Daria","Vlad","Irina"]),sch=fq(q)+" → "+fq(c);
    var others=shuffle(TYPES.filter(function(x){return x!==c.t;}).map(function(x){return fq(q)+" → "+fq({t:x,s:c.s,p:c.p});})).slice(0,2);
    var o=[sch+", "+(ok?"corect":"incorect"),sch+", "+(ok?"incorect":"corect")].concat(others.map(function(a){return a+", "+(Math.random()<.5?"corect":"incorect");}));
    return mix(name+" spune: „Dacă "+sq(q).replace(/\.$/,"").replace(/^./,function(x){return x.toLowerCase();})+", atunci "+sq(c).replace(/\.$/,"").replace(/^./,function(x){return x.toLowerCase();})+".” Schema formală și corectitudinea sunt:",o,0,why_);
  }},
  euler:{cap:1,label:"Euler cu 4-5 termeni",tag:"Ca la Subiectul I.B",make:function(){
    var e=pick(EULER),L=Object.keys(e.m),X=pick(L),Y=pick(L.filter(function(z){return z!==X;})),t=pick(TYPES),v=truthSets(t,e.m[X],e.m[Y]);
    return {q:e.d+"<br>Propoziția "+q_(ABS[t](X,Y))+" este:",o:["adevărată","falsă"],a:v?0:1,
      e:"Desenează toți termenii pe aceeași diagramă. Din ea: "+relWords(X,Y,e.m[X],e.m[Y])+". Deci "+q_(ABS[t](X,Y))+" e "+(v?"adevărată.":"falsă.")};
  }},
  sylbuild:{cap:4,label:"Silogism pentru o concluzie dată",tag:"Ca la Subiectul al III-lea.B",make:function(){
    var t3=pick(TYPES),cands=[];
    [1,2,3,4].forEach(function(f){STRONG[f].forEach(function(m){if(m[2]===t3)cands.push([f,m]);});});
    var g=pick(cands),tr=pick(TRIPLES),L=sylLines(g[0],g[1][0],g[1][1],t3,tr),right=L[0].s+" "+L[1].s,bad=[],n=0;
    while(bad.length<3&&n<500){n++;var f=pick([1,2,3,4]),a=pick(TYPES),b=pick(TYPES);if(!sylValid(f,a,b,t3)){var Lb=sylLines(f,a,b,t3,tr),s=Lb[0].s+" "+Lb[1].s;if(s!==right&&bad.indexOf(s)<0)bad.push(s);}}
    return mix("Ce premise justifică valid concluzia "+q_(L[2].s)+"?",[right].concat(bad),0,
      "Premisele corecte dau modul "+g[1]+"-"+g[0]+" ("+L[0].f+", "+L[1].f+" / "+L[2].f+"), valid. Celelalte perechi încalcă cel puțin o regulă (cel mai des: termenul mediu nedistribuit).");
  }},
  sylaf:{cap:4,label:"Silogism dat: adevărat sau fals",tag:"Ca la Subiectul al III-lea.C",make:function(){
    var f=pick([1,2,3,4]),m=Math.random()<.6?pick(STRONG[f]):pick(TYPES)+pick(TYPES)+pick(TYPES),tr=pick(TRIPLES),L=sylLines(f,m[0],m[1],m[2],tr),F=FIG[f];
    var st=[
      function(){var v=dist(m[0],F[0].indexOf("M"));return ["Termenul mediu este distribuit în premisa majoră.",v,"În majoră ("+L[0].f+") M e "+(F[0].indexOf("M")===0?"subiect":"predicat")+" într-o propoziție "+m[0]+", deci e "+(v?"distribuit.":"nedistribuit.")];},
      function(){var t=pick(TYPES),v=t===m[1];return ["Premisa minoră este o propoziție "+NAME[t]+".",v,"Minora e "+L[1].f+", de tipul "+m[1]+" ("+NAME[m[1]]+")."];},
      function(){var v=distP(m[2]);return ["Termenul major este distribuit în concluzie.",v,"Concluzia e "+L[2].f+"; P e predicat, distribuit doar în negative."];},
      function(){var v=sylValid(f,m[0],m[1],m[2]);return ["Silogismul este valid.",v,v?"Respectă toate regulile ("+m+"-"+f+").":"Încalcă: "+sylRules(f,m[0],m[1],m[2]).filter(function(r){return !r.ok;}).map(function(r){return r.bad;}).join(" ")];},
      function(){var g=pick([1,2,3,4]),v=g===f;return ["Silogismul este construit în figura "+g+".",v,"Majora "+L[0].f+" și minora "+L[1].f+" pun termenul mediu în figura "+f+"."];},
      function(){var v=(m[0]==="A"||m[0]==="E");return ["Premisa majoră este universală.",v,"Majora e de tipul "+m[0]+"."];}
    ];
    var s=pick(st)();
    return {q:L[0].s+"<br>"+L[1].s+"<br>Deci: "+L[2].s+"<br><b>"+s[0]+"</b>",o:["adevărat","fals"],a:s[1]?0:1,e:s[2]};
  }},
  predsubj:{cap:2,label:"Subiectul și predicatul logic",tag:"Ca la Subiectul I.A",make:function(){
    var p=pick(PAIRS),t=pick(TYPES),s=sentence(t,p),S=t==="E"?p[0].sg:p[0].pl,P=t==="E"?p[1].sg:p[1].pl,cu={A:p[0].gp==="m"?"toți":"toate",E:p[0].gs==="m"?"niciun":"nicio",I:p[0].gp==="m"?"unii":"unele",O:p[0].gp==="m"?"unii":"unele"}[t];
    var askP=Math.random()<.6,cop=t==="E"?"nu este":t==="O"?"nu sunt":"sunt";
    var cuS=cu+" "+(t==="A"?p[0].art:S);
    var o=askP?[P,S,cop+" "+P,cuS]:[S,P,cuS,cu];
    return mix((askP?"Predicatul logic":"Subiectul logic")+" al propoziției "+q_(s)+" este:",o,0,askP?"Predicatul logic e tot ce urmează după copulă („"+cop+"”), fără ea.":"Subiectul logic e tot ce stă între cuantor („"+cu+"”) și copulă.");
  }},
  notiuni:{cap:3,label:"Despre raționamente",tag:"Ca la Subiectul I.A",make:bank([
    ["Un raționament în care concluzia rezultă dintr-o singură premisă este:",["imediat","mediat","inductiv","analogic"],"Imediat = o singură premisă (conversiune, obversiune, pătratul logic)."],
    ["Silogismul este un raționament:",["deductiv mediat","deductiv imediat","inductiv complet","prin analogie"],"Are două premise (mediat) și concluzia rezultă necesar (deductiv)."],
    ["Într-un raționament deductiv valid, dacă premisele sunt adevărate, concluzia este:",["sigur adevărată","probabil adevărată","sigur falsă","nedeterminată"],"Asta înseamnă validitatea deductivă."],
    ["Raționamentul în care concluzia e mai generală decât premisele este:",["inductiv","deductiv","imediat","silogistic"],"Inducția trece de la cazuri la regulă."],
    ["Conversiunea și obversiunea sunt raționamente:",["deductive imediate","deductive mediate","inductive","prin analogie"],"Au o singură premisă și concluzie necesară."]
  ])}
};
Object.keys(GEN2).forEach(function(k){GEN[k]=GEN2[k];});
