/* ================= Seminar, Block VIII (14.01.2027): Europa als normative Macht? =================
   Vor der Sitzung aus den Texten gebaut (Stand 28.12.2026), Folien des Dozenten fehlen noch (ok:false).
   Kern (unmarkiert): Textgrundlage Niemann/Junne (2011), Europa als normative Macht?, S. 103–131, ganz gelesen.
   Empfehlung (EMPF, litbox): Duchêne (1973), S. 1–21; Bull (1982), S. 149–164 samt Kommentaren S. 165–170 (Scan); Manners (2002), S. 235–258; Diez (2005), S. 613–636. Alle vier englisch, Übersetzungen sinngemäß.
   Niemann/Junne schreiben „Moldawien“ und „ESVP“, heute heißt es Moldau und GSVP.
   Lektion se8-15 ist ganz Ergänzung, Stand 28.12.2026, vor der Klausur prüfen. Zum Fall Israel nur belegte Schritte der EU, beide Deutungen zeigen.
   Kommen die Folien: neue Lektionen/Karten mit neuen IDs, bei Widerspruch gilt die Folie. IDs se8-… nie umbenennen. */
UPLOADS.push({c:"se", ch:108, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten", ok:false},
 {k:"Textgrundlage", t:"Niemann/Junne 2011", ok:true}, {k:"Empfehlung", t:"Duchêne 1973", ok:true}, {k:"Empfehlung", t:"Bull 1982", ok:true},
 {k:"Empfehlung", t:"Manners 2002", ok:true}, {k:"Empfehlung", t:"Diez 2005", ok:true}], added:"2026-12-28"});
chOf(108).lit="Textgrundlage: Niemann/Junne (2011), Europa als normative Macht?, S. 103–131. Empfehlungen (alle englisch): Duchêne (1973), The European Community and the Uncertainties of Interdependence; Bull (1982), Civilian Power Europe; Manners (2002), Normative Power Europe; Diez (2005), Constructing the Self and Changing Others. Die Folien der Sitzung am 14.01. kommen danach dazu.";

const FIG_DEBATTE=`<svg viewBox="0 0 360 150" role="img" aria-label="Zeitstrahl: 1972 Duchêne Zivilmacht, 1982 Bull Militär fehlt, 2002 Manners normative Macht, 2005 Diez Blick in den Spiegel, 2011 Niemann und Junne nachprüfen" style="width:100%;max-width:420px;display:block;margin:10px auto;font:12px var(--sans)">
  <line x1="14" y1="75" x2="346" y2="75" style="stroke:var(--accent);stroke-width:2"/>
  <g style="fill:var(--accent)"><circle cx="40" cy="75" r="5"/><circle cx="110" cy="75" r="5"/><circle cx="180" cy="75" r="5"/><circle cx="242" cy="75" r="5"/><circle cx="304" cy="75" r="5"/></g>
  <text x="40" y="30" text-anchor="middle" style="fill:var(--ink);font-weight:600">Duchêne</text><text x="40" y="46" text-anchor="middle" style="fill:var(--ink)">Zivilmacht</text><text x="40" y="62" text-anchor="middle" style="fill:var(--muted)">1972</text>
  <text x="110" y="96" text-anchor="middle" style="fill:var(--muted)">1982</text><text x="110" y="112" text-anchor="middle" style="fill:var(--ink);font-weight:600">Bull</text><text x="110" y="128" text-anchor="middle" style="fill:var(--ink)">Militär fehlt</text>
  <text x="180" y="30" text-anchor="middle" style="fill:var(--ink);font-weight:600">Manners</text><text x="180" y="46" text-anchor="middle" style="fill:var(--ink)">normative Macht</text><text x="180" y="62" text-anchor="middle" style="fill:var(--muted)">2002</text>
  <text x="242" y="96" text-anchor="middle" style="fill:var(--muted)">2005</text><text x="242" y="112" text-anchor="middle" style="fill:var(--ink);font-weight:600">Diez</text><text x="242" y="128" text-anchor="middle" style="fill:var(--ink)">wer redet so?</text>
  <text x="304" y="30" text-anchor="middle" style="fill:var(--ink);font-weight:600">Niemann/Junne</text><text x="304" y="46" text-anchor="middle" style="fill:var(--ink)">nachprüfen</text><text x="304" y="62" text-anchor="middle" style="fill:var(--muted)">2011</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze: fünf Stimmen in einer Debatte</p>`;

const FIG_HEGEMON=`<svg viewBox="0 0 360 212" role="img" aria-label="Vier Felder: links überwiegend soft power, rechts überwiegend hard power, oben Beziehung auf Augenhöhe, unten ungleiche Beziehung. Oben links normative Macht. Unten links sanfter Hegemon. Unten rechts normativer Hegemon, strategischer normativer Hegemon und Realist Power" style="width:100%;max-width:420px;display:block;margin:10px auto;font:12px var(--sans)">
  <text x="134" y="14" text-anchor="middle" style="fill:var(--muted)">eher soft power</text><text x="278" y="14" text-anchor="middle" style="fill:var(--muted)">eher hard power</text>
  <text x="4" y="58" style="fill:var(--muted)">gleich</text><text x="4" y="72" style="fill:var(--muted)">stark</text><text x="4" y="148" style="fill:var(--muted)">ungleich</text>
  <rect x="64" y="24" width="140" height="80" style="fill:var(--accent)"/><g style="fill:none;stroke:var(--accent);stroke-width:1.5"><rect x="208" y="24" width="144" height="80" stroke-dasharray="4 4"/><rect x="64" y="108" width="140" height="98"/><rect x="208" y="108" width="144" height="98"/></g>
  <text x="134" y="60" text-anchor="middle" style="fill:var(--accent-ink);font-weight:600">Normative Macht</text><text x="134" y="78" text-anchor="middle" style="fill:var(--accent-ink)">Normen zählen</text>
  <text x="280" y="68" text-anchor="middle" style="fill:var(--muted)">kein Typ im Text</text>
  <text x="134" y="152" text-anchor="middle" style="fill:var(--ink);font-weight:600">Sanfter Hegemon</text><text x="134" y="170" text-anchor="middle" style="fill:var(--ink)">prägt Normen</text>
  <text x="280" y="130" text-anchor="middle" style="fill:var(--ink);font-weight:600">Normativer Hegemon</text><text x="280" y="156" text-anchor="middle" style="fill:var(--ink);font-weight:600">Strategischer</text><text x="280" y="170" text-anchor="middle" style="fill:var(--ink)">Normen als Tarnung</text><text x="280" y="196" text-anchor="middle" style="fill:var(--ink);font-weight:600">Realist Power</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze nach Tabelle 4-2 (S. 114)</p>`;

