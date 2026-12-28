/* ================= Vorab-Check für offene Texte (28.12., Politik I und Wirtschaft II) =================
   Läuft ohne KI im Gerät: Je Punkt des Erwartungshorizonts sucht die App die Schlüsselwörter, die auch das Muster an dieser Stelle nutzt
   (seltene Wörter zählen mehr, Wortendungen sind egal), und hakt gut gedeckte Punkte vor. Das ist eine Prognose: Sie erkennt Begriffe, nicht,
   ob ein Satz fachlich stimmt. Alle Haken bleiben änderbar. Aufgabe x = {q, k:[…], m: Text oder Absätze}. Test: python3 tools/check-test.py */
const CK_STOP=new Set("aber alle allem allen aller alles als also am an ander andere anderen anderer auch auf aus bei beide beiden beim bin bis bleibt da dabei dafür dagegen daher damit dann daran darauf daraus darf darin darüber das dass davon dazu dem den denen denn dennoch der deren des deshalb dessen die dies diese diesem diesen dieser dieses doch dort durch eben ein eine einem einen einer eines einige er erst es etwa etwas für ganz gar gegen genau gibt gut haben hat hatte hier hinter ich ihr ihre ihrem ihren ihrer ihres im immer in indem ins ist ja je jede jedem jeden jeder jedes jedoch kann kaum kein keine keinen keiner können könnte lassen lässt mal man mehr mehrere mehrerer mein meine mindestens mit muss müssen nach neben nicht nichts noch nur ob oder ohne sehr sein seine seinem seinen seiner seit sich sie sind so sogar solche soll sollen sollte sondern sonst sowie statt über um und uns unter viel viele vielen vom von vor war waren was weg weil weiter weitere welche welcher wenig wenn wer werden wie wieder will wird wo wurde wurden zu zum zur zwar zwei zwischen drei vier fünf eins zwei beispiel beispiele beispielen genannt nennt erklärt erläutert dargestellt korrekt richtig benannt begründet begründete begründeter eigene eigener eigenes position fazit einleitung punkt punkte merkmale mindestens knapp klar aufgabe frage aussage etwa jeweils wichtig form formen erste ersten zweite zweiten dritte weitere wirklich insgesamt außerdem zugleich schließlich and the of".split(" "));
const ckNorm=s=>String(s||"").replace(/<[^>]+>/g," ").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
const CK_STOPN=new Set([...CK_STOP].map(ckNorm));
const ckStem=w=>{ let s=w; if(s.length>5) s=s.replace(/(ungen|heiten|keiten|innen)$/,m=>m.slice(0,-2)).replace(/(ern|em|en|er|es|e|s|n)$/,""); return s; };
const ckRaw=t=>String(t||"").replace(/<[^>]+>/g," ").match(/[\p{L}\d][\p{L}\d&-]*/gu)||[];
/* Wörter eines Textes: Stamm → Wort, wie es dort steht */
function ckWords(t){ const M=new Map(); for(const w of ckRaw(t)) for(const p of w.includes("-")?[w,...w.split("-")]:[w]){ const n=ckNorm(p).replace(/-/g,""); if(n.length<3&&!/^\d/.test(n)&&p!==p.toUpperCase()) continue; if(CK_STOPN.has(n)||n.length<2) continue; const s=ckStem(n); if(!M.has(s)) M.set(s,p); } return M; }
/* Findet einen Stamm im Text, auch in Zusammensetzungen und mit anderer Endung */
function ckHas(S,s){ if(S.has(s)) return true; if(s.length<5) return false; const kern=s.slice(0,Math.max(5,Math.ceil(s.length*.75))); for(const x of S.keys()) if(x.length>=5&&(x.startsWith(kern)||(s.length>=6&&x.includes(s))||(x.length>=6&&s.includes(x)))) return true; return false; }
let CK_DF=null;
/* Wie selten ist ein Wort? Gezählt über alle Aufgaben der App */
function ckIdf(s){ if(!CK_DF){ CK_DF=new Map(); const D=ckAll(); for(const x of D) for(const w of ckWords([x.q,...x.k,...[].concat(x.m)].join(" ")).keys()) CK_DF.set(w,(CK_DF.get(w)||0)+1); CK_DF.n=D.length; } return Math.log((CK_DF.n+1)/((CK_DF.get(s)||0)+.5)); }
const ckParas=x=>(Array.isArray(x.m)?x.m:String(x.m).split(/\n+/)).filter(p=>p.trim());
/* Schlüsselwörter je Punkt: aus dem Punkt selbst und aus dem Absatz des Musters, der am besten dazu passt */
const CK_KEY=new Map();
function ckKeys(x){ if(CK_KEY.has(x)) return CK_KEY.get(x);
  const Q=ckWords(x.q), P=ckParas(x).map(ckWords), M=ckWords(ckParas(x).join(" ")), pw=(s)=>ckHas(Q,s)?.35:1;
  const own=x.k.map(k=>[...ckWords(k)].filter(([s])=>ckHas(M,s)).map(([s,w])=>({s,w,g:ckIdf(s)*pw(s)})));
  const out=x.k.map((k,j)=>{ const K=own[j]; if(P.length<2) return K;
    let b=0, bs=-1; P.forEach((p,i)=>{ const v=K.reduce((a,t)=>a+(ckHas(p,t.s)?t.g:0),0); if(v>bs){ bs=v; b=i; } });
    const have=new Set(K.map(t=>t.s)), fremd=[...P[b]].filter(([s,w])=>!have.has(s)&&!ckHas(Q,s)&&(/^[A-ZÄÖÜ]/.test(w)||s.length>8)).map(([s,w])=>({s,w,g:ckIdf(s)*.4,x:true})).sort((a,c)=>c.g-a.g).slice(0,12);
    return K.length<3?K.concat(fremd):K; });
  CK_KEY.set(x,out); return out; }
