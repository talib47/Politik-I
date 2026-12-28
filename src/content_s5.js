/* ================= Seminar, Block V (03.12.): Deutschland in der Europäischen Union =================
   Kern (unmarkiert): Folien des Dozenten „06_DEinEU“ (24 Folien, Thema Europäisierung) und Textgrundlage Schimmelfennig (2024), S. 539–553.
   Empfehlungen (EMPF, litbox): Axt/Milososki/Schwarz (2007) S. 136–146 (Mitautor ist der Dozent, die Folien nutzen den Text), Bulmer (2020, englisch) S. 149–168,
   Große Hüttmann (2024) S. 39–56, Rudzio (2019) Kap. 13, S. 369–407.
   Referat (16 Folien) geprüft: nichts über die Texte hinaus; zwei Ungenauigkeiten nicht übernommen („Leuchttürme“ stammt von Große Hüttmann, nicht von Luhmann;
   Rudzios Skala 1–10 ist kein Prozentwert). Keine Namen von Studierenden.
   Lektion se5-13 ist ganz Ergänzung: Fallwissen zur Beispiel-Klausurfrage 3 von Schwarz, Stand 28.12.2026, vor der Klausur prüfen. IDs se5-… nie umbenennen. */
UPLOADS.push({c:"se", ch:105, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten (06_DEinEU)", ok:true}, {k:"Referat", t:"Folien zum Referat", ok:true},
 {k:"Textgrundlage", t:"Schimmelfennig 2024", ok:true}, {k:"Empfehlung", t:"Axt/Milososki/Schwarz 2007", ok:true},
 {k:"Empfehlung", t:"Bulmer 2020", ok:true}, {k:"Empfehlung", t:"Große Hüttmann 2024", ok:true}, {k:"Empfehlung", t:"Rudzio 2019", ok:true}], added:"2026-12-28"});
chOf(105).lit="Folien „V. Deutschland in der Europäischen Union“ (03.12.). Textgrundlage: Schimmelfennig (2024), S. 539–553. Empfehlungen: Axt/Milososki/Schwarz (2007), Bulmer (2020), Große Hüttmann (2024), Rudzio (2019), Kapitel 13. Alle als PDF im Moodle-Kurs.";

const FIG_EUROP=`<svg viewBox="0 0 360 190" role="img" aria-label="Zwei Richtungen: Deutschland prägt Regeln der EU, das heißt uploading. Die EU verändert Deutschland, das heißt downloading" style="width:100%;max-width:420px;display:block;margin:10px auto;font:12px var(--sans)">
  <defs><marker id="s5pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"/></marker></defs>
  <rect x="110" y="8" width="140" height="34" rx="6" style="fill:var(--accent)"/><text x="180" y="30" text-anchor="middle" style="fill:var(--accent-ink);font-weight:600">EU-Ebene</text>
  <rect x="110" y="148" width="140" height="34" rx="6" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><text x="180" y="170" text-anchor="middle" style="fill:var(--ink);font-weight:600">Deutschland</text>
  <g style="stroke:var(--accent);stroke-width:2"><line x1="140" y1="144" x2="140" y2="48" marker-end="url(#s5pf)"/><line x1="220" y1="46" x2="220" y2="142" marker-end="url(#s5pf)"/></g>
  <text x="130" y="88" text-anchor="end" style="fill:var(--ink);font-weight:600">Uploading</text><text x="130" y="105" text-anchor="end" style="fill:var(--muted)">Regeln mitprägen</text>
  <text x="230" y="88" style="fill:var(--ink);font-weight:600">Downloading</text><text x="230" y="105" style="fill:var(--muted)">Regeln umsetzen</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze nach Axt u. a. 2007</p>`;

