/* ================= Seminar, Block IV (26.11.): Der Föderalismus =================
   Kern (unmarkiert): Folien des Dozenten „04_föderalismus“ (12 Folien) und Textgrundlage von Beyme/Busch (2023), Kap. 10, S. 349–386
   (Moodle nennt Kapitel 9, in der PDF ist es Kapitel 10).
   Empfehlungen (EMPF, litbox): Broschek (2016) S. 331–343, Benz (2005) S. 204–214, Kyrill-A. Schwarz (2019) S. 387–416 (nicht der Dozent!), Schmidt (2016) Kap. VI S. 82–97.
   Referat (16 Folien, Entwurf) geprüft: bringt nichts über Texte und Folien hinaus. Keine Namen von Studierenden.
   Lektion se4-12 ist ganz Ergänzung: Fallwissen zur Beispiel-Klausurfrage 2 von Schwarz, Stand 28.12.2026, vor der Klausur prüfen. IDs se4-… nie umbenennen. */
UPLOADS.push({c:"se", ch:104, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten (04_föderalismus)", ok:true}, {k:"Referat", t:"Folien zum Referat", ok:true},
 {k:"Textgrundlage", t:"Von Beyme/Busch 2023, Kap. 10", ok:true}, {k:"Empfehlung", t:"Broschek 2016", ok:true},
 {k:"Empfehlung", t:"Benz 2005", ok:true}, {k:"Empfehlung", t:"Schwarz 2019", ok:true}, {k:"Empfehlung", t:"Schmidt 2016", ok:true}], added:"2026-12-28"});
chOf(104).lit="Folien „IV. Der Föderalismus“ (26.11.). Textgrundlage: von Beyme/Busch (2023), Kapitel 10, S. 349–386. Empfehlungen: Broschek (2016), Benz (2005), Kyrill-A. Schwarz (2019), Schmidt (2016). Alle als PDF im Moodle-Kurs.";

const FIG_FORMEN=`<svg viewBox="0 0 360 206" role="img" aria-label="Formen nach Sturm und Winkelmann: links Staatenbund, in der Mitte Bundesstaat, rechts Einheitsstaat. Links zählt Vielfalt, rechts Einheitlichkeit" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <text x="8" y="14" style="fill:var(--muted)">Vielfalt</text><text x="352" y="14" text-anchor="end" style="fill:var(--muted)">Einheitlichkeit</text>
  <rect x="86" y="28" width="172" height="28" rx="4" style="fill:var(--accent)"/><text x="172" y="47" text-anchor="middle" style="fill:var(--accent-ink);font-weight:600">Bundesstaat</text>
  <text x="42" y="47" text-anchor="middle" style="fill:var(--ink)">Staatenbund</text><text x="308" y="47" text-anchor="middle" style="fill:var(--ink)">Einheitsstaat</text>
  <g style="stroke:var(--muted);stroke-width:1.5"><line x1="10" y1="84" x2="350" y2="84"/><line x1="86" y1="62" x2="86" y2="100"/><line x1="258" y1="62" x2="258" y2="100"/></g>
  <text x="92" y="76" style="fill:var(--ink)">dual</text><text x="252" y="76" text-anchor="end" style="fill:var(--ink)">unitarisch</text><text x="308" y="104" text-anchor="middle" style="fill:var(--muted)">auch dezentral</text>
  <g style="fill:none;stroke:var(--accent);stroke-width:1.5"><rect x="50" y="116" width="150" height="24" rx="4"/><rect x="100" y="146" width="150" height="24" rx="4"/><rect x="150" y="176" width="150" height="24" rx="4"/></g>
  <text x="125" y="132" text-anchor="middle" style="fill:var(--ink)">Wettbewerb</text><text x="175" y="162" text-anchor="middle" style="fill:var(--ink)">Kooperation</text><text x="225" y="192" text-anchor="middle" style="fill:var(--ink)">Politikverflechtung</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Vereinfacht nach Sturm/Winkelmann 2024, S. 12 (Folie 4)</p>`;

