/* ================= Seminar, Block VII (17.12.): Die Erweiterung der EU =================
   Kern (unmarkiert): Folien des Dozenten „08_eu_erweiterung“ (35 Folien) und Textgrundlage Lippert (2020), Die Erweiterungsgeschichte der EU, S. 119–146.
   Empfehlung (EMPF, litbox): Lippert (2020) Beitritt, Austritt und europäische Assoziierung, Schwarz (2014, der Dozent selbst), Schimmelfennig (2023, englisch), Kaeding (2024).
   Folie 17 (BTI Wirtschaft) zeigt dieselben Kurven wie Folie 18 (BTI Demokratie). Abgleich mit Schwarz 2014, S. 319: Es sind die Demokratiewerte. Steht als Ergänzung in se7-4.
   Lippert schreibt 2018/2020: 28 Mitglieder, Brexit noch geplant. Überholtes steht berichtigt in ergbox.
   Referat geprüft: fasst die Texte zusammen, nichts darüber hinaus. Presseschau geprüft: anderes Thema. Beides nicht übernommen, keine Namen von Studierenden.
   Lektion se7-15 ist ganz Ergänzung, Stand 28.12.2026, vor der Klausur prüfen. IDs se7-… nie umbenennen. */
UPLOADS.push({c:"se", ch:107, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten (08_eu_erweiterung)", ok:true}, {k:"Referat", t:"Folien zum Referat", ok:true}, {k:"Presseschau", t:"Folien zur Presseschau", ok:true},
 {k:"Textgrundlage", t:"Lippert 2020, Erweiterungsgeschichte", ok:true}, {k:"Empfehlung", t:"Lippert 2020, Beitritt, Austritt, Assoziierung", ok:true},
 {k:"Empfehlung", t:"Schwarz 2014", ok:true}, {k:"Empfehlung", t:"Schimmelfennig 2023", ok:true}, {k:"Empfehlung", t:"Kaeding 2024", ok:true}], added:"2026-12-28"});
chOf(107).lit="Folien „VII. Die Erweiterung der EU“ (17.12.). Textgrundlage: Lippert (2020), Die Erweiterungsgeschichte der Europäischen Union, S. 119–146. Empfehlungen: Lippert (2020), Beitritt, Austritt und europäische Assoziierung; Schwarz (2014), Die Erweiterung der Europäischen Union; Schimmelfennig (2023), Fit through Flexibility? (englisch); Kaeding (2024), Wie soll die Union wachsen? Alle als PDF im Moodle-Kurs.";

const FIG_ACHSEN=`<svg viewBox="0 0 360 214" role="img" aria-label="Zwei Achsen: nach oben Vertiefung, nach unten Desintegration, nach rechts Erweiterung, nach links Austritt" style="width:100%;max-width:400px;display:block;margin:10px auto;font:12px var(--sans)">
  <defs><marker id="s7pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"/></marker></defs>
  <g style="stroke:var(--accent);stroke-width:2;fill:none"><line x1="180" y1="182" x2="180" y2="30" marker-start="url(#s7pf)" marker-end="url(#s7pf)"/><line x1="76" y1="106" x2="272" y2="106" marker-start="url(#s7pf)" marker-end="url(#s7pf)"/></g>
  <text x="180" y="18" text-anchor="middle" style="fill:var(--ink);font-weight:600">Vertiefung</text><text x="180" y="204" text-anchor="middle" style="fill:var(--ink);font-weight:600">Desintegration</text>
  <text x="280" y="110" style="fill:var(--ink);font-weight:600">Erweiterung</text><text x="68" y="110" text-anchor="end" style="fill:var(--ink);font-weight:600">Austritt</text>
  <text x="190" y="50" style="fill:var(--muted)">mehr gemeinsam regeln</text><text x="190" y="170" style="fill:var(--muted)">weniger gemeinsam</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze nach Folie 6</p>`;

const FIG_STUFEN=`<svg viewBox="0 0 360 176" role="img" aria-label="Treppe mit vier Stufen: 1 Erster Beitrittsschritt mit 50 Prozent Geld, 2 Zwischenstufe mit 75 Prozent, 3 Neues Mitglied mit 100 Prozent ohne Veto, 4 Volle Mitgliedschaft" style="width:100%;max-width:420px;display:block;margin:10px auto;font:12px var(--sans)">
  <g style="fill:none;stroke:var(--accent);stroke-width:1.5"><rect x="6" y="122" width="84" height="48"/><rect x="92" y="90" width="84" height="80"/><rect x="178" y="58" width="84" height="112"/></g><rect x="264" y="26" width="90" height="144" style="fill:var(--accent)"/>
  <text x="48" y="142" text-anchor="middle" style="fill:var(--ink);font-weight:600">I. Anfang</text><text x="48" y="160" text-anchor="middle" style="fill:var(--ink)">50 % Geld</text>
  <text x="134" y="110" text-anchor="middle" style="fill:var(--ink);font-weight:600">II. Mitte</text><text x="134" y="128" text-anchor="middle" style="fill:var(--ink)">75 % Geld</text><text x="134" y="146" text-anchor="middle" style="fill:var(--ink)">Rederecht</text>
  <text x="220" y="78" text-anchor="middle" style="fill:var(--ink);font-weight:600">III. Neu</text><text x="220" y="96" text-anchor="middle" style="fill:var(--ink)">100 % Geld</text><text x="220" y="114" text-anchor="middle" style="fill:var(--ink)">Stimmrecht</text><text x="220" y="132" text-anchor="middle" style="fill:var(--ink)">kein Veto</text>
  <text x="309" y="48" text-anchor="middle" style="fill:var(--accent-ink);font-weight:600">IV. Voll</text><text x="309" y="68" text-anchor="middle" style="fill:var(--accent-ink)">alle Rechte</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze, vereinfacht nach Folie 24 (Emerson et al. 2021)</p>`;

