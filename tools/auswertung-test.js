/* Prüft src/auswertung.js:  NODE_PATH=<Ordner mit playwright> node tools/auswertung-test.js
   Startet selbst einen kleinen Server, weil die Wortliste woerter.txt nachgeladen wird. Läuft ohne Lernstand. */
const {chromium}=require("playwright"), http=require("http"), fs=require("fs"), path=require("path"), root=path.join(__dirname,"..");
/* Echter Text von Talib (01.01.2027) und ein guter Text: erwartetes Urteil je Aussage */
const T1=[["Es gibt fünf Phasen: Demokratie, defekte Demokratie, schwach autoritär, stark autoritär und totalitär.","ok"],["Demokratie ist für z. B. Schlupener bereits eine, wenn Wahlen stattfinden.","ok"],["Autokratien sind im 21. Jahrhundert größtenteils weg.","nein"],["Polity bedeutet das Regelwerk, die Verfassung, der Staat bzw. das Regime.","ok"],["Politics sind die Parteien die gemeinsam bzw. gegeneinander antreten.","teil"],["Deren finaler Entschluss ist dann die Policy also das Programm.","ok"],["Es gibt enge (Lutz) und weite (Merkel) Demokratie.","nein"],["ZBES bedeutet Zentrales Bundes-Entscheidungssystem.","teil"],["AGIL bedeutet, Gemeinschaftlich, Zusammen und Werterhaltung der Muster.","teil"],["MINK bedeutet Intgraiton. Normen, Kommunikation","teil"]];
const T2=[["Politik ist soziales Handeln, bei dem Entscheidungen getroffen werden, die für alle verbindlich sind.","ok"],["Nach Weber ist Macht die Chance, seinen Willen auch gegen Widerstand durchzusetzen.","ok"],["Politics ist der Rahmen mit Institutionen und Regeln.","nein"],["Polity ist der Streit um Entscheidungen.","nein"],["Easton: Input (Forderungen und Unterstützung) geht ins politische System, daraus wird Output, dann gibt es Feedback.","ok"],["Der Gesetzgeber ist in der Demokratie selbst an Gesetze gebunden.","ok"],["Linz unterscheidet autoritäre und totalitäre Regime.","ok"],["Lauth hat drei Dimensionen: Freiheit, Gleichheit und Kontrolle","ok"],["Embeded Democracy von Merkel: In der Mitte das Wahlregime, drumherum politische Freiheiten, bürgerliche Rechte, Gewaltenkontrolle und effektive Regierungsgewalt.","ok"],["Autokratien überleben durch Legitimation, Repression und Kooptation.","ok"],["Staat = Gebiet, Volk, Gewalt (Jelinek)","ok"],["Empirisch heißt was ist und normativ heißt was sein soll.","ok"],["Reliabilität bedeutet, dass man das misst was man messen will.","nein"],["Die Zivilgesellschaft ist ein Teilregime.","nein"],["Keine Ahnung mehr, mir fällt nichts ein.","leer"]];
const FIX={Schlupener:"Schumpeter",Lutz:"Linz",ZBES:"ZPES",Intgraiton:"Integration",Embeded:"Embedded",Jelinek:"Jellinek"};
(async()=>{
  const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split("?")[0]).replace(/\/$/,"/index.html")); fs.readFile(f,(e,d)=>{ r.writeHead(e?404:200,{"Content-Type":f.endsWith(".html")?"text/html; charset=utf-8":"text/plain; charset=utf-8"}); r.end(e?"":d); }); }).listen(0);
  const b=await chromium.launch(), p=await (await b.newContext({serviceWorkers:"block"})).newPage(); let bad=0; const say=(ok,t)=>{ if(!ok) bad++; console.log((ok?"ok    ":"FEHLER")+" "+t); };
  p.on("pageerror",e=>say(false,"Konsole: "+e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForTimeout(500);
  const R=await p.evaluate(async([T1,T2])=>{ await awWoerter(); const o={fix:{}};
    o.satz=[...T1,...T2].map(([t,u])=>{ const A=awTrennen(awTeile(t),1).map(s=>awSatz(s,1)); A.forEach(s=>s.fix.forEach(f=>o.fix[f.von]=f.zu)); const W=["nein","leer","teil","ok"], r=A.map(s=>s.u).sort((a,b)=>W.indexOf(a)-W.indexOf(b))[0]; return [t,u,r]; });
    const d=(n,t)=>{ const r=awDump(n,t); return awSumme(r)/r.P.length; };
    o.talib=d(1,T1.map(x=>x[0]).join("\n")); o.gut=d(1,T2.map(x=>x[0]).join("\n")); o.leer=d(1,"Ich weiß leider gar nichts mehr und höre jetzt auf."); o.nix=awDump(1,"").A.length;
    /* Wortlaut der eigenen Karten muss bestehen, Karten einer fremden Sitzung nicht */
    const kt=n=>(CARDS[n]||[]).map(c=>awPlain(c.b).split("\n").filter(l=>!/^(Beispiel|Merke)/.test(l)).join(" ")).join("\n"), N=CHAPTERS.map(c=>c.n).filter(n=>(LESSONS[n]||[]).length);
    o.eigen=N.map(n=>[n,d(n,kt(n))]); o.fremd=N.map((n,i)=>[n,d(n,kt(N[(i+4)%N.length]))]);
    const KR=KREUZ.slice(), z={w:{},f:{}}; for(const x of KR){ const ix=KREUZ.indexOf(x); KREUZ.splice(ix,1); x.s.forEach(s=>{ const u=awSatz({t:awPlain(s[0]),a:0},x.ch).u, k=s[1]?"w":"f"; z[k][u]=(z[k][u]||0)+1; }); KREUZ.splice(ix,0,x); } o.z=z;
    let nein=0, ges=0; for(const k in LESSONS) for(const l of LESSONS[k]) for(const s of awTeile(awPlain(l.html))){ ges++; if(awSatz(s,+k).u==="nein") nein++; } o.nein=nein; o.ges=ges;
    o.es=ESSAYS.map((x,i)=>{ const y=ESSAYS[(i+17)%ESSAYS.length]; return [x.id,awAnteil(awEssay(x,x.m.map(awPlain).join("\n"))),awAnteil(awEssay(x,y.m.map(awPlain).join("\n")))]; });
    o.gl=ESSAYS.filter(x=>x.gl).map(x=>[x.id,awAnteil(awEssay(x,x.gl.map(awPlain).map(g=>g.slice(0,70)).join("\n"),"gl"))]);
    return o; },[T1,T2]);
  R.satz.forEach(([t,u,r])=>{ if(u!==r) say(false,`erwartet ${u}, ist ${r}: ${t}`); }); say(true,`${R.satz.filter(x=>x[1]===x[2]).length} von ${R.satz.length} Aussagen wie erwartet`);
  Object.entries(FIX).forEach(([a,b])=>{ if(R.fix[a]!==b) say(false,`Verschrieben: ${a} → ${R.fix[a]}, erwartet ${b}`); });
  const pz=x=>Math.round(x*100)+" %", mit=A=>A.reduce((a,x)=>a+x,0)/A.length;
  say(R.talib>=.25&&R.talib<.5,`Talibs Text: ${pz(R.talib)} (teilweise)`); say(R.gut>=.5,`guter Text: ${pz(R.gut)}`); say(R.leer===0&&R.nix===0,"leerer Text: 0 %");
  const se=R.eigen.filter(x=>x[1]<.5), sf=R.fremd.filter(x=>x[1]>=.5); say(!se.length,`eigener Kartenwortlaut besteht überall (Mittel ${pz(mit(R.eigen.map(x=>x[1])))})${se.length?": "+se.map(x=>x[0]+" "+pz(x[1])):""}`); say(!sf.length,`fremde Sitzung fällt durch (Mittel ${pz(mit(R.fremd.map(x=>x[1])))})${sf.length?": "+sf.map(x=>x[0]+" "+pz(x[1])):""}`);
  say((R.z.w.nein||0)<=1,`wahre Selbsttest-Aussagen als falsch gemeldet: ${R.z.w.nein||0}`); const fo=(R.z.f.ok||0)/Object.values(R.z.f).reduce((a,b)=>a+b,0); say(fo<=.15,`falsche Selbsttest-Aussagen als richtig gewertet: ${pz(fo)}`);
  say(R.nein<=5,`Sätze aus Lektionen als falsch gemeldet: ${R.nein} von ${R.ges}`);
  const ee=R.es.filter(x=>x[1]<.5), ef=R.es.filter(x=>x[2]>=.5); say(!ee.length,`Musteressays bestehen (Mittel ${pz(mit(R.es.map(x=>x[1])))})${ee.length?": "+ee.map(x=>x[0]+" "+pz(x[1])):""}`); say(ef.length<=2,`fremde Essays bestehen nicht, höchstens zwei mit verwandtem Thema (Mittel ${pz(mit(R.es.map(x=>x[2])))})${ef.length?": "+ef.map(x=>x[0]+" "+pz(x[2])):""}`);
  const gs=R.gl.filter(x=>x[1]<.5); say(!gs.length,`Gliederungsvorschlag besteht (Mittel ${pz(mit(R.gl.map(x=>x[1])))})${gs.length?": "+gs.map(x=>x[0]+" "+pz(x[1])):""}`);
  await b.close(); srv.close(); console.log(bad?`${bad} Fehler`:"Alles in Ordnung"); process.exit(bad?1:0);
})();
