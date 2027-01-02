# Baut index.html aus den Modulen in src/ zusammen:  python3 build.py
import os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src')
r=lambda f: open(os.path.join(d,f),encoding='utf-8').read()
order=['core.js','content.js','cardinfo.js','format.js','fig.js','kern.js','views.js','export.js','pauk.js','glossary.js','dictate.js','recall.js','who.js','terms.js','session.js','plan.js','appcfg.js','status.js','kreuz.js','essay.js','check.js','aw_daten.js','auswertung.js','dump.js','content_v1.js','content_v1_lit.js','content_v1_train.js','content_v2.js','content_v2_train.js','content_v3.js','content_v3_train.js','content_v4.js','content_v4_train.js','content_v5.js','content_v5_train.js','content_v6.js','content_v6_train.js','content_v7.js','content_v7_train.js','content_v8.js','content_v8_train.js','content_v9.js','content_v9_train.js','content_v10.js','content_v10_train.js','content_s1.js','content_s1_train.js','content_s1_folien.js','content_s2.js','content_s2_train.js','content_s2_folien.js','content_s3.js','content_s3_train.js','content_s4.js','content_s4_train.js','content_s5.js','content_s5_train.js','content_s6.js','content_s6_train.js','content_s7.js','content_s7_train.js','content_s8.js','content_s8_train.js','content_s9.js','content_s9_train.js','stapel_app.js','stapel.js','start.js']
out=r('head.html').replace('/*__DESIGN__*/',r('design.css').strip()+'\n'+r('ansicht.css').strip()+'\n'+r('auswertung.css').strip()+'\n'+r('stapel.css').strip())+''.join(r(f).rstrip()+'\n\n' for f in order)+'</script>\n'+r('update.html').rstrip()+'\n</body>\n</html>\n'
# Version = Prüfsumme des Inhalts; die App vergleicht sie mit version.txt und lädt sich bei Änderungen neu (update.html)
import hashlib
# Claude-Brücke: letzte Logbuch-Einträge dieser App aus CLAUDE.md in die App übernehmen
import json, re
APP='Politik I'
log=[]
try:
  md=open(os.path.join(os.path.dirname(d),'CLAUDE.md'),encoding='utf-8').read()
  sec=md.split('### Logbuch',1)[1].split('<!--',1)[0]
  for l in sec.splitlines():
    m=re.match(r'^- (\d{4}-\d\d-\d\d) · (.+?) · (.+?) · (.+?) · (.+)$',l.strip())
    if m and (APP in m.group(2) or m.group(2)=='alle'): log.append({'d':m.group(1),'a':m.group(2),'w':m.group(4),'y':m.group(5)})
except Exception as e: print('Brücke:',e)
out=out.replace('__BRUECKE__',json.dumps(log[:6],ensure_ascii=False))
ver=hashlib.sha1(out.encode('utf-8')).hexdigest()[:12]
out=out.replace('__APPVER__',ver)
root=os.path.dirname(d)
open(os.path.join(root,'index.html'),'w',encoding='utf-8').write(out)
open(os.path.join(root,'version.txt'),'w',encoding='utf-8').write(ver+'\n')
print(len(out))
