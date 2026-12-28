/* ================= Abkürzungen zum Antippen (28.12., aus BiWi II; EU, SPD, CDU und Ähnliches bewusst nicht) =================
   Bekannte Kürzel werden überall in der App dezent gepunktet unterstrichen. Tippen zeigt eine kleine Blase
   mit Langform und einem Satz Bedeutung; Tippen irgendwo sonst schließt sie. Auf Karten dreht ein Tipp
   auf ein Kürzel die Karte nicht um. In Antwortknöpfen wird nichts markiert (dort zählt der Tipp als Antwort). */
const ABBR={
 "GG":["Grundgesetz","Verfassung der Bundesrepublik, seit 1949"],
 "BVerfG":["Bundesverfassungsgericht","Karlsruhe, prüft Gesetze am Grundgesetz"],
 "EuGH":["Europäischer Gerichtshof","legt EU-Recht verbindlich aus, Sitz in Luxemburg"],
 "EZB":["Europäische Zentralbank","sorgt für stabile Preise im Euroraum, Sitz in Frankfurt"],
 "EUV":["Vertrag über die Europäische Union","einer der beiden Grundverträge der EU"],
 "AEUV":["Vertrag über die Arbeitsweise der EU","der zweite Grundvertrag, regelt die Einzelheiten"],
 "ZPES":["zentrales politisches Entscheidungssystem","Parlament, Regierung und Gerichte"],
 "MPK":["Ministerpräsidentenkonferenz","Treffen der 16 Regierungschefs der Länder"],
 "MSCD":["Most Similar Cases Design","ähnliche Fälle, verschiedenes Ergebnis"],
 "MDCD":["Most Different Cases Design","verschiedene Fälle, gleiches Ergebnis"],
 "MSS":["Most Similar Systems","anderer Name für MSCD: ähnliche Fälle"],
 "MDS":["Most Different Systems","anderer Name für MDCD: verschiedene Fälle"],
 "EGKS":["Europäische Gemeinschaft für Kohle und Stahl","Montanunion von 1951, Anfang der EU"],
 "EWG":["Europäische Wirtschaftsgemeinschaft","1957 in Rom gegründet, Vorläufer der EU"],
 "EG":["Europäische Gemeinschaft(en)","Name vor der Gründung der EU"],
 "EFTA":["Europäische Freihandelsassoziation","Freihandel ohne politische Union, z. B. Norwegen, Schweiz"],
 "EVP":["Europäische Volkspartei","größte Fraktion im EU-Parlament, mit CDU und CSU"],
 "S&D":["Sozialdemokraten im EU-Parlament","zweitgrößte Fraktion, mit der SPD"],
 "COSAC":["Konferenz der EU-Ausschüsse der Parlamente","nationale Parlamente und EU-Parlament tauschen sich aus"],
 "COREPER":["Ausschuss der Ständigen Vertreter","bereitet die Sitzungen des Rates vor, deutsch AStV"],
 "AStV":["Ausschuss der Ständigen Vertreter","bereitet die Sitzungen des Rates vor, auch COREPER"],
 "SAFE":["Security Action for Europe","EU-Kredite für Rüstung, bis zu 150 Milliarden Euro"],
 "BTI":["Bertelsmann Transformation Index","misst Demokratie und Marktwirtschaft in vielen Ländern"],
 "MINK":["Macht, Ideologie, Normen, Kommunikation","vier Seiten der Politik nach Patzelt"],
 "AGIL":["Adaptation, Goal Attainment, Integration, Latent Pattern Maintenance","vier Aufgaben jedes Systems nach Parsons"],
 "PDS":["Partei des Demokratischen Sozialismus","Nachfolgerin der SED, später Die Linke"],
 "NPD":["Nationaldemokratische Partei Deutschlands","2017 nicht verboten, heute „Die Heimat“"],
 "SRP":["Sozialistische Reichspartei","1952 als rechtsextrem verboten"],
 "KPD":["Kommunistische Partei Deutschlands","1956 verboten"],
 "IWF":["Internationaler Währungsfonds","gibt Staaten Kredite gegen Auflagen"],
 "WTO":["Welthandelsorganisation","Regeln für den Welthandel"],
 "BSW":["Bündnis Sahra Wagenknecht","Partei, 2024 gegründet"]
};
const ABBR_RE=new RegExp("(^|[^\\p{L}\\p{N}])("+Object.keys(ABBR).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[ \\u00a0]")).join("|")+")(s?)(?![\\p{L}\\p{N}])","gu");
function abbrMark(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    const p=n.parentElement; if(!p||!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    if(p.closest("abbr,svg,button,textarea,input,select,script,style,.eq,#sessbar,#focusbar,nav,.qhtxt,.abpop")) return NodeFilter.FILTER_REJECT;
    ABBR_RE.lastIndex=0; return ABBR_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const L=[]; while(w.nextNode()) L.push(w.currentNode);
  for(const n of L){ const t=n.nodeValue, f=document.createDocumentFragment(); let last=0; ABBR_RE.lastIndex=0; let m;
    while((m=ABBR_RE.exec(t))){ const s=m.index+m[1].length, k=m[2].replace(/\u00a0/g," ");
      f.append(t.slice(last,s)); const a=document.createElement("abbr"); a.className="ab"; a.dataset.ab=k; a.textContent=m[2]+m[3]; a.tabIndex=0; a.setAttribute("role","button"); a.setAttribute("aria-label",m[2]+": "+ABBR[k][0]); f.append(a); last=s+m[2].length+m[3].length; }
    f.append(t.slice(last)); n.replaceWith(f); }
}
function abbrClose(){ document.querySelectorAll(".abpop").forEach(x=>x.remove()); }
function abbrOpen(a){ abbrClose(); const [lang,txt]=ABBR[a.dataset.ab]||[]; if(!lang) return;
  const p=document.createElement("div"); p.className="abpop"; p.setAttribute("role","tooltip");
  p.innerHTML=`<b>${a.textContent}</b> · ${lang}<span>${txt}</span>`; document.body.appendChild(p);
  const r=a.getBoundingClientRect(), pw=Math.min(300,window.innerWidth-24); p.style.width=pw+"px";
  let x=r.left+r.width/2-pw/2; x=Math.max(12,Math.min(x,window.innerWidth-pw-12));
  const below=r.bottom+8+p.offsetHeight<window.innerHeight; p.style.left=x+"px"; p.style.top=(below?r.bottom+8:r.top-8-p.offsetHeight)+window.scrollY+"px"; }
/* Tippen auf ein Kürzel: Blase zeigen und nichts anderes auslösen (Karte drehen, Weiter …) */
["pointerdown","pointerup","click"].forEach(t=>document.addEventListener(t,e=>{
  const a=e.target.closest&&e.target.closest("abbr.ab");
  if(a){ e.stopPropagation(); e.preventDefault(); window.__noClick=Date.now(); if(t==="click") abbrOpen(a); return; }
  if(t==="pointerdown"&&!e.target.closest(".abpop")) abbrClose();
},true));
document.addEventListener("keydown",e=>{ const a=document.activeElement; if(a&&a.matches&&a.matches("abbr.ab")&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); e.stopPropagation(); abbrOpen(a); } else if(e.key==="Escape") abbrClose(); },true);
window.addEventListener("scroll",abbrClose,{passive:true});
(function(){ const app=document.getElementById("app"); if(!app) return; let q=0;
  new MutationObserver(()=>{ if(q) return; q=requestAnimationFrame(()=>{ q=0; abbrMark(app); }); }).observe(app,{childList:true,subtree:true}); abbrMark(app); })();
