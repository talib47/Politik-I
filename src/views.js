/* ================= Zeichenfläche für den Stift (Schreibfeld auf Karten) ================= */
function drawSurface(c,strokes){
  const ctx=c.getContext("2d"); let penSeen=false, curS=null;
  const color=()=>getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#8A2E3B";
  function size(){ const r=c.getBoundingClientRect(), dpr=window.devicePixelRatio||1; c.width=r.width*dpr; c.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); draw(); }
  function draw(){ const r=c.getBoundingClientRect(); ctx.clearRect(0,0,r.width,r.height); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=color();
    for(const s of strokes){ for(let i=1;i<s.length;i++){ ctx.lineWidth=s[i][2]; ctx.beginPath(); ctx.moveTo(s[i-1][0]*r.width,s[i-1][1]*r.height); ctx.lineTo(s[i][0]*r.width,s[i][1]*r.height); ctx.stroke(); } } }
  const pt=e=>{ const r=c.getBoundingClientRect(); const p=e.pressure&&e.pointerType==="pen"?e.pressure:.5; return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,1.2+p*2.6]; };
  c.onpointerdown=e=>{ if(e.pointerType==="pen") penSeen=true; if(penSeen&&e.pointerType==="touch") return; curS=[pt(e)]; strokes.push(curS); try{c.setPointerCapture(e.pointerId);}catch(x){} };
  c.onpointermove=e=>{ if(!curS) return; const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e]; for(const ev of evs) curS.push(pt(ev)); draw(); };
  c.onpointerup=c.onpointercancel=()=>{ curS=null; };
  size(); window.addEventListener("resize",size);
  return {undo(){ strokes.pop(); draw(); }, clear(){ strokes.length=0; draw(); }};
}

/* ================= Fortschritt ================= */
function lessonState(id){ return (state.lessons||{})[id]; }
function cardBox(id){ return (state.box||{})[id]||0; }
function chapterProgress(n){
  const L=LESSONS[n]||[], K=CARDS[n]||[], X=kreuzOf(n), W=essaysOf(n);
  if(!L.length) return null;
  const l=L.filter(x=>lessonState(x.id)).length/L.length;
  const Kk=K.filter(isKern), kk=Kk.length?Kk:K, k=kk.length? kk.filter(x=>cardBox(x.id)>=3).length/kk.length : 1;
  const x=X.length? X.filter(i=>(kzStat(i.id)||{}).best===4).length/X.length : 1;
  const w=W.length? W.filter(i=>essayScore(i.id)).length/W.length : 1;
  const parts=[[l,.3,1],[k,.3,K.length],[x,.2,X.length],[w,.2,W.length]].filter(p=>p[2]);
  const wsum=parts.reduce((s,p)=>s+p[1],0);
  return {l,k,x,w,total:Math.round(parts.reduce((s,p)=>s+p[0]*p[1],0)/wsum*100)};
}
/* Was ist als Nächstes dran? Theorie zuerst, dann Karten, Selbsttest, Schreiben */
function nextStep(){
  for(const ch of courseChs()){ const n=ch.n; if(!isReady(n)) continue;
    const L=LESSONS[n], li=L.findIndex(x=>!lessonState(x.id));
    if(li>=0) return {label:`Sitzung ${ch.no} · Theorie`, title:L[li].t, go:()=>openLesson(n,li), lesson:true};
    if((CARDS[n]||[]).some(x=>!isSeen(x.id))) return {label:`Sitzung ${ch.no} · Karten`, title:"Begriffe festigen", go:()=>openCards(n)};
    if(kreuzOf(n).some(x=>!kzStat(x.id))) return {label:`Sitzung ${ch.no} · Selbsttest`, title:"Wahr oder falsch?", go:()=>openKreuz(n)};
    if(essaysOf(n).some(x=>!essayScore(x.id))) return {label:`Sitzung ${ch.no} · Schreiben`, title:"Essay-Fragen üben", go:()=>openEssay(n)};
  }
  if(!readyNs().length) return null;
  return {label:"Wiederholen", title:"Gemischt üben hält alles frisch", go:()=>openCards(0)};
}

/* ================= Navigation ================= */
let view="home", cur={};
const TABS=[["home","Lernpfad"],["practice","Üben"],["stats","Statistik"]];
const TAB_OF={home:"home",chapter:"home",lesson:"home",sessdone:"home",mixdone:"home",kreuz:"practice",cards:"practice",practice:"practice",stats:"stats",exam:"practice",essay:"practice",recall:"practice",who:"practice",terms:"practice",outline:"practice"};
function renderNav(){
  $("#nav").innerHTML=TABS.map(([k,l])=>`<button data-v="${k}"${TAB_OF[view]===k?' aria-current="page"':""}>${NAV_ICONS[k]||""}<span>${l}</span></button>`).join("");
  $("#nav").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.v));
}
function go(v){ view=v; const a=$("#app"); a.classList.remove("vin"); void a.offsetWidth; a.classList.add("vin"); render(); window.scrollTo(0,0); }
function render(){ renderNav(); ({home:renderHome,chapter:renderChapter,lesson:renderLesson,cards:renderCards,practice:renderPractice,stats:renderStats,exam:renderExam,essay:renderEssay,kreuz:renderKreuz,recall:renderRecall,who:renderWho,terms:renderTerms,outline:renderOutline,dump:renderDump,sessdone:renderHome,mixdone:renderHome})[view](); addSwitch(); updateSessBar(); }
const backTo=label=>`<button class="crumb" id="crumb">← ${label}</button>`;
function bindCrumb(fn){ const b=$("#crumb"); if(b) b.onclick=fn; }
const chLabel=n=>{ const c=chOf(n); return c?"Sitzung "+c.no:""; };
/* Aktionen je Tag, gesamt (days) und je Hälfte (daysC, seit 28.12.). Tage davor gehören zur Vorlesung, weil das Seminar noch nicht geübt war. */
function logDay(){ const k=today(), C=state.daysC, c=state.course; state.days[k]=(state.days[k]||0)+1; C[c]=C[c]||{}; C[c][k]=(C[c][k]||0)+1; }
function dayCount(k){ const C=state.daysC||{}, mit=["vl","se"].some(c=>(C[c]||{})[k]); return mit?(C[state.course]||{})[k]||0:state.course==="vl"?state.days[k]||0:0; }
const sessKey=()=>today()+(state.course==="se"?"-se":"");
const copyForClaude=(text,holder)=>copyText(text,holder);

/* Umschalter Vorlesung / Seminar oben auf den Übersichtsseiten (wie in der W&G-I-App) */
function addSwitch(){
  if(!["home","practice","stats"].includes(view)||sess) return;
  $("#app").insertAdjacentHTML("afterbegin",`<div class="switch" role="group" aria-label="Veranstaltung wählen">
    ${["vl","se"].map(c=>`<button data-c="${c}" aria-pressed="${state.course===c}">${COURSES[c].short}<small>${COURSES[c].who}</small></button>`).join("")}</div>`);
  document.querySelectorAll(".switch button").forEach(b=>b.onclick=()=>{ if(state.course===b.dataset.c) return; state.course=b.dataset.c; save(); render(); window.scrollTo(0,0); });
}

