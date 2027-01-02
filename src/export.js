/* ================= Theorie mitnehmen (28.12., aus BiWi II) =================
   PDF: fertige Dateien in pdf/, erzeugt von tools/pdf.py nach jedem build.py. iPad und iPhone öffnen das Teilen-Menü
   (NotebookLM, Dateien, Drucken), am Laptop wird die Datei heruntergeladen. Vorlesung und Seminar sind getrennte Sätze (pdfSet).
   NotebookLM: eine PDF mit allen Sitzungen als Quelle, dazu ein kurzer Auftrag zum Kopieren (nlmText), immer unter 500 Zeichen. */
const PDF_SETS={
  vl:{all:"Politik-I_Vorlesung_Alles.pdf", pauk:"Politik-I_Vorlesung_Alle-Paukzettel.pdf", plural:"Alle Sitzungen", lab:c=>"Sitzung "+c.no, kopf:"Politik I · Vorlesung (Schwanholz)", titel:"Politische Systeme im Vergleich", zusatz:"Lernstoff für den Essay in der Vorlesung, aus Folien und Lektüre.", erg:"Als „Ergänzung“ oder „Lektüre“ Markiertes steht nicht so auf den Folien."},
  se:{all:"Politik-I_Seminar_Alles.pdf", pauk:"Politik-I_Seminar_Alle-Paukzettel.pdf", plural:"Alle Blöcke", lab:c=>"Block "+c.no, kopf:"Politik I · Seminar (Dr. Schwarz)", titel:"Das politische System Deutschlands und der EU", zusatz:"Lernstoff für die Essayklausur im Seminar, aus Folien, Textgrundlagen und Literaturempfehlungen.", erg:"Als „Ergänzung“ oder „Empfehlung“ Markiertes gehört nicht zu Folien und Textgrundlage."}
};
const pdfSet=(c=state.course)=>Object.assign({ns:readyNs(c)},PDF_SETS[c]);
const pdfName=n=>{ const c=chOf(n); return `Politik-I_${c.c==="se"?"Seminar":"Vorlesung"}_${String(c.no).padStart(2,"0")}_${umlFrei(c.title)}.pdf`; };
/* Podcast-Auftrag für die Audio-Zusammenfassung (02.01.2027, Muster W&G I): zum Hören beim Spazieren, unter 500 Zeichen */
function nlmText(n){
  const c=n&&chOf(n), se=(c?c.c:state.course)==="se";
  return `Erstellt einen Podcast auf Deutsch zum Zuhören beim Spazieren${c?`, nur zum Thema „${c.title}“`:""}. Ich studiere Lehramt und schreibe ${se?"im Seminar Politik I (Dr. Schwarz) eine Essayklausur":"zur Vorlesung Politik I (Schwanholz) einen Essay"}. Erklärt einfach und mit aktuellen Beispielen. Nennt Autoren und Begriffe genau, stellt Positionen gegenüber und zeigt, wie daraus ein Argument wird. Fragt mich ab und zu etwas und lasst kurz Zeit. Fasst am Ende die Kernpunkte zusammen. Nutzt nur die Quelle.`;
}
const umlFrei=s=>s.replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ß/g,"ss").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"");
const lessonHTML=x=>{ let h=nb(x.html).replace(/<details class="tief">/g,'<details class="tief" open>'); if(typeof figSVG==="function") h=h.replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figSVG(id,true)); return h; };
const DL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5v10.2M7.8 10.8l4.2 4.2 4.2-4.2M5 19.2h14"/></svg>';
/* Dieselbe Liste auf der Kapitelseite und im Blatt auf der Startseite */
const exportList=n=>`<div class="tlist takeaway">
      ${PAUK[n]?`<button class="titem" id="xPauk"><span class="t">Paukzettel</span><span class="small muted">PDF, 1 Seite</span></button>`:""}
      <button class="titem" id="xPdf"><span class="t">Ausführlich</span><span class="small muted">PDF</span></button>
      <button class="titem" id="xTxt"><span class="t">Podcast-Auftrag</span><span class="small muted">kopieren</span></button></div><div id="xBox"></div>
      <p class="small muted">Für den Podcast: „Ausführlich“ in NotebookLM als Quelle hochladen, dann bei der Audio-Zusammenfassung unter „Anpassen“ den Auftrag einfügen.</p>`;