LESSONS[107]=[
{id:"se7-1", t:"Folien: Breiter, tiefer oder wieder zurück", html:`
<p>Eine WG kann zwei Dinge tun: neue Leute aufnehmen oder mehr zusammen machen, etwa gemeinsam einkaufen. Sie kann aber auch schrumpfen, weil jemand auszieht. Genauso ordnet Schwarz die Bewegungen der EU.</p>
${FIG_ACHSEN}
<div class="merk"><b>Die vier Richtungen (Folien 3–6)</b><div class="mrows">
<div><span class="ml">Vertiefung</span><span>mehr gemeinsame Regeln, von der Montanunion 1952 bis Lissabon 2009</span></div>
<div><span class="ml">Desintegration</span><span>das Gegenteil: Gemeinsames wird zurückgebaut</span></div>
<div><span class="ml">Erweiterung</span><span>mehr Mitglieder, von sechs auf zeitweise 28 Staaten</span></div>
<div><span class="ml">Austritt</span><span>das Gegenteil: Ein Staat geht, bisher nur Großbritannien</span></div></div></div>
<h3>Zwei Definitionen von Schimmelfennig und Sedelmeier</h3>
<ul><li><b>Europäisierung (2005, Folie 7):</b> ein Prozess, in dem Staaten Regeln der EU übernehmen.</li>
<li><b>Erweiterung (2002, bei Lippert S. 134):</b> <b>horizontale Institutionalisierung</b>. Werte, Normen und Regeln der EU breiten sich auf weitere Staaten aus.</li>
<li><b>Vertiefung</b> ist dagegen <b>vertikale Institutionalisierung</b>.</li></ul>
<p>Nach dieser Sicht beginnt Erweiterung lange vor dem Beitritt: sobald ein Land anfängt, seine Gesetze anzupassen.</p>
<div class="ergbox"><b>Ergänzung</b>In Block V war Europäisierung weiter gefasst: Dort ging es auch darum, wie Mitgliedstaaten die EU prägen. Hier zählt nur die Richtung von der EU zum Staat.</div>
<div class="merk"><b>Das bleibt hängen</b>Vertiefung heißt mehr Regeln, Erweiterung heißt mehr Staaten, für die sie gelten.</div>`,
check:[
 {q:"Was ist nach Schimmelfennig und Sedelmeier „horizontale Institutionalisierung“?", o:["Die EU bekommt neue Zuständigkeiten.","Regeln der EU gelten für weitere Staaten.","Ein Staat verlässt die gemeinsamen Regeln."], a:1, ex:"Horizontal heißt: in die Breite, also Erweiterung.",
  w:{0:"Das wäre vertikal, also Vertiefung.",2:"Das wäre ein Austritt, das Gegenstück zur Erweiterung."}},
 {q:"Welcher Gegensatz steht auf Folie 6 zur Vertiefung?", o:["Desintegration","Europäisierung","Erweiterung"], a:0, ex:"Vertiefung baut Gemeinsames auf, Desintegration baut es ab.",
  w:{1:"Sie meint die Übernahme von EU-Regeln, kein Gegenteil.",2:"Die Erweiterung ist die andere Achse. Ihr Gegenteil ist der Austritt."}}
]},
{id:"se7-2", t:"Folien: Wer darf hinein? Artikel 49 und Kopenhagen", html:`
<p>Wer in einen Verein will, stellt einen Antrag. Der Verein prüft: Passt die Person zu uns, kann sie den Beitrag zahlen, hält sie die Satzung ein? Und haben wir überhaupt noch Platz?</p>
<div class="merk"><b>Die formale Grundlage (Folien 8, 9)</b><div class="mrows">
<div><span class="ml">Art. 49 EUV</span><span>Jeder <b>europäische Staat</b>, der die Werte der EU achtet und fördert, darf den Beitritt <b>beantragen</b>.</span></div>
<div><span class="ml">Art. 2 EUV</span><span>Die Werte: Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit, Menschenrechte samt Minderheitenrechten</span></div></div></div>
<p>Beantragen heißt nicht bekommen. Ein <b>Recht auf Aufnahme gibt es nicht</b> (Lippert, S. 133).</p>
<h3>Die Kopenhagener Kriterien von 1993 (Folie 10)</h3>
<ol class="gl"><li><b>Politisch:</b> stabile Institutionen, Menschenrechte, Schutz von Minderheiten</li>
<li><b>Wirtschaftlich:</b> eine funktionierende Marktwirtschaft, die dem Wettbewerb im Binnenmarkt standhält</li>
<li><b>Acquis:</b> Übernahme des gesamten Rechts der EU, des <b>Acquis communautaire</b></li></ol>
<h3>Das „vergessene Kriterium“</h3>
<p>Ein viertes richtet sich nicht an den Bewerber, sondern an die EU selbst: Sie muss <b>fähig sein, neue Mitglieder aufzunehmen</b>, ohne ihren Schwung zu verlieren. Schwarz nennt es „vergessen“, weil meist nur von den ersten drei die Rede ist.</p>
<div class="merk"><b>Das bleibt hängen</b>Drei Kriterien prüfen den Bewerber, das vierte prüft die EU.</div>`,
check:[
 {q:"An wen richtet sich das „vergessene Kriterium“?", o:["An die EU selbst","An den Bewerberstaat","An das Europäische Parlament"], a:0, ex:"Die EU muss neue Mitglieder verkraften können.",
  w:{1:"Für ihn gelten die drei bekannten Kriterien.",2:"Es stimmt zu, aber das Kriterium meint die Union als Ganzes."}},
 {q:"Was bedeutet das Acquis-Kriterium?", o:["Der Bewerber hat den Euro schon eingeführt.","Der Bewerber zahlt vorab in den Haushalt ein.","Der Bewerber übernimmt das ganze EU-Recht."], a:2, ex:"Acquis communautaire heißt gemeinschaftlicher Besitzstand.",
  w:{0:"Das Ziel der Währungsunion muss er teilen, den Euro bekommt er erst später.",1:"Eine solche Vorleistung gibt es nicht."}}
]},
{id:"se7-3", t:"Folien: Der Weg zum Beitritt, Schritt für Schritt", html:`
<p>Ein Führerschein dauert, weil viele Prüfungen aufeinander folgen. Beim EU-Beitritt ist es ähnlich, nur sitzen hier 27 Prüfer am Tisch, und jeder kann den nächsten Schritt stoppen.</p>
<h3>Neun Schritte (Folie 11)</h3>
<ol class="gl"><li><b>Antrag</b> an den Rat</li>
<li><b>Stellungnahme</b> der Kommission, genannt <b>Avis</b></li>
<li><b>Kandidatenstatus:</b> Rat einstimmig, Parlament mit Mehrheit</li>
<li><b>Beginn der Verhandlungen:</b> Rat einstimmig</li>
<li><b>Screening:</b> Die Kommission vergleicht das Recht des Landes mit dem der EU, Kapitel für Kapitel (<b>35 Kapitel</b>).</li>
<li><b>Kapitel öffnen und schließen:</b> Rat jedes Mal einstimmig</li>
<li><b>Beitrittsvertrag</b> samt Anpassung der EU-Verträge</li>
<li><b>Beschluss:</b> Rat einstimmig, Parlament mit <b>absoluter Mehrheit</b></li>
<li><b>Ratifizierung</b> in allen Staaten, teils mit Volksabstimmung</li></ol>
<h3>Was daran politisch ist</h3>
<ul><li><b>Viele Vetos:</b> An fast jeder Stelle genügt ein einziges Land zum Bremsen.</li>
<li><b>Kein Feilschen über Inhalte:</b> Das EU-Recht steht fest. Verhandelt wird vor allem über <b>Übergangsfristen</b> (Lippert, S. 122).</li></ul>
<div class="ergbox"><b>Ergänzung</b>Der genaue Name ist „vorläufig geschlossen“: Bis zum Vertrag kann ein Kapitel wieder geöffnet werden. In Lipperts zweitem Text (S. 629) heißt es, den Kandidatenstatus gebe es erst mit Beginn der Verhandlungen. Folie 11 trennt beides, und so ist es auch: Bosnien-Herzegowina und Georgien sind Kandidaten ohne Verhandlungen.</div>
<div class="merk"><b>Das bleibt hängen</b>Im Rat gilt durchgehend Einstimmigkeit, im Parlament am Ende die absolute Mehrheit.</div>`,
check:[
 {q:"Was macht die Kommission beim Screening?", o:["Sie befragt die Bevölkerung des Bewerberlandes.","Sie vergleicht das nationale Recht mit dem der EU.","Sie entscheidet endgültig über den Beitritt."], a:1, ex:"So zeigt sich je Kapitel, was noch fehlt.",
  w:{0:"Umfragen gehören nicht dazu.",2:"Entscheiden müssen Rat, Parlament und alle Staaten."}},
 {q:"Mit welcher Mehrheit muss das Europäische Parlament dem Beitritt zustimmen?", o:["Zweidrittelmehrheit","Einfache Mehrheit","Absolute Mehrheit"], a:2, ex:"Mehr als die Hälfte aller Abgeordneten muss zustimmen, nicht nur der Anwesenden.",
  w:{0:"Zwei Drittel braucht es für ein Misstrauensvotum gegen die Kommission.",1:"Sie reicht beim Beitritt nicht."}}
]},
{id:"se7-4", t:"Folien: Wer steht wo? Kandidaten, Kapitel, Noten", html:`
<p>Im Zeugnis stehen zwei Dinge: die Note und ob du dich verbessert hast. Die Kommission bewertet die Bewerber genauso, einmal nach <b>Stand</b> (Preparedness) und einmal nach <b>Fortschritt</b> (Progress).</p>
<div class="merk"><b>Zehn Länder auf Folie 12</b><div class="mrows">
<div><span class="ml">Verhandeln (7)</span><span>Albanien, Montenegro, Nordmazedonien, Serbien, Türkei, Ukraine, Moldau</span></div>
<div><span class="ml">Kandidat ohne Verhandlung (2)</span><span>Bosnien-Herzegowina, Georgien</span></div>
<div><span class="ml">Möglicher Kandidat (1)</span><span>Kosovo</span></div></div></div>
<h3>Sechs Blöcke statt 33 Einzelkapitel (Folie 13)</h3>
<p>Die Kapitel sind in <b>Cluster</b> gebündelt: Grundlagen, Binnenmarkt, Wettbewerbsfähigkeit, Grüne Agenda, Ressourcen und Landwirtschaft, Außenbeziehungen. Die <b>Grundlagen</b> (Justiz, Grundrechte, Demokratie) werden <b>zuerst geöffnet und zuletzt geschlossen</b>.</p>
<h3>Was die Schaubilder zeigen (Folien 14–18)</h3>
<ul><li><b>Vorn:</b> Montenegro. Alle Kapitel sind offen, die meisten vorläufig geschlossen.</li>
<li><b>Danach:</b> Albanien, alle Kapitel offen, erst wenige geschlossen.</li>
<li><b>Festgefahren:</b> Türkei. Einige Kapitel sind offen, nur eines ist geschlossen.</li>
<li><b>Demokratie (BTI):</b> Albanien und Nordmazedonien stehen 2026 am besten. Die Türkei ist am stärksten abgestürzt, auch Serbien und Georgien fallen deutlich.</li></ul>
<p>Der <b>BTI</b> (Transformationsindex der Bertelsmann-Stiftung) reicht bis 10. Ab 8 gilt ein Land als Demokratie in Konsolidierung. Diese Marke erreicht 2026 <b>keiner</b> der zehn.</p>
<div class="ergbox"><b>Ergänzung</b>Die Folien sind Schaubilder ohne Text, die Deutung ist von Claude. Folie 13 zeigt 33 Kapitel, Folie 11 nennt 35: Die letzten beiden (Institutionen, Sonstiges) gehören zu keinem Cluster. Folie 17 heißt „Wirtschaft“, zeigt aber dieselben Kurven wie Folie 18 „Demokratie“. Die Startwerte passen zu den Demokratiewerten im Aufsatz von Schwarz (2014, S. 319). Vermutlich ist die falsche Grafik auf Folie 17 gelandet.</div>
<div class="merk"><b>Das bleibt hängen</b>Montenegro führt, die Türkei steht still, und in Sachen Demokratie ist niemand am Ziel.</div>`,
check:[
 {q:"Welche Länder sind laut Folie 12 Kandidaten, verhandeln aber noch nicht?", o:["Nordmazedonien und Montenegro","Republik Moldau und Ukraine","Bosnien-Herzegowina und Georgien"], a:2, ex:"Sie haben den Status, aber keine eröffneten Verhandlungen.",
  w:{0:"Beide stehen auf der Folie bei den eröffneten Verhandlungen.",1:"Auch mit ihnen verhandelt die EU bereits."}},
 {q:"Welcher Cluster wird zuerst geöffnet und zuletzt geschlossen?", o:["Grundlagen","Binnenmarkt","Außenbeziehungen"], a:0, ex:"Justiz und Grundrechte begleiten so den ganzen Weg.",
  w:{1:"Er ist groß, hat aber keine Sonderrolle.",2:"Er umfasst nur zwei Kapitel und hat keine Sonderrolle."}}
]},
{id:"se7-5", t:"Lippert: Von Nord nach Süd, die ersten Runden", html:`
<p>Als 1957 sechs Staaten die EWG gründeten, schauten die Briten erst zu und bauten einen eigenen Club, die <b>EFTA</b>. Vier Jahre später klopften sie doch an. Lippert nennt die EFTA deshalb für manche Länder einen „Wartesaal“ (S. 121).</p>
<div class="merk"><b>Drei Runden im alten Westen</b><div class="mrows">
<div><span class="ml">1973 Nord</span><span><b>Großbritannien, Irland, Dänemark.</b> Frankreich hatte die Briten zuvor blockiert. Erst der Gipfel von Den Haag 1969 machte den Weg frei.</span></div>
<div><span class="ml">1981/86 Süd</span><span><b>Griechenland</b>, dann <b>Spanien und Portugal</b>. Junge Demokratien nach Diktaturen, wirtschaftlich deutlich schwächer.</span></div>
<div><span class="ml">1995 EFTA</span><span><b>Österreich, Schweden, Finnland.</b> Reich, schnell verhandelt, Nettozahler. Das Ende des Ost-West-Konflikts machte es neutralen Staaten leichter.</span></div></div></div>
<h3>Was 1973 für immer festlegte (S. 122)</h3>
<ul><li>Neue übernehmen den <b>ganzen Acquis</b>. Verhandelt werden nur Fristen.</li>
<li>Darum gilt: <b>Je später ein Land kommt, desto weniger kann es mitgestalten.</b></li>
<li><b>Moving target:</b> Die EG entwickelt sich weiter, während verhandelt wird. Das Ziel bewegt sich also.</li></ul>
<h3>Was die Süderweiterung neu brachte (S. 125 f.)</h3>
<p>Der Beitritt sollte <b>Demokratien stabilisieren</b>. Dafür zahlte die EG: Sie wurde stärker zu einer <b>Entwicklungsgemeinschaft</b> mit dauerhaften Hilfen für ärmere Regionen.</p>
<p><b>Sonderfall Norwegen:</b> Zweimal ausgehandelt, zweimal vom Volk abgelehnt (1972 und 1994).</p>
<div class="merk"><b>Das bleibt hängen</b>Nord: politisches Gewicht. Süd: Demokratie stützen. 1995: reiche Nachbarn, leichte Runde.</div>`,
check:[
 {q:"Welches Motiv der EG stand bei der Süderweiterung vorn?", o:["Neue Nettozahler gewinnen","Junge Demokratien stabilisieren","Die britische Macht ausgleichen"], a:1, ex:"Griechenland, Spanien und Portugal hatten gerade ihre Diktaturen überwunden.",
  w:{0:"Das passt zu 1995. Die Südländer brauchten Hilfen.",2:"Bei Lippert geht es um das Gewicht Deutschlands, und zwar 1973."}},
 {q:"Was meint das „Moving-target-Problem“?", o:["Die EG ändert sich, während ein Land verhandelt.","Ein Bewerber zieht seinen Antrag mehrmals zurück.","Ein Bewerber wechselt während der Gespräche die Regierung."], a:0, ex:"Der Bewerber muss auch alles übernehmen, was inzwischen neu dazukommt.",
  w:{1:"Das kam vor, etwa bei Island, heißt aber nicht so.",2:"Gemeint ist die Bewegung auf Seiten der Gemeinschaft."}}
]},
{id:"se7-6", t:"Lippert: Der große Sprung nach Osten", html:`
<p>Stell dir vor, eine Klasse mit 15 Kindern bekommt an einem Tag zehn neue dazu. Genau das passierte am <b>1. Mai 2004</b>.</p>
<div class="merk"><b>Der Weg dorthin (S. 127–130)</b><div class="mrows">
<div><span class="ml">1989</span><span>Der Kommunismus bricht zusammen. Die neuen Regierungen wollen „zurück nach Europa“.</span></div>
<div><span class="ml">1993</span><span>Kopenhagen: Die EU sagt grundsätzlich Ja und knüpft das an Kriterien.</span></div>
<div><span class="ml">1998/2000</span><span>Verhandlungen in zwei Gruppen. Der Kosovo-Krieg 1999 beschleunigt alles.</span></div>
<div><span class="ml">2004</span><span><b>Zehn Staaten</b>: acht aus Ostmitteleuropa, dazu Malta und Zypern</span></div>
<div><span class="ml">2007</span><span><b>Bulgarien und Rumänien</b>, mit Kontrolle nach dem Beitritt</span></div></div></div>
<h3>Zwei neue Probleme</h3>
<ul><li><b>Großes Gefälle:</b> Die zehn Kandidaten aus Mittel- und Osteuropa lagen 2001 bei gut 43 Prozent der Wirtschaftskraft der EU-15. Rund <b>300 Übergangsregelungen</b> federten das ab, etwa bei der Freizügigkeit für Arbeitnehmer.</li>
<li><b>Unfertig beigetreten:</b> Bei Bulgarien und Rumänien überwachte die EU erstmals auch <b>nach</b> dem Beitritt Justiz und Korruptionsbekämpfung.</li></ul>
<h3>Warum niemand Nein sagte</h3>
<p>Die EU hatte jahrelang von historischer Gerechtigkeit gesprochen. Mit diesen Worten band sie sich selbst. Schimmelfennig nennt das <b>rhetorical action</b>: Wer so redet, kann schlecht dagegen stimmen. Kein Staat legte sein Veto ein.</p>
<div class="ergbox"><b>Ergänzung</b>Die Kontrolle für Bulgarien und Rumänien endete erst 2023. Lippert konnte das noch nicht wissen.</div>
<div class="merk"><b>Das bleibt hängen</b>Die Osterweiterung war ein großer Sprung auf einmal. Versprechen banden die EU stärker als Rechnungen.</div>`,
check:[
 {q:"Was erklärt der Begriff „rhetorical action“ bei der Osterweiterung?", o:["Die Bewerber überzeugten die EU mit Statistiken.","Reden im Parlament ersetzten die Verhandlungen.","Die EU war an ihre eigenen Worte gebunden."], a:2, ex:"Wer Europas Einheit beschwört, kann den Beitritt kaum ablehnen.",
  w:{0:"Es geht um Werte und Versprechen, nicht um Zahlen.",1:"Verhandelt wurde trotzdem, und zwar jahrelang."}},
 {q:"Was war beim Beitritt Bulgariens und Rumäniens neu?", o:["Beide übernahmen nur einen Teil des EU-Rechts.","Die EU kontrollierte auch nach dem Beitritt weiter.","Beide traten ohne Verhandlungen bei."], a:1, ex:"Überwacht wurden vor allem Justiz und Korruptionsbekämpfung.",
  w:{0:"Auch für sie galt der ganze Acquis.",2:"Verhandelt wurde ab 2000."}}
]},
{id:"se7-7", t:"Lippert: Kroatien, Westbalkan und der Sonderfall Türkei", html:`
<p>„Du bist bald dran“ klingt gut. Hört man es zwanzig Jahre lang, glaubt man es nicht mehr. So geht es den Ländern des Westbalkans.</p>
<h3>Westbalkan (S. 130 f.)</h3>
<ul><li><b>2003, Thessaloniki:</b> Die EU verspricht der Region eine Zukunft in der Union.</li>
<li><b>2013:</b> <b>Kroatien</b> tritt bei, nach 74 Monaten Verhandlung. Slowenien hatte sie wegen eines Grenzstreits etwa ein Jahr lang blockiert.</li>
<li><b>2018, Sofia:</b> Die EU wiederholt das Versprechen, aber ohne Datum.</li>
<li><b>Kosovo:</b> Fünf EU-Staaten erkennen es nicht als Staat an.</li>
<li><b>Geopolitik:</b> Russland, China und die Türkei werben ebenfalls um die Region. Einen Rabatt auf die Kriterien gab es dafür laut Lippert noch nicht.</li></ul>
<h3>Sonderfall Türkei (S. 131–133)</h3>
<div class="merk"><b>Vier Stationen</b><div class="mrows">
<div><span class="ml">1963</span><span>Assoziierung, ein späterer Beitritt wird mitgedacht</span></div>
<div><span class="ml">1987</span><span>Antrag auf Mitgliedschaft</span></div>
<div><span class="ml">2005</span><span>Verhandlungen beginnen, von Anfang an <b>ergebnisoffen</b></span></div>
<div><span class="ml">seit 2016</span><span>Nach dem Putschversuch entfernt sich das Land weit von den politischen Kriterien.</span></div></div></div>
<p>Lippert sieht Gründe auf <b>beiden Seiten</b>: den Umbau des Staates zu einer autoritären Präsidialherrschaft und die Zweideutigkeit der EU, die nie wirklich wusste, ob sie die Türkei will. Dazu kommt der ungelöste Zypern-Konflikt. Trotzdem bricht niemand die Gespräche ab.</p>
<div class="merk"><b>Das bleibt hängen</b>Ein Versprechen ohne Termin verliert an Kraft. Bilaterale Streitigkeiten können alles aufhalten.</div>`,
check:[
 {q:"Warum dauerten die Verhandlungen mit Kroatien unter anderem so lange?", o:["Slowenien blockierte wegen eines Grenzstreits.","Kroatien hatte seinen Antrag zeitweise zurückgezogen.","Das Europäische Parlament lehnte den Vertrag ab."], a:0, ex:"Ein einzelner Nachbar konnte alles rund ein Jahr aufhalten.",
  w:{1:"Zurückgezogen hat seinen Antrag Island.",2:"Das Parlament hat noch nie einen Beitritt abgelehnt."}},
 {q:"Was war an den Verhandlungen mit der Türkei von Anfang an besonders?", o:["Sie begannen ohne förmlichen Antrag.","Sie sollten nach genau zehn Jahren enden.","Sie wurden ausdrücklich ergebnisoffen geführt."], a:2, ex:"Mehrere Mitgliedstaaten hatten große Bedenken.",
  w:{0:"Den Antrag gab es schon 1987.",1:"Eine solche Frist wurde nicht gesetzt."}}
]},
{id:"se7-8", t:"Lippert: Warum wächst die EU überhaupt?", html:`
<p>Warum wollen Leute in einen Sportverein, und warum nimmt der Verein sie? Es braucht beide Seiten. So erklärt Lippert die <b>Dynamik der Erweiterung</b>.</p>
<h3>Gründe innerhalb der EU (S. 133–136)</h3>
<ul><li><b>Offenheit:</b> Alle Verträge enthielten eine Beitrittsklausel.</li>
<li><b>Schwungrad:</b> Vor jeder Runde lassen sich Reformen anstoßen. Befürworter der Vertiefung und Freunde einer lockeren EU hoffen beide auf einen Vorteil.</li>
<li><b>Paketlösungen:</b> Wer Nachteile fürchtet, bekommt einen Ausgleich.</li>
<li><b>Keine gute Alternative:</b> Wer nur angebunden ist, muss Regeln übernehmen, darf aber nicht mitentscheiden.</li></ul>
<div class="merk"><b>Drei Motive der Bewerber, drei Theorien (S. 136–138)</b><div class="mrows">
<div><span class="ml">Wohlstand</span><span>Binnenmarkt, Hilfen, Modernisierung. Betont vom <b>liberalen Intergouvernementalismus</b>.</span></div>
<div><span class="ml">Sicherheit</span><span>Einfluss sichern, nicht am Rand stehen. Betont vom <b>(Neo-)Realismus</b>.</span></div>
<div><span class="ml">Herrschaft</span><span>Demokratie festigen, dazugehören, Identität. Betont vom <b>Sozialkonstruktivismus</b>.</span></div></div></div>
<p>Beim dritten Motiv gehen die Länder auseinander: Junge Demokratien im Osten sahen im Beitritt eine Stütze. Gefestigte Demokratien wie Großbritannien fühlten sich politisch und kulturell eher fremd. Lippert deutet den <b>Brexit</b> als späte Korrektur dieser umstrittenen Entscheidung.</p>
<h3>Kein Automatismus</h3>
<p>Die EU stritt selten über das <b>Ob</b>, meist über das <b>Wie und Wann</b>. Meist brauchte es eine Einigung zwischen Deutschland und Frankreich.</p>
<div class="merk"><b>Das bleibt hängen</b>Wohlstand, Sicherheit, Demokratie: drei Motive, und zu jedem gehört eine Theorie.</div>`,
check:[
 {q:"Welche Theorie erklärt den Beitrittswunsch vor allem mit Wohlstand und Interessen?", o:["Sozialkonstruktivismus (Werte)","Liberaler Intergouvernementalismus","Neorealismus (Machtstreben)"], a:1, ex:"Staaten rechnen aus, was ihnen der Beitritt bringt.",
  w:{0:"Er fragt nach Identität und Werten.",2:"Er stellt Sicherheit und Macht in den Mittelpunkt."}},
 {q:"Was meint Lippert mit der Erweiterung als „Schwungrad“?", o:["Jede Runde läuft schneller als die vorige.","Ein Beitritt zieht die Nachbarländer automatisch mit.","Akteure nutzen sie, um eigene Reformziele anzuschieben."], a:2, ex:"Manche wollten so vertiefen, andere die EU lockerer machen.",
  w:{0:"Die Verhandlungen mit Kroatien dauerten lange, von Beschleunigung keine Spur.",1:"Einen Automatismus schließt Lippert ausdrücklich aus."}}
]},
{id:"se7-9", t:"Lippert: Müdigkeit, Erzählungen, Fazit", html:`
<p>Nach einem großen Umzug will erst einmal niemand mehr Kisten tragen. In der EU heißt dieses Gefühl nach 2004 <b>Erweiterungsmüdigkeit</b>.</p>
<h3>Die öffentliche Meinung (S. 138–141)</h3>
<ul><li>Bei Spanien und Portugal und in der Runde 1995 war die Zustimmung hoch.</li>
<li>Nach 2004 sank sie. Ab 2010 war laut Lippert eine Mehrheit <b>gegen</b> neue Mitglieder.</li>
<li><b>Sorgen:</b> schwache Verwaltungen, hohe Kosten, Zuwanderung von Arbeitskräften, Überdehnung</li></ul>
<div class="merk"><b>Zu jeder Runde eine Erzählung (S. 141)</b><div class="mrows">
<div><span class="ml">Nord</span><span>Westeuropa behauptet sich</span></div>
<div><span class="ml">Süd</span><span>Demokratie und Entwicklung</span></div>
<div><span class="ml">1995</span><span>blieb blass: der alte Westen wird vollständig</span></div>
<div><span class="ml">Ost</span><span>Wiedervereinigung des Kontinents</span></div>
<div><span class="ml">Westbalkan</span><span>die EU als Friedensstifterin</span></div></div></div>
<h3>Lipperts Bilanz (S. 141–143)</h3>
<ul><li><b>Erfolg:</b> Sie gilt vielen als wirksamste Außenpolitik der EU. 2012 gab es dafür auch den Friedensnobelpreis.</li>
<li><b>Preis:</b> Die Union wurde mit jeder Runde <b>uneinheitlicher</b>. Föderale Ideen verloren an Gewicht.</li>
<li><b>Ausblick:</b> Der Schwung ist vorbei. Ob die EU den Westbalkan verändern kann, hängt auch von ihrer <b>eigenen Verfassung</b> ab.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Lippert schreibt vor dem russischen Angriff auf die Ukraine 2022. Danach kam neuer Schwung (Folie 25). Auch die Stimmung drehte: Im Frühjahr 2026 waren laut Eurobarometer 53 Prozent für neue Mitglieder und 40 Prozent dagegen. In Deutschland und Frankreich überwog die Ablehnung.</div>
<div class="merk"><b>Das bleibt hängen</b>Erfolgreiche Außenpolitik, aber eine buntere und schwerer lenkbare Union.</div>`,
check:[
 {q:"Welche Erzählung gehört zur Osterweiterung?", o:["Wiedervereinigung des Kontinents","Behauptung Westeuropas","Demokratie- und Entwicklungsgemeinschaft"], a:0, ex:"Sie war besonders eingängig und half, Kosten zu rechtfertigen.",
  w:{1:"Das war die Erzählung der Norderweiterung.",2:"So begründete die EG die Süderweiterung."}},
 {q:"Welchen Preis der Erweiterung nennt Lippert?", o:["Die Union verlor ihren Binnenmarkt.","Die Union wurde mit jeder Runde uneinheitlicher.","Die Union musste den Acquis verkleinern."], a:1, ex:"Mehr Staaten bringen mehr verschiedene Interessen mit.",
  w:{0:"Der Binnenmarkt wuchs mit jeder Runde.",2:"Gerade am ganzen Acquis hielt die EU fest."}}
]},
{id:"se7-10", t:"Folien: Das Kopenhagen-Dilemma", html:`
<p>Vor der Prüfung lernen alle. Aber wer schaut danach, ob das Gelernte noch angewendet wird? Genau diese Lücke beschreibt das <b>Kopenhagen-Dilemma</b>.</p>
<div class="merk"><b>Das Dilemma (Reding 2012, Folie 19)</b><div class="mrows">
<div><span class="ml">Vor dem Beitritt</span><span>Die EU prüft Rechtsstaat und Justiz sehr streng.</span></div>
<div><span class="ml">Danach</span><span>Sie hat kaum ein Mittel, wenn ein Mitglied sich zurückentwickelt.</span></div></div></div>
<p>Viviane Reding war damals Justizkommissarin. Als Beispiel steht auf Folie 20 <b>Ungarn</b> unter Viktor Orbán. Ihr Befund ein Jahr später: Zwischen gutem Zureden und der „nuklearen Option“ <b>Artikel 7</b> fehlt etwas (Folie 21).</p>
<h3>Artikel 7 EUV in drei Stufen (Folie 22)</h3>
<ol class="gl"><li><b>Warnung:</b> Der Rat stellt eine <b>eindeutige Gefahr</b> fest. Nötig sind <b>vier Fünftel</b> der Staaten.</li>
<li><b>Feststellung:</b> Der Europäische Rat stellt eine <b>schwerwiegende und anhaltende Verletzung</b> fest. Nötig ist <b>Einstimmigkeit</b>.</li>
<li><b>Strafe:</b> Der Rat setzt mit <b>qualifizierter Mehrheit</b> Rechte aus, auch das <b>Stimmrecht</b>.</li></ol>
<p>Der Haken ist Stufe 2: Ein einziger Verbündeter genügt, um alles zu stoppen.</p>
<h3>Was die EU dazwischen gebaut hat (Folie 23)</h3>
<ul><li><b>Beobachten:</b> Justizbarometer (2013), Antikorruptionsbericht (2014), Rechtsstaatsbericht (2019)</li>
<li><b>Warnen:</b> ein Verfahren vor Artikel 7 (2014)</li>
<li><b>Geld kürzen:</b> <b>Konditionalität</b> zum Schutz des Haushalts (Dezember 2020)</li>
<li><b>Von außen:</b> Grundrechteagentur und Europarat</li></ul>
<div class="ergbox"><b>Ergänzung</b>Der betroffene Staat stimmt bei Artikel 7 nicht mit. Gegen Polen (2017) und Ungarn (2018) wurde nur Stufe 1 eingeleitet, das Verfahren gegen Polen endete 2024. Die Konditionalität wirkte stärker: Ende 2022 fror der Rat Gelder für Ungarn ein. Orbán ist seit 2026 nicht mehr im Amt.</div>
<div class="merk"><b>Das bleibt hängen</b>Vor der Tür ist die EU streng, dahinter fast machtlos. Am ehesten hilft Geld.</div>`,
check:[
 {q:"Was ist das Kopenhagen-Dilemma?", o:["Die EU verlangt vor dem Beitritt mehr, als sie danach durchsetzen kann.","Die EU will Mitglieder aufnehmen, darf aber keine neuen Kriterien aufstellen.","Die EU verhandelt mit vielen Staaten, kann aber nur einen aufnehmen."], a:0, ex:"Nach dem Beitritt fehlt der Hebel, vor allem beim Rechtsstaat.",
  w:{1:"Weitere Bedingungen kann der Europäische Rat festlegen.",2:"2004 traten zehn Staaten auf einmal bei."}},
 {q:"Warum ist Artikel 7 so schwer anzuwenden?", o:["Er gilt nur für Beitrittskandidaten.","Das Parlament darf dabei nicht mitreden.","Die zweite Stufe verlangt Einstimmigkeit."], a:2, ex:"Ein Verbündeter kann die Feststellung verhindern.",
  w:{0:"Er gilt gerade für Mitgliedstaaten.",1:"Seine Zustimmung ist auf Stufe 1 und 2 nötig."}}
]},
{id:"se7-11", t:"Folien: Beitritt in Stufen", html:`
<p>Beim begleiteten Fahren darf man schon ans Steuer, aber noch nicht allein. Die Idee der <b>Staged Accession</b> überträgt das auf die EU: Rechte wachsen mit dem Fortschritt.</p>
${FIG_STUFEN}
<div class="merk"><b>Vier Stufen nach Emerson et al. 2021 (Folie 24)</b><div class="mrows">
<div><span class="ml">I. Anfang</span><span>mäßige Noten, <b>50 %</b> der Mittel, Dialog oder Beobachter in einzelnen Organen</span></div>
<div><span class="ml">II. Mitte</span><span>mäßige bis gute Noten, <b>75 %</b> der Mittel, Rederecht, aber keine Stimme</span></div>
<div><span class="ml">III. Neues Mitglied</span><span>gute Noten, <b>100 %</b>, Stimmrecht bei Mehrheitsentscheidungen, aber <b>kein Veto</b> und kein eigener Kommissar</span></div>
<div><span class="ml">IV. Volle Mitgliedschaft</span><span>alles. Vorher muss die EU geklärt haben, wie sie mit so vielen Staaten funktioniert.</span></div></div></div>
<h3>Was das lösen soll</h3>
<ul><li><b>Für Bewerber:</b> Reformen lohnen sich früh, nicht erst nach zwanzig Jahren.</li>
<li><b>Für die EU:</b> Neue Vetos kommen erst, wenn sie reformiert ist.</li></ul>
<h3>Vier Schlussfolgerungen von Schwarz (Folie 25)</h3>
<ol class="gl"><li><b>Glaubwürdigkeit:</b> Strenge vor und Nachsicht nach dem Beitritt schaden dem Ruf als normative Macht.</li>
<li><b>Rechtsstaatlichkeit:</b> bleibt die zentrale Baustelle.</li>
<li><b>Differenzierte Integration:</b> Stufen könnten die Erweiterung beweglicher machen.</li>
<li><b>Geopolitik:</b> Russlands Krieg gegen die Ukraine gibt der Erweiterung neuen Schwung.</li></ol>
<div class="merk"><b>Das bleibt hängen</b>Alles oder nichts wird zu Schritt für Schritt. Das Veto kommt zuletzt.</div>`,
check:[
 {q:"Was fehlt einem Land auf Stufe III der Staged Accession noch?", o:["Die vollen Mittel aus dem Haushalt","Das Vetorecht im Rat","Jedes Stimmrecht im Rat"], a:1, ex:"Es stimmt mit, kann aber allein nichts blockieren.",
  w:{0:"Auf Stufe III gibt es 100 Prozent.",2:"Bei Mehrheitsentscheidungen darf es abstimmen."}},
 {q:"Was gibt der Erweiterung laut Folie 25 neuen Schwung?", o:["Der Austritt Großbritanniens","Die Einführung des Euro in Kroatien","Der Krieg Russlands gegen die Ukraine"], a:2, ex:"Er zeigt die geopolitische Bedeutung der Erweiterung.",
  w:{0:"Der Austritt ist die Gegenbewegung.",1:"Davon steht nichts in den Schlussfolgerungen."}}
]},
{id:"se7-12", t:"Schwarz: Drei Modelle, wie die EU erweitert", html:`${EMPF("Schwarz 2014, S. 305–330")}
<p>Diesen Aufsatz hat dein Dozent selbst geschrieben. Seine Frage: Ist die Erweiterung noch immer das <b>„Überinstrument“</b> der EU-Außenpolitik? Er zeigt, dass sich die Methode verändert hat.</p>
<div class="litbox"><b>Drei Modelle</b><ul>
<li><b>Konditionale Krönung</b> (bis 2004): Erst alles erfüllen, dann beitreten. Der Beitritt ist die Belohnung am Schluss.</li>
<li><b>Nachsorgende Sozialisierung</b> (Bulgarien, Rumänien 2007): Beitritt trotz Mängeln. Danach Kontrolle und Lernen im Alltag der EU.</li>
<li><b>Flankierende Überbrückung</b> (Westbalkan): Der Beitritt ist weit weg. Zwischenangebote halten die Aussicht am Leben, etwa Reisen ohne Visum, Freihandel oder die Energiegemeinschaft.</li></ul></div>
<p>Zum Merken: <b>erst Leistung, dann Krone</b>; <b>erst Krone, dann Nachhilfe</b>; <b>Brücke, solange die Krone fehlt</b>.</p>
<h3>Kroatien als Mischfall</h3>
<p>2013 kehrte die EU fast zur Krönung zurück. Überwacht wurde nur bis zum Tag des Beitritts. Schwarz wundert das: Damit gab die EU ein Mittel aus der Hand, falls Reformen nachlassen.</p>
<h3>Zwei Hindernisse auf dem Westbalkan</h3>
<ul><li><b>In den Ländern:</b> schwache Staatlichkeit und Wirtschaft</li>
<li><b>In der EU:</b> Erweiterungsmüdigkeit. Ende 2012 waren 38 Prozent für und 52 Prozent gegen weitere Beitritte.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Der Text ist von 2014. Für den Essay kannst du die drei Modelle um ein viertes erweitern: die Staged Accession von Folie 24. Sie macht aus der Überbrückung einen geregelten Weg.</div>
<div class="merk"><b>Das bleibt hängen</b>Krönung, Sozialisierung, Überbrückung: Die EU wurde flexibler, weil die Fälle schwieriger wurden.</div>`,
check:[
 {q:"Welches Modell passt nach Schwarz zu Bulgarien und Rumänien?", o:["Konditionale Krönung","Flankierende Überbrückung","Nachsorgende Sozialisierung"], a:2, ex:"Sie traten mit Mängeln bei und wurden danach weiter begleitet.",
  w:{0:"Dabei muss alles vor dem Beitritt erfüllt sein, wie 2004.",1:"So beschreibt er den Umgang mit dem Westbalkan."}},
 {q:"Welches Angebot ist ein Beispiel für „flankierende Überbrückung“?", o:["Reisen ohne Visum","Stimmrecht im Rat der EU","Aufnahme in den Euroraum"], a:0, ex:"Es bringt spürbaren Nutzen, obwohl der Beitritt noch fern ist.",
  w:{1:"Stimmrecht haben nur Mitglieder.",2:"Auch der Euroraum setzt die Mitgliedschaft voraus."}}
]},
{id:"se7-13", t:"Lippert: Beitreten, austreten, nur anbinden", html:`${EMPF("Lippert 2020, Beitritt, Austritt und europäische Assoziierung, S. 619–640")}
<p>Man kann Mitglied im Fitnessstudio werden, kündigen oder nur eine Zehnerkarte kaufen. Die EU kennt für Nachbarn auch drei Wege.</p>
<div class="litbox"><b>Drei Artikel, drei Wege</b><ul>
<li><b>Beitritt, Art. 49 EUV:</b> alle Rechte und Pflichten</li>
<li><b>Austritt, Art. 50 EUV:</b> seit Lissabon geregelt, einseitig möglich</li>
<li><b>Assoziierung, Art. 217 AEUV:</b> enge Bindung <b>ohne Stimme</b>, zum Beispiel Norwegen im Europäischen Wirtschaftsraum</li></ul></div>
<h3>Die Erweiterungsdoktrin (S. 622)</h3>
<ul><li>Der Acquis wird <b>ganz</b> übernommen, zum Tag des Beitritts.</li>
<li><b>Kein halber Beitritt</b> nur zu einzelnen Bereichen.</li>
<li>Erlaubt sind <b>befristete</b> Übergänge, aber keine dauerhaften Ausnahmen.</li>
<li>Die EU verhandelt <b>gemeinsam</b>, entscheidet aber über jedes Land einzeln.</li></ul>
<h3>Der Austritt ist kein umgekehrter Beitritt</h3>
<ul><li>Es genügt eine <b>Mitteilung</b>. Zustimmen muss niemand.</li>
<li>Danach laufen <b>zwei Jahre</b>, verlängerbar nur einstimmig.</li>
<li>Über das Abkommen entscheidet der Rat mit <b>qualifizierter Mehrheit</b>, nicht jeder Staat einzeln.</li>
<li>Beim Beitritt steht das Ziel fest, beim Austritt ist es umstritten. Lippert vergleicht es mit <b>Rührei</b>, das man wieder in ein ganzes Ei verwandeln will.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Der Text entstand vor dem Vollzug. Großbritannien hat die EU am 31. Januar 2020 verlassen. Auch die Staged Accession bricht mit der Doktrin: Sie erlaubt Teilrechte vor und weniger Rechte nach dem Beitritt.</div>
<div class="merk"><b>Das bleibt hängen</b>Hinein geht es nur mit allen, hinaus auch allein. Wer nur angebunden ist, stimmt nicht mit.</div>`,
check:[
 {q:"Was schließt die Erweiterungsdoktrin aus?", o:["Befristete Übergänge bei der Freizügigkeit","Einen Beitritt nur zu einzelnen Bereichen","Gleichzeitige Verhandlungen mit mehreren Ländern"], a:1, ex:"Es gilt ganz oder gar nicht.",
  w:{0:"Befristete Übergänge sind üblich.",2:"Parallel zu verhandeln ist sogar der Normalfall."}},
 {q:"Was unterscheidet den Austritt vom Beitritt?", o:["Die übrigen Staaten müssen ihn nicht erlauben.","Er braucht eine Volksabstimmung in allen Staaten.","Er ist erst nach zehn Jahren Mitgliedschaft möglich."], a:0, ex:"Eine Mitteilung an den Europäischen Rat genügt.",
  w:{1:"Volksabstimmungen schreibt Artikel 50 nicht vor.",2:"Eine Mindestdauer gibt es nicht."}}
]},
{id:"se7-14", t:"Schimmelfennig und Kaeding: Schnell oder gründlich?", html:`${EMPF("Schimmelfennig 2023, S. 13–25; Kaeding 2024, S. 42–46")}
<p>Dein Haus braucht eine neue Heizung, aber draußen friert schon jemand. Erst umbauen oder erst hereinlassen? Vor dieser Wahl steht die EU seit 2022.</p>
<h3>Das Dilemma</h3>
<ul><li><b>Zu langsam:</b> Enttäuschte Länder könnten sich Russland oder China zuwenden.</li>
<li><b>Zu schnell:</b> Weder die Bewerber noch die EU sind reformiert.</li></ul>
<div class="litbox"><b>Schimmelfennig: schnell aufnehmen, stark abstufen</b><ul>
<li>Neue Länder treten <b>rechtlich früh</b> bei, bekommen aber zunächst <b>nicht alle Rechte</b>, auch kein Veto.</li>
<li><b>Zwei Stellschrauben:</b> Je niedriger die Hürde beim Beitritt, desto mehr Abstufung danach.</li>
<li><b>Untergrenze:</b> Bei Demokratie und Rechtsstaat gibt es keinen Rabatt. 2023 schied das für ihn Georgien, Serbien und die Türkei aus.</li>
<li><b>Neu daran:</b> Früher wurden nur Politikfelder abgestuft, etwa Euro oder Freizügigkeit, nie die Rechte in den Organen.</li></ul></div>
<p><b>Einwand:</b> Entsteht eine Mitgliedschaft zweiter Klasse? Seine Antwort: Vorübergehend ist sie besser als langes Warten draußen. Bisher holten die meisten Neuen auf.</p>
<div class="litbox"><b>Kaeding: ohne die Bürger geht es nicht</b><ul>
<li>Seit dem Krieg gilt Erweiterung vielen als <b>geopolitische Notwendigkeit</b>.</li>
<li>Unwissen und Skepsis bleiben groß, etwa aus Angst um Löhne und vor Zuwanderung.</li>
<li>Man müsse die <b>Kosten der Nicht-Erweiterung</b> zeigen und nationale Debatten verbinden.</li>
<li>Die EU solle auch ihre <b>eigenen Hausaufgaben</b> beim Rechtsstaat machen.</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>Schimmelfennig löst das Problem mit abgestuften Rechten, Kaeding mit Überzeugung.</div>`,
check:[
 {q:"Wie hängen die zwei Stellschrauben bei Schimmelfennig zusammen?", o:["Strengere Kriterien bedeuten mehr Abstufung.","Mehr Mitglieder bedeuten weniger Abstufung.","Niedrigere Hürden bedeuten mehr Abstufung."], a:2, ex:"Wer weniger erfüllt, bekommt anfangs weniger Rechte.",
  w:{0:"Umgekehrt: Wer viel erfüllt, braucht kaum Abstufung.",1:"Um die Zahl der Mitglieder geht es bei den Stellschrauben nicht."}},
 {q:"Was fordert Kaeding vor allem?", o:["Die Bürger müssen überzeugt werden.","Die Kriterien von Kopenhagen müssen entfallen.","Der Westbalkan muss zuletzt aufgenommen werden."], a:0, ex:"Dazu gehört, die Kosten der Nicht-Erweiterung zu zeigen.",
  w:{1:"Regeln und Werte will er gerade ernst nehmen.",2:"Eine Reihenfolge der Länder gibt er nicht vor."}}
]},
{id:"se7-15", t:"Fallwissen: Chancen und Risiken, Stand Dezember 2026", html:`
<p class="small muted">Diese Lektion ist komplett Ergänzung. Sie liefert dir den Fall für die Beispielfrage von Schwarz zur EU-Erweiterung (Folie 29). Stand 28.12.2026, Ende Januar noch einmal prüfen.</p>
<div class="merk"><b>Wo die Länder stehen</b><div class="mrows">
<div><span class="ml">Montenegro</span><span>27 von 33 Kapiteln vorläufig geschlossen (15.12.). Ziel: Beitritt 2028. <b>Kroatien blockiert</b> vier Kapitel wegen offener Fragen aus dem Krieg der 1990er-Jahre.</span></div>
<div><span class="ml">Albanien</span><span>alle Kapitel offen, die ersten vorläufig geschlossen</span></div>
<div><span class="ml">Ukraine, Moldau</span><span>Seit dem <b>18.12.</b> sind alle sechs Cluster offen. Ungarn hatte lange gebremst und gab unter der neuen Regierung von Péter Magyar nach.</span></div>
<div><span class="ml">Neue Verträge</span><span>Der Rat arbeitet an <b>Schutzklauseln</b> für künftige Beitritte, falls ein Land sich beim Rechtsstaat zurückentwickelt.</span></div></div></div>
<h3>Die drei Prüfpunkte aus der Beispielfrage</h3>
<ol class="gl"><li><b>Innere Handlungsfähigkeit:</b> Mehr Staaten heißt mehr mögliche Vetos. Aber die Erweiterung macht auch Druck, das Veto einzuschränken (Block VI, Lektion 16).</li>
<li><b>Institutionelle Struktur:</b> Ein Kommissar je Land, Sitze im Parlament, Geld für Landwirtschaft und arme Regionen. All das ist auf 27 zugeschnitten.</li>
<li><b>Politische Kohäsion:</b> Passen die Werte zusammen? Das Kopenhagen-Dilemma zeigt die Gefahr, Artikel 7 die Schwäche der Mittel.</li></ol>
<h3>Chancen und Risiken auf einen Blick</h3>
<ul><li><b>Chancen:</b> Stabilität an den Grenzen, weniger Einfluss für Russland und China, größerer Binnenmarkt, Anreiz für Demokratie und Reformen</li>
<li><b>Risiken:</b> Blockaden, hohe Kosten, Rückschritte beim Rechtsstaat, importierte Konflikte, fehlende Zustimmung in Ländern wie Frankreich und Deutschland</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Montenegro zeigt beides zugleich: Reformen wirken, und trotzdem kann ein Nachbar alles aufhalten.</div>`,
check:[
 {q:"Warum hat Montenegro seine Verhandlungen 2026 nicht abgeschlossen?", o:["Die Bevölkerung stimmte gegen den Beitritt.","Kroatien blockiert mehrere Kapitel.","Es hat noch nicht alle Kapitel geöffnet."], a:1, ex:"Es geht um offene Fragen aus dem Krieg der 1990er-Jahre.",
  w:{0:"Eine solche Abstimmung gab es noch nicht.",2:"Alle 33 Kapitel sind längst offen."}},
 {q:"Welcher Punkt gehört zur „inneren Handlungsfähigkeit“?", o:["Der Binnenmarkt bekommt mehr Kunden.","Die Grenzen der Union verschieben sich.","Die Zahl der möglichen Vetos im Rat steigt."], a:2, ex:"Mit jedem Mitglied wächst das Risiko einer Blockade.",
  w:{0:"Das ist eine wirtschaftliche Chance.",1:"Das ist eine geografische und sicherheitspolitische Folge."}}
]}
];