/* ================= Lernpfad ================= */
function renderHome(){
  const C=COURSES[state.course], nx=nextStep(), ready=readyNs().length;
  const chapRow=ch=>{ const p=chapterProgress(ch.n);
    return `<button class="chap${p?"":" off"}" data-n="${ch.n}" ${p?"":"disabled"}>
      <span class="no">${ch.no}</span><span class="t">${ch.title}</span>${p?`<span class="chip ${p.total>=80?"l3":p.total>0?"l2":""}">${p.total} %</span>`:`<span class="chip soon">${ch.date||"folgt"}</span>`}
      <span class="d">${ch.teaser}</span>${p?`<span class="bar"><i style="width:${p.total}%"></i></span>`:""}
    </button>`; };
  const chs=courseChs();
  $("#app").innerHTML=`
    <p class="eyebrow">${C.eyebrow}</p>
    <h1>${C.title}</h1>
    ${countdownBlock()}
    ${uploadsBlock()}
    ${ready?todayBlock():""}
    ${leistBlock()}
    ${homeReview()}
    ${nx&&ready?`<div class="block"><p class="eyebrow">Als Nächstes · ${nx.label}</p><h2>${nx.title}</h2><button class="btn ghost" id="goNext">Weiter lernen</button></div>`:""}
    ${chs.length?`<p class="sect"><span>Sitzungen</span><button class="allnlm" data-dl="0" aria-label="Alles herunterladen">Alle ${DL_ICON}</button></p><div class="block"><div class="tlist">${chs.map(ch=>isReady(ch.n)?`<div class="chaprow">${chapRow(ch)}<button class="chapdl" data-dl="${ch.n}" aria-label="${esc(ch.title)} herunterladen">${DL_ICON}</button></div>`:chapRow(ch)).join("")}</div></div>`:""}
    ${examInfoBlock()}
    ${state.course==="vl"?essayHowTo():seHowTo()}`;
  if($("#goNext")) $("#goNext").onclick=nx.go;
  if($("#goSess")) $("#goSess").onclick=()=>{ if(sess) runStep(); else startSession(); };
  /* Die ganze Platte „Heute“ startet die Einheit, nicht nur der Knopf (aus BiWi II) */
  const td=$(".block.today"); if(td&&$("#goSess")) td.onclick=e=>{ if(e.target.closest("a,button")) return; $("#goSess").click(); };
  bindReview();
  document.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>showExportSheet(+b.dataset.dl));
  document.querySelectorAll(".chap").forEach(b=>b.onclick=()=>{ if(b.disabled) return; cur.ch=+b.dataset.n; go("chapter"); });
}
/* So wird geprüft: aus den Unterlagen (Folie Sitzung 1; Seminar laut Modulbeschreibung) */
function examInfoBlock(){
  const T=examDateTs(), days=T?Math.ceil((T-dayStart())/864e5):null;
  const when=T?`${fmtDate(T)} ${new Date(T).getFullYear()}${days>0?`, noch <b>${days} Tage</b>`:days===0?", <b>heute</b>":""}`:"steht noch nicht fest";
  if(state.course==="vl") return `<div class="block"><h2>So wird geprüft</h2>
    <div class="klist">
      <b>Form</b><span><b>Essay, 60 Minuten</b>, schriftlich am PC in der PC-Hall</span>
      <b>Bewertung</b><span>unbenotet, also nur bestehen</span>
      <b>Termin</b><span>${when}, <b>15–16 Uhr</b> (HISinOne). Zweittermin laut Folie 04.03.2027, 14–15 Uhr</span>
      <b>Anmeldung</b><span>erledigt, zugelassen im 1. Versuch. Abmelden geht bis 7 Tage vorher.</span>
      <b>Hilfen</b><span>Fragen und kurze Essay-Aufgabe auf Acemate (Moodle), Q&amp;A am 21.01.</span>
    </div>
    <p class="small muted" style="margin:0">Quelle: Folie „Modulprüfung“ vom 15.10., Uhrzeit aus HISinOne (28.12.). Die Folie nennt 14–15 Uhr, verbindlich ist HISinOne. In der Projektbeschreibung steht „Klausur“, die Folie gilt.</p></div>`;
  return `<div class="block"><h2>So wird geprüft</h2>
    <div class="klist">
      <b>Form</b><span><b>Essayklausur, 60 Minuten</b>, in Präsenz in der PC-Hall Essen (A-009), keine Hilfsmittel</span>
      <b>Aufgabe</b><span>ein Essay von <b>etwa 500 Wörtern</b> zu <b>einer von drei Fragen</b>. Die Fragen kommen aus den Themen der wöchentlichen Präsentationen. Fünf Beispiele von Schwarz: drei in Block I, Lektion 1, dazu Erweiterung (Block VII) und Demokratiedefizit (Block IX).</span>
      <b>Bewertung</b><span>bestanden oder nicht bestanden. Vier Kriterien: Aufbau und Struktur, Argumentation (roter Faden, analytischer Rahmen), Fachwissen, Anwendung des fachspezifischen Wissens. Je Kriterium „gut“, „hinreichend“ oder „unzureichend“. Bestanden, wenn kein Kriterium unzureichend ist.</span>
      <b>Termin</b><span>${when}, 8–10 Uhr, 60 Minuten Schreibzeit. Nachschreiben: noch offen, angefragt ist der 04.03.2027</span>
      <b>Themen</b><span>Die <b>drei beliebtesten</b> der acht Blockthemen (II bis IX) werden Klausurthemen. Vorabstimmung in Moodle unter 17.12., endgültig abgestimmt wird in der Abschlusssitzung am 28.01. (Zoom). Die genauen Fragen gibt es erst am Klausurtag.</span>
    </div>
    <p class="small muted" style="margin:0">Quelle: Verlaufsplan, Folien vom 29.10. und 17.12. und Moodle-Kurs von Dr. Oliver Schwarz. Die Projektbeschreibung nennt noch Bieber und „Klausur“, es gilt der Verlaufsplan.</p></div>
  <div class="block"><h2>Weitere Anforderungen</h2>
    <div class="klist">
      <b>Lektüre</b><span>Textgrundlage jeder Sitzung vorbereitend lesen</span>
      <b>Presseschau</b><span>etwa 10 Minuten, vertonte PPT als MP4 (siehe unten)</span>
    </div></div>`;
}
function essayHowTo(){
  return `<div class="block">
    <h2>Wie schreibe ich das Essay? <span class="erg">Ergänzung</span></h2>
    <p class="small muted">Allgemeine Regeln für Essay-Prüfungen in der Politikwissenschaft, nicht von Schwanholz. Was sie genau erwartet, klärt das Q&amp;A am 21.01.</p>
    <ol class="gl">
      <li><b>Frage zerlegen</b> (3 Min.): Was ist der Operator? „Erläutern“ heißt erklären mit Beispiel, „diskutieren“ heißt Für und Wider abwägen, „beurteilen“ heißt am Ende Stellung beziehen.</li>
      <li><b>Gliederung skizzieren</b> (7 Min.): Einleitung, zwei bis vier Argumentationsschritte, Fazit. Zu jedem Schritt die Autoren notieren.</li>
      <li><b>Einleitung:</b> Thema, zentraler Begriff mit Definition (mit Autor), Fragestellung, kurzer Fahrplan.</li>
      <li><b>Hauptteil:</b> je Absatz ein Gedanke. Begriff erklären, mit Autor belegen, an einem Land oder Beispiel zeigen.</li>
      <li><b>Fazit:</b> Frage direkt beantworten, eigene begründete Einschätzung, Grenzen nennen.</li>
      <li><b>Schluss</b> (5 Min.): Durchlesen, Fachbegriffe prüfen.</li>
    </ol></div>`;
}
/* Seminar: Presseschau (Studienleistung) und Essay-Hinweise, nach dem Verlaufsplan von Dr. Schwarz */
function seHowTo(){
  const open=Date.now()<new Date(2026,10,5).getTime();
  return `<div class="block"><h2>Presseschau (Studienleistung)</h2>
    ${open?`<p class="small" style="margin:0 0 8px"><b>Thema wählen bis Mi 04.11., 23:59</b> in Moodle unter „Vergabe Presseschauen und Referate“.</p>`:`<p class="small"><b>Dein Termin: 09.1 Presseschau</b> zu Block IX „Die EU: effizient, effektiv und demokratisch?“ (Do 21.01., Textgrundlage Abels 2020). Abgabe <b>Mi 20.01., 12 Uhr</b>.</p><p class="small muted">In HISinOne heißt die Presseschau „Vortrag“ (31.03.2027, ohne Uhrzeit). Das ist vermutlich nur ein Platzhalter, es zählt die Abgabe am 20.01. Der Termin 09.1 ist noch nicht bestätigt: Eine PDF nennt 04.1, die Rückfrage an Dr. Schwarz läuft.</p>`}
    <div class="klist">
      <b>Länge</b><span>nicht länger als 10 Minuten (ein Referat höchstens 25 Minuten)</span>
      <b>Inhalt</b><span>Presseberichte der <b>vergangenen Woche</b> zu seminarrelevanten Themen</span>
      <b>Zeitungen</b><span>FAZ, Handelsblatt, Süddeutsche, Welt; dazu FAS, Welt am Sonntag, Die Zeit</span>
      <b>Folien</b><span>PPT mit Schlagzeilen und ggf. Bildern, Grafiken, Tabellen oder Textstellen. Vorbild: Presseschau des Deutschlandfunks</span>
      <b>Abgabe</b><span>Folien selbst vertonen, <b>nur als MP4</b> auf Sciebo hochladen, Link (ohne Passwortschutz) und PDF der Folien per Mail an Dr. Schwarz, <b>am Vortag der Sitzung bis 12 Uhr</b></span>
    </div>
    ${open?"":`<h3>Fahrplan</h3>
    <div class="klist">
      <b>13.–19.01.</b><span>Artikel der Woche vor der Sitzung sammeln, die Presseschau des Deutschlandfunks täglich als Wegweiser <span class="erg">Annahme zum Zeitraum</span></span>
      <b>So 17.–Mo 18.01.</b><span>drei Themen wählen, Folien bauen</span>
      <b>Di 19.01.</b><span>Sprechtext, vertonen (etwa 10 Min.), als MP4 speichern</span>
      <b>Mi 20.01.</b><span>bis 12 Uhr: MP4 auf Sciebo, Link und PDF per Mail an Dr. Schwarz</span>
    </div>
    <h3>Folienplan für 10 Minuten <span class="erg">Ergänzung</span></h3>
    <ol class="gl">
      <li><b>Titel</b>: Presseschau, Zeitraum, Name (20 s)</li>
      <li><b>Überblick</b>: die drei Themen der Woche (40 s)</li>
      <li><b>Je Thema zwei Folien</b>: Schlagzeilen aus zwei bis drei Zeitungen nebeneinander, ein Zitat oder eine Grafik, dann die Einordnung mit einem Seminarbegriff, etwa Demokratiedefizit, Input- und Output-Legitimität (je etwa 2,5 Min.)</li>
      <li><b>Fazit</b>: Was zeigt die Woche über Effizienz, Effektivität und Demokratie der EU? (1 Min.)</li>
      <li><b>Quellen</b>: Zeitung, Datum, Titel (20 s)</li>
    </ol>`}
    <p class="small muted" style="margin:0">Anleitungen zum Vertonen (Windows und Mac) sind im Verlaufsplan verlinkt. Für Gliederung, Folien und Sprechtext kannst du mich im Projekt-Chat fragen.</p></div>
  <div class="block">
    <h2>Wie schreibe ich das Essay bei Schwarz? <span class="erg">Ergänzung</span></h2>
    <p class="small muted">Vorgaben aus dem Verlaufsplan: etwa 500 Wörter, 60 Minuten, eine von drei Fragen, vier Kriterien. Die Schritte darunter sind allgemeine Regeln, keine Vorgaben von Schwarz.</p>
    <ol class="gl">
      <li><b>Frage wählen</b> (5 Min.): alle drei lesen, die nehmen, zu der dir Autoren und ein Beispiel einfallen.</li>
      <li><b>Gliedern</b> (10 Min.): These, zwei bis drei Argumente mit Autor, ein Gegenargument, Fazit. 500 Wörter sind nur fünf bis sechs Absätze.</li>
      <li><b>Einleitung</b> (ca. 80 Wörter): Thema, zentraler Begriff, Fragestellung, deine These.</li>
      <li><b>Hauptteil</b> (ca. 330 Wörter): je Absatz ein Argument. Begriff klären (Fachwissen), auf die Frage beziehen (Anwendung), begründen (Argumentation).</li>
      <li><b>Fazit</b> (ca. 80 Wörter): Frage direkt beantworten, Position begründen, Grenze nennen.</li>
      <li><b>Durchlesen</b> (5 Min.): Roter Faden? Jedes der vier Kriterien sichtbar?</li>
    </ol>
    <h3>So soll der Text klingen</h3>
    <p class="small muted">Aus der Handreichung, auf die Schwarz in Moodle verweist (Röckelein, Universität Göttingen, 2011). Sie gilt eigentlich für Essays von 3 bis 8 Seiten. Deckblatt, Literaturverzeichnis und Seitenränder sind hier weggelassen, Schwarz nennt sie für die Klausur nicht.</p>
    <ul class="gl">
      <li><b>Standpunkt zuerst:</b> Die Einleitung beantwortet die Frage schon kurz, der Hauptteil begründet sie.</li>
      <li><b>Ein Absatz, ein Argument:</b> Der erste Satz sagt, worum es geht. Keine Zwischenüberschriften.</li>
      <li><b>Autoren kurz im Satz nennen:</b> keine Fußnoten, wenige Zitate.</li>
      <li><b>Schluss ohne Neues:</b> Das Fazit folgt aus dem Text und bringt kein weiteres Argument.</li>
      <li><b>Kurz und aktiv:</b> kurze Sätze, lieber Verben als Substantive, wenige Adjektive.</li>
      <li><b>Sachlich:</b> keine Umgangssprache, keine Witze, keine Polemik, keine Füllsätze.</li>
      <li><b>„Ich“ selten, „wir“ und „uns“ nie.</b></li>
      <li><b>Abkürzungen ausschreiben,</b> außer „d. h.“ und „z. B.“. Fremdwörter nur, wenn du sie sicher kennst.</li>
    </ul></div>`;
}
/* Unklar markierte Lektionen auf der Startseite */
function lessonRef(id){ for(const ch of courseChs()){ const i=(LESSONS[ch.n]||[]).findIndex(x=>x.id===id); if(i>=0) return {n:ch.n,i,t:LESSONS[ch.n][i].t,ch:"Sitzung "+ch.no}; } return null; }
function homeReview(){
  const unc=Object.keys(state.unclear||{}).map(lessonRef).filter(Boolean);
  if(!unc.length) return "";
  return `<div class="block"><h3>Nochmal anschauen</h3><p class="small muted" style="margin:0 0 4px">Als unklar markiert. Tippe in der Lektion auf „Jetzt verstanden“, wenn es sitzt.</p><div class="tlist">${unc.map(r=>`<button class="titem rv" data-n="${r.n}" data-i="${r.i}"><span class="t">${r.t}</span><span class="chip unk">unklar</span><span class="d">${r.ch}</span></button>`).join("")}</div></div>`;
}
function bindReview(){ document.querySelectorAll(".rv").forEach(b=>b.onclick=()=>openLesson(+b.dataset.n,+b.dataset.i)); }