LESSONS[105]=[
{id:"se5-1", t:"Folien: Vom Kriegsende zur Montanunion", html:`
<p>Zwei Nachbarn haben sich jahrelang bekämpft, immer mit Werkzeug aus dem eigenen Keller. Dann schlägt einer vor: Wir legen die Werkstatt zusammen, und ein Dritter hat den Schlüssel. Genau das ist der Schuman-Plan, nur mit Kohle und Stahl.</p>
<h3>Drei Schritte</h3>
<ol class="gl"><li><b>1945 bis 1949:</b> Viele <b>inter-nationale</b> Organisationen entstehen, etwa Vereinte Nationen, IWF, GATT, NATO und Europarat. Staaten arbeiten zusammen, bleiben aber souverän.</li>
<li><b>19. September 1946:</b> <b>Winston Churchill</b> fordert in Zürich eine Partnerschaft zwischen <b>Frankreich und Deutschland</b> als ersten Schritt. Er spricht von den Vereinigten Staaten von Europa.</li>
<li><b>9. Mai 1950:</b> <b>Robert Schuman</b> schlägt vor, Kohle und Stahl beider Länder einer <b>gemeinsamen Hohen Behörde</b> zu unterstellen. Andere Länder dürfen beitreten.</li></ol>
<h3>Schumans Idee</h3>
<ul><li><b>Klein anfangen:</b> Europa entsteht nicht auf einmal, sondern durch konkrete Taten.</li>
<li><b>Frieden:</b> Wer Kohle und Stahl gemeinsam verwaltet, kann nicht heimlich aufrüsten.</li>
<li><b>Ziel:</b> eine erste Etappe zur <b>europäischen Föderation</b>.</li></ul>
<h3>Die EGKS</h3>
<p>Der Vertrag über die <b>Europäische Gemeinschaft für Kohle und Stahl</b> wird am 18. April 1951 unterzeichnet und gilt ab 1952. Dabei sind sechs Staaten: Belgien, Niederlande, Luxemburg, Frankreich, Deutschland und Italien.</p>
<div class="merk"><b>Fünf Organe</b><div class="mrows">
<div><span class="ml">Hohe Behörde</span><span>9 unabhängige Mitglieder, weitreichende Kompetenzen</span></div>
<div><span class="ml">Ministerrat</span><span>1 Minister pro Staat, entscheidet</span></div>
<div><span class="ml">Versammlung</span><span>78 Abgeordnete der nationalen Parlamente, beraten</span></div>
<div><span class="ml">Beratender Ausschuss</span><span>51 Vertreter von Interessen, beraten</span></div>
<div><span class="ml">Gerichtshof</span><span>7 Richter, schützen das Gemeinschaftsrecht</span></div></div></div>
<p>Neu daran war die <b>supranationale</b> Form: Eine Behörde steht über den Staaten.</p>
<div class="ergbox"><b>Ergänzung</b>Aus der Hohen Behörde wurde die Kommission, aus der Versammlung das Europäische Parlament. Der 9. Mai ist heute Europatag.</div>`,
check:[
 {q:"Was war an der EGKS neu?", o:["Staaten trafen sich regelmäßig zu Beratungen","Eine gemeinsame Behörde stand über den Staaten","Die Bürger wählten ein europäisches Parlament direkt"], a:1, ex:"Das nennt man supranational.",
  w:{0:"Das gab es schon in den internationalen Organisationen davor.",2:"In der Versammlung saßen Abgeordnete der nationalen Parlamente."}},
 {q:"Warum gerade Kohle und Stahl?", o:["Man brauchte sie für Waffen","Sie waren die wichtigsten Exportgüter Italiens","Sie gehörten bereits den Vereinten Nationen"], a:0, ex:"Gemeinsame Kontrolle sollte einen neuen Krieg verhindern.",
  w:{1:"Im Mittelpunkt standen Frankreich und Deutschland.",2:"Sie lagen in nationaler Hand oder unter Kontrolle der Besatzungsmächte."}}
]},
{id:"se5-2", t:"Folien: Vertiefung und Erweiterung", html:`
<p>Eine Band kann enger zusammenspielen oder neue Mitglieder aufnehmen. Beides zugleich ist schwer: Mit jedem Neuen wird es komplizierter, sich zu einigen. Schwarz zeichnet dafür auf Folie 12 eine <b>Wippe</b>.</p>
<div class="merk"><b>Zwei Prozesse</b><div class="mrows">
<div><span class="ml">Vertiefung</span><span>mehr gemeinsame Zuständigkeiten durch neue Verträge</span></div>
<div><span class="ml">Erweiterung</span><span>mehr Mitgliedstaaten</span></div></div></div>
<h3>Vertiefung in sieben Schritten</h3>
<ul><li><b>1952</b> EGKS</li><li><b>1958</b> Europäische Wirtschaftsgemeinschaft und Atomgemeinschaft</li><li><b>1987</b> Einheitliche Europäische Akte</li>
<li><b>1993</b> Maastricht</li><li><b>1999</b> Amsterdam</li><li><b>2003</b> Nizza</li><li><b>2009</b> Lissabon</li></ul>
<h3>Erweiterung</h3>
<p>Aus sechs Staaten wurden bis 2013 achtundzwanzig. Die größte Runde kam <b>2004</b> mit zehn Ländern. Alle Beitritte findest du in der Vorlesung, Sitzung 7.</p>
<h3>Es geht auch rückwärts</h3>
<p>Auf Folie 13 bekommt jeder Prozess ein <b>Gegenstück</b>:</p>
<ul><li>Vertiefung gegen <b>Desintegration</b></li><li>Erweiterung gegen <b>Austritt</b></li></ul>
<p>Das Beispiel dafür ist der <b>Brexit</b>.</p>
<div class="ergbox"><b>Ergänzung</b>Großbritannien trat am 31. Januar 2020 aus. Seitdem hat die EU 27 Mitglieder.</div>
<div class="merk"><b>Das bleibt hängen</b>Integration ist keine Einbahnstraße. Sie kann tiefer, breiter, aber auch wieder kleiner werden.</div>`,
check:[
 {q:"Die EU beschließt mit dem Vertrag von Maastricht eine gemeinsame Währung. Was ist das?", o:["Erweiterung","Vertiefung","Desintegration"], a:1, ex:"Die Mitglieder teilen mehr Zuständigkeiten.",
  w:{0:"Dafür müssten neue Staaten beitreten.",2:"Das wäre ein Rückbau von Gemeinsamkeit."}},
 {q:"Welches Gegenstück stellt Schwarz der Erweiterung gegenüber?", o:["Die Vertiefung der Verträge","Die Europäisierung der Mitglieder","Den Austritt"], a:2, ex:"Beispiel ist der Brexit.",
  w:{0:"Vertiefung ist der zweite Prozess auf der Wippe, nicht das Gegenstück zum Beitritt.",1:"Sie beschreibt die Rückwirkung auf den Nationalstaat."}}
]},
{id:"se5-3", t:"Folien: Was heißt Europäisierung?", html:`
<p>Du ziehst in eine WG. Erst einigt ihr euch auf Regeln, dann verändern die Regeln deinen eigenen Alltag. Der erste Schritt ist <b>Integration</b>, der zweite <b>Europäisierung</b>.</p>
<h3>Definition auf Folie 14</h3>
<p>Europäisierung ist die <b>Rückwirkung</b> der europäischen Integration auf den Nationalstaat.</p>
${FIG_EUROP}
<h3>Vier Merkmale der Mitgliedseuropäisierung</h3>
<div class="merk"><b>Tabelle nach Axt, Milososki und Schwarz (2007)</b><div class="mrows">
<div><span class="ml">Rolle des Staates</span><span><b>Produzent und Konsument</b> zugleich</span></div>
<div><span class="ml">Richtung</span><span>ausgeglichen: von oben und von unten, eine <b>two-way street</b></span></div>
<div><span class="ml">Mechanismen</span><span>von direkter bis indirekter Einwirkung</span></div>
<div><span class="ml">Ergebnis</span><span><b>stetiger</b> politischer Wandel</span></div></div></div>
<p>Beispiel: Deutschland drängte auf eine unabhängige Zentralbank nach dem Muster der Bundesbank (<b>Produzent</b>). Danach verlor die Bundesbank ihre Macht über die Zinsen (<b>Konsument</b>).</p>
<div class="ergbox"><b>Ergänzung: Tipp für die Klausur</b>Oliver Schwarz hat den Text mitgeschrieben, aus dem die Tabelle stammt. Diese Definition solltest du auswendig können.</div>
<div class="merk"><b>Das bleibt hängen</b>Integration: Staaten bauen Europa. Europäisierung: Europa verändert die Staaten.</div>`,
check:[
 {q:"Was ist Europäisierung nach der Definition auf der Folie?", o:["Der Beitritt weiterer Staaten zur EU","Die Übertragung von Rechten auf europäische Organe","Die Rückwirkung der Integration auf den Nationalstaat"], a:2, ex:"Gefragt ist, was sich im Staat selbst ändert.",
  w:{0:"Das ist Erweiterung.",1:"Das ist Integration, der Schritt davor."}},
 {q:"Warum heißt sie bei Mitgliedern two-way street?", o:["Staaten prägen die Regeln und setzen sie um","Jeder Staat darf jederzeit austreten","Zwei Staaten verhandeln direkt, ohne die EU-Organe"], a:0, ex:"Sie sind Produzent und Konsument zugleich.",
  w:{1:"Das Austrittsrecht gibt es, der Begriff meint aber die Richtung des Einflusses.",2:"Es geht um das Verhältnis von Staat und EU."}}
]},
{id:"se5-4", t:"Folien: Wie Bundestag und Länder mitreden", html:`
<p>In Brüssel sitzt die Bundesregierung am Tisch. Bundestag und Länder sitzen nicht dabei, müssen mit dem Ergebnis aber leben. Wie kommen sie trotzdem zu Wort?</p>
<h3>Die Regel im Grundgesetz: Art. 23</h3>
<ul><li><b>Abs. 2:</b> Bundestag und, über den Bundesrat, die Länder wirken in EU-Fragen mit. Die Regierung muss sie <b>umfassend und so früh wie möglich</b> informieren.</li>
<li><b>Abs. 4:</b> Der Bundesrat ist zu beteiligen, soweit er auch <b>im Inland</b> mitwirken müsste oder die Länder zuständig wären.</li></ul>
<h3>Die Regel im EU-Vertrag: Art. 12 EUV</h3>
<p>Nationale Parlamente tragen aktiv zur Arbeit der EU bei. Vier ihrer Aufgaben:</p>
<ul><li>Sie bekommen <b>Entwürfe</b> von Gesetzgebungsakten.</li><li>Sie wachen über die <b>Subsidiarität</b>.</li><li>Sie wirken bei <b>Vertragsänderungen</b> mit.</li><li>Sie <b>arbeiten</b> miteinander und mit dem Europäischen Parlament zusammen.</li></ul>
<h3>Vor Ort in Brüssel</h3>
<div class="merk"><b>Drei Wege</b><div class="mrows">
<div><span class="ml">Bundestag</span><span>eigenes Büro, beschlossen 2005, eröffnet 2007: „Horchposten“ und Netzwerk</span></div>
<div><span class="ml">Länder</span><span>eigene Vertretungen, die ersten 1985 (Hamburg und Schleswig-Holstein, Saarland), NRW 1986</span></div>
<div><span class="ml">COSAC</span><span>Konferenz der EU-Ausschüsse, seit 1989, zweimal im Jahr. Beschlüsse sind <b>unverbindlich</b>.</span></div></div></div>
<div class="ergbox"><b>Ergänzung</b>Bei Schulfragen zeigt sich Art. 23 am stärksten: Geht es vor allem um Schule, Kultur oder Rundfunk, vertritt ein Minister eines Landes Deutschland im Rat (Art. 23 Abs. 6 GG).</div>`,
check:[
 {q:"Wann muss der Bundesrat nach Art. 23 Abs. 4 GG beteiligt werden?", o:["Bei jeder Reise des Bundeskanzlers nach Brüssel","Wenn er auch im Inland mitwirken müsste","Nur bei Änderungen der EU-Verträge"], a:1, ex:"Die Machtverteilung im Inland wird so in die Europapolitik verlängert.",
  w:{0:"Es kommt auf die Sache an, nicht auf die Reise.",2:"Es gilt für alle EU-Fragen, die Länder oder Bundesrat berühren."}},
 {q:"Was ist COSAC?", o:["Ein Gericht für Streit über Subsidiarität","Das Büro der Länder in Brüssel","Ein Treffen der EU-Ausschüsse der Parlamente"], a:2, ex:"Es verbessert Kontakte, seine Beschlüsse binden aber niemanden.",
  w:{0:"Klagen landen beim Europäischen Gerichtshof.",1:"Die Länder haben jeweils eigene Vertretungen."}}
]},
{id:"se5-5", t:"Folien: Verlierer oder Mitspieler?", html:`
<p>Folie 15 stellt zwei Zitate nebeneinander, die sich widersprechen. Das ist eine Einladung zum Diskutieren und damit eine mögliche Klausurfrage.</p>
<div class="merk"><b>These 1: In der Defensive (Sturm 2006)</b>Der deutsche Föderalismus verliert politisch und institutionell. Die <b>Politikverflechtung</b> wird stärker und komplizierter, die Länder können weniger selbst entscheiden.</div>
<div class="merk"><b>These 2: Umfassend dabei (Grünhage 2007)</b>Die Länder nehmen in Deutschland <b>und</b> in Europa breit an der Willensbildung teil. Sie haben eigene Instrumente aufgebaut.</div>
<h3>Wie passt das zusammen?</h3>
<p>Beide messen Verschiedenes. Sturm fragt nach <b>Selbstbestimmung</b>, Grünhage nach <b>Mitbestimmung</b>. Das kennst du aus Block IV: Die Länder tauschten das eine gegen das andere.</p>
<h3>Fazit von Schwarz</h3>
<ol class="gl"><li>Das politische und administrative System Deutschlands ist <b>umfassend europäisiert</b>.</li>
<li>Bundestag und Landesparlamente gelten oft als <b>„Verlierer“ oder „Opfer“</b> der Integration.</li>
<li>Ein sinnvolles Leitbild ist die <b>umfassende Parlamentarisierung</b> der EU: alle parlamentarischen Ebenen einbinden und ihre Zusammenarbeit fördern.</li></ol>
<div class="ergbox"><b>Ergänzung</b>Achte auf die Wortwahl: Schwarz schreibt, die Parlamente <b>gelten</b> als Verlierer. Er übernimmt das Urteil nicht einfach. In der Vorlesung (Sitzung 3) findest du bei Schmidt, wer als Gewinner und Verlierer zählt.</div>
<div class="merk"><b>Das bleibt hängen</b>Verlierer bei der Gesetzgebung, Mitspieler bei Information und Kontrolle. Mit dieser Unterscheidung löst du den Widerspruch.</div>`,
check:[
 {q:"Warum widersprechen sich Sturm und Grünhage nur scheinbar?", o:["Sie schreiben über verschiedene Staaten","Einer meint Selbst-, der andere Mitbestimmung","Grünhage beschreibt nur die Zeit vor 1990"], a:1, ex:"Weniger eigene Entscheidung und mehr Beteiligung können gleichzeitig wahr sein.",
  w:{0:"Beide schreiben über die deutschen Länder.",2:"Sein Text stammt von 2007 und beschreibt die Lage „heute“."}},
 {q:"Welches Leitbild schlägt Schwarz im Fazit vor?", o:["Eine umfassende Parlamentarisierung der EU","Den Rückzug Deutschlands aus der gemeinsamen Gesetzgebung","Ein Europa, in dem nur die Regierungen entscheiden"], a:0, ex:"Alle parlamentarischen Ebenen sollen eingebunden werden.",
  w:{1:"Davon ist keine Rede.",2:"Das würde das Problem der Parlamente vergrößern."}}
]},
{id:"se5-6", t:"Schimmelfennig I: Ist Deutschland ein Hegemon?", html:`
<p>In fast jeder Klasse gibt es ein Kind, auf das alle schauen, wenn es schwierig wird. Ist es der Boss? Oder nur das mit dem größten Rucksack? Über Deutschland in der EU wird genau so gestritten.</p>
<h3>Hegemon mit vielen Adjektiven</h3>
<p>Ein <b>Hegemon</b> ist eine Vormacht, die führt und dominiert. Seit der Einheit und vor allem seit der <b>Eurokrise</b> fragen viele, ob Deutschland einer ist. Forscher fanden immer neue Einschränkungen:</p>
<ul><li>„eingebettet“ (Crawford)</li><li>„widerwillig“ (Bulmer und Paterson)</li><li>„gefesselt“ (Webber)</li><li>„halb“ (Kundnani)</li></ul>
<p><b>Frank Schimmelfennig</b> hält das für einen Hinweis, dass der Begriff nicht passt:</p>
<ul><li>Deutsche Macht ist je nach Politikfeld <b>sehr verschieden</b>.</li><li>Oft ist unklar, ob die Regierung führen <b>kann oder will</b>.</li></ul>
<h3>Sein Gegenvorschlag: Normalisierung</h3>
<p>Deutschland verhält sich so, wie es <b>jeder andere Staat in seiner Lage</b> tun würde. Es braucht keine Sondertheorie.</p>
<h3>Liberaler Intergouvernementalismus (Moravcsik)</h3>
<div class="merk"><b>Die Theorie in drei Schritten</b><div class="mrows">
<div><span class="ml">1 Interessen</span><span>entstehen in der Gesellschaft, vor allem in der Wirtschaft (darum „liberal“)</span></div>
<div><span class="ml">2 Verhandeln</span><span>Regierungen vertreten sie in Brüssel (darum „intergouvernemental“)</span></div>
<div><span class="ml">3 Macht</span><span>Wer das Ergebnis weniger braucht, setzt sich eher durch</span></div></div></div>
<p>Integration ist für Staaten <b>Mittel zum Zweck</b>, kein Selbstzweck.</p>
<div class="ergbox"><b>Ergänzung</b>„Liberal“ meint hier nicht die FDP und keine freundliche Haltung. Gemeint ist: Politik kommt aus der Gesellschaft, nicht aus einem festen Staatsinteresse.</div>`,
check:[
 {q:"Was stört Schimmelfennig am Begriff Hegemon?", o:["Er passt nur mit vielen Einschränkungen","Er wurde von der Bundesregierung verboten","Er unterschätzt Deutschlands Wirtschaftskraft"], a:0, ex:"Ständige Zusätze wie „widerwillig“ bringen wenig Erkenntnis.",
  w:{1:"Es geht um einen wissenschaftlichen Streit.",2:"Die Wirtschaftskraft ist unstrittig. Offen ist, was daraus folgt."}},
 {q:"Woher kommen nach dem Liberalen Intergouvernementalismus die Interessen eines Staates?", o:["Aus den Vorgaben der Europäischen Kommission","Aus einem festen Streben nach Sicherheit und Macht","Aus gesellschaftlichen Gruppen im Inland"], a:2, ex:"Vor allem wirtschaftliche Gruppen prägen, was die Regierung vertritt.",
  w:{0:"Die Kommission spielt in dieser Theorie eine Nebenrolle.",1:"So sieht es der Realismus."}},
 {q:"Was bedeutet Normalisierung bei Schimmelfennig?", o:["Alle Mitgliedstaaten haben gleich viel Macht","Deutschland lässt sich wie jeder andere Staat erklären","Deutschland soll seine Sonderrechte in der EU abgeben"], a:1, ex:"Die gleichen Faktoren gelten für alle, auch wenn die Ergebnisse verschieden sind.",
  w:{0:"Unterschiede gibt es, sie sind aber nur graduell.",2:"Der Begriff ist eine Erklärung, keine Forderung."}}
]},
{id:"se5-7", t:"Schimmelfennig II: Was Deutschland will und darf", html:`
<p>Wer viel verkauft, will offene Türen, stabile Preise und Kunden, die ihre Rechnung selbst bezahlen. Mehr braucht es kaum, um die deutsche Europapolitik zu verstehen, sagt Schimmelfennig.</p>
<h3>Zwei Bedingungen</h3>
<ul><li>Deutschland lebt vom <b>Export</b>. Etwa <b>55 %</b> davon gehen in den Binnenmarkt.</li><li>Es ist groß, wohlhabend und der <b>größte Nettozahler</b>.</li></ul>
<h3>Daraus folgen vier Ziele</h3>
<ol class="gl"><li>Binnenmarkt <b>vertiefen und erweitern</b></li><li><b>Freier Welthandel</b></li><li><b>Kleiner EU-Haushalt</b> (rund 1 % der Wirtschaftsleistung)</li><li><b>Stabile Währung</b>, keine gemeinsame Haftung für Schulden</li></ol>
<p><b>Ideen</b> wie Föderalismus oder Ordoliberalismus sind für ihn zweitrangig. Sie rechtfertigen oft, was die Interessen ohnehin nahelegen. Timm Beichelt nennt das <b>„interessengeleiteten Integrationismus“</b>.</p>
<h3>Wer kann die Regierung bremsen?</h3>
<div class="merk"><b>Viele Mitspieler, viel Spielraum</b><div class="mrows">
<div><span class="ml">Verfassungsgericht</span><span>setzt Grenzen, greift aber erst nachträglich ein</span></div>
<div><span class="ml">Bundestag</span><span>hat starke Rechte, die Mehrheit stützt aber die Regierung</span></div>
<div><span class="ml">Bundesrat, Länder</span><span>reden mit, bremsen eher als zu gestalten</span></div>
<div><span class="ml">Volksabstimmung</span><span>gibt es zu EU-Fragen nicht</span></div></div></div>
<p>Das größere Problem ist hausgemacht: Ministerien und Koalitionspartner sind sich uneinig, Deutschland enthält sich. In Brüssel heißt das <b>„the German vote“</b>.</p>
<div class="ergbox"><b>Ergänzung</b>Schimmelfennigs Beispiele (FDP und Lieferketten-Richtlinie) stammen aus der Ampel-Regierung. Der Text erschien 2024, also vor dem Regierungswechsel 2025.</div>`,
check:[
 {q:"Welches Ziel passt zu Schimmelfennigs Bild der deutschen Interessen?", o:["Hohe Zölle zum Schutz der eigenen Industrie","Ein deutlich größerer EU-Haushalt","Keine gemeinsame Haftung für Schulden"], a:2, ex:"Ein wohlhabender Nettozahler will nicht für andere haften.",
  w:{0:"Ein Exportland will offene Märkte.",1:"Als größter Nettozahler will Deutschland ihn begrenzen."}},
 {q:"Was meint „the German vote“?", o:["Deutschland enthält sich, weil die Regierung uneins ist","Deutschland hat im Rat ein eigenes Vetorecht bei allen Gesetzen","Die Deutschen stimmen direkt über EU-Gesetze ab"], a:0, ex:"Streit zwischen Ministerien oder Koalitionspartnern lähmt die eigene Position.",
  w:{1:"Ein allgemeines Vetorecht gibt es nicht.",2:"Solche Volksabstimmungen gibt es in Deutschland nicht."}},
 {q:"Welche Rolle spielen Ideen bei Schimmelfennig?", o:["Sie erklären die deutsche Europapolitik fast allein","Sie sind zweitrangig gegenüber Interessen","Sie haben seit 1949 gar keine Bedeutung"], a:1, ex:"Oft rechtfertigen sie, was die Interessen ohnehin nahelegen.",
  w:{0:"Das ist nicht seine Sicht, Interessen stehen vorn.",2:"Er hält sie für zweitrangig, nicht für bedeutungslos."}}
]},
{id:"se5-8", t:"Schimmelfennig III: Die Status-quo-Macht", html:`
<p>Wem die Wohnung gefällt, der will nicht umbauen. Brennt es aber im Haus, rennt er als Erster mit dem Eimer los. So erklärt Schimmelfennig, warum Deutschland erst bremst und dann doch zahlt.</p>
<h3>Zufrieden mit dem, was ist</h3>
<p><b>Status quo</b> heißt: der jetzige Zustand. Deutschland hat im Wesentlichen die EU, die es wollte: <b>Binnenmarkt, Osterweiterung, Währungsunion, Schengen</b>.</p>
<h3>Woher die Macht kommt</h3>
<p>Der Fachbegriff heißt <b>asymmetrische Interdependenz</b>: Alle brauchen einander, aber nicht gleich stark.</p>
<div class="merk"><b>Zwei Quellen</b><div class="mrows">
<div><span class="ml">wenig verwundbar</span><span>Deutschland kommt in Krisen eher allein zurecht.</span></div>
<div><span class="ml">unverzichtbar</span><span>Ohne Deutschland funktionieren Reformen kaum.</span></div></div></div>
<p>Beispiel <b>Eurobonds</b>: Deutschland braucht sie nicht. Ohne Deutschland wären sie nutzlos. Also kann es Nein sagen.</p>
<h3>Zwei Gesichter</h3>
<ul><li><b>Andere wollen mehr Integration:</b> Deutschland bremst.</li><li><b>Die EU droht zu zerfallen:</b> Deutschland rettet, aber „nicht früher und nicht weiter“ als nötig.</li></ul>
<p>So liefen Eurokrise, Corona-Fonds und die Wende gegenüber Russland 2022.</p>
<h3>Wo die Macht endet</h3>
<ul><li><b>Steuern:</b> Niedrigsteuerländer blockieren mit ihrem Veto.</li><li><b>Asyl:</b> Seit 2015 ist Deutschland selbst verwundbar und kann andere kaum bewegen.</li></ul>
<h3>Fazit</h3>
<p>Ein Umbau zum Bundesstaat wäre aus deutscher Sicht so unerwünscht wie ein Zerfall. Ob das so bleibt, ist offen: Sicherheit aus den USA, Energie aus Russland und Absatz in China sind nicht mehr selbstverständlich.</p>
<div class="merk"><b>Das bleibt hängen</b>Bremser im Alltag, Retter in der Not. Beides folgt demselben Interesse.</div>`,
check:[
 {q:"Woraus entsteht nach Schimmelfennig Verhandlungsmacht?", o:["Aus geringer Verwundbarkeit und Unverzichtbarkeit","Aus der Zahl der eigenen Beamten in Brüssel","Aus der Dauer der Mitgliedschaft"], a:0, ex:"Wer das Ergebnis wenig braucht und selbst gebraucht wird, kann Bedingungen stellen.",
  w:{1:"Das spielt in seinem Modell keine Rolle.",2:"Auch andere Gründungsstaaten haben weniger Macht."}},
 {q:"Warum stimmte Deutschland dem Corona-Fonds zu, obwohl es gemeinsame Schulden ablehnte?", o:["Weil es vom Europäischen Gerichtshof dazu verurteilt wurde","Weil es nun einen europäischen Bundesstaat wollte","Weil der Zusammenhalt der EU bedroht schien"], a:2, ex:"Eine Status-quo-Macht investiert, wenn das Erreichte in Gefahr ist.",
  w:{0:"Ein solches Urteil gab es nicht.",1:"Ein Wandel der Grundhaltung war es nach Schimmelfennig nicht."}},
 {q:"In welchem Bereich ist Deutschlands Verhandlungsmacht gering?", o:["Bei Eurobonds","Bei der Asylpolitik","Bei Regeln für die Währungsunion"], a:1, ex:"Hier ist Deutschland selbst betroffen und auf andere angewiesen.",
  w:{0:"Hier kann es wirksam Nein sagen.",2:"Hier entsprach vieles den deutschen Wünschen."}}
]},
{id:"se5-9", t:"Empfehlung: Der zögerliche Hegemon (Bulmer)", html:`
${EMPF("Bulmer (2020), Germany and the European Union. Europeanized Yet Hegemonic?, S. 149–168, englisch")}
<div class="litbox"><b>Empfehlung: Vom Musterschüler zur zögerlichen Führungsmacht</b>
<ol class="gl"><li><b>1949 bis 1990, Bonner Republik:</b> Deutschland ist <b>Musterknabe</b>. Es betont Europa und versteckt eigene Interessen. Europa dient als Ersatz für eine nationale Identität.</li>
<li><b>Nach 1990:</b> Kohl bindet das vereinte Land noch enger ein (Maastricht). Schröder spricht offen von <b>nationalen Interessen</b>.</li>
<li><b>Ab 2009, Eurokrise:</b> Frankreich ist wirtschaftlich schwächer, Deutschland wird in die Führung <b>gedrängt</b>.</li></ol>
<h3>Hegemon? Zwei Fälle</h3>
<ul><li><b>Eurokrise, eher ja:</b> Deutschland setzt Regeln durch, Hilfe gibt es nur gegen Sparauflagen.</li>
<li><b>Flüchtlinge 2015, eher nein:</b> Ein Beschluss über Quoten wird kaum umgesetzt, weitere scheitern. Widerstand kommt vor allem aus Polen, Ungarn, Tschechien und der Slowakei.</li></ul>
<p>Bulmers Urteil: kein Hegemon im System, höchstens ein <b>„reluctant hegemon“</b>, also ein zögerlicher. Er führt ungern, und Streit im eigenen Land bremst ihn.</p>
<h3>Europäisches Deutschland oder deutsches Europa?</h3>
<p>Die Formel geht auf <b>Thomas Mann</b> zurück. Bulmer sieht vor allem ein <b>europäisches Deutschland</b>: Im Alltag verhindern die Regeln der EU, dass ein Staat zu mächtig wird.</p>
<p>Zur Frage, wie viele Gesetze aus Brüssel kommen: Roman Herzog sprach 2007 von 84 %. Annette Töller kam für Gesetze des Bundestages auf <b>etwa 40 %</b>.</p></div>
<div class="ergbox"><b>Ergänzung</b>Im Text steht, Deutschlands Handels<b>defizit</b> habe 2015 bei 8,5 % gelegen. Gemeint ist ein <b>Überschuss</b>, sonst wäre es kein Zeichen von Stärke.</div>`,
check:[
 {q:"Warum nennt Bulmer Deutschland zögerlich?", o:["Es führt ungern und wird im Inland gebremst","Es will die EU möglichst bald verlassen","Es hat zu wenig Geld für eine Führungsrolle"], a:0, ex:"In die Führung wurde es durch die Eurokrise gedrängt.",
  w:{1:"Deutschland gilt ihm als beständiger Unterstützer der Integration.",2:"Wirtschaftlich ist es gerade stark."}},
 {q:"Welcher Fall spricht bei Bulmer gegen eine Hegemonie?", o:["Die Sparauflagen in der Eurokrise","Das Modell der Europäischen Zentralbank","Die gescheiterten Flüchtlingsquoten"], a:2, ex:"Ein Hegemon hätte genug andere Staaten hinter sich gebracht.",
  w:{0:"Das ist sein stärkster Beleg für deutsche Dominanz.",1:"Hier setzte sich Deutschland weitgehend durch."}}
]},
{id:"se5-10", t:"Empfehlung: Leitbilder deutscher Europapolitik (Große Hüttmann)", html:`
${EMPF("Große Hüttmann (2024), Leitbilder deutscher Europapolitik, S. 39–56")}
<div class="litbox"><b>Empfehlung: Bilder, die Politik leiten</b>
<p><b>Leitbilder</b> wirken wie Leuchttürme: Sie geben Orientierung. Nach <b>Heinrich Schneider</b> haben sie zwei Seiten:</p>
<ul><li><b>Ziel:</b> Wohin soll Europa gehen?</li><li><b>Brille:</b> Wie deuten wir, was gerade passiert?</li></ul>
<p>Ideen und Interessen gehören dabei <b>zusammen</b>. Das unterscheidet ihn von Schimmelfennig.</p>
<h3>Wandel der Leitbilder</h3>
<ol class="gl"><li><b>Ab den 1950ern:</b> „Vereinigte Staaten von Europa“ (Adenauer, Hallstein)</li>
<li><b>1990er:</b> Rückzug. Neu sind <b>Subsidiarität</b>, „Europa der Regionen“ und der <b>Staatenverbund</b> des Verfassungsgerichts (1993).</li>
<li><b>Eurokrise:</b> die <b>Stabilitätsunion</b> mit Regeln und Sparen</li>
<li><b>Corona 2020:</b> gemeinsame Schulden, Olaf Scholz spricht vom <b>„Hamilton-Moment“</b></li>
<li><b>Ab 2022:</b> Zeitenwende, Europa als geopolitischer Akteur. Scholz bleibt pragmatisch.</li></ol>
<h3>Zwei Ideen dahinter</h3>
<ul><li><b>Föderalismus:</b> Geteilte Macht ist Deutschen aus der eigenen Geschichte vertraut.</li>
<li><b>Ordoliberalismus:</b> Der Staat setzt einen festen Rahmen, darin herrscht Wettbewerb. Dazu gehören stabile Preise.</li></ul></div>
<div class="ergbox"><b>Ergänzung: Streit für deinen Essay</b>Der Corona-Fonds ist der Testfall. Große Hüttmann sieht ein Leitbild im Wandel. Schimmelfennig sieht das alte Interesse in neuer Lage. Beide deuten dasselbe Ereignis.</div>`,
check:[
 {q:"Welche zwei Seiten hat ein Leitbild nach Schneider?", o:["Gesetz und Strafe","Interesse und Macht","Ziel und Deutung"], a:2, ex:"Es sagt, wohin es gehen soll und wie man die Lage versteht.",
  w:{0:"Leitbilder sind keine Rechtsregeln.",1:"Interessen hängen mit Leitbildern zusammen, sind aber nicht ihre zwei Seiten."}},
 {q:"Welches Leitbild prägte die Eurokrise?", o:["Vereinigte Staaten von Europa","Stabilitätsunion","Europa der Regionen"], a:1, ex:"Regeln, Haushaltsdisziplin und Reformen standen im Mittelpunkt.",
  w:{0:"Dieses Leitbild gehört vor allem zur frühen Bundesrepublik.",2:"Es kam in den 1990er Jahren auf, vor allem aus Bayern."}}
]},
{id:"se5-11", t:"Empfehlung: Wie stark verändert Europa die Staaten? (Axt u. a.)", html:`
${EMPF("Axt/Milososki/Schwarz (2007), Europäisierung – ein weites Feld, PVS 1/2007, S. 136–146")}
<div class="litbox"><b>Empfehlung: Drei Fragen an die Europäisierung</b>
<h3>1 Was wird europäisiert?</h3>
<ul><li><b>Policy:</b> Inhalte, zum Beispiel Umweltregeln</li><li><b>Polity:</b> Strukturen, zum Beispiel ein EU-Ausschuss im Parlament</li><li><b>Politics:</b> Prozesse, zum Beispiel neue Wege der Entscheidung</li></ul>
<h3>2 Wie stark? Vier Stufen nach Radaelli</h3>
<div class="merk"><b>Von Abwehr bis Umbau</b><div class="mrows">
<div><span class="ml">Retrenchment (−)</span><span>Gegenreaktion: weniger europäisch als vorher</span></div>
<div><span class="ml">Inertia (0)</span><span>nichts ändert sich</span></div>
<div><span class="ml">Absorption (+)</span><span>Anpassung, der Kern bleibt</span></div>
<div><span class="ml">Transformation (++)</span><span>grundlegender Wandel</span></div></div></div>
<h3>3 Wie weit reicht sie?</h3>
<p>Auch Staaten <b>vor dem Beitritt</b> werden europäisiert:</p>
<ul><li><b>Mitglieder:</b> bestimmen mit, two-way street, stetiger Wandel</li><li><b>Kandidaten:</b> übernehmen vor allem, one-way street, rascher Wandel. Der Hebel heißt <b>Konditionalität</b>: Fortschritt nur gegen Reformen.</li></ul>
<h3>Goodness of fit</h3>
<p>Je schlechter EU-Vorgabe und nationale Regel <b>zusammenpassen</b>, desto größer ist der Druck zur Anpassung. Die Autoren schränken ein: Das erklärt nur Fälle mit klaren Vorgaben.</p>
<p>Eine eigene <b>Theorie</b> ist Europäisierung für sie noch nicht, eher ein spannendes Forschungsproblem.</p></div>
<div class="ergbox"><b>Ergänzung: Merkhilfe mit einem Schulbeispiel</b>Eine neue Vorgabe kommt. Das Kollegium macht aus Protest das Gegenteil (retrenchment), ignoriert sie (inertia), passt ein Formular an (absorption) oder baut den Unterricht um (transformation).</div>`,
check:[
 {q:"Ein Staat übernimmt eine EU-Regel, ohne dass sich am Kern seiner Politik etwas ändert. Welche Stufe ist das?", o:["Transformation","Absorption","Retrenchment"], a:1, ex:"Er passt sich an, bleibt aber im Kern gleich.",
  w:{0:"Dann hätte sich die Politik grundlegend verändert.",2:"Das wäre eine Gegenbewegung."}},
 {q:"Was unterscheidet Beitrittskandidaten von Mitgliedern?", o:["Sie übernehmen Regeln, die sie kaum mitgestalten","Sie werden von der EU gar nicht beeinflusst","Sie wandeln sich langsamer und stetiger als Mitglieder"], a:0, ex:"Darum heißt es hier one-way street.",
  w:{1:"Gerade vor dem Beitritt ist der Einfluss groß.",2:"Umgekehrt: Bei Kandidaten läuft der Wandel rasch."}}
]},
{id:"se5-12", t:"Empfehlung: Rudzios kritischer Blick", html:`
${EMPF("Rudzio (2019), Deutschland in der Europäischen Union, Kap. 13, S. 369–407")}
<p>Wolfgang Rudzio schreibt schärfer als die anderen Autoren. Das ist nützlich für die Gegenposition im Essay. Schreib dann immer „nach Rudzio“.</p>
<div class="litbox"><b>Empfehlung: Drei Leitfragen, drei skeptische Antworten</b>
<h3>1 Deutsche Interessen</h3>
<p>In der Eurokrise unterscheidet er zwei Linien:</p>
<ul><li><b>Hilfe mit Auflagen:</b> Kredite gegen Reformen, vertreten von Deutschland und den Niederlanden</li><li><b>Schuldnerorientiert:</b> Die Zentralbank kauft Staatsanleihen, ohne dass Geberländer zustimmen.</li></ul>
<h3>2 Folgen für das politische System</h3>
<ul><li>Bundestag, Bundesrat und Landtage verlieren Gesetzgebung und werden <b>„marginalisiert“</b>.</li>
<li>Nur die <b>Bundesregierung</b> wirkt direkt mit.</li>
<li>Bundesbank und Verfassungsgericht treten hinter EZB und EuGH zurück.</li>
<li>Die Rüge bei verletzter <b>Subsidiarität</b> blieb bis 2013 wirkungslos.</li></ul>
<h3>3 Demokratie</h3>
<p>Es fehlen eine europäische Öffentlichkeit und gleiches Stimmgewicht. Rudzio spricht von einer <b>„reduzierten Demokratie“</b>.</p>
<p>Das Gegengewicht ist das <b>Lissabon-Urteil (2009)</b>. Das Verfassungsgericht prüft, ob die EU ihre Befugnisse überschreitet (<b>Ultra-vires-Kontrolle</b>) und ob der Kern des Grundgesetzes gewahrt bleibt (<b>Identitätskontrolle</b>).</p></div>
<div class="ergbox"><b>Ergänzung: Was dagegen spricht</b><ul>
<li>Am 5. Mai 2020 erklärte das Verfassungsgericht ein Anleiheprogramm der EZB teilweise für kompetenzwidrig. So „subaltern“, wie Rudzio 2019 schrieb, ist es also nicht.</li>
<li>Kleine Staaten haben pro Kopf mehr Gewicht. Viele sehen darin einen Schutz vor der Übermacht der Großen, kein bloßes Defizit.</li>
<li>Schimmelfennig zählt den Bundestag bei EU-Fragen zu den formell mächtigsten Parlamenten.</li></ul></div>`,
check:[
 {q:"Welches Organ wirkt nach Rudzio als einziges direkt an EU-Beschlüssen mit?", o:["Der Bundestag","Das Bundesverfassungsgericht","Die Bundesregierung"], a:2, ex:"Sie sitzt im Rat, die anderen können nur auf sie einwirken.",
  w:{0:"Er kann Stellung nehmen, sitzt aber nicht mit am Tisch.",1:"Es prüft Grenzen, beschließt aber keine EU-Regeln."}},
 {q:"Was prüft die Ultra-vires-Kontrolle?", o:["Ob die EU ihre Befugnisse überschreitet","Ob ein Land seine Beiträge bezahlt hat","Ob Europawahlen korrekt abgelaufen sind"], a:0, ex:"Ultra vires heißt: jenseits der eigenen Befugnisse.",
  w:{1:"Um Beiträge geht es dabei nicht.",2:"Wahlen werden anders geprüft."}}
]},
{id:"se5-13", t:"Fallwissen: Der Streit um den EU-Haushalt", html:`
<p class="small muted">Diese Lektion ist komplett Ergänzung. Sie liefert dir den Fall für die dritte Beispielfrage von Schwarz: Führungsmacht oder Koordinator? Stand 28.12.2026, Ende Januar noch einmal prüfen.</p>
<p>27 Leute teilen sich eine Kasse für sieben Jahre, und jeder muss zustimmen. Wer am meisten einzahlt, will sparen. Wer am meisten herausbekommt, nicht. Willkommen beim <b>Mehrjährigen Finanzrahmen 2028 bis 2034</b>.</p>
<div class="ergbox"><b>Worum es geht</b><ul>
<li><b>Vorschlag der Kommission:</b> knapp 2 Billionen Euro</li><li><b>Kompromiss von Ratspräsident Costa:</b> etwa 1,78 Billionen Euro</li>
<li><b>Regel:</b> Alle 27 Staaten müssen zustimmen.</li></ul></div>
<div class="ergbox"><b>Was Deutschland will</b><ul>
<li>einen kleineren Haushalt und <b>keine neuen gemeinsamen Schulden</b></li><li>mehr Geld für Wettbewerbsfähigkeit, Sicherheit und die Ukraine</li><li>weiter Rabatte für Nettozahler. Deutschland trägt rund ein Viertel des Haushalts.</li></ul></div>
<div class="ergbox"><b>Was geschah</b><ol class="gl">
<li><b>27. August 2026:</b> Deutschland und fünf weitere Staaten fordern gemeinsam einen bezahlbaren Haushalt. Später sind es sieben.</li>
<li><b>September:</b> Kanzler Merz stimmt sich mit den Ministerpräsidenten der Länder ab.</li>
<li><b>26. November:</b> Der Sondergipfel endet <b>ohne Einigung</b>. Auch Costas kleinerer Entwurf ist Merz zu hoch.</li>
<li><b>10. Dezember:</b> Costa verschiebt die Entscheidung auf die zweite Januarhälfte 2027.</li></ol></div>
<div class="ergbox"><b>Drei Deutungen</b><ul>
<li><b>Status-quo-Macht (Schimmelfennig):</b> Es will den Haushalt klein halten und kann nicht umgangen werden. Der Fall passt fast wörtlich.</li>
<li><b>Zögerlicher Hegemon (Bulmer):</b> Deutschland führt eine Gruppe an, bringt aber nicht genug andere hinter sich.</li>
<li><b>Koordinator:</b> Es sucht Verbündete, statt allein vorzugehen. Den Kompromiss sucht aber Costa.</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>Nein sagen können ist Macht. Führen heißt, dass andere folgen. Mit diesem Unterschied beantwortest du die Klausurfrage.</div>`,
check:[
 {q:"Warum kann Deutschland beim Finanzrahmen so viel Druck machen?", o:["Es hat im Rat mehr Stimmen als alle anderen zusammen","Es stellt den Präsidenten des Europäischen Rates","Es zahlt am meisten, und alle müssen zustimmen"], a:2, ex:"Einstimmigkeit und Unverzichtbarkeit geben ihm ein wirksames Nein.",
  w:{0:"Hier zählt Einstimmigkeit, jeder Staat kann blockieren.",1:"Präsident ist António Costa aus Portugal."}},
 {q:"Wie ist der Stand Ende Dezember 2026?", o:["Die Entscheidung ist auf Januar verschoben","Der Haushalt ist mit 1,78 Billionen Euro beschlossen","Der Haushalt soll über Eurobonds finanziert werden"], a:0, ex:"Der Sondergipfel im November brachte keine Einigung.",
  w:{1:"Das ist nur Costas Vorschlag.",2:"Neue gemeinsame Schulden lehnt Deutschland ab, beschlossen ist nichts."}}
]}
];

