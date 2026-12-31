"""Theorie je Kapitel als PDF (A4) nach pdf/.  Nach jedem build.py:  python3 tools/pdf.py
Erzeugt nur Kapitel neu, deren Inhalt sich geändert hat (Prüfsummen in pdf/stand.json), und löscht verwaiste Dateien.
Mit --alle wird alles neu erzeugt. Braucht Playwright mit Chromium."""
import base64, hashlib, json, os, re, sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'pdf')
SCH=os.path.join(ROOT,'tools','schrift')
# Feste TrueType-Schnitte statt System- oder variabler Schrift, sonst entsteht im PDF Type 3 (wirkt unscharf). Siehe tools/schrift/erzeugen.py
face=lambda fam,f,w,st='normal':'@font-face{font-family:"%s";font-weight:%s;font-style:%s;src:url(data:font/ttf;base64,%s)}'%(fam,w,st,base64.b64encode(open(os.path.join(SCH,f+'.ttf'),'rb').read()).decode())
SCHRIFT=''.join([face('Inter PDF','Inter-Regular','100 500'),face('Inter PDF','Inter-Italic','100 500','italic'),face('Inter PDF','Inter-SemiBold',600),face('Inter PDF','Inter-SemiBoldItalic',600,'italic'),
 face('Inter PDF','Inter-Bold','700 900'),face('Inter PDF','Inter-BoldItalic','700 900','italic'),face('Newsreader','Newsreader-500','200 500'),face('Newsreader','Newsreader-600',600),face('Newsreader','Newsreader-700','700 900')])+\
 ':root{--sans:"Inter PDF",sans-serif;--mono:"Inter PDF",sans-serif;--serif:Newsreader,serif}*{font-synthesis:none;font-variant-numeric:normal!important}body{text-rendering:geometricPrecision!important;letter-spacing:0!important}'