LESSONS[108]=[
{id:"se8-1", t:"Worum es geht: Vorbild, Händler oder Großmacht?", html:`
<p class="small muted">Die Sitzung ist erst am 14.01. Grundlage ist der Text von Niemann und Junne (2011). Die Folien von Schwarz kommen später dazu.</p>
<p>In jeder Klasse gibt es verschiedene Arten von Einfluss. Einer ist stark, einer hat Geld, und einer bestimmt einfach, was als cool gilt. Genau diese Frage stellt der Block an die EU: <b>Wodurch wirkt sie in der Welt?</b></p>
<div class="merk"><b>Drei Arten von Macht</b><div class="mrows">
<div><span class="ml">Militärmacht</span><span>wirkt durch Zwang und Waffen</span></div>
<div><span class="ml">Zivilmacht</span><span>wirkt durch Handel, Verträge und Diplomatie</span></div>
<div><span class="ml">Normative Macht</span><span>prägt, was in der Welt als <b>normal</b> gilt</span></div></div></div>
${FIG_DEBATTE}
<h3>Was Niemann und Junne stört (S. 103)</h3>
<ul><li>Über das Konzept wird viel geredet, aber <b>zu wenig nachgeprüft</b>.</li>
<li>Die Debatte ist <b>zu wenig selbstkritisch</b>.</li></ul>
<p>Darum gehen sie so vor: Begriffe klären, Prüffragen entwickeln, zwei Länder testen, dann die ganze Debatte kritisieren. In dieser Reihenfolge gehen auch die nächsten Lektionen.</p>
<div class="merk"><b>Das bleibt hängen</b>Das Fragezeichen im Titel ist ernst gemeint: Ob die EU eine normative Macht ist, muss man prüfen, nicht behaupten.</div>`,
check:[
 {q:"Wodurch wirkt eine normative Macht?", o:["Sie kauft anderen Staaten ihre Waren ab.","Sie prägt, was als normal gilt.","Sie droht mit überlegenen Streitkräften."], a:1, ex:"Es geht um Vorstellungen davon, was sich gehört.",
  w:{0:"Handel ist das typische Mittel einer Zivilmacht.",2:"So wirkt eine Militärmacht."}},
 {q:"Was bemängeln Niemann und Junne an der bisherigen Debatte?", o:["Sie wurde kaum an Fällen überprüft.","Sie hat nur militärische Fragen behandelt.","Sie wurde vor allem in Asien geführt."], a:0, ex:"Dazu kommt, dass sie wenig selbstkritisch war.",
  w:{1:"Im Gegenteil, es ging lange um zivile Mittel.",2:"Sie kritisieren gerade, dass fast nur Europäer mitreden."}}
]},
{id:"se8-2", t:"Zivilmacht Europa: die Idee und ihr Kritiker", html:`
<p>Ein kleiner Laden kann einen großen Konkurrenten nicht verprügeln. Aber er kann gute Verträge schließen und verlässlich sein. So dachte <b>François Duchêne</b> 1972 über Europa.</p>
<h3>Duchênes Gedanke (S. 103 f.)</h3>
<ul><li>Im Kalten Krieg halten sich zwei Atommächte gegenseitig in Schach. Militär <b>verliert an Wert</b>.</li>
<li>Die Staaten hängen wirtschaftlich immer stärker voneinander ab. Das nennt man <b>Interdependenz</b>.</li>
<li>Europa ist <b>wirtschaftlich stark, militärisch schwach</b>. Es hat ein Interesse daran, Konflikte mit Regeln zu lösen.</li></ul>
<h3>Bulls Gegenrede von 1982</h3>
<p><b>Hedley Bull</b> hält „Zivilmacht“ für einen <b>Widerspruch in sich</b>. Wirtschaftskraft nützt nur, solange die Militärmächte darauf verzichten, Gewalt einzusetzen. Er rät Westeuropa zu mehr Unabhängigkeit bei der Verteidigung.</p>
<h3>Genauer gefasst: vier Merkmale nach Karen Smith (S. 104)</h3>
<ol class="gl"><li><b>Zivile Mittel</b>, zum Beispiel Handel</li>
<li><b>Zivile Ziele</b>, zum Beispiel Zusammenarbeit und Völkerrecht</li>
<li><b>Weiche Art</b>, sie einzusetzen: anziehen und überzeugen, also <b>Soft Power</b></li>
<li><b>Demokratische Kontrolle</b> der Außenpolitik</li></ol>
<p>Hanns Maull hatte den Begriff schon 1990 geschärft, am Beispiel von <b>Deutschland und Japan</b>.</p>
<div class="merk"><b>Das bleibt hängen</b>Duchêne sagt: Handel statt Panzer. Bull sagt: Das geht nur, solange andere ihre Panzer stehen lassen.</div>`,
check:[
 {q:"Warum hielt Bull die „Zivilmacht Europa“ für einen Widerspruch?", o:["Europa trieb damals kaum Handel mit anderen.","Zivile Ziele lehnte er grundsätzlich ab.","Ohne Militär hängt der Einfluss von anderen ab."], a:2, ex:"Wirtschaftskraft wirkt nur, solange Militärmächte stillhalten.",
  w:{0:"Die Wirtschaftskraft bestritt er nicht.",1:"Ihm ging es um die fehlenden Mittel, nicht um die Ziele."}},
 {q:"Welches Merkmal gehört nach Karen Smith zur Zivilmacht?", o:["Demokratische Kontrolle der Außenpolitik","Eine gemeinsame europäische Armee","Einstimmige Beschlüsse im Rat"], a:0, ex:"Dazu kommen zivile Mittel, zivile Ziele und ihr weicher Einsatz.",
  w:{1:"Das wäre ein militärisches Mittel.",2:"Abstimmungsregeln kommen in ihrer Liste nicht vor."}}
]},
{id:"se8-3", t:"Zivilmacht mit Soldaten: Geht das?", html:`
<p>Eine Schulleiterin löst Streit immer mit Gesprächen. Eines Tages stellt sie einen Sicherheitsdienst ein. Ist sie noch dieselbe? Oder wird sie dadurch erst ernst genommen? Genau so streitet die Forschung, seit die EU <b>eigene militärische Mittel</b> aufbaut (S. 105).</p>
<div class="merk"><b>Zwei Lager</b><div class="mrows">
<div><span class="ml">Es stärkt</span><span>Auf die <b>Ziele</b> kommt es an. Militär kann zivile Werte schützen. So Stavridis und Larson. Auch Maull hielt an Deutschland als Zivilmacht fest, trotz des Einsatzes gegen Serbien 1999.</span></div>
<div><span class="ml">Es schwächt</span><span>Die EU verliert ihr <b>klares Profil</b> und ihren Vorteil als besonderer Akteur. So Karen Smith und Zielonka.</span></div></div></div>
<p>Larson dreht den Gedanken um: Ohne Militär ist die EU nur zivil, weil sie nicht anders <b>kann</b>. Mit Militär wäre sie zivil, weil sie es <b>will</b>.</p>
<h3>Der Vorschlag von Niemann und Junne: drei Begriffe statt einem</h3>
<ul><li><b>Zivilmacht:</b> zivile Mittel, zivile Ziele, Soft Power</li>
<li><b>Zivilisierende Macht:</b> zivile Ziele, aber auch militärische Mittel und Druck erlaubt</li>
<li><b>Militärmacht:</b> militärische Mittel und Ziele, Zwang, keine demokratische Kontrolle</li></ul>
<p>Alle drei sind <b>Idealtypen</b>. Das sind gedachte Reinformen, an denen man die Wirklichkeit misst. In Reinform kommt keine vor.</p>
<div class="merk"><b>Das bleibt hängen</b>Wer mit Soldaten zivile Ziele verfolgt, ist nach diesem Text keine Zivilmacht, sondern eine zivilisierende Macht.</div>`,
check:[
 {q:"Was unterscheidet die „zivilisierende Macht“ von der Zivilmacht?", o:["Sie verfolgt militärische Ziele.","Sie darf auch militärische Mittel nutzen.","Sie verzichtet auf demokratische Kontrolle."], a:1, ex:"Die Ziele bleiben zivil, die Auswahl der Mittel wird größer.",
  w:{0:"Militärische Ziele kennzeichnen die Militärmacht.",2:"Demokratisch kontrolliert sind beide."}},
 {q:"Was befürchten Karen Smith und Zielonka?", o:["Die EU gibt ihre Handelsmacht an die USA ab.","Die EU wird von der NATO ausgeschlossen.","Die EU verliert durch Militär ihr klares Profil."], a:2, ex:"Gerade ihr ziviler Charakter hebt sie aus ihrer Sicht hervor.",
  w:{0:"Um den Handel mit den USA geht es hier nicht.",1:"Ein Ausschluss spielt im Text keine Rolle."}}
]},
{id:"se8-4", t:"Normative Macht: Wer sagt, was normal ist?", html:`
<p>Früher rauchten Lehrkräfte im Lehrerzimmer. Heute wäre das undenkbar. Niemand droht mit Gewalt, trotzdem hat sich verschoben, was als normal gilt. Wer so etwas bewirkt, hat <b>normative Macht</b>.</p>
<h3>Die Definition von Ian Manners, 2002 (S. 106)</h3>
<p>Normative Macht ist die Fähigkeit, zu <b>bestimmen, was in der Weltpolitik als normal gilt</b>. Manners will weg von der Frage, wie sehr die EU einem Staat ähnelt. Ihn interessieren Ideen. Sein Beleg: Der Ostblock brach 1989 nicht unter Waffen zusammen, sondern weil kaum noch jemand an seine <b>Normen</b> glaubte.</p>
<h3>Warum gerade die EU?</h3>
<ol class="gl"><li><b>Geschichte:</b> gegründet als Antwort auf den Krieg</li>
<li><b>Hybrides Gebilde:</b> teils überstaatlich, teils zwischenstaatlich</li>
<li><b>Verträge:</b> Werte stehen im Recht der Union</li></ol>
<div class="merk"><b>Neun Normen (S. 107)</b><div class="mrows">
<div><span class="ml">Fünf Hauptnormen</span><span>Frieden, Freiheit, Demokratie, Rechtsstaatlichkeit, Menschenrechte</span></div>
<div><span class="ml">Vier Nebennormen</span><span>soziale Solidarität, Antidiskriminierung, nachhaltige Entwicklung, gute Regierungsführung</span></div></div></div>
<h3>Drei Behauptungen in einer (S. 107)</h3>
<ul><li><b>Sein:</b> Die EU <b>ist</b> eine Kraft, die Normen verändert.</li>
<li><b>Handeln:</b> Sie <b>verhält</b> sich auch so.</li>
<li><b>Sollen:</b> Sie <b>sollte</b> ihre Normen verbreiten.</li></ul>
<p>In der Debatte fällt dafür oft der Ausdruck <b>„force for good“</b>, eine Kraft für das Gute.</p>
<div class="merk"><b>Das bleibt hängen</b>Manners beschreibt die EU nicht nur, er wünscht sich auch etwas von ihr. Hier setzt die Kritik an.</div>`,
check:[
 {q:"Warum verweist Manners auf das Jahr 1989?", o:["Es zeigt die Macht von Ideen.","Es zeigt den Nutzen der Abschreckung.","Es zeigt den Erfolg der Osterweiterung."], a:0, ex:"Der Ostblock zerfiel, als seine Normen nicht mehr überzeugten.",
  w:{1:"Militärische Stärke hält er dabei gerade nicht für entscheidend.",2:"Die Osterweiterung kam erst 2004."}},
 {q:"Welche Norm zählt Manners zu den fünf Hauptnormen?", o:["Nachhaltige Entwicklung","Soziale Solidarität","Rechtsstaatlichkeit"], a:2, ex:"Dazu kommen Frieden, Freiheit, Demokratie und Menschenrechte.",
  w:{0:"Sie gehört zu den vier Nebennormen.",1:"Auch sie steht bei den Nebennormen."}}
]},
{id:"se8-5", t:"Zivil oder normativ? Und was Kritiker einwenden", html:`
<p>Zivilmacht und normative Macht klingen ähnlich. Beide kommen ohne Panzer aus. Der Unterschied: Die eine zählt, was du <b>hast</b>, die andere, was du in den <b>Köpfen</b> bewirkst.</p>
<div class="merk"><b>Der Vergleich (S. 107)</b><div class="mrows">
<div><span class="ml">Zivilmacht</span><span>stützt sich auf greifbare Mittel wie Wirtschaftskraft, will eher <b>bewahren</b></span></div>
<div><span class="ml">Normative Macht</span><span>stützt sich auf Ideen, will <b>verändern</b></span></div>
<div><span class="ml">Gemeinsam</span><span>Beide setzen vor allem auf Soft Power.</span></div></div></div>
<p>Eine Zivilmacht muss nicht nach Normen handeln. Eine normative Macht muss aber überwiegend zivil sein.</p>
<h3>Vier Kritiken an der „normativen Macht“ (S. 107 f.)</h3>
<ul><li><b>Bicchi, Eurozentrismus:</b> Die EU überträgt ihre eigenen Lösungen auf andere und nennt sie universell. Ihr Titel dazu lautet sinngemäß „Unsere Größe passt allen“.</li>
<li><b>Sjursen, Schönfärberei:</b> Die Forschung beschreibt die EU so, wie diese sich selbst gern sieht. Das sollte misstrauisch machen. Außerdem <b>fehlen klare Prüfkriterien</b>.</li>
<li><b>Hyde-Price, Realismus:</b> Die EU ist ein Werkzeug ihrer mächtigen Mitglieder. Sie übt in der Nachbarschaft gemeinsam Vorherrschaft aus.</li>
<li><b>Nicolaïdis und Howse, EUtopie:</b> Die EU wirbt draußen für ein Ideal, dem sie drinnen selbst nicht entspricht. Sie müsste sich zuerst an die eigene Utopie halten.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Vier Kurzformeln: zu europäisch, zu schön, zu mächtig, zu widersprüchlich.</div>`,
check:[
 {q:"Welcher Einwand stammt von Bicchi?", o:["Die EU verfügt über zu wenig Geld.","Die EU hält eigene Normen für universell.","Die EU richtet sich ganz nach den USA."], a:1, ex:"Das nennt man Eurozentrismus.",
  w:{0:"Um Geld geht es in ihrer Kritik nicht.",2:"Das wäre ein anderer Vorwurf. Bicchi kritisiert den Blick von Europa aus."}},
 {q:"Was meint der Begriff „EUtopie“?", o:["Die EU wirbt für ein Ideal, das sie selbst verfehlt.","Die EU will zu einem einzigen Bundesstaat werden.","Die EU träumt von einer Welt ohne jeden Handel."], a:0, ex:"Innen und außen müssten zusammenpassen.",
  w:{1:"Das wäre eine Zukunftsidee für die Integration, nicht der Kern des Vorwurfs.",2:"Handel gehört zu ihren wichtigsten Mitteln."}}
]},
{id:"se8-6", t:"Drei Prüffragen: Woran erkennt man normative Macht?", html:`
<p>Ein Freund sagt: „Ich bin total hilfsbereit.“ Du würdest drei Dinge prüfen. Hilft er wirklich? Tut er es ohne Hintergedanken? Und fragt er vorher, was du brauchst? Genau diese drei Fragen stellen Niemann und Junne an die EU (S. 108–112).</p>
<ol class="gl"><li><b>Wirkung:</b> Prägt die EU wirklich, was anderswo als normal gilt?</li>
<li><b>Motiv:</b> Geht es ihr um die Norm oder um den eigenen Vorteil?</li>
<li><b>Umgang:</b> Hört sie zu, oder verteilt sie Einheitslösungen?</li></ol>
<h3>1. Wirkung (S. 109 f.)</h3>
<ul><li>Hat sich etwas geändert? Spuren sind <b>Reden, Gesetze, Lehrpläne, Umfragen</b>.</li>
<li>Ein neues Gesetz allein reicht nicht. Vielleicht wurde es nur für die EU beschlossen.</li>
<li>War es <b>die EU</b>? Oder die USA, die Weltbank, das Land selbst? Hier hilft der Zeitpunkt.</li></ul>
<h3>2. Motiv (S. 110 f.)</h3>
<ul><li>Steht die Norm im <b>Zentrum</b> der Beziehung oder am Rand?</li>
<li><b>Kostet</b> sie die EU etwas? Wer Menschenrechte trotz drohender Nachteile im Handel anspricht, meint es eher ernst.</li>
<li>Gelten <b>doppelte Standards</b>, zwischen innen und außen oder zwischen verschiedenen Ländern?</li></ul>
<h3>3. Umgang (S. 112)</h3>
<ul><li><b>Inklusivität:</b> Betroffene Staaten dürfen mitreden.</li>
<li><b>Reflexivität:</b> Die EU prüft die Folgen ihres Handelns und passt sich an.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Wirkung, Motiv, Umgang. Mit diesen drei Wörtern kannst du im Essay jeden Fall prüfen.</div>`,
check:[
 {q:"Was wäre ein starkes Zeichen für ein echtes normatives Motiv?", o:["Die EU erwähnt die Norm in vielen Reden.","Die Norm nützt zugleich ihrer Wirtschaft.","Die EU nimmt für die Norm Nachteile in Kauf."], a:2, ex:"Wer Kosten trägt, folgt nicht bloß dem eigenen Vorteil.",
  w:{0:"Worte allein genügen nicht, sie müssen zu Taten passen.",1:"Dann bleibt offen, ob Norm oder Interesse den Ausschlag gab."}},
 {q:"Was bedeutet Reflexivität?", o:["Die EU bedenkt Folgen und passt sich an.","Betroffene Staaten sitzen mit am Tisch.","Andere Staaten ahmen die EU von selbst nach."], a:0, ex:"Es geht um den kritischen Blick auf das eigene Handeln.",
  w:{1:"Das ist Inklusivität.",2:"Das wäre Anziehungskraft, also Soft Power."}}
]},
{id:"se8-7", t:"Zwischen Vorbild und Vormacht: fünf Idealtypen", html:`
<p>Zwei Kinder tauschen Karten. Sind sie gleich alt, können beide Nein sagen. Ist eines viel älter, wirkt schon ein freundlicher Vorschlag wie ein Befehl. Deshalb fragen Niemann und Junne nicht nur nach Normen, sondern auch nach dem <b>Kräfteverhältnis</b>.</p>
<h3>Drei Kriterien (S. 113)</h3>
<ol class="gl"><li><b>Normativität:</b> Wie gut besteht die EU die drei Prüffragen?</li>
<li><b>Symmetrie:</b> Verhandeln beide auf Augenhöhe?</li>
<li><b>Mittel:</b> eher <b>Soft Power</b> (Anziehung, Argumente) oder eher <b>Hard Power</b> (Drohung, Sanktion, Gewalt)? Dazwischen liegen Anreize.</li></ol>
${FIG_HEGEMON}
<div class="merk"><b>Fünf Typen (S. 114)</b><div class="mrows">
<div><span class="ml">Normative Macht</span><span>Normen wichtig, Augenhöhe, Soft Power</span></div>
<div><span class="ml">Sanfter Hegemon</span><span>prägt Normen, ist überlegen, nutzt Soft Power</span></div>
<div><span class="ml">Normativer Hegemon</span><span>meint die Normen ernst, ist überlegen, nutzt Hard Power</span></div>
<div><span class="ml">Strategischer normativer Hegemon</span><span>redet von Normen, verfolgt aber Interessen. Getarnte Machtpolitik</span></div>
<div><span class="ml">Realist Power</span><span>Interessen vor Normen, überlegen, Hard Power</span></div></div></div>
<p>Ein <b>Hegemon</b> ist ein klar überlegener Akteur. Er begrenzt, was andere durchsetzen können. Er braucht dafür nicht unbedingt Zwang: Oft genügt es, dass andere ihn als rechtmäßig und attraktiv ansehen.</p>
<div class="merk"><b>Das bleibt hängen</b>Echte normative Macht braucht Augenhöhe. Fehlt sie, spricht man besser von einem Hegemon.</div>`,
check:[
 {q:"Was trennt den sanften Hegemon von der normativen Macht?", o:["Die Überlegenheit gegenüber dem Partner","Der Einsatz von Drohungen und Gewalt","Das völlige Fehlen von Normen"], a:0, ex:"Beide nutzen vor allem Soft Power, aber der Hegemon ist klar stärker.",
  w:{1:"Harte Mittel kennzeichnen eher die anderen Hegemone.",2:"Auch er prägt Normen."}},
 {q:"Was macht den strategischen normativen Hegemon aus?", o:["Er meint die Normen ernst und setzt sie hart durch.","Er redet von Normen, verfolgt aber Interessen.","Er wirkt durch Anziehung und kommt ohne Druck aus."], a:1, ex:"Der Text spricht von getarnter Machtpolitik.",
  w:{0:"So handelt der normative Hegemon.",2:"So handelt der sanfte Hegemon."}}
]},
{id:"se8-8", t:"Der Test: Bosnien-Herzegowina und Moldau", html:`
<p>Jetzt wird geprüft. Niemann und Junne stützen sich auf zwei Masterarbeiten von 2008. Beide Länder liegen vor der Tür der EU und sind ihr weit unterlegen. <b>Augenhöhe gibt es also von Anfang an nicht</b> (S. 115).</p>
<h3>Bosnien-Herzegowina: Norm Frieden (S. 115–119)</h3>
<ul><li><b>Wirkung:</b> Frieden ist zur Norm geworden. Daran hatten aber auch USA, UNO und NATO großen Anteil.</li>
<li><b>Motiv:</b> Innen und außen gilt dieselbe Norm. Stabilität nützt der EU allerdings auch selbst. Und warum setzt sie sich hier so ein und in Afrika weniger?</li>
<li><b>Umgang:</b> Bosnische Politiker hatten kaum eine Stimme. Der Hohe Repräsentant war zugleich Beauftragter der EU. Sie verhandelte praktisch <b>mit sich selbst</b>.</li>
<li><b>Mittel:</b> überwiegend hart, mit Beitrittsaussicht und Drohungen</li></ul>
<h3>Moldau: Normen Demokratie und gute Regierungsführung (S. 116–119)</h3>
<ul><li><b>Wirkung:</b> langsamer Wandel, vor allem durch die EU. Manche Gesetze wurden aber nur <b>„für die EU“</b> beschlossen.</li>
<li><b>Motiv:</b> Die Normen stehen im Zentrum. Doch die EU verlangt bei der Korruption mehr, als viele ihrer Mitglieder selbst leisten.</li>
<li><b>Umgang:</b> gemischt. Es gab Austausch, aber wenig Zeit zum Mitgestalten.</li>
<li><b>Mittel:</b> Mischung, meist Anreize statt Strafen</li></ul>
<div class="merk"><b>Das Ergebnis (S. 119 f.)</b>In beiden Fällen ist die EU eher eine Art <b>Hegemon</b> als eine normative Macht. Kein Idealtyp passt genau, es sind Mischungen.</div>
<div class="ergbox"><b>Ergänzung</b>Der Text schreibt „Moldawien“, heute sagt man Republik Moldau. Seither hat sich viel bewegt: Moldau verhandelt über den Beitritt, Bosnien-Herzegowina ist Kandidat (Block VII).</div>
<div class="merk"><b>Das bleibt hängen</b>Bosnien: Wandel ja, aber nicht nur durch die EU. Moldau: Wandel durch die EU, aber oft nur auf dem Papier.</div>`,
check:[
 {q:"Warum ist Bosnien-Herzegowina kein klarer Beleg für normative Macht der EU?", o:["Frieden gilt dort bis heute nicht als Norm.","Die EU hat sich dort kaum engagiert.","Auch andere Akteure bewirkten den Wandel."], a:2, ex:"USA, UNO und NATO waren mindestens ebenso wichtig.",
  w:{0:"Der Normenwandel wird im Text klar bejaht.",1:"Sie übernahm sogar zentrale Aufgaben im Land."}},
 {q:"Was zeigt in Moldau, dass Normen noch nicht verinnerlicht waren?", o:["Das Land wandte sich ganz Russland zu.","Manche Gesetze entstanden nur „für die EU“.","Die EU sprach das Thema Demokratie nie an."], a:1, ex:"Außerdem haperte es an der Umsetzung.",
  w:{0:"Davon berichtet der Text nicht.",2:"Demokratie stand sogar im Mittelpunkt der Beziehung."}}
]},
{id:"se8-9", t:"Kritik I: Der Blick in den eigenen Spiegel", html:`
<p>Wer nach der Schule erzählt, wie mutig er dem Rektor die Meinung gesagt hat, will vielleicht gar nicht den Rektor überzeugen, sondern seine Freunde. So ähnlich deuten Niemann und Junne manche Auftritte europäischer Politik (S. 120 f.).</p>
<h3>Was sie nicht bestreiten</h3>
<p>Die EU wirkt als <b>Friedensprojekt</b> anziehend. Und auf <b>Beitrittsländer</b> hat sie großen Einfluss. Als Leitbild finden sie die normative Macht sogar gut. Sie warnen nur davor, das <b>Leitbild mit der Wirklichkeit zu verwechseln</b>.</p>
<h3>Drei Einwände zur Perspektive</h3>
<ol class="gl"><li><b>Nabelschau (S. 121):</b> Spricht ein Politiker in China die Menschenrechte an, gilt das oft den <b>Wählern zu Hause</b>. Auch die Forschung führen fast nur Europäer. Wäre die EU so besonders, müsste das doch auch anderen auffallen.</li>
<li><b>Schatten der USA (S. 122 f.):</b> Von außen wirkt die EU meist als <b>Teil des Westens</b>, mit gleicher Botschaft in freundlicherem Ton. Das Bild dafür: <b>guter Polizist, böser Polizist</b>. Verstößt die USA gegen Normen, die auch die EU vertritt, leidet deren Ansehen mit.</li>
<li><b>Konkurrenz (S. 123–125):</b> Andere setzen ebenfalls Normen: <b>Weltbank, IWF und WTO</b> mit harten Auflagen, <b>China</b> mit Geld ohne Einmischung, <b>Malaysia</b> als Vorbild für Ghana.</li></ol>
<p>Dazu ein <b>Paradox</b>: Die EU setzt stark auf internationale Organisationen. Trotzdem haben die USA dort oft mehr Einfluss.</p>
<div class="merk"><b>Das bleibt hängen</b>Normative Macht ist kein Monopol der EU. Und ob sie wirkt, entscheiden die anderen.</div>`,
check:[
 {q:"Warum schwächt Chinas Angebot nach dem Text den Einfluss der EU?", o:["China verlangt noch strengere Reformen.","China gibt Geld ohne politische Auflagen.","China verbietet den Handel mit der EU."], a:1, ex:"Regierungen können so dem Druck anderer ausweichen.",
  w:{0:"China wirbt gerade mit Nichteinmischung.",2:"Ein solches Verbot nennt der Text nicht."}},
 {q:"Was bestreiten Niemann und Junne nicht?", o:["Den Einfluss der EU auf Beitrittsländer","Die Wirkung der EU in ganz Asien","Die Eigenständigkeit der EU von den USA"], a:0, ex:"Hier ist die Wirkung für sie offensichtlich.",
  w:{1:"Dort sehen sie kaum normative Macht.",2:"Genau diese stellen sie infrage."}}
]},
{id:"se8-10", t:"Kritik II: Wie weit reicht der Arm der EU?", html:`
<p>Ein WLAN-Router funkt stark im Wohnzimmer, schwächer im Garten und gar nicht mehr an der Bushaltestelle. So beschreibt der Text die Wirkung der EU.</p>
<h3>1. Begrenzt im Raum (S. 125 f.)</h3>
<ul><li><b>Stark:</b> bei Ländern, die beitreten wollen</li>
<li><b>Spürbar:</b> Türkei, zum Teil Marokko und Tunesien</li>
<li><b>Schwach oder gar nicht:</b> Belarus, Naher Osten, die meisten Länder Afrikas, Asien, Lateinamerika</li></ul>
<p><b>Beispiel Nigeria:</b> In den Papieren stehen Demokratie und Menschenrechte, im Alltag zählt das <b>Öl</b>. Außerdem braucht das Land kaum Hilfsgelder. Der EU fehlt also ein Druckmittel.</p>
<h3>2. Begrenzt im Inhalt (S. 126 f.)</h3>
<ul><li><b>Eher stark</b> in „weichen“ Bereichen wie Umwelt, Bildung und Gesundheit. Das ist eine Vermutung der Autoren.</li>
<li><b>Eher schwach</b> bei Steuern, Größe des Staates und Außenhandel</li></ul>
<h3>3. Sie steht sich selbst im Weg (S. 127)</h3>
<ul><li>Viele Stellen der EU arbeiten <b>nebeneinander her</b>. Im Kosovo waren es rund zwanzig.</li>
<li>Handels- und Energiepolitik kann <b>zunichtemachen</b>, was die Förderung der Demokratie aufbaut.</li></ul>
<h3>Das Fazit (S. 127 f.)</h3>
<p>In der Nachbarschaft übt die EU eine <b>„soft hegemony“</b> aus. Sie lockt mit Markt und Mitgliedschaft statt mit Gewalt. Außerhalb davon wird ein Anspruch erhoben, den sie <b>nicht einlösen</b> kann.</p>
<div class="merk"><b>Das bleibt hängen</b>Je weiter weg vom Beitritt, desto schwächer die normative Macht. Als Leitbild wertvoll, als Beschreibung der Welt zu groß.</div>`,
check:[
 {q:"Warum ist die EU laut Text gegenüber Nigeria so zurückhaltend?", o:["Das Land hat einen Antrag auf Beitritt gestellt.","Nigeria ist bereits eine gefestigte Demokratie.","Öl zählt, und es fehlt an Druckmitteln."], a:2, ex:"Dazu kommt die Bedeutung des Landes für die ganze Region.",
  w:{0:"Beitreten können nur europäische Staaten.",1:"Es geht gerade um Mängel bei der Demokratie."}},
 {q:"In welchem Bereich vermuten die Autoren eher starken Einfluss der EU?", o:["Umweltpolitik","Steuerpolitik","Größe der Verwaltung"], a:0, ex:"In „weichen“ Bereichen hat sie viele Erfahrungen zu bieten.",
  w:{1:"Steuern gehören zum Kern der nationalen Politik.",2:"Auch hier sind Weltbank und WTO mindestens ebenso wichtig."}}
]},
{id:"se8-11", t:"Duchêne: Woher die Idee kommt", html:`${EMPF("Duchêne 1973, S. 1–21, englisch")}
<p>Stell dir vor, ein früherer Boxweltmeister kann nicht mehr kämpfen. Er könnte dem Titel nachtrauern. Oder er wird Trainer und prägt den Sport auf neue Weise. So sieht <b>Duchêne</b> 1973 das alte Europa.</p>
<div class="litbox"><b>Drei Wege, zwei davon Sackgassen</b><ul>
<li><b>Europäische Supermacht:</b> bräuchte eigene Atomwaffen und einen europäischen Präsidenten, der darüber entscheidet. Dafür gibt es keinen Konsens. Der Versuch würde spalten (S. 8–13).</li>
<li><b>Neutralität:</b> Eine so große Wirtschaft kann sich nicht heraushalten. Jedes Land würde für sich mit Moskau verhandeln (S. 13–15).</li>
<li><b>Gemeinsames Handeln:</b> der Weg, der die Gemeinschaft überhaupt geschaffen hat (S. 15 ff.)</li></ul></div>
<h3>Der Kern (S. 19 f.)</h3>
<ul><li>Europa ist reich an Wirtschaftskraft und arm an Waffen.</li>
<li>Seine Bürger wollen nach zwei Weltkriegen <b>keine Militärmacht</b> mehr sein.</li>
<li>Deshalb soll es die Beziehungen zwischen Staaten <b>„domestizieren“</b>: Regeln, Verträge und gemeinsame Verantwortung, wie man sie aus der Innenpolitik kennt, sollen auch nach außen gelten.</li></ul>
<p>Dazu gehört für ihn auch soziale Gerechtigkeit, zu Hause und gegenüber armen Ländern. Und eine Warnung: Verbreitet Europa zivile und demokratische Maßstäbe nicht selbst, wird es <b>zum Opfer der Machtpolitik</b> anderer (S. 20).</p>
<div class="ergbox"><b>Ergänzung</b>Der Begriff Zivilmacht taucht bei Duchêne schon 1972 in einem anderen Aufsatz auf. Deshalb steht in der Literatur mal 1972, mal 1973.</div>
<div class="merk"><b>Das bleibt hängen</b>Domestizieren heißt hier: Außenpolitik soll so geregelt ablaufen wie Innenpolitik.</div>`,
check:[
 {q:"Was meint Duchêne mit „domestizieren“?", o:["Europa soll sich ganz aus der Weltpolitik zurückziehen.","Europa soll vor allem eigene Waren kaufen.","Zwischen Staaten sollen Regeln gelten wie im Inland."], a:2, ex:"Verträge und gemeinsame Verantwortung statt Machtkampf.",
  w:{0:"Neutralität hält er für unrealistisch.",1:"Mit Einkaufsregeln hat der Begriff nichts zu tun."}},
 {q:"Warum lehnt Duchêne eine europäische Supermacht ab?", o:["Der Konsens fehlt, der Versuch würde spalten.","Die Wirtschaft Europas ist dafür zu klein.","Die USA haben sie vertraglich verboten."], a:0, ex:"Sie bräuchte Atomwaffen und eine gemeinsame Führung.",
  w:{1:"Wirtschaftlich hält er Europa für eine der größten Mächte.",2:"Von einem solchen Vertrag ist keine Rede."}}
]},
{id:"se8-12", t:"Bull: Ohne eigene Verteidigung kein eigener Weg", html:`${EMPF("Bull 1982, S. 149–170, englisch")}
<p>Solange deine Eltern die Miete zahlen, bestimmen sie mit. So sieht <b>Hedley Bull</b> Westeuropa 1982: reich, aber unter dem Schutz der USA. Sein Text ist vor allem ein Vorschlag zur <b>Verteidigungspolitik</b>.</p>
<h3>Sein Ausgangspunkt (S. 150 f.)</h3>
<p>Die Hoffnungen der 1970er-Jahre hält er für überholt, weil die <b>Machtpolitik zurück</b> ist. „Europa“ sei kein eigener Akteur. Es handeln die Staaten.</p>
<div class="litbox"><b>Drei Gründe für mehr eigene Verteidigung</b><ul>
<li><b>Andere Interessen als die USA:</b> Unter Präsident Reagan sieht er die Entspannung in Gefahr (S. 152–154).</li>
<li><b>Die Sowjetunion:</b> Frieden beruht für ihn auf einem Gleichgewicht der Kräfte. Fällt es weg, können sich auch Absichten ändern (S. 154–156).</li>
<li><b>Selbstachtung:</b> Wer reich ist, sollte seine Sicherheit nicht dauerhaft anderen überlassen (S. 156).</li></ul></div>
<h3>Sein Vorschlag (S. 157–164)</h3>
<ul><li>eigene <b>nukleare Abschreckung</b>, aufgebaut auf Großbritannien und Frankreich</li>
<li>stärkere <b>konventionelle Truppen</b></li>
<li>eine größere Rolle für <b>Westdeutschland</b></li>
<li>ein westeuropäisches <b>Bündnis im Bündnis</b>, also innerhalb der NATO</li></ul>
<h3>Zwei Antworten im selben Heft (S. 165–170)</h3>
<ul><li><b>Moïsi:</b> wünschenswert, aber kaum machbar. Europa stehen die USA wegen gemeinsamer <b>Werte</b> näher als Moskau.</li>
<li><b>Hacke:</b> Dafür gäbe es in keinem Land eine Mehrheit. Außerdem könne der Plan die NATO beschädigen.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Bull ist nicht gegen Europa. Er will ein Europa, das sich selbst schützen kann.</div>`,
check:[
 {q:"Was schlägt Bull vor?", o:["Den sofortigen Austritt aus der NATO","Ein europäisches Bündnis innerhalb der NATO","Den Verzicht auf alle Atomwaffen"], a:1, ex:"Er spricht von einem Bündnis im Bündnis.",
  w:{0:"Den Schutz der USA hält er noch lange für nötig.",2:"Er will sogar eine eigene europäische Abschreckung."}},
 {q:"Was wendet Hacke gegen Bull ein?", o:["Westdeutschland habe gar keine Armee.","Die Sowjetunion sei gar keine Bedrohung.","Für den Plan fehle überall eine Mehrheit."], a:2, ex:"Aufrüstung wäre in der Wirtschaftskrise kaum durchzusetzen.",
  w:{0:"Westdeutschland stellte damals große Teile der Landstreitkräfte.",1:"Er wirft Bull vor, diese Gefahr zu knapp zu behandeln."}}
]},
{id:"se8-13", t:"Manners: Wie Normen wandern", html:`${EMPF("Manners 2002, S. 235–258, englisch")}
<p>Eine Mode verbreitet sich auf viele Arten: Man sieht sie zufällig, liest darüber, bekommt sie geschenkt oder muss sie als Uniform tragen. <b>Ian Manners</b> fragt, wie Normen der EU in andere Länder gelangen.</p>
<div class="litbox"><b>Sechs Wege der Verbreitung (S. 244 f.)</b><ul>
<li><b>Ansteckung:</b> Andere ahmen die EU ungeplant nach, etwa der Mercosur in Südamerika.</li>
<li><b>Information:</b> Erklärungen und Strategien</li>
<li><b>Verfahren:</b> feste Beziehungen, vor allem der Beitritt</li>
<li><b>Übertragung:</b> Handel, Hilfe, Geld mit Bedingungen</li>
<li><b>Präsenz:</b> Delegationen und Missionen vor Ort</li>
<li><b>Kultureller Filter:</b> Das Land selbst entscheidet mit, was es annimmt, anpasst oder ablehnt.</li></ul></div>
<h3>Sein Paradebeispiel: die Todesstrafe (S. 245–252)</h3>
<ul><li>Aus einer Frage des Strafrechts wurde eine Frage der <b>Menschenrechte</b>.</li>
<li>Seit 1998 hat die EU <b>Leitlinien</b> dazu und spricht das Thema weltweit an.</li>
<li><b>Beitrittsländer</b> wie Polen oder Zypern schafften sie ab, ebenso die <b>Ukraine</b>. China und die USA überzeugte die EU nicht.</li></ul>
<h3>Warum das für ihn echte normative Macht ist (S. 252 f.)</h3>
<ul><li>Die EU hat davon <b>keinen materiellen Vorteil</b>.</li>
<li>Sie legt sich auch mit <b>Partnern</b> wie den USA und Japan an. Darum sei es kein getarnter Kulturimperialismus.</li></ul>
<p>Sein zentraler Satz: Entscheidend ist nicht, was die EU tut oder sagt, sondern <b>was sie ist</b>.</p>
<div class="merk"><b>Das bleibt hängen</b>Wer festlegt, was normal ist, hat nach Manners die größte Macht überhaupt.</div>`,
check:[
 {q:"Warum wählt Manners das Beispiel Todesstrafe?", o:["Die EU verdient daran nichts.","Die USA unterstützen die EU dabei.","Alle Staaten der Welt stimmten zu."], a:0, ex:"Ein materielles Interesse scheidet als Erklärung aus.",
  w:{1:"Die USA halten an ihr fest und stehen hier gegen die EU.",2:"Viele Staaten lehnen die Abschaffung ab."}},
 {q:"Was bedeutet der „kulturelle Filter“?", o:["Die EU zensiert Berichte aus Drittstaaten.","Nur Staaten mit gleicher Religion machen mit.","Ein Land nimmt Normen an, ändert sie oder lehnt ab."], a:2, ex:"Normen kommen nie ungefiltert an.",
  w:{0:"Mit Zensur hat der Begriff nichts zu tun.",1:"Von Religion hängt er nicht ab. Es geht um Wissen und Identität vor Ort."}}
]},
{id:"se8-14", t:"Diez: Wer „wir“ sagt, schafft auch „die anderen“", html:`${EMPF("Diez 2005, S. 613–636, englisch")}
<p>„Bei uns zu Hause ist immer aufgeräumt.“ Der Satz lobt nicht nur die eigene Familie. Er sagt auch: Bei anderen ist es das nicht. <b>Thomas Diez</b> fragt deshalb nicht, ob die EU eine normative Macht <b>ist</b>, sondern was passiert, wenn man sie so <b>nennt</b>.</p>
<h3>Drei Thesen (S. 635)</h3>
<ol class="gl"><li><b>Verwandt:</b> Zivilmacht und normative Macht gehören zusammen. Zivilmacht ist eine Form davon.</li>
<li><b>Identität:</b> Die Rede von der normativen Macht erschafft ein Selbstbild Europas.</li>
<li><b>Nicht einzigartig:</b> Auch die <b>USA</b> waren lange eine normative Macht, etwa unter Präsident Wilson. Später überlagerte das Militär die Normen.</li></ol>
<div class="litbox"><b>Othering: vier Arten, andere darzustellen (S. 628 f.)</b><ul>
<li>als <b>Bedrohung</b></li>
<li>als <b>unterlegen</b></li>
<li>als jemand, der gegen <b>universelle Regeln</b> verstößt. Das ist die typische Form bei der EU.</li>
<li>einfach als <b>anders</b>. Das ist die mildeste Form.</li></ul></div>
<h3>Zwei Beispiele</h3>
<ul><li><b>Mittelmeerpartnerschaft 1995:</b> heißt Partnerschaft, richtet sich aber vor allem an die Länder im Süden (S. 630 f.).</li>
<li><b>Türkei:</b> Die EU verlangt Reformen. Als die Türkei liefert, muss die EU ihr Wort halten und Verhandlungen eröffnen. Die Rede von Werten <b>bindet also auch die EU</b> (S. 632 f.).</li></ul>
<h3>Interessen oder Werte?</h3>
<p>Für Diez lässt sich das <b>nicht sauber trennen</b>. Stabilität kann beides sein (S. 625). Er lehnt die normative Macht nicht ab. Er fordert mehr <b>Reflexivität</b>: Die EU soll ihre Maßstäbe auch auf sich selbst anwenden, sonst wird sie selbstgerecht (S. 636).</p>
<div class="merk"><b>Das bleibt hängen</b>Diez rettet die Idee, indem er sie bescheidener macht.</div>`,
check:[
 {q:"Welche Frage stellt Diez in den Mittelpunkt?", o:["Wie viele Soldaten braucht die EU?","Was bewirkt die Rede von der normativen Macht?","Welches Land soll als Nächstes beitreten?"], a:1, ex:"Er untersucht das Bild, das dabei von Europa und den anderen entsteht.",
  w:{0:"Militär behandelt er nur als Gefahr für die Normen.",2:"Die Türkei dient ihm als Beispiel, nicht als Empfehlung."}},
 {q:"Was zeigt das Beispiel Türkei bei Diez?", o:["Normen binden auch die EU selbst.","Normen spielen beim Beitritt keine Rolle.","Die Türkei wollte nie Mitglied werden."], a:0, ex:"Andere können sie an ihre eigenen Worte erinnern.",
  w:{1:"Sie standen in den Berichten der Kommission im Zentrum.",2:"Sie wurde 1999 Kandidatin und drängte auf Verhandlungen."}}
]},
{id:"se8-15", t:"Fallwissen: Zwei Tests, Stand Dezember 2026", html:`
<p class="small muted">Diese Lektion ist komplett Ergänzung. Sie liefert aktuelle Fälle für den Essay. Stand 28.12.2026, Ende Januar noch einmal prüfen.</p>
<h3>Fall 1: Todesstrafe, der Fall für das Konzept</h3>
<ul><li>Am <b>16.12.2026</b> stimmten in der UN-Generalversammlung <b>131 Staaten</b> dafür, Hinrichtungen auszusetzen. 36 waren dagegen, 18 enthielten sich. 2024 waren es 130 Ja-Stimmen.</li>
<li>Die EU-Staaten gehören zu der Gruppe, die den Antrag trägt. Eingebracht haben ihn diesmal <b>Mexiko und die Schweiz</b>.</li>
<li>Der Libanon schaffte die Todesstrafe im August 2026 ab, laut Amnesty als <b>114. Land</b>.</li></ul>
<p><b>Prüfen:</b> Das Motiv überzeugt, weil es der EU nichts einbringt. Bei der Wirkung bleibt offen, wie viel auf die EU zurückgeht. Auch die Zahl der Nein-Stimmen stieg, von 32 auf 36.</p>
<h3>Fall 2: Abkommen mit Israel, der strittige Fall</h3>
<ul><li>Artikel 2 des <b>Assoziierungsabkommens</b> macht Menschenrechte zur Grundlage.</li>
<li>2025 sah eine Prüfung der EU <b>Hinweise auf einen Verstoß</b>. Die Kommission schlug vor, Handelsvorteile auszusetzen.</li>
<li>Der Rat beschloss das <b>nicht</b>. Spanien, Irland und Slowenien drängten darauf, Deutschland und Italien waren im April 2026 dagegen.</li>
<li>Im Mai 2026 kamen <b>Sanktionen</b> gegen einzelne Personen und Gruppen der Siedlerbewegung.</li>
<li>Nach dem Regierungswechsel in Israel vereinbarten beide Seiten am <b>23.12.2026</b> einen Fahrplan für neue Zusammenarbeit.</li></ul>
<div class="merk"><b>Zwei Deutungen</b><div class="mrows">
<div><span class="ml">Kritisch</span><span>Die EU hält sich nicht an die eigene Klausel. Interessen und Uneinigkeit siegen, es gelten doppelte Standards.</span></div>
<div><span class="ml">Verteidigend</span><span>Dialog und gezielte Sanktionen bewirken mehr als ein Bruch. Auch Sicherheit und Partnerschaft sind Werte.</span></div></div></div>
<h3>Und das Militär?</h3>
<p>Mit dem Programm <b>SAFE</b> vergibt die EU bis zu <b>150 Milliarden Euro</b> an Krediten für Rüstung. Das belebt die alte Frage aus Lektion 3: Bleibt sie eine Zivilmacht?</p>
<div class="merk"><b>Das bleibt hängen</b>Bei der Todesstrafe kostet die Norm wenig. Schwierig wird es, wenn Normen auf Interessen treffen und 27 Staaten sich einigen müssen.</div>`,
check:[
 {q:"Warum taugt die Todesstrafe als Beleg für ein normatives Motiv?", o:["Die EU profitiert davon stark im Handel.","Alle Partner der EU sehen es genauso.","Die EU hat davon keinen eigenen Vorteil."], a:2, ex:"Eigeninteresse erklärt das Engagement kaum.",
  w:{0:"Einen Handelsvorteil gibt es gerade nicht.",1:"Die USA und Japan etwa halten an ihr fest."}},
 {q:"Was geschah mit dem Vorschlag, Handelsvorteile für Israel auszusetzen?", o:["Der Rat hat ihn nicht beschlossen.","Er gilt seit September 2025.","Das Parlament hat ihn verboten."], a:0, ex:"Es fehlte die nötige Mehrheit der Mitgliedstaaten.",
  w:{1:"Im September 2025 wurde er nur vorgeschlagen.",2:"Entscheiden musste der Rat."}}
]}
];