CARDS[107]=[
 {id:"se7-c01", f:"Vertiefung und Erweiterung: Was ist was, und was ist jeweils das Gegenteil?", b:"Vertiefung: mehr gemeinsame Regeln\nGegenteil: Desintegration\nErweiterung: mehr Mitglieder\nGegenteil: Austritt"},
 {id:"se7-c02", f:"Europäisierung nach Schimmelfennig und Sedelmeier (2005)", b:"Was: Staaten übernehmen Regeln der EU.\nRichtung: von der EU zum Staat\nBeispiel: Ein Bewerber schreibt sein Umweltrecht nach EU-Vorgaben um."},
 {id:"se7-c03", f:"Horizontale und vertikale Institutionalisierung", b:"Horizontal: Regeln gelten für mehr Staaten (Erweiterung)\nVertikal: mehr wird gemeinsam geregelt (Vertiefung)"},
 {id:"se7-c04", f:"Artikel 49 EUV: Wer darf den Beitritt beantragen?", b:"Wer: jeder europäische Staat\nBedingung: achtet und fördert die Werte aus Art. 2\nGrenze: kein Recht auf Aufnahme"},
 {id:"se7-c05", f:"Die sechs Werte der EU nach Artikel 2 EUV", b:"1. Menschenwürde\n2. Freiheit\n3. Demokratie\n4. Gleichheit\n5. Rechtsstaatlichkeit\n6. Menschenrechte, auch von Minderheiten"},
 {id:"se7-c06", f:"Die drei Kopenhagener Kriterien (1993)", b:"1. Politisch: stabile Institutionen, Menschenrechte, Minderheitenschutz\n2. Wirtschaftlich: wettbewerbsfähige Marktwirtschaft\n3. Acquis: ganzes EU-Recht übernehmen"},
 {id:"se7-c07", f:"Das „vergessene“ vierte Kriterium", b:"Was: Aufnahmefähigkeit der EU\nZiel: neue Mitglieder, ohne den Schwung der Integration zu verlieren\nBesonders: prüft die EU, nicht den Bewerber"},
 {id:"se7-c08", f:"Beitrittsverfahren: Was passiert vor den Verhandlungen?", b:"1. Antrag an den Rat\n2. Stellungnahme der Kommission (Avis)\n3. Kandidatenstatus\n4. Rat beschließt einstimmig den Beginn"},
 {id:"se7-c09", f:"Beitrittsverfahren: Was passiert ab Beginn der Verhandlungen?", b:"1. Screening\n2. Kapitel öffnen und schließen, einstimmig\n3. Beitrittsvertrag\n4. Rat einstimmig, Parlament mit absoluter Mehrheit\n5. Ratifizierung in allen Staaten"},
 {id:"se7-c10", f:"Screening", b:"Was: Vergleich des nationalen Rechts mit dem der EU\nWer: die Kommission\nWie: Kapitel für Kapitel, insgesamt 35"},
 {id:"se7-c11", f:"Cluster „Grundlagen“: Was gehört dazu, was ist besonders?", b:"Inhalt: Justiz, Grundrechte, Demokratie, Verwaltung\nBesonders: zuerst geöffnet, zuletzt geschlossen\nGrund: Rechtsstaat soll den ganzen Weg über geprüft werden"},
 {id:"se7-c12", f:"Welche zehn Länder stehen auf Folie 12?", b:"Verhandeln: Albanien, Montenegro, Nordmazedonien, Serbien, Türkei, Ukraine, Moldau\nKandidat ohne Verhandlung: Bosnien-Herzegowina, Georgien\nMöglicher Kandidat: Kosovo"},
 {id:"se7-c13", f:"Preparedness und Progress", b:"Preparedness: Wie gut ist das Land vorbereitet?\nProgress: Wie viel hat sich zuletzt verbessert?\nBeispiel: eine gute Note und eine deutliche Verbesserung sind zweierlei"},
 {id:"se7-c14", f:"BTI 2026: Welche Bewerber stehen bei der Demokratie vorn, welche fallen?", b:"Vorn: Albanien, Nordmazedonien\nGefallen: Türkei am stärksten, dazu Serbien und Georgien\nMarke 8 (Konsolidierung): erreicht keiner"},
 {id:"se7-c15", f:"Die Erweiterungsrunden mit Jahr", b:"1973: Großbritannien, Irland, Dänemark\n1981/86: Griechenland, dann Spanien und Portugal\n1995: Österreich, Schweden, Finnland\n2004/07: zehn Staaten, dann Bulgarien und Rumänien\n2013: Kroatien"},
 {id:"se7-c16", f:"Was legte die Norderweiterung 1973 für alle späteren Runden fest?", b:"Regel: ganzer Acquis, verhandelt werden nur Fristen\nFolge: Wer später kommt, gestaltet weniger mit.\nProblem: Das Ziel bewegt sich (moving target)."},
 {id:"se7-c17", f:"Süderweiterung: Motiv und Preis", b:"Motiv: junge Demokratien stabilisieren\nPreis: Hilfen für ärmere Regionen\nFolge: Die EG wird zur Entwicklungsgemeinschaft."},
 {id:"se7-c18", f:"Warum verlief die Runde 1995 so leicht?", b:"Länder: Österreich, Schweden, Finnland\nGrund 1: reich und schon eng verflochten\nGrund 2: Nach 1989 war Neutralität kein Hindernis mehr."},
 {id:"se7-c19", f:"Osterweiterung: Was war neu im Vergleich zu früher?", b:"Größe: zehn Staaten auf einmal\nGefälle: gut 43 % der Wirtschaftskraft der EU-15\nLösung: rund 300 Übergangsregelungen"},
 {id:"se7-c20", f:"Rhetorical action (Schimmelfennig)", b:"Was: Wer mit Werten argumentiert, bindet sich daran.\nBei der EU: Sie sprach von historischer Gerechtigkeit.\nFolge: Kein Staat legte ein Veto ein.\nBeispiel: Wer vor der Klasse Fairness fordert, kann schlecht selbst mogeln."},
 {id:"se7-c21", f:"Bulgarien und Rumänien 2007: Was war anders?", b:"Beitritt: trotz Mängeln bei Justiz und Korruption\nNeu: Die EU überwacht auch nach dem Beitritt.\nDruckmittel: etwa Urteile nicht anerkennen"},
 {id:"se7-c22", f:"Westbalkan: Was versprach die EU 2003 in Thessaloniki?", b:"Versprechen: Die Zukunft der Region liegt in der EU.\nSeitdem: nur Kroatien ist beigetreten (2013)\nProblem: kein Datum, viele Streitigkeiten zwischen Nachbarn"},
 {id:"se7-c23", f:"Türkei: vier Stationen", b:"1963: Assoziierung\n1987: Antrag\n2005: Verhandlungen, ergebnisoffen\nSeit 2016: Stillstand"},
 {id:"se7-c24", f:"Warum scheiterte die Annäherung der Türkei nach Lippert bisher?", b:"Türkei: Umbau zur autoritären Präsidialherrschaft\nEU: von Anfang an zwiespältig\nDazu: ungelöster Zypern-Konflikt"},
 {id:"se7-c25", f:"Drei Motive der Bewerber und die passende Theorie", b:"Wohlstand: liberaler Intergouvernementalismus\nSicherheit: (Neo-)Realismus\nHerrschaft und Identität: Sozialkonstruktivismus"},
 {id:"se7-c26", f:"Vier Gründe innerhalb der EU, die Erweiterung antreiben", b:"1. Offenheit der Verträge\n2. Schwungrad für eigene Reformziele\n3. Ausgleich durch Paketlösungen\n4. keine gute Alternative zur Mitgliedschaft"},
 {id:"se7-c27", f:"Erweiterungsmüdigkeit", b:"Was: sinkende Zustimmung zu neuen Beitritten\nWann: nach der Osterweiterung\nSorgen: Kosten, Zuwanderung, Überdehnung"},
 {id:"se7-c28", f:"Welche Erzählung gehört zu Nord, Süd, Ost und Westbalkan?", b:"Nord: Westeuropa behauptet sich\nSüd: Demokratie und Entwicklung\nOst: Wiedervereinigung des Kontinents\nWestbalkan: EU als Friedensstifterin"},
 {id:"se7-c29", f:"Lipperts Bilanz: Erfolg und Preis der Erweiterung", b:"Erfolg: wirksamste Außenpolitik, Stabilität, größerer Markt\nPreis: uneinheitlichere Union, Überdehnung\nAusblick: hängt an der Handlungsfähigkeit der EU"},
 {id:"se7-c30", f:"Kopenhagen-Dilemma", b:"Vor dem Beitritt: strenge Prüfung\nDanach: kaum Mittel gegen Rückschritte\nVon wem: Kommissarin Viviane Reding (2012)\nBeispiel: Eine Schule prüft bei der Aufnahme streng, danach nie wieder."},
 {id:"se7-c31", f:"Artikel 7 EUV: drei Stufen mit ihren Mehrheiten", b:"1. Gefahr feststellen: vier Fünftel im Rat\n2. Verletzung feststellen: Europäischer Rat einstimmig\n3. Rechte aussetzen: qualifizierte Mehrheit im Rat"},
 {id:"se7-c32", f:"Welche Instrumente hat die EU zwischen Zureden und Artikel 7?", b:"Beobachten: Justizbarometer, Rechtsstaatsbericht\nWarnen: Verfahren vor Artikel 7\nGeld: Konditionalität zum Schutz des Haushalts (2020)"},
 {id:"se7-c33", f:"Staged Accession: die vier Stufen", b:"I. Anfang: 50 % der Mittel, Beobachter\nII. Mitte: 75 %, Rederecht\nIII. Neues Mitglied: 100 %, Stimme ohne Veto\nIV. Volle Mitgliedschaft"},
 {id:"se7-c34", f:"Vier Schlussfolgerungen von Schwarz zur Erweiterung", b:"1. Glaubwürdigkeit leidet unter dem Dilemma.\n2. Rechtsstaatlichkeit bleibt zentral.\n3. Abstufung macht beweglicher.\n4. Geopolitik gibt neuen Schwung."},
 {id:"se7-c35", f:"Drei Erweiterungsmodelle nach Schwarz (2014)", b:"Konditionale Krönung: erst erfüllen, dann beitreten\nNachsorgende Sozialisierung: beitreten, dann nacharbeiten\nFlankierende Überbrückung: Angebote, solange der Beitritt fern ist"},
 {id:"se7-c36", f:"Zu welchen Ländern gehören die drei Modelle von Schwarz?", b:"Krönung: Runde 2004\nSozialisierung: Bulgarien, Rumänien 2007\nÜberbrückung: Westbalkan\nKroatien: fast wieder Krönung"},
 {id:"se7-c37", f:"Erweiterungsdoktrin (Lippert)", b:"Ganz: voller Acquis ab dem Tag des Beitritts\nNicht: Teilbeitritt oder dauerhafte Ausnahmen\nErlaubt: befristete Übergänge"},
 {id:"se7-c38", f:"Austritt nach Artikel 50 EUV", b:"Start: Mitteilung, keine Erlaubnis nötig\nFrist: zwei Jahre, verlängerbar nur einstimmig\nAbkommen: Rat mit qualifizierter Mehrheit"},
 {id:"se7-c39", f:"Assoziierung", b:"Was: enge vertragliche Bindung ohne Mitgliedschaft\nVorteil: zum Beispiel Zugang zum Binnenmarkt\nGrenze: keine Stimme in den Organen\nBeispiel: Norwegen im Europäischen Wirtschaftsraum"},
 {id:"se7-c40", f:"Schimmelfennig 2023: Wie soll die EU schnell wachsen?", b:"Idee: früh beitreten, Rechte erst nach und nach\nRegel: niedrige Hürde, dafür mehr Abstufung\nUntergrenze: kein Rabatt bei Demokratie und Rechtsstaat"},
 {id:"se7-c41", f:"Kaeding 2024: Was braucht die Erweiterungspolitik?", b:"Bürger überzeugen\nKosten der Nicht-Erweiterung zeigen\nNationale Debatten verbinden\nEigene Probleme beim Rechtsstaat angehen"},
 {id:"se7-c42", f:"Beispielfrage Erweiterung: Welche drei Prüfpunkte nennt Schwarz?", b:"1. innere Handlungsfähigkeit (Vetos)\n2. institutionelle Struktur (Kommission, Parlament, Geld)\n3. politische Kohäsion (gemeinsame Werte)"},
 {id:"se7-c43", f:"Fallwissen Montenegro, Dezember 2026", b:"Stand: 27 von 33 Kapiteln vorläufig geschlossen\nZiel: Beitritt 2028\nHindernis: Kroatien blockiert vier Kapitel."}
];
Object.assign(CARD_CTX,{"se7-c01":"Folien 3–6","se7-c02":"Folie 7","se7-c03":"S. 134","se7-c04":"Folie 8 · S. 133","se7-c05":"Folie 9","se7-c06":"Folie 10 · S. 128","se7-c07":"Folie 10","se7-c08":"Folie 11","se7-c09":"Folie 11","se7-c10":"Folie 11","se7-c11":"Folie 13","se7-c12":"Folie 12","se7-c13":"Folien 14, 15","se7-c14":"Folie 18","se7-c15":"Folie 4 · S. 123","se7-c16":"S. 122","se7-c17":"S. 125 f.","se7-c18":"S. 126 f.","se7-c19":"S. 129","se7-c20":"S. 130","se7-c21":"S. 130","se7-c22":"S. 130 f.","se7-c23":"S. 131–133","se7-c24":"S. 132 f.","se7-c25":"S. 136–138","se7-c26":"S. 133–136","se7-c27":"S. 139–141","se7-c28":"S. 141","se7-c29":"S. 141–143","se7-c30":"Folie 19","se7-c31":"Folie 22","se7-c32":"Folie 23","se7-c33":"Folie 24","se7-c34":"Folie 25",
 "se7-c35":"Empfehlung · Schwarz 2014","se7-c36":"Empfehlung · Schwarz 2014","se7-c37":"Empfehlung · Lippert 2020, S. 622","se7-c38":"Empfehlung · Lippert 2020, S. 632 f.","se7-c39":"Empfehlung · Lippert 2020, S. 636–640","se7-c40":"Empfehlung · Schimmelfennig 2023","se7-c41":"Empfehlung · Kaeding 2024","se7-c42":"Folie 29","se7-c43":"Ergänzung · Fallwissen"});