/* ================= Sitzung ================= */
function renderChapter(){
  const n=cur.ch, ch=chOf(n), p=chapterProgress(n);
  const L=LESSONS[n]||[], K=CARDS[n]||[], X=kreuzOf(n), W=essaysOf(n), WH=whoOf(n), Q=allQuestions().filter(q=>q.n===n);
  const nl=L.filter(x=>lessonState(x.id)).length, qd=Q.filter(q=>{ const s=qInfo(q.id); return s&&s.due<=Date.now(); }).length;
  const nx=X.filter(x=>(kzStat(x.id)||{}).best===4).length, nw=W.filter(x=>essayScore(x.id)).length;
  $("#app").innerHTML=`${backTo("Lernpfad")}
    <p class="eyebrow">${COURSES[ch.c].short} · Sitzung ${ch.no} · ${ch.date} · ${p.total} % geschafft</p>
    <h1>${ch.title}</h1>
    ${ch.lit?`<p class="small muted">${ch.lit}</p>`:""}
    <div class="block"><div class="modes">
      <button class="mode" id="mL"><span class="t">Theorie</span><span class="n">${nl}/${L.length}</span></button>
      ${K.length?`<button class="mode" id="mK"><span class="t">Karten</span><span class="n">${dueCards(n).length} fällig</span><span class="d">Noch neu: ${kernOffen(n).length} Kernkarten, ${K.filter(x=>!isSeen(x.id)&&!isKern(x)).length} zur Vertiefung. Kernkarten kommen zuerst.</span></button>`:""}
      ${Q.length?`<button class="mode" id="mQ"><span class="t">Verständnisfragen</span><span class="n">${qd} fällig</span></button>`:""}
      ${WH.length?`<button class="mode" id="mW2"><span class="t">Was gehört wohin?</span><span class="n">${WH.filter(x=>(state.who||{})[x.id]&&state.who[x.id].last).length}/${WH.length}</span></button>`:""}
      ${X.length?`<button class="mode" id="mX"><span class="t">Selbsttest</span><span class="n">${nx}/${X.length} fehlerfrei</span></button>`:""}
      ${nl?`<button class="mode" id="mD"><span class="t">Alles aufschreiben</span><span class="n">${(state.dump||{})[n]?awZahl(state.dump[n].p)+"/"+state.dump[n].max:"neu"}</span></button>`:""}
      ${W.length?`<button class="mode" id="mO"><span class="t">Gliederung in 10 Minuten</span><span class="n">${W.filter(x=>(state.outl||{})[x.id]).length}/${W.length}</span></button>
      <button class="mode" id="mW"><span class="t">Essay schreiben</span><span class="n">${nw}/${W.length}</span></button>`:""}
    </div></div>
    <div class="block"><h3>Lektionen</h3><div class="tlist">${L.map((x,i)=>{ const s=lessonState(x.id);
      return `<button class="titem" data-i="${i}"><span class="t">${i+1}. ${x.t}</span>${isUnclear(x.id)?`<span class="chip unk">unklar</span>`:`<span class="chip ${s?(s.ok?"l3":"l2"):""}">${s?(s.ok?"sicher":"gelesen"):"offen"}</span>`}</button>`;}).join("")}</div></div>
    <div class="block"><h3>Theorie mitnehmen</h3>${exportList(n)}</div>`;
  bindCrumb(()=>go("home")); bindExport(n);
  $("#mL").onclick=()=>openLesson(n,Math.max(0,L.findIndex(x=>!lessonState(x.id))));
  if($("#mK")) $("#mK").onclick=()=>openCards(n);
  if($("#mQ")) $("#mQ").onclick=()=>{ const due=Q.filter(q=>{ const s=qInfo(q.id); return s&&s.due<=Date.now(); }); openRecall(due.length?due.slice(0,8):shuffle(Q).slice(0,8),n); };
  if($("#mW2")) $("#mW2").onclick=()=>openWho(8,n);
  if($("#mX")) $("#mX").onclick=()=>openKreuz(n);
  if($("#mO")) $("#mO").onclick=()=>openOutline(n);
  if($("#mD")) $("#mD").onclick=()=>openDump(n);
  if($("#mW")) $("#mW").onclick=()=>openEssay(n);
  document.querySelectorAll(".titem[data-i]").forEach(b=>b.onclick=()=>openLesson(n,+b.dataset.i));
}

/* ================= Lektion ================= */
function openLesson(n,i){ cur.ch=n; cur.li=i; cur.ans={}; cur.shown={}; go("lesson"); }
/* Tabellen in Lektionen aufbereiten: Begriffspaare ohne Kopfzeile werden Liste (Begriff fett),
   Tabellen mit Kopfzeile werden Gegenüberstellung, die auf dem Handy gestapelt wird */
/* Lektüre und Ergänzung zugeklappt (31.12.): Das Auge trifft zuerst nur den Kern. Fragt „Kurz prüfen“ nach etwas aus dem Kasten,
   bleibt er offen, damit keine Frage etwas Ungelesenes verlangt. */
function foldBoxes(root,x){
  const low=t=>t.toLowerCase(), words=t=>new Set(low(t).match(/[a-zäöüß]{7,}/g)||[]);
  const kern=root.cloneNode(true); kern.querySelectorAll(".litbox,.ergbox").forEach(b=>b.remove()); const kt=low(kern.textContent);
  root.querySelectorAll(".litbox,.ergbox").forEach(b=>{
    /* ein Beispiel hilft sofort: grün und offen statt zugeklappt */
    const h0=b.querySelector(":scope>b:first-child"); if(h0&&/^((Lektüre|Ergänzung)[:,]? )?Beispiel/.test(h0.textContent.trim())&&b.textContent.length<620){ h0.textContent=h0.textContent.trim().replace(/^(Lektüre|Ergänzung)[:,]? /,""); b.className="merk bspk"; return; }
    const lit=b.classList.contains("litbox"), h=b.querySelector(":scope>b:first-child"), art=lit?"Lektüre":"Ergänzung";
    let t=h?h.textContent.trim():""; if(h) h.remove(); t=t.replace(/^(Lektüre|Ergänzung|Empfehlung)( zu(r|m|n)?( den)? )?[:,]?\s*/,m=>/ zu/.test(m)?"Zu "+m.replace(/^.* zu(r|m|n)?/,(q,r)=>r?"zu"+r:"").replace(/^zu/,"").trim()+" ":""); t=t.trim()||(lit?"Aus der Lektüre":"Gut zu wissen"); t=t[0].toUpperCase()+t.slice(1);
    const bt=low(b.textContent), offen=!!x&&x.check.some(c=>[...words(c.o[c.a]+" "+c.q)].filter(w=>bt.includes(w.slice(0,9))&&!kt.includes(w.slice(0,9))).length>=2);
    const d=document.createElement("details"); d.className="tief"; d.open=offen; const s=document.createElement("summary"), i=document.createElement("div");
    s.innerHTML=`<span class="tt"></span><span class="ta">${art}</span>`; s.querySelector(".tt").textContent=t; i.append(...b.childNodes); d.append(s,i); b.replaceWith(d); }); }