CARDS[105]=[
 {id:"se5-c01", f:"Schuman-Plan 1950: Was, wozu, wohin?", b:"Was: Kohle und Stahl unter einer gemeinsamen Hohen Behörde\nWozu: Krieg zwischen Frankreich und Deutschland verhindern\nWohin: erste Etappe zur europäischen Föderation"},
 {id:"se5-c02", f:"Inter-national und supranational: Was ist der Unterschied?", b:"Inter-national: Staaten arbeiten zusammen, bleiben Herr im Haus\nSupranational: Eine Behörde steht über den Staaten\nBeispiel: Europarat (inter-national), Hohe Behörde der EGKS (supranational)"},
 {id:"se5-c03", f:"Die sechs Gründungsstaaten der EGKS", b:"Belgien\nNiederlande\nLuxemburg\nFrankreich\nDeutschland\nItalien"},
 {id:"se5-c04", f:"Vertiefung und Erweiterung: Was ist jeweils das Gegenstück?", b:"Vertiefung (mehr Zuständigkeiten): Desintegration\nErweiterung (mehr Mitglieder): Austritt\nBeispiel: Brexit"},
 {id:"se5-c05", f:"Europäisierung: Definition auf der Folie", b:"Rückwirkung europäischer Integration auf den Nationalstaat\nAbgrenzung: Integration baut Europa, Europäisierung verändert die Staaten\nBeispiel: Der Bundestag richtet einen EU-Ausschuss ein."},
 {id:"se5-c06", f:"Vier Merkmale der Mitgliedseuropäisierung", b:"Rolle: Produzent und Konsument\nRichtung: two-way street\nMechanismen: direkt bis indirekt\nErgebnis: stetiger Wandel"},
 {id:"se5-c07", f:"Uploading und Downloading", b:"Uploading: Ein Staat bringt eigene Modelle auf die EU-Ebene.\nDownloading: Der Staat setzt EU-Vorgaben um.\nBeispiel Uploading: Die EZB folgt dem Muster der Bundesbank.\nBeispiel Downloading: Ein Bundesgesetz setzt eine Richtlinie um."},
 {id:"se5-c08", f:"Art. 23 GG: Was regeln Absatz 2 und Absatz 4?", b:"Abs. 2: Bundestag und Länder wirken mit, die Regierung informiert früh und umfassend.\nAbs. 4: Der Bundesrat ist zu beteiligen, soweit er es auch im Inland wäre."},
 {id:"se5-c09", f:"Art. 12 EUV: vier Aufgaben nationaler Parlamente", b:"1. Entwürfe erhalten\n2. Subsidiarität überwachen\n3. Bei Vertragsänderungen mitwirken\n4. Mit anderen Parlamenten zusammenarbeiten"},
 {id:"se5-c10", f:"COSAC", b:"Was: Konferenz der EU-Ausschüsse der Parlamente\nSeit: 1989, zweimal im Jahr\nWozu: Kontakte und Subsidiarität\nGrenze: Beschlüsse sind unverbindlich"},
 {id:"se5-c11", f:"Büros in Brüssel: Bundestag und Länder", b:"Bundestag: beschlossen 2005, eröffnet 2007, „Horchposten“\nLänder: ab 1985, NRW 1986\nWozu: früh informiert sein, Netzwerke knüpfen"},
 {id:"se5-c12", f:"Länder in der EU: Sturm gegen Grünhage", b:"Sturm: in der Defensive, mehr Politikverflechtung\nGrünhage: umfassend beteiligt, eigene Instrumente\nLösung: weniger Selbstbestimmung, mehr Mitbestimmung"},
 {id:"se5-c13", f:"Fazit von Schwarz zur Europäisierung: drei Punkte", b:"1. Deutschland ist umfassend europäisiert.\n2. Bundestag und Landtage gelten oft als Verlierer.\n3. Leitbild: umfassende Parlamentarisierung der EU"},
 {id:"se5-c14", f:"Schimmelfennig: Warum ist „Hegemon“ der falsche Begriff?", b:"1. Er braucht ständig Zusätze wie „widerwillig“.\n2. Deutsche Macht ist je nach Feld verschieden.\n3. Oft ist unklar, ob Deutschland führen kann oder will."},
 {id:"se5-c15", f:"Liberaler Intergouvernementalismus: drei Schritte", b:"1. Interessen entstehen in der Gesellschaft.\n2. Regierungen verhandeln darüber.\n3. Verhandlungsmacht entscheidet.\nBeispiel: Autoindustrie drängt, Regierung vertritt sie in Brüssel, andere brauchen Deutschlands Ja."},
 {id:"se5-c16", f:"Vier Ziele deutscher Europapolitik (Schimmelfennig)", b:"1. Binnenmarkt vertiefen und erweitern\n2. Freier Welthandel\n3. Kleiner EU-Haushalt\n4. Stabile Währung ohne gemeinsame Haftung"},
 {id:"se5-c17", f:"Asymmetrische Interdependenz: Woher kommt Verhandlungsmacht?", b:"Geringe Verwundbarkeit: Ich komme eher allein zurecht.\nHohe Unverzichtbarkeit: Ohne mich geht es nicht.\nBeispiel: Eurobonds ohne Deutschland wären nutzlos."},
 {id:"se5-c18", f:"Status-quo-Macht: Wann bremst Deutschland, wann rettet es?", b:"Bremst: wenn andere mehr Integration wollen\nRettet: wenn die EU zu zerfallen droht\nGrund: Es profitiert vom jetzigen Zustand.\nBeispiel: Nein zu Eurobonds, Ja zum Corona-Fonds"},
 {id:"se5-c19", f:"„The German vote“", b:"Was: Deutschland enthält sich im Rat.\nUrsache: Streit zwischen Ministerien oder Koalitionspartnern\nFolge: weniger Einfluss trotz großer Macht"},
 {id:"se5-c20", f:"In welchen zwei Feldern ist Deutschlands Macht gering (Schimmelfennig)?", b:"Steuern: Niedrigsteuerländer blockieren mit Veto\nAsyl: seit 2015 selbst verwundbar"},
 {id:"se5-c21", f:"Reluctant hegemon (Bulmer/Paterson)", b:"Was: eine zögerliche Führungsmacht\nDafür: Eurokrise, eigene Regeln durchgesetzt\nDagegen: Flüchtlingsquoten 2015 gescheitert\nBremse: Streit im eigenen Land"},
 {id:"se5-c22", f:"Drei Phasen deutscher Europapolitik (Bulmer)", b:"Bis 1990: Musterknabe\nNach 1990: spricht offener von Interessen\nAb 2009: in die Führung gedrängt"},
 {id:"se5-c23", f:"Leitbild nach Schneider: Welche zwei Seiten?", b:"Ziel: Wohin soll Europa gehen?\nDeutung: Wie verstehen wir die Lage?\nBeispiel: „Vereinigte Staaten von Europa“"},
 {id:"se5-c24", f:"Leitbilder im Wandel: vier Stationen", b:"Ab 1950er: Vereinigte Staaten von Europa\n1990er: Subsidiarität, Staatenverbund\nEurokrise: Stabilitätsunion\nAb 2022: geopolitisches Europa"},
 {id:"se5-c25", f:"Ordoliberalismus", b:"Was: Der Staat setzt den Rahmen, darin herrscht Wettbewerb.\nDazu: stabile Preise, keine Kartelle\nIn der EU: Regeln für Schulden und Wettbewerb\nBeispiel: Der Schiedsrichter setzt Regeln durch, spielt aber nicht mit."},
 {id:"se5-c26", f:"Vier Stufen der Europäisierung (Radaelli)", b:"Retrenchment (−): Gegenreaktion\nInertia (0): keine Änderung\nAbsorption (+): Anpassung, Kern bleibt\nTransformation (++): grundlegender Wandel"},
 {id:"se5-c27", f:"Europäisierung von Policy, Polity und Politics: je ein Beispiel", b:"Policy: neue Umweltregeln\nPolity: EU-Ausschuss im Bundestag\nPolitics: neue Wege, Entscheidungen auszuhandeln"},
 {id:"se5-c28", f:"Goodness of fit", b:"Was: Wie gut passt die EU-Vorgabe zur nationalen Regel?\nFolge: Je schlechter, desto mehr Druck zur Anpassung\nGrenze: gilt nur bei klaren Vorgaben"},
 {id:"se5-c29", f:"Rudzio: Wer verliert durch die EU, wer behält Einfluss?", b:"Verlierer: Bundestag, Bundesrat, Landtage, Bundesbank, Verfassungsgericht\nBehält Einfluss: die Bundesregierung im Rat"},
 {id:"se5-c30", f:"Lissabon-Urteil 2009: Welche zwei Kontrollen?", b:"Ultra vires: Überschreitet die EU ihre Befugnisse?\nIdentität: Bleibt der Kern des Grundgesetzes gewahrt?"},
 {id:"se5-c31", f:"Wie viele deutsche Gesetze gehen auf die EU zurück?", b:"Herzog 2007: 84 % (umstritten)\nTöller: etwa 40 % der Gesetze des Bundestages\nMerke: Es kommt darauf an, was man zählt."},
 {id:"se5-c32", f:"EU-Haushalt 2028–2034: Wer will was (Stand Dezember 2026)?", b:"Kommission: knapp 2 Billionen Euro\nCosta: etwa 1,78 Billionen\nDeutschland: weniger, keine neuen gemeinsamen Schulden\nStand: auf Januar 2027 verschoben"}
];
Object.assign(CARD_CTX,{"se5-c01":"Folien 5–7","se5-c02":"Folien 5 und 9","se5-c03":"Folie 8","se5-c04":"Folien 12 und 13","se5-c05":"Folie 14","se5-c06":"Folie 14","se5-c08":"Folie 16","se5-c09":"Folie 17","se5-c10":"Folie 20","se5-c11":"Folien 18 und 19","se5-c12":"Folie 15","se5-c13":"Folie 21","se5-c14":"S. 540–542","se5-c15":"S. 542–544","se5-c16":"S. 544–546","se5-c17":"S. 544, 550","se5-c18":"S. 549–552","se5-c19":"S. 548","se5-c20":"S. 550 f.",
 "se5-c07":"Empfehlung · Axt u. a. 2007, S. 137 f.","se5-c21":"Empfehlung · Bulmer 2020, S. 159–161","se5-c22":"Empfehlung · Bulmer 2020, S. 151–160","se5-c23":"Empfehlung · Große Hüttmann 2024, S. 40 f.","se5-c24":"Empfehlung · Große Hüttmann 2024, S. 41–56","se5-c25":"Empfehlung · Große Hüttmann 2024, S. 49 f.","se5-c26":"Empfehlung · Axt u. a. 2007, S. 141","se5-c27":"Empfehlung · Axt u. a. 2007, S. 139 f.","se5-c28":"Empfehlung · Axt u. a. 2007, S. 142 f.","se5-c29":"Empfehlung · Rudzio 2019, S. 397 f.","se5-c30":"Empfehlung · Rudzio 2019, S. 404","se5-c31":"Empfehlung · Bulmer 2020, S. 162 f.","se5-c32":"Ergänzung · Fallwissen"});
