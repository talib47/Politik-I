/* ================= Vorlesung, Sitzung 3 (12.11.): Mehrebenensystem Europäische Union =================
   Gastvortrag Dr. Alexander Hoppe, keine Folien in Moodle (Stand 27.12.2026). Kern sind deshalb die beiden Texte der Sitzung (unmarkiert, mit Seiten):
   Grotz/Schroeder (2021) Kap. 3, S. 51–75, und Schmidt (2022) Kap. VIII, S. 92–101.
   Achtung: Moodle nennt bei Schmidt „Kapitel VII“. In der 5. Auflage ist VII das Bundesverfassungsgericht, die EU steht in VIII.
   Darüber hinaus und neuere Zahlen: erg/ergbox. IDs v3-… nie umbenennen. Umfang wie Sitzung 2. */
UPLOADS.push({c:"vl", ch:3, known:true, src:"Moodle-Screenshot (27.12.), keine Folien (Gastvortrag)", items:[
 {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 3", ok:true}, {k:"Lektüre", t:"Schmidt 2022, Kap. VIII", ok:true}], added:"2026-12-27"});
chOf(3).lit="Gastvortrag ohne Folien. Grundlage: Grotz/Schroeder (2021, Kap. 3) und Schmidt (2022, Kap. VIII). Moodle nennt bei Schmidt Kapitel VII, gemeint ist das EU-Kapitel VIII.";

const FIG_EU=`<svg viewBox="0 0 360 292" role="img" aria-label="Gesetzgebung der EU: Die Kommission schlägt vor, Rat und Parlament entscheiden gemeinsam" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <defs><marker id="euA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" style="fill:var(--muted)"/></marker></defs>
  <g style="fill:none;stroke:var(--accent);stroke-width:1.4"><rect x="100" y="8" width="160" height="40" rx="8"/><rect x="100" y="78" width="160" height="40" rx="8"/><rect x="14" y="152" width="150" height="46" rx="8"/><rect x="196" y="152" width="150" height="46" rx="8"/></g>
  <g text-anchor="middle" style="fill:var(--ink)"><g style="font-weight:700"><text x="180" y="25">Europäischer Rat</text><text x="180" y="95">Kommission</text><text x="89" y="171">Rat (Ministerrat)</text><text x="271" y="171">Parlament</text></g>
  <g style="fill:var(--muted);font-size:11px"><text x="180" y="40">gibt Ziele vor</text><text x="180" y="110">schlägt Gesetze vor</text><text x="89" y="187">vertritt die Staaten</text><text x="271" y="187">vertritt die Bürger</text><text x="180" y="222">entscheiden gemeinsam</text></g></g>
  <g style="stroke:var(--muted);stroke-width:1.3;fill:none" marker-end="url(#euA)"><path d="M180 48V76" marker-end="url(#euA)"/><path d="M145 118 98 150" marker-end="url(#euA)"/><path d="M215 118 262 150" marker-end="url(#euA)"/><path d="M89 262V200" marker-end="url(#euA)"/><path d="M271 262V200" marker-end="url(#euA)"/></g>
  <g text-anchor="middle" style="fill:var(--muted)"><text x="89" y="278">nationale Regierungen</text><text x="271" y="278">Europawahl</text></g>
</svg><p class="small muted" style="text-align:center;margin-top:0">Vereinfacht nach Grotz/Schroeder 2021, S. 67.</p>`;

LESSONS[3]=[
{id:"v3-1", t:"Was ist die EU? Kein Staat, aber mehr als ein Bund", html:`
<p class="small muted">Zu dieser Sitzung gibt es keine Folien. Grundlage sind Grotz/Schroeder (Kap. 3) und Schmidt (Kap. VIII).</p>
<p>Die EU passt in keine übliche Schublade. Schmidt (S. 92 f.) zeigt das an zwei Vergleichen:</p>
<ul><li><b>Kein Staat:</b> Sie hat kein militärisches oder polizeiliches Gewaltmonopol, darf keine Steuern erheben und hat keinen eigenen Verwaltungsunterbau.</li>
<li><b>Mehr als ein Staatenbund (Konföderation):</b> Ihr Recht und ihre Geldpolitik binden die Mitglieder.</li></ul>
<p>Das Bundesverfassungsgericht hat dafür ein eigenes Wort erfunden: <b>Staatenverbund</b>.</p>
<h3>Zwei Prinzipien</h3>
<div class="merk"><b>Wer entscheidet?</b><div class="mrows">
<div><span class="ml">supranational</span><span>Überstaatliche Organe entscheiden verbindlich für alle. Beispiel: Kommission, Parlament, Gerichtshof.</span></div>
<div><span class="ml">intergouvernemental</span><span>Die Regierungen der Staaten verhandeln und entscheiden miteinander. Beispiel: Europäischer Rat.</span></div></div></div>
<p>Die EU verbindet beide. Deshalb spricht man von einem <b>Mehrebenensystem</b>: Politik entsteht im Zusammenspiel von EU, Bund, Ländern und Kommunen.</p>
<h3>Warum das für Deutschland wichtig ist</h3>
<p>Grotz/Schroeder nennen das deutsche System ein <b>„europäisiertes Regierungssystem“</b> (S. 51). Wer nur Berlin betrachtet, versteht die deutsche Innenpolitik nicht vollständig.</p>
<p class="small muted">Für deinen GL-Unterricht: Schulregel, Klassenregel, Tischregel. Je nach Thema entscheidet eine andere Ebene, und die obere bindet die untere.</p>`,
check:[
 {q:"Wie nennt das Bundesverfassungsgericht die EU?", o:["Föderaler Bundesstaat","Staatenverbund","Lockerer Staatenbund"], a:1, ex:"Das Wort soll zeigen, dass die EU zwischen Bundesstaat und Konföderation liegt.",
  w:{0:"Dafür fehlen ihr Gewaltmonopol, Steuerhoheit und Verwaltungsunterbau.",2:"Ein Staatenbund wäre lockerer. EU-Recht bindet die Mitglieder unmittelbar."}},
 {q:"Welche Entscheidung ist intergouvernemental?", o:["Der Gerichtshof legt EU-Recht für alle verbindlich aus","Die Kommission geht gegen verbotene Beihilfen vor","Die Staats- und Regierungschefs einigen sich im Europäischen Rat"], a:2, ex:"Intergouvernemental heißt: zwischen Regierungen.",
  w:{0:"Der Gerichtshof ist ein supranationales Organ.",1:"Die Kommission handelt supranational, im Interesse der ganzen Union."}},
 {q:"Welche Befugnis fehlt der EU im Vergleich zu einem Staat?", o:["Das Recht, Steuern zu erheben","Das Recht, verbindliche Gesetze zu erlassen","Das Recht, eine eigene Geldpolitik zu machen"], a:0, ex:"Auch Sozialabgaben kann sie nicht erheben (Schmidt, S. 92).",
  w:{1:"Verordnungen gelten unmittelbar in allen Mitgliedstaaten.",2:"Die Europäische Zentralbank macht die Geldpolitik für die Euro-Staaten."}}
]},
{id:"v3-2", t:"Wie die EU wuchs: Vertiefung und Erweiterung", html:`
<p>Die EU wurde nicht an einem Tag gegründet. Sie entstand Schritt für Schritt in zwei Richtungen (Grotz/Schroeder, S. 52):</p>
<div class="merk"><b>Zwei Richtungen der Integration</b><div class="mrows">
<div><span class="ml">Vertiefung</span><span>Die europäische Ebene bekommt mehr Zuständigkeiten.</span></div>
<div><span class="ml">Erweiterung</span><span>Mehr Staaten treten bei.</span></div></div></div>
<p>Das Motiv nach 1945: <b>Frieden</b> und <b>Wohlstand</b> durch Verflechtung.</p>
<h3>Vertiefung in sechs Schritten</h3>
<table class="kvq"><tr><th colspan="2">Die wichtigsten Verträge</th></tr>
<tr><td>1951 EGKS</td><td>Kohle und Stahl unter gemeinsamer Aufsicht, Idee von Schuman und Monnet, sechs Gründerstaaten</td></tr>
<tr><td>1957 Römische Verträge</td><td>EWG und Euratom, Ziel: gemeinsamer Markt</td></tr>
<tr><td>Mitte der 1980er: Einheitliche Europäische Akte</td><td>Vollendung des Binnenmarkts</td></tr>
<tr><td>1992 Maastricht</td><td>Gründung der EU, Weg zum Euro</td></tr>
<tr><td>2005 Verfassungsvertrag</td><td>gescheitert an Referenden in Frankreich und den Niederlanden</td></tr>
<tr><td>2009 Lissabon</td><td>bis heute gültige Grundlage, stärkt das Parlament</td></tr></table>
<p>Die <b>Methode Monnet</b> ließ das Endziel offen und setzte auf kleine Schritte, wo immer sich die Staaten einig wurden.</p>
<h3>Erweiterung</h3>
<p>Aus 6 Staaten wurden bis 2013 insgesamt <b>28</b>. Die größte Runde war die Osterweiterung mit zehn Ländern im Jahr <b>2004</b>. Seit dem <b>Brexit</b> (31. Januar 2020) sind es <b>27</b>.</p>
<p>Wer beitreten will, muss die <b>Kopenhagener Kriterien</b> (1993) erfüllen: Demokratie und Rechtsstaat, funktionierende Marktwirtschaft, Übernahme des gesamten EU-Rechts (<b>acquis communautaire</b>).</p>
<div class="ergbox"><b>Ergänzung:</b> Der Text ist von 2021. Seither haben unter anderem die Ukraine, Moldau und Bosnien-Herzegowina den Kandidatenstatus bekommen. Den Euro nutzen seit Januar 2026 21 Staaten, im Buch sind es 19.</div>`,
check:[
 {q:"Was bedeutet „Vertiefung“ der Integration?", o:["Mehr Zuständigkeiten für die europäische Ebene","Mehr Mitgliedstaaten in der Gemeinschaft","Mehr Volksabstimmungen über europäische Verträge"], a:0, ex:"Beispiel: Mit Maastricht kam die gemeinsame Währung.",
  w:{1:"Das ist die Erweiterung.",2:"Referenden gab es nur vereinzelt, und sie sind nicht mit Vertiefung gemeint."}},
 {q:"Welcher Vertrag ist bis heute die gültige Grundlage der EU?", o:["Der Vertrag von Maastricht","Der Verfassungsvertrag von 2004","Der Vertrag von Lissabon"], a:2, ex:"Er trat am 1. Dezember 2009 in Kraft und übernahm viele Inhalte des gescheiterten Verfassungsvertrags.",
  w:{0:"Maastricht gründete 1992 die EU, wurde aber mehrfach überarbeitet.",1:"Er scheiterte 2005 an Referenden in Frankreich und den Niederlanden."}},
 {q:"Welche Bedingung gehört zu den Kopenhagener Kriterien?", o:["Einführung des Euro vor dem Beitritt","Demokratische und rechtsstaatliche Ordnung","Mitgliedschaft in der NATO"], a:1, ex:"Dazu kommen Marktwirtschaft und die Übernahme des gesamten EU-Rechts.",
  w:{0:"Der Euro kommt erst später und hat eigene Bedingungen, die Konvergenzkriterien.",2:"Die NATO ist ein Militärbündnis und keine Beitrittsbedingung."}}
]},
{id:"v3-3", t:"Europarecht: was in Deutschland gilt", html:`
<p>EU-Recht steht über nationalem Recht, ähnlich wie Bundesrecht über Landesrecht (Grotz/Schroeder, S. 52). Man unterscheidet zwei Stufen.</p>
<table class="kvq"><tr><th>Primärrecht</th><th>Sekundärrecht</th></tr>
<tr><td>die Verträge: EUV, AEUV, Grundrechtecharta</td><td>was die EU-Organe auf dieser Grundlage beschließen</td></tr>
<tr><td>wirkt wie eine Verfassung</td><td>wirkt wie einfache Gesetze</td></tr>
<tr><td>Änderung nur einstimmig durch alle Mitgliedstaaten</td><td>meist gemeinsam durch Rat und Parlament</td></tr></table>
<h3>Vier Formen des Sekundärrechts</h3>
<div class="merk"><b>Was bindet wie?</b><div class="mrows">
<div><span class="ml">Verordnung</span><span>gilt sofort und überall</span></div>
<div><span class="ml">Richtlinie</span><span>gibt ein Ziel vor, muss erst in nationales Recht umgesetzt werden</span></div>
<div><span class="ml">Beschluss</span><span>verbindlich für den Einzelfall</span></div>
<div><span class="ml">Empfehlung, Stellungnahme</span><span>nicht verbindlich</span></div></div></div>
<h3>Begrenzte Einzelermächtigung</h3>
<p>Die EU darf nur tun, was ihr die Verträge ausdrücklich erlauben. Sie kann sich <b>nicht selbst</b> neue Aufgaben geben. Das unterscheidet sie von einem Staat.</p>
<h3>Zuständigkeiten</h3>
<ul><li><b>Ausschließlich</b> (nur die EU): Zollunion, Wettbewerb, Währung der Euro-Länder, Außenhandel</li>
<li><b>Geteilt</b> (EU und Staaten): etwa Binnenmarkt, Landwirtschaft, Umwelt, Verbraucherschutz, Verkehr</li>
<li><b>Unterstützend:</b> etwa Kultur, Tourismus, Bildung, Jugend und Sport</li></ul>
<p>Hält sich ein Staat nicht daran, kann die Kommission ein <b>Vertragsverletzungsverfahren</b> vor dem Gerichtshof einleiten. Beispiel: 2020 verschärfte Deutschland seine Düngeregeln, weil sonst hohe Strafzahlungen drohten (S. 70).</p>`,
check:[
 {q:"Worin unterscheiden sich Verordnung und Richtlinie?", o:["Die Verordnung ist unverbindlich, die Richtlinie verbindlich","Die Verordnung gilt sofort, die Richtlinie muss erst umgesetzt werden","Die Verordnung kommt vom Rat, die Richtlinie vom Parlament"], a:1, ex:"Eselsbrücke: Die Richtlinie gibt nur die Richtung vor.",
  w:{0:"Beide sind verbindlich. Unverbindlich sind Empfehlungen und Stellungnahmen.",2:"Über beide entscheiden in der Regel Rat und Parlament gemeinsam."}},
 {q:"Was besagt das Prinzip der begrenzten Einzelermächtigung?", o:["Jeder Staat darf EU-Gesetze einzeln ablehnen","Nur einzelne Kommissare dürfen Gesetze vorschlagen","Die EU darf nur tun, was ihr die Verträge zuweisen"], a:2, ex:"Neue Aufgaben gibt es nur, wenn alle Mitgliedstaaten die Verträge ändern.",
  w:{0:"Gültiges EU-Recht bindet alle, auch überstimmte Staaten.",1:"Das Initiativrecht liegt bei der Kommission als Ganzer, das Prinzip meint aber die Zuständigkeiten der EU."}},
 {q:"In welchem Bereich darf nur die EU Recht setzen?", o:["Zollunion","Umweltschutz","Bildung"], a:0, ex:"Auch Wettbewerb, Außenhandel und die Währung der Euro-Länder gehören zur ausschließlichen Zuständigkeit.",
  w:{1:"Umwelt ist eine geteilte Zuständigkeit.",2:"In der Bildung darf die EU nur unterstützen."}}
]},
{id:"v3-4", t:"Die Organe: Wer macht was?", html:`
<p>Fünf Organe solltest du sicher unterscheiden können. Drei davon machen die Gesetze.</p>
${FIG_EU}
<table class="kvq"><tr><th colspan="2">Die fünf wichtigsten Organe</th></tr>
<tr><td><b>Europäischer Rat</b></td><td>Staats- und Regierungschefs. Gibt Impulse und Ziele vor, macht <b>keine</b> Gesetze.</td></tr>
<tr><td><b>Rat der EU (Ministerrat)</b></td><td>Fachminister der Mitgliedstaaten. Entscheidet über Gesetze, meist zusammen mit dem Parlament.</td></tr>
<tr><td><b>Europäisches Parlament</b></td><td>Einziges direkt gewähltes Organ. Entscheidet über Gesetze und Haushalt mit, kontrolliert die Kommission.</td></tr>
<tr><td><b>Europäische Kommission</b></td><td>Exekutive, ein Mitglied je Staat. Hat als einziges Organ das <b>Initiativrecht</b> und überwacht das EU-Recht.</td></tr>
<tr><td><b>Gerichtshof (EuGH)</b></td><td>Legt EU-Recht verbindlich aus, ein Richter je Staat.</td></tr></table>
<p>Dazu kommen die <b>Europäische Zentralbank</b> (Preisstabilität des Euro) und der <b>Rechnungshof</b>.</p>
<h3>Achtung, Verwechslungsgefahr</h3>
<ul><li><b>Europäischer Rat</b>: die Chefs. <b>Rat der EU</b>: die Minister.</li>
<li><b>Europarat</b>: gehört <b>nicht</b> zur EU. Er ist eine eigene Organisation von 1949.</li></ul>
<h3>Doppelte Mehrheit im Rat</h3>
<p>Der Rat entscheidet meist mit <b>qualifizierter Mehrheit</b>: <b>55 % der Staaten</b>, die zusammen <b>65 % der Bevölkerung</b> vertreten. Für eine Sperrminorität braucht es mindestens vier Staaten (S. 61). So zählen Staaten und Menschen.</p>
<p class="small muted">Die Organe kommen im Seminar von Dr. Schwarz in Block VI noch einmal ausführlicher dran.</p>`,
check:[
 {q:"Welches Organ darf in der EU Gesetze vorschlagen?", o:["Das Europäische Parlament","Der Europäische Rat","Die Europäische Kommission"], a:2, ex:"Sie hat als einziges Organ das Initiativrecht. Das Parlament kann sie nur dazu auffordern.",
  w:{0:"Genau das fehlt dem Parlament und gilt als Schwäche.",1:"Er gibt Ziele vor, wird aber nicht gesetzgeberisch tätig."}},
 {q:"Wer sitzt im Rat der EU (Ministerrat)?", o:["Fachminister der nationalen Regierungen","Staats- und Regierungschefs der Mitgliedstaaten","Direkt gewählte Abgeordnete"], a:0, ex:"Je nach Thema tagen andere Minister, etwa für Umwelt oder Finanzen.",
  w:{1:"Die sitzen im Europäischen Rat.",2:"Die sitzen im Europäischen Parlament."}},
 {q:"Wann ist die doppelte Mehrheit im Rat erreicht?", o:["Bei zwei Dritteln der Staaten und der Hälfte der Bevölkerung","Bei 55 % der Staaten mit 65 % der Bevölkerung","Bei Mehrheiten im Rat und im Europäischen Rat"], a:1, ex:"Damit können weder viele kleine noch wenige große Staaten allein entscheiden.",
  w:{0:"Die Werte stimmen nicht.",2:"„Doppelt“ bezieht sich auf Staaten und Bevölkerung, nicht auf zwei Organe."}}
]},
{id:"v3-5", t:"Wie demokratisch ist die EU?", html:`
<p>Das ist die wichtigste Streitfrage der Sitzung. Je mehr in Brüssel entschieden wird, desto weniger reicht es, dass die Ergebnisse gut sind (<b>Output-Legitimation</b>). Es braucht auch Beteiligung (<b>Input-Legitimation</b>).</p>
<h3>Zwei Quellen der Legitimation</h3>
<p>In der EU gibt es laut Kielmansegg <b>„zwei Volkssouveränitäten“</b> (Grotz/Schroeder, S. 60):</p>
<ul><li>die der <b>Unionsbürger</b>, vertreten im <b>Parlament</b></li>
<li>die der <b>Bürger der Mitgliedstaaten</b>, vertreten durch ihre Regierungen im <b>Rat</b></li></ul>
<p>Daraus folgt ein Dilemma: Sollen alle Menschen gleich viel zählen oder alle Staaten? Der Kompromiss im Parlament heißt <b>degressive Proportionalität</b>: Große Staaten haben mehr Sitze, aber weniger pro Einwohner. In Deutschland kommen rund 865.000 Menschen auf einen Sitz, in Malta gut 82.000 (S. 62).</p>
<h3>Demokratiedefizit: die Argumente</h3>
<table class="kvq"><tr><th>Für ein Defizit</th><th>Dagegen</th></tr>
<tr><td>Parlament ohne Initiativrecht, mit begrenzter Kontrolle</td><td>Parlament wurde seit Beginn stärker aufgewertet als jedes andere Organ</td></tr>
<tr><td>ungleiches Stimmgewicht der Bürger</td><td>schützt kleine Staaten</td></tr>
<tr><td>Kommission, EuGH und EZB sind nicht direkt gewählt</td><td>Regierungen im Rat sind demokratisch gewählt, die Kommission braucht die Zustimmung des Parlaments</td></tr>
<tr><td>kein europäischer Demos mit gemeinsamer Öffentlichkeit (Schmidt, S. 96)</td><td>starke Gewaltenteilung, konsensdemokratische Züge</td></tr></table>
<div class="merk"><b>Zwei Urteile im Vergleich</b><div class="mrows">
<div><span class="ml">Grotz/Schroeder</span><span>„Mehrebenen-Demokratie“ mit Abstrichen</span></div>
<div><span class="ml">Schmidt</span><span>strukturelles Demokratiedefizit, das auf EU-Ebene nicht ausgeglichen wird</span></div></div></div>
<h3>Mögliche Reformen (S. 74)</h3>
<p>Initiativrecht für das Parlament, gleicheres Stimmgewicht, Direktwahl des Kommissionspräsidenten. Alles hat Nebenwirkungen: Ein streng proportionales Parlament wäre zum Beispiel zu groß, um zu arbeiten.</p>
<div class="ergbox"><b>Ergänzung:</b> Seit der Europawahl 2024 hat das Parlament 720 Sitze (im Buch 705), davon weiter 96 für Deutschland. Die Wahlbeteiligung lag wieder bei rund 51 %. Im Seminar gehört die Frage zu Block IX, also zu deiner Presseschau.</div>`,
check:[
 {q:"Was bedeutet degressive Proportionalität?", o:["Jeder Staat hat gleich viele Sitze im Parlament","Große Staaten haben mehr Sitze, aber weniger pro Einwohner","Die Zahl der Sitze sinkt mit jeder neuen Wahl"], a:1, ex:"Das ist ein Kompromiss zwischen Gleichheit der Staaten und Gleichheit der Bürger.",
  w:{0:"Deutschland hat 96 Sitze, Malta sechs.",2:"„Degressiv“ meint die Verteilung nach Größe, nicht die Entwicklung über die Zeit."}},
 {q:"Wer vertritt laut Grotz/Schroeder die Souveränität der einzelnen Mitgliedstaaten?", o:["Der Rat mit den nationalen Regierungen","Das direkt gewählte Europäische Parlament","Der Gerichtshof mit einem Richter je Staat"], a:0, ex:"Die Regierungen sind zu Hause demokratisch gewählt und bringen diese Legitimation mit.",
  w:{1:"Das Parlament vertritt die Unionsbürger.",2:"Die Richter sind unabhängig und vertreten nicht ihren Staat."}},
 {q:"Welches Argument spricht für ein Demokratiedefizit?", o:["Das Parlament wurde schrittweise gestärkt","Die Kommission braucht die Zustimmung des Parlaments","Dem Parlament fehlt das Initiativrecht"], a:2, ex:"Ein Parlament, das keine Gesetze vorschlagen kann, ist schwächer als nationale Parlamente.",
  w:{0:"Das ist ein Gegenargument.",1:"Auch das spricht eher gegen ein Defizit."}}
]},
{id:"v3-6", t:"Europäisierung: Wer gewinnt, wer verliert?", html:`
<p><b>Europäisierung</b> heißt hier: Die EU verändert, wie Politik in Deutschland gemacht wird. Schmidt (S. 93–96) fragt, wer dabei Macht gewinnt.</p>
<table class="kvq"><tr><th>Integrationsgewinner</th><th>Integrationsverlierer</th></tr>
<tr><td>Kommission, EuGH, EZB</td><td>Bundestag und andere nationale Parlamente</td></tr>
<tr><td>Bundesregierung: Sie macht im Rat europäische Gesetze mit</td><td>Bundesrat, Länder und Kommunen</td></tr>
<tr><td>große Wirtschaftsverbände in Brüssel</td><td>Bundesbank, seit die EZB die Geldpolitik macht</td></tr></table>
<p>Das Muster dahinter: <b>Aufwertung der Exekutive</b> und der europäischen Gerichte, <b>Abwertung der Legislative</b>.</p>
<h3>Aber kein reiner Verlust</h3>
<ul><li>Vertragsänderungen brauchen die Zustimmung <b>aller</b> nationalen Parlamente. Rechtlich haben sie dort <b>„das letzte Wort“</b>.</li>
<li>Die Länder haben sich über den <b>Bundesrat</b> Mitwirkungsrechte in EU-Fragen gesichert (Grotz/Schroeder, S. 72).</li>
<li>Deutschland gewinnt Einfluss auf Regeln, die in der ganzen EU gelten: <b>„Souveränitätsgewinn durch Souveränitätsverzicht“</b> (Haftendorn, S. 73).</li></ul>
<h3>Wie weit reicht die Europäisierung? (Schmidt, S. 96–100)</h3>
<div class="merk"><b>Stark oder schwach?</b><div class="mrows">
<div><span class="ml">stark</span><span>Geldpolitik, Wettbewerb, Außenhandel, Agrarpolitik</span></div>
<div><span class="ml">mittel</span><span>Umwelt, Teile der Arbeitswelt, Regeln zur Staatsverschuldung</span></div>
<div><span class="ml">schwach</span><span>Rente, Krankenversicherung, Lohnpolitik, Verteidigung</span></div></div></div>
<p>Politik läuft dabei <b>nicht nur von oben nach unten</b>. Wer in Brüssel früh mitgestaltet, hat zu Hause weniger Probleme bei der Umsetzung (Grotz/Schroeder, S. 71 f.).</p>
<h3>Fazit der Autoren</h3>
<p>Grotz/Schroeder sehen die Folgen <b>ambivalent</b>: Die EU <b>erweitert</b> den Handlungsspielraum, weil man gemeinsam mehr erreicht (Binnenmarkt, Frieden). Zugleich <b>schränkt</b> sie die nationale Demokratie ein, weil Regierungen in Brüssel Gesetze machen und Parlamente nur noch kontrollieren.</p>`,
check:[
 {q:"Warum gilt der Bundestag als Integrationsverlierer?", o:["Weil er viele Gesetzgebungsaufgaben an die EU verloren hat","Weil seine Abgeordneten in Brüssel nicht reden dürfen","Weil er seit Lissabon weniger Sitze haben muss"], a:0, ex:"Über europäische Gesetze entscheidet im Rat die Bundesregierung, nicht der Bundestag.",
  w:{1:"Darum geht es nicht. Entscheidend ist der Verlust an Aufgaben.",2:"Der Vertrag von Lissabon regelt die Größe des Bundestags nicht."}},
 {q:"Welches Politikfeld ist besonders stark europäisiert?", o:["Die Rentenversicherung","Die Geldpolitik","Die Lohnpolitik"], a:1, ex:"Seit der Einführung des Euro entscheidet die EZB für alle Euro-Länder.",
  w:{0:"Organisation und Finanzierung der Rente sind Sache der Nationalstaaten.",2:"Die Lohnpolitik ist kaum europäisiert."}},
 {q:"Was meint „Souveränitätsgewinn durch Souveränitätsverzicht“?", o:["Deutschland verzichtet auf Einfluss, um Geld zu sparen","Deutschland holt abgegebene Rechte schrittweise zurück","Deutschland gibt Rechte ab und gewinnt Mitsprache in Europa"], a:2, ex:"Für die junge Bundesrepublik war das auch der Weg zurück auf die internationale Bühne.",
  w:{0:"Es geht gerade um mehr Einfluss, nicht um Sparen.",1:"Eine Rückholung hat es laut Schmidt bislang in keinem Politikfeld gegeben."}}
]}
];

CARDS[3]=[
 {id:"v3-c01", f:"Warum ist die EU kein Staat?", b:"Gewaltmonopol: fehlt (weder Militär noch Polizei)\nSteuern: darf sie nicht erheben\nVerwaltung: kein eigener Unterbau"},
 {id:"v3-c02", f:"Staatenverbund", b:"Wer: Bundesverfassungsgericht\nWas: mehr als ein Staatenbund, weniger als ein Bundesstaat"},
 {id:"v3-c03", f:"Supranational und intergouvernemental", b:"Supranational: überstaatliche Organe entscheiden verbindlich\nIntergouvernemental: Regierungen entscheiden miteinander\nBeispiel: Kommission (supranational), Europäischer Rat (intergouvernemental)"},
 {id:"v3-c04", f:"Vertiefung und Erweiterung", b:"Vertiefung: mehr Zuständigkeiten für die EU\nErweiterung: mehr Mitgliedstaaten\nBeispiel im Text: Maastricht 1992 (Vertiefung), Osterweiterung 2004 (Erweiterung)"},
 {id:"v3-c05", f:"Womit begann die Integration 1951?", b:"Was: Europäische Gemeinschaft für Kohle und Stahl (EGKS)\nWer: sechs Staaten, Idee von Monnet und Schuman\nWozu: Frieden und Wohlstand"},
 {id:"v3-c06", f:"Maastricht und Lissabon: Was brachten die Verträge?", b:"Maastricht (1992): Gründung der EU, Weg zum Euro\nLissabon (2009): heutige Grundlage, stärkeres Parlament, verbindliche Grundrechtecharta"},
 {id:"v3-c07", f:"Drei Kopenhagener Kriterien", b:"1. Demokratie und Rechtsstaat\n2. Funktionierende Marktwirtschaft\n3. Übernahme des gesamten EU-Rechts (acquis communautaire)"},
 {id:"v3-c08", f:"Primärrecht und Sekundärrecht", b:"Primärrecht: die Verträge (EUV, AEUV, Grundrechtecharta), wie eine Verfassung\nSekundärrecht: Beschlüsse der Organe, wie einfache Gesetze"},
 {id:"v3-c09", f:"Verordnung und Richtlinie", b:"Verordnung: gilt sofort in allen Staaten\nRichtlinie: muss erst in nationales Recht umgesetzt werden\nEselsbrücke: Die Richtlinie gibt nur die Richtung vor."},
 {id:"v3-c10", f:"Prinzip der begrenzten Einzelermächtigung", b:"Was: Die EU darf nur tun, was ihr die Verträge zuweisen.\nFolge: Neue Aufgaben brauchen die Zustimmung aller Mitgliedstaaten."},
 {id:"v3-c11", f:"Drei Arten von EU-Zuständigkeit mit Beispiel", b:"Ausschließlich: Zollunion, Währung der Euro-Länder\nGeteilt: Umwelt, Landwirtschaft\nUnterstützend: Bildung, Kultur"},
 {id:"v3-c12", f:"Vertragsverletzungsverfahren", b:"Wer: die Kommission klagt vor dem EuGH\nWann: ein Staat setzt EU-Recht nicht oder falsch um\nFolge: hohe Strafzahlungen möglich\nBeispiel im Text: deutsche Düngeregeln 2020"},
 {id:"v3-c13", f:"Europäischer Rat, Rat der EU, Europarat", b:"Europäischer Rat: Staats- und Regierungschefs, gibt Ziele vor\nRat der EU: Fachminister, entscheidet über Gesetze\nEuroparat: gehört nicht zur EU"},
 {id:"v3-c14", f:"Drei Aufgaben der Europäischen Kommission", b:"1. Gesetze vorschlagen (alleiniges Initiativrecht)\n2. EU-Recht überwachen\n3. Haushalt umsetzen"},
 {id:"v3-c15", f:"Europäisches Parlament: Was darf es, was fehlt?", b:"Darf: Gesetze und Haushalt mitentscheiden, Kommission bestätigen und abwählen (Zweidrittelmehrheit)\nFehlt: Initiativrecht"},
 {id:"v3-c16", f:"Doppelte Mehrheit im Rat der EU", b:"Staaten: 55 %\nBevölkerung: 65 %\nSperrminorität: mindestens vier Staaten"},
 {id:"v3-c17", f:"Aufgabe des Europäischen Gerichtshofs", b:"Aufgabe: legt EU-Recht einheitlich und verbindlich aus\nWirkung: trieb die Integration durch seine Urteile voran\nBeispiel im Text: „Costa/ENEL“ (1964)"},
 {id:"v3-c18", f:"„Zwei Volkssouveränitäten“ in der EU", b:"Unionsbürger: vertreten im Parlament\nBürger der Mitgliedstaaten: vertreten durch ihre Regierungen im Rat"},
 {id:"v3-c19", f:"Degressive Proportionalität", b:"Was: Große Staaten haben mehr Sitze, aber weniger pro Einwohner.\nWozu: Ausgleich zwischen Gleichheit der Staaten und der Bürger\nBeispiel im Text: Deutschland 96 Sitze, Malta 6"},
 {id:"v3-c20", f:"Vier Argumente für ein Demokratiedefizit der EU", b:"1. Parlament ohne Initiativrecht\n2. Ungleiches Stimmgewicht\n3. Mächtige Organe nicht direkt gewählt\n4. Kein europäischer Demos"},
 {id:"v3-c21", f:"Demokratie in der EU: Urteil von Grotz/Schroeder und von Schmidt", b:"Grotz/Schroeder: Mehrebenen-Demokratie mit Abstrichen\nSchmidt: strukturelles Demokratiedefizit"},
 {id:"v3-c22", f:"Integrationsgewinner und Integrationsverlierer (Schmidt)", b:"Gewinner: Kommission, EuGH, EZB, Bundesregierung\nVerlierer: Bundestag, Bundesrat, Länder, Kommunen, Bundesbank"},
 {id:"v3-c23", f:"Stark und schwach europäisierte Politikfelder", b:"Stark: Geldpolitik, Wettbewerb, Außenhandel, Agrar\nSchwach: Rente, Krankenversicherung, Löhne, Verteidigung"},
 {id:"v3-c24", f:"„Souveränitätsgewinn durch Souveränitätsverzicht“", b:"Was: Deutschland gibt Rechte ab und bestimmt dafür europäische Regeln mit.\nWer: Haftendorn, zitiert bei Grotz/Schroeder"}
];
Object.assign(CARD_CTX,{
 "v3-c01":"Was ist die EU?","v3-c02":"Was ist die EU?","v3-c03":"Zwei Prinzipien","v3-c04":"Integration","v3-c05":"Anfänge","v3-c06":"Verträge","v3-c07":"Beitritt",
 "v3-c08":"Europarecht","v3-c09":"Leicht zu verwechseln","v3-c10":"Grenzen der EU","v3-c11":"Wer ist zuständig?","v3-c12":"Durchsetzung","v3-c13":"Leicht zu verwechseln",
 "v3-c14":"Organe","v3-c15":"Organe","v3-c16":"Abstimmen im Rat","v3-c17":"Organe","v3-c18":"Legitimation","v3-c19":"Sitze im Parlament","v3-c20":"Streitfrage",
 "v3-c21":"Zwei Positionen","v3-c22":"Europäisierung","v3-c23":"Europäisierung","v3-c24":"Warum mitmachen?"});
Object.assign(CARD_INFO,{
 "v3-c06":"Unterzeichnet 1992 bzw. 2007, in Kraft seit 1993 bzw. 1. Dezember 2009.",
 "v3-c17":"Seit „Costa/ENEL“ beansprucht das EU-Recht Vorrang vor nationalem Recht. Schmidt weist darauf hin, dass das nicht unumstritten ist."});

KREUZ.push(
 {id:"v3-x01", ch:3, stem:"Zur Rechtsnatur der EU gilt:", s:[
  ["Das Bundesverfassungsgericht nennt die EU einen Staatenverbund.", true, "Sie liegt zwischen Staatenbund und Bundesstaat."],
  ["Die EU kann sich durch Mehrheitsbeschluss des Parlaments neue Aufgaben geben.", false, "Es gilt die <b>begrenzte Einzelermächtigung</b>. Vertragsänderungen brauchen alle Mitgliedstaaten."],
  ["Die EU erhebt eigene Steuern.", false, "Dieses Recht <b>fehlt</b> ihr, ebenso das Recht auf Sozialabgaben."]]},
 {id:"v3-x02", ch:3, stem:"Zu den Organen der EU gilt:", s:[
  ["Der Europäische Rat beschließt Verordnungen und Richtlinien.", false, "Er gibt Ziele vor. Über Gesetze entscheiden der <b>Rat der EU</b> und das Parlament."],
  ["Die Kommission hat als einziges Organ das Initiativrecht.", true, "Das Parlament kann sie nur zu einem Vorschlag auffordern."],
  ["Das Parlament kann die Kommission mit Zweidrittelmehrheit abberufen.", true, "1999 trat die Kommission Santer zurück und kam einem Misstrauensvotum zuvor."]]},
 {id:"v3-x03", ch:3, stem:"Zum Europarecht gilt:", s:[
  ["Eine Verordnung muss erst durch den Bundestag umgesetzt werden.", false, "Sie gilt <b>unmittelbar</b>. Umgesetzt werden muss die Richtlinie."],
  ["Das Primärrecht besteht aus den Verträgen der EU.", true, "EUV, AEUV und Grundrechtecharta bilden den Kern."],
  ["In der Bildungspolitik ist die EU ausschließlich zuständig.", false, "Dort darf sie nur <b>unterstützen</b>."]]},
 {id:"v3-x04", ch:3, stem:"Zur Europäisierung Deutschlands gilt:", s:[
  ["Die Bundesregierung zählt Schmidt zu den Integrationsgewinnern.", true, "Sie wirkt im Rat und im Europäischen Rat an EU-Entscheidungen mit."],
  ["Die Bundesbank hat durch die EZB an Macht gewonnen.", false, "Sie gilt als <b>Verliererin</b>, weil die EZB die Geldpolitik übernahm."],
  ["Die gesetzliche Rente ist weitgehend Sache der Nationalstaaten geblieben.", true, "Die Kernsysteme der sozialen Sicherung sind nur schwach europäisiert."]]}
);
