/* ================= Alles aufschreiben (freies Abrufen, wortgleich in Politik I, BiWi II und Wirtschaft II) =================
   Forschung: Freies Abrufen mit anschließender Rückmeldung gehört zu den wirksamsten Formen des Abrufübens
   (Rowland 2014, g ≈ 0,8). Kurze Texte aus dem Gedächtnis bringen so viel wie lange Texte mit offenem Buch
   (Studie „Two routes to the same place“: quick closed-book essays). Genau das verlangt der Essay.
   Ablauf (seit 01.01.2027): Die Uhr startet mit dem ersten Buchstaben. Ist die Zeit um, ist das Feld zu und die App wertet sofort aus
   (auswertung.js): jede Aussage einzeln, Verschriebenes, fehlende Themen, Gesamturteil. Kein Abhaken mehr.
   Der laufende Text liegt nur auf diesem Gerät (KEY-lauf), damit er nach einem Neustart nicht weg ist.
   Ergebnis in state.dump[n] = {p, max, t, w, k, u, x} (p in halben Punkten je Thema, k = Versuche, u = Urteil, x = Text). */
/* Zeit nach Umfang: etwa eine halbe Minute je Thema, 5 bis 10 Minuten */
const dumpMin=n=>Math.min(10,Math.max(5,Math.ceil((LESSONS[n]||[]).reduce((a,_,i)=>a+awSoll(n,i),0)/2)));
const dumpReady=()=>courseChs().filter(ch=>(LESSONS[ch.n]||[]).some(x=>lessonState(x.id)));
function pickDump(){ const R=dumpReady(), d=state.dump||{}; return R.slice().sort((a,b)=>((d[a.n]||{}).t||0)-((d[b.n]||{}).t||0))[0]; }
const DUMP_LAUF=KEY+"-lauf";
function openDump(n){ let l=null; try{ l=JSON.parse(lsGet(DUMP_LAUF)||"null"); }catch(e){} if(l&&(Date.now()-l.t0>864e5||!chOf(l.n))) l=null;
  if(l&&(!n||n===l.n)&&chOf(l.n).c===state.course){ cur.dp={n:l.n, phase:"write", t0:l.t0, text:l.text}; go("dump"); return; }
  const ch=n?chOf(n):pickDump(); cur.dp={n:ch&&ch.n, phase:"write", t0:0, text:""}; go("dump"); }