LESSONS[104]=[
{id:"se4-1", t:"Folien: Bundesstaat, Staatenbund, Einheitsstaat", html:`
<p>In Bayern beginnen die Sommerferien Ende Juli oder Anfang August, in anderen Ländern oft schon im Juni. In Frankreich entscheidet so etwas ein Ministerium in Paris. Dahinter stecken zwei Bauarten des Staates.</p>
<h3>Die Grundlage im Grundgesetz</h3>
<ul><li><b>Art. 20 Abs. 1:</b> Deutschland ist ein demokratischer und sozialer <b>Bundesstaat</b>.</li>
<li><b>Art. 79 Abs. 3:</b> die <b>Ewigkeitsgarantie</b>. Zwei Dinge darf keine Mehrheit abschaffen: die <b>Gliederung in Länder</b> und ihre <b>grundsätzliche Mitwirkung</b> an der Gesetzgebung.</li></ul>
<h3>Drei Formen auf einer Linie</h3>
${FIG_FORMEN}
<ul><li><b>Links</b> stehen Eigenständigkeit und Vielfalt als oberste Ziele.</li>
<li><b>Rechts</b> stehen Integration und einheitliche Lebensverhältnisse.</li>
<li>Der <b>Bundesstaat</b> liegt dazwischen und reicht selbst von <b>dual</b> (getrennte Aufgaben) bis <b>unitarisch</b> (möglichst einheitlich).</li></ul>
<p>Auch ein <b>Einheitsstaat</b> kann Aufgaben abgeben. Das heißt <b>dezentraler Einheitsstaat</b>, der Vorgang <b>Devolution</b> oder Dekonzentration.</p>
<div class="ergbox"><b>Ergänzung</b>Die Garantie schützt nicht jedes einzelne Land. Berlin und Brandenburg dürften fusionieren (1996 lehnte Brandenburg das ab). Und Vorsicht beim Vokabular: Die Folie schreibt beim Staatenbund „Föderation“. Üblicher ist dafür <b>Konföderation</b>. Schreib im Essay einfach „Staatenbund“.</div>
<div class="merk"><b>Das bleibt hängen</b>Staatenbund: Die Glieder sind souverän. Einheitsstaat: Das Zentrum ist souverän. Bundesstaat: Beide Ebenen haben eigene Staatsgewalt.</div>`,
check:[
 {q:"Was schützt Art. 79 Abs. 3 GG beim Föderalismus?", o:["Die Zahl von genau 16 Ländern","Die Gliederung des Bundes in Länder","Den Zuschnitt der heutigen Ländergrenzen"], a:1, ex:"Dazu kommt die grundsätzliche Mitwirkung der Länder an der Gesetzgebung.",
  w:{0:"Die Zahl darf sich ändern, es muss nur Länder geben.",2:"Grenzen dürfen neu gezogen werden, das regelt Art. 29 GG."}},
 {q:"Welches Ziel steht im Schaubild beim Einheitsstaat?", o:["Möglichst eigenständige Regionen mit vielfältigen Regeln","Wettbewerb zwischen den Gliedern","Einheitliche Lebensverhältnisse"], a:2, ex:"Rechts stehen Integration und Einheitlichkeit, links Eigenständigkeit und Vielfalt.",
  w:{0:"Das steht am anderen Ende, beim Staatenbund.",1:"Wettbewerb liegt innerhalb des Bundesstaats auf der Seite der Vielfalt."}}
]},
{id:"se4-2", t:"Folien: Drei Leitbilder des Föderalismus", html:`
<p>Drei Wohngemeinschaften, ein Problem: der Putzplan. In der ersten sprechen sich alle ab. In der zweiten darf niemand etwas tun, bevor alle zugestimmt haben. In der dritten putzt jeder sein Zimmer, und man sieht, wer es besser macht. So unterscheiden sich die drei Leitbilder auf Folie 5.</p>
<div class="merk"><b>1 Kooperativer Föderalismus</b><div class="mrows">
<div><span class="ml">Idee</span><span>Bund und Länder arbeiten zusammen, Länder auch untereinander</span></div>
<div><span class="ml">Beispiel</span><span>Kultusministerkonferenz</span></div></div></div>
<div class="merk"><b>2 Politikverflechtung</b><div class="mrows">
<div><span class="ml">Idee</span><span>Aus Zusammenarbeit wird Zwang: Entscheidungen, Aufgaben und Geld hängen aneinander</span></div>
<div><span class="ml">Beispiel</span><span>Gemeinschaftsaufgaben seit 1969 (Art. 91a GG)</span></div></div></div>
<div class="merk"><b>3 Wettbewerbsföderalismus</b><div class="mrows">
<div><span class="ml">Idee</span><span>Länder entscheiden selbst und konkurrieren um gute Lösungen</span></div>
<div><span class="ml">Beispiel</span><span>Leistungsvergleiche zwischen Ländern (Art. 91d GG)</span></div></div></div>
<h3>Was dafür und dagegen spricht</h3>
<ul><li><b>Kooperation und Verflechtung:</b> gleichwertige Lebensverhältnisse, Lasten werden geteilt. Aber: Niemand ist klar verantwortlich, Parlamente werden umgangen.</li>
<li><b>Wettbewerb:</b> mehr Verantwortung und neue Ideen. Aber: Starke Länder werden stärker, schwache schwächer.</li></ul>
<p>Von Beyme und Busch schreiben, der deutsche Föderalismus sei <b>von Anfang an</b> ein <b>Verbundföderalismus</b> gewesen, kein dualer wie im Modell der USA.</p>
<div class="merk"><b>Das bleibt hängen</b>Leitbilder sind Ziele, keine Zustände. Deutschland mischt alle drei, der Verbund überwiegt.</div>`,
check:[
 {q:"„Ein Land gibt sich ein eigenes Beamtenrecht, um Lehrkräfte anzuwerben.“ Zu welchem Leitbild passt das?", o:["Wettbewerbsföderalismus","Politikverflechtung","Kooperativer Föderalismus"], a:0, ex:"Das Land entscheidet selbst und konkurriert mit anderen.",
  w:{1:"Dann bräuchte es die Zustimmung anderer.",2:"Dann würden sich die Länder vorher absprechen."}},
 {q:"Was unterscheidet Politikverflechtung von einfacher Kooperation?", o:["Die Länder arbeiten nur untereinander zusammen, ohne den Bund","Der Bund entscheidet allein","Keine Ebene kann allein handeln"], a:2, ex:"Aus freiwilliger Absprache wird ein gegenseitiger Zwang, auch beim Geld.",
  w:{0:"Bei der Verflechtung hängt gerade der Bund mit drin.",1:"Das wäre Zentralismus."}}
]},
{id:"se4-3", t:"Folien: Entwicklung und Zufriedenheit", html:`
<p>Der Bundesstaat von heute ist nicht mehr der von 1949. Er wurde immer wieder umgebaut. Folie 6 zeigt, welche Idee hinter jedem Umbau stand.</p>
<h3>Fünf Stationen (Sturm/Winkelmann 2024)</h3>
<ol class="gl"><li><b>1949, Grundgesetz:</b> Lehre aus Weimar und dem Nationalsozialismus. Macht soll verteilt sein.</li>
<li><b>1950er und 1960er:</b> Modernisierung hat Vorrang. Der Bund schöpft die konkurrierende Gesetzgebung aus, 1955 kommt eine Steuerreform.</li>
<li><b>Reform 1969:</b> Der Staat will die Wirtschaft steuern (Keynesianismus). Ergebnis: <b>Politikverflechtung</b>.</li>
<li><b>Reform 1994:</b> Anpassung nach der deutschen Einheit.</li>
<li><b>Reformen 2006, 2009, 2017:</b> erst Kritik an der Verflechtung, dann Schuldenbremse, dann wieder mehr Bund. Die Folie nennt das <b>Rezentralisierung</b>.</li></ol>
<p>Für heute nennt die Folie auch, dass Zuständigkeiten <b>verwischen</b> und der Bund über sein <b>Geld</b> steuert.</p>
<h3>Zufrieden mit der Demokratie? (Demokratie-Monitor 2025)</h3>
<ul><li>in <b>Deutschland</b>: von 65 % (2021) auf <b>44 %</b> (2025)</li>
<li>im <b>Bundesland</b>: von 66 % auf <b>53 %</b></li>
<li>in <b>Stadt oder Gemeinde</b>: von 66 % auf <b>59 %</b></li></ul>
<p>Je näher die Ebene, desto höher die Zufriedenheit. Das ist ein gutes Argument <b>für</b> Föderalismus.</p>
<div class="ergbox"><b>Ergänzung</b>Vorsicht beim Schluss: Die Zahlen zeigen einen Unterschied, nicht seine Ursache. Vielleicht wird im Bund auch einfach über strittigere Themen entschieden. Der Demokratie-Monitor kommt von der Universität Hohenheim. Wer genau befragt wurde, steht nicht auf der Folie.</div>
<h3>Fazit von Schwarz</h3>
<ul><li>Der Föderalismus ist in <b>ständigem Wandel</b>: von Konkurrenz zu Kooperation, zu Verflechtung und wieder zurück.</li>
<li>Trotz Kritik löst er Probleme <b>mittelfristig</b> gut, zumindest im Vergleich mit anderen Ländern.</li>
<li><b>Offen</b> bleibt, ob er Globalisierung und europäischer Integration langfristig gewachsen ist.</li></ul>`,
check:[
 {q:"Welche Reform führte laut Folie zur Politikverflechtung?", o:["Die Reform von 2006","Die Reform von 1994","Die Reform von 1969"], a:2, ex:"Damals wollte der Staat die Wirtschaft gemeinsam steuern.",
  w:{0:"Sie reagierte auf die Kritik an der Verflechtung.",1:"Sie passte das Grundgesetz nach der Einheit an."}},
 {q:"Was zeigen die Zahlen des Demokratie-Monitors 2025?", o:["Die Zufriedenheit ist im Bundesland am niedrigsten","Vor Ort ist die Zufriedenheit am höchsten","Die Zufriedenheit ist seit 2021 auf allen Ebenen gestiegen"], a:1, ex:"59 % in der Gemeinde, 53 % im Land, 44 % in Deutschland.",
  w:{0:"Am niedrigsten ist sie für Deutschland insgesamt.",2:"Sie ist auf allen drei Ebenen gesunken."}},
 {q:"Welches Urteil fällt Schwarz im Fazit?", o:["Er löst Probleme mittelfristig recht gut","Er ist am Ende und sollte durch einen Einheitsstaat ersetzt werden","Er ist seit 1949 im Kern unverändert"], a:0, ex:"Ob das auch langfristig reicht, lässt er offen.",
  w:{1:"Das fordert er nicht. Er nennt die Zukunft offen.",2:"Er betont gerade den ständigen Wandel."}}
]},
{id:"se4-4", t:"Folien: Die Politikverflechtungsfalle", html:`
<p>Vier Freunde wollen zusammen essen gehen, und jeder hat ein Veto. Am Ende gibt es Pizza, weil sie niemand schlimm findet. Und die Regel „jeder hat ein Veto“ wird nie geändert, denn dafür bräuchte man ja alle vier. Das ist die Falle.</p>
<h3>Scharpf (1985)</h3>
<p>Eine Politikverflechtungsfalle ist eine Struktur, die zwei oder mehr Ebenen verbindet und zwei Eigenschaften hat:</p>
<ol class="gl"><li><b>Schlechte Ergebnisse:</b> Sie erzeugt aus ihrer eigenen Logik heraus Entscheidungen, die ineffizient sind und nicht zum Problem passen.</li>
<li><b>Kein Ausweg:</b> Sie kann ihre eigenen Regeln nicht ändern, weder zu mehr noch zu weniger Integration.</li></ol>
<p>Schwarz stellt die Definition unter die Überschrift <b>Europa</b>. Scharpf verglich nämlich den deutschen Bundesstaat mit der europäischen Integration. Beide haben dasselbe Problem.</p>
<h3>Wie die Falle funktioniert</h3>
<ul><li>Alle Beteiligten handeln für sich vernünftig, gemeinsam kommt Unvernünftiges heraus.</li>
<li>Einigung gelingt über den <b>kleinsten gemeinsamen Nenner</b> oder über Geld.</li>
<li>Getragen wird das vor allem von <b>Fachleuten in den Ministerien</b> aller Ebenen.</li></ul>
<h3>Kritik an der Theorie (von Beyme/Busch)</h3>
<ul><li>Sie übersieht, dass Akteure <b>lernen</b>.</li>
<li>Sie schaut zu einseitig auf <b>finanzielle Anreize</b>.</li>
<li>Verflechtung hat auch Probleme <b>gelöst</b>.</li>
<li>Schwache Ergebnisse gibt es auch in Staaten <b>ohne</b> Verflechtung.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Die Falle hat zwei Teile: mäßige Ergebnisse <b>und</b> keine Möglichkeit, die Regeln zu ändern. Wer nur den ersten nennt, hat sie halb erklärt.</div>`,
check:[
 {q:"Was gehört neben schlechten Ergebnissen zur Politikverflechtungsfalle?", o:["Die Struktur kann sich nicht selbst ändern","Der Bund kann Entscheidungen der Länder jederzeit aufheben","Die beteiligten Politiker sind schlecht informiert"], a:0, ex:"Genau das macht aus einem Problem eine Falle.",
  w:{1:"Dann gäbe es gar keine Falle, weil einer allein entscheiden könnte.",2:"Die Ursache liegt in der Struktur, nicht in den Personen."}},
 {q:"Warum steht die Definition auf der Folie unter „Europa“?", o:["Weil die EU den deutschen Föderalismus abgeschafft hat","Weil der Begriff aus einem EU-Vertrag stammt","Weil Scharpf Deutschland mit der europäischen Integration verglich"], a:2, ex:"In beiden Systemen müssen mehrere Ebenen zustimmen.",
  w:{0:"Der Bundesstaat besteht weiter und ist durch die Ewigkeitsgarantie geschützt.",1:"Es ist ein wissenschaftlicher Begriff von Fritz Scharpf."}},
 {q:"Welche Kritik an der Theorie nennen von Beyme und Busch?", o:["Sie unterschätzt die Macht der Fachbürokratie","Sie übersieht Lerneffekte","Sie gilt nur für Einheitsstaaten"], a:1, ex:"Akteure können aus Erfahrungen lernen und umsteuern.",
  w:{0:"Fachbürokraten gelten in der Theorie gerade als treibende Kraft.",2:"Sie beschreibt Systeme mit mehreren Ebenen."}}
]},
{id:"se4-5", t:"Wie der deutsche Föderalismus entstand", html:`
<p>Warum gibt es Rheinland-Pfalz? Nicht, weil sich Menschen dort seit Jahrhunderten zusammengehörig fühlten. Besatzungsmächte zogen 1945 eine Grenze. Trotzdem steht der Föderalismus in einer langen deutschen Tradition.</p>
<h3>Vier Stationen vor 1949</h3>
<ol class="gl"><li><b>Paulskirche 1848/49:</b> Plan für einen <b>demokratischen Bundesstaat</b> mit Volkshaus und Staatenhaus. Er scheiterte vor allem an Preußen und Österreich.</li>
<li><b>Kaiserreich 1871:</b> Bundesstaat unter Preußens Vorherrschaft, das 65 % der Fläche und 62 % der Bevölkerung umfasste. Darum auch <b>„Pseudoföderalismus“</b>.</li>
<li><b>Weimar:</b> für von Beyme und Busch kein Bundesstaat, sondern ein <b>dezentralisierter Einheitsstaat</b>.</li>
<li><b>Nationalsozialismus:</b> zentralistischer Einheitsstaat. Danach waren im Westen die föderalen Kräfte stark.</li></ol>
<h3>Der Streit 1948/49</h3>
<p>Kein Thema war im Parlamentarischen Rat so umkämpft. Zwei Fragen standen im Zentrum:</p>
<ul><li><b>Länderkammer:</b> SPD und FDP wollten einen <b>Senat</b> wie in den USA, CDU/CSU, DP und Zentrum einen <b>Bundesrat</b>. Kompromiss: Bundesrat mit gestaffelten Stimmen.</li>
<li><b>Finanzen:</b> Die Alliierten wollten starke Länder mit eigenem Geld. Kompromiss: eine geteilte Finanzverwaltung.</li></ul>
<h3>Künstliche Länder</h3>
<p>Historisch gewachsen waren nur Bayern und die Hansestädte. NRW und Rheinland-Pfalz nennen die Autoren <b>Kunstprodukte</b>. Inzwischen ist dort trotzdem ein Regionalgefühl entstanden.</p>
<div class="ergbox"><b>Ergänzung</b>War Weimar ein Bundesstaat? Darüber streitet die Forschung. Viele nennen die Republik einen Bundesstaat mit starkem Zentrum. Schreib im Essay deshalb „nach von Beyme und Busch“. Für deinen GL-Unterricht: Die Frage „Wer hat unser Bundesland erfunden?“ trägt eine ganze Doppelstunde.</div>
<div class="merk"><b>Das bleibt hängen</b>Der Föderalismus wurde Deutschland nicht nur von außen verordnet. Alliierte, Ministerpräsidenten und eigene Tradition wirkten zusammen.</div>`,
check:[
 {q:"Warum heißt das Kaiserreich auch Pseudoföderalismus?", o:["Weil es gar keine Einzelstaaten gab","Weil der Reichstag alle Einzelstaaten kontrollierte","Weil Preußen alle anderen überragte"], a:2, ex:"Mit 65 % der Fläche und 62 % der Bevölkerung war es kein Bund unter Gleichen.",
  w:{0:"Es gab sie, manche wie Bayern sogar mit Sonderrechten.",1:"Gerade das Parlament war schwach."}},
 {q:"Welches Modell wollten SPD und FDP 1948/49 für die Länderkammer?", o:["Einen Senat nach amerikanischem Muster","Einen Bundesrat aus Landesregierungen","Ein Parlament ohne zweite Kammer"], a:0, ex:"Durchgesetzt hat sich eine gemäßigte Bundesratslösung.",
  w:{1:"Das wollten CDU/CSU, DP und Zentrum.",2:"Umstritten war nur, welche Art von Kammer kommt."}}
]},
{id:"se4-6", t:"Bundesrat und Parteienbundesstaat", html:`
<p>Freitag im Bundesrat: Jemand hält eine schwungvolle Rede. Die Entscheidung ist längst gefallen, am Dienstag davor in den Kabinetten der Länder. So hat es ein Ministerpräsident einmal selbst beklagt. Das kennst du aus Block III: entscheiden und beschließen fallen auseinander.</p>
<h3>Keine echte zweite Kammer</h3>
<p>Stimmen, Zusammensetzung und Vetos kennst du aus der Vorlesung (Sitzung 4). Von Beyme und Busch fragen, was ihm zu einem Parlament <b>fehlt</b>:</p>
<ul><li><b>Freiheit:</b> Mitglieder sind an Weisungen gebunden, ein Stimmführer gibt alle Stimmen ab.</li>
<li><b>Debatte:</b> Streit wird vorher oder im Vermittlungsausschuss ausgetragen.</li>
<li><b>Kontrolle:</b> keine Fragestunde, kein Untersuchungsausschuss, kein Misstrauensvotum.</li></ul>
<p>Bei der <b>Gesetzgebung</b> kommt er einem Parlament dagegen nahe. Entgegen den Absichten von 1949 wurde er zu einer <b>starken „zweiten Kammer“</b>.</p>
<h3>Zustimmungsgesetze in Zahlen</h3>
<p>Nach 1969 waren etwa <b>55 %</b> der Gesetze zustimmungspflichtig, in der 19. Wahlperiode (2017–2021) rund <b>37 %</b>.</p>
<h3>Der Parteienbundesstaat</h3>
<p>Bund und Länder streiten oft nicht als Ebenen, sondern als <b>Parteien</b>. Hat die Opposition im Bundestag die Mehrheit im Bundesrat, kann sie dort bremsen. Beide Lager haben das getan.</p>
<ul><li><b>Koalitionen im Land</b> regeln ihr Verhalten oft vorab: Bei Streit enthält sich das Land.</li>
<li><b>Aber kein „Grab“ für Gesetze:</b> Endgültig versagte Zustimmung lag in den Wahlperioden, die der Text nennt, zwischen 0,8 und 2,2 %.</li>
<li><b>Übersehene Stärke:</b> Weil Parteien verhandeln können, wurde meistens ein Konsens gefunden.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Wenige gescheiterte Gesetze beweisen noch nicht, dass es keine Blockade gibt. Regierungen ändern oder streichen Vorhaben oft schon vorher, wenn sie ein Nein erwarten. Dieses Argument macht deinen Essay stark.</div>`,
check:[
 {q:"Was fehlt dem Bundesrat zu einem echten Parlament?", o:["Das Recht, eigene Gesetzentwürfe einzubringen","Freie Mitglieder ohne Weisung","Die Mitwirkung an der Gesetzgebung des Bundes"], a:1, ex:"Die Mitglieder stimmen so ab, wie es ihre Landesregierung beschlossen hat.",
  w:{0:"Dieses Recht hat er, er nutzte es je nach Wahlperiode unterschiedlich stark.",2:"Gerade hier kommt er einem Parlament nahe."}},
 {q:"Was ist mit Parteienbundesstaat gemeint?", o:["Jede Partei bekommt feste Stimmen im Bundesrat","Parteien dürfen nur in einzelnen Ländern antreten","Parteipolitik prägt den Streit von Bund und Ländern"], a:2, ex:"Konflikte zwischen den Ebenen werden oft zu Konflikten zwischen Parteien.",
  w:{0:"Stimmen haben die Länder, nicht die Parteien.",1:"Mit Regeln zur Wahlteilnahme hat der Begriff nichts zu tun."}},
 {q:"Welchen Vorteil der Parteipolitisierung nennen die Autoren?", o:["Parteien finden durch Verhandeln meist einen Konsens","Gesetze kommen schneller durch den Bundestag","Landtagswahlen werden wichtiger als Bundestagswahlen"], a:0, ex:"Diese positive Seite werde oft übersehen.",
  w:{1:"Verhandeln kostet eher Zeit.",2:"Das behaupten sie nicht und es wäre auch kein Vorteil."}}
]},
{id:"se4-7", t:"Das liebe Geld: Finanzverfassung und Ausgleich", html:`
<p>Bayern gab 2020 pro Kopf 592 Euro ab, Bremen bekam 1.047 Euro dazu. Ist das Solidarität oder eine Strafe für gutes Wirtschaften? Hinter vielen Debatten über Zuständigkeiten steckt laut von Beyme und Busch diese eine Frage: <b>Wer bekommt wie viel Geld?</b></p>
<h3>Wer macht was?</h3>
<p>Deutschland teilt nicht nach Themen, sondern nach <b>Funktionen</b>:</p>
<ul><li><b>Bund:</b> der größte Teil der Gesetzgebung und die Entscheidung über Steuern</li>
<li><b>Länder und Gemeinden:</b> Verwaltung und der größte Teil der öffentlichen Investitionen</li></ul>
<h3>1969: Die Verflechtung kommt ins Grundgesetz</h3>
<ul><li><b>Gemeinschaftsaufgaben</b> (Art. 91a): Hochschulbau, regionale Wirtschaft, Agrarstruktur und Küstenschutz</li>
<li><b>Großer Steuerverbund:</b> Bund und Länder teilen sich die wichtigsten Steuern, die Anteile an der Umsatzsteuer bleiben umkämpft.</li></ul>
<p>Die Autoren sehen darin <b>keine Fehlentwicklung</b>, sondern die Folge der Verfassung von 1949.</p>
<h3>Der Finanzausgleich</h3>
<ol class="gl"><li><b>Früher:</b> Reiche Länder zahlten direkt an arme (<b>Länderfinanzausgleich</b>).</li>
<li><b>Seit 2020:</b> Der Ausgleich läuft über <b>Zu- und Abschläge bei der Umsatzsteuer</b> (<b>Finanzkraftausgleich</b>). 2020 waren es 14,8 Milliarden Euro.</li></ol>
<ul><li><b>Größte Abschläge 2020:</b> Bayern, Baden-Württemberg, Hessen</li>
<li><b>Größte Zuschläge 2020:</b> Berlin, Sachsen, Sachsen-Anhalt</li></ul>
<h3>Warum der Streit nicht endet</h3>
<ul><li><b>Leitwert:</b> gleichwertige Lebensverhältnisse (Art. 72 Abs. 2 GG)</li>
<li><b>Gegenargument:</b> Wer mehr einnimmt, darf wenig behalten. Der Anreiz zu sparen fehlt.</li>
<li><b>Gefahr bei mehr Steuerfreiheit:</b> Reiche Länder senken Steuern und werden reicher, arme müssen sie erhöhen und werden ärmer.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Alle beklagen den Einheitsstaat, aber im Zweifel gewinnt die Gleichwertigkeit. Von Beyme und Busch nennen das die Lebenslüge des deutschen Föderalismus.</div>`,
check:[
 {q:"Wie läuft der Ausgleich zwischen den Ländern seit 2020?", o:["Reiche Länder überweisen direkt an arme Länder","Über Zu- und Abschläge bei der Umsatzsteuer","Der Bund gibt jedem Land pro Einwohner denselben Betrag"], a:1, ex:"Er heißt jetzt Finanzkraftausgleich.",
  w:{0:"So war es im alten Länderfinanzausgleich.",2:"Dann gäbe es keinen Ausgleich nach Finanzkraft."}},
 {q:"Was heißt funktionale Aufgabenteilung?", o:["Der Bund macht vor allem Gesetze, die Länder führen sie aus","Jede Ebene regelt und verwaltet ihre Themen vollständig selbst","Aufgaben wechseln nach jeder Wahl die Ebene"], a:0, ex:"Geteilt wird nach Art der Tätigkeit, nicht nach Themen.",
  w:{1:"Das ist das duale Modell, etwa in der klassischen Form der USA.",2:"Die Verteilung steht im Grundgesetz und hängt nicht an Wahlen."}},
 {q:"Welche Gefahr sehen die Autoren bei mehr Steuerautonomie der Länder?", o:["Der Bundestag müsste jede Landessteuer genehmigen","Alle Länder erheben am Ende dieselben Steuern","Der Abstand zwischen reichen und armen Ländern wächst"], a:2, ex:"Reiche Länder könnten Steuern senken, arme müssten sie erhöhen.",
  w:{0:"Autonomie heißt gerade, dass Länder selbst entscheiden.",1:"Befürchtet wird ein Wettlauf mit verschiedenen Sätzen."}}
]},
{id:"se4-8", t:"Einheit, EU und drei Reformen", html:`
<p>1990 kommen fünf Länder dazu. Das klingt nach einem Fest für den Föderalismus. Von Beyme und Busch zeigen das Gegenteil: Je größer die Unterschiede, desto lauter der Ruf nach dem Bund.</p>
<h3>Die deutsche Einheit</h3>
<ul><li><b>Stärkt auf den ersten Blick:</b> mehr Länder, mehr Verhandlungsmacht im Bundesrat</li>
<li><b>Schwächt auf Dauer:</b> Der Osten brauchte Geld, die Westländer hielten sich zurück, der Bund sprang ein. Wer zahlt, bestimmt mit.</li></ul>
<h3>Die Europäische Union</h3>
<p>Als Gegenleistung für Ja zu Maastricht bekamen die Länder 1992 <b>Art. 23 GG</b>: Der Bundesrat wirkt in EU-Fragen mit. Damit entstand eine <b>doppelte Politikverflechtung</b>, in Deutschland und in Europa. Ob das ein echter Sieg war, ist umstritten: Je mehr nach Brüssel wandert, desto weniger ist die Mitsprache wert.</p>
<h3>Die Reformen</h3>
<ol class="gl"><li><b>2004:</b> Die Kommission von Bundestag und Bundesrat (Müntefering, Stoiber) <b>scheitert</b>.</li>
<li><b>Föderalismusreform I (2006):</b> weniger Zustimmungsgesetze, Rahmengesetzgebung weg, <b>Abweichungsrechte</b> für Länder (z. B. Naturschutz), Beamtenrecht und Strafvollzug zu den Ländern</li>
<li><b>Föderalismusreform II (2009):</b> <b>Schuldenbremse</b>. Die Einnahmen der Länder blieben fremdbestimmt.</li>
<li><b>Reform 2017:</b> neuer Finanzausgleich ab 2020, dafür mehr Rechte für den Bund</li></ol>
<div class="ergbox"><b>Ergänzung</b>Der Text nennt die Reform von 2017 nicht bei diesem Namen, sie steht aber auf Folie 6. Die Schuldenbremse wurde 2025 gelockert: Verteidigungsausgaben ab einer Grenze zählen nicht mehr mit, und die Länder dürfen zusammen wieder begrenzt Kredite aufnehmen.</div>
<p>Von Beyme und Busch urteilen vorsichtig: Man darf den Föderalismus <b>nicht nur an der Geschwindigkeit</b> messen. Zentralistische Staaten lösen Probleme nicht immer besser.</p>
<div class="merk"><b>Das bleibt hängen</b>2006 entflechten, 2009 bremsen, 2017 zahlen. Der Föderalismus bleibt eine Dauerbaustelle.</div>`,
check:[
 {q:"Was brachte die Föderalismusreform I von 2006?", o:["Weniger Zustimmungsgesetze und Abweichungsrechte","Die Schuldenbremse für Bund und Länder","Den neuen Finanzkraftausgleich über die Umsatzsteuer"], a:0, ex:"Ziel war, Bund und Länder zu entflechten.",
  w:{1:"Die kam 2009 mit der Reform II.",2:"Der wurde 2017 beschlossen und gilt seit 2020."}},
 {q:"Was bedeutet doppelte Politikverflechtung?", o:["Zwei Länder verwalten eine Aufgabe zusammen","Der Bund zahlt den doppelten Anteil an gemeinsamen Aufgaben","Verflechtung in Deutschland und zusätzlich in der EU"], a:2, ex:"Mit der EU kommt eine weitere Ebene dazu.",
  w:{0:"Das wäre eine Zusammenarbeit von Ländern auf einer Ebene.",1:"Um Zahlungsanteile geht es in dem Begriff nicht."}},
 {q:"Warum stärkte die Einheit am Ende eher den Bund?", o:["Die neuen Länder durften im Bundesrat nicht abstimmen","Er finanzierte einen großen Teil des Aufbaus","Das Grundgesetz schaffte 1990 die Landtage ab"], a:1, ex:"Die westdeutschen Länder hielten sich zurück, der Bund übernahm und gewann Einfluss.",
  w:{0:"Sie bekamen Stimmen wie alle Länder.",2:"Landtage gibt es weiter in jedem Land."}}
]},
{id:"se4-9", t:"Empfehlung: Föderalstaat und Einheitsstaat nach Broschek", html:`
${EMPF("Broschek (2016), Staatsstrukturen in der Vergleichenden Politikwissenschaft, S. 331–343")}
<div class="litbox"><b>Empfehlung: Auf die Souveränität kommt es an</b>
<p>Broscheks wichtigste Aussage: Der Unterschied liegt <b>nicht</b> darin, wie zentral ein Staat regiert wird. Er liegt in der <b>Souveränität der Glieder</b>.</p>
<ul><li><b>Föderalstaat:</b> Souveränität ist <b>geteilt</b>. Die Gliedstaaten stehen auf eigener Grundlage.</li>
<li><b>Einheitsstaat:</b> Souveränität ist <b>delegiert</b>. Das Zentrum kann sie theoretisch zurückholen.</li>
<li><b>Staatenbund:</b> auch delegiert, aber von unten nach oben.</li></ul>
<h3>Zwei Belege gegen das einfache Bild</h3>
<ul><li><b>Großbritannien:</b> Einheitsstaat, aber stark dezentralisiert. Das schottische Parlament kann vor Ort mehr gestalten als ein deutsches Bundesland.</li>
<li><b>Australien:</b> Föderalstaat, aber stark zentralisiert.</li></ul>
<p>Nur etwa <b>25 von über 190</b> Staaten sind föderal. Dort lebt aber fast die Mehrheit der Weltbevölkerung.</p>
<h3>Zwei Spielarten</h3>
<ul><li><b>konföderal:</b> Vielfalt und Eigenständigkeit gehen vor (heute Kanada)</li>
<li><b>unitarisch:</b> Integration und gleichwertige Lebensverhältnisse gehen vor (Deutschland)</li></ul>
<h3>Self rule und shared rule (Elazar)</h3>
<ul><li><b>self rule:</b> Jede Ebene hat eigene Bereiche und handelt selbst.</li>
<li><b>shared rule:</b> Beide Ebenen entscheiden gemeinsam. So arbeitet Deutschland.</li></ul></div>
<div class="ergbox"><b>Ergänzung</b>Der Text zu Schottland stammt aus der Zeit kurz nach dem Referendum 2014. Den Brexit kennt er noch nicht.</div>`,
check:[
 {q:"Was unterscheidet nach Broschek den Föderalstaat vom Einheitsstaat?", o:["Er ist immer dezentraler","Er hat mehr Einwohner und mehr Fläche","Seine Glieder haben eigene Souveränität"], a:2, ex:"Im Einheitsstaat ist sie nur abgeleitet.",
  w:{0:"Australien ist föderal und trotzdem stark zentralisiert.",1:"Große Staaten wählen ihn öfter, das ist aber kein Merkmal."}},
 {q:"Zu welchem Prinzip passt die Mitwirkung der Länder im Bundesrat?", o:["Self rule","Shared rule","Devolution"], a:1, ex:"Die Ebenen entscheiden gemeinsam.",
  w:{0:"Das wäre eigenes Handeln in eigenen Bereichen, etwa bei der Schule.",2:"So heißt die Abgabe von Aufgaben in einem Einheitsstaat."}}
]},
{id:"se4-10", t:"Empfehlung: Warum die Reform 2004 scheiterte (Benz)", html:`
${EMPF("Benz (2005), Kein Ausweg aus der Politikverflechtung?, PVS 2/2005, S. 204–214")}
<div class="litbox"><b>Empfehlung: Gescheitert, aber nicht zwangsläufig</b>
<p>Im Dezember 2004 geben die Vorsitzenden Müntefering und Stoiber auf. Ist das der Beweis für Scharpfs Falle? <b>Arthur Benz</b>, selbst Sachverständiger der Kommission, sagt <b>nein</b>. Die Institutionen erschweren Reformen, machen sie aber nicht unmöglich. Die Schweiz schaffte zur selben Zeit eine große Reform.</p>
<h3>Drei Gründe für das Scheitern</h3>
<ol class="gl"><li><b>Falsche Leitidee:</b> Alle dachten nur an <b>Entflechtung</b>. Dann muss jede Kompetenz entweder zum Bund oder zu den Ländern. Das ist ein <b>Nullsummenspiel</b>: Einer gewinnt, einer verliert.</li>
<li><b>Schlechte Organisation:</b> Zusammengehörige Fragen wurden in getrennten Gruppen beraten, unter Zeitdruck.</li>
<li><b>Schwache Führung:</b> Eine <b>Doppelspitze</b> aus beiden Lagern musste neutral bleiben und griff zu spät ein.</li></ol>
<h3>Arguing und Bargaining</h3>
<ul><li><b>Arguing:</b> öffentlich mit Gründen überzeugen (erste Phase)</li>
<li><b>Bargaining:</b> hinter verschlossenen Türen Vorteile tauschen (Endphase)</li></ul>
<p>Am Ende stritten nicht nur Bund und Länder, sondern auch <b>arme und reiche Länder</b> miteinander.</p>
<h3>Sein Vorschlag</h3>
<p>Nicht weniger, sondern <b>flexiblere</b> Verflechtung. Zum Beispiel ein <b>bedingtes Zugriffsrecht</b>: Länder dürfen von Bundesgesetzen abweichen, wenn der Bund zustimmt.</p></div>
<div class="ergbox"><b>Ergänzung: Wer behielt recht?</b>Schon 2006 gelang die Föderalismusreform I, mit Abweichungsrechten für die Länder. Das spricht für Benz. Für Scharpf spricht: Die Reform kam erst mit einer Großen Koalition und ließ viel Verflechtung stehen. Genau diese Abwägung trägt einen Essay.</div>`,
check:[
 {q:"Warum war die Leitidee der Entflechtung nach Benz ein Problem?", o:["Sie führte zu einem Nullsummenspiel","Sie war im Grundgesetz ausdrücklich verboten","Sie wurde von allen Ländern abgelehnt"], a:0, ex:"Jede Kompetenz geht an eine Seite, die andere verliert.",
  w:{1:"Verboten war sie nicht, die Kommission strebte sie sogar an.",2:"Im Gegenteil, die meisten Beteiligten teilten sie."}},
 {q:"Was ist Bargaining?", o:["Mit allgemeinen Gründen öffentlich überzeugen","Vorteile gegeneinander tauschen","Ein Gutachten von Fachleuten einholen"], a:1, ex:"Es bestimmte die nicht öffentliche Endphase der Kommission.",
  w:{0:"Das ist Arguing.",2:"Sachverständige gab es, der Begriff meint aber das Aushandeln."}},
 {q:"Welche Position vertritt Benz zur Politikverflechtungsfalle?", o:["Sie macht Reformen in Deutschland unmöglich","Sie besteht nur in der Europäischen Union, nicht in Deutschland","Deutschland ist nicht darin gefangen"], a:2, ex:"Mit anderer Leitidee und besserem Verfahren hätte die Reform gelingen können.",
  w:{0:"Gerade dem widerspricht er.",1:"Eine solche Trennung macht er nicht."}}
]},
{id:"se4-11", t:"Empfehlung: Der unitarische Bundesstaat (K.-A. Schwarz, Schmidt)", html:`
${EMPF("Kyrill-A. Schwarz (2019), Der Bundesstaat des Grundgesetzes, S. 387–416, und Schmidt (2016), Kapitel VI, S. 82–97")}
<p class="small muted">Achtung: Kyrill-A. Schwarz ist Jurist in Würzburg, nicht dein Dozent Oliver Schwarz.</p>
<div class="litbox"><b>Empfehlung 1: Wie die Länder leiser wurden (K.-A. Schwarz)</b>
<p>Der Begriff <b>unitarischer Bundesstaat</b> stammt von <b>Konrad Hesse (1962)</b>. Schwarz zeigt drei Wege dorthin:</p>
<ol class="gl"><li><b>Gesetzgebung:</b> Der Bund nutzte die konkurrierende Gesetzgebung fast vollständig. Zauberformel: einheitliche Lebensverhältnisse.</li>
<li><b>Verwaltung:</b> Bundesgesetze lassen den Ländern immer weniger Spielraum.</li>
<li><b>Selbstkoordination:</b> Die Länder gleichen sich freiwillig an, etwa in der Kultusministerkonferenz.</li></ol>
<p>Dafür bekamen sie <b>Mitbestimmung und Geld</b>. Größte Verlierer sind die <b>Landtage</b>, Gewinner die Landesregierungen (<b>Exekutivföderalismus</b>). Weil jeder für alles zuständig ist, weiß der Wähler nicht mehr, <b>wer verantwortlich</b> ist.</p>
<p>Trotzdem wirbt er für eine <b>Renaissance</b>: Der Föderalismus habe vor Abspaltung bewahrt und biete Bürgernähe.</p></div>
<div class="litbox"><b>Empfehlung 2: Ein Staat mit 17 Regierungen (Schmidt)</b>
<ul><li>Der Gewinner einer Bundestagswahl kann normalerweise <b>nicht durchregieren</b>.</li>
<li>Jede Landtagswahl verändert den Bundesrat. Folge: <b>Dauerwahlkampf</b> und kurzfristige Politik.</li>
<li>Seit der Einheit haben die <b>finanzschwachen</b> Länder im Bundesrat die Mehrheit. Mehr Wettbewerb können sie verhindern.</li>
<li>Besonders ist der <b>Sozialstaatsföderalismus</b>: Umverteilung zwischen den Regionen statt eines schlanken Staates.</li>
<li>Urteil: <b>schwer beweglich, aber nicht unbeweglich</b>.</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>Die Länder tauschten Selbstbestimmung gegen Mitbestimmung. Bezahlt haben die Landtage.</div>`,
check:[
 {q:"Wer verlor durch die Unitarisierung nach K.-A. Schwarz am meisten?", o:["Die Landesregierungen","Die Landtage","Der Bundesrat"], a:1, ex:"Gesetze wanderten zum Bund, die Mitsprache im Bundesrat haben die Regierungen.",
  w:{0:"Sie gewannen über den Bundesrat Einfluss und Sichtbarkeit.",2:"Er wurde durch die Mitwirkungsrechte wichtiger."}},
 {q:"Warum herrscht nach Schmidt Dauerwahlkampf?", o:["Weil der Bundestag jedes Jahr gewählt wird","Weil Parteien im Bundesrat eigene Listen aufstellen","Weil Landtagswahlen auf den Bundesrat wirken"], a:2, ex:"So wird jede Landtagswahl auch bundespolitisch wichtig.",
  w:{0:"Er wird in der Regel alle vier Jahre gewählt.",1:"Im Bundesrat sitzen Landesregierungen, gewählt wird dort niemand über Listen."}}
]},
{id:"se4-12", t:"Fallwissen: Social Media und Jugendschutz", html:`
<p class="small muted">Diese Lektion ist komplett Ergänzung. Sie liefert dir den Fall für die zweite Beispielfrage von Schwarz. Stand 28.12.2026, vor der Klausur prüfen.</p>
<p>Ein elfjähriges Kind aus deiner Klasse hat ein TikTok-Konto. Wer dürfte das verbieten: der Bundestag, das Land NRW oder die EU? Die Antwort ist: ein bisschen alle. Genau das macht den Fall so gut für den Föderalismus.</p>
<div class="ergbox"><b>Wer ist zuständig?</b><ul>
<li><b>Bund:</b> <b>Jugendschutzgesetz</b>. Die Bundesregierung bereitet Gesetze vor, der Bundestag beschließt sie.</li>
<li><b>Länder:</b> <b>Jugendmedienschutz-Staatsvertrag</b> für Rundfunk und Online-Angebote. Medien und Schule sind Ländersache. Die Ministerpräsidenten nennen den Jugendmedienschutz ihre ureigene Kompetenz.</li>
<li><b>EU:</b> <b>Digital Services Act</b>. Für die größten Plattformen ist vor allem die EU-Kommission zuständig.</li></ul></div>
<div class="ergbox"><b>Was 2026 geschah</b><ol class="gl">
<li><b>5. März:</b> Elf Länder halten eine Grenze von <b>14 Jahren</b> für denkbar, dazu eine verpflichtende Altersprüfung.</li>
<li><b>Juni:</b> Eine Expertenkommission des Bundes nennt zwei Wege: Grenze bei <b>13</b> oder keine starre Grenze, dafür strengere Pflichten für Plattformen.</li>
<li><b>17. September:</b> Die EU-Kommission schlägt den <b>KIDS Act</b> vor: eigene Konten ab <b>15</b>.</li>
<li><b>14. Oktober:</b> Die Bundesregierung beschließt <b>Eckpunkte</b>: Verbot unter <b>13</b>, als Übergang bis zu einer EU-Regel. Das ist ein Plan, <b>noch kein Gesetz</b>.</li></ol></div>
<div class="ergbox"><b>Andere Länder</b><b>Australien</b> sperrt Konten unter <b>16</b> seit Dezember 2025. Frankreich, Großbritannien und Österreich planen eigene Grenzen.</div>
<div class="ergbox"><b>Der Konflikt in drei Worten</b><ul>
<li><b>Schutz:</b> Gesundheit und Entwicklung von Kindern, Art. 5 Abs. 2 GG erlaubt Grenzen zum Schutz der Jugend</li>
<li><b>Freiheit:</b> Information und Meinung (Art. 5), Erziehungsrecht der Eltern (Art. 6), Datenschutz bei Alterskontrollen für <b>alle</b></li>
<li><b>Kompetenz:</b> Wer handelt zuerst, ohne dass die anderen es blockieren?</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>13, 14, 15, 16: vier Grenzen, vier Absender (Bundesregierung, elf Länder, EU-Kommission, Australien). Das ist Mehrebenenpolitik in einem Bild.</div>`,
check:[
 {q:"Was gilt Ende Dezember 2026 in Deutschland?", o:["Es gibt Eckpunkte, aber noch kein Gesetz","Unter 16 sind soziale Netzwerke verboten","Jedes Land hat eine eigene Altersgrenze beschlossen"], a:0, ex:"Die Eckpunkte vom 14. Oktober 2026 sind ein Plan der Bundesregierung.",
  w:{1:"Das ist die Regel in Australien.",2:"Elf Länder haben sich zu 14 Jahren geäußert, beschlossen ist das nicht."}},
 {q:"Welche Regelung stammt von den Ländern?", o:["Das Jugendschutzgesetz des Bundes","Der Digital Services Act (Gesetz über digitale Dienste)","Der Jugendmedienschutz-Staatsvertrag"], a:2, ex:"Staatsverträge schließen die Länder miteinander.",
  w:{0:"Das ist ein Bundesgesetz.",1:"Das ist eine Verordnung der EU."}}
]}
];