function enhanceLesson(root,x){
  foldBoxes(root,x);
  root.querySelectorAll("p.small.muted").forEach(p=>{ const m=p.textContent.match(/^Für deinen GL-Unterricht: ?/); if(!m||p.closest(".tief")) return; const d=document.createElement("details"); d.className="tief"; d.innerHTML=`<summary><span class="tt">Für deinen GL-Unterricht</span><span class="ta"></span></summary><div><p>${p.innerHTML.slice(p.innerHTML.indexOf(":")+1).trim()}</p></div>`; p.replaceWith(d); });
  root.querySelectorAll(".merk").forEach(m=>{ const b=m.querySelector(":scope>b:first-child"), t=b?b.textContent.trim():""; if(/^Beispiel/.test(t)) m.classList.add("bspk"); else if(/^(Das bleibt hängen|Kernsatz|Merksatz|Kurz gesagt)$/.test(t)) m.classList.add("kern"); });
  /* Tabelle mit Zwischenüberschriften über die ganze Breite: je Abschnitt eine Liste */
  root.querySelectorAll("table.kvq").forEach(t=>{ const R=[...t.rows]; if(!R.length||!R.some(r=>r.cells.length===1)||!R.every(r=>r.cells.length<=2)) return;
    const w=document.createElement("div"); w.className="abschn"; let d=null;
    R.forEach(r=>{ if(r.cells.length===1){ const p=document.createElement("p"); p.className="dh"; p.innerHTML=r.cells[0].innerHTML; w.append(p); d=null; return; }
      if(!d){ d=document.createElement("div"); d.className="dlist"; w.append(d); } const b=document.createElement("b"), s=document.createElement("span"); b.innerHTML=r.cells[0].innerHTML; s.innerHTML=r.cells[1].innerHTML; d.append(b,s); });
    t.replaceWith(w); });
  root.querySelectorAll("table.kvq").forEach(t=>{
    const rows=[...t.rows]; if(!rows.length) return;
    const head=rows[0].querySelectorAll("th").length===rows[0].cells.length && rows[0].cells.length>1;
    if(!head && rows.every(r=>r.cells.length===2)){
      const d=document.createElement("div"); d.className="dlist";
      rows.forEach(r=>{ const b=document.createElement("b"), s=document.createElement("span"); b.innerHTML=r.cells[0].innerHTML; s.innerHTML=r.cells[1].innerHTML; d.append(b,s); });
      t.replaceWith(d); return;
    }
    if(head){
      const H=[...rows[0].cells].map(c=>c.textContent.trim());
      const body=rows.slice(1); if(!body.length) return;
      const tight=rows.every(r=>[...r.cells].every(c=>c.textContent.trim().length<=18))||H.length===2&&body.every(r=>r.cells[0].textContent.trim().length<=22);
      const tb=document.createElement("table"); tb.className="cmp"+(tight?" tight":"");
      tb.innerHTML=`<thead><tr>${H.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body.map(r=>{
        if(r.cells.length===1||r.cells[0].colSpan>1) return `<tr><th scope="row" colspan="${H.length}">${r.cells[0].innerHTML}</th></tr>`;
        const c=[...r.cells]; return `<tr><th scope="row"${H[0]?` data-l="${esc(H[0])}"`:""}>${c[0].innerHTML}</th>${c.slice(1).map((x,j)=>`<td data-l="${esc(H[j+1]||"")}"><span>${x.innerHTML}</span></td>`).join("")}</tr>`; }).join("")}</tbody>`;
      t.replaceWith(tb);
    }
  });
}
function renderLesson(){
  const n=cur.ch, L=LESSONS[n], x=L[cur.li];
  const allAns=x.check.every((_,j)=>cur.ans[j]!==undefined), inSess=sess&&sess.steps[sess.i]&&sess.steps[sess.i].k==="lesson";
  $("#app").innerHTML=`${backTo(chLabel(n))}
    <p class="eyebrow">${chLabel(n)} · Lektion ${cur.li+1} von ${L.length}</p>
    <article class="block lesson"><h1>${x.t}</h1>${x.html}</article>
    <div class="block"><h3>Kurz prüfen</h3>${x.check.map((c,j)=>qBlock(c,j,cur.ans[j],(cur.shown||{})[j],j===0)).join("")}</div>
    <div class="block unc">${isUnclear(x.id)
      ?`<span class="small" style="flex:1;min-width:12rem"><b>Als unklar markiert.</b> Den Prompt kannst du in Claude einfügen.</span><button class="btn ghost small" id="uncCopy">Prompt nochmal kopieren</button><button class="btn small" id="uncOk">Jetzt verstanden</button>`
      :`<button class="qlink" id="uncSet">Verstehe ich nicht, Frage für Claude kopieren</button>`}<div id="uncBox" style="width:100%"></div></div>
    <div class="lnav">
      ${cur.li>0?`<button class="btn ghost" id="prev">← Vorherige</button>`:"<span></span>"}
      ${allAns&&inSess?sessBtn():allAns?(cur.li<L.length-1?`<button class="btn" id="next">Nächste Lektion →</button>`:`<button class="btn" id="fin">Zur Übersicht</button>`):`<span class="small muted">Beantworte die Fragen, dann geht es weiter.</span>`}
    </div>`;
  enhanceLesson($("article.lesson"),x);
  bindCrumb(()=>go("chapter"));
  const keep=f=>{ const y=window.scrollY; f(); renderLesson(); window.scrollTo(0,y); };
  document.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>keep(()=>{ cur.shown[+b.dataset.show]=true; }));
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.q, k=+b.dataset.k; if(cur.ans[j]!==undefined) return; cur.ans[j]=k; qGrade(qid(x.id,j),k===x.check[j].a,k===-1);
    if(x.check.every((_,q)=>cur.ans[q]!==undefined)){ const ok=x.check.every((c,q)=>cur.ans[q]===c.a); state.lessons[x.id]={ok, t:Date.now()}; }
    logDay(); save(); keep(()=>{});
  });
  const unc=()=>copyText(unclearPrompt(n,x),"#uncBox");
  if($("#uncSet")) $("#uncSet").onclick=()=>{ state.unclear[x.id]=Date.now(); save(); keep(()=>{}); unc(); };
  if($("#uncCopy")) $("#uncCopy").onclick=unc;
  if($("#uncOk")) $("#uncOk").onclick=()=>{ delete state.unclear[x.id]; save(); toast("Markierung entfernt"); keep(()=>{}); };
  if($("#prev")) $("#prev").onclick=()=>openLesson(n,cur.li-1);
  if($("#next")) $("#next").onclick=()=>openLesson(n,cur.li+1);
  if($("#fin")) $("#fin").onclick=()=>go("chapter");
}
/* Rückmeldung zu Verständnisfragen: warum diese Wahl falsch ist, was richtig ist */
function feedback(c,a){
  if(a===c.a) return `<div class="fb good"><p class="fh">Richtig</p><p>${inl(c.ex)}</p></div>`;
  if(a===-1) return `<div class="fb idk"><p class="fh">Kommt morgen noch einmal</p><p>${inl(c.ex)}</p></div>`;
  const why=c.w&&c.w[a];
  return `<div class="fb bad"><p class="fh">Nicht ganz</p>${why?`<p>${inl(why)}</p>`:""}<p${why?' class="leise"':""}>${inl(c.ex)}</p></div>`;
}
/* „Verstehe ich nicht“: Markierung und fertiger Prompt für Claude */
const isUnclear=id=>!!(state.unclear||{})[id];
function unclearPrompt(n,x){
  const d=document.createElement("div"); d.innerHTML=x.html;
  d.querySelectorAll("li").forEach(li=>li.prepend("- ")); d.querySelectorAll("p,div,li,tr,h3").forEach(el=>el.append("\n"));
  d.querySelectorAll("td,th").forEach(el=>el.append(" | "));
  const txt=d.textContent.replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
  const ch=chOf(n), C=COURSES[ch.c];
  return `Ich lerne für das Modul Grundlagen Politik I (UDE, Lehramt GyGe), ${C.short} „${C.title}“ bei ${C.who}. Die Prüfung ist ${ch.c==="vl"?"ein Essay von 60 Minuten":"eine Essayklausur: etwa 500 Wörter in 60 Minuten zu einer von drei Fragen, bestanden oder nicht"}. Diese Lektion verstehe ich noch nicht.

Sitzung ${ch.no}: ${ch.title}
Lektion: ${x.t}

Lektionstext:
${txt}

Bitte erkläre mir das einfacher: kurze Sätze, Fachbegriffe kurz erklärt, mit einem Beispiel aus Deutschland oder aus der Schule. Bleib bei den Begriffen und Autoren der Vorlesung und erfinde nichts dazu. Stell mir danach zwei Kontrollfragen. Die Lösungen bitte erst, wenn ich geantwortet habe.`;
}

/* ================= Karten (Karteikasten, Fächer 0–5) ================= */
/* Alte Schreibweise der Rückseiten in das gemeinsame Textformat (format.js) übersetzen:
   „A vs. B“ mit Zeilen „Merkmal: a / b“ wird Gegenüberstellung, einfache Zeilen werden Aufzählung */