const nlmList=()=>{ const S=pdfSet(), z=S.ns.filter(n=>PAUK[n]).length; return `<div class="tlist takeaway">
      ${z?`<button class="titem" id="xPaukAll"><span class="t">Alle Paukzettel</span><span class="small muted">PDF, ${z} Seiten</span></button>`:""}
      <button class="titem" id="xAll"><span class="t">Alles ausführlich</span><span class="small muted">PDF</span></button>
      <button class="titem" id="xTxt"><span class="t">Podcast-Auftrag</span><span class="small muted">kopieren</span></button></div><div id="xBox"></div>
      <p class="small muted">Für den Podcast: „Alles ausführlich“ in NotebookLM als Quelle hochladen, dann bei der Audio-Zusammenfassung unter „Anpassen“ den Auftrag einfügen. Ein Podcast je Sitzung geht tiefer als einer über alles.</p>
      <p class="small muted">${esc(nlmText(0))}</p>`; };
function showExportSheet(n){
  const c=n?CHAPTERS.find(x=>x.n===n):{title:"Alles herunterladen"}, S=pdfSet(), from=document.activeElement, el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",n?c.title+" mitnehmen":c.title);
  el.innerHTML=`<div class="sheetin"><div class="row between"><p class="eyebrow">${n?S.lab(c):S.plural} · mitnehmen</p><button class="btn ghost lclose">Schließen</button></div><h2>${c.title}</h2>${n?exportList(n):nlmList()}</div>`;
  const key=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } }, close=()=>{ el.remove(); document.removeEventListener("keydown",key,true); if(from&&from.isConnected) from.focus({preventScroll:true}); };
  el.onclick=e=>{ if(e.target===el||e.target.closest(".lclose")) close(); };
  document.addEventListener("keydown",key,true); document.body.appendChild(el); bindExport(n,close,el); el.querySelector(".lclose").focus({preventScroll:true});
}
function bindPdf(b,name,done){
  if(!b) return; const touch=matchMedia("(pointer:coarse)").matches;
  /* Datei schon beim Öffnen holen: Das Teilen-Menü braucht sie sofort beim Tippen */
  let file=null; const load=()=>fetch("pdf/"+name).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(x=>file=new File([x],name,{type:"application/pdf"}));
  load().catch(()=>{});
  b.onclick=async()=>{
    try{ if(!file) await load(); }catch(e){ toast("PDF nicht erreichbar. Bist du online?"); return; }
    if(touch&&navigator.canShare&&navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file]}); done(); return; }
      catch(e){ if(e.name==="AbortError") return; }
    }
    const a=document.createElement("a"), u=URL.createObjectURL(file); a.href=u; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),6e4);
    done(); toast("PDF gespeichert");
  };
}
function bindExport(n,done=()=>{},root=document){
  const q=s=>root.querySelector(s); if(!q("#xTxt")) return;
  if(n){ bindPdf(q("#xPdf"),pdfName(n),done); bindPdf(q("#xPauk"),paukName(n),done); }
  else { const S=pdfSet(); bindPdf(q("#xPaukAll"),S.pauk,()=>{}); bindPdf(q("#xAll"),S.all,()=>{}); done=()=>{}; }   /* Blatt bleibt offen: erst PDF, dann Auftrag */
  q("#xTxt").onclick=()=>copyText(nlmText(n),"#xBox","Auftrag kopiert").then(ok=>{ if(ok) done(); });
}