CARDS[104]=[
 {id:"se4-c01", f:"Was schützt die Ewigkeitsgarantie am Föderalismus (Art. 79 Abs. 3 GG)?", b:"1. Gliederung in Länder\n2. Grundsätzliche Mitwirkung der Länder an der Gesetzgebung\nNicht: Zahl und Grenzen der Länder"},
 {id:"se4-c02", f:"Staatenbund, Bundesstaat, Einheitsstaat: Wer ist souverän?", b:"Staatenbund: die Glieder\nBundesstaat: beide Ebenen\nEinheitsstaat: das Zentrum"},
 {id:"se4-c03", f:"Die drei Leitbilder des Föderalismus", b:"Kooperativ: gemeinsam absprechen\nPolitikverflechtung: gemeinsam entscheiden müssen\nWettbewerb: selbst entscheiden und vergleichen\nBeispiel: Lehrpläne abstimmen, Küstenschutz gemeinsam bezahlen, um Lehrkräfte konkurrieren"},
 {id:"se4-c04", f:"Welche Föderalismusreformen kamen wann?", b:"1969: Politikverflechtung\n1994: Anpassung nach der Einheit\n2006: Entflechtung\n2009: Schuldenbremse\n2017: Finanzausgleich, mehr Bund"},
 {id:"se4-c05", f:"Zufriedenheit mit der Demokratie 2025 nach Ebene", b:"Deutschland: 44 %\nBundesland: 53 %\nStadt oder Gemeinde: 59 %\nMuster: je näher, desto zufriedener"},
 {id:"se4-c06", f:"Fazit von Schwarz zum Föderalismus", b:"Wandel: ständig, von Kooperation zu Verflechtung und zurück\nLeistung: löst Probleme mittelfristig gut\nOffen: Globalisierung und europäische Integration"},
 {id:"se4-c07", f:"Politikverflechtungsfalle (Scharpf 1985): Welche zwei Teile?", b:"1. Erzeugt Entscheidungen, die ineffizient sind und nicht zum Problem passen\n2. Kann ihre eigenen Regeln nicht ändern\nBeispiel: Alle haben ein Veto, auch gegen die Abschaffung des Vetos."},
 {id:"se4-c08", f:"Vier Einwände gegen die Theorie der Politikverflechtung", b:"1. Akteure lernen dazu.\n2. Zu viel Blick auf Geld\n3. Verflechtung löste auch Probleme.\n4. Schwache Ergebnisse gibt es auch ohne sie."},
 {id:"se4-c09", f:"Pseudoföderalismus im Kaiserreich", b:"Was: Bundesstaat unter Vorherrschaft Preußens\nZahlen: 65 % der Fläche, 62 % der Bevölkerung\nFolge: kein Bund unter Gleichen"},
 {id:"se4-c10", f:"Senat oder Bundesrat: Wer wollte 1948/49 was?", b:"Senat: SPD und FDP\nBundesrat: CDU/CSU, DP, Zentrum\nKompromiss: Bundesrat mit gestaffelten Stimmen"},
 {id:"se4-c11", f:"Was fehlt dem Bundesrat zu einem Parlament?", b:"Freiheit: Mitglieder sind weisungsgebunden.\nDebatte: Streit wird vorher geklärt.\nKontrolle: keine Untersuchungsausschüsse, kein Misstrauensvotum"},
 {id:"se4-c12", f:"Parteienbundesstaat", b:"Was: Bund und Länder streiten oft als Parteien.\nFolge: Die Opposition kann über den Bundesrat bremsen.\nVorteil: Parteien finden meist einen Konsens.\nBeispiel: Eine Landeskoalition enthält sich, weil ihre Partner im Bund Gegner sind."},
 {id:"se4-c13", f:"Anteil der Zustimmungsgesetze: früher und später", b:"Nach 1969: etwa 55 %\n19. Wahlperiode (2017–2021): etwa 37 %\nGrund: auch die Föderalismusreform 2006"},
 {id:"se4-c14", f:"Funktionale Aufgabenteilung in Deutschland", b:"Bund: Gesetze und Steuern\nLänder und Gemeinden: Verwaltung und Investitionen\nGegenmodell: dual, jede Ebene macht ihre Themen ganz\nBeispiel: Das BAföG regelt der Bund, bewilligt wird es von Ämtern vor Ort."},
 {id:"se4-c15", f:"Die drei Gemeinschaftsaufgaben von 1969", b:"1. Hochschulbau (2006 gestrichen)\n2. Regionale Wirtschaftsstruktur\n3. Agrarstruktur und Küstenschutz"},
 {id:"se4-c16", f:"Finanzausgleich: vor und seit 2020", b:"Vorher: Länder zahlen direkt an Länder.\nSeit 2020: Zu- und Abschläge bei der Umsatzsteuer\nUmfang 2020: 14,8 Milliarden Euro"},
 {id:"se4-c17", f:"Finanzkraftausgleich 2020: größte Abschläge und Zuschläge", b:"Abschläge: Bayern, Baden-Württemberg, Hessen\nZuschläge: Berlin, Sachsen, Sachsen-Anhalt"},
 {id:"se4-c18", f:"Mehr Steuerautonomie für Länder: Was spricht dafür, was dagegen?", b:"Dafür: Anreiz zu sparen, klare Verantwortung\nDagegen: Reiche Länder senken Steuern und werden reicher, arme werden ärmer."},
 {id:"se4-c19", f:"Warum stärkte die deutsche Einheit am Ende den Bund?", b:"Ursache: große Unterschiede, Westländer hielten Geld zurück\nFolge: Der Bund zahlte und bestimmte mit."},
 {id:"se4-c20", f:"Art. 23 GG und doppelte Politikverflechtung", b:"Was: Der Bundesrat wirkt in EU-Fragen mit (seit 1992).\nGegenleistung für: Zustimmung zu Maastricht\nFolge: Verflechtung in Deutschland und in Europa"},
 {id:"se4-c21", f:"Föderalismusreform I (2006): vier Ergebnisse", b:"1. Weniger Zustimmungsgesetze\n2. Rahmengesetzgebung abgeschafft\n3. Abweichungsrechte für Länder\n4. Strafvollzug und Beamtenrecht bei den Ländern"},
 {id:"se4-c22", f:"Föderalstaat und Einheitsstaat: Worin liegt der Unterschied (Broschek)?", b:"Föderalstaat: Souveränität geteilt\nEinheitsstaat: Souveränität nur delegiert\nNicht: wie zentral regiert wird\nBeispiel: Großbritannien ist Einheitsstaat und stark dezentral."},
 {id:"se4-c23", f:"Self rule und shared rule (Elazar)", b:"Self rule: Jede Ebene handelt in eigenen Bereichen.\nShared rule: Beide entscheiden gemeinsam.\nBeispiel self rule: Schulgesetz NRW\nBeispiel shared rule: Zustimmungsgesetz im Bundesrat"},
 {id:"se4-c24", f:"Warum scheiterte die Reform 2004 (Benz)? Drei Gründe", b:"1. Leitidee Entflechtung: Nullsummenspiel\n2. Schlechte Organisation\n3. Schwache Doppelspitze"},
 {id:"se4-c25", f:"Arguing und Bargaining", b:"Arguing: mit Gründen überzeugen, öffentlich\nBargaining: Vorteile tauschen, hinter verschlossenen Türen"},
 {id:"se4-c26", f:"Drei Wege zum unitarischen Bundesstaat (K.-A. Schwarz)", b:"1. Gesetzgebung: Der Bund schöpft alles aus.\n2. Verwaltung: weniger Spielraum\n3. Selbstkoordination: Länder gleichen sich an.\nBeispiel: Kultusministerkonferenz"},
 {id:"se4-c27", f:"Exekutivföderalismus: Wer gewinnt, wer verliert?", b:"Gewinner: Landesregierungen (über den Bundesrat)\nVerlierer: Landtage\nTausch: Selbstbestimmung gegen Mitbestimmung"},
 {id:"se4-c28", f:"Jugendmedienschutz: Welche Ebene hat welche Regel?", b:"Bund: Jugendschutzgesetz\nLänder: Jugendmedienschutz-Staatsvertrag\nEU: Digital Services Act"},
 {id:"se4-c29", f:"Altersgrenzen für Social Media: Wer schlägt welche vor (Stand Dezember 2026)?", b:"13: Bundesregierung (Eckpunkte)\n14: elf Länder\n15: EU-Kommission (KIDS Act)\n16: Australien, gilt schon"}
];
Object.assign(CARD_CTX,{"se4-c01":"Folie 3","se4-c02":"Folie 4","se4-c03":"Folie 5","se4-c04":"Folie 6","se4-c05":"Folie 7","se4-c06":"Folie 9","se4-c07":"Folie 8","se4-c08":"S. 380","se4-c09":"S. 349 f.","se4-c10":"S. 351","se4-c11":"S. 352 f.","se4-c12":"S. 356–358","se4-c13":"S. 353","se4-c14":"S. 361","se4-c15":"S. 361, 382","se4-c16":"S. 362–364","se4-c17":"S. 363 f.","se4-c18":"S. 377 f.","se4-c19":"S. 374–376","se4-c20":"S. 373 f.","se4-c21":"S. 381 f.",
 "se4-c22":"Empfehlung · Broschek 2016, S. 332–338","se4-c23":"Empfehlung · Broschek 2016, S. 340","se4-c24":"Empfehlung · Benz 2005, S. 208–213","se4-c25":"Empfehlung · Benz 2005, S. 205–211","se4-c26":"Empfehlung · K.-A. Schwarz 2019, S. 399–405","se4-c27":"Empfehlung · K.-A. Schwarz 2019, S. 410 f.","se4-c28":"Ergänzung · Fallwissen","se4-c29":"Ergänzung · Fallwissen"});