Object.assign(CARD_INFO,{"se7-c10":"33 Kapitel gehören zu den sechs Clustern. Die letzten beiden (Institutionen, Sonstiges) kommen am Schluss.",
 "se7-c14":"Folie 17 heißt „Wirtschaft“, zeigt aber dieselben Kurven. Gemeint sind vermutlich die Demokratiewerte.",
 "se7-c21":"Die Überwachung endete erst 2023.",
 "se7-c31":"Der betroffene Staat stimmt nicht mit. Stufe 2 wurde bisher nie erreicht.",
 "se7-c42":"Schwarz fragt zuerst nach formalen Voraussetzungen und politischen Kriterien. Die drei Punkte gelten für den Diskussionsteil.",
 "se7-c43":"Stand 28.12.2026. Vor der Klausur prüfen."});

KREUZ.push(
 {id:"se7-x01", ch:107, stem:"Zu den Kriterien für den Beitritt gilt:", s:[
  ["Jeder europäische Staat, der die Werte achtet, hat ein Recht auf Aufnahme.", false, "Er darf den Beitritt nur <b>beantragen</b>."],
  ["Das „vergessene Kriterium“ betrifft die Aufnahmefähigkeit der EU.", true, "Es prüft die Union, nicht den Bewerber."],
  ["Bewerber müssen das gesamte EU-Recht übernehmen.", true, "Das ist das Acquis-Kriterium."]]},
 {id:"se7-x02", ch:107, stem:"Zum Beitrittsverfahren gilt:", s:[
  ["Über das Öffnen eines Kapitels entscheidet der Rat mit qualifizierter Mehrheit.", false, "Er entscheidet <b>einstimmig</b>."],
  ["Das Europäische Parlament muss mit absoluter Mehrheit zustimmen.", true, "Danach folgt noch die Ratifizierung."],
  ["In den Verhandlungen kann ein Land unpassende Regeln dauerhaft streichen.", false, "Verhandelt werden vor allem <b>befristete Übergänge</b>."]]},
 {id:"se7-x03", ch:107, stem:"Zur Geschichte der Erweiterung gilt (Lippert):", s:[
  ["Norwegens Bevölkerung lehnte den Beitritt zweimal ab.", true, "1972 und 1994."],
  ["Bei der Osterweiterung legte Frankreich zunächst ein Veto ein.", false, "Kein Staat nutzte dort sein Veto. Frankreich hatte in den 1960ern die <b>Briten</b> blockiert."],
  ["Die Runde von 1995 brachte der EU vor allem ärmere Länder.", false, "Österreich, Schweden und Finnland wurden <b>Nettozahler</b>."]]},
 {id:"se7-x04", ch:107, stem:"Zu Kopenhagen-Dilemma und Artikel 7 gilt:", s:[
  ["Das Dilemma beschreibt fehlende Mittel nach dem Beitritt.", true, "So formulierte es Viviane Reding 2012."],
  ["Um eine schwerwiegende Verletzung festzustellen, genügen vier Fünftel der Staaten.", false, "Dafür braucht es <b>Einstimmigkeit</b>. Vier Fünftel genügen nur für die Warnung."],
  ["Am Ende kann ein Staat sein Stimmrecht im Rat verlieren.", true, "Das beschließt der Rat mit qualifizierter Mehrheit."]]},
 {id:"se7-x05", ch:107, stem:"Zu den Modellen der Erweiterung gilt:", s:[
  ["Bei der Staged Accession hat ein neues Mitglied sofort ein Veto.", false, "Das Veto kommt erst auf der <b>letzten Stufe</b>."],
  ["Schwarz nennt den Umgang mit dem Westbalkan „konditionale Krönung“.", false, "Er nennt ihn <b>flankierende Überbrückung</b>."],
  ["Schimmelfennig lehnt Abstriche bei Demokratie und Rechtsstaat ab.", true, "Abstufen will er nur Rechte und Politikfelder."]]}
);