function toRich(c){
  const all=String(c.b).split("\n").map(s=>s.trim()).filter(Boolean), exs=all.filter(l=>EXRE.test(l)), lines=all.filter(l=>!EXRE.test(l));
  if(exs.length) return [toRich({f:c.f,b:lines.join("\n")})].concat(exs).join("\n");
  if(lines.length===1) return lines[0];
  const vs=c.f.split(/\s+vs\.\s+/), kv=/^([^:]{1,38}):\s+(.+)$/;
  if(vs.length===2 && lines.every(l=>kv.test(l)&&l.match(kv)[2].includes(" / ")))
    return ["| | "+vs.map(x=>x.replace(/[?:]$/,"").replace(/\s*\([^()]*\)$/,"")).join(" | ")].concat(lines.map(l=>{ const m=l.match(kv), p=m[2].split(" / "); return `| ${m[1]} | ${p[0]} | ${p.slice(1).join(" / ")}`; })).join("\n");
  return lines.map(l=>EXRE.test(l)||/^\d+[.)] /.test(l)||/^[-•] /.test(l)||/^([^:=⇒]{1,42}): (.+)$/.test(l)&&!/[.!?]$/.test(l.split(":")[0])&&!/,\s/.test(l.split(":")[0])?l:"- "+l).join("\n");
}
/* Beispiele heben sich von Aufzählungen ab: eigener Absatz mit Etikett, damit „drei Merkmale + Beispiel“ nicht wie vier Merkmale wirkt */
const EXRE=/^(Beispiele?|Bsp\.|z\. ?B\.|Merke)(\s+[^:]{1,24})?:?\s+/i;
function exHTML(l){ const m=l.match(EXRE), lab=(m[1]+(m[2]||"")).replace(/^Bsp\.$/i,"Beispiel").replace(/^z\. ?B\.$/i,"Beispiel"); return `<div class="cb-ex${m[1]==="Merke"?" mk":""}"><span class="exl">${inl(lab)}</span><span>${inl(l.slice(m[0].length))}</span></div>`; }
/* Kartenrückseite (31.12.): ein Satz ist eine Definition und steht groß, zwei Begriffe stehen nebeneinander, Listen bleiben Listen,
   ein Bild ersetzt die Liste, die es zeigt. Darunter höchstens ein Beispiel (grün). */
function cardBack(c){ const up=s=>s.replace(/^(\**)([a-zäöü])/,(m,a,b)=>a+b.toUpperCase()), punkt=s=>/[.!?“]$/.test(s)?s:s+".";
  /* Begriff: ein Satz, ein Beispiel, darunter leise die typische Verwechslung */
  if(c.t){ const x=c.t, rev=c.id.startsWith("br-"); return `${x.lang?`<p class="lang">${inl(x.lang)}</p>`:""}<p class="def">${rev?`<b>${inl(x.s)}</b>`:inl(punkt(up(x.bed)))}</p>${exHTML("Beispiel: "+x.bsp)}${x.falle?`<p class="nv"><b>Achtung</b> ${inl(x.falle)}</p>`:""}`; }
  /* Eine Aussage ist eine Definition, auch wenn ein Doppelpunkt darin steht */
  const L=String(c.b||"").split("\n").map(s=>s.trim()).filter(Boolean), ex=L.filter(l=>EXRE.test(l)), S=L.filter(l=>!EXRE.test(l));
  if(!c.rich&&S.length===1&&!/^[-•|$]|^\d+[.)] /.test(S[0])&&!(typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id])) return `<p class="def">${inl(S[0])}</p>${ex.map(exHTML).join("")}`;
  const d=document.createElement("div"); d.innerHTML=richText(c.rich||toRich(c)); const id=typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id];
  if(id){ [...d.children].forEach(x=>{ if(!x.matches(".cb-ex,p")) x.remove(); }); d.insertAdjacentHTML("afterbegin",fig(id,true)); }
  const K=[...d.children].filter(x=>!x.matches(".cb-ex,.fg"));
  if(K.length===1&&K[0].tagName==="P") K[0].className="def";
  else if(K[0]&&K[0].tagName==="P") K[0].classList.add("def");
  d.querySelectorAll(".dlist").forEach(l=>{ const E=[...l.children], len=t=>Math.max(...E.filter(e=>(e.tagName==="B")===t).map(e=>e.textContent.length)); if(len(true)>20&&len(false)<46) l.classList.add("weit"); if(l.children.length!==4) return; const [a,b,x,y]=l.children; const p=document.createElement("div"); p.className="paar"; [[a,b],[x,y]].forEach(z=>{ const t=document.createElement("div"); t.append(...z); p.append(t); }); l.replaceWith(p); });
  return d.innerHTML; }
/* Lernstand als fünf kleine Punkte statt „Stufe x von 5“ (aus BiWi II) */
const lvlDots=b=>`<span class="lvl" role="img" aria-label="Sitzt ${b} von 5" title="Sitzt ${b} von 5">${[1,2,3,4,5].map(k=>`<i class="${k<=b?"on":""}"></i>`).join("")}</span>`;
const DECK_NAME={b:"Begriffe", br:"Begriffe umgekehrt"};
const deckLabel=n=>DECK_NAME[n]?"Begriffe":n?chLabel(n):"Üben";
const deckBack=n=>DECK_NAME[n]?go("terms"):n?go("chapter"):go("practice");
function allCards(n){
  if(DECK_NAME[n]) return (CARDS[n]||[]).filter(x=>termCourse(x.id)===state.course);
  if(n) return CARDS[n]||[];
  return courseChs().flatMap(c=>CARDS[c.n]||[]).concat(allCards("b"),allCards("br"));
}
const cardWhere=id=>{ const n=cardChapter(id), ch=n&&chOf(n); return ch?chLabel(n):""; };
function chapterOfCard(id){ for(const ch of CHAPTERS) if((CARDS[ch.n]||[]).some(x=>x.id===id)) return "Sitzung "+ch.no+" · "+ch.title; return ""; }
const INTERVAL=[0,0,1,3,7,16];   // Tage bis zur nächsten Abfrage je Fach; Fach 5 erneut gewusst: 35 Tage
const dayStart=(t=Date.now())=>{ const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
const isSeen=id=>!!(state.box||{})[id];
const isDue=id=>isSeen(id) && ((state.due||{})[id]||0)<=Date.now();
/* Roter Faden (28.12., aus BiWi II): Alles Gemischte (Tageseinheit, Üben) nimmt nur begonnene Sitzungen der gewählten Hälfte. Begonnen heißt:
   eine Lektion gelesen oder drei Karten gesehen; die erste Sitzung gilt immer. voll=true (Übungsaufgaben): nur Sitzungen ohne offene Lektion.
   Wer eine Sitzung nur über die Karten begonnen hat, bekommt alles daraus. */
const kapHalb=n=>{ const L=LESSONS[n]||[], g=L.filter(x=>lessonState(x.id)).length; return g>0&&g<L.length; };
const isRead=c=>{ const r=lessonFor(c); return !r||!!lessonState(LESSONS[r.n][r.i].id); };
const freshCards=n=>{ const F=allCards(n).filter(x=>!isSeen(x.id)); return (kapHalb(n)&&!DECK_NAME[n]?F.filter(isRead):F).sort((a,b)=>isKern(b)-isKern(a)); };
function kapSet(voll){ return new Set(courseChs().filter((ch,i)=>isReady(ch.n)&&(i===0||LESSONS[ch.n].some(x=>lessonState(x.id))||(CARDS[ch.n]||[]).filter(x=>isSeen(x.id)).length>=3)&&(!voll||!kapHalb(ch.n))).map(ch=>ch.n)); }
const kapPos=n=>{ const i=CHAPTERS.findIndex(c=>c.n===n); return i<0?999:i; };
let CARD_CH=null;
function cardChapter(id){ if(!CARD_CH){ CARD_CH={}; CHAPTERS.forEach(ch=>(CARDS[ch.n]||[]).forEach(c=>CARD_CH[c.id]=ch.n)); TERMS.forEach(t=>{ CARD_CH["b-"+t.id]=CARD_CH["br-"+t.id]=t.ch; }); } return CARD_CH[id]||0; }
function dueCards(n){ const S=n?null:kapSet(); return allCards(n).filter(x=>isDue(x.id)&&(!S||S.has(cardChapter(x.id)))).sort((a,b)=>((state.due||{})[a.id]||0)-((state.due||{})[b.id]||0)); }
function openCards(n,free,deck){ cur.cardCh=n; cur.free=!!free; cur.deck=deck?deck.slice():(free?buildDeck(n):buildDueDeck(n)); cur.ci=0; cur.flip=false; cur.right=0; cur.unsure=0; cur.typed=""; cur.tyOpen=false; cur.hist=[]; cur.requeued={}; cur.n0=cur.deck.length;
  cur.intro={}; cur.introDone={}; if(!cur.free) cur.deck.forEach(c=>{ if(!isSeen(c.id)) cur.intro[c.id]=true; }); go("cards"); }
function buildDueDeck(n){
  const due=dueCards(n), fr=n?freshCards(n):[], fresh=n&&!fr.length&&!due.length? allCards(n).filter(x=>!isSeen(x.id)) : fr;
  return due.concat(fresh).slice(0,Math.max(10,Math.min(due.length,30)));
}
function buildDeck(n){
  const pool=allCards(n).slice(), deck=[];
  while(deck.length<Math.min(10,pool.length)){
    const w=pool.map(x=>[6,5,4,3,2,1][cardBox(x.id)]); let r=Math.random()*w.reduce((a,b)=>a+b,0), i=0;
    for(;i<pool.length;i++){ r-=w[i]; if(r<=0) break; } deck.push(pool.splice(Math.min(i,pool.length-1),1)[0]);
  }
  return deck;
}
/* Nicht sichere Karten kommen am Ende der Runde wieder, aber gedeckelt (03.12., aus BiWi II): je Karte höchstens zweimal
   und insgesamt höchstens halb so viele Wiederholungen, wie die Runde Karten hatte. Was nicht sitzt, ist morgen wieder fällig. */
const RQ_PER_CARD=2;
function canRequeue(id){ const n0=cur.n0||cur.deck.length, used=Object.values(cur.requeued||{}).reduce((a,b)=>a+b,0);
  return (cur.requeued[id]||0)<RQ_PER_CARD && used<Math.ceil(n0/2); }
/* Lernen im Spiel (03.12., aus BiWi II): Eine neue Karte zeigt sich zuerst zum Kennenlernen (umdrehen, lesen, weiter ohne
   Bewertung) und kommt am Ende der Runde als Abfrage wieder. Die Lektion bleibt als „Mehr dazu“ auf der Rückseite. */
const isIntro=c=>!cur.free && cur.intro && cur.intro[c.id] && !(cur.introDone||{})[c.id];
/* Zähler: erst „Karte x von n“ der ursprünglichen Runde, danach „Abfrage“ (neue Karten) bzw. „Nochmal“ */
function cardCount(){ const n0=cur.n0||cur.deck.length, D=cur.deck, c=D[cur.ci], ask=c&&!isSeen(c.id)&&(cur.introDone||{})[c.id];
  return cur.ci<n0? {lab:"Karte", i:cur.ci, n:n0} : {lab:ask?"Abfrage":"Nochmal", i:cur.ci-n0, n:D.length-n0}; }
function lessonFor(c){ const ch=CHAPTERS.find(x=>(CARDS[x.n]||[]).some(y=>y.id===c.id)), L=ch&&LESSONS[ch.n]; if(!L||!L.length) return null;
  const src=(c.f+" "+(c.b||"")+" "+(c.rich?JSON.stringify(c.rich):"")).toLowerCase().replace(/<[^>]+>/g," ");
  const words=[...new Set(src.match(/[a-zäöüß]{6,}/g)||[])];
  let best=null, bs=1; L.forEach((x,i)=>{ const t=(x.t+" "+x.html).toLowerCase(); const sc=words.filter(w=>t.includes(w)).length; if(sc>bs){ bs=sc; best={n:ch.n,i}; } });
  return best; }
function showLessonSheet(ref){ const x=LESSONS[ref.n][ref.i]; const el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",x.t);
  let h=nb(x.html); if(typeof figSVG==="function") h=h.replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figSVG(id,true));
  el.innerHTML=`<div class="sheetin lsheet"><div class="row between"><p class="eyebrow">aus der Lektion</p><button class="btn ghost lclose" aria-label="Schließen">Schließen</button></div><article class="lesson"><h2>${x.t}</h2>${h}</article></div>`;
  const close=()=>{ el.remove(); document.removeEventListener("keydown",esc,true); }; const esc=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } };
  el.onclick=e=>{ if(e.target===el||e.target.closest(".lclose")) close(); }; el.onpointerdown=e=>e.stopPropagation();
  document.addEventListener("keydown",esc,true); enhanceLesson(el.querySelector(".lesson")); document.body.appendChild(el); el.querySelector(".lclose").focus(); }
