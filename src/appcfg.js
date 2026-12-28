/* ================= Einstellungen nur dieser App für die gemeinsamen Bausteine (status.js) ================= */
const ROM=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
const APP={
 name:"Politik I",
 halves:true,                                   /* zwei Hälften mit Umschalter: vl und se */
 chap:n=>chOf(n),
 unit:u=>u.c==="se"?"Block":"Sitzung",
 unitNo:c=>c.c==="se"?(ROM[c.no]||c.no):c.no,
 examTs:()=>examDateTs(),                       /* Prüfungstermin der gewählten Hälfte */
 project:"Politik I",                           /* Name des claude.ai-Projekts für „Update“ */
 projectUrl:"https://claude.ai/project/01a140f2-0f81-7602-94ae-b8e2f64fd69c",
 /* Erwartete Unterlagen je Sitzung bzw. Block (Vorlesungsplan, Verlaufsplan online_03): Folien nach der Vorlesung,
    Seminartexte liegen schon im Projekt, Folien erscheinen je Block in Moodle */
 expect:c=>{ /* Seminar: laut Moodle-Screenshot vom 27.12. gibt es je Block auch Folien und Videos; alle Texte liegen seit 10.11. im Projekt, es fehlen nur die Folien */
   const R="Folien zum Referat", P="Folien zur Presseschau", SE={3:[R],4:[R],5:[R],6:[P],7:[P,R]};
   /* Vorlesung: genaue Dateien laut Moodle-Screenshot vom 27.12.; Grotz/Schroeder, von Beyme/Busch und Schmidt liegen seit 27.12. als ganze Bücher vor */
   const VL={3:["keine Folien in Moodle (Gastvortrag)","Kapitel aus den Büchern, die schon da sind"],4:["FOLIEN Vorlesung 261119"],5:["Folien 261126"],6:["261203 Repräsentation-Responsivität","Hülder 2025 (Link)"],7:["EU 261210"],8:["Folien 261217 (Parteien und Wahlen)"],9:["Folien","Heinze 2022","Lewandowsky 2025"],10:["Folien","Schwanholz 2026","Lauth 2015"]};
   const ts=d=>{ const [t,m]=d.split(".").map(Number); return new Date(m>=8?2026:2027,m-1,t,c==="vl"?16:8).getTime(); };
   /* vorab eingebaut, aber Folien fehlen noch (ok:false): eigener Schlüssel, damit der Block nach dem Termin weiter erinnert */
   const offen=n=>{ const u=UPLOADS.find(u=>u.ch===n); return u?u.items.filter(i=>!i.ok).map(i=>i.t):[]; };
   return CHAPTERS.filter(x=>x.c===c&&x.date).map(x=>({ch:offen(x.n).length?"offen-"+x.n:x.n, label:(c==="se"?"Block "+(ROM[x.no]||x.no):"Sitzung "+x.no), date:x.date, ts:ts(x.date), pre:false,
     items:offen(x.n).length?offen(x.n):c==="se"?["Folien des Dozenten",...(SE[x.no]||[])]:(VL[x.no]||["Folien","Lektüre laut Folie"])})); },
 focus:{                                        /* Lernmodus ohne Ablenkung (status.js) */
  views:["cards","recall","who","kreuz","essay","exam","outline","dump"],
  prog:()=>{ const P={cards:()=>cur.deck&&cardCount(), recall:()=>cur.rq&&{i:cur.rq.i,n:cur.rq.list.length},
    who:()=>cur.wh&&{i:cur.wh.i,n:cur.wh.list.length}, kreuz:()=>cur.kr&&{i:cur.kr.i,n:cur.kr.items.length}}[view];
    const r=cur.mx&&["recall","who","kreuz"].includes(view)?{i:cur.mx.i,n:cur.mx.list.length}:P&&P(); return r&&r.n?r:null; },
  title:()=>cur.mx&&["recall","who","kreuz"].includes(view)?"Fragen":({cards:"Karten",recall:"Verständnisfragen",who:"Was gehört wohin?",kreuz:"Selbsttest",essay:"Essay",exam:"Probe-Essay",outline:"Gliederung",dump:"Alles aufschreiben"})[view]||"",
  exit:()=>go(TAB_OF[view]||"home")
 },
 /* Frühere Erledigt-IDs vl-his, se-bib1, se-bib2, se-bib3, se-bibup, se-hisv nicht wiederverwenden. */
 count:()=>state.course==="se"?{ts:examDateTs(),bis:"bis zur Essayklausur",ist:"ist Essayklausur"}:{ts:examDateTs(),bis:"bis zum Essay",ist:"ist Essay"},
 leist:()=>state.course==="vl"?[{t:"Essay zur Vorlesung", ts:examDateTs(), s:"15–16 Uhr, PC-Hall. Angemeldet, unbenotet"}]:[
   {t:"Presseschau", d:"2027-01-20", s:"Abgabe bis 12 Uhr, MP4 und PDF. Termin wird noch bestätigt", todo:"se-presse", ok:"abgegeben"},
   {t:"Essayklausur", ts:examDateTs(), s:"8–10 Uhr, PC-Hall Essen, A-009"},
   {t:"Bibliotheksschein", s:"In Moodle hochgeladen", done:true, ok:"abgegeben"}],
 todos:{
  vl:[
   {id:"vl-acemate", t:"Selbstlernphase: Fragen und Essay-Aufgabe auf Acemate", d:"22. und 29.10."},
   {id:"vl-qa", t:"Q&A zur Prüfung", d:"21.01."}
  ],
  se:[
   {id:"se-wahl", t:"Presseschau-Wahl in Moodle abgegeben", d:"bis Mi 04.11., 23:59"},
   {id:"se-termin", t:"Presseschau-Termin zugeteilt und notiert: 09.1, Block IX (Do 21.01.)", d:"zugeteilt"},
   {id:"se-psam", t:"Presseschau: Artikel gesammelt und Folien gebaut", d:"13.–18.01."},
   {id:"se-presse", t:"Presseschau aufgenommen, MP4 auf Sciebo, Link und PDF per Mail", d:"Mi 20.01., 12 Uhr"},
   {id:"se-vote", t:"Vorabstimmung über die Essaythemen (Link in Moodle unter 17.12.)", d:"laut Folie bis zur Woche nach dem 17.12., sofort in Moodle prüfen"},
   {id:"se-his", t:"Essayklausur in HISinOne geprüft", d:"Status „zugelassen“ und Uhrzeit am 04.02."}
  ]}
};