CSS='''
@page{size:A4;margin:18mm 18mm 20mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#1b1820;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.5}
.kopf{border-bottom:1.5pt solid #8A2E3B;padding-bottom:10pt;margin-bottom:14pt}
.kopf p{margin:0;font-size:10pt;color:#5d5766}
.kopf h1{font-size:25pt;line-height:1.15;margin:4pt 0 6pt;color:#8A2E3B}
.inhalt{margin:0 0 6pt;padding:0;list-style:none;font-size:10.5pt;columns:2;column-gap:20pt}
.inhalt li{break-inside:avoid;margin:0 0 2pt}
.lesson{margin:20pt 0 0;padding:0;background:none;box-shadow:none;border:0}
.lesson h2{font-size:16pt;line-height:1.25;margin:0 0 6pt;break-after:avoid}
.lesson h2 span{color:#8A2E3B;margin-right:6pt}
.lesson p,.lesson li{max-width:none;line-height:1.5;orphans:3;widows:3}
.lesson .small{font-size:9.5pt}
.merk,.litbox,.ergbox,.bsp{background:#faf3f4!important;border:0!important;border-left:3pt solid #8A2E3B!important;border-radius:0 6pt 6pt 0!important;padding:8pt 11pt!important;margin:9pt 0!important}
.ergbox{background:#fff!important;border:1pt dashed #a07a2c!important;border-radius:6pt!important}
.merk,.litbox,.ergbox,.bsp,tr,svg,.eq{break-inside:avoid}
table{font-size:10pt!important;break-inside:avoid} .lesson p:has(+ul),.lesson p:has(+ol),.lesson p:has(+table){break-after:avoid} thead{display:table-header-group}
.lesson h3,.abschn .dh{break-after:avoid} .fg{break-inside:avoid;margin:10pt auto!important;padding:0!important;max-width:118mm} .fg svg{display:block;width:100%;max-height:none!important} .fgt{display:none!important}
.tief{border:0!important;border-left:1.5pt solid #d9cdd0!important;padding:0 0 0 10pt!important;margin:9pt 0!important} .tief>summary{list-style:none;padding:0 0 3pt!important;min-height:0!important;font-weight:600} .tief .ta{display:none!important} .tief>div{padding:0!important}
.lesson *{-webkit-hyphens:manual!important;hyphens:manual!important} .kvq td,.kvq th{overflow-wrap:break-word!important}
'''
PCSS='''
@page{size:A4;margin:14mm 14mm 11mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#2b2830;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.36;font-weight:400}
.pz{color:inherit}
h1{font:500 23pt/1.15 Newsreader,serif;letter-spacing:-.01em;margin:0;color:#2b2830}
.sub{margin:4pt 0 15pt;font-size:9pt;color:#6f6976}
/* Jedes Thema eine Farbe (--f), „Nicht verwechseln“ immer Rosenholz. Abstände: 17pt zwischen Themen, 11pt zwischen Zeilen, 2pt in Listen */
section{--d:color-mix(in srgb,var(--f) 78%,#201c26);--h:color-mix(in srgb,var(--f) 11%,#fff);display:grid;grid-template-columns:8mm 1fr;column-gap:6mm;margin:0 0 17pt;break-inside:avoid}
section:last-child{margin:0}
h2{writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;font:500 11.5pt/8mm Newsreader,serif;color:var(--d);background:var(--h);border-radius:4pt;margin:0;padding:0;white-space:nowrap}
.rs{display:grid;row-gap:11pt;padding:5pt 0;align-content:center}
.r{display:grid;grid-template-columns:51mm 1fr}
.c{color:#4f4957;padding-right:6pt} .nm{color:var(--d);font-weight:600;background:var(--h);border-radius:3pt;padding:.5pt 3.5pt;margin-left:-3.5pt}
b{font-weight:600;color:var(--d)}
.h{margin-top:4pt;max-width:42mm;line-height:1.35} .an{color:#6f6976;font-size:9.5pt}
.set{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;column-gap:8pt} .set b,.set .an{display:block}
.seq{display:grid;grid-template-columns:6mm 26mm 24mm 1fr;row-gap:2pt;align-items:baseline}
.two{grid-template-columns:6mm minmax(26mm,max-content) 1fr} .two .an{padding-left:3mm}
.tab{display:grid;grid-template-columns:max-content 1fr;column-gap:4mm;row-gap:2pt;align-items:baseline} .tab.drei{grid-template-columns:max-content max-content 1fr}
.list{display:grid;grid-template-columns:1fr 1fr;row-gap:2pt} .list>span::before{content:'';display:inline-block;width:3.5pt;height:3.5pt;border-radius:50%;background:var(--f);margin-right:6pt;vertical-align:middle;position:relative;top:-.6pt}
.no{font:600 11.5pt/1 Newsreader,serif;color:var(--f);font-variant-numeric:lining-nums}
.stair{display:grid;row-gap:2pt} .stair>div{display:flex;align-items:baseline;gap:7pt} .stair .no{width:3mm}
.dir{display:grid;grid-template-columns:1.2fr 1fr;row-gap:2pt} .dir i{font-style:normal;font-weight:600;color:var(--f);margin-right:5pt}
.dir .aus{grid-column:1/-1;margin-top:4pt}
.pair{display:grid;grid-template-columns:1fr 1fr;column-gap:8pt} .ar{color:var(--f);padding:0}
.r:has(.pair) .c{white-space:nowrap;padding:0;letter-spacing:-.01em} .rs:has(.pair){row-gap:9pt;padding:8pt 0;min-height:34mm}
/* Volle Blätter: gleiche Muster, etwas enger (setzt das Werkzeug selbst, wenn es sonst zwei Seiten wären) */
.eng{font-size:10.5pt;line-height:1.3} .eng section{margin-bottom:10pt} .eng .rs{row-gap:7pt;padding:3pt 0} .eng .rs:has(.pair){row-gap:6.5pt;padding:5pt 0;min-height:30mm} .eng .sub{margin-bottom:10pt}
.st{display:inline-block;width:4pt;height:4pt;border-radius:50%;background:#d09a1f;margin-left:4pt;vertical-align:middle;position:relative;top:-.6pt}
'''
FARBEN=['#7a4f97','#1f7f7c','#2f69ad','#b3622b','#5f7d2b','#8a6d1f']; ROSE='#b5445f'; PUNKT='Thema einer Beispielfrage von Dr. Schwarz'
def antwort(r):
    t,a=r.get('t'),r['a']; P=lambda x:(x.split('|')+['',''])[:3]; an=lambda x:f'<span class="an">{x}</span>' if x else ''
    if not t: return f'<div>{a}</div>'
    if t=='set': return '<div class="set">'+''.join(f'<div><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='stair': return '<div class="stair">'+''.join(f'<div style="padding-left:{i*5}mm"><span class="no">{i+1}</span><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for i,x in enumerate(a))+'</div>'
    if t=='seq':
        d=any(P(x)[2] for x in a)
        return f'<div class="seq{"" if d else " two"}">'+''.join(f'<span class="no">{i}</span><b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span class="an">{P(x)[1]}</span>') for i,x in enumerate(a,1))+'</div>'
    if t=='tab':
        d=any(P(x)[2] for x in a)
        return f'<div class="tab{" drei" if d else ""}">'+''.join(f'<b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span>{P(x)[1]}</span>') for x in a)+'</div>'
    if t=='list': return '<div class="list">'+''.join(f'<span>{x}</span>' for x in a)+'</div>'
    if t=='dir': return '<div class="dir">'+''.join(f'<div class="{"aus" if x[0]=="↓" else ""}"><i>{x[0]}</i>{"<b>" if x[0]=="↓" else ""}{P(x[1:])[0].strip()}{"</b>" if x[0]=="↓" else ""} {an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='pair': return f'<div class="pair"><span>{a[0]}</span><span>{a[1]}</span></div>'
    sys.exit('Unbekanntes Muster: '+t)
def main():
    os.makedirs(OUT,exist_ok=True); sp=os.path.join(OUT,'stand.json')
    old={} if '--alle' in sys.argv or not os.path.exists(sp) else json.load(open(sp,encoding='utf-8'))
    head=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',head,re.S))
    css=re.sub(r'@font-face\s*\{.*?\}','',css,flags=re.S)+SCHRIFT
    seite=lambda titel,stil,body:f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>{titel}</title><style>{css}</style><style>{stil}</style></head><body>{body}</body></html>'
    fuss=lambda t:f'<div style="font:8pt Liberation Sans,Arial,sans-serif;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>{t}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
    new={}; lang=[]
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--font-render-hinting=none']); pg=b.new_page()
        pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=head) if r.request.url=='https://app.test/' else r.abort())
        pg.goto('https://app.test/')
        def druck(name,titel,stil,body,fz=None):
            h=hashlib.sha1((SCHRIFT+stil+body).encode()).hexdigest()[:12]; new[name]=h; f=os.path.join(OUT,name)
            if old.get(name)==h and os.path.exists(f): return
            pg.set_content(seite(titel,stil,body)); pg.evaluate('document.fonts.ready')
            kw=dict(display_header_footer=True,header_template='<span></span>',footer_template=fuss(fz)) if fz else {}
            pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True,**kw)
            print('neu:',name,os.path.getsize(f)//1024,'KB')
            if name.endswith('_Paukzettel.pdf') and 'Alle-' not in name:
                n=len(re.findall(rb'/Type\s*/Page\b',open(f,'rb').read()))
                if n!=1: lang.append(f'{name}: {n} Seiten'); new.pop(name)
        def seiten(body):
            pg.set_content(seite('Probe',PCSS,body)); pg.evaluate('document.fonts.ready')
            return len(re.findall(rb'/Type\s*/Page\b',pg.pdf(format='A4',prefer_css_page_size=True,print_background=True)))
        sets=pg.evaluate('''()=>Object.keys(PDF_SETS).map(k=>{ const S=pdfSet(k); return {all:S.all,pauk:S.pauk,kopf:S.kopf,titel:S.titel,zusatz:S.zusatz,erg:S.erg,chs:S.ns.map(n=>{ const c=CHAPTERS.find(x=>x.n===n);
          return {n,no:c.no||c.n,lab:S.lab(c),t:c.title,file:pdfName(n),P:PAUK[n]?{file:paukName(n),g:PAUK[n].map(([t,R])=>[t,R.map(r=>({...r,c:inl(r.c),a:Array.isArray(r.a)?r.a.map(inl):inl(r.a)}))])}:null,L:LESSONS[n].map(x=>({t:x.t,h:lessonHTML(x)}))}; })}; })''')
        for S in sets:
            alle=''; zettel=[]
            for c in S['chs']:
                erg=any(re.search(r'class="(erg|lit)',x['h']) for x in c['L'])
                body=f'''<div class="kopf"><p>{S['kopf']} · {c['lab']}</p><h1>{c['no']}. {c['t']}</h1>
<ol class="inhalt">{''.join(f"<li>{c['no']}.{i} {x['t']}</li>" for i,x in enumerate(c['L'],1))}</ol>{'<p>'+S['erg']+'</p>' if erg else ''}</div>'''
                body+=''.join(f'''<article class="lesson"><h2><span>{c['no']}.{i}</span>{x['t']}</h2>{x['h']}</article>''' for i,x in enumerate(c['L'],1))
                alle+=f'<div class="kapitel">{body}</div>'
                druck(c['file'],f"{c['no']}. {c['t']}",CSS,body,f"{S['kopf']} · {c['no']}. {c['t']}")
                P=c['P']
                if not P: continue
                # Paukzettel: genau eine Seite, links Stichwort, rechts Kern (rechts abdecken und abfragen)
                dot='&nbsp;<i class="st"></i>'
                nam=lambda x:re.sub(r'\[\[(.+?)\]\]',r'<b>\1</b>',x)
                hint=lambda r:f'<div class="an h">{r["h"]}</div>' if r.get('h') else ''
                cue=lambda c:re.sub(r'\[\[(.+?)\]\],?',r'<span class="nm">\1</span>',c).replace('↔','<span class="ar">↔</span>')
                body=f'''<h1>{c['t']}</h1><p class="sub">{S['kopf']}, {c['lab']}{' &nbsp;·&nbsp; <i class="st" style="margin-left:0"></i>&nbsp; '+PUNKT if any(r.get('k') or ' *' in str(r['a']) for _,R in P['g'] for r in R) else ''}</p>'''
                body+=''.join(f'<section style="--f:{ROSE if t=="Nicht verwechseln" else FARBEN[i%len(FARBEN)]}"><h2>{t}</h2><div class="rs">'+''.join(f'<div class="r"><div class="c">{cue(r["c"])}{dot if r.get("k") else ""}{hint(r)}</div>{nam(antwort(r)).replace(" *",dot)}</div>' for r in R)+'</div></section>' for i,(t,R) in enumerate(P['g']))
                if seiten(body)>1: body=f'<div class="eng">{body}</div>'
                zettel.append(body); druck(P['file'],f"{c['no']}. {c['t']}: Paukzettel",PCSS,body)
            alle=f'''<div class="kopf"><p>{S['kopf']}, Universität Duisburg-Essen</p><h1>{S['titel']}</h1><p>{S['zusatz']} {S['erg']}</p></div>
<ol class="alle">{''.join(f"<li>{c['no']}. {c['t']}</li>" for c in S['chs'])}</ol>'''+alle
            druck(S['all'],S['kopf'],CSS+'.kapitel{break-before:page}.alle{list-style:none;margin:0;padding:0;font-size:12pt;line-height:2}',alle,S['kopf'])
            if zettel: druck(S['pauk'],S['kopf']+': Alle Paukzettel',PCSS+'.blatt+.blatt{break-before:page}',''.join(f'<div class="blatt">{x}</div>' for x in zettel))
        b.close()
    json.dump(new,open(sp,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    if lang: sys.exit('Muss auf eine Seite passen, Text kürzen:\n'+'\n'.join(lang))
    for f in new:
        if b'/Type3' in open(os.path.join(OUT,f),'rb').read(): print('Achtung, Type-3-Schrift in',f)
    for f in os.listdir(OUT):
        if f.endswith('.pdf') and f not in new: os.remove(os.path.join(OUT,f)); print('entfernt:',f)
    print(len(new),'Dateien')
main()