let dumpTimer=null;
function renderDump(){
  clearInterval(dumpTimer);
  const D=cur.dp, n=D.n, ch=n&&chOf(n), back=sess?"Heute":"Üben", backFn=()=>go(sess?"home":"practice");
  if(!ch){ $("#app").innerHTML=`${backTo(back)}<h1>Alles aufschreiben</h1><div class="block"><p class="muted" style="margin:0">Lies zuerst eine Lektion. Dann kannst du hier aufschreiben, was hängen geblieben ist.</p></div>`; bindCrumb(backFn); return; }
  const min=dumpMin(n), last=(state.dump||{})[n], left=()=>D.t0?D.t0+min*60000-Date.now():min*60000;
  const head=z=>`${backTo(back)}<p class="eyebrow">Alles aufschreiben · ${ch.c?COURSES[ch.c].short+" · ":""}${chLabel(n)}${z}</p>
    <h1>${ch.title}</h1>`;
  const fertig=um=>{ if(D.phase!=="write") return; clearInterval(dumpTimer); D.phase="check"; D.um=!!um; D.used=D.t0?Math.min(Date.now()-D.t0,min*60000):0; lsDel(DUMP_LAUF);
    const ta=$("#dt"); if(ta){ ta.disabled=true; } $("#app").classList.add("aw-wart"); awWoerter().then(()=>{ $("#app").classList.remove("aw-wart"); D.R=awDump(n,D.text); dumpSichern(D); if(view==="dump"){ renderDump(); window.scrollTo(0,0); } }); };
  if(D.phase==="write"){
    if(D.t0&&left()<=0){ fertig(true); return; }
    awWoerter();
    const others=dumpReady().filter(c=>c.n!==n);
    $("#app").innerHTML=`${head(last?` · zuletzt ${awZahl(last.p)} von ${last.max}`:"")}
      <div class="block"><p class="small" style="margin:0"><b>Auftrag:</b> Schreib alles auf, was du zu ${AW_EINH} noch weißt: Begriffe, Namen, Modelle, Zusammenhänge. Je Gedanke eine Zeile, Stichworte reichen. Nicht nachschauen.</p>
        <p class="small muted" style="margin:6px 0 0">Die Uhr startet, wenn du losschreibst. Nach ${min} Minuten ist Schluss und die App wertet aus.</p></div>
      <div class="etop"><span class="small muted">${min} Minuten</span><span class="clock" id="dtime">${mmss(left())}</span></div>
      <div class="essay"><textarea id="dt" style="min-height:14rem" placeholder="Alles, was dir einfällt …">${esc(D.text)}</textarea><p class="wc" id="dwc">${wordCount(D.text)} Wörter</p></div>
      <div class="row" style="margin-top:8px"><button class="btn" id="dDone">Fertig, auswerten</button>${others.length&&!D.t0?`<button class="btn ghost" id="dOther">${AW_ANDER}</button>`:""}</div>`;
    const ta=$("#dt"); if(typeof attachDictation==="function") attachDictation(ta);
    const uhr=()=>{ clearInterval(dumpTimer); dumpTimer=setInterval(()=>{ const c=$("#dtime"); if(!c||view!=="dump"){ clearInterval(dumpTimer); return; } const l=left(); c.textContent=mmss(l); c.classList.toggle("knapp",l<30000); if(l<=0) fertig(true); },250); };
    ta.oninput=e=>{ if(D.phase!=="write") return; if(D.t0&&left()<=0){ fertig(true); return; } D.text=e.target.value; if(!D.t0&&D.text.trim()){ D.t0=Date.now(); const o=$("#dOther"); if(o) o.remove(); uhr(); } $("#dwc").textContent=wordCount(D.text)+" Wörter"; lsSet(DUMP_LAUF,JSON.stringify({n,t0:D.t0||Date.now(),text:D.text})); };
    $("#dDone").onclick=()=>fertig(false);
    if($("#dOther")) $("#dOther").onclick=()=>{ const o=others.sort((a,b)=>(((state.dump||{})[a.n]||{}).t||0)-(((state.dump||{})[b.n]||{}).t||0))[0]; openDump(o.n); };
    if(D.t0) uhr();
  } else {
    const R=D.R; if(!R) return; const leer=!R.A.length, p=awSumme(R), q=p/R.P.length, M=awReihe(R), L=LESSONS[n], minu=Math.max(1,Math.round((D.used||0)/60000));
    const sitzt=R.P.map((x,i)=>[i,x]).filter(([,x])=>x===2).map(([i])=>L[i].t), satz=[sitzt.length?`<b>Sitzt:</b> ${sitzt.slice(0,3).map(t=>"„"+t+"“").join(", ")}.`:"", M.length?`<b>Als Nächstes:</b> ${M.slice(0,2).map(i=>"„"+L[i].t+"“").join(", ")}.`:"Alle Themen waren dabei."].filter(Boolean).join(" ");
    const thema=i=>`<button class="titem aw-m" data-li="${i}"><span class="t">${L[i].t}</span><span class="d">${inl(awKern(n,i))}</span></button>`, halb=R.P.map((x,i)=>[i,x]).filter(([,x])=>x===1).map(([i])=>i);
    $("#app").innerHTML=`${head(leer?"":` · ${R.w} Wörter in ${minu===1?"1 Minute":minu+" Minuten"}${D.um?", Zeit um":""}`)}
      ${leer?`<div class="block"><p style="margin:0">Du hast nichts aufgeschrieben, darum gibt es nichts auszuwerten. Unten steht, worum es in ${AW_EINH} geht.</p></div>`:awKopf(awUrteil(q),q,p,R.P.length,"Themen",satz)}
      ${leer?"":`<section class="block"><h3>Deine Aussagen</h3>${R.A.map((s,i)=>{ const v=R.A[i-1], th=x=>x&&x.li.length&&(x.man||x.u)!=="nein"?x.li[0][0]:-1; return awSatzHTML(s,i,n,th(s)>=0&&th(s)===th(v)); }).join("")}</section>${awFixHTML(R.fix)}`}
      ${M.length?`<section class="block"><h3>${leer?"Die Themen":"Das fehlte noch"}</h3><div class="tlist">${M.slice(0,4).map(thema).join("")}</div>${M.length>4?`<details class="tief"><summary><span class="tt">Weitere ${M.length-4} Themen</span></summary><div class="tlist">${M.slice(4).map(thema).join("")}</div></details>`:""}</section>`:""}
      ${halb.length&&!leer?`<section class="block"><h3>Angerissen, da geht mehr</h3><div class="tlist">${halb.map(thema).join("")}</div></section>`:""}
      <div class="row" style="margin-bottom:6px">${sess?(leer?"":sessBtn()):`<button class="btn" id="dAus">Fertig</button>`}<button class="btn ghost" id="dNeu">Noch einmal schreiben</button></div>
      ${leer?"":`<button class="qlink" id="dCl">Für Claude kopieren</button><div id="dCopy"></div><p class="small muted aw-hin">Die App urteilt nach den Karten und Lektionen, ohne KI. Liegt sie daneben, tippe auf das Zeichen vor der Aussage.</p>`}`;
    document.querySelectorAll("[data-li]").forEach(b=>b.onclick=()=>showLessonSheet({n,i:+b.dataset.li}));
    document.querySelectorAll("[data-aw]").forEach(b=>b.onclick=()=>{ const s=R.A[+b.dataset.aw]; s.man=awWechsel(s.man||s.u); const gl=s.man===s.u; awMelden("dump-"+n,`${chLabel(n)}: „${s.t}“`,`App: ${AW_WORT[s.u]}${s.note?" ("+s.note+")":""}. Talib: ${AW_WORT[s.man]}.`,gl); if(gl) delete s.man; awPunkte(R); dumpSichern(D); const y=window.scrollY; renderDump(); window.scrollTo(0,y); });
    if($("#dAus")) $("#dAus").onclick=backFn;
    $("#dNeu").onclick=()=>{ cur.dp={n, phase:"write", t0:0, text:""}; renderDump(); window.scrollTo(0,0); };
    if($("#dCl")) $("#dCl").onclick=()=>copyForClaude(awClaudeText(R,D.text),"#dCopy");
  }
  bindCrumb(backFn);
}
/* Ergebnis speichern: von selbst, sobald ausgewertet ist; Änderungen von Hand überschreiben denselben Versuch */
function dumpSichern(D){ const R=D.R; if(!R||!R.A.length) return; state.dump=state.dump||{}; const h=state.dump[D.n]||{k:0}, p=awSumme(R);
  state.dump[D.n]={p,max:R.P.length,t:Date.now(),w:R.w,k:D.saved?h.k:h.k+1,u:awUrteil(p/R.P.length).k,x:D.text.slice(0,4000)}; if(!D.saved){ D.saved=true; logDay(); } save(); }