const CK_FAZIT=/\b(insgesamt|fazit|zusammenfassend|abschließend|im ergebnis|daher|deshalb|folglich|letztlich|alles in allem|meiner (ansicht|meinung)|aus meiner sicht|unterm strich|überzeug|halte ich|spricht mehr|\bich\b|\beher\b|\bsomit\b|\balso\b|\bbleibt\b|\bam ende\b|\bbesser\b|leitfrage)/i;
const CK_GEGEN=/(\bjedoch\b|\ballerdings\b|\bdagegen\b|\bandererseits\b|\bzwar\b|\beinwand|\beinwände|\bkritik|\bdennoch\b|\btrotzdem\b|\bhingegen\b|\bgleichwohl\b|\bdem steht|\bgegen (diese|die|eine|den|das))/i;
const CK_BSP=/(\bbeispiel|\bzum beispiel\b|\betwa\b|\bz\. ?b\.|\bso (hat|zeigt|wurde)|\b(19|20)\d\d\b)/i;
/* Ergebnis je Punkt: r 2 = gut gedeckt, 1 = teilweise, 0 = nicht gefunden; found und miss zum Anzeigen */
function ckRun(x,text){
  const T=ckWords(text), abs=String(text||"").split(/\n+/).filter(p=>p.trim()), n=ckRaw(text).length;
  const satz=String(text||"").match(/[^.!?\n]+[.!?]*/g)||[], anf=satz.slice(0,Math.max(3,Math.ceil(satz.length*.2))).join(" "), ende=satz.slice(-Math.max(2,Math.ceil(satz.length*.22))).join(" ");
  const it=x.k.map((k,j)=>{
    if(/^(begründetes |eigenes |abgewogenes )?(fazit|schluss|urteil|abschließend)|fazit mit|eigene (position|stellungnahme)/i.test(k)&&x.k.length>3){ const ok=n>60&&CK_FAZIT.test(ende); return {r:ok?2:0,found:[],miss:[],hint:ok?"Schluss mit Urteil erkannt":"kein deutlicher Schluss erkannt"}; }
    if(/einleitung|problemstellung/i.test(k)&&x.k.length>3){ const Q=[...ckWords(x.q).keys()].filter(s=>ckIdf(s)>.8), h=Q.filter(s=>ckHas(ckWords(anf),s)).length, ok=n>60&&h>=Math.min(2,Q.length); return {r:ok?2:0,found:[],miss:[],hint:ok?"Einstieg greift die Frage auf":"Einstieg greift die Frage nicht auf"}; }
    const K=ckKeys(x)[j]; if(!K.length) return {r:0,found:[],miss:[],hint:"kann die App nicht prüfen"};
    const F=K.filter(t=>ckHas(T,t.s)), sum=K.reduce((a,t)=>a+t.g,0), v=sum?F.reduce((a,t)=>a+t.g,0)/sum:0, echt=F.filter(t=>t.g>.6).length;
    /* Wenig Eigenes im Punkt („Mindestens zwei Kritikpunkte“): abgehakt wird nur bei sehr vielen Fachwörtern der passenden Musterstelle, sonst nur Fundstellen */
    if(K.some(t=>t.x)){ const h=F.length; return {r:h>=6&&F.some(t=>!t.x&&t.g>.6)?2:h>=3?1:0, found:F.sort((a,b)=>b.g-a.g).map(t=>t.w).slice(0,4), miss:[]}; }
    const mark=l=>l.filter(t=>!t.x).sort((a,b)=>b.g-a.g).map(t=>t.w);
    return {r:v>=.62&&(echt>=2||K.length<3)?2:v>=.34&&echt?1:0, v, found:mark(F).slice(0,4), miss:mark(K.filter(t=>!F.includes(t))).slice(0,3)}; });
  return {n,abs:abs.length,it,fazit:CK_FAZIT.test(ende),gegen:CK_GEGEN.test(text),bsp:CK_BSP.test(text)};
}
/* Haken vorbelegen (nur gut gedeckte Punkte) */
const ckPre=(x,text)=>{ const c={}; if(ckRaw(text).length<8) return c; ckRun(x,text).it.forEach((i,j)=>{ if(i.r===2) c[j]=true; }); return c; };
const ckNote=i=>{ const f=i.found.length?`gefunden: ${i.found.map(esc).join(", ")}`:"", m=i.miss.length?`fehlt: ${i.miss.map(esc).join(", ")}`:""; return `<small class="cknote ck${i.r}">${i.hint||[f,i.r<2?m:""].filter(Boolean).join(" · ")||"nichts Passendes gefunden"}</small>`; };
/* Kopf über dem Erwartungshorizont. soll = Wortzahl der Prüfung (0 = keine Vorgabe); lang = Essay mit Aufbau */
function ckHead(R,soll,lang){
  if(R.n<8) return "";
  const z=(ok,t)=>`<li class="${ok?"ok":""}">${t}</li>`, g=R.it.filter(i=>i.r===2).length, h=R.it.filter(i=>i.r===1).length;
  return `<div class="block ckbox"><h3>Vorab-Check</h3><p style="margin:0">${g} von ${R.it.length} Punkten erkannt${h?`, ${h} teilweise`:""}.</p>
    ${lang?`<ul class="ckl">${soll?z(R.n>=soll*.8&&R.n<=soll*1.4,`${R.n} Wörter, Ziel etwa ${soll}`):z(R.n>=250,`${R.n} Wörter`)}${z(R.abs>=4,R.abs===1?"1 Absatz, besser je Gedanke einer":`${R.abs} Absätze`)}${z(R.gegen,R.gegen?"Gegenargument erkannt":"kein Gegenargument erkannt")}${z(R.bsp,R.bsp?"Beispiel erkannt":"kein Beispiel erkannt")}${z(R.fazit,R.fazit?"Urteil am Schluss":"kein Urteil am Schluss erkannt")}</ul>`:""}
    <p class="small muted" style="margin:8px 0 0">Die App sucht Schlüsselwörter und hakt Erkanntes vor. Ob ein Satz fachlich stimmt, prüfst du selbst oder Claude.</p></div>`;
}
const ckAll=()=>ESSAYS;
