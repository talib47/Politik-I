/* ================= Auswertung eigener Texte (01.01.2027, wortgleich in Politik I, BiWi II und Wirtschaft II) =================
   Läuft ganz im Gerät, ohne KI und ohne Internet. Ablauf:
   1. awTeile: Text in Aussagen zerlegen (Zeilen, Sätze; kurze Anhängsel gehören zur Aussage davor).
   2. awTok: Wörter auf Stämme bringen, Gleichbedeutendes zusammenfassen (AW_SYN), Verschriebenes dem gemeinten Wort zuordnen.
      Ein Wort gilt nur als verschrieben, wenn es in keiner Lektion, Karte oder Aufgabe vorkommt und einem bekannten Wort sehr ähnlich ist.
   3. awFakten: Wissensbasis einer Sitzung aus ihren Karten und Begriffen (Begriff → Erklärung, Listen, Definitionen).
   4. awSatz: je Aussage Urteil ok (richtig), teil (fast, es fehlt etwas), nein (stimmt so nicht), leer (nicht zuzuordnen).
      „nein“ kommt aus drei Quellen: AW_IRR (von Hand beschriebene typische Irrtümer), vertauschte Begriffe (die Erklärung passt zum
      Nachbarbegriff) und falsche Aussagen aus dem Selbsttest (KREUZ).
   5. awDump: Punkte je Thema (Lektion) und Gesamturteil. awEssay: dasselbe für Essays am Erwartungshorizont (ckRun in check.js).
   Es ist eine Prognose. Jede Wertung lässt sich antippen und ändern; „Falsch bewertet“ legt die Stelle auf den Stapel (stapel.js).
   Was vom Fach abhängt, steht in aw_daten.js.
   Test: node tools/auswertung-test.js */
const AW_GENERISCH=new Set("bedeuten bedeutet bedeutung heisst heissen meint meinen stattfinden stattfindet genuegen genuegt reichen reicht geben besteht bestehen nennen nennt sagen sagt zeigen zeigt machen macht gehoert gehoeren kommen kommt steht stehen bezeichnet bezeichnen versteht verstehen unterteilt teilt unterscheidet unterscheiden finden findet bleiben beschreibt bereits groesstenteils jahrhundert bzw bspw usw etc ggf wichtig gross klein neu alt ding sache leute person zeit teil arten typ typen art gemeinsam finaler letzte letzten immer autor theorie modell konzept begriff definition anhand mittels ausserdem fuer bspw laut".split(" ").map(ckStem));
const AW_SYNM=new Map(); AW_SYN.forEach(z=>z.forEach(w=>{ const s=ckStem(w); [s,ckStem(s)].forEach(x=>{ if(!AW_SYNM.has(x)) AW_SYNM.set(x,"="+ckStem(z[0])); }); }));
const awCanon=s=>AW_SYNM.get(s)||AW_SYNM.get(ckStem(s))||s;
let AW=null;
const awPlain=h=>String(h||"").replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/\{\{fig:\w+\}\}/g," ").replace(/<\/(p|li|td|th|h\d|div|tr)>/g,"\n").replace(/<br\s*\/?>/g,"\n").replace(/<[^>]+>/g,"").replace(/\*\*/g,"").replace(/&nbsp;|\u00a0|\u202f/g," ").replace(/&amp;/g,"&").replace(/&shy;|\u00ad/g,"").replace(/[ \t]+/g," ");
function awInit(){
  if(AW) return AW;
  const voc=new Map(), stems=new Set(), names=new Map(), abk=new Map();
  const add=t=>{ for(const w of ckRaw(t)) for(const p of w.includes("-")?[w,...w.split("-")]:[w]){ const n=ckNorm(p).replace(/-/g,""); if(n.length<3) continue; const e=voc.get(n); const G=/^\p{Lu}/u.test(p); if(e){ e.c++; if(G&&!e.G) e.G=p; } else voc.set(n,{w:p,c:1,G:G?p:null}); stems.add(ckStem(n)); } };
  for(const k in LESSONS) for(const l of LESSONS[k]){ const t=l.t+"\n"+awPlain(l.html); add(t); (l.check||[]).forEach(c=>add([c.q,...c.o,c.ex,...Object.values(c.w||{})].map(awPlain).join(" "))); }
  for(const k in CARDS) if(!isNaN(+k)) for(const c of CARDS[k]){ const t=awPlain(c.f+"\n"+c.b); add(t); }
  TERMS.forEach(t=>{ add([t.s,t.lang,t.n,t.bed,t.bsp,t.falle,t.q].map(awPlain).join(" ")); if(/^[A-ZÄÖÜ]{3,}/.test(t.s)) abk.set(t.s,[...(abk.get(t.s)||[]),t]); });
  KREUZ.forEach(x=>add(awPlain([x.stem,...x.s.flatMap(s=>[s[0],s[2]])].filter(y=>typeof y==="string").join(" ")))); WHO.forEach(x=>add(awPlain([x.t,x.ex].join(" "))));
  ckAll().forEach(x=>add(awPlain([x.q,x.op,...x.k,...(x.gl||[]),...[].concat(x.m||[])].filter(Boolean).join("\n"))));
  AW_NAMEN.forEach(x=>names.set(x,(voc.get(ckNorm(x).replace(/-/g,""))||{c:0}).c)); AW_NAMEN.forEach(x=>add(x));
  AW_SYN.flat().forEach(w=>{ if(!voc.has(w)) voc.set(w,{w,c:0}); stems.add(ckStem(w)); });
  CK_STOP.forEach(w=>voc.set(ckNorm(w),{w,c:9}));
  AW={voc,stems,names,abk,facts:{},df:null,fix:new Map()}; return AW;
}
/* Häufige deutsche Wörter (woerter.txt, 64 KB gepackt): Was dort steht, ist richtig geschrieben. Ohne die Liste meldet die App nur
   verschriebene Namen und Abkürzungen. Wird erst beim Öffnen einer Schreibaufgabe geladen. */
let awDE=null, awLaden=null;
function awWoerter(){ if(!awLaden) awLaden=fetch("woerter.txt").then(r=>r.ok?r.text():"").then(t=>{ if(t){ awDE=new Set(t.split("\n").slice(1)); if(AW) AW.fix.clear(); } }).catch(()=>{ awLaden=null; }); return Promise.race([awLaden,new Promise(r=>setTimeout(r,1500))]); }
/* Damerau-Levenshtein mit Abbruch */
function awDist(a,b,max){
  if(Math.abs(a.length-b.length)>max) return 99;
  let p2=null, p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){ const c=[i]; let lo=i;
    for(let j=1;j<=b.length;j++){ const k=a[i-1]===b[j-1]?0:1; let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+k); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) v=Math.min(v,p2[j-2]+1); c[j]=v; if(v<lo) lo=v; }
    if(lo>max) return 99; p2=p; p=c; }
  return p[b.length];
}
const awBekannt=n=>{ const A=AW, da=x=>A.voc.has(x)||A.stems.has(x)||A.stems.has(ckStem(x))||(awDE&&(awDE.has(x)||awDE.has(ckStem(x))||awDE.has(ckStem(ckStem(x))))); if(da(n)||da(ckStem(n).replace(/(st|t|end|est)$/,""))) return true;
  for(let i=4;i<=n.length-4;i++){ const a=n.slice(0,i), b=n.slice(i); if((da(a)||da(a.replace(/(s|es|n|en)$/,"")))&&da(b)) return true; }
  return /^(un|ge|be|ver|er|ent|zer|auf|aus|ab|an|ein|vor|zu|mit|nach|ueber|unter|um|zusammen|wieder)/.test(n)&&n.length>7&&da(n.replace(/^(un|ge|be|ver|er|ent|zer|auf|aus|ab|an|ein|vor|zu|mit|nach|ueber|unter|um|zusammen|wieder)(ge|zu)?/,"")); };