/* Klausurhinweis, Fundstelle (Folie, Seite, Empfehlung) oder Jahr, das sonst nicht auf der Karte steht: leise unten auf der Rückseite; die übrigen Kontextzeilen stehen nicht mehr auf der Karte */
const cardQuelle=c=>{ const t=c.erg?(CARD_CTX[c.id]||"").replace(/^Ergänzung( · )?/,""):CARD_CTX[c.id]||""; const jahr=(t.match(/\d{4}/g)||[]).some(j=>!(c.f+c.b).includes(j)); return jahr||/Klausur|Fragenkatalog|Empfehlung|Ergänzung|Folien? \d|(^|· )S\. \d/.test(t)?`<p class="quelle">${inl(t)}</p>`:""; };
function renderCards(){
  const D=cur.deck, n=cur.cardCh;
  if(cur.ci>=D.length){
    const left=dueCards(n).length+(n?allCards(n).filter(x=>!isSeen(x.id)).length:0);
    const nextDue=allCards(n).filter(x=>isSeen(x.id)&&!isDue(x.id)).map(x=>(state.due||{})[x.id]).sort((a,b)=>a-b)[0];
    const when=nextDue? Math.round((dayStart(nextDue)-dayStart())/864e5) : null;
    $("#app").innerHTML=`${backTo(deckLabel(n))}<h1>${D.length?(left?"Runde geschafft":"Für heute erledigt"):"Nichts fällig"}</h1>
      <div class="block">${D.length?`<p>${cur.right} sicher, ${cur.unsure||0} nicht sicher.</p>`:""}
      <p class="small muted">${left?`Noch ${left} Karten fällig oder neu.`:`Alle Karten${n?" dieses Stapels":""} sind auf dem Stand. ${when!=null?`Die nächsten werden ${when<=0?"heute":when===1?"morgen":"in "+when+" Tagen"} fällig.`:""}`} Sichere Karten kommen nach etwa 1, 3, 7, 16 und 35 Tagen wieder, vor der Prüfung in kürzeren Abständen. Nicht sichere kommen am Ende der Runde noch einmal und morgen wieder.</p>
      <div class="row">${sess?sessBtn():`${left?`<button class="btn" id="again">Weiter</button>`:""}${allCards(n).length?`<button class="btn ghost" id="free">Freiwillig weiterüben</button>`:""}<button class="btn ghost" id="out">Fertig</button>`}</div></div>`;
    bindCrumb(()=>deckBack(n)); if($("#again")) $("#again").onclick=()=>openCards(n); if($("#free")) $("#free").onclick=()=>openCards(n,true); if($("#out")) $("#out").onclick=()=>deckBack(n); return;
  }
  const c=D[cur.ci], b=cardBox(c.id);
  const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  $("#app").innerHTML=`
    <div class="row between ctop"><p class="eyebrow" style="margin:0">${(k=>[sess||k.lab!=="Karte"?`${k.lab} ${k.i+1} von ${k.n}`:"",cardWhere(c.id)].filter(Boolean).join(" · "))(cardCount())}${cur.free?" · freiwillig":isIntro(c)?` <span class="lvnew">neu · kennenlernen</span>`:isSeen(c.id)?lvlDots(b):(cur.introDone||{})[c.id]?"":` <span class="lvnew">neu</span>`}</p><span class="crt">${cur.hist.length?`<button class="cundo" id="cprev" aria-label="Eine Karte zurück" title="Eine Karte zurück"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg><span>Zurück</span></button>`:""}</span></div>
    <div class="swipewrap">
    <div class="block card${cur.enter?" enter":""}" id="theCard" style="margin-top:8px" role="button" tabindex="0" aria-label="Karte umdrehen"><i class="tint" aria-hidden="true"></i><div class="front">${inl(c.f)}</div>${cur.flip?`${cur.typed.trim()?`<div class="typed"><span class="small muted">Deine Antwort</span><p>${esc(cur.typed)}</p></div>`:""}<div class="back cb">${cardBack(c)}</div>${cardInfoHTML(c.id)}${cardQuelle(c)}${isIntro(c)&&lessonFor(c)?`<button class="more" id="cmore">Mehr dazu in der Lektion</button>`:""}`:""}</div></div>
    ${cur.flip&&isIntro(c)?`<div class="grade one"><button class="btn" id="yes">Weiter<span class="arr"> →</span></button></div>`:cur.flip?`<div class="grade"><button class="btn ghost" id="mid"><span class="arr">← </span>Nicht sicher</button><button class="btn" id="yes">Sicher<span class="arr"> →</span></button></div>`
      :`${cur.tyOpen||cur.typed?`<textarea id="cty" class="cty" rows="1" placeholder="Deine Antwort …" aria-label="Antwort tippen">${esc(cur.typed)}</textarea>`:""}
      <div class="row fliprow"><button class="btn" id="flip" style="flex:1">Antwort zeigen</button></div>`}`;
  bindCrumb(()=>deckBack(n));
  if($("#tyO")) $("#tyO").onclick=()=>{ cur.tyOpen=true; renderCards(); $("#cty").focus(); };
  const ta=$("#cty"); if(ta){ const fit=()=>{ ta.style.height="auto"; ta.style.height=ta.scrollHeight+"px"; }; fit(); ta.oninput=()=>{ cur.typed=ta.value; fit(); }; }
  if($("#flip")) $("#flip").onclick=()=>{ cur.flip=true; renderCards(); };
  if($("#cmore")) $("#cmore").onclick=e=>{ e.stopPropagation(); const r=lessonFor(c); if(r) showLessonSheet(r); };
  const cd=$("#theCard"); let moved=false; cur.drag=null;
  cd.onclick=e=>{ if(e.target.closest("a")||moved) return; cur.flip=!cur.flip; renderCards(); };
  cd.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); cd.click(); } };
  /* Wischen wie bei Dating-Apps, erst nach dem Aufdecken: rechts sicher, links nicht sicher.
     Die Karte folgt dem Finger, eine leichte Tönung zeigt die Richtung an. */
  /* Zugedeckt: Wischen bewertet noch nicht. Die Karte schüttelt kurz den Kopf (rot), auf Android vibriert es dazu. */
  if(!cur.flip){ let fx=null,fy=0,shook=false;
    cd.onpointerdown=e=>{ fx=e.clientX; fy=e.clientY; shook=false; };
    cd.onpointermove=e=>{ if(fx===null||shook) return; const d=e.clientX-fx; if(Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-fy)){ shook=true; buzz(); } };
    cd.onpointerup=cd.onpointercancel=()=>{ if(shook) window.__noClick=Date.now(); fx=null; };
  }
  if(cur.flip){ const tint=cd.querySelector(".tint");
    let x0=null, y0=0, dx=0, raf=0, w=360, dir=0, hist=[], done=false;
    /* Pro Bild nur transform und opacity ändern (läuft auf dem Grafikchip). Die Tönung erreicht schon bei einem Fünftel
       der Kartenbreite volle Stärke. */
    const paint=()=>{ raf=0; const k=Math.min(1,Math.abs(dx)/(w*.2)), d=dx>0?1:-1;
      if(d!==dir){ dir=d; tint.className="tint "+(d>0?"ok":"no"); }
      cd.style.transform=`translate3d(${dx}px,0,0) rotate(${dx/40}deg)`; tint.style.opacity=isIntro(c)?0:k; };
    const track=x=>{ const t=performance.now(); hist.push([t,x]); while(hist.length>2&&t-hist[0][0]>90) hist.shift(); };
    const speed=()=>{ if(hist.length<2) return 0; const [t1,x1]=hist[0],[t2,x2]=hist[hist.length-1]; return t2>t1?(x2-x1)/(t2-t1):0; };  /* px pro ms */
    const begin=()=>{ dx=0; hist=[]; w=cd.offsetWidth||360; cd.style.transition="none"; tint.style.transition="none"; cd.classList.add("drag"); };
    const release=()=>{ if(raf){ cancelAnimationFrame(raf); raf=0; paint(); }
      const v=speed(), lim=Math.min(90,w*.22);
      /* Ausgelöst wird durch Weite oder durch einen schnellen Schwung in dieselbe Richtung */
      const go=Math.abs(dx)>lim || (Math.abs(v)>.45 && Math.abs(dx)>24 && Math.sign(v)===Math.sign(dx));
      if(go&&!done){ done=true; const sgn=Math.sign(dx)||Math.sign(v), out=sgn*(window.innerWidth*.6+w);
        const ms=Math.round(Math.max(160,Math.min(320,Math.abs(out-dx)/Math.max(1.4,Math.abs(v)))));
        tint.style.opacity=isIntro(c)?0:1; cd.style.transition=`transform ${ms}ms cubic-bezier(.25,.8,.35,1), opacity ${ms}ms linear`;
        cd.style.transform=`translate3d(${out}px,0,0) rotate(${sgn*16}deg)`; cd.style.opacity="0";
        let fired=false; const fin=()=>{ if(fired) return; fired=true; cur.enter=true; grade(sgn>0?2:1); };
        cd.addEventListener("transitionend",fin,{once:true}); setTimeout(fin,ms+40); }
      else { cd.classList.remove("drag"); cd.style.transition="transform .42s cubic-bezier(.2,1.5,.4,1)"; tint.style.transition="opacity .2s"; cd.style.transform=""; tint.style.opacity="0"; setTimeout(()=>{ moved=false; },0); } };
    /* Wischen auch außerhalb der Karte (iPad: Daumen rechts neben der Karte): cur.drag nimmt die Bewegung an */
    cur.drag={start:begin, move:d=>{ dx=d; track(d); if(!raf) raf=requestAnimationFrame(paint); }, end:()=>{ moved=true; release(); }};
    cd.onpointerdown=e=>{ if(e.target.closest("a")||done) return; x0=e.clientX; y0=e.clientY; dx=0; moved=false; };
    cd.onpointermove=e=>{ if(x0===null) return; const d=e.clientX-x0;
      if(!moved){ if(Math.abs(d)>6&&Math.abs(d)>Math.abs(e.clientY-y0)){ moved=true; x0+=d>0?6:-6; try{cd.setPointerCapture(e.pointerId);}catch(x){} begin(); } else return; }
      e.preventDefault(); dx=e.clientX-x0; track(dx); if(!raf) raf=requestAnimationFrame(paint); };
    cd.onpointerup=cd.onpointercancel=()=>{ if(x0===null) return; x0=null; if(!moved) return; release(); };
  }
  /* Bewertung: 2 sicher (nächstes Fach), 1 nicht sicher (ein Fach zurück, morgen wieder, in dieser Runde noch einmal) */
  function grade(lv){ state.box=state.box||{}; state.due=state.due||{}; state.lapses=state.lapses||{};
    const b0=cardBox(c.id), old=state.due[c.id]||0;
    cur.hist.push({ci:cur.ci, id:c.id, box:state.box[c.id], due:state.due[c.id], lapse:state.lapses[c.id], right:cur.right, unsure:cur.unsure, len:D.length, rq:Object.assign({},cur.requeued), idn:Object.assign({},cur.introDone), typed:cur.typed});
    if(isIntro(c)){ cur.introDone[c.id]=true; D.push(c); logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); return; }
    const b1= lv===2? Math.min(5,Math.max(b0,1)+1) : Math.max(1,b0-1);
    const nd= lv===2? dayStart()+spaceDays(b0===5?35:INTERVAL[b1])*864e5 : dayStart()+864e5;
    if(!cur.free){ state.box[c.id]=b1; state.due[c.id]=nd; }
    else if(lv<2){ state.box[c.id]=Math.min(b0||1,b1); state.due[c.id]=Math.min(old||nd,nd); }
    if(lv===2) cur.right++;
    else { cur.unsure=(cur.unsure||0)+1; state.lapses[c.id]=(state.lapses[c.id]||0)+1; if(canRequeue(c.id)){ cur.requeued[c.id]=(cur.requeued[c.id]||0)+1; D.push(c); } }
    logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); }
  if($("#yes")) $("#yes").onclick=()=>{ cur.enter=true; grade(2); };
  if($("#mid")) $("#mid").onclick=()=>{ cur.enter=true; grade(1); };
  /* Eine Karte zurück: letzte Bewertung rückgängig machen */
  if($("#cprev")) $("#cprev").onclick=()=>{ const h=cur.hist.pop(); if(!h) return;
    const put=(o,k,v)=>{ if(v===undefined) delete o[k]; else o[k]=v; };
    put(state.box,h.id,h.box); put(state.due,h.id,h.due); put(state.lapses,h.id,h.lapse);
    cur.right=h.right; cur.unsure=h.unsure; D.length=h.len; cur.requeued=h.rq; cur.introDone=h.idn||{}; cur.ci=h.ci; cur.flip=true; cur.typed=h.typed; save(); renderCards(); };
}

