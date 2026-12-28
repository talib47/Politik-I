/* ================= Diktieren in Textfeldern (aus BiWi II, 28.12.) =================
   Mikrofon-Knopf unten rechts im Textfeld. Spracherkennung des Geräts (Web Speech API, de-DE):
   schreibt in Echtzeit direkt ins Feld (der gerade gesprochene Satz wird laufend ersetzt, fertige Sätze bleiben geglättet stehen).
   Glätten ohne KI, nur nach festen Regeln: Füllwörter (äh, ähm …) und doppelte Wörter raus,
   gesprochene Satzzeichen („Punkt“, „Komma“, „neue Zeile“, „Spiegelstrich“) umsetzen, Satzanfänge groß.
   Gibt es keine Spracherkennung im Browser, zeigt der Knopf den Weg über das Mikrofon der Tastatur.
   Firefox ab 160 (26.12.): erkennt nur auf dem Gerät und braucht dafür einmalig ein Sprachmodell (rund 700 MB). Die Rückfrage dazu kommt von Firefox.
   Nur install() lädt, und nur direkt aus einem Tippen heraus; start() ohne Modell scheitert (Mozilla: dom/media/docs/SpeechRecognition.md).
   Deshalb prüft die App vorher (dictCheck), erklärt den Download, startet nie blind neu und nennt bei jedem Fehler einen Weg ohne Download.
   Firefox liefert jedes Wort einzeln als fertiges Ergebnis: Geglättet wird darum immer das ganze Diktat, nicht das einzelne Stück. */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function cleanSpeech(t){
  let s=" "+t+" ";
  s=s.replace(/\s+(äh+m?|ähm|öh+m?|hm+|mhm|ehm)(?=[\s,.!?])/gi," ");
  s=s.replace(/\s+(neuer absatz|neue zeile)\s+/gi,"\n");
  s=s.replace(/\s+(spiegelstrich|aufzählungspunkt|nächster punkt)\s+/gi,"\n- ");
  s=s.replace(/\s+fragezeichen(?=\s)/gi,"?").replace(/\s+ausrufezeichen(?=\s)/gi,"!").replace(/\s+doppelpunkt(?=\s)/gi,":")
     .replace(/\s+komma(?=\s)/gi,",").replace(/\s+punkt(?=\s|$)/gi,".");
  s=s.replace(/\b(\p{L}+)(\s+\1\b)+/giu,"$1");
  s=s.replace(/[ \t]+([,.!?:])/g,"$1").replace(/([,.!?:])(?=\p{L})/gu,"$1 ").replace(/[ \t]{2,}/g," ").replace(/ *\n */g,"\n").trim();
  s=s.replace(/([.!?]\s+|\n-?\s*)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
  return s;
}
/* Stand der Spracherkennung: "da" (läuft sofort), "laden" (Modell fehlt noch), "laeuft" (Download läuft), "aus" (nicht möglich) */
const DICT={st:SR?"da":"aus", lokal:false};
const DLANG="de-DE", DBR=/Firefox/.test(navigator.userAgent)?"Firefox":"Der Browser";
async function dictCheck(){
  if(!SR||typeof SR.available!=="function"||DICT.st==="laeuft") return DICT.st;
  try{
    if(await SR.available({langs:[DLANG],processLocally:false})==="available"){ DICT.st="da"; return DICT.st; }
    const l=await SR.available({langs:[DLANG],processLocally:true}); DICT.lokal=true;
    DICT.st=l==="available"?"da":l==="downloading"?"laeuft_fremd":l==="downloadable"?"laden":"aus";
  }catch(x){ /* ältere Browser: wie bisher einfach starten */ }
  return DICT.st;
}
/* Diktat des Betriebssystems: braucht weder App noch Browser-Modell */
function dictOhne(){ const u=navigator.userAgent, touch=navigator.maxTouchPoints>1;
  if(/iPhone|iPad/.test(u)||(/Mac/.test(u)&&touch)||/Android/.test(u)) return "Tippe ins Textfeld und dann auf das Mikrofon der Bildschirmtastatur.";
  if(/Windows/.test(u)) return "Klicke ins Textfeld und drücke <b>Windows-Taste + H</b>. Dann schreibt Windows mit, in jedem Browser.";
  if(/Mac/.test(u)) return "Klicke ins Textfeld und wähle in der Menüleiste <b>Bearbeiten → Diktat starten</b>. Dann schreibt der Mac mit, in jedem Browser.";
  return "Öffne die App in Chrome oder Edge. Dort klappt das Diktieren ohne Download."; }
function attachDictation(ta){
  if(!ta||ta.dataset.dict) return; ta.dataset.dict="1";
  const wrap=document.createElement("div"); wrap.className="dictwrap"; ta.parentNode.insertBefore(wrap,ta); wrap.appendChild(ta);
  const b=document.createElement("button"); b.type="button"; b.className="dictbtn"; b.setAttribute("aria-label","Diktieren"); b.title="Diktieren";
  b.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`;
  wrap.appendChild(b);
  const live=document.createElement("div"); live.className="dictlive hint"; live.hidden=true; live.setAttribute("aria-live","polite"); wrap.after(live);
  let rec=null, on=false, base="", roh="", t0=0, kurz=0;
  dictCheck();
  /* Echtzeit: Das Feld zeigt immer den Text vor dem Diktat plus das ganze bisher Gesprochene, frisch geglättet. */
  const join=(v,c)=>{ if(!c) return v; const sep=!v||/\s$/.test(v)||/^[\n,.!?:]/.test(c)?"":" "; const cap=!v.trim()||/[.!?:]\s*$/.test(v)||/\n\s*$/.test(v); return v+sep+(cap?c.charAt(0).toUpperCase()+c.slice(1):c); };
  const show=interim=>{ ta.value=join(base,cleanSpeech(roh+" "+interim)); ta.dispatchEvent(new Event("input",{bubbles:true})); ta.scrollTop=ta.scrollHeight; };
  const hint=h=>{ live.innerHTML=h; live.hidden=!h; };
  /* Nach dem Stopp kommen die letzten Wörter noch nach; ganz=true verwirft sie (selbst getippt oder Ansicht verlassen) */
  const stop=ganz=>{ on=false; b.classList.remove("on"); b.setAttribute("aria-label","Diktieren"); try{ rec&&rec.stop(); }catch(x){} if(ganz) rec=null; };
  const ohne=()=>`<p><b>Ohne Download:</b> ${dictOhne()}</p>`;
  const FEHLER={
    "not-allowed":"Das Mikrofon ist für diese Seite nicht erlaubt. Tippe links neben der Adresse auf das Symbol und erlaube es.",
    "service-not-allowed":"Der Browser lässt die Spracherkennung hier nicht zu.",
    "audio-capture":"Es wurde kein Mikrofon gefunden.",
    "network":"Die Spracherkennung ist gerade nicht erreichbar.",
    "language-not-supported":"Der Browser hat kein deutsches Sprachmodell bereit." };
  const start=()=>{
    rec=new SR(); rec.lang=DLANG; rec.continuous=true; rec.interimResults=true; if(DICT.lokal) rec.processLocally=true;
    base=ta.value; roh=""; t0=Date.now();
    const r0=rec;
    rec.onresult=e=>{ if(rec!==r0) return; let interim=""; for(let i=e.resultIndex;i<e.results.length;i++){ const r=e.results[i]; if(r.isFinal) roh+=" "+r[0].transcript; else interim+=" "+r[0].transcript; } show(interim); };
    rec.onerror=e=>{ if(rec!==r0||e.error==="no-speech"||e.error==="aborted") return; stop(); hint(`<p>${FEHLER[e.error]||"Die Spracherkennung wurde abgebrochen."}</p>${ohne()}`); dictCheck(); };
    /* Nach einer Pause beendet der Browser von selbst: weitermachen, aber nicht endlos, wenn er sofort wieder abbricht */
    rec.onend=()=>{ if(rec!==r0||!on) return; kurz=Date.now()-t0<1500?kurz+1:0; if(kurz>=3){ stop(); hint(`<p>Die Spracherkennung bricht sofort wieder ab.</p>${ohne()}`); return; } try{ start(); }catch(x){ stop(); } };
    const p=rec.start(); if(p&&p.catch) p.catch(x=>{ if(rec===r0&&on){ stop(); hint(`<p>${FEHLER[x&&x.name==="NotAllowedError"?"not-allowed":""]||"Die Spracherkennung konnte nicht starten."}</p>${ohne()}`); } });
    on=true; b.classList.add("on"); b.setAttribute("aria-label","Diktieren beenden");
  };
  const laden=()=>{
    hint(`<p><b>Einmalig nötig:</b> ${DBR} erkennt Sprache direkt auf deinem Gerät und braucht dafür ein Sprachmodell (bei Firefox rund 700 MB, am besten im WLAN). Die Rückfrage kommt vom Browser, nicht von der App.</p>
      <div class="row"><button type="button" class="btn ghost" id="dLoad">Sprachmodell laden</button></div>${ohne()}`);
    /* install() muss direkt im Tippen aufgerufen werden, sonst lehnt Firefox ab */
    live.querySelector("#dLoad").onclick=()=>{ let p; try{ p=SR.install({langs:[DLANG],processLocally:true}); }catch(x){ p=Promise.reject(x); }
      DICT.st="laeuft"; hint(`<p>${DBR} fragt jetzt oben neben der Adresse und lädt dann. Lass diese Seite offen, bis hier „Fertig“ steht. Tippen kannst du währenddessen.</p>`);
      Promise.resolve(p).catch(()=>false).then(async ok=>{ DICT.st="laden"; await dictCheck();
        if(ok||DICT.st==="da"){ DICT.st="da"; DICT.lokal=true; hint(`<p><b>Fertig.</b> Tippe auf das Mikrofon und sprich los.</p>`); }
        else hint(`<p><b>${DBR} hat das Modell nicht geladen.</b> Prüfe: stabiles WLAN, mindestens 2 GB freier Speicher, kein privates Fenster, und in den Einstellungen des Browsers darf KI bzw. Spracherkennung nicht blockiert sein.</p><div class="row"><button type="button" class="btn ghost" id="dNoch">Nochmal versuchen</button></div>${ohne()}`);
        const n=live.querySelector("#dNoch"); if(n) n.onclick=laden; }); };
  };
  b.onclick=()=>{
    if(on){ stop(); return; }
    if(!live.hidden&&DICT.st!=="da"&&DICT.st!=="laeuft"){ hint(""); return; }
    if(DICT.st==="laeuft"||DICT.st==="laeuft_fremd"){ hint(`<p>${DBR} lädt das Sprachmodell noch. Lass die Seite offen.</p>${ohne()}`); dictCheck(); return; }
    if(DICT.st==="laden") return laden();
    if(DICT.st==="aus"){ hint(`<p>Dieser Browser kann hier keine deutsche Sprache erkennen.</p>${ohne()}`); dictCheck(); return; }
    hint(""); kurz=0; try{ start(); }catch(x){ stop(); hint(`<p>Die Spracherkennung konnte nicht starten.</p>${ohne()}`); }
  };
  /* Tippt Talib selbst, endet das Diktat, damit nichts überschrieben wird */
  ta.addEventListener("beforeinput",()=>{ if(rec) stop(true); });
  /* Beim Verlassen der Ansicht aufhören */
  const obs=new MutationObserver(()=>{ if(!document.body.contains(ta)){ stop(true); obs.disconnect(); } }); obs.observe(document.getElementById("app"),{childList:true});
}
