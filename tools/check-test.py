"""Prüft src/check.js: Das eigene Muster muss seine Punkte treffen, fremde Muster nicht.  python3 tools/check-test.py [Anzahl gezeigter Lücken]"""
import os, sys
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); H=open(os.path.join(R,'index.html'),encoding='utf-8').read()
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=H) if r.request.url=='https://app.test/' else r.abort()); g.goto('https://app.test/')
    d=g.evaluate('''()=>{ const A=ckAll(), mt=x=>[].concat(x.m).join("\\n"); let o=[],f=[],bad=[];
      for(const x of A){ const r=ckRun(x,mt(x)); o.push(r.it.filter(i=>i.r===2).length/x.k.length); r.it.forEach((i,j)=>{ if(i.r<2) bad.push(x.id+" · "+i.r+" · "+x.k[j].slice(0,100)+(i.hint?" ["+i.hint+"]":" -"+i.miss.join(","))); });
        for(const y of A) if(y!==x) f.push(ckRun(x,mt(y)).it.filter(i=>i.r===2&&!i.hint).length/x.k.length); }
      const av=l=>(l.reduce((a,b)=>a+b,0)/l.length*100).toFixed(1); return [A.length,av(o),av(f),(Math.min(...o)*100).toFixed(0),bad]; }''')
    b.close()
print(f'{d[0]} Aufgaben · eigenes Muster {d[1]} % · fremde Muster {d[2]} % · schlechtestes eigenes {d[3]} %'); print('\n'.join(d[4][:int(sys.argv[1]) if len(sys.argv)>1 else 0]))