/* ================= Üben (sitzungsübergreifend, je Veranstaltung) ================= */
function renderPractice(){
  const ready=readyNs(), C=COURSES[state.course];
  if(!ready.length){
    $("#app").innerHTML=`<p class="eyebrow">${C.eyebrow}</p><h1>Üben</h1><div class="block"><p class="muted" style="margin:0">Für das ${C.short} gibt es noch keine Inhalte. Sobald die ersten Folien im Projekt liegen, kannst du hier gemischt üben.</p></div>`;
    return;
  }
  const Sv=kapSet(true), vollN=[...Sv], KR=kreuzOf(0).filter(x=>Sv.has(x.ch)), W=essaysOf(0), WH=whoOf(0).filter(x=>Sv.has(x.ch)), T=allCards("b");
  $("#app").innerHTML=`<p class="eyebrow">${C.eyebrow}</p><h1>Üben</h1>
    <p class="muted">${vollN.length?`Gemischt aus Sitzung ${vollN.map(n=>chOf(n).no).join(", ")}.`:"Gemischte Aufgaben kommen dazu, sobald du die Theorie einer Sitzung durch hast."}</p>
    <p class="sect"><span>Wiederholen</span><span></span></p>
    <div class="block"><div class="modes">
      <button class="mode" id="pK"><span class="t">Fällige Karten</span><span class="n">${dueCards(0).length} fällig</span><span class="d">Karten und Begriffe, die heute dran sind.</span></button>
      <button class="mode" id="pQ"><span class="t">Verständnisfragen</span><span class="n">${qDue().length} fällig</span><span class="d">Aus den Lektionen. Falsches kommt morgen wieder.</span></button>
      ${WH.length?`<button class="mode" id="pW"><span class="t">Was gehört wohin?</span><span class="n">${WH.length} Aussagen</span><span class="d">Aussagen zuordnen: Autoren, Typen, Phasen.</span></button>`:""}
      ${T.length?`<button class="mode" id="pB"><span class="t">Begriffe und Abkürzungen</span><span class="n">${T.length} Begriffe</span><span class="d">Karten in beide Richtungen und das Lexikon.</span></button>`:""}
      <button class="mode" id="pKr"><span class="t">Selbsttest gemischt</span><span class="n">${KR.length?`${KR.filter(x=>(kzStat(x.id)||{}).best===4).length}/${KR.length} fehlerfrei`:"erst Theorie lesen"}</span><span class="d">Fünf Aufgaben, je drei Aussagen: wahr oder falsch.</span></button>
    </div></div>
    ${W.length?`<p class="sect"><span>Im Prüfungsformat</span><span>${state.course==="se"?"Essay, ca. 500 Wörter, 60 Min.":"Essay, 60 Min."}</span></p>
    <div class="block"><div class="modes">
      <button class="mode" id="pD"><span class="t">Alles aufschreiben</span><span class="n">${Object.keys(state.dump||{}).filter(k=>chOf(+k)&&chOf(+k).c===state.course).length}/${ready.length}</span><span class="d">Aus dem Gedächtnis, die App wertet aus.</span></button>
      <button class="mode" id="pO"><span class="t">Gliederung in 10 Minuten</span><span class="n">${W.filter(x=>(state.outl||{})[x.id]).length}/${W.length}</span><span class="d">Frage zerlegen, Aufbau planen.</span></button>
      <button class="mode" id="pW2"><span class="t">Essay-Fragen schreiben</span><span class="n">${W.filter(x=>essayScore(x.id)).length}/${W.length}</span><span class="d">Mit oder ohne Hilfe, danach Musteressay.</span></button>
      <button class="mode" id="pX"><span class="t">Probe-Essay, 60 Minuten</span><span class="n">${state.examRun?"läuft":(state.exams||[]).filter(e=>(e.c||"vl")===state.course).length+"×"}</span><span class="d">${state.course==="se"?"Wie am 04.02.: drei Fragen, eine wählen, 60 Minuten, keine Hilfen. Danach nach den vier Kriterien bewerten.":"Wie am Prüfungstag: eine Frage, Timer, keine Hilfen. Danach selbst oder von Claude bewerten lassen."}</span></button>
    </div></div>`:""}`;
  $("#pK").onclick=()=>openCards(0);
  $("#pQ").onclick=()=>{ const d=qDue(); openRecall(d.length?d.slice(0,8):shuffle(allQuestions().filter(q=>lessonState(q.lid)||!qSeenAny())).slice(0,8)); };
  if($("#pW")) $("#pW").onclick=()=>openWho(8);
  if($("#pB")) $("#pB").onclick=()=>go("terms");
  $("#pKr").onclick=()=>KR.length?openKreuz(0):toast("Lies zuerst die Theorie einer Sitzung zu Ende.");
  if($("#pO")) $("#pO").onclick=()=>openOutline(0);
  if($("#pD")) $("#pD").onclick=()=>openDump(0);
  if($("#pW2")) $("#pW2").onclick=()=>openEssay(0);
  if($("#pX")) $("#pX").onclick=()=>go("exam");
}