Object.assign(CARD_INFO,{"se4-c02":"Broschek sieht die Souveränität im Staatenbund als nach oben delegiert: Die Glieder geben Rechte ab, behalten aber die Grundlage.",
 "se4-c13":"Die Zahl nach 1969 nennt, was der Bundesrat selbst als zustimmungsbedürftig ansah.",
 "se4-c29":"Stand 28.12.2026. Vor der Klausur prüfen."});

KREUZ.push(
 {id:"se4-x01", ch:104, stem:"Zu Grundlage und Formen (Folien) gilt:", s:[
  ["Das Grundgesetz garantiert, dass es immer 16 Länder gibt.", false, "Garantiert ist nur, <b>dass</b> es Länder gibt."],
  ["Politikverflechtung liegt im Schaubild näher am Einheitsstaat als der Wettbewerbsföderalismus.", true, "Sie steht auf der Seite der Einheitlichkeit."],
  ["Auch Einheitsstaaten können Aufgaben an Regionen abgeben.", true, "Das heißt Devolution oder Dekonzentration."]]},
 {id:"se4-x02", ch:104, stem:"Zur Politikverflechtungsfalle gilt:", s:[
  ["Scharpf entwickelte den Begriff im Vergleich von Bundesstaat und europäischer Integration.", true, "Sein Aufsatz von 1985 vergleicht beide."],
  ["Die Falle entsteht, weil einzelne Politiker unvernünftig handeln.", false, "Jeder handelt für sich vernünftig, die <b>Struktur</b> führt zum schlechten Ergebnis."],
  ["Nach der Theorie kann sich die Struktur leicht selbst reformieren.", false, "Gerade <b>nicht</b>, deshalb ist es eine Falle."]]},
 {id:"se4-x03", ch:104, stem:"Nach von Beyme/Busch (2023) gilt:", s:[
  ["Der Bundesrat ist rechtlich eine zweite Kammer des Parlaments.", false, "Rechtlich <b>nicht</b>. Politisch ist er stark geworden."],
  ["Die Politikverflechtung ist eine Folge der Ordnung von 1949.", true, "Sie halten sie nicht für eine Fehlentwicklung."],
  ["NRW war 1945 ein historisch gewachsenes Land.", false, "Es ist ein <b>Kunstprodukt</b> der Besatzungszeit."]]},
 {id:"se4-x04", ch:104, stem:"Zu Geld und Reformen gilt:", s:[
  ["Seit 2020 läuft der Ausgleich über die Umsatzsteuer.", true, "Mit Zu- und Abschlägen nach Finanzkraft."],
  ["Die Schuldenbremse kam mit der Föderalismusreform I.", false, "Sie kam <b>2009</b> mit der Reform II."],
  ["Der Bund entscheidet nur über Gesetze, die Länder über alle wichtigen Steuern.", false, "Auch über Steuern entscheidet vor allem der <b>Bund</b>, oft mit Zustimmung des Bundesrates."]]},
 {id:"se4-x05", ch:104, stem:"Zu den Empfehlungen (Broschek, Benz, K.-A. Schwarz, Schmidt) gilt:", s:[
  ["Nach Broschek sind Föderalstaaten immer dezentraler als Einheitsstaaten.", false, "Australien und Großbritannien zeigen das <b>Gegenteil</b>."],
  ["Benz hält die Reform von 2004 nicht für zwangsläufig gescheitert.", true, "Leitidee, Organisation und Führung waren das Problem."],
  ["Die Unitarisierung hat vor allem die Landtage geschwächt.", true, "Die Landesregierungen gewannen über den Bundesrat Einfluss."]]}
);
