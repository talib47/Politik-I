/* ================= Vorlesung, Sitzung 7 (10.12.): Politisches System der EU =================
   Kern: Folien „EU 261210“ (32 Folien, Bildfolien 3, 6, 7, 9–11, 15, 20, 23–26 als Bild gelesen). Laut Vorlesungsplan stand hier „Parteien“,
   gehalten wurde die EU; Parteien und Wahlen folgen am 17.12. (Folie 32) und gehören zu Sitzung 8.
   Lektüre: Grotz/Schroeder (2021) Kap. 3 und 5.3. Grundlagen aus Sitzung 3 (v3-…) werden nur kurz aufgegriffen, nicht wiederholt. IDs v7-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:7, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"EU 261210", ok:true}, {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 3 und 5.3", ok:true}], added:"2026-12-27"});
chOf(7).lit="Folien vom 10.12. zur EU. Dazu Grotz/Schroeder (2021, Kap. 3 und 5.3). Baut auf Sitzung 3 auf. Die Parteien-Kapitel der Bücher gehören zur Sitzung am 17.12.";

const FIG_BET=(()=>{ const J=[1979,1984,1989,1994,1999,2004,2009,2014,2019,2024],
  E=[61.99,58.98,58.41,56.67,49.51,45.47,42.97,42.61,50.66,50.97], D=[65.7,56.8,62.3,60,45.2,43,43.3,48.1,61.4,64.8];
  const x=i=>38+i*32, y=v=>180-(v-40)*5.6, L=a=>a.map((v,i)=>`${x(i)} ${y(v).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 360 224" role="img" aria-label="Wahlbeteiligung bei Europawahlen 1979 bis 2024: Sie sank bis 2009 und 2014 und stieg danach wieder" style="width:100%;max-width:460px;display:block;margin:10px auto;font:11px var(--sans)">
  <g style="stroke:var(--muted);stroke-width:.5;opacity:.5">${[40,50,60,70].map(v=>`<path d="M32 ${y(v)}H336"/>`).join("")}</g>
  <g style="fill:var(--muted)">${[40,50,60,70].map(v=>`<text x="28" y="${y(v)+4}" text-anchor="end">${v}</text>`).join("")}${J.map((j,i)=>i%3?"":`<text x="${x(i)}" y="198" text-anchor="middle">${j}</text>`).join("")}</g>
  <polyline points="${L(E)}" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 3"/><polyline points="${L(D)}" style="fill:none;stroke:var(--accent);stroke-width:2.4"/>
  <g style="fill:var(--ink)"><text x="60" y="218">Deutschland</text><text x="200" y="218">EU-Durchschnitt</text></g><path d="M36 214H56" style="stroke:var(--accent);stroke-width:2.4"/><path d="M176 214H196" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:5 3"/></svg><p class="small muted" style="text-align:center;margin-top:0">Wahlbeteiligung in Prozent, Werte von Folie 24.</p>`; })();

LESSONS[7]=[
{id:"v7-1", t:"Die EU, ein System eigener Art", html:`
<p class="small muted">Diese Sitzung baut auf Sitzung 3 auf. Organe und Europarecht findest du dort ausführlich, hier kommen die Folien vom 10.12. dazu.</p>
<p>Frau Schwanholz stellt zwei Leitfragen: Warum ist die EU ein politisches System <b>sui generis</b>? Und hat sie ein <b>Demokratiedefizit</b>?</p>
<p><b>Sui generis</b> ist lateinisch und heißt „von eigener Art“. Die EU passt in keine übliche Schublade.</p>
<div class="merk"><b>Die Antwort der Folie</b><div class="mrows">
<div><span class="ml">Besondere Geschichte</span><span>schrittweise Vertiefung und Erweiterung</span></div>
<div><span class="ml">Besondere Architektur</span><span>eigene Organe, die es so in keinem Staat gibt</span></div>
<div><span class="ml">Kein Gewaltmonopol</span><span>keine eigene Polizei oder Armee, die Regeln durchsetzt</span></div></div></div>
<p>Größe: <b>27 Staaten</b>, <b>24 Amtssprachen</b>, rund <b>447 Millionen</b> Menschen. Das Motto lautet „In Vielfalt geeint“.</p>
<h3>Sechs Prinzipien tragen die EU (Folie 3)</h3>
<ol><li><b>Subsidiarität:</b> Die EU regelt nur, was dort besser geht.</li>
<li><b>Supranationalität:</b> gemeinsam verbindlich entscheiden</li>
<li><b>Solidarität:</b> Schwächere unterstützen</li>
<li><b>Rechtstreue:</b> sich an Beschlüsse halten</li>
<li><b>Kompromissbereitschaft:</b> gemeinsam Lösungen suchen</li>
<li><b>Degressive Proportionalität:</b> den Kleineren genügend Platz geben</li></ol>
<p class="small muted">Für deinen GL-Unterricht: Die Schulleitung regelt nicht, wer in welcher Klasse Tafeldienst hat. Das kann die Klasse selbst. Das ist Subsidiarität.</p>`,
check:[
 {q:"Was bedeutet „sui generis“?", o:["Von eigener Art","Über den Staaten stehend","Aus Verträgen entstanden"], a:0, ex:"Die EU ist weder Bundesstaat noch bloßer Staatenbund.",
  w:{1:"Das heißt supranational.",2:"Das stimmt für die EU zwar, ist aber nicht die Bedeutung des Ausdrucks."}},
 {q:"Eine Stadt kann ein Problem selbst gut lösen, deshalb hält sich die EU heraus. Welches Prinzip ist das?", o:["Solidarität","Subsidiarität","Supranationalität"], a:1, ex:"Auf EU-Ebene wird nur geregelt, was dort besser geht.",
  w:{0:"Solidarität heißt, Schwächere zu unterstützen.",2:"Das wäre das Gegenstück: gemeinsam verbindlich entscheiden."}},
 {q:"Welcher Grund gehört zur Antwort der Folie auf die Frage nach „sui generis“?", o:["Die EU hat eine gemeinsame Amtssprache","Die EU hat eine eigene Verfassung","Der EU fehlt das Gewaltmonopol"], a:2, ex:"Dazu kommen die besondere Geschichte und die besondere Architektur.",
  w:{0:"Es gibt 24 Amtssprachen.",1:"Der Verfassungsvertrag scheiterte 2005. Grundlage sind Verträge."}}
]},
{id:"v7-2", t:"Vertiefung: acht Verträge und vier Freiheiten", html:`
<p><b>Vertiefung</b> heißt: Die EU bekommt mehr Aufgaben und stärkere Organe. Die Folie zeigt acht Schritte.</p>
<ol><li><b>Schuman-Plan, EGKS:</b> Kohle und Stahl</li>
<li><b>Römische Verträge:</b> EWG und Euratom</li>
<li><b>Fusionsvertrag:</b> gemeinsame Organe, EG</li>
<li><b>Einheitliche Europäische Akte (EEA):</b> Binnenmarkt</li>
<li><b>Maastricht:</b> Gründung der EU</li>
<li><b>Amsterdam:</b> Nachbesserungen</li>
<li><b>Nizza:</b> Vorbereitung auf neue Mitglieder</li>
<li><b>Lissabon:</b> heutige Grundlage</li></ol>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Amsterdam (1997 unterzeichnet) übernahm das <b>Schengener Abkommen</b> in den EU-Rahmen, also den Abbau der Grenzkontrollen. Nizza (2001 ausgehandelt) brachte nur kleine Kompromisse. Die <b>Charta der Grundrechte</b> wurde feierlich verkündet, war aber zunächst nicht verbindlich.</p></div>
<h3>Der Binnenmarkt: vier Freiheiten (Folie 7)</h3>
<div class="merk"><b>Was darf sich frei bewegen?</b><div class="mrows">
<div><span class="ml">Waren</span><span>keine Zölle und Warenkontrollen, gemeinsame Normen</span></div>
<div><span class="ml">Personen</span><span>überall leben und arbeiten, Abschlüsse werden gegenseitig anerkannt</span></div>
<div><span class="ml">Dienstleistungen</span><span>Aufträge in anderen EU-Ländern annehmen</span></div>
<div><span class="ml">Kapital</span><span>Geld ohne Beschränkung überweisen und anlegen</span></div></div></div>
<p>Ein Detail der Folie: Der normale <b>Mehrwertsteuersatz</b> muss überall mindestens <b>15&nbsp;%</b> betragen.</p>`,
check:[
 {q:"Welcher Vertrag brachte den Binnenmarkt auf den Weg?", o:["Der Vertrag von Nizza aus dem Jahr 2001","Der Fusionsvertrag der drei Gemeinschaften","Die Einheitliche Europäische Akte"], a:2, ex:"Sie steht in der Zeitleiste direkt vor Maastricht.",
  w:{0:"Nizza sollte die EU auf neue Mitglieder vorbereiten.",1:"Er legte die Organe der Gemeinschaften zusammen."}},
 {q:"Eine Krankenpflegerin aus Polen arbeitet ohne Sondererlaubnis in Duisburg. Welche Freiheit nutzt sie?", o:["Freier Dienstleistungsverkehr","Freier Personenverkehr","Freier Kapitalverkehr"], a:1, ex:"Dazu gehören Niederlassungs- und Beschäftigungsfreiheit.",
  w:{0:"Der gilt, wenn jemand von zu Hause aus Aufträge im Ausland übernimmt. Sie ist hier fest beschäftigt.",2:"Dabei geht es um Geld und Wertpapiere."}},
 {q:"In welcher Reihenfolge kamen die Verträge?", o:["Maastricht, Amsterdam, Nizza, Lissabon","Amsterdam, Maastricht, Lissabon, Nizza","Nizza, Maastricht, Amsterdam, Lissabon"], a:0, ex:"Merkhilfe: M, A, N, L wie „Man lernt“.",
  w:{1:"Maastricht gründete die EU und kam vor Amsterdam.",2:"Nizza war der letzte Vertrag vor Lissabon."}}
]},
{id:"v7-3", t:"Erweiterung: von 6 auf 27", html:`
<p><b>Erweiterung</b> heißt: Neue Staaten treten bei. Die Folie zählt mit „EU6“ bis „EU28“.</p>
<table class="kvq"><tr><th colspan="2">Die Schritte der Erweiterung</th></tr>
<tr><td>1958 EU6</td><td>Belgien, Deutschland, Frankreich, Italien, Luxemburg, Niederlande</td></tr>
<tr><td>1973 EU9</td><td>Dänemark, Großbritannien, Irland</td></tr>
<tr><td>1981 EU10</td><td>Griechenland</td></tr>
<tr><td>1986 EU12</td><td>Portugal, Spanien</td></tr>
<tr><td>1995 EU15</td><td>Finnland, Österreich, Schweden</td></tr>
<tr><td>2004 EU25</td><td>zehn Staaten, vor allem in Mittel- und Osteuropa, dazu Malta und Zypern</td></tr>
<tr><td>2007 EU27</td><td>Bulgarien, Rumänien</td></tr>
<tr><td>2013 EU28</td><td>Kroatien</td></tr>
<tr><td>2020 EU27</td><td>Großbritannien tritt aus (Brexit)</td></tr></table>
<p><b>Achtung:</b> „EU27“ gibt es zweimal. 2007 war Großbritannien noch dabei, seit 2020 ist es das nicht mehr, dafür Kroatien.</p>
<h3>Wer darf beitreten? Kopenhagener Kriterien (1993)</h3>
<div class="merk"><b>Drei Voraussetzungen</b><div class="mrows">
<div><span class="ml">Politisch</span><span>stabile Institutionen, Demokratie, Rechtsstaat, Menschenrechte, Schutz von Minderheiten</span></div>
<div><span class="ml">Wirtschaftlich</span><span>funktionierende Marktwirtschaft, die im Binnenmarkt mithalten kann</span></div>
<div><span class="ml">Acquis</span><span>das gesamte EU-Recht übernehmen können</span></div></div></div>
<div class="ergbox"><b>Ergänzung:</b> Griechenland, Spanien und Portugal waren bis in die 1970er Jahre Diktaturen. Der Beitritt sollte ihre jungen Demokratien stützen. Dasselbe Motiv spielte 2004 in Mittel- und Osteuropa eine Rolle.</div>`,
check:[
 {q:"Welche Erweiterungsrunde war die größte?", o:["1995 mit Österreich, Schweden und Finnland","2004 mit zehn neuen Staaten","2007 mit Bulgarien und Rumänien"], a:1, ex:"Aus 15 wurden 25 Mitglieder.",
  w:{0:"Damals kamen drei Staaten dazu.",2:"Damals kamen zwei Staaten dazu."}},
 {q:"Wodurch wurde aus der EU28 wieder eine EU27?", o:["Durch den Austritt Großbritanniens","Durch die Aufnahme Kroatiens","Durch die deutsche Wiedervereinigung"], a:0, ex:"Der Brexit wurde 2020 wirksam.",
  w:{1:"Mit Kroatien wurde 2013 aus der EU27 die EU28.",2:"1990 kam Ostdeutschland dazu, ohne dass sich die Zahl der Staaten änderte."}},
 {q:"Welches Kriterium verletzt ein Staat, der Minderheiten verfolgt?", o:["Das wirtschaftliche Kriterium","Das Acquis-Kriterium","Das politische Kriterium"], a:2, ex:"Dazu gehören Menschenrechte und der Schutz von Minderheiten.",
  w:{0:"Das betrifft Marktwirtschaft und Wettbewerbsfähigkeit.",1:"Das betrifft die Übernahme des EU-Rechts insgesamt."}}
]},
{id:"v7-4", t:"Wer führt die EU? Organe und Personen", html:`
<p>Vier Gesichter zeigt die Folie. Jedes steht für ein Organ (Stand Dezember 2026).</p>
<div class="merk"><b>Organ, Spitze, Aufgabe</b><div class="mrows">
<div><span class="ml">Europäischer Rat</span><span>António Costa. Staats- und Regierungschefs geben Ziele vor.</span></div>
<div><span class="ml">Europäische Kommission</span><span>Ursula von der Leyen. Schlägt Gesetze vor, setzt sie durch, verwaltet den Haushalt. Ein Mitglied je Staat.</span></div>
<div><span class="ml">Europäisches Parlament</span><span>Roberta Metsola. 720 direkt gewählte Abgeordnete, Gesetze, Haushalt, Kontrolle.</span></div>
<div><span class="ml">Rat der EU</span><span>Kein fester Präsident. Der Vorsitz wechselt <b>alle sechs Monate</b>, im Dezember 2026 hat ihn Irland.</span></div></div></div>
<h3>Wie hängt alles zusammen? (Folie 11)</h3>
<ol><li>Die Bürger wählen das <b>Europäische Parlament</b> und ihre <b>nationalen Parlamente</b>.</li>
<li>Aus diesen gehen die nationalen <b>Regierungen</b> hervor. Sie sitzen im Europäischen Rat und im Rat der EU.</li>
<li>Die <b>Kommission</b> schlägt ein Gesetz vor.</li>
<li><b>Parlament und Rat der EU</b> müssen beide zustimmen.</li></ol>
<h3>Die Fraktionen im Parlament 2024–2029 (Folie 15)</h3>
<p>Abgeordnete sitzen nicht nach Ländern, sondern nach <b>Parteienfamilien</b>. Sitze bei der ersten Sitzung am 16. Juli 2024:</p>
<ul><li>EVP (Christdemokraten, Konservative): <b>188</b></li><li>S&amp;D (Sozialdemokraten): <b>136</b></li><li>Patrioten für Europa: 84</li><li>EKR: 78</li><li>Renew (Liberale): 77</li><li>Grüne/EFA: 53</li><li>Linke: 46</li><li>ESN: 25</li><li>Fraktionslos: 32</li></ul>
<p>Keine Fraktion hat allein eine Mehrheit. Dafür braucht es bei voller Besetzung 361 Stimmen.</p>
<div class="ergbox"><b>Ergänzung:</b> Die Ämter wechseln. Die Ratspräsidentschaft geht zum 1. Januar 2027 planmäßig an Litauen. Auch die Spitze des Parlaments wird in der Mitte der Wahlperiode, also Anfang 2027, neu gewählt. Prüfe die Namen kurz vor der Klausur. Deutsche Abgeordnete von CDU und CSU gehören zur EVP, die der AfD zur ESN-Fraktion.</div>`,
check:[
 {q:"Wie oft wechselt der Vorsitz im Rat der EU?", o:["Alle sechs Monate","Alle zweieinhalb Jahre","Alle fünf Jahre"], a:0, ex:"Die Mitgliedstaaten übernehmen ihn reihum.",
  w:{1:"So lange ist der Präsident des Europäischen Rates gewählt.",2:"So lange dauert die Wahlperiode des Parlaments."}},
 {q:"Wonach sitzen die Abgeordneten im Europäischen Parlament zusammen?", o:["Nach Herkunftsländern","Nach dem Alphabet","Nach Parteienfamilien"], a:2, ex:"Die größte Fraktion ist die EVP mit 188 Sitzen.",
  w:{0:"Deutsche Abgeordnete sitzen in verschiedenen Fraktionen.",1:"Eine alphabetische Ordnung gibt es zwischen den Fraktionen nicht."}},
 {q:"Was braucht ein EU-Gesetz nach dem Schaubild?", o:["Die Zustimmung der Kommission und des Gerichtshofs","Die Zustimmung von Parlament und Rat der EU","Die Zustimmung aller nationalen Parlamente"], a:1, ex:"Den Vorschlag macht vorher die Kommission.",
  w:{0:"Die Kommission schlägt vor, der Gerichtshof legt nur aus.",2:"Das gilt für Vertragsänderungen, nicht für normale Gesetze."}}
]},
{id:"v7-5", t:"Demokratiedefizit: strukturell und institutionell", html:`
<p>Der Vorwurf lautet: Die EU entscheidet viel, ist aber zu wenig demokratisch. Die Folie unterscheidet <b>zwei Arten</b>. Das ist der wichtigste Unterschied dieser Sitzung.</p>
<div class="merk"><b>Zwei Arten von Demokratiedefizit</b><div class="mrows">
<div><span class="ml">Strukturell</span><span>Es fehlt ein <b>einheitliches europäisches Staatsvolk</b>. Damit fehlt der EU die Grundlage demokratischer Legitimation.</span></div>
<div><span class="ml">Institutionell</span><span>Die <b>Organe</b> sind so gebaut, dass Interessen und Beteiligung der Bürger nicht genug zur Geltung kommen.</span></div></div></div>
<p>Merkhilfe: Strukturell fehlt das <b>Volk</b>. Institutionell hakt es am <b>Aufbau</b>.</p>
<h3>Warum das einen Unterschied macht</h3>
<ul><li>Ein <b>institutionelles</b> Defizit kann man durch Reformen verkleinern, etwa mit mehr Rechten für das Parlament.</li>
<li>Ein <b>strukturelles</b> Defizit löst kein Vertrag. Eine gemeinsame Identität und Öffentlichkeit müssen wachsen.</li></ul>
<h3>Das Dreieck (Folie 20)</h3>
<ul><li><b>Legitimation:</b> Ist die Macht gerechtfertigt?</li><li><b>Partizipation:</b> Können und wollen die Bürger mitmachen?</li><li><b>Repräsentation:</b> Sind sie angemessen vertreten?</li></ul>
<p>Die Folie nennt dazu zwei Probleme: eine lange <b>sinkende Wahlbeteiligung</b> und das Fehlen einer <b>gemeinsamen europäischen Identität</b>.</p>
<div class="ergbox"><b>Ergänzung:</b> Die Schlüsse unter „Warum das einen Unterschied macht“ stehen nicht auf der Folie, helfen dir aber beim Essay. Argumente gegen das Demokratiedefizit findest du in Sitzung 3, Lektion 5.</div>`,
check:[
 {q:"Was ist das strukturelle Demokratiedefizit?", o:["Das Parlament hat zu wenige Rechte","Es gibt kein einheitliches Staatsvolk","Die Kommission arbeitet zu langsam"], a:1, ex:"Damit fehlt nach dieser Sicht die elementare Grundlage der Legitimation.",
  w:{0:"Das betrifft die Organe, also das institutionelle Defizit.",2:"Das wäre ein Problem der Effizienz, nicht der Demokratie."}},
 {q:"„Das Parlament darf keine Gesetze vorschlagen.“ Welches Defizit ist gemeint?", o:["Das institutionelle Defizit","Das strukturelle Defizit","Das wirtschaftliche Defizit"], a:0, ex:"Es geht um den Aufbau der Organe.",
  w:{1:"Dabei ginge es um das fehlende gemeinsame Volk.",2:"Diese Art kommt auf der Folie nicht vor."}},
 {q:"Welche drei Begriffe bilden das Dreieck auf der Folie?", o:["Legislative, Exekutive, Judikative","Vertiefung, Erweiterung, Europäisierung","Legitimation, Partizipation, Repräsentation"], a:2, ex:"An ihnen misst die Vorlesung, wie demokratisch die EU ist.",
  w:{0:"Das sind die drei Gewalten.",1:"Das beschreibt, wie sich die EU und ihre Mitglieder verändern."}}
]},
{id:"v7-6", t:"Europawahl 2024: 27 Wahlen in einer", html:`
<p>Vom 6. bis 9. Juni 2024 wurde das Europäische Parlament gewählt. Die Folie sagt: <b>eine Wahl in Europa, aber 27 Wahlen in den Staaten</b>.</p>
<h3>Was ist überall gleich, was nicht?</h3>
<p><b>Gemeinsam</b></p>
<ul><li>Verhältniswahl</li><li>Wahltage von Donnerstag bis Sonntag</li></ul>
<p><b>Verschieden</b></p>
<ul><li><b>Wahlpflicht:</b> Belgien, Bulgarien, Griechenland, Luxemburg, Zypern</li>
<li><b>Sperrklausel:</b> in 15 Staaten, zum Beispiel Frankreich, Italien, Polen. <b>Nicht</b> in Deutschland.</li>
<li><b>Wahlalter:</b> meist 18, in Griechenland 17, in Österreich, Malta und erstmals Deutschland <b>16</b></li>
<li><b>Sitze:</b> von 6 (Zypern) bis 96 (Deutschland)</li></ul>
<h3>Ergebnis in Deutschland (Folie 23)</h3>
<p>Von den 96 Sitzen gingen an: CDU 23 und CSU 6, AfD 15, SPD 14, Grüne 12, BSW 6, FDP 5, Linke, Freie Wähler und Volt je 3, Die PARTEI 2. Vier weitere Parteien haben je einen Sitz.</p>
<p>Insgesamt schafften es <b>15 Parteien</b> ins Parlament. Das liegt an der fehlenden Sperrklausel.</p>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Das Bundesverfassungsgericht verwarf für Europawahlen 2011 die Fünfprozenthürde und später auch eine Dreiprozenthürde. Sein Argument: Das Europäische Parlament arbeitet anders als der Bundestag, deshalb rechtfertigt es die Einschränkung der Wahlgleichheit nicht. In der Politikwissenschaft wurde das scharf kritisiert (S. 133).</p></div>
<div class="ergbox"><b>Ergänzung:</b> Auch Belgien hat das Wahlalter für die Europawahl 2024 auf 16 gesenkt. Auf der Folie fehlt das.</div>`,
check:[
 {q:"Warum spricht die Folie von „27 Wahlen“?", o:["Weil in 27 Wochen gewählt wird","Weil 27 Fraktionen antreten","Weil jeder Staat eigene Regeln hat"], a:2, ex:"Wahlalter, Sperrklausel und Wahlpflicht unterscheiden sich.",
  w:{0:"Gewählt wurde an vier Tagen.",1:"Gewählt werden nationale Parteien, Fraktionen bilden sich erst danach."}},
 {q:"Welches Wahlsystem gilt bei der Europawahl in allen Staaten?", o:["Verhältniswahl","Relative Mehrheitswahl","Absolute Mehrheitswahl"], a:0, ex:"Die Einzelheiten regeln die Staaten selbst.",
  w:{1:"So wählt etwa Großbritannien sein Unterhaus.",2:"So wählt Frankreich seine Nationalversammlung in zwei Runden."}},
 {q:"Warum zogen 2024 so viele deutsche Parteien ins Europäische Parlament ein?", o:["Weil Deutschland Wahlpflicht hat","Weil es keine Sperrklausel gab","Weil jedes Bundesland eigene Sitze hat"], a:1, ex:"So reichte schon ein kleiner Stimmenanteil für einen Sitz.",
  w:{0:"Wahlpflicht gibt es in Deutschland nicht.",2:"Die 96 Sitze werden bundesweit verteilt."}}
]},
{id:"v7-7", t:"Wahlbeteiligung und „nationale Nebenwahlen“", html:`
<p>Wie viele gehen hin? Die Kurve zeigt ein deutliches Muster.</p>
${FIG_BET}
<ul><li><b>1979 bis 2014:</b> Im EU-Durchschnitt sinkt die Beteiligung von rund 62 auf knapp 43&nbsp;%.</li>
<li><b>Ab 2019:</b> Sie steigt wieder auf rund <b>51&nbsp;%</b>.</li>
<li><b>Deutschland:</b> Tiefpunkt 2004 mit 43&nbsp;%, dann Anstieg bis <b>64,8&nbsp;%</b> im Jahr 2024.</li></ul>
<h3>Sind Europawahlen überhaupt europäisch?</h3>
<p>Oft geht es im Wahlkampf um Themen aus dem eigenen Land. Deshalb nennt man sie <b>„nationale Nebenwahlen“</b>. Die Folie urteilt: Der Begriff ist zutreffend, <b>erklärt aber nicht alles</b>. Europäische Themen spielen auch eine Rolle.</p>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Der Fachbegriff heißt <b>„second-order elections“</b> (Reif und Schmitt 1980). Woran man Nebenwahlen erkennt (S. 133 f.):</p>
<ul><li>geringere Wahlbeteiligung als bei Bundestagswahlen</li><li>Regierungsparteien im Bund verlieren Stimmen</li><li>kleine Parteien haben bessere Chancen</li><li>Parteien und Medien investieren weniger</li></ul>
<p>Ein Grund: Wähler können schwer nachvollziehen, wie ihre Stimme die EU-Politik verändert.</p></div>
<div class="ergbox"><b>Ergänzung:</b> Der endgültige EU-Wert für 2024 liegt bei 50,7&nbsp;%, die Folie zeigt noch 50,97&nbsp;%. Vorsicht beim Buch: Es nennt für 2019 bei Deutschland 50,6&nbsp;%, das ist aber der EU-Durchschnitt. In Deutschland waren es 61,4&nbsp;%, wie auf der Folie.</div>`,
check:[
 {q:"Wie entwickelte sich die Wahlbeteiligung im EU-Durchschnitt?", o:["Sie sank bis 2014 und stieg danach","Sie stieg seit 1979 ununterbrochen","Sie sank seit 1979 ununterbrochen"], a:0, ex:"Von rund 62 auf knapp 43 %, dann wieder auf rund 51 %.",
  w:{1:"Lange Zeit ging sie zurück.",2:"2019 kam die Wende nach oben."}},
 {q:"Was meint „nationale Nebenwahlen“?", o:["Europawahlen finden am Tag der Bundestagswahl statt","Innenpolitik prägt die Europawahl","Nur kleine Staaten nehmen die Europawahl ernst"], a:1, ex:"Die Wahl gilt außerdem als weniger wichtig.",
  w:{0:"Die Termine sind unabhängig voneinander.",2:"Das Muster gibt es in großen und kleinen Staaten."}},
 {q:"Welches Merkmal passt zu „second-order elections“?", o:["Die Regierungsparteien gewinnen stark dazu","Die Beteiligung ist höher als bei nationalen Wahlen","Kleine Parteien schneiden besser ab"], a:2, ex:"Bei weniger wichtigen Wahlen probieren Wähler eher etwas anderes aus.",
  w:{0:"Regierungsparteien schneiden meist schlechter ab.",1:"Sie ist niedriger."}}
]},
{id:"v7-8", t:"Reformen, Bürgerinitiative und Ausblick", html:`
<p>Was tut die EU gegen das Demokratiedefizit? Die Vorlesung nennt vor allem den <b>Vertrag von Lissabon</b> (2009).</p>
<div class="merk"><b>Drei Ziele von Lissabon (Folie 26)</b><div class="mrows">
<div><span class="ml">Mehr Demokratie</span><span>stärkeres Europäisches Parlament, mehr Mitsprache der nationalen Parlamente, Bürgerinitiative, doppelte Mehrheit</span></div>
<div><span class="ml">Mehr Transparenz</span><span>klarer Kompetenzkatalog, öffentliche Ratssitzungen bei Gesetzen</span></div>
<div><span class="ml">Mehr Effektivität</span><span>fester Präsident des Europäischen Rates für 2,5 Jahre, Hoher Vertreter für Außenpolitik, mehr Mehrheitsentscheidungen</span></div></div></div>
<h3>Europäische Bürgerinitiative (EBI)</h3>
<p>Mit ihr können Bürger die Kommission auffordern, ein Gesetz vorzuschlagen. Das geht nur bei Themen, für die sie zuständig ist.</p>
<ol><li><b>7 Bürger</b> aus <b>7 EU-Ländern</b> im Wahlalter starten sie.</li><li>Sie sammeln <b>1 Million Unterschriften</b>.</li><li>Die Kommission muss sich damit befassen.</li></ol>
<p>Nur sehr wenige sind erfolgreich. Beispiel der Folie: <b>„Right2Water“</b>.</p>
<div class="ergbox"><b>Ergänzung:</b> Die EBI ist kein Volksentscheid. Die Kommission muss antworten, aber <b>kein Gesetz</b> vorschlagen. „Right2Water“ setzte sich für das Recht auf Wasser ein und war 2013 die erste erfolgreiche Initiative.</div>
<p>Weitere Wege der Beteiligung (Folie 25): wählen, kandidieren, Petition, Kontakt zu Abgeordneten, Klage vor dem Gerichtshof und Beschwerde beim <b>Europäischen Bürgerbeauftragten</b>.</p>
<h3>Vier Herausforderungen (Folie 30)</h3>
<ul><li><b>EU-Skepsis</b> und Austritt, Beispiel Brexit</li><li>Erstarken von <b>Rechtspopulismus und Rechtsextremismus</b></li><li><b>Angriffskrieg auf die Ukraine</b></li><li>Kritik an Bürokratie, schwacher Wirtschaft und Unregierbarkeit</li></ul>
<h3>Antwort auf die Leitfragen</h3>
<p>Die EU ist <b>sui generis</b> wegen Geschichte, Architektur und fehlendem Gewaltmonopol. Ein <b>Demokratiedefizit</b> zeigt sich bei Wahlbeteiligung und Identität. Lissabon hat es mit einem stärkeren Parlament und der EBI abgemildert, nicht beseitigt.</p>`,
check:[
 {q:"Was kann eine erfolgreiche Europäische Bürgerinitiative erreichen?", o:["Ein Gesetz tritt nach der Sammlung direkt in Kraft","Die Kommission muss sich mit dem Thema befassen","Das Parlament muss innerhalb eines Jahres zustimmen"], a:1, ex:"Sie regt ein Gesetz an, erzwingt es aber nicht.",
  w:{0:"Gesetze brauchen weiter Kommission, Parlament und Rat.",2:"Eine solche Pflicht gibt es nicht."}},
 {q:"Wie viele Unterschriften braucht eine Europäische Bürgerinitiative?", o:["1 Million","7 Millionen","100.000"], a:0, ex:"Die Zahl Sieben steht für die Bürger und Länder am Anfang.",
  w:{1:"Sieben ist die Mindestzahl der Initiatoren und ihrer Länder.",2:"Das wäre deutlich zu wenig."}},
 {q:"Welche Neuerung von Lissabon gehört zum Ziel „mehr Effektivität“?", o:["Öffentliche Ratssitzungen bei Gesetzen","Die Europäische Bürgerinitiative","Ein fester Präsident des Europäischen Rates"], a:2, ex:"Er wird für zweieinhalb Jahre gewählt, statt dass der Vorsitz halbjährlich wechselt.",
  w:{0:"Das gehört zu mehr Transparenz.",1:"Das gehört zu mehr Demokratie."}}
]}
];

CARDS[7]=[
 {id:"v7-c01", f:"Warum ist die EU ein System „sui generis“?", b:"1. Besondere Geschichte (Vertiefung, Erweiterung)\n2. Besondere politische Architektur\n3. Kein staatliches Gewaltmonopol"},
 {id:"v7-c02", f:"Sechs Prinzipien der EU", b:"1. Subsidiarität\n2. Supranationalität\n3. Solidarität\n4. Rechtstreue\n5. Kompromissbereitschaft\n6. Degressive Proportionalität"},
 {id:"v7-c03", f:"Subsidiarität in der EU", b:"Was: Die EU regelt nur, was dort besser geht.\nFolge: Alles andere bleibt bei Staaten, Ländern oder Städten.\nBeispiel: Über Spielplätze entscheidet die Stadt, über Zölle die EU."},
 {id:"v7-c04", f:"Acht Schritte der Vertiefung", b:"1. EGKS (Schuman-Plan)\n2. Römische Verträge\n3. Fusionsvertrag\n4. Einheitliche Europäische Akte\n5. Maastricht\n6. Amsterdam\n7. Nizza\n8. Lissabon"},
 {id:"v7-c05", f:"Vier Freiheiten des Binnenmarkts", b:"1. Waren\n2. Personen\n3. Dienstleistungen\n4. Kapital"},
 {id:"v7-c06", f:"Freier Personenverkehr: Was gehört dazu?", b:"1. Niederlassungs- und Beschäftigungsfreiheit\n2. Keine Kontrollen an Binnengrenzen\n3. Anerkennung von Abschlüssen"},
 {id:"v7-c07", f:"Drei Erweiterungsrunden: 1973, 1995, 2004", b:"1973: Dänemark, Großbritannien, Irland (EU9)\n1995: Finnland, Österreich, Schweden (EU15)\n2004: zehn Staaten, vor allem Osteuropa (EU25)"},
 {id:"v7-c08", f:"Zweimal „EU27“: Was ist der Unterschied?", b:"2007: mit Bulgarien und Rumänien, Großbritannien noch dabei\n2020: mit Kroatien, ohne Großbritannien (Brexit)"},
 {id:"v7-c09", f:"Das politische Kopenhagener Kriterium", b:"1. Stabile Institutionen\n2. Demokratie und Rechtsstaat\n3. Menschenrechte\n4. Schutz von Minderheiten"},
 {id:"v7-c10", f:"Wer steht an der Spitze? (Dezember 2026)", b:"Europäischer Rat: António Costa\nKommission: Ursula von der Leyen\nParlament: Roberta Metsola\nRat der EU: Irland (Wechsel alle sechs Monate)"},
 {id:"v7-c11", f:"Die zwei größten Fraktionen im Europäischen Parlament", b:"EVP: Christdemokraten und Konservative, 188 Sitze\nS&D: Sozialdemokraten, 136 Sitze"},
 {id:"v7-c12", f:"Strukturelles und institutionelles Demokratiedefizit", b:"Strukturell: kein einheitliches Staatsvolk\nInstitutionell: Organe sichern Vertretung und Beteiligung nicht genug\nBeispiel: Parlament ohne Initiativrecht (institutionell)"},
 {id:"v7-c13", f:"Demokratiedefizit: das Dreieck der Vorlesung", b:"1. Legitimation\n2. Partizipation\n3. Repräsentation"},
 {id:"v7-c14", f:"Europawahl: gleiche und verschiedene Regeln", b:"Gleich: Verhältniswahl\nVerschieden: Wahlalter, Sperrklausel, Wahlpflicht, Zahl der Sitze"},
 {id:"v7-c15", f:"Fünf Staaten mit Wahlpflicht bei der Europawahl", b:"1. Belgien\n2. Bulgarien\n3. Griechenland\n4. Luxemburg\n5. Zypern"},
 {id:"v7-c16", f:"Warum hat Deutschland bei Europawahlen keine Sperrklausel?", b:"Wer: Bundesverfassungsgericht (2011 und danach)\nWarum: Das Europäische Parlament arbeitet anders als der Bundestag.\nFolge: 2024 zogen 15 deutsche Parteien ein."},
 {id:"v7-c17", f:"Wahlbeteiligung bei Europawahlen: der Verlauf", b:"1979: rund 62 %\n2014: Tiefpunkt, knapp 43 %\n2024: rund 51 % (Deutschland 64,8 %)"},
 {id:"v7-c18", f:"„Nationale Nebenwahlen“ (second-order elections)", b:"Was: Europawahlen gelten als weniger wichtig und sind von Innenpolitik geprägt.\nWer: Reif und Schmitt (1980)\nUrteil der Folie: zutreffend, erklärt aber nicht alles"},
 {id:"v7-c19", f:"Drei Merkmale von Nebenwahlen im Ergebnis", b:"1. Geringere Wahlbeteiligung\n2. Verluste der Regierungsparteien\n3. Bessere Chancen für kleine Parteien"},
 {id:"v7-c20", f:"Drei Ziele des Vertrags von Lissabon", b:"1. Mehr Demokratie\n2. Mehr Transparenz\n3. Mehr Effektivität"},
 {id:"v7-c21", f:"Lissabon: Was sollte die EU demokratischer machen?", b:"1. Stärkeres Europäisches Parlament\n2. Mehr Mitsprache nationaler Parlamente\n3. Europäische Bürgerinitiative\n4. Doppelte Mehrheit"},
 {id:"v7-c22", f:"Europäische Bürgerinitiative: die Regeln", b:"Start: 7 Bürger aus 7 EU-Ländern\nHürde: 1 Million Unterschriften\nFolge: Die Kommission muss sich damit befassen.\nBeispiel im Text: „Right2Water“"},
 {id:"v7-c23", f:"Europäischer Bürgerbeauftragter", b:"Aufgabe: untersucht Beschwerden über Missstände in EU-Organen\nWahl: durch das Europäische Parlament\nZiel: einvernehmliche Lösung"},
 {id:"v7-c24", f:"Vier Herausforderungen der EU", b:"1. EU-Skepsis und Austritt (Brexit)\n2. Rechtspopulismus und Rechtsextremismus\n3. Krieg gegen die Ukraine\n4. Bürokratie und schwache Wirtschaft"}
];
Object.assign(CARD_CTX,{
 "v7-c01":"Was ist die EU?","v7-c02":"Grundlagen","v7-c03":"Wer ist zuständig?","v7-c04":"Verträge","v7-c05":"Binnenmarkt","v7-c06":"Binnenmarkt","v7-c07":"Erweiterung","v7-c08":"Leicht zu verwechseln",
 "v7-c09":"Beitritt","v7-c10":"Personen","v7-c11":"Europäisches Parlament","v7-c12":"Leicht zu verwechseln","v7-c13":"Maßstab","v7-c14":"Europawahl","v7-c15":"Europawahl","v7-c16":"Europawahl",
 "v7-c17":"Europawahl","v7-c18":"Fachbegriff","v7-c19":"Europawahl","v7-c20":"Reform","v7-c21":"Reform","v7-c22":"Beteiligung","v7-c23":"Beteiligung","v7-c24":"Ausblick"});
Object.assign(CARD_INFO,{
 "v7-c10":"Ämter wechseln: Ratsvorsitz zum 1. Januar 2027 planmäßig Litauen, Neuwahl der Parlamentsspitze Anfang 2027. Vor der Klausur prüfen.",
 "v7-c11":"Stand der ersten Sitzung am 16. Juli 2024, 720 Sitze insgesamt."});

KREUZ.push(
 {id:"v7-x01", ch:7, stem:"Zu Vertiefung und Erweiterung gilt:", s:[
  ["Die Einheitliche Europäische Akte steht für den Binnenmarkt.", true, "Mit den vier Freiheiten für Waren, Personen, Dienstleistungen und Kapital."],
  ["Der Vertrag von Nizza ist die heutige Grundlage der EU.", false, "Das ist der Vertrag von <b>Lissabon</b>."],
  ["Mit Kroatien hatte die EU 2013 erstmals 28 Mitglieder.", true, "Seit dem Brexit 2020 sind es wieder 27."]]},
 {id:"v7-x02", ch:7, stem:"Zu den Organen der EU gilt:", s:[
  ["Der Rat der EU hat einen für fünf Jahre gewählten Präsidenten.", false, "Der Vorsitz <b>wechselt alle sechs Monate</b> zwischen den Staaten."],
  ["Im Europäischen Parlament bilden Abgeordnete Fraktionen nach Ländern.", false, "Sie schließen sich nach <b>Parteienfamilien</b> zusammen."],
  ["Die EVP ist seit 2024 die stärkste Fraktion.", true, "188 von 720 Sitzen."]]},
 {id:"v7-x03", ch:7, stem:"Zum Demokratiedefizit gilt:", s:[
  ["Das strukturelle Defizit meint das Fehlen eines einheitlichen Staatsvolkes.", true, "Es betrifft die Grundlage der Legitimation."],
  ["Das institutionelle Defizit meint die geringe Bekanntheit der Kommissare.", false, "Es meint, dass die <b>Organe</b> Vertretung und Beteiligung nicht genug sichern."],
  ["Der Vertrag von Lissabon hat das Europäische Parlament gestärkt.", true, "Dazu kam die Europäische Bürgerinitiative."]]},
 {id:"v7-x04", ch:7, stem:"Zur Europawahl 2024 gilt:", s:[
  ["In Deutschland durfte man erstmals ab 16 Jahren wählen.", true, "Bei früheren Europawahlen lag die Grenze bei 18."],
  ["In Deutschland galt eine Sperrklausel von fünf Prozent.", false, "Es gab <b>keine</b> Sperrklausel, darum zogen 15 Parteien ein."],
  ["In allen Mitgliedstaaten wurde nach Verhältniswahl gewählt.", true, "Die Einzelheiten regeln die Staaten."]]},
 {id:"v7-x05", ch:7, stem:"Zur Europäischen Bürgerinitiative gilt:", s:[
  ["Sie braucht eine Million Unterschriften.", true, "Gestartet wird sie von mindestens sieben Bürgern aus sieben Ländern."],
  ["Sie verpflichtet die Kommission, ein Gesetz vorzulegen.", false, "Die Kommission muss sich <b>damit befassen</b>, mehr nicht."],
  ["Die meisten Initiativen sind erfolgreich.", false, "Laut Folie sind es nur <b>sehr wenige</b>."]]}
);