/* ================= Statistik ================= */
let statsArmed=false;
function renderStats(){
  const days=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); return [d,dayCount(k)]; });
  const mx=Math.max(1,...days.map(x=>x[1])), wd=["So","Mo","Di","Mi","Do","Fr","Sa"];
  const ready=courseChs().filter(c=>isReady(c.n));
  $("#app").innerHTML=`<h1>Statistik</h1>
    <div class="block"><h2>Letzte 7 Tage</h2>
      <p class="small muted" style="margin:0">Aktionen pro Tag, nur ${COURSES[state.course].short}: jede beantwortete Karte, Frage oder Zuordnung zählt.</p>
      <div class="week7">${days.map(([d,n],i)=>`<div class="d${i===6?" today":""}" title="${n===1?"1 Aktion":n+" Aktionen"}">
        <div class="bw"><i style="height:${n?Math.max(4,Math.round(n/mx*100)):0}%"></i></div>
        <span class="wd">${wd[d.getDay()]}</span><span class="dt">${d.getDate()}.${d.getMonth()+1}.</span>
        <span class="n">${n||"–"}</span><span class="u">${n?(n===1?"Aktion":"Aktionen"):""}</span></div>`).join("")}</div>${motivLine()}</div>
    ${leistBlock()}
    ${todoBlock()}
    ${examPlanBlock()}
    ${weakBlock()}
    <div class="block"><h2>${COURSES[state.course].short}: nach Sitzung</h2>${ready.length?ready.map(c=>{ const p=chapterProgress(c.n);
      return `<div class="srow ch"><span>Sitzung ${c.no}: ${c.title}</span><span class="small muted">${[["Theorie",p.l,1],["Karten",p.k,(CARDS[c.n]||[]).length],["Selbsttest",p.x,kreuzOf(c.n).length],["Schreiben",p.w,essaysOf(c.n).length]].filter(x=>x[2]).map(x=>x[0]+" "+Math.round(x[1]*100)+" %").join(" · ")}</span><span class="pts">${p.total} %</span></div>`;}).join(""):`<p class="small muted" style="margin:0">Noch keine Sitzungen mit Inhalten.</p>`}</div>
    ${stapelBlock()}
    ${bridgeBlock()}
    ${syncBox()}
    <div class="block"><h3>Fortschritt zurücksetzen</h3><p class="small muted">Löscht deinen gesamten Lernstand (Vorlesung und Seminar), auch auf den verbundenen Geräten.</p>
      <button class="btn warn" id="rst">${statsArmed?"Wirklich zurücksetzen":"Zurücksetzen"}</button></div>`;
  bindSync(); bindExamPlan(); bindWeak(); bindTodo(); bindStapel();
  $("#rst").onclick=()=>{ if(!statsArmed){ statsArmed=true; render(); return; } const c=state.course; state={resetAt:Date.now()}; norm(); state.course=c; save(); flushPush(); statsArmed=false; toast("Zurückgesetzt"); render(); };
}

/* Tastatur (iPad mit Tastatur): Leertaste, Enter oder eine Pfeiltaste dreht die Karte, danach → sicher, ← nicht sicher, Z eine Karte zurück */
document.addEventListener("keydown",e=>{
  if(view!=="cards"||document.querySelector(".lsheet")||e.metaKey||e.ctrlKey||e.altKey||(e.target.closest&&e.target.closest("textarea,input,select"))) return;
  const c=$("#theCard"); if(!c||(document.activeElement===c&&(e.key===" "||e.key==="Enter"))) return;
  const k=e.key, hit=id=>{ const b=$(id); if(b){ e.preventDefault(); b.click(); } return !!b; };
  /* Pfeiltasten (01.01.2027): Auf der zugedeckten Karte dreht jede Pfeiltaste um, erst danach bewertet → sicher, ← nicht sicher.
     Gedrückt halten zählt nur einmal, sonst würde die Karte umgedreht und gleich bewertet. */
  const pf=/^Arrow/.test(k); if(pf&&e.repeat){ e.preventDefault(); return; }
  if(k===" "||k==="Enter"||(pf&&!cur.flip)){ e.preventDefault(); c.click(); }
  else if(k==="ArrowRight") hit("#yes"); else if(k==="ArrowLeft") hit("#mid")||hit("#yes"); else if(k==="z"||k==="Z") hit("#cprev");
});

/* Tippen und Wischen getrennt (aus BiWi II übernommen): Auf dem Touch-Bildschirm dreht ein Tippen irgendwo außerhalb der Karte
   die Karte um, hin und zurück, genau wie ein Tipp auf die Karte. Waagerechtes Wischen bewertet nur
   die aufgedeckte Karte, auf oder neben ihr: rechts sicher, links nicht sicher. Zugedeckt bewirkt Wischen nichts. */
/* Kurzes Kopfschütteln der Karte: Hinweis, dass sie noch zugedeckt ist */
function buzz(){ const cd=$("#theCard"); if(!cd||cd.classList.contains("buzz")) return;
  cd.classList.add("buzz"); try{ navigator.vibrate&&navigator.vibrate([18,40,18]); }catch(x){}
  setTimeout(()=>cd.classList.remove("buzz"),420); }
(function(){ let x0=null,y0=0,t0=0,on=false,id=null,shook=false;
  const ok=e=>view==="cards"&&!document.querySelector(".lsheet")&&e.pointerType!=="mouse"&&$("#theCard")&&!e.target.closest("#theCard,textarea,input,a,button,#sessbar,#focusbar,nav");
  document.addEventListener("pointerdown",e=>{ if(!ok(e)) return; x0=e.clientX; y0=e.clientY; t0=performance.now(); on=false; shook=false; id=e.pointerId; },{passive:true});
  document.addEventListener("pointermove",e=>{ if(x0===null||e.pointerId!==id) return;
    if(!cur.flip){ const d=e.clientX-x0; if(!shook&&Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ shook=true; buzz(); } return; }
    const d=e.clientX-x0;
    if(!on){ if(Math.abs(d)>12&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ on=true; x0+=d>0?12:-12; if(cur.drag) cur.drag.start(); } else return; }
    if(cur.drag) cur.drag.move(e.clientX-x0); },{passive:true});
  const up=e=>{ if(x0===null) return; if(shook){ x0=null; shook=false; window.__noClick=Date.now(); return; } const was=on, far=Math.hypot(e.clientX-x0,e.clientY-y0), quick=performance.now()-t0<500; x0=null; on=false;
    if(was){ window.__noClick=Date.now(); if(cur.drag) cur.drag.end(); return; }
    if(e.type==="pointerup"&&far<10&&quick){ window.__noClick=Date.now(); cur.flip=!cur.flip; renderCards(); } };
  document.addEventListener("pointerup",up); document.addEventListener("pointercancel",up);
  /* Nach einem Wisch oder Tipp kein zusätzlicher Klick auf etwas darunter */
  document.addEventListener("click",e=>{ if(window.__noClick&&Date.now()-window.__noClick<400){ e.stopPropagation(); e.preventDefault(); } },true);
})();

/* ================= Ebene Zeilen (31.12.) =================
   Nach jedem Zeichnen, vor dem Anzeigen: Abkürzungen kleben an ihrer Zahl (nbx), und Listen, in denen ein Begriff nicht ganz in
   seine Spalte passt, stellen den Begriff über die Erklärung (.stapel), statt das Wort zu trennen. */
function ebnen(root){ const gross=document.documentElement.classList.contains("gross");
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){ const v=n.nodeValue; if(v.length>3&&/[\d.\u00ad-]/.test(v)&&!n.parentElement.closest("textarea,script")){ const z=nbx(gross?v:v.replace(/\u00ad/g,"")); if(z!==v) n.nodeValue=z; } }
  if(gross) return;
  const zu=e=>e&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+1;
  root.querySelectorAll(".dlist,.klist,.paar,.mrows>div").forEach(l=>{ if(l.classList.contains("stapel")) return;
    const T=l.matches(".mrows>div")?[l.firstElementChild]:l.matches(".paar")?[...l.querySelectorAll("b,span")]:[...l.children].filter(e=>e.tagName==="B");
    if(T.some(zu)||l.matches(".mrows>div")&&[...l.children].some(zu)) (l.matches(".mrows>div")?[...l.parentElement.children]:[l]).forEach(e=>e.classList.add("stapel")); });
  /* Tabellen: erst freie Spaltenbreite, dann bei zwei Spalten untereinander, erst zuletzt trennen */
  root.querySelectorAll("table.kvq").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>[...t.querySelectorAll("td,th")].some(zu)||zu(t.parentElement);
    if(!C()) return; t.classList.add("frei"); if(!C()) return; t.classList.remove("frei");
    if([...t.rows].every(r=>r.cells.length<=2)&&!t.querySelector("th")) t.classList.add("stapel"); if(C()) t.classList.add("brich"); });
  /* Gegenüberstellung breiter als ihr Platz: erst enger setzen, dann je Zeile untereinander */
  root.querySelectorAll("table.cmp").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>t.offsetWidth>t.parentElement.clientWidth+1||zu(t.parentElement)||[...t.querySelectorAll("td,th")].some(zu);
    if(!C()) return; t.classList.add("eng"); if(!C()) return; t.classList.remove("eng","tight"); t.classList.add("gestapelt"); });
  root.querySelectorAll("h1,h2,h3").forEach(e=>{ if(zu(e)) e.classList.add("schmal"); });
  root.querySelectorAll("h1,h2,h3,.front,.dlist>*,.klist>*,.mrows span,p,li").forEach(e=>{ if(zu(e)) e.classList.add("brich"); }); }
new MutationObserver(M=>{ if(M.some(m=>m.addedNodes.length)) document.querySelectorAll("#app,.sheet").forEach(ebnen); }).observe(document.body,{childList:true,subtree:true});
document.addEventListener("toggle",e=>{ if(e.target.open) ebnen(e.target); },true);
