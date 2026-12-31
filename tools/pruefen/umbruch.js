// Sucht in allen Lektionen und Karten Wörter, die über zwei Zeilen laufen, Text, der aus seiner Zelle ragt, und Überlauf.
// node tools/pruefen/umbruch.js [URL]   (iPad hoch und quer, Handy 390 und 360 px)
const URL=process.argv[2]||'http://localhost:8766/'+require('path').basename(require('path').resolve(__dirname,'../..'))+'/index.html';
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['ipad',820,1180],['quer',1180,820],['phone',390,844],['klein',360,740]]){const p=await (await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,locale:'de-DE',serviceWorkers:'block'})).newPage();const er=new Set();p.on('pageerror',e=>er.add(e.message));await p.goto(URL);await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{const out=[],br=[];let ov=[];const test=id=>{const w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(t.parentElement.closest('svg,script,details:not([open])>div'))continue;const re=/[A-Za-zÄÖÜäöüß\u00ad]{5,}/g;let m;while(m=re.exec(t.nodeValue)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const R=[...g.getClientRects()].filter(x=>x.width>1);if(R.length>1&&Math.abs(R[0].top-R.at(-1).top)>4)out.push(id+':'+m[0]);}}document.querySelectorAll('.brich').forEach(e=>br.push(id+':'+e.textContent.slice(0,30)));const o=document.documentElement.scrollWidth-innerWidth;if(o>0)ov.push(id+':'+o);
 /* Text ragt aus Zelle */document.querySelectorAll('#app table').forEach(e=>{if(e.offsetWidth>e.parentElement.clientWidth+1)ov.push(id+' Tabelle '+e.offsetWidth+'>'+e.parentElement.clientWidth);});document.querySelectorAll('#app td,#app .dlist>*,#app .klist>*,#app h1,#app h3').forEach(e=>{if(e.clientWidth&&e.scrollWidth>e.clientWidth+1)ov.push(id+'>'+e.textContent.slice(0,25));});};
 const z=()=>new Promise(r=>setTimeout(r,0));
 for(const ch of CHAPTERS){state.course=ch.n>100?'se':'vl';const L=LESSONS[ch.n]||[];for(let i=0;i<L.length;i++){openLesson(ch.n,i);document.querySelectorAll('details').forEach(d=>d.open=true);await z();document.querySelectorAll('#app').forEach(ebnen);test(L[i].id);}
  for(const c of CARDS[ch.n]||[]){openCards(ch.n,false,[c]);cur.flip=true;renderCards();await z();test(c.id);}}
 return {out,br,ov};});
console.log(n,'mitten im Wort',r.out.length,r.out.slice(0,25).join(' | '),'\n  getrennt',r.br.length,r.br.slice(0,12).join(' | '),'\n  Überlauf',r.ov.length,r.ov.slice(0,12).join(' | '),[...er]);}
await b.close();})();