CARDS[108]=[
 {id:"se8-c01", f:"Militärmacht, Zivilmacht, normative Macht: Wodurch wirken sie?", b:"Militärmacht: Zwang und Waffen\nZivilmacht: Handel, Verträge, Diplomatie\nNormative Macht: prägt, was als normal gilt"},
 {id:"se8-c02", f:"Wer steht in der Debatte wofür? (Duchêne, Bull, Manners, Diez)", b:"Duchêne 1972: Zivilmacht\nBull 1982: ohne Militär ein Widerspruch\nManners 2002: normative Macht\nDiez 2005: Was bewirkt diese Rede?"},
 {id:"se8-c03", f:"Zivilmacht Europa nach Duchêne", b:"Lage: Atommächte blockieren sich, Militär verliert an Wert.\nStärke: Wirtschaft, nicht Waffen\nZiel: Konflikte mit Regeln und gemeinsamer Verantwortung lösen\nBeispiel: ein Handelsvertrag statt einer Drohung"},
 {id:"se8-c04", f:"Bulls Kernkritik an der Zivilmacht", b:"These: ein Widerspruch in sich\nGrund: Wirtschaftskraft wirkt nur, solange Militärmächte stillhalten.\nRat: mehr eigene Verteidigung für Westeuropa"},
 {id:"se8-c05", f:"Die vier Merkmale der Zivilmacht nach Karen Smith", b:"1. zivile Mittel\n2. zivile Ziele\n3. Soft Power beim Einsatz\n4. demokratische Kontrolle der Außenpolitik"},
 {id:"se8-c06", f:"Soft Power und Hard Power", b:"Soft Power: anziehen und überzeugen\nHard Power: drohen, bestrafen, Gewalt\nDazwischen: Anreize setzen\nBeispiel: begeistern ist soft, mit einer Sechs drohen ist hard."},
 {id:"se8-c07", f:"Militär für die EU: Was sagen die zwei Lager zur Zivilmacht?", b:"Stärkt: Auf die Ziele kommt es an (Stavridis, Larson).\nSchwächt: Das klare Profil geht verloren (K. Smith, Zielonka)."},
 {id:"se8-c08", f:"Zivilisierende Macht", b:"Ziele: zivil\nMittel: zivil und militärisch\nArt: Soft und Hard Power\nBeispiel: Soldaten sichern einen Friedensvertrag ab."},
 {id:"se8-c09", f:"Was ist ein Idealtyp?", b:"Was: gedachte Reinform\nWozu: Maßstab für die Wirklichkeit\nGrenze: kommt so nie genau vor"},
 {id:"se8-c10", f:"Normative Macht nach Manners", b:"Was: bestimmen können, was in der Weltpolitik als normal gilt\nWodurch: Ideen und Normen, nicht Zwang\nBeispiel: Rauchen im Lehrerzimmer gilt heute als undenkbar."},
 {id:"se8-c11", f:"Die fünf Hauptnormen der EU nach Manners", b:"1. Frieden\n2. Freiheit\n3. Demokratie\n4. Rechtsstaatlichkeit\n5. Menschenrechte"},
 {id:"se8-c12", f:"Die vier Nebennormen der EU nach Manners", b:"1. soziale Solidarität\n2. Antidiskriminierung\n3. nachhaltige Entwicklung\n4. gute Regierungsführung"},
 {id:"se8-c13", f:"Drei Gründe, warum gerade die EU normative Macht haben soll", b:"1. Geschichte: Antwort auf den Krieg\n2. Hybrid: teils überstaatlich, teils zwischenstaatlich\n3. Verträge: Werte stehen im Recht"},
 {id:"se8-c14", f:"Drei Behauptungen in Manners’ These: Sein, Handeln, Sollen", b:"Sein: Die EU ist ein Normenveränderer.\nHandeln: Sie verhält sich so.\nSollen: Sie sollte ihre Normen verbreiten."},
 {id:"se8-c15", f:"Zivilmacht und normative Macht: Unterschied und Gemeinsamkeit", b:"Zivilmacht: greifbare Mittel, eher bewahrend\nNormative Macht: Ideen, eher verändernd\nGemeinsam: vor allem Soft Power"},
 {id:"se8-c16", f:"Eurozentrismus (Kritik von Bicchi)", b:"Was: eigene Normen für universell halten\nFolge: Die EU überträgt ihre Lösungen auf andere.\nBeispiel: regionale Zusammenschlüsse überall nach EU-Muster empfehlen"},
 {id:"se8-c17", f:"Was kritisiert Sjursen an der Debatte?", b:"1. Forschung klingt wie das Selbstlob der EU.\n2. Werte können Interessen verdecken.\n3. Klare Prüfkriterien fehlen."},
 {id:"se8-c18", f:"Realistische Kritik von Hyde-Price", b:"These: Die EU ist ein Werkzeug ihrer mächtigen Mitglieder.\nWirkung: gemeinsame Vorherrschaft in der Nachbarschaft\nNormen: werden den östlichen Nachbarn aufgedrängt"},
 {id:"se8-c19", f:"EUtopie (Nicolaïdis und Howse)", b:"Was: Die EU wirbt außen für ein Ideal, das sie innen verfehlt.\nForderung: sich zuerst selbst daran halten\nBeispiel: Pünktlichkeit fordern und selbst zu spät kommen"},
 {id:"se8-c20", f:"Die drei Prüffragen für normative Macht (Niemann/Junne)", b:"1. Wirkung: Ändern sich Normen durch die EU?\n2. Motiv: Norm oder Eigeninteresse?\n3. Umgang: zuhören oder Einheitslösung?"},
 {id:"se8-c21", f:"Prüffrage Wirkung: Woran sieht man Normenwandel?", b:"Spuren: Reden, Gesetze, Lehrpläne, Umfragen\nVorsicht: Ein Gesetz kann nur für die EU gemacht sein.\nZweiter Schritt: War es die EU oder jemand anderes?"},
 {id:"se8-c22", f:"Prüffrage Motiv: Drei Hinweise auf ein echtes normatives Anliegen", b:"1. Die Norm steht im Zentrum der Beziehung.\n2. Sie kostet die EU etwas.\n3. Es gibt keine doppelten Standards."},
 {id:"se8-c23", f:"Inklusivität und Reflexivität", b:"Inklusivität: Betroffene Staaten reden mit.\nReflexivität: Die EU prüft Folgen und passt sich an.\nBeispiel Inklusivität: Die Klasse stimmt über neue Regeln mit ab."},
 {id:"se8-c24", f:"Drei Kriterien für die Idealtypen der Macht", b:"1. Normativität\n2. Symmetrie: Augenhöhe oder Übermacht?\n3. Mittel: Soft oder Hard Power?"},
 {id:"se8-c25", f:"Hegemon", b:"Was: klar überlegener Akteur\nWirkung: begrenzt, was andere durchsetzen können\nMittel: oft reichen Anziehung und Anerkennung"},
 {id:"se8-c26", f:"Sanfter, normativer und strategischer Hegemon", b:"Sanft: prägt Normen mit Soft Power\nNormativ: meint Normen ernst, nutzt Hard Power\nStrategisch: Normen nur als Tarnung für Interessen"},
 {id:"se8-c27", f:"Fall Bosnien-Herzegowina: Wie schneidet die EU ab?", b:"Wirkung: Frieden als Norm, aber nicht nur durch die EU\nUmgang: wenig Mitsprache\nMittel: überwiegend hart"},
 {id:"se8-c28", f:"Fall Moldau: Wie schneidet die EU ab?", b:"Wirkung: langsamer Wandel, vor allem durch die EU\nMotiv: zentrale Normen, aber doppelte Standards bei Korruption\nMittel: Mischung, meist Anreize"},
 {id:"se8-c29", f:"Gesamtergebnis der zwei Fallstudien", b:"Ergebnis: eher Hegemon als normative Macht\nGrund: keine Augenhöhe, mittlere Normativität\nTyp: Mischformen, kein Idealtyp passt genau"},
 {id:"se8-c30", f:"„Nabelschau“: Was werfen Niemann und Junne der Debatte vor?", b:"Politik: Reden gelten oft den Wählern zu Hause.\nForschung: Fast nur Europäer reden mit.\nFolge: wenig kritischer Abstand"},
 {id:"se8-c31", f:"Wie beeinflussen die USA das Bild der EU?", b:"Von außen: EU als Teil des Westens\nBild: guter Polizist, böser Polizist\nFolge: Schaden für Normen trifft beide"},
 {id:"se8-c32", f:"Wer konkurriert mit der EU als normative Macht?", b:"Weltbank, IWF, WTO: harte Auflagen\nChina: Geld ohne Einmischung\nMalaysia: Vorbild für Ghana\nDazu: islamistische und populistische Bewegungen"},
 {id:"se8-c33", f:"Wo wirkt die EU normativ stark, wo schwach?", b:"Stark: Länder, die beitreten wollen\nSpürbar: Türkei, teils Marokko und Tunesien\nSchwach: Naher Osten, die meisten Länder Afrikas, Asien, Lateinamerika"},
 {id:"se8-c34", f:"Was zeigt das Beispiel Nigeria?", b:"Papier: Demokratie und Menschenrechte\nAlltag: Öl zählt mehr.\nProblem: kaum Druckmittel, weil Hilfsgelder unwichtig sind"},
 {id:"se8-c35", f:"Fazit von Niemann und Junne", b:"Leitbild: wertvoll\nNachbarschaft: „soft hegemony“ durch Anziehung\nWelt: Anspruch größer als die Wirkung"},
 {id:"se8-c36", f:"Duchêne: drei Wege für Europa", b:"Supermacht: kein Konsens, würde spalten\nNeutralität: für eine große Wirtschaft unrealistisch\nGemeinsames Handeln: der richtige Weg"},
 {id:"se8-c37", f:"Beziehungen zwischen Staaten „domestizieren“ (Duchêne)", b:"Was: nach außen gelten Regeln wie im Inland\nWie: Verträge und gemeinsame Verantwortung\nBeispiel: Streit vor Gericht statt auf dem Schlachtfeld"},
 {id:"se8-c38", f:"Bulls drei Gründe für eine eigene europäische Verteidigung", b:"1. andere Interessen als die USA\n2. Bedrohung durch die Sowjetunion\n3. Selbstachtung statt Abhängigkeit"},
 {id:"se8-c39", f:"Sechs Wege, wie sich Normen verbreiten (Manners)", b:"1. Ansteckung\n2. Information\n3. Verfahren (z. B. Beitritt)\n4. Übertragung (Handel, Geld)\n5. Präsenz vor Ort\n6. kultureller Filter"},
 {id:"se8-c40", f:"Todesstrafe: Warum ist das für Manners normative Macht?", b:"Vorteil: kein materieller Nutzen für die EU\nGegner: auch Partner wie USA und Japan\nErfolg: vor allem bei Beitrittsländern"},
 {id:"se8-c41", f:"Othering (Diez)", b:"Was: sich selbst über ein Gegenbild bestimmen\nVier Formen: Bedrohung, unterlegen, Regelbrecher, einfach anders\nBei der EU: meist Regelbrecher\nBeispiel: „Bei uns ist es ordentlich“ heißt auch: bei anderen nicht."},
 {id:"se8-c42", f:"Was fordert Diez von der EU?", b:"Forderung: Reflexivität, also eigene Maßstäbe auf sich selbst anwenden\nGrund: Sonst wird sie selbstgerecht.\nWarnung: In den USA überlagerte Militär die Normen."},
 {id:"se8-c43", f:"Fallwissen: Was zeigen Todesstrafe und Israel-Abkommen?", b:"Todesstrafe: Norm ohne Eigennutz, 131 Ja-Stimmen in der UNO\nIsrael-Abkommen: Menschenrechtsklausel, aber keine Mehrheit für Handelsstrafen\nLehre: Schwierig wird es, wenn Interessen und 27 Staaten mitspielen."}
];
Object.assign(CARD_CTX,{"se8-c01":"S. 103–106","se8-c02":"S. 103–108","se8-c03":"S. 103 f.","se8-c04":"S. 104","se8-c05":"S. 104","se8-c06":"S. 104, 113","se8-c07":"S. 105","se8-c08":"S. 105 f.","se8-c09":"S. 105, 112","se8-c10":"S. 106","se8-c11":"S. 107","se8-c12":"S. 107","se8-c13":"S. 106","se8-c14":"S. 107","se8-c15":"S. 107","se8-c16":"S. 107, 112","se8-c17":"S. 107 f.","se8-c18":"S. 108","se8-c19":"S. 108","se8-c20":"S. 108 f.","se8-c21":"S. 109 f.","se8-c22":"S. 110 f.","se8-c23":"S. 112","se8-c24":"S. 113","se8-c25":"S. 114","se8-c26":"S. 114","se8-c27":"S. 115–120","se8-c28":"S. 116–120","se8-c29":"S. 119 f.","se8-c30":"S. 121 f.","se8-c31":"S. 122 f.","se8-c32":"S. 123–125","se8-c33":"S. 125 f.","se8-c34":"S. 126","se8-c35":"S. 127 f.",
 "se8-c36":"Empfehlung · Duchêne 1973","se8-c37":"Empfehlung · Duchêne 1973, S. 19 f.","se8-c38":"Empfehlung · Bull 1982, S. 152–156","se8-c39":"Empfehlung · Manners 2002, S. 244 f.","se8-c40":"Empfehlung · Manners 2002, S. 252 f.","se8-c41":"Empfehlung · Diez 2005, S. 628 f.","se8-c42":"Empfehlung · Diez 2005, S. 635 f.","se8-c43":"Ergänzung · Fallwissen"});