/* Gemeintes Wort zu einem unbekannten. Rückgabe {w, art: "name"|"abk"|"wort", alt:[…]} oder null */
function awFix(w,klammer){
  const A=awInit(), key=w+(klammer?"(":""); if(A.fix.has(key)) return A.fix.get(key);
  const n=ckNorm(w).replace(/-/g,""); let out=null;
  if(/^[A-ZÄÖÜ]{3,7}$/.test(w)){
    if(!A.abk.has(w)&&!ABBR[w]&&!A.voc.has(n)){ const C=[...new Set([...A.abk.keys(),...Object.keys(ABBR)])].filter(k=>awDist(ckNorm(k),n,1)<=1&&Math.abs(k.length-w.length)<=(w.length>4?1:0)); if(C.length===1) out={w:C[0],art:"abk"}; }
  } else if(n.length>=4&&!/\d/.test(n)&&(!awBekannt(n)||(klammer&&/^\p{Lu}/u.test(w)&&!A.voc.has(n)))){
    const gross=/^\p{Lu}/u.test(w), L=n.length;
    if(gross){ const max=klammer&&L<=5?2:L<=5?1:L<=8?2:3;
      const N=[...A.names].map(([x,c])=>({x,c,d:awDist(ckNorm(x).replace(/-/g,""),n,max)})).filter(x=>x.d<=max&&ckNorm(x.x)[0]===n[0]).sort((a,b)=>a.d-b.d||b.c-a.c);
      if(N.length){ const best=N.filter(x=>x.d===N[0].d); if(N[0].d<=Math.max(1,Math.floor(L*.34))||klammer) out={w:best[0].x,art:"name",d:N[0].d,alt:best.length>1?best.map(x=>x.x):null}; } }
    if(awDE&&L>=5&&!awBekannt(n)&&(!out||out.d>1)){ const max=L<=8?1:2; let b=null; for(const [v,e] of A.voc){ if(v.length<5||v[0]!==n[0]||CK_STOPN.has(v)) continue; const d=awDist(v,n,max); if(d<=max&&(!b||d<b.d||(d===b.d&&e.c>b.e.c))) b={v,e,d}; }
      if(b&&(!out||b.d<out.d)) out={w:gross&&b.e.G?b.e.G:b.e.w,art:"wort",d:b.d}; }
  }
  A.fix.set(key,out); return out;
}
/* Wörter mit Stelle im Text. s = Stamm (Gleichbedeutendes zusammengefasst), fix = gemeintes Wort */
function awTok(text){
  awInit(); const out=[];
  for(const m of String(text).matchAll(/[\p{L}\d][\p{L}\d&]*(?:-[\p{L}\d&]+)*/gu)){
    const w=m[0], a=m.index, kl=text[a-1]==="(", fx=awFix(w,kl), u=fx?fx.w:w;
    const teile=u.includes("-")?[u,...u.split("-")]:[u];
    for(const [i,p] of teile.entries()){ const n=ckNorm(p).replace(/-/g,""); const st=ckStem(n), stop=CK_STOPN.has(n)||n.length<2||(n.length<3&&p!==p.toUpperCase())||AW_GENERISCH.has(st);
      out.push({w:p,a,b:a+w.length,n,s:awCanon(st),stop,fix:i===0?fx:null,teil:i>0}); } }
  return awWendung(out);
}
const awWendung=T=>{ T.forEach((t,i)=>{ const v=T[i-1]; if(!v) return; if(t.n==="alle"&&v.n==="fuer"){ t.s="allgemein"; t.stop=false; } if(t.n==="sich"&&v.n==="an"){ t.s="ganz"; t.stop=false; } }); return T; };
const awSet=T=>{ const M=new Map(); T.forEach(t=>{ if(!t.stop&&!M.has(t.s)) M.set(t.s,t); }); return M; };
function awHat(S,s){ if(S.has(s)) return S.get(s); if(s[0]==="="||s.length<5||AW_GENAU.has(s)) return null; const k=s.slice(0,Math.max(5,Math.ceil(s.length*.75)));
  for(const [x,t] of S) if(x[0]!=="="&&x.length>=5&&!AW_GENAU.has(x)&&(x.startsWith(k)||(s.length>=6&&x.includes(s))||(x.length>=6&&s.includes(x)))) return t; return null; }
/* ---------- Wissensbasis ---------- */
const AW_NEG=/\b(nicht|kein|keine|keinen|keiner|keinem|nie|niemals|ohne|weder)\b/i;
const awKeys=(t,g)=>{ const M=new Map(); awTok(t).forEach(x=>{ if(!x.stop&&!/^\d+$/.test(x.n)&&!M.has(x.s)) M.set(x.s,{s:x.s,w:x.w,g:(g||1)}); }); return [...M.values()]; };
const awLi=(c,n)=>c.id in AW_LI?AW_LI[c.id]:(r=>r&&r.i!==undefined?r.i:0)(lessonFor(c));
/* Zeilen wie „Definition: …“ gehören zum Begriff auf der Vorderseite, nicht zum Wort „Definition“ */
const AW_LEIT=/^(Definition|Bedeutung|Grafik|Ursachen?|Gründe?|Folgen?|Ergebnis|Wirkung|Basis|Paradox|Grundlage|Ziel|Maßnahme|Voraussetzung|Denkschule|Begrenzt|Erlaubt|Wann|Was|Kurz|Kern)$/;
/* Tabelle auf einer Karte: je Spalte (oder, wenn die erste Zelle beschriftet ist, je Zeile) ein Begriff mit Erklärung */
function awTabelle(T){ const H=T[0].map(awPlain), R=T.slice(1).map(z=>z.map(awPlain)), da=z=>z&&z!=="–"; if(!H[0]) return H.slice(1).map((h,j)=>({lab:h,t:R.filter(z=>da(z[j+1])).map(z=>`${z[0]} ${z[j+1]}`).join(", ")})).filter(x=>x.lab&&x.t); return R.map(z=>({lab:z[0],t:z.slice(1).filter(da).join(", ")})).filter(x=>x.lab&&x.t); }
/* Formeln der Karten eines Kapitels (Zeilen mit $). Verglichen wird ohne Leerzeichen und Malpunkte, Summanden in beliebiger Reihenfolge */
const awFNorm=s=>s.replace(/[₀-₉]/g,c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/[−–]/g,"-").replace(/≈/g,"=").replace(/\^[A-Za-z]+|[\s·*×_]/g,"").toLowerCase();
const awSummen=s=>{ const o=[]; let d=0,a="+"; for(const c of s){ if(c==="(") d++; if(c===")") d--; if(!d&&(c==="+"||c==="-")&&a.length>1){ o.push(a); a=c; } else if(!d&&(c==="+"||c==="-")) a=c; else a+=c; } o.push(a); return o.sort().join(""); };
const awFKey=f=>{ const p=awFNorm(f).split("="); return p.length===2&&p[0]&&p[1]?[p[0],awSummen(p[1])]:null; };
function awFormeln(n){ const A=awInit(); A.fo=A.fo||{}; if(A.fo[n]) return A.fo[n]; const out=[]; for(const c of CARDS[n]||[]) String(c.b).split("\n").filter(l=>/^\$/.test(l)).forEach(l=>l.replace(/^\$\s*/,"").split(/⇒|\sund\s/).forEach(f=>{ const k=awFKey(f.trim()); if(k&&/[a-zπ]/.test(k[1])) out.push({f:f.trim(),k,li:awLi(c,n)}); })); return A.fo[n]=out; }
function awFormel(t,n){ const B=awFormeln(n); if(!B.length) return null; const m=t.match(/([A-Za-zΔΠπ][\w₀-₉^*Δ/]{0,10}(?:\s*[-−+·*\/]\s*[\w₀-₉()]{1,6}){0,3})\s*[=≈]\s*(.+)$/); if(!m||(m[2].match(/[a-zäöüß]{5,}/i))) return null; const k=awFKey(m[1]+"="+m[2].replace(/[.,;:]+$/,"")); if(!k||!/[a-zπ]/.test(k[1])) return null;
  const voll=B.find(x=>x.k[0]===k[0]&&x.k[1]===k[1])||B.find(x=>x.k[0].length<3&&"+"+x.k[0]===k[1]&&"+"+k[0]===x.k[1]); if(voll) return {ok:true,x:voll}; const G=B.filter(x=>x.k[0]===k[0]); return G.length?{ok:false,x:G.sort((a,b)=>Math.abs(a.k[1].length-k[1].length)-Math.abs(b.k[1].length-k[1].length))[0]}:null; }
