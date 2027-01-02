/* ================= Merken: was von dieser App abhängt (02.01.2027) =================
   stapel.js ist in allen vier Apps wortgleich. Hier stehen die erledigten Stellen und die Frage „Wo bin ich gerade?“. */
const STAPEL_OK={
 /* "karte:v1-c12":["2027-01-05","Karte geteilt, Beispiel ergänzt"] */
};
/* Wo bin ich gerade? */
function stapelHier(){
  const mach=spMach, sh=document.querySelector(".sheet .lsheet");
  if(sh){ const t=sh.querySelector("h2").textContent, L=Object.entries(LESSONS).flatMap(([n,l])=>l.map(x=>({n:+n,x}))).find(o=>spTxt(o.x.t)===spTxt(t)); if(L) return mach("lektion",L.x.id,`${chLabel(L.n)}: ${spTxt(t)}`,""); }
  if(view==="cards"&&cur.deck&&cur.deck[cur.ci]){ const c=cur.deck[cur.ci]; return mach("karte",c.id,spKurz(c.f,140),cur.flip?"Rückseite":"Vorderseite"); }
  if(view==="recall"&&cur.rq&&cur.rq.list[cur.rq.i]){ const q=cur.rq.list[cur.rq.i]; return mach("frage",q.id,`${chLabel(q.n)}: ${spKurz(q.c.q,140)}`,cur.rq.ans===undefined?"":`gewählt: ${cur.rq.ans<0?"weiß ich nicht":spKurz(q.c.o[cur.rq.ans],80)}`); }
  if(view==="who"&&cur.wh&&cur.wh.list[cur.wh.i]){ const w=cur.wh.list[cur.wh.i].x; return mach("frage",w.id,`Zuordnen: ${spKurz(w.t,140)}`,""); }
  if(view==="kreuz"&&cur.kr&&cur.kr.items[cur.kr.i]){ const K=cur.kr, x=KREUZ.find(y=>y.id===K.items[K.i]), j=K.j||0; if(x) return mach("frage",x.id+"-"+"abc"[j],`Selbsttest: ${spKurz(x.s[j][0],140)}`,""); }
  if(view==="lesson"&&LESSONS[cur.ch]&&LESSONS[cur.ch][cur.li]){ const x=LESSONS[cur.ch][cur.li], a=spAbschnitt($("#app")); return mach("lektion",x.id,`${chLabel(cur.ch)}: ${spTxt(x.t)}`,a&&spTxt(x.t)!==a?`Abschnitt „${a}“`:"",a&&spTxt(x.t)!==a?a:""); }
  const es={essay:()=>cur.es&&cur.es.id,outline:()=>cur.ol&&cur.ol.id,exam:()=>state.examRun&&state.examRun.id}[view], id=es&&es();
  if(id){ const x=ESSAYS.find(e=>e.id===id); if(x) return mach("essay",id,spKurz(x.q,140),{essay:"Essay üben",outline:"Gliederung",exam:"Probe-Essay"}[view]+(spAbschnitt($("#app"))?`, bei „${spAbschnitt($("#app"))}“`:"")); }
  if(view==="dump"&&cur.dp&&cur.dp.n) return mach(cur.dp.phase==="check"?"wertung":"seite","dump-"+cur.dp.n,`Alles aufschreiben, ${chLabel(cur.dp.n)}`,cur.dp.phase==="check"?"ganze Auswertung":"Schreibfeld");
  if(view==="chapter"&&cur.ch) return mach("sitzung",String(cur.ch),`${chLabel(cur.ch)}: ${chOf(cur.ch).title}`,spAbschnitt($("#app"))?`bei „${spAbschnitt($("#app"))}“`:"");
  const a=spAbschnitt($("#app")); return mach("seite",view,({home:"Lernpfad",practice:"Üben",stats:"Statistik",terms:"Begriffe"})[view]||"Seite",a?`bei „${a}“`:"",a);
}