Object.assign(CARD_INFO,{"se8-c08":"Im Text nach Hyde-Price und Maull, englisch „civilising power“.",
 "se8-c12":"Manners selbst nennt diese vier Normen umstrittener als die fünf Hauptnormen.",
 "se8-c26":"Dazu kommen die normative Macht (Augenhöhe, Soft Power) und die Realist Power (Interessen, Hard Power).",
 "se8-c27":"Grundlage ist eine Masterarbeit von 2008.",
 "se8-c28":"Im Text heißt das Land noch Moldawien. Grundlage ist eine Masterarbeit von 2008.",
 "se8-c43":"Stand 28.12.2026. Vor der Klausur prüfen."});

KREUZ.push(
 {id:"se8-x01", ch:108, stem:"Zum Konzept der Zivilmacht gilt:", s:[
  ["Duchêne hielt militärische Macht im Kalten Krieg für zunehmend entwertet.", true, "Zwei Atommächte hielten sich gegenseitig in Schach."],
  ["Bull sah in der Wirtschaftskraft einen vollen Ersatz für Militär.", false, "Sie wirkt für ihn nur, solange <b>Militärmächte stillhalten</b>."],
  ["Karen Smith zählt demokratische Kontrolle zu den Merkmalen.", true, "Dazu kommen zivile Mittel, zivile Ziele und Soft Power."]]},
 {id:"se8-x02", ch:108, stem:"Zur normativen Macht nach Manners gilt:", s:[
  ["Sie beruht vor allem auf der Größe des Binnenmarkts.", false, "Es geht um <b>Ideen und Normen</b>, nicht um greifbare Mittel."],
  ["Zu den fünf Hauptnormen gehört nachhaltige Entwicklung.", false, "Sie ist eine der vier <b>Nebennormen</b>."],
  ["Manners meint auch, dass die EU ihre Normen verbreiten sollte.", true, "Das ist der Teil des Sollens in seiner These."]]},
 {id:"se8-x03", ch:108, stem:"Zu den Prüffragen von Niemann und Junne gilt:", s:[
  ["Ein neues Gesetz beweist, dass eine Norm verinnerlicht ist.", false, "Es kann auch nur <b>für die EU</b> beschlossen worden sein."],
  ["Handelt die EU gegen eigene Interessen, spricht das für ein normatives Motiv.", true, "Dann verursacht die Norm Kosten."],
  ["Inklusivität heißt, dass betroffene Staaten mitreden können.", true, "Reflexivität meint dagegen das Prüfen der eigenen Folgen."]]},
 {id:"se8-x04", ch:108, stem:"Zu den Idealtypen und Fallstudien gilt:", s:[
  ["Normative Macht setzt im Idealfall Beziehungen auf Augenhöhe voraus.", true, "Bei klarer Übermacht spricht der Text von einem Hegemon."],
  ["Der sanfte Hegemon arbeitet überwiegend mit Drohungen.", false, "Er wirkt vor allem durch <b>Soft Power</b>."],
  ["Gegenüber Moldau erreicht die EU den Idealtyp der normativen Macht.", false, "Auch hier ist sie eher eine <b>Mischform des Hegemons</b>."]]},
 {id:"se8-x05", ch:108, stem:"Zur Kritik an der Debatte gilt (Niemann/Junne):", s:[
  ["Der Einfluss auf Beitrittsländer wird als gering eingeschätzt.", false, "Gerade dort ist er <b>unbestritten groß</b>."],
  ["China erleichtert es Regierungen, europäischem Druck auszuweichen.", true, "Es wirbt mit Nichteinmischung."],
  ["Als Leitbild halten die Autoren die normative Macht für wertlos.", false, "Sie sprechen ihr als Leitbild <b>erheblichen Wert</b> zu."]]}
);