function awFakten(n){
  const A=awInit(); if(A.facts[n]) return A.facts[n];
  const F=[], K=new Set(String(KERN[n]||"").split(" "));
  for(const c of CARDS[n]||[]){
    const li=awLi(c,n), kern=K.has((c.id.match(/c(\d+)$/)||[])[1]), L=String(c.b).split("\n").filter(l=>l.trim()&&!/^(Beispiel|Merke|Bsp|Quelle|Vertreter|Zeit|\$)/.test(l)), front=awPlain(c.f), base={card:c.id,li,kern,f:front};
    if(!L.length) continue;
    const tab=L.filter(l=>/^\|/.test(l)).map(l=>l.split("|").slice(1).map(z=>z.trim()).filter((z,i,a)=>i<a.length-1||z));
    if(tab.length>=2){ awTabelle(tab).forEach(z=>F.push({...base,art:"paar",gr:c.id,lab:z.lab,show:z.lab+": "+z.t,sub:awKeys(z.lab),own:awKeys(z.t),ctx:awKeys(front)})); continue; }
    const abc=L.some(l=>/^A:\s/.test(l)), ROW=abc?/^(\d+\.|[A-E]:|-)\s/:/^(\d+\.|-)\s/, num=L.filter(l=>ROW.test(l)), paar=L.filter(l=>/^[^:.]{2,60}:\s/.test(l)&&!(abc&&/^[A-E]:/.test(l)));
    if(num.length>=2){
      const items=num.map(l=>{ const t=awPlain(l.replace(/^(\d+\.|[A-E]:|-)\s*/,"")), i=t.indexOf(": "); const lab=i>0?t.slice(0,i):t, desc=i>0?t.slice(i+2):"", kern=AW_SATZWEISE&&lab.replace(/\s*\([^)]*\)/g,"").trim()||lab; return {lab,desc,K:awKeys(kern),D:awKeys(desc)}; });
      const oft=new Map(); items.forEach(i=>i.K.forEach(k=>oft.set(k.s,(oft.get(k.s)||0)+1))); items.forEach(i=>{ const E=i.K.filter(k=>oft.get(k.s)<2); if(E.length) i.K=E; });
      F.push({...base,art:"liste",items,sub:awKeys(front)});
      items.forEach((it,j)=>{ if(!it.desc&&it.K.length>=3) F.push({...base,art:"punkt",gr:c.id,lab:it.lab,show:it.lab,sub:it.K.slice(0,1),own:it.K.slice(1),ctx:awKeys(front)}); else if(it.D.length>=2||(it.D.length&&it.K.length)) F.push({...base,art:"punkt",gr:c.id,lab:it.lab,show:it.lab+": "+it.desc,sub:it.K,own:it.D,ctx:awKeys(front)}); });
    } else if(paar.length>=2&&paar.length===L.length){
      paar.forEach(l=>{ const t=awPlain(l), i=t.indexOf(": "), lab=t.slice(0,i), kl=(lab.match(/\(([^)]+)\)/)||[])[1]||""; const eig=awKeys(lab.replace(/\([^)]*\)/,"")), allg=!eig.length||AW_LEIT.test(lab); F.push({...base,art:"paar",gr:c.id,lab:allg?front:lab.replace(/\s*\([^)]*\)/,""),show:allg?t.slice(i+2):t,sub:allg?awKeys(front):eig,own:awKeys(t.slice(i+2)+" "+kl),ctx:awKeys(front)}); });
    } else {
      const t=L.join(" "), fett=new Set(awKeys((t.match(/\*\*[^*]+\*\*/g)||[]).join(" ")).map(x=>x.s));
      F.push({...base,art:"satz",show:awPlain(t),sub:awKeys(front),own:awKeys(awPlain(t)).map(k=>({...k,g:fett.has(k.s)?1.5:.7})),neg:AW_NEG.test(t)});
      /* Längere Karten: Auch ein einzelner richtiger Satz daraus zählt */
      if(AW_SATZWEISE){ const Z=awPlain(t).split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/).filter(z=>z.length>24); if(Z.length>1) Z.forEach(z=>{ const own=awKeys(z); if(own.length>=2) F.push({...base,art:"satz",show:z,sub:awKeys(front),own:own.map(k=>({...k,g:fett.has(k.s)?1.5:.7})),neg:AW_NEG.test(z)}); }); }
    }
  }
  const L=LESSONS[n]||[];
  TERMS.filter(t=>t.ch===n).forEach(t=>{ const re=new RegExp("(^|[^\\p{L}])"+t.s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"u"); let li=L.findIndex(l=>re.test(l.t)); if(li<0){ let b=0; L.forEach((l,i)=>{ const c=awPlain(l.html).split(t.s).length-1; if(c>b){ b=c; li=i; } }); }
    F.push({card:"b-"+t.id,li:li<0?0:li,kern:false,f:t.s,art:"begriff",lab:t.s,show:t.s+": "+awPlain(t.n),sub:awKeys(t.s),own:awKeys(awPlain(t.n)),extra:awKeys(awPlain(t.bed+" "+t.bsp+" "+(t.lang||""))),lang:t.lang}); });
  /* Gleicher Begriff auf Karte und im Lexikon: Erklärungen zusammenlegen, damit beide Formulierungen zählen */
  const key=f=>f.sub.map(k=>k.s).sort().join("+");
  const G={}; F.filter(f=>f.art==="paar"||f.art==="begriff").forEach(f=>(G[key(f)]=G[key(f)]||[]).push(f));
  Object.values(G).forEach(g=>{ if(g.length>1) g.forEach(f=>{ const own=new Set(f.own.map(k=>k.s)); f.extra=[...new Map([...(f.extra||[]),...g.filter(x=>x!==f).flatMap(x=>[...x.own,...(x.extra||[])])].filter(k=>!own.has(k.s)).map(k=>[k.s,k])).values()]; }); });
  A.facts[n]=F; return F;
}
/* Sätze der Lektionen: Rückfall, wenn keine Karte passt (ergibt höchstens „teilweise“) */
function awStellen(n){ const A=awInit(); A.st=A.st||{}; if(A.st[n]) return A.st[n]; const out=[];
  (LESSONS[n]||[]).forEach((l,li)=>awTeile(awPlain(l.html)).forEach(s=>{ const t=s.t.replace(/\s+/g," "); if(t.length<25||t.length>320||/\?$/.test(t)) return; const K=awKeys(t); if(K.length>=3) out.push({li,t,K}); }));
  return A.st[n]=out; }