Object.assign(CARD_INFO,{"se5-c18":"Schimmelfennig fasst das deutsche Muster in Krisen so zusammen: Hilfe erst, wenn der Bestand bedroht ist, und nur so viel wie nötig.",
 "se5-c31":"Rudzio nennt für Gesetze des Bundestages 31,5 bis 39,1 % (1998–2009). Zählt man direkt geltende Verordnungen und Urteile mit, kam die Bundesregierung auf etwa 80 % des geltenden Rechts (S. 389).",
 "se5-c32":"Stand 28.12.2026. Vor der Klausur prüfen."});

KREUZ.push(
 {id:"se5-x01", ch:105, stem:"Zu den Anfängen der Integration (Folien) gilt:", s:[
  ["Churchill nannte 1946 eine Partnerschaft von Frankreich und Deutschland als ersten Schritt.", true, "So in der Züricher Rede vom 19. September 1946."],
  ["Schuman wollte Europa mit einem einzigen großen Vertrag schaffen.", false, "Er setzte auf <b>konkrete, begrenzte</b> Schritte."],
  ["Die Gemeinsame Versammlung der EGKS konnte Gesetze beschließen.", false, "Sie hatte nur eine <b>beratende</b> Funktion."]]},
 {id:"se5-x02", ch:105, stem:"Zur Europäisierung (Folien) gilt:", s:[
  ["Europäisierung und Integration bedeuten dasselbe.", false, "Europäisierung ist die <b>Rückwirkung</b> der Integration auf den Staat."],
  ["Mitgliedstaaten sind Produzent und Konsument von Europäisierung.", true, "Darum two-way street."],
  ["Beschlüsse von COSAC sind für die Parlamente verbindlich.", false, "Sie sind <b>unverbindlich</b>."]]},
 {id:"se5-x03", ch:105, stem:"Nach Schimmelfennig (2024) gilt:", s:[
  ["Deutschland lässt sich mit einer allgemeinen Theorie erklären.", true, "Das meint er mit Normalisierung."],
  ["Deutschland lehnt teure Hilfen in Krisen grundsätzlich ab.", false, "Ist der Bestand der EU bedroht, <b>zahlt</b> es."],
  ["Verhandlungsmacht ist in allen Politikfeldern gleich.", false, "Sie hängt vom <b>Thema</b> ab, bei Steuern und Asyl ist sie gering."]]},
 {id:"se5-x04", ch:105, stem:"Zu Bulmer und Große Hüttmann gilt:", s:[
  ["Bulmer hält Deutschland in jedem Politikfeld für einen Hegemon.", false, "Er sieht höchstens einen <b>zögerlichen</b> Hegemon."],
  ["Leitbilder sind zugleich Zielvorstellung und Deutungsmuster.", true, "Diese Unterscheidung stammt von Heinrich Schneider."],
  ["Für Große Hüttmann hängen Ideen und Interessen zusammen.", true, "Schimmelfennig stellt dagegen die Interessen voran."]]},
 {id:"se5-x05", ch:105, stem:"Zu Axt u. a. und Rudzio gilt:", s:[
  ["Retrenchment bedeutet, dass ein Staat sich vollständig anpasst.", false, "Es ist eine <b>Gegenreaktion</b>."],
  ["Beitrittskandidaten gestalten EU-Regeln so stark mit wie Mitglieder.", false, "Sie übernehmen Regeln vor allem, darum <b>one-way street</b>."],
  ["Rudzio sieht die Bundesregierung als einziges Organ mit direkter Mitwirkung in der EU.", true, "Sie sitzt im Rat der EU."]]}
);
