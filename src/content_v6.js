/* ================= Vorlesung, Sitzung 6 (03.12.): Demokratische Legitimation =================
   Gastvortrag Dr. Janis Hülder. Kern: Folien 03.12. (44 Folien, Grafikfolien 7, 15, 16, 31, 33, 40 als Bild gelesen).
   Lektüre: Hülder (2026), Republik der Repräsentationslücken?, Portal für Politikwissenschaft (pw-portal.de, 26.06.2026), in Moodle „Hülder_25“.
   Folie 25 nennt Lammert 2016, das Literaturverzeichnis 2026: Es gilt 2016 (so auch der Artikel). IDs v6-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:6, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"261203 Repräsentation-Responsivität-kommunikative-Rückbindung", ok:true},
 {k:"Lektüre", t:"Hülder: Republik der Repräsentationslücken? (Link)", ok:true}], added:"2026-12-27"});
chOf(6).lit="Lektüre: Janis Hülder, „Republik der Repräsentationslücken?“ (Portal für Politikwissenschaft, 26.06.2026, in Moodle als Hülder_25).";

const FIG_HAUS=`<svg viewBox="0 0 360 200" role="img" aria-label="Haus der demokratischen Legitimation mit drei Säulen: Repräsentation, Responsivität, kommunikative Rückbindung" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <g style="fill:none;stroke:var(--accent);stroke-width:1.5"><path d="M10 72 180 10 350 72Z"/><rect x="18" y="82" width="98" height="88" rx="6"/><rect x="131" y="82" width="98" height="88" rx="6"/><rect x="244" y="82" width="98" height="88" rx="6"/><path d="M10 180H350"/></g>
  <g text-anchor="middle" style="fill:var(--ink)"><g style="font-weight:700"><text x="180" y="46">Demokratische</text><text x="180" y="61">Legitimation</text><text x="67" y="108">Repräsentation</text><text x="180" y="108">Responsivität</text><text x="293" y="104">kommunikative</text><text x="293" y="118">Rückbindung</text></g>
  <g style="fill:var(--muted);font-size:11px"><text x="67" y="138">wählen</text><text x="180" y="138">reagieren</text><text x="293" y="144">ansprechen</text></g></g>
</svg><p class="small muted" style="text-align:center;margin-top:0">Nach Folie 7. Die drei Verben sind eine Merkhilfe von Claude.</p>`;

LESSONS[6]=[
{id:"v6-1", t:"Das Haus der Legitimation: drei Säulen", html:`
<p>Leitfrage der Sitzung: Warum dürfen gewählte Politiker für alle entscheiden? Hülders Antwort: Sie müssen an die Bürger <b>rückgebunden</b> sein. Rückbindung ist die <b>Bedingung demokratischer Legitimation</b>.</p>
${FIG_HAUS}
<div class="merk"><b>Die drei Säulen</b><div class="mrows">
<div><span class="ml">Repräsentation</span><span>Gewählte handeln für das Volk. Grundlage sind Wahlen.</span></div>
<div><span class="ml">Responsivität</span><span>Sie nehmen Wünsche der Bürger auf und handeln danach, auch zwischen den Wahlen.</span></div>
<div><span class="ml">Kommunikative Rückbindung</span><span>Sie nehmen sprachlich direkt auf die Bürger Bezug.</span></div></div></div>
<h3>Warum drei und nicht nur die Wahl?</h3>
<p>Zwischen zwei Bundestagswahlen liegen etwa vier Jahre. Nach <b>Ismayr</b> genügt es nicht, nur alle paar Jahre Repräsentanten zu bestellen. Er versteht Repräsentation und Legitimation als <b>laufenden Prozess</b>.</p>
<p>Der frühere Minister <b>Wissing</b> sagt es praktisch: Wer regiert, muss seine Entscheidungen nachvollziehbar erklären.</p>
<p class="small muted">Für deinen GL-Unterricht: Eine Klassensprecherin wird gewählt (Repräsentation), hört auf die Klasse (Responsivität) und spricht mit ihr (Rückbindung). Fehlt eines davon, wird die Klasse unzufrieden.</p>`,
check:[
 {q:"Welche drei Säulen tragen laut Hülder die demokratische Legitimation?", o:["Repräsentation, Responsivität, kommunikative Rückbindung","Gesetzgebung, Regierung, unabhängige Rechtsprechung","Parteien, Verbände, öffentlich-rechtliche Medien"], a:0, ex:"Auf der Folie tragen sie als Säulen das Dach „Demokratische Legitimation“.",
  w:{1:"Das ist die Gewaltenteilung aus Sitzung 4.",2:"Das sind Vermittler zwischen Bürgern und Staat, nicht die drei Säulen."}},
 {q:"Warum reicht die Wahl allein nach Ismayr nicht aus?", o:["Weil Wahlen nur Parteien und keine Personen legitimieren","Weil Legitimation ein laufender Prozess ist","Weil Wahlergebnisse erst durch Gerichte gültig werden"], a:1, ex:"Positionen müssen ständig vermittelt, im Parlament ausgesprochen und berücksichtigt werden.",
  w:{0:"Mit der Erststimme werden auch Personen gewählt. Darum geht es Ismayr nicht.",2:"Eine Wahlprüfung ist möglich, ist aber nicht sein Argument."}},
 {q:"Eine Abgeordnete hört in der Sprechstunde Sorgen über Mieten und ändert deshalb einen Antrag. Welche Säule zeigt das vor allem?", o:["Repräsentation","Kommunikative Rückbindung","Responsivität"], a:2, ex:"Sie nimmt ein Anliegen auf und handelt entsprechend.",
  w:{0:"Repräsentation beginnt schon mit der Wahl, hier geht es um die Reaktion.",1:"Dafür müsste sie sich in ihrer Rede sprachlich auf die Bürger beziehen."}}
]},
{id:"v6-2", t:"Repräsentation: Wahl und freies Mandat", html:`
<p>In einer repräsentativen Demokratie entscheiden nicht alle, sondern wenige Gewählte. <b>Sarcinelli</b> nennt das den <b>„Exklusivitätsvorbehalt“</b>. Einfach gesagt: Das Entscheiden ist den Gewählten vorbehalten.</p>
<p>Hinnehmbar ist das nur, weil es <b>allgemeine und freie Wahlen</b> gibt. Bei der nächsten Wahl können die Bürger eine Mehrheit abwählen und Entscheidungen so <b>rückgängig machen lassen</b>.</p>
<h3>Artikel 38 GG</h3>
<ul><li>Fünf Wahlgrundsätze: <b>allgemein, unmittelbar, frei, gleich, geheim</b></li>
<li>Abgeordnete vertreten das <b>ganze Volk</b>, nicht nur ihre Wähler</li>
<li><b>Freies Mandat</b>: keine Weisungen, nur das eigene Gewissen</li></ul>
<h3>Besondere Stellung des Bundestages</h3>
<p>Nach <b>Schmidt</b> ist er das einzige Staatsorgan, das <b>unmittelbar</b> demokratisch legitimiert ist. Kanzler, Bundesrat und Verfassungsgericht sind es nur über Umwege.</p>
<div class="ergbox"><b>Ergänzung:</b> Das freie Mandat steht in Spannung zur Responsivität. Wer nur seinem Gewissen folgt, muss Bürgerwünsche nicht erfüllen. Er muss dann aber gut begründen, warum er anders entscheidet. Genau hier hilft die dritte Säule.</div>`,
check:[
 {q:"Was meint Sarcinelli mit „Exklusivitätsvorbehalt“?", o:["Nur bestimmte Berufe dürfen kandidieren","Nur die Regierung darf Gesetze einbringen","Nur die Gewählten entscheiden"], a:2, ex:"Akzeptabel ist das für ihn nur mit freien Wahlen, die eine Korrektur ermöglichen.",
  w:{0:"Kandidieren dürfen alle Wahlberechtigten, die volljährig sind.",1:"Auch Bundestag und Bundesrat haben das Initiativrecht."}},
 {q:"Wen vertreten Abgeordnete nach Artikel 38 GG?", o:["Das ganze Volk","Die eigenen Wähler","Den eigenen Landesverband"], a:0, ex:"Sie sind Vertreter des ganzen Volkes und an Weisungen nicht gebunden.",
  w:{1:"Politisch stehen sie ihnen nahe, rechtlich vertreten sie alle.",2:"Weisungen eines Landes gibt es nur im Bundesrat."}},
 {q:"Warum hebt Schmidt den Bundestag hervor?", o:["Er steht rechtlich über dem Verfassungsgericht","Er ist als einziges Staatsorgan unmittelbar legitimiert","Er bildet die Bevölkerung am genauesten ab"], a:1, ex:"Seine Abgeordneten wählt das Volk direkt.",
  w:{0:"Das Gericht kann Gesetze des Bundestages aufheben.",2:"Gerade das tut er nicht, siehe nächste Lektion."}}
]},
{id:"v6-3", t:"Muss der Bundestag ein Spiegelbild sein?", html:`
<p>Über dem Westportal des Reichstags steht „Dem deutschen Volke“. Drinnen sitzt aber eine andere Gesellschaft als draußen.</p>
<h3>Der 21. Bundestag in Zahlen (Folie 11)</h3>
<div class="merk"><b>630 Abgeordnete</b><div class="mrows">
<div><span class="ml">Frauen</span><span>204, also 32,4 %</span></div>
<div><span class="ml">Unter 30</span><span>32, also 5,1 % (Durchschnittsalter 47,1 Jahre)</span></div>
<div><span class="ml">Organisation, Recht, Verwaltung</span><span>459, also 72,9 %</span></div></div></div>
<p><b>Elsässer</b> ergänzt: Menschen mit <b>Arbeiterhintergrund</b> sind unterrepräsentiert, und es gibt immer mehr <b>Berufspolitiker</b>.</p>
<h3>Ist das ein Problem? Zwei Positionen</h3>
<ul><li><b>Ja, sagt Oschmann:</b> Wer sich nicht angemessen vertreten findet, für den ist es nur eine <b>„Demokratiesimulation“</b>.</li>
<li><b>Nicht unbedingt, sagt Schäuble:</b> Der Bundestag wird nie ein exaktes Spiegelbild sein. Man darf <b>Repräsentation</b> nicht mit <b>Repräsentativität</b> gleichsetzen.</li></ul>
<div class="merk"><b>Nicht verwechseln</b><div class="mrows">
<div><span class="ml">Repräsentation</span><span>für andere handeln</span></div>
<div><span class="ml">Repräsentativität</span><span>so zusammengesetzt sein wie die Bevölkerung</span></div></div></div>
<div class="litbox">${LIT("Hülder 2026")}<p>Hauptgrund für die Schieflage ist nach Marschall der Weg über die <b>Parteikarriere</b>, der bestimmte Gruppen bevorzugt. Mannewitz/Rudzio und Schmidt betonen: Eine Gruppe kann inhaltlich gut vertreten sein, auch wenn wenige von ihr im Parlament sitzen. Die Schieflage kann aber den politischen Stil prägen und es erschweren, sich mit dem Parlament zu identifizieren.</p></div>`,
check:[
 {q:"Was ist der Unterschied zwischen Repräsentation und Repräsentativität?", o:["Handeln für andere gegenüber gleicher Zusammensetzung","Handeln im Bundestag gegenüber Handeln im Bundesrat","Direkte Wahl gegenüber indirekter Wahl der Vertreter"], a:0, ex:"Schäuble warnt davor, beides gleichzusetzen.",
  w:{1:"Beide Begriffe sind nicht an ein bestimmtes Organ gebunden.",2:"Die Art der Wahl ist mit dem Begriffspaar nicht gemeint."}},
 {q:"Wie hoch ist der Frauenanteil im 21. Bundestag?", o:["Etwa 21 %","Etwa 32 %","Etwa 45 %"], a:1, ex:"204 von 630 Abgeordneten sind Frauen.",
  w:{0:"Zu niedrig. Es ist knapp ein Drittel.",2:"Zu hoch. Fast gleich viele Frauen und Männer sitzen dort nicht."}},
 {q:"Welche Position vertritt Oschmann?", o:["Abweichungen von der Bevölkerung sind normal und unbedenklich","Berufspolitiker vertreten die Bürger am besten","Wer nicht adäquat vertreten ist, erlebt nur eine Scheindemokratie"], a:2, ex:"Er spricht von einer „Demokratiesimulation“ für die nicht Vertretenen.",
  w:{0:"Das geht in Richtung Schäuble.",1:"Das behauptet auf den Folien niemand. Elsässer beschreibt nur, dass ihre Zahl zunimmt."}}
]},
{id:"v6-4", t:"Die systemische Lücke: wessen Stimme fehlt?", html:`
<p>Manche sind im Bundestag gar nicht durch eine gewählte Partei vertreten. Hülder nennt das die <b>systemische Lücke</b>. Sie besteht aus zwei Gruppen:</p>
<ol><li><b>Nichtwähler</b></li><li>Wähler von Parteien, die an der <b>Fünfprozenthürde</b> scheitern</li></ol>
<h3>Zwei Wahlen im Vergleich (Folien 15 und 16)</h3>
<table class="kvq"><tr><th colspan="2">Bundestagswahl 2025</th></tr>
<tr><td>Wahlbeteiligung</td><td>82,5 %, also 17,5 % Nichtwähler</td></tr>
<tr><td>Nicht im Bundestag</td><td>13,7 % der Zweitstimmen (FDP 4,3 und Sonstige 9,4)</td></tr>
<tr><td>Systemische Lücke</td><td><b>31,2 %</b></td></tr></table>
<table class="kvq"><tr><th colspan="2">Bundestagswahl 2013</th></tr>
<tr><td>Wahlbeteiligung</td><td>71,5 %, also 28,5 % Nichtwähler</td></tr>
<tr><td>Nicht im Bundestag</td><td>15,7 % der Zweitstimmen (FDP 4,8 und Sonstige 10,9)</td></tr>
<tr><td>Systemische Lücke</td><td><b>44,2 %</b></td></tr></table>
<p>Die Lücke wurde kleiner, vor allem weil 2025 deutlich mehr Menschen wählen gingen.</p>
<div class="ergbox"><b>Ergänzung, methodische Vorsicht:</b> Die Folie addiert zwei verschiedene Grundlagen: Nichtwähler als Anteil der <b>Wahlberechtigten</b> und verfallene Stimmen als Anteil der <b>gültigen Stimmen</b>. Rechnet man beides auf die Wahlberechtigten um, sind es grob 29 % (2025) und 40 % (2013). Der Trend bleibt gleich. Für die Klausur gelten die Zahlen der Folie.</div>
<div class="litbox">${LIT("Hülder 2026")}<p>2013 scheiterten FDP und AfD (4,7 %) nur knapp. Der damalige Bundestagspräsident Lammert räumte 2016 ein, dass sich manche im Parlament nicht hinreichend vertreten fühlen.</p></div>`,
check:[
 {q:"Woraus besteht die systemische Lücke?", o:["Nichtwähler und Wähler gescheiterter Parteien","Nichtwähler und Wähler der Oppositionsparteien","Ungültige Stimmen und Stimmen aus dem Ausland"], a:0, ex:"Beide Gruppen haben keine von ihnen gewählte Partei im Bundestag.",
  w:{1:"Oppositionswähler sind vertreten, ihre Partei regiert nur nicht mit.",2:"Diese Gruppen kommen in Hülders Rechnung nicht vor."}},
 {q:"Wie groß war die systemische Lücke 2025 laut Folie?", o:["17,5 %","44,2 %","31,2 %"], a:2, ex:"17,5 % Nichtwähler plus 13,7 % der Zweitstimmen.",
  w:{0:"Das sind nur die Nichtwähler.",1:"Das ist der Wert für 2013."}},
 {q:"Warum war die Lücke 2013 größer als 2025?", o:["Weil 2013 die Sperrklausel höher lag","Weil 2013 weniger Menschen wählten","Weil 2013 der Bundestag kleiner war"], a:1, ex:"Die Beteiligung lag bei 71,5 statt 82,5 %. Auch der Anteil gescheiterter Parteien war etwas höher.",
  w:{0:"Die Hürde lag beide Male bei fünf Prozent.",2:"Die Zahl der Sitze spielt für diese Rechnung keine Rolle."}}
]},
{id:"v6-5", t:"Responsivität: Hört die Politik zu?", html:`
<p>Das Wort kommt von „antworten“. <b>Responsiv</b> ist Politik, wenn sie Anliegen der Bürger aufnimmt und darauf reagiert.</p>
<div class="merk"><b>Drei Definitionen von den Folien</b><div class="mrows">
<div><span class="ml">Walter (1997)</span><span>Aufnahmebereitschaft für Wünsche der Repräsentierten <b>und</b> entsprechendes Handeln bei der Gesetzgebung</span></div>
<div><span class="ml">Rhomberg (2009)</span><span>Rückbindung <b>über den Wahlakt hinaus</b>, als ständige Rückkopplung</span></div>
<div><span class="ml">Elsässer, Hense, Schäfer (2017)</span><span>Im Ergebnis sollen Bevölkerungswille und politisches Handeln im <b>Einklang</b> stehen</span></div></div></div>
<p>Gemeinsam ist allen: Zuhören allein reicht nicht. Es muss sich im <b>Handeln</b> zeigen.</p>
<h3>Und wenn sich Wünsche widersprechen?</h3>
<p><b>Wissing</b> nennt als Ziel ein <b>tragfähiges Ergebnis</b>, mit dem die Bürger leben können. Das ist weniger als „jeder Wunsch wird erfüllt“.</p>
<div class="ergbox"><b>Ergänzung:</b> Responsivität ist nicht dasselbe wie Populismus oder Umfragepolitik. Politik kann Anliegen ernst nehmen und trotzdem anders entscheiden, etwa um Minderheiten zu schützen oder wegen langfristiger Folgen. Dann schuldet sie eine Begründung.</div>`,
check:[
 {q:"Was gehört nach Walter zur Responsivität?", o:["Nur die Sensibilität für Wünsche der Bürger","Sensibilität und passendes Handeln","Nur die Wiederwahl der Repräsentanten"], a:1, ex:"Sie verlangt Aufnahmebereitschaft und entsprechendes Handeln bei der Gesetzgebung.",
  w:{0:"Das ist nur die Hälfte der Definition.",2:"Die Wahl gehört zur Säule Repräsentation."}},
 {q:"Was fügt Responsivität der Repräsentation nach Rhomberg hinzu?", o:["Die Bindung der Abgeordneten an Weisungen","Den Ersatz von Wahlen durch Umfragen","Die Rückkopplung zwischen den Wahlen"], a:2, ex:"Interessen und Entscheidungen werden ständig aufeinander bezogen.",
  w:{0:"Das freie Mandat nach Artikel 38 GG bleibt bestehen.",1:"Wahlen bleiben die Grundlage, sie werden ergänzt."}},
 {q:"Welches Ziel nennt Wissing für Politiker?", o:["Ein tragfähiges Ergebnis","Die Erfüllung aller Wünsche","Die höchste Zustimmung in Umfragen"], a:0, ex:"Gemeint ist ein Ergebnis, mit dem die Bürger leben können.",
  w:{1:"Wünsche widersprechen sich oft, alle zugleich gehen nicht.",2:"Davon spricht er auf der Folie nicht."}}
]},
{id:"v6-6", t:"Wie responsiv ist der Bundestag wirklich?", html:`
<p>Die Forschung ist sich nicht einig. Für einen Essay ist das ein Geschenk, denn du kannst zwei Seiten gegenüberstellen.</p>
<p><b>Eher positiv</b></p>
<ul><li><b>Brettschneider (2002):</b> Der Bundestag ist responsiver, als oft behauptet wird.</li>
<li><b>Köhler (2010):</b> Die meisten Studien sehen eine relativ gute Übereinstimmung, zumindest mit den <b>eigenen Wählern</b>. Aber: Die Studien messen gegenüber <b>verschiedenen Gruppen</b>.</li></ul>
<p><b>Eher kritisch</b></p>
<ul><li><b>Elsässer, Hense, Schäfer (2017):</b> Was viele Menschen mit <b>geringem Einkommen</b> wollten, wurde von 1998 bis 2015 besonders selten umgesetzt.</li>
<li><b>Mau (2026):</b> Die Interessen der <b>Älteren</b> setzen sich immer stärker durch. Jüngere Jahrgänge sind kleiner und deshalb bei Wahlen weniger wichtig.</li>
<li><b>Lammert (2016):</b> Manche fühlen sich mit ihren Sorgen im Parlament nicht erkennbar vertreten.</li></ul>
<h3>Wie passt das zusammen?</h3>
<p>Entscheidend ist die Frage: <b>responsiv gegenüber wem?</b> Im Durchschnitt kann der Bundestag gut abschneiden und trotzdem bestimmte Gruppen benachteiligen. Man spricht dann von <b>ungleicher Responsivität</b>.</p>
<div class="ergbox"><b>Ergänzung:</b> Der Befund von Elsässer u. a. zeigt einen Zusammenhang. Warum die Wünsche Ärmerer seltener umgesetzt werden, ist damit noch nicht bewiesen. Mögliche Gründe sind geringere Wahlbeteiligung, die Herkunft der Abgeordneten oder der Einfluss von Verbänden.</div>`,
check:[
 {q:"Was fanden Elsässer, Hense und Schäfer heraus?", o:["Wünsche Ärmerer wurden besonders selten umgesetzt","Wünsche Jüngerer wurden besonders häufig umgesetzt","Wünsche aller Einkommensgruppen wurden gleich oft umgesetzt"], a:0, ex:"Untersucht wurden die Jahre 1998 bis 2015.",
  w:{1:"Zum Alter äußert sich Mau, und er sieht die Älteren im Vorteil.",2:"Gerade die Ungleichheit ist ihr Ergebnis."}},
 {q:"Warum kommen Studien zur Responsivität zu verschiedenen Ergebnissen?", o:["Sie untersuchen verschiedene Staaten","Sie nutzen verschiedene Wahlsysteme","Sie messen an verschiedenen Gruppen"], a:2, ex:"Darauf weist Köhler hin: Es kommt darauf an, wem gegenüber gemessen wird.",
  w:{0:"Die genannten Studien betreffen den Deutschen Bundestag.",1:"Das Wahlsystem ist nicht der Grund, den Köhler nennt."}},
 {q:"Wie begründet Mau den Vorteil der Älteren?", o:["Ältere Abgeordnete stimmen geschlossener ab","Jüngere Jahrgänge sind kleiner und zählen bei Wahlen weniger","Ältere sind häufiger Mitglied in Verbänden und Vereinen"], a:1, ex:"Deshalb neigt die Politik nach Mau dazu, die Generation 50 plus zu bevorzugen.",
  w:{0:"Er argumentiert mit den Wählern, nicht mit dem Verhalten der Abgeordneten.",2:"Das mag eine Rolle spielen, steht aber nicht auf der Folie."}}
]},
{id:"v6-7", t:"Kommunikative Rückbindung: das Volk ansprechen", html:`
<p>Das ist der Kern des Vortrags und Hülders eigenes Forschungsthema.</p>
<div class="merk"><b>Definition (Folie 31)</b>Kommunikative Rückbindung ist die <b>direkte sprachliche Bezugnahme</b> von Volksvertretern auf den <b>Souverän</b>, also auf Volk, Bürger oder Wähler.</div>
<h3>Warum gehört Reden zur Legitimation?</h3>
<ol><li>Demokratische Politik braucht <b>Zustimmung</b>.</li><li>Deshalb muss sie sich <b>begründen</b>.</li><li>Deshalb braucht sie <b>Kommunikation</b> (Sarcinelli 2011).</li></ol>
<p>Der Austausch läuft laut Ismayr überwiegend über <b>intermediäre Organisationen</b>, also Vermittler wie Parteien, Verbände und Medien.</p>
<h3>Die Rolle des Bundestages</h3>
<ul><li>Sarcinelli: zentrale <b>politische Kommunikationsagentur</b></li>
<li>Dreier: trägt die <b>Hauptlast</b> der formalen demokratischen Legitimation</li>
<li>Klein: <b>Plenardebatten sind Legitimationsdebatten</b></li></ul>
<h3>Zwei Richtungen (Hülder)</h3>
<div class="merk"><b>Abgeordnete ringen um Legitimation</b><div class="mrows">
<div><span class="ml">Sich legitimieren</span><span>„Wir handeln für das Volk.“ Beispiel: Adenauer stellt 1959 das Interesse des ganzen Volkes an die Spitze.</span></div>
<div><span class="ml">Andere delegitimieren</span><span>„Ihr handelt gegen das Volk.“ Beispiel: Westerwelle wirft der Regierung 2007 vor, den Bürgern viel zu nehmen und wenig zurückzugeben.</span></div></div></div>
<p class="small muted">Die Sätze in Anführungszeichen vor den Beispielen sind Kurzformen von Claude, keine Zitate.</p>`,
check:[
 {q:"Was ist kommunikative Rückbindung?", o:["Der Austausch zwischen Regierung und Fraktionen","Die direkte sprachliche Bezugnahme auf den Souverän","Die Berichterstattung der Medien über den Bundestag"], a:1, ex:"Souverän heißt hier: Volk, Bürger, Wähler.",
  w:{0:"Das ist Abstimmung innerhalb der Politik.",2:"Medien vermitteln, aber hier geht es darum, wie Volksvertreter selbst sprechen."}},
 {q:"Warum ist Demokratie nach Sarcinelli auf Kommunikation angewiesen?", o:["Weil Politik Zustimmung braucht und sich begründen muss","Weil das Grundgesetz öffentliche Reden im Wahlkreis vorschreibt","Weil Gesetze erst nach einer Fernsehdebatte in Kraft treten"], a:0, ex:"Zustimmungsabhängig heißt zugleich begründungspflichtig.",
  w:{1:"Eine solche Pflicht gibt es nicht.",2:"Gesetze treten nach der Verkündung in Kraft."}},
 {q:"Eine Rednerin sagt: „Diese Regierung hat die Bürger vergessen.“ Was tut sie nach Hülder?", o:["Sie legitimiert ihr eigenes Handeln","Sie handelt responsiv im engeren Sinn","Sie delegitimiert den Gegner"], a:2, ex:"Sie spricht dem Gegner die Rückbindung an die Bürger ab.",
  w:{0:"Dafür müsste sie sich selbst auf die Bürger berufen.",1:"Responsiv wäre erst das passende Handeln, etwa bei einem Gesetz."}}
]},
{id:"v6-8", t:"Vier Lücken, ein Fazit", html:`
<p>Im Text zur Sitzung fragt Hülder, ob Deutschland eine „Republik der Repräsentationslücken“ ist. Er unterscheidet vier Arten.</p>
<div class="litbox">${LIT("Hülder 2026")}<p><b>Vier Repräsentationslücken</b></p>
<ul><li><b>Demografisch:</b> Abgeordnete unterscheiden sich in Alter, Geschlecht und Beruf von der Bevölkerung.</li>
<li><b>Systemisch:</b> Nichtwähler und Wähler gescheiterter Parteien haben keine gewählte Partei im Parlament.</li>
<li><b>Inhaltlich:</b> Etablierte Parteien greifen ein Problem nicht auf. Neue Parteien nutzen das.</li>
<li><b>Kommunikativ:</b> Abgeordnete sprechen die Bürger zu selten direkt an.</li></ul>
<p><b>Beispiele für inhaltliche Lücken:</b> Grüne (Umwelt, 1980er), Republikaner und DVU (Asyl, 1990er), WASG (Soziales nach der Agenda 2010), Piraten (Digitales), AfD (Euro- und Flüchtlingskrise).</p>
<h3>Regierung und Opposition</h3>
<ul><li>Seit 1949 bindet sich die <b>Opposition</b> sprachlich häufiger zurück als die Regierung.</li>
<li>Mögliche Erklärung: Die Regierung ist schon durch ihre Wahlmehrheit gebunden. Die Opposition gleicht diesen Mangel sprachlich aus.</li>
<li>Höhepunkte lagen in den 1970er und 1980er Jahren. In der Berliner Republik ließ die Rückbindung nach.</li>
<li>Nach 2017 nutzte die AfD-Fraktion sie mit Abstand am stärksten. Hülder beschreibt das als <b>Befund</b>. Ob sie damit eine kommunikative Lücke geschlossen hat, formuliert er vorsichtig („möglicherweise“).</li></ul>
<p><b>Sein Schluss:</b> Es sei unverständlich, dass Regierungen die direkte Ansprache so wenig nutzen.</p></div>
<h3>Fazit des Vortrags</h3>
<p>Die drei Säulen bauen aufeinander auf:</p>
<ol><li>Wahlen schaffen <b>Repräsentation</b>, genügen aber nicht (Ismayr).</li>
<li>Dazu kommt <b>Responsivität</b>.</li>
<li>Sie wirkt nur, wenn die Bürger sie <b>wahrnehmen</b>. Deshalb muss sie <b>kommuniziert</b> werden (Brettschneider).</li></ol>
<p>Zum Ausblick erinnert Lammert daran, das Wahlrecht ernst zu nehmen, das „Königsrecht aller Demokraten“.</p>
<div class="ergbox"><b>Ergänzung:</b> Wer das Volk oft anspricht, handelt nicht automatisch responsiv. Reden kann Handeln ersetzen, und wer behauptet, allein für „das Volk“ zu sprechen, bestreitet anderen Demokraten die Legitimation. Das ist ein guter Einwand für deinen Essay.</div>`,
check:[
 {q:"Eine neue Partei wächst, weil die etablierten Parteien ein Thema meiden. Welche Lücke ist das?", o:["Die demografische Lücke","Die systemische Lücke","Die inhaltliche Lücke"], a:2, ex:"Hülders Beispiel sind unter anderem die Grünen mit der Umweltpolitik.",
  w:{0:"Dabei geht es um Alter, Geschlecht oder Beruf der Abgeordneten.",1:"Dabei geht es um Nichtwähler und die Fünfprozenthürde."}},
 {q:"Wer nutzt die kommunikative Rückbindung laut Hülder seit 1949 häufiger?", o:["Die Opposition","Die Regierungsfraktionen","Beide Seiten gleich oft"], a:0, ex:"Mögliche Erklärung: Sie gleicht aus, dass ihr die Bindung über die Wahlmehrheit fehlt.",
  w:{1:"Hülder kritisiert gerade, dass sie diese Möglichkeit wenig nutzen.",2:"Er findet einen deutlichen Unterschied."}},
 {q:"Warum muss Responsivität nach Brettschneider kommuniziert werden?", o:["Weil sie sonst rechtlich nicht wirksam wird","Weil sie nur legitimiert, wenn man sie wahrnimmt","Weil sie sonst die Fraktionsdisziplin schwächt"], a:1, ex:"So verbindet er die zweite mit der dritten Säule.",
  w:{0:"Es geht um Akzeptanz, nicht um Rechtswirkung.",2:"Von Fraktionsdisziplin ist hier keine Rede."}}
]}
];

CARDS[6]=[
 {id:"v6-c01", f:"Drei Säulen demokratischer Legitimation (Hülder)", b:"1. Repräsentation\n2. Responsivität\n3. Kommunikative Rückbindung"},
 {id:"v6-c02", f:"Warum genügt die Wahl allein nicht?", b:"Wer: Ismayr\nWarum: Legitimation ist ein laufender Prozess.\nFolge: ständiger Austausch zwischen Regierenden und Regierten"},
 {id:"v6-c03", f:"„Exklusivitätsvorbehalt“", b:"Wer: Sarcinelli\nWas: Entscheiden dürfen nur die Gewählten.\nBedingung: freie Wahlen, die eine Korrektur ermöglichen"},
 {id:"v6-c04", f:"Fünf Wahlgrundsätze (Art. 38 GG)", b:"1. Allgemein\n2. Unmittelbar\n3. Frei\n4. Gleich\n5. Geheim"},
 {id:"v6-c05", f:"Repräsentation und Repräsentativität", b:"Repräsentation: für andere handeln\nRepräsentativität: zusammengesetzt sein wie die Bevölkerung\nBeispiel: Ein Lehrer kann Schülerinteressen vertreten (Repräsentation), ohne selbst Schüler zu sein."},
 {id:"v6-c06", f:"Der 21. Bundestag: Frauen, Jüngere, Berufe", b:"Frauen: 32,4 %\nUnter 30: 5,1 %\nOrganisation, Recht, Verwaltung: 72,9 %"},
 {id:"v6-c07", f:"Elsässer: Wie haben sich die Parlamente verändert?", b:"Weniger: Menschen mit Arbeiterhintergrund sind unterrepräsentiert\nMehr: Berufspolitiker mit kaum Berufserfahrung außerhalb der Politik"},
 {id:"v6-c08", f:"Muss der Bundestag ein Spiegelbild sein? Oschmann und Schäuble", b:"Oschmann: Ohne angemessene Vertretung ist es „Demokratiesimulation“.\nSchäuble: Ein exaktes Spiegelbild gibt es nie."},
 {id:"v6-c09", f:"Systemische Lücke", b:"Was: Wähler ohne gewählte Partei im Bundestag\nWer: Nichtwähler und Wähler gescheiterter Parteien\nBeispiel im Text: FDP 2025 mit 4,3 %"},
 {id:"v6-c10", f:"Systemische Lücke: 2013 und 2025", b:"2013: 44,2 % (Wahlbeteiligung 71,5 %)\n2025: 31,2 % (Wahlbeteiligung 82,5 %)"},
 {id:"v6-c11", f:"Responsivität", b:"Was: Politik nimmt Anliegen der Bürger auf und handelt danach.\nWann: auch zwischen den Wahlen\nBeispiel: Nach Elternprotesten ändert der Stadtrat den Schulbusplan."},
 {id:"v6-c12", f:"Walter (1997): zwei Teile der Responsivität", b:"1. Aufnahmebereitschaft für Wünsche der Bürger\n2. Entsprechendes Handeln bei der Gesetzgebung"},
 {id:"v6-c13", f:"Welche zwei Studien sehen den Bundestag eher responsiv?", b:"Brettschneider (2002): responsiver als oft behauptet\nKöhler (2010): relativ gute Übereinstimmung, zumindest mit den eigenen Wählern"},
 {id:"v6-c14", f:"Elsässer, Hense, Schäfer (2017): Befund", b:"Was: Wünsche von Menschen mit geringem Einkommen wurden besonders selten umgesetzt.\nWann: 1998 bis 2015\nBegriff: ungleiche Responsivität"},
 {id:"v6-c15", f:"Mau: Warum setzen sich Ältere stärker durch?", b:"Ursache: Jüngere Jahrgänge sind kleiner.\nFolge: Sie zählen bei Wahlen weniger.\nErgebnis: Politik bevorzugt die Generation 50 plus."},
 {id:"v6-c16", f:"Kommunikative Rückbindung", b:"Wer: Hülder\nWas: Volksvertreter nehmen sprachlich direkt auf den Souverän Bezug.\nBeispiel im Text: Adenauer beruft sich 1959 auf das Interesse des ganzen Volkes."},
 {id:"v6-c17", f:"Sarcinelli: Warum braucht Demokratie Kommunikation?", b:"1. Politik braucht Zustimmung.\n2. Also muss sie sich begründen.\n3. Also muss sie kommunizieren."},
 {id:"v6-c18", f:"Intermediäre Organisationen", b:"Was: Vermittler zwischen Bürgern und Staat\nWer: vor allem Parteien, Verbände, Medien\nWozu: bündeln und artikulieren Meinungen"},
 {id:"v6-c19", f:"„Plenardebatten sind Legitimationsdebatten“", b:"Wer: Klein (2016)\nWas: Im Plenum rechtfertigt Politik öffentlich ihr Handeln."},
 {id:"v6-c20", f:"Legitimieren und delegitimieren im Bundestag (Hülder)", b:"Legitimieren: sich selbst auf das Volk berufen\nDelegitimieren: dem Gegner die Bindung ans Volk absprechen\nBeispiel im Text: Adenauer (legitimieren), Westerwelle (delegitimieren)"},
 {id:"v6-c21", f:"Vier Repräsentationslücken (Hülder)", b:"1. Demografisch\n2. Systemisch\n3. Inhaltlich\n4. Kommunikativ"},
 {id:"v6-c22", f:"Inhaltliche Repräsentationslücke", b:"Was: Etablierte Parteien greifen ein Problem nicht auf.\nFolge: Neue Parteien bekommen eine Chance.\nBeispiel im Text: Grüne (Umwelt), Piraten (Digitales)"},
 {id:"v6-c23", f:"Warum bindet sich die Opposition sprachlich häufiger zurück?", b:"Regierung: durch die Wahlmehrheit schon gebunden\nOpposition: gleicht das Fehlen dieser Bindung sprachlich aus\nHinweis: Hülder nennt das nur eine mögliche Erklärung."},
 {id:"v6-c24", f:"Brettschneider: Wann stärkt Responsivität die Legitimation?", b:"Bedingung: Die Bürger müssen sie wahrnehmen.\nFolge: Sie muss kommuniziert werden."}
];
Object.assign(CARD_CTX,{"v6-c01":"Grundmodell","v6-c02":"Warum nicht nur wählen?","v6-c03":"Fachbegriff","v6-c04":"Grundgesetz","v6-c05":"Leicht zu verwechseln","v6-c06":"Bundestag in Zahlen","v6-c07":"Zusammensetzung","v6-c08":"Zwei Positionen","v6-c09":"Repräsentationslücke","v6-c10":"Zwei Wahlen im Vergleich","v6-c11":"Grundbegriff","v6-c12":"Definition","v6-c13":"Befunde","v6-c14":"Befunde","v6-c15":"Befunde","v6-c16":"Grundbegriff","v6-c17":"Begründung","v6-c18":"Vermittler","v6-c19":"Bundestag","v6-c20":"Zwei Richtungen","v6-c21":"Überblick","v6-c22":"Repräsentationslücke","v6-c23":"Regierung und Opposition","v6-c24":"Zusammenhang"});

KREUZ.push(
 {id:"v6-x01", ch:6, stem:"Zur demokratischen Legitimation gilt:", s:[
  ["Nach Ismayr genügen regelmäßige Wahlen für die Legitimation staatlichen Handelns.", false, "Er sagt das Gegenteil: Es braucht <b>laufenden</b> kommunikativen Austausch."],
  ["Der Bundestag ist als einziges Staatsorgan unmittelbar demokratisch legitimiert.", true, "So Schmidt. Die anderen Organe werden nicht direkt gewählt."],
  ["Responsivität ersetzt in Hülders Modell die Repräsentation.", false, "Sie <b>ergänzt</b> sie. Alle drei Säulen tragen das Dach."]]},
 {id:"v6-x02", ch:6, stem:"Zur Zusammensetzung des 21. Bundestages gilt:", s:[
  ["Knapp ein Drittel der Abgeordneten sind Frauen.", true, "204 von 630, also 32,4 %."],
  ["Etwa ein Fünftel der Abgeordneten ist jünger als 30 Jahre.", false, "Es sind nur <b>5,1 %</b>."],
  ["Fast drei Viertel kommen aus Organisation, Recht und Verwaltung.", true, "459 Abgeordnete, also 72,9 %."]]},
 {id:"v6-x03", ch:6, stem:"Zur systemischen Lücke gilt:", s:[
  ["Sie umfasst auch die Wähler der Oppositionsparteien im Bundestag.", false, "Diese sind vertreten. Es geht um <b>Nichtwähler</b> und <b>gescheiterte Parteien</b>."],
  ["Sie war 2025 kleiner als 2013.", true, "31,2 statt 44,2 %."],
  ["Eine höhere Wahlbeteiligung verkleinert sie.", true, "Vorausgesetzt, die zusätzlichen Stimmen gehen nicht alle an Parteien, die an der Hürde scheitern."]]},
 {id:"v6-x04", ch:6, stem:"Zur Responsivität gilt:", s:[
  ["Nach Köhler hängt das Ergebnis davon ab, gegenüber welcher Gruppe man misst.", true, "Deshalb widersprechen sich manche Studien nur scheinbar."],
  ["Wünsche von Menschen mit geringem Einkommen wurden besonders häufig umgesetzt.", false, "Besonders <b>selten</b>, so Elsässer, Hense und Schäfer für 1998 bis 2015."],
  ["Nach Mau setzen sich die Interessen der Jüngeren immer stärker durch.", false, "Es sind die <b>Älteren</b>."]]},
 {id:"v6-x05", ch:6, stem:"Zur kommunikativen Rückbindung gilt:", s:[
  ["Sie dient auch dazu, politische Gegner zu delegitimieren.", true, "Man spricht ihnen die Bindung an Volk, Bürger oder Wähler ab."],
  ["Regierungsfraktionen nutzen sie seit 1949 häufiger als die Opposition.", false, "Umgekehrt: Die <b>Opposition</b> nutzt sie häufiger."],
  ["Sie hat laut Hülder in der Berliner Republik ihren Höhepunkt erreicht.", false, "Höhepunkte waren die <b>1970er und 1980er</b> Jahre, danach ließ sie nach."]]}
);