function awStelle(S,n){ const alle=awAlle(S); let b=null;
  awStellen(n).forEach(x=>{ const g=awGew(S,x.K); if(g.hit.length<2) return; const deck=g.v/alle, v=g.v/g.sum; if(deck<.5||(g.hit.length<3&&deck<.85)||g.v<2.6) return; const w=deck+v*.6+Math.min(g.hit.length,6)*.05; if(!b||w>b.w) b={w,x,g}; });
  return b; }
/* Seltene Wörter zählen mehr: gezählt über alle Fakten der App */
function awIdf(s){ const A=awInit(); if(!A.df){ A.df=new Map(); let N=0; for(const ch of CHAPTERS) for(const c of CARDS[ch.n]||[]){ N++; for(const k of awKeys(awPlain(c.f+" "+c.b))) A.df.set(k.s,(A.df.get(k.s)||0)+1); } A.N=N; }
  return Math.max(.5,Math.min(3,Math.log((A.N+1)/((A.df.get(s)||0)+1))/1.6)); }
/* ---------- Text zerlegen ---------- */
function awTeile(text){
  const out=[]; let off=0;
  for(const z of String(text).split("\n")){
    const roh=[]; let a=0; const re=/[.!?;]+(?=\s|$)/g; let m;
    while((m=re.exec(z))){ const vor=z.slice(a,m.index), ab=/(^|[\s(])(z|B|d|h|u|a|o|bzw|bspw|ca|vgl|usw|etc|Nr|S|Abs|Art|Dr|Prof|sog|evtl|ggf|inkl|\d{1,4})$/.test(vor)&&m[0]==="."; if(ab&&m.index+m[0].length<z.trimEnd().length) continue; roh.push([a,m.index+m[0].length]); a=m.index+m[0].length; }
    if(z.slice(a).trim()) roh.push([a,z.length]);
    const teile=[];
    for(const [x,y] of roh){ const s=z.slice(x,y), T=awTok(s).filter(t=>!t.teil), kurz=T.length<=4&&!/\b(ist|sind|war|hat|haben|gibt|bedeutet|heißt|wird|werden|kann|muss)\b/.test(s)&&!/:/.test(s);
      if(teile.length&&kurz&&T.length) teile[teile.length-1][1]=y; else teile.push([x,y]); }
    for(const [x,y] of teile){ const s=z.slice(x,y), l=s.length-s.trimStart().length; if(awTok(s).length) out.push({t:s.trim(),a:off+x+l}); }
    off+=z.length+1; }
  return out;
}
/* „Polity ist …, Politics ist …“: jede Erklärung wird eine eigene Aussage */
function awTrennen(A,n){ const lab=new Set(awFakten(n).filter(f=>f.lab&&f.art!=="punkt").flatMap(f=>f.sub.map(k=>k.s))), V="(ist|sind|bedeutet|bedeuten|heißt|meint|beschreibt|=)", re=new RegExp("(,\\s+|\\s+und\\s+|,?\\s+aber\\s+|,?\\s+während\\s+)(?=(?:(?:die|der|das|eine?)\\s+)?([\\p{L}-]+)(?:\\s+[\\p{L}-]+)?\\s+"+V+"(?:\\s|$))","giu");
  return A.flatMap(s=>{ const C=[0]; for(const m of s.t.matchAll(re)){ const t=awTok(m[2])[0]; if(t&&lab.has(t.s)&&new RegExp("\\s"+V+"\\s","i").test(s.t.slice(C[C.length-1],m.index))) C.push(m.index+m[1].length); }
    return C.map((c,i)=>{ const t=s.t.slice(c,C[i+1]); return {t:t.replace(/[,\s]+(und|aber|während)?\s*$/i,"").trim()||t,a:s.a+c}; }); }); }
/* ---------- Urteil je Aussage ---------- */
/* Gewicht der ganzen Aussage; Wörter, die auf keiner Karte stehen („drumherum“), zählen wenig */
const awAlle=S=>[...S.values()].reduce((a,t)=>{ awIdf(t.s); return a+(AW.df.has(t.s)||t.s[0]==="="?awIdf(t.s):/^\p{Lu}/u.test(t.w)?.9:.4); },0);
const awGew=(S,K,f)=>K.reduce((a,k)=>{ const t=awHat(S,k.s); if(t) a.hit.push(k); else a.miss.push(k); a.sum+=k.g*awIdf(k.s); if(t) a.v+=k.g*awIdf(k.s)*(f||1); return a; },{hit:[],miss:[],v:0,sum:0});
function awPasst(S,f){
  if(f.art==="liste"){
    const I=f.items.map(it=>{ const l=awGew(S,it.K), d=it.D.length?awGew(S,it.D):null; return (l.sum&&l.v/l.sum>=.6)||(d&&d.hit.length>=2&&d.v/d.sum>=.5); }), c=I.filter(Boolean).length, N=I.length, sub=awGew(S,f.sub);
    if(c<2&&!(c&&sub.hit.length&&N<=3)) return null;
    if(!sub.hit.length&&f.items.some(i=>i.desc)) return null;
    const echt=f.items.filter((_,i)=>I[i]).flatMap(it=>it.K).reduce((a,k)=>a+(awHat(S,k.s)?awIdf(k.s):0),0); if(echt<1.4) return null;
    return {f,r:c/N>=.66?2:1,v:c/N,w:echt+sub.v*.3,c,N,miss:f.items.filter((_,i)=>!I[i]).map(it=>it.lab),hit:f.items.filter((_,i)=>I[i]).map(it=>it.lab)};
  }
  const s=awGew(S,f.sub), o=awGew(S,f.art==="satz"?f.own:f.own.filter(k=>!f.sub.some(x=>x.s===k.s))), x=f.extra?awGew(S,f.extra):{hit:[],v:0}, cx=f.ctx?awGew(S,f.ctx):{hit:[]};
  const sub=f.sub.length?s.hit.length/f.sub.length:0, hits=o.hit.length+x.hit.length; if(!hits||(f.art==="begriff"&&sub<1)) return null;
  const need=Math.max(.9,o.sum*(f.art==="satz"?.5:.6)), fett=f.art==="satz"?f.own.filter(k=>k.g>1):[], fv=fett.length>=2?fett.filter(k=>awHat(S,k.s)).length/fett.length:0, v=Math.min(1,Math.max(fv>=.5?fv+.25:0,(o.v+x.v*.7)/need)), name=o.hit.some(k=>AW.names.has(k.w));
  if(sub<.5&&!(hits>=2&&(name||cx.hit.length||o.v+x.v>=3))) return null;
  /* „Richtig“ nur, wenn zwei Dinge stimmen: genug vom Kern ist da (v) und die Aussage besteht überwiegend aus Wörtern dieser Karte (deck).
     Sonst höchstens „teilweise“: Ein Stichwort allein beweist nicht, dass der Satz stimmt. */
  const alle=awAlle(S), bek=[...new Set([...s.hit,...o.hit,...x.hit,...cx.hit].map(k=>(awHat(S,k.s)||{}).s))].reduce((a,k)=>a+(k?awIdf(k):0),0), deck=alle?bek/alle:0;
  const r=deck>=.6&&(sub>=.5||name||(f.art==="satz"&&(fv>=.75||s.hit.length)))&&(v>=.95||(v>=.7&&hits>=2)||(hits>=3&&v>=.6))?2:v>=.34||hits>=2?1:0; if(!r) return null;
  return {f,r,deck,v,w:o.v+x.v*.7+s.v*.6,sub,miss:(f.art==="satz"?o.miss.filter(k=>k.g>1):o.miss.filter(k=>/^\p{Lu}/u.test(k.w)||f.own.length<=3)).sort((a,b)=>b.g*awIdf(b.s)-a.g*awIdf(a.s)).map(k=>k.w).slice(0,3),hit:[...o.hit,...x.hit].map(k=>k.w)};
}
const awName=f=>f.lab.split(" ").length<=4&&!/\.$/.test(f.lab);
const awNorm=T=>T.filter(t=>!t.teil).map(t=>ckNorm(t.fix?t.fix.w:t.w).replace(/-/g," ")).join(" ");
function awSatz(st,n){
  const T=awTok(st.t), S=awSet(T), F=awFakten(n), txt=awNorm(T), out={t:st.t,a:st.a,T,u:"leer",li:[],note:"",ref:""};
  const fx=T.filter(t=>t.fix); out.fix=fx.map(t=>({von:st.t.slice(t.a,t.b),zu:t.fix.w,art:t.fix.art,alt:t.fix.alt}));
  const fo=awFormel(st.t,n); if(fo) return Object.assign(out,fo.ok?{u:"ok",li:[[fo.x.li,2]],quelle:"formel"}:{u:"teil",note:"Vergleich die Formel mit:",ref:fo.x.f,li:[[fo.x.li,1]],quelle:"formel"});
  if(!S.size) return out;
  /* Jedes Wort zählt nur einmal: erst die beste Karte, dann mit dem Rest der Aussage die nächste */
  const sortiert=X=>F.map(f=>awPasst(X,f)).filter(Boolean).sort((a,b)=>b.r-a.r||b.w-a.w), P=[], R0=new Map(S);
  for(let k=0;k<4;k++){ const p=sortiert(R0)[0]; if(!p) break; P.push(p); const K=p.f.art==="liste"?p.f.items.flatMap(i=>[...i.K,...i.D]).concat(p.f.sub):[...p.f.sub,...p.f.own,...(p.f.extra||[])]; K.forEach(x=>{ const t=awHat(R0,x.s); if(t) R0.delete(t.s); }); if(R0.size<2) break; }
  /* Ein Name mit mehreren Kandidaten: den nehmen, der mit dem Rest der Aussage zusammen auf einer Karte steht */
  out.fix.filter(x=>x.alt).forEach(x=>{ const b=x.alt.map(nm=>{ const k=awCanon(ckStem(ckNorm(nm))); return {nm,v:Math.max(0,...(CARDS[n]||[]).map(c=>{ const own=awKeys(awPlain(c.f+" "+c.b)); return own.some(z=>z.s===k)?own.filter(z=>z.s!==k&&S.has(z.s)).length:0; }))}; }).sort((a,c)=>c.v-a.v); x.zu=b[0].nm; });
  /* 1. Von Hand beschriebene Irrtümer und Hinweise */
  const H=(AW_IRR[n]||[]).filter(h=>h.m.test(txt)&&!(h.not&&h.not.test(txt))), fehler=H.find(h=>h.r===0), halb=H.find(h=>h.r===1), gut=H.find(h=>h.r===2), tipp=H.find(h=>h.r===undefined);
  if(fehler) return Object.assign(out,{u:"nein",note:fehler.t,li:[[fehler.li,0]],quelle:"irr"});
  if(halb) return Object.assign(out,{u:"teil",note:halb.t,li:[[halb.li,1]],quelle:"irr"});
  if(gut) return Object.assign(out,{u:"ok",note:gut.t,li:[[gut.li,2]],quelle:"irr"});
  /* 2. Abkürzung mit Langform */
  const kurz=t=>(AW.abk.get(t.fix?t.fix.w:t.w)||[]).find(x=>x.ch===n&&x.lang), abk=T.find(kurz);
  if(abk&&S.size>1){ const t=kurz(abk), rest=new Map([...S].filter(([k])=>k!==abk.s)), f=F.find(x=>x.card==="b-"+t.id);
    const A=t.lang.includes(",")?t.lang.split(/,\s*/):null;
    if(A){ const E=A.map(x=>({x,K:awKeys(x)})), da=E.filter(e=>e.K.some(k=>awHat(rest,k.s))), weg=E.filter(e=>!da.includes(e)), fremd=T.filter(x=>!x.stop&&!x.teil&&x!==abk&&/^\p{Lu}/u.test(x.w)&&!E.some(e=>e.K.some(k=>awHat(new Map([[x.s,x]]),k.s)))&&!awHat(new Map([[x.s,x]]),"parson")).map(x=>x.fix?x.fix.w:x.w);
      const def=awPasst(S,f);
      if(da.length>=1&&!(da.length===1&&def&&def.r===2)) return Object.assign(out,{u:weg.length?"teil":"ok",note:weg.length?`${da.length} von ${A.length} richtig. ${fremd.length?`„${fremd[0]}“ gehört nicht dazu. `:""}Es fehlt: ${weg.map(e=>awDeutsch(e.x)).join(", ")}.`:"",ref:`${t.s}: ${A.map(awDeutsch).join(", ")}`,li:[[f.li,da.length/A.length>=.75?2:1]],quelle:"abk"}); }
    else { const K=awKeys(t.lang), g=awGew(rest,K); if(/bedeutet|heißt|steht für|=|:|ist /.test(st.t)&&g.hit.length&&g.hit.length<=K.length) { const voll=g.hit.length===K.length; const d=f&&awPasst(S,f); if(!(d&&d.r===2&&g.hit.length<2)) return Object.assign(out,{u:voll?"ok":"teil",note:voll?"":`Die Langform heißt: ${t.lang}.`,ref:`${t.s}: ${awPlain(t.n)}`,li:[[f?f.li:0,1]],quelle:"abk"}); } }
  }
  /* 3. Vertauscht? „X ist …“, aber die Erklärung gehört zum Nachbarbegriff */
  const m=st.t.match(/^(.{2,60}?)\s+(ist|sind|bedeutet|bedeuten|heißt|meint|beschreibt|bezeichnet|=)\s+(.+)$/s)||st.t.match(/^(.{2,60}?)\s*(:)\s+(.+)$/s);
  if(m){ const V=awSet(awTok(m[1])), R=awSet(awTok(m[3]));
    const sub=F.filter(f=>(f.art==="paar"||f.art==="punkt")&&f.sub.length&&awName(f)&&awGew(V,f.sub).hit.length===f.sub.length);
    for(const f of sub){ const eig=awPasst(new Map([...R,...awSet(awTok(f.lab))]),f); if(eig&&eig.r>=1&&eig.v>=.5) continue;
      const nb=F.filter(x=>x.gr===f.gr&&x!==f&&awName(x)&&!awGew(V,x.sub).hit.length).map(x=>({x,p:awPasst(new Map([...R,...awSet(awTok(x.lab))]),x)})).filter(y=>y.p&&y.p.r===2&&y.p.hit.length>=2&&y.p.v>(eig?eig.v*1.6:0)).sort((a,b)=>b.p.w-a.p.w)[0];
      if(nb&&!nb.p.hit.every(w=>F.some(z=>z.gr===f.gr&&z===f&&awHat(awSet(awTok(z.show)),awCanon(ckStem(ckNorm(w))))))) return Object.assign(out,{u:"nein",note:`Vertauscht: Das beschreibt „${nb.x.lab}“.`,ref:f.show,li:[[f.li,0]],quelle:"tausch"}); } }
  /* 4. Beste Karte */
  const neg=AW_NEG.test(st.t), best=P[0], geg=best&&best.f.art!=="liste"&&best.deck>=.55&&best.hit.length>=2&&awGegen(T,best.f,F);
  /* 5. Falsche Aussage aus dem Selbsttest, fast wortgleich */
  let fa=null; awFalsche(n).forEach(s=>{ const K=awKeys(s.t), g=awGew(S,K), eig=awAlle(S); if(K.length>=3&&g.v/g.sum>=.72&&g.v/eig>=.6&&AW_NEG.test(s.t)===neg&&(!fa||g.v>fa.v)) fa={v:g.v,why:s.why}; });
  if(fa&&!(best&&best.r===2&&best.v>=1)) return Object.assign(out,{u:"nein",note:fa.why,li:[],quelle:"kreuz"});
  if(!best){ const z=S.size>=2&&awStelle(S,n); if(!z) return out;
    return Object.assign(out,{u:"teil",note:"Vergleich mit der Lektion:",ref:z.x.t,li:[[z.x.li,1]],quelle:"stelle"}); }
  P.filter(p=>p===best||p.r===2||p.hit.length>=2).forEach(p=>out.li.push([p.f.li,p.r===2&&p.f.art!=="punkt"?2:1]));
  out.card=best.f.card; out.p=best;
  const dreh=best.f.art==="satz"&&best.r===2&&(neg?!best.f.neg:awVerneint(S,best.f));
  out.u=best.r===2&&!dreh&&!geg?"ok":"teil";
  if(best.f.art==="liste"){ out.note=best.miss.length?`${best.c} von ${best.N} genannt. Es fehlt: ${best.miss.slice(0,4).join(", ")}.`:`Alle ${best.N} genannt.`; out.ref=""; }
  else { out.ref=best.f.show; if(geg) out.note=`Prüf das: Du schreibst „${geg[0]}“, in der App steht „${geg[1]}“.`; else if(dreh) out.note="Achte auf die Verneinung, vergleich mit:"; else if(best.r<2) out.note=best.miss.length?`Es fehlt noch: ${best.miss.join(", ")}.`:""; }
  if(tipp) out.note=(out.note?out.note+" ":"")+tipp.t;
  return out;
}
/* Trifft die Aussage genau den verneinten Teil der Karte („darf keine Steuern erheben“), ohne selbst zu verneinen? */
function awVerneint(S,f){ if(!f.neg) return false; return f.show.split(/[,.;:]\s/).some(t=>{ if(!AW_NEG.test(t)) return false; const g=awGew(S,awKeys(t)); return g.hit.length>=2&&g.v/g.sum>=.6; }); }
/* Gegenteile: Steht in der Aussage das eine und auf der passenden Karte nur das andere, ist Vorsicht geboten */
const AW_GEGEN=("mehr/weniger steigt/sinkt steigen/sinken stärkt/schwächt stark/schwach viel/wenig eng/weit vorteil/nachteil formell/informell autonom/heteronom horizontal/vertikal input/output direkt/indirekt einstimmig/mehrheit verbindlich/unverbindlich zentral/dezentral mischung/trennung oben/unten vor/nach innen/außen intern/extern parlamentarisch/präsidentiell proportional/mehrheit offen/geschlossen begrenzt/unbegrenzt häufig/selten lang/kurz arm/reich supranational/intergouvernemental positiv/negativ autoritär/totalitär diffus/spezifisch diffuse/specific prozedural/materiell empirisch/normativ erststimme/zweitstimme verordnung/richtlinie links/rechts präsident/parlament "+AW_GEGEN_X).trim().split(" ").map(p=>p.split("/").map(ckNorm));
function awGegen(T,f,F0){ const nb=new Set(F0.filter(x=>x.gr&&x.gr===f.gr&&x!==f).flatMap(x=>ckRaw(x.show).map(ckNorm))); const W=new Set(T.map(t=>t.n)), F=new Set(ckRaw((f.show||"")+" "+f.f).map(ckNorm)), hat=(M,w)=>[...M].some(x=>x===w||(w.length>=5&&x.startsWith(w)&&x.length-w.length<=3));
  for(const [a,b] of AW_GEGEN) for(const [x,y] of [[a,b],[b,a]]) if(hat(W,x)&&!hat(W,y)&&hat(F,y)&&!hat(F,x)&&!hat(nb,x)){ const z=T.find(t=>t.n.startsWith(x)), q=ckRaw(f.show+" "+f.f).find(w=>ckNorm(w).startsWith(y)); return [z?z.w:x,q||y]; }
  return null; }
const awDeutsch=x=>AW_DT[x]||x;
/* ---------- Auswertung „Alles aufschreiben“ ---------- */
const AW_BESTANDEN=.5, AW_TEILS=.25;
const awUrteil=q=>q>=AW_BESTANDEN?{k:"ok",t:"Bestanden"}:q>=AW_TEILS?{k:"teil",t:"Teilweise"}:{k:"nein",t:"Noch nicht"};
function awDump(n,text){
  const L=LESSONS[n]||[], A=awTrennen(awTeile(text),n).map(s=>awSatz(s,n)), P=L.map(()=>0);
  A.forEach(s=>{ if(s.u==="ok"||s.u==="teil") s.li.forEach(([i,r])=>{ if(!(i in P)) return; P[i]=Math.max(P[i],s.u==="teil"?Math.min(1,r):r); }); });
  awSollen({n,A,P});
  A.filter(s=>s.u==="leer").forEach(s=>{ const o=awFremd(s,n); if(o) s.fremd=o; });
  const fix=[...new Map(A.flatMap(s=>s.fix).map(f=>[f.von,f])).values()];
  return {n,A,P,fix,w:wordCount(text),themen:L.map((l,i)=>({t:l.t,i,id:l.id}))};
}
/* Passt eine Aussage zu einer anderen Sitzung derselben Hälfte? */
function awFremd(s,n){ const S=awSet(s.T); if(S.size<2) return null; let b=null; CHAPTERS.filter(c=>c.c===chOf(n).c&&c.n!==n&&isReady(c.n)).forEach(c=>awFakten(c.n).forEach(f=>{ const p=awPasst(S,f); if(p&&p.r===2&&p.hit.length>=2&&(!b||p.w>b.w)) b={w:p.w,n:c.n}; })); return b&&chLabel(b.n); }
/* Ein Thema sitzt, wenn genug richtige Aussagen dazu da sind (awSoll in aw_daten.js: kleine Lektion eine, große bis zu drei).
   Zwei richtige Aussagen zählen auch dann, wenn jede für sich das Thema nur anreißt. Eine volle Liste ab drei Punkten zählt doppelt. */
function awSollen(R){ R.P.forEach((p,i)=>{ const soll=awSoll(R.n,i), G=new Map(); R.A.forEach(s=>{ if((s.man||s.u)==="ok"&&s.li.some(([j])=>j===i)) G.set(s.card||s.t,s.p&&s.p.f.art==="liste"&&s.p.c>=3?2:1); }); const ok=[...G.values()].reduce((a,b)=>a+b,0);
  if(p===1&&ok>=Math.max(2,soll)) R.P[i]=2; else if(p===2&&ok<soll) R.P[i]=1; }); return R; }
const awSumme=R=>R.P.reduce((a,b)=>a+b,0)/2;
/* ---------- Anzeige ---------- */
const AW_IC={
 ok:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.6 4.5L19 7.5"/></svg>`,
 teil:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M5 14c2.2-4.6 4.6-4.6 7-2s4.800 2.600 7-2"/></svg>`,
 nein:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>`,
 leer:`<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/></svg>`};
const AW_WORT={ok:"Richtig",teil:"Teilweise",nein:"Stimmt so nicht",leer:"Nicht zugeordnet"};
const awZahl=x=>String(Math.round(x*10)/10).replace(".",",");
/* Verschriebene Wörter im eigenen Text kennzeichnen */
function awText(t,T){ const F=(T||awTok(t)).filter(x=>x.fix&&!x.teil).sort((a,b)=>a.a-b.a); let o="", i=0; F.forEach(f=>{ if(f.a<i) return; o+=esc(t.slice(i,f.a))+`<span class="aw-fx">${esc(t.slice(f.a,f.b))}</span>`; i=f.b; }); return o+esc(t.slice(i)); }
/* Kopf mit Urteil. q = Anteil 0–1, punkte und max zum Anzeigen, satz = was sitzt, was als Nächstes dran ist */
function awKopf(u,q,punkte,max,was,satz,frei){ return `<section class="block aw-top aw-${u.k}"><p class="aw-u">${u.t}</p>
  ${max?`<div class="aw-bar" role="img" aria-label="${awZahl(punkte)} von ${max} ${was}${frei?"":", bestanden ab der Hälfte"}"><i style="width:${Math.max(2,Math.round(q*100))}%"></i>${frei?"":"<s></s>"}</div><p class="aw-pz"><b>${awZahl(punkte)} von ${max}</b> ${was}<span>${frei||"bestanden ab der Hälfte"}</span></p>`:""}${satz?`<p class="aw-sz">${satz}</p>`:""}</section>`; }
const awFixHTML=F=>F.length?`<section class="block"><h3>Verschrieben, aber verstanden</h3><ul class="aw-fix">${F.map(f=>`<li><span>${esc(f.von)}</span><b>${esc(f.zu)}${f.alt?"?":""}</b></li>`).join("")}</ul></section>`:"";
/* Eine Zeile der Auswertung. Antippen des Zeichens ändert die Wertung */
const awZeile=(k,id,titel,text,fest)=>`<div class="aw-z aw-${k}">${fest?`<span class="aw-i">${AW_IC[k]}</span>`:`<button class="aw-i" data-aw="${id}" aria-label="${AW_WORT[k]}. Wertung ändern">${AW_IC[k]}</button>`}<div><p class="aw-t">${titel}</p>${text}</div></div>`;
function awSatzHTML(s,i,n,gleich){ const u=s.man||s.u, z=s.li.length&&LESSONS[n][s.li[0][0]], m=s.man&&s.man!==s.u;
  let t="";
  if(m) t=`<p class="aw-n">${AW_WORT[u]}, von dir geändert</p>`;
  else if(u==="ok") t=s.note?`<p class="aw-n">${inl(s.note)}</p>`:"";
  else if(u==="leer") t=`<p class="aw-n">${s.fremd?`Gehört zu ${s.fremd}.`:`Dazu finde ich in ${AW_EINH} nichts.`}</p>`;
  else t=`<p class="aw-n"><b>${AW_WORT[u]}.</b>${s.note?" "+inl(s.note):""}</p>${s.ref?`<p class="aw-r">${inl(s.ref)}</p>`:""}`;
  return awZeile(u,i,awText(s.t,s.T),t+(z&&u!=="nein"&&!m&&!gleich?`<p class="aw-th">${z.t}</p>`:""),!s.li.length); }
function awPunkte(R){ const P=LESSONS[R.n].map(()=>0);
  R.A.forEach(s=>{ const u=s.man||s.u; if(u!=="ok"&&u!=="teil") return; s.li.forEach(([i,r])=>{ if(i in P) P[i]=Math.max(P[i],u==="teil"?1:s.man?2:r); }); });
  R.P=P; return awSollen(R); }
/* Die wichtigste Karte eines Themas als Ein-Satz-Antwort */
function awKern(n,i){ const F=awFakten(n).filter(f=>f.li===i&&!String(f.card).startsWith("b-")&&f.art!=="punkt"), f=F.find(x=>x.kern)||F[0]; if(!f) return ""; return f.art==="liste"?f.items.map(x=>x.lab).join(", "):f.art==="paar"?F.filter(x=>x.gr===f.gr).map(x=>x.show).join(" · "):f.show; }
const awKernZahl=(n,i)=>(CARDS[n]||[]).filter(c=>awLi(c,n)===i&&isKern(c)).length;
const awReihe=R=>{ const M=R.P.map((p,i)=>[i,p]).filter(([,p])=>p===0).map(([i])=>i); return M.sort((a,b)=>awKernZahl(R.n,b)-awKernZahl(R.n,a)||a-b); };
function awClaudeText(R,text){ const ch=chOf(R.n); return `Prüf bitte meinen Text aus „Alles aufschreiben“ (${APP.name}, ${chLabel(R.n)} „${ch.title}“, aus dem Gedächtnis, ${R.w} Wörter).\n\nMein Text:\n${text}\n\nThemen:\n${R.themen.map(t=>"- "+t.t).join("\n")}\n\nUrteil der App: ${awZahl(awSumme(R))} von ${R.P.length} Themen.\n${R.A.map(s=>`- „${s.t}“: ${AW_WORT[s.man||s.u]}${s.note?" ("+s.note+")":""}`).join("\n")}\n\nSag mir je Aussage kurz: richtig, teilweise oder falsch, und was die App falsch beurteilt hat.`; }

/* ---------- Essays und Gliederungen am Erwartungshorizont ---------- */
const awKlar=text=>{ let o="", i=0; awTok(text).filter(t=>t.fix&&!t.teil).forEach(t=>{ if(t.a<i) return; o+=text.slice(i,t.a)+t.fix.w; i=t.b; }); return o+text.slice(i); };
const AW_GL=new Map();
function awEssay(x,text,art){
  let y=x; if(art==="gl"){ if(!AW_GL.has(x)) AW_GL.set(x,{q:x.q,k:x.gl,m:x.m}); y=AW_GL.get(x); }
  const klar=awKlar(text), R=ckRun(y,klar); R.gegen=AW_EINWAND.test(klar); const A=awTrennen(awTeile(text),awCh(x)).map(s=>awSatz(s,awCh(x)));
  let P=R.it.map(i=>i.r);
  if(art==="gl"){ /* Stichworte statt Sätze: niedrigere Schwellen */
    const T=ckWords(klar), K=ckKeys(y); P=y.k.map((k,j)=>{ if(/^einleitung/i.test(k)) return /einleitung|problem|these|leitfrage|^\s*1[.)]/im.test(klar)?(R.n>15?2:1):0; if(/^(fazit|schluss)/i.test(k)) return /fazit|schluss|insgesamt|position|urteil/i.test(klar)?2:0;
      const F=K[j].filter(t=>ckHas(T,t.s)), s=K[j].reduce((a,t)=>a+t.g,0), v=s?F.reduce((a,t)=>a+t.g,0)/s:0, e=F.filter(t=>t.g>.6).length; return v>=.3&&e>=2?2:v>=.12&&e?1:0; }); }
  if(typeof awEigen==="function"){ const e=awEigen(x,klar); if(e) P=e; }
  if(R.n<awMinW(x)) P=P.map(()=>0);
  /* Auffällig sind nur klare Fälle: Irrtümer, Vertauschtes, Widersprüche zur Karte */
  const F=A.filter(s=>s.u==="nein"||(s.u==="teil"&&(s.quelle==="irr"||s.quelle==="abk"||(AW_HINWEISE&&/^(Prüf das|Achte auf)/.test(s.note)))));
  const fix=[...new Map(A.flatMap(s=>s.fix).map(f=>[f.von,f])).values()];
  return {x,y,R,P,A,F,fix,n:R.n,klar}; }
const AW_EINWAND=/(\bjedoch\b|\ballerdings\b|\bdagegen\b|\bandererseits\b|\beinwand|\beinwände|\bkritik|\bhingegen\b|\bgleichwohl\b|\bdem steht|\bspricht gegen|\bschwäche|\bnachteil|\bgrenzen (hat|des|der|sind|liegen|hat)|\bhat (das konzept |aber |auch )*(klare |deutliche )?grenzen|\bgegen (diese|die|eine|den|das))/i;
const AW_GRUND=/\b(weil|denn|da|daher|deshalb|deswegen|folglich|somit|dadurch|damit|sodass|aufgrund|begründe\w*|führt dazu|spricht (da)?für|spricht (da)?gegen)\b/gi;
/* Vorschlag für die vier Kriterien von Dr. Schwarz, aus zählbaren Merkmalen. Bleibt änderbar. */
function awKriterien(E){ const R=E.R, t=E.klar, q=awAnteil(E), g=(t.match(AW_GRUND)||[]).length, b=(t.match(/\b(beispiel\w*|z\. ?b\.|etwa|aktuell\w*|(19|20)\d\d)\b/gi)||[]).length;
  const auf=(R.abs>=4?2:R.abs>=3?1:0)+(R.fazit?1:0)+(R.n>=350?1:0), lv=(x,a,h)=>x>=a?"g":x>=h?"h":"u", minus=v=>v==="g"?"h":"u";
  let fach=lv(q,.6,.35); if(E.F.filter(s=>s.u==="nein").length>=2) fach=minus(fach);
  if(R.n<120) return {aufbau:"u",arg:"u",fach:q>=.35?"h":"u",anw:"u"};
  return {aufbau:lv(auf,4,2),arg:lv(Math.min(g,4)+(R.gegen?2:0),5,2),fach,anw:lv(b,3,1)}; }
const awAnteil=E=>E.P.length?E.P.reduce((a,b)=>a+b,0)/2/E.P.length:0;
/* Gesamturteil: Seminar nach den vier Kriterien, sonst nach Punkten; sehr kurze Texte bestehen nie */
function awEssayUrteil(E,rub,art){ const q=awAnteil(E); if(rub){ const p=sePass(rub); if(p===false&&q<AW_TEILS) return {k:"nein",t:"Noch nicht"}; return p?{k:"ok",t:"Voraussichtlich bestanden"}:{k:"teil",t:"Noch nicht bestanden"}; }
  const u=awUrteil(q); if(art!=="gl"&&awLang(E.x)&&E.n<AW_MINW&&u.k==="ok") return {k:"teil",t:"Inhalt reicht, Text zu kurz"}; return u.k==="ok"&&art!=="gl"?{k:"ok",t:"Voraussichtlich bestanden"}:u; }
const awFRows=E=>`${E.F.map(s=>awZeile(s.u,"",awText(s.t,s.T),`<p class="aw-n">${s.note?inl(s.note):""}</p>${s.ref?`<p class="aw-r">${inl(s.ref)}</p>`:""}`,true)).join("")}`;
/* Kurzfassung ohne eigene Kästen, für die Bewertung einer ganzen Klausur */
const awInnen=E=>`${E.F.length?`<div class="aw-in">${awFRows(E)}</div>`:""}${E.fix.length?`<p class="small muted aw-hin">Verschrieben, aber verstanden: ${E.fix.map(f=>`${esc(f.von)} → ${esc(f.zu)}`).join(", ")}</p>`:""}`;
const awPkte=E=>Math.round(awAnteil(E)*awMaxP(E.x,E.y.k)*2)/2;
function awEssayHTML(E,rub,art){
  const k=E.y.k, fehlt=k.filter((_,j)=>E.P[j]===0), da=k.filter((_,j)=>E.P[j]===2), kurz=t=>{ const s=awPlain(t).replace(/\s*\([^)]*\)/g,"").replace(/[:;].*$/,"").trim(); return s.length>70?s.slice(0,s.lastIndexOf(" ",70))+" …":s; };
  const satz=[da.length?`<b>Gut drin:</b> ${da.slice(0,2).map(kurz).join(", ")}.`:"", fehlt.length?`<b>Am meisten bringt jetzt:</b> ${fehlt.slice(0,2).map(kurz).join(", ")}.`:""].filter(Boolean).join(" ");
  const bau=(ok,t)=>`<li class="${ok?"ok":""}">${t}</li>`, R=E.R;
  return `${awKopf(awEssayUrteil(E,rub,art),awAnteil(E),awPkte(E),awMaxP(E.x,k),art==="gl"?"Schritten":"Punkten",satz,rub?"es zählen die vier Kriterien":"")}
  ${E.F.length?`<section class="block"><h3>Das stimmt so nicht oder nur halb</h3>${awFRows(E)}</section>`:""}
  <section class="block"><h3>${art==="gl"?"Deine Schritte am Vorschlag":"Erwartungshorizont"}</h3>${k.map((t,j)=>{ const r=E.P[j], i=R.it[j]||{found:[],miss:[]}, u=r===2?"ok":r===1?"teil":"nein"; const f=i.found.length&&r?`<p class="aw-n">Erkannt: ${i.found.map(esc).join(", ")}</p>`:"", m=i.miss.length&&r<2&&E.n>=8?`<p class="aw-n">Es fehlt: ${i.miss.map(esc).join(", ")}</p>`:""; return awZeile(r?u:"leer",j,inl(t),E.man&&E.man[j]!==undefined?`<p class="aw-n">Von dir geändert</p>`:i.hint&&art!=="gl"?`<p class="aw-n">${i.hint[0].toUpperCase()+i.hint.slice(1)}</p>`:f+m); }).join("")}</section>
  ${art!=="gl"&&awLang(E.x)&&E.n>=8?`<section class="block ckbox"><h3>Aufbau</h3><ul class="ckl">${isSE(E.x)?bau(R.n>=SE_WORDS*.8&&R.n<=SE_WORDS*1.4,`${R.n} Wörter, Ziel etwa ${SE_WORDS}`):bau(R.n>=AW_ZIEL,`${R.n} Wörter`)}${bau(R.abs>=4,R.abs===1?"1 Absatz, besser je Gedanke einer":`${R.abs} Absätze`)}${bau(R.gegen,R.gegen?"Gegenargument erkannt":"Kein Gegenargument erkannt")}${bau(R.bsp,R.bsp?"Beispiel erkannt":"Kein Beispiel erkannt")}${bau(R.fazit,R.fazit?"Urteil am Schluss":"Kein Urteil am Schluss erkannt")}</ul></section>`:""}
  ${awFixHTML(E.fix)}`; }
/* Antippen eines Zeichens: nächste Wertung. Gibt es einen Stapel, landet die Stelle dort, damit Claude die Auswertung verbessert */
const awWechsel=u=>u==="ok"?"teil":u==="teil"?"nein":"ok";
const awMelden=(id,x,stelle,zurueck)=>{ if(typeof stapelAuto==="function") stapelAuto(id,x,stelle,zurueck); };
const AW_HINWEIS=`<p class="small muted aw-hin">Die App urteilt nach Karten, Lektionen und Musteressay, ohne KI. Liegt sie daneben, tippe auf das Zeichen vor dem Punkt.</p>`;
/* Antippen eines Zeichens am Erwartungshorizont ändert die Wertung */
function awEssayBind(R,x,after){ document.querySelectorAll("[data-aw]").forEach(b=>b.onclick=()=>{ const j=+b.dataset.aw, alt=R.P[j]; R.man=R.man||{}; R.app=R.app||{}; if(!(j in R.app)) R.app[j]=alt; R.P[j]=alt===2?1:alt===1?0:2; R.man[j]=R.P[j]; const W=["nicht erfüllt","teilweise","erfüllt"];
    awMelden(x.id,`Essay: ${x.short||x.q.replace(/<[^>]+>/g,"").slice(0,90)}`,`Punkt „${R.y.k[j].replace(/<[^>]+>/g,"")}“, App: ${W[R.app[j]]}. Talib: ${W[R.P[j]]}.`,R.P[j]===R.app[j]); if(R.P[j]===R.app[j]) delete R.man[j]; after(); }); }
