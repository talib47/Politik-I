/* ================= Vorlesung, Sitzung 9 (07.01.2027): Herausforderungen für die Demokratie =================
   Vor der Sitzung aus den beiden Moodle-Texten gebaut (Stand 27.12.2026), Folien fehlen noch. Kern sind deshalb die Texte, unmarkiert mit Seiten:
   Heinze (2022), Zwischen Etablierung und Mainstreaming, ZfVP 16, S. 161–175 (ganz gelesen), und
   Lewandowsky (2025), Die globale Rechte, C.H.Beck, Auszug S. 7–52 und 85–119 (Länderkapitel S. 53–84 fehlen im PDF).
   Wertungen immer den Autoren zuschreiben. Kommen Folien: neue Lektionen/Karten mit neuen IDs, bei Widerspruch gilt die Folie. IDs v9-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:9, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Lektüre", t:"Heinze 2022", ok:true}, {k:"Lektüre", t:"Lewandowsky 2025 (Auszug)", ok:true}, {k:"Folien", t:"Folien 07.01.", ok:false}], added:"2026-12-27"});
chOf(9).lit="Grundlage: Heinze (2022) und Lewandowsky (2025, Auszug). Die Folien der Sitzung am 07.01. kommen danach dazu.";

LESSONS[9]=[
{id:"v9-1", t:"„Rechts“: Was ist damit gemeint?", html:`
<p class="small muted">Die Sitzung ist erst am 07.01. Grundlage sind die beiden Texte: Heinze (2022) und Lewandowsky (2025, kurz „Lew.“). Die Folien kommen später dazu.</p>
<p>Im Alltag kann „rechts“ vieles heißen: konservativ, populistisch oder extremistisch. <b>Lewandowsky</b> fordert deshalb klare Begriffe. Die Wörter stammen aus der <b>französischen Nationalversammlung</b>: Rechts saßen die Anhänger der Monarchie, links die Befürworter radikaler Veränderung (S. 27).</p>
<h3>Konservativ ist nicht radikal rechts</h3>
<div class="merk"><b>Ein wichtiger Unterschied</b><div class="mrows">
<div><span class="ml">Konservatismus</span><span>will <b>Bewährtes erhalten</b> und bremst schnelle Veränderungen. Er kann die Demokratie stützen.</span></div>
<div><span class="ml">Radikale und extreme Rechte</span><span>geht von der <b>Ungleichheit</b> von Gruppen aus und will eine homogene Gemeinschaft.</span></div></div></div>
<p>Nach dem Zweiten Weltkrieg haben konservative Parteien laut Lewandowsky vielerorts die Demokratie <b>stabilisiert</b>: Sie banden rechts orientierte Wähler ein und grenzten sich zugleich von Extremisten ab (S. 29).</p>
<h3>Was die globale Rechte verbindet (S. 10 f.)</h3>
<ol><li>kämpferischer <b>Nationalismus</b></li><li>Ablehnung <b>demokratischer Prinzipien</b></li><li>Ablehnung von <b>Pluralismus</b></li><li>angeblich natürliche <b>Ungleichheit</b> von Menschen</li><li><b>Antisemitismus</b> als eigene, prägende Form</li></ol>
<p>Lewandowsky vergleicht sie mit einem <b>Mosaik</b>: Die Steine sind sehr verschieden, ergeben aber ein gemeinsames Muster. Antisemitismus gibt es ausdrücklich <b>nicht nur</b> rechts, sondern auch in linken und islamistischen Bewegungen (S. 21).</p>`,
check:[
 {q:"Woher stammen die Begriffe „links“ und „rechts“?", o:["Aus der Sitzordnung im britischen Unterhaus","Aus der französischen Nationalversammlung","Aus den Parteifarben der Weimarer Republik"], a:1, ex:"Rechts saßen die Anhänger der Monarchie.",
  w:{0:"Dort sitzen sich Regierung und Opposition gegenüber.",2:"Die Begriffe sind viel älter."}},
 {q:"Was kennzeichnet Konservatismus nach Lewandowsky?", o:["Skepsis gegenüber raschem Wandel","Ablehnung der Demokratie als Ganzes","Glaube an die Ungleichheit der „Rassen“"], a:0, ex:"Er will Bewährtes erhalten, geht den Wandel aber langsam mit.",
  w:{1:"Das ist ein Merkmal des Rechtsextremismus.",2:"Auch das gehört zum Rechtsextremismus."}},
 {q:"Welches Bild nutzt Lewandowsky für die globale Rechte?", o:["Ein Pendel","Eine Pyramide","Ein Mosaik"], a:2, ex:"Unterschiedliche Steine, ein gemeinsames Muster.",
  w:{0:"Ein Pendel würde Hin und Her bedeuten.",1:"Eine Pyramide würde eine feste Rangordnung bedeuten. Er spricht aber von einem lockeren Netzwerk."}}
]},
{id:"v9-2", t:"Populismus: Volk gegen Elite", html:`
<p>Die wichtigste Definition stammt von <b>Cas Mudde</b> (2004), zitiert bei Heinze (S. 162).</p>
<div class="merk"><b>Populismus nach Mudde</b><div class="mrows">
<div><span class="ml">Zwei Gruppen</span><span>das „reine Volk“ gegen die „korrupte Elite“</span></div>
<div><span class="ml">Forderung</span><span>Politik soll allein den allgemeinen <b>Volkswillen</b> ausdrücken</span></div>
<div><span class="ml">Art</span><span>eine <b>dünne Ideologie</b></span></div></div></div>
<h3>Was heißt „dünn“?</h3>
<p>Populismus hat nur einen kleinen Kern. Er sagt, <b>wer</b> gegen wen steht, aber kaum, wie Wirtschaft oder Schule aussehen sollen. Deshalb verbindet er sich mit einer „vollen“ Ideologie:</p>
<ul><li>mit Nationalismus: <b>Rechtspopulismus</b></li><li>mit Sozialismus: <b>Linkspopulismus</b></li></ul>
<p>Populismus ist also <b>nicht automatisch rechts</b>. Manche Parteien lassen sich kaum einordnen, etwa die Fünf-Sterne-Bewegung in Italien (Lew. S. 35).</p>
<h3>Ideologie oder Stil?</h3>
<p>Das ist umstritten. Für Mudde ist Populismus mehr als ein Auftreten. Andere Forscher verstehen ihn als <b>politischen Stil</b> oder als <b>Strategie</b> (Heinze S. 162).</p>
<p class="small muted">Für deinen GL-Unterricht: „Wir Schüler gegen die da oben im Lehrerzimmer“ ist ein populistisches Muster. Es tut so, als wären alle Schüler einer Meinung.</p>`,
check:[
 {q:"Warum nennt Mudde Populismus eine „dünne“ Ideologie?", o:["Weil er nur wenige Anhänger findet","Weil er nur kurze Zeit erfolgreich ist","Weil er nur einen kleinen Kern hat"], a:2, ex:"Darum verbindet er sich mit anderen Ideologien.",
  w:{0:"Populistische Parteien sind in vielen Ländern stark.",1:"Mit der Dauer des Erfolgs hat das Wort nichts zu tun."}},
 {q:"Welche zwei Gruppen stellt der Populismus gegenüber?", o:["Das reine Volk und die korrupte Elite","Die Arbeiterklasse und das Kapital","Die Regierung und die Opposition"], a:0, ex:"Beide gelten als in sich einheitlich und unvereinbar.",
  w:{1:"Das ist die marxistische Gegenüberstellung.",2:"Das ist der Neue Dualismus im Parlament."}},
 {q:"Ist Populismus immer rechts?", o:["Ja, weil er immer nationalistisch ist","Nein, er kann sich auch mit linken Ideen verbinden","Nein, er kommt nur in der politischen Mitte vor"], a:1, ex:"Beispiel: Populismus verbunden mit Sozialismus.",
  w:{0:"Nationalismus ist nur eine mögliche Verbindung.",2:"Er tritt gerade an den Rändern häufig auf."}}
]},
{id:"v9-3", t:"Populistisch, radikal, extrem: drei Stufen unterscheiden", html:`
<p>Diese Unterscheidung solltest du sicher können. Entscheidend sind zwei Fragen: Wie steht man zur <b>Demokratie</b>? Wie steht man zur <b>Gewalt</b>? (Lew. S. 31–36)</p>
<div class="merk"><b>Rechtspopulismus</b><div class="mrows">
<div><span class="ml">Demokratie</span><span>Wahlen ja, aber gegen Gewaltenteilung und Minderheitenschutz</span></div>
<div><span class="ml">Ziel</span><span>illiberale Demokratie</span></div>
<div><span class="ml">Gewalt</span><span>abgelehnt</span></div></div></div>
<div class="merk"><b>Rechtsradikalismus</b><div class="mrows">
<div><span class="ml">Demokratie</span><span>gegen <b>einzelne Teile</b> der liberalen Demokratie</span></div>
<div><span class="ml">Ziel</span><span>autoritäre Demokratie mit starker Führung</span></div>
<div><span class="ml">Gewalt</span><span>abgelehnt oder geduldet</span></div></div></div>
<div class="merk"><b>Rechtsextremismus</b><div class="mrows">
<div><span class="ml">Demokratie</span><span><b>ganz</b> abgelehnt</span></div>
<div><span class="ml">Ziel</span><span>Diktatur, autoritärer Führerstaat</span></div>
<div><span class="ml">Gewalt</span><span>verherrlicht</span></div></div></div>
<p>Merksatz: <b>Radikal gegen Teile, extrem gegen das Ganze.</b> Lewandowsky betont, dass das Idealtypen sind. In der Wirklichkeit sind die Übergänge fließend.</p>
<h3>Zwei Begriffe von Mudde (Heinze S. 162 f.)</h3>
<ul><li><b>Nativismus:</b> Im Staat sollen nur „Einheimische“ leben. Fremde Menschen und Ideen gelten als Bedrohung.</li>
<li><b>Autoritarismus:</b> Glaube an eine streng geordnete Gesellschaft, in der Verstöße hart bestraft werden.</li></ul>
<p>Für Mudde prägt vor allem der <b>Nativismus</b> diese Parteien, nicht der Populismus. Er spricht deshalb von der <b>populist radical right</b>. Der Oberbegriff für radikale und extreme Rechte ist <b>far right</b>, bei Heinze „Rechtsaußenparteien“.</p>`,
check:[
 {q:"Was unterscheidet Rechtsextremismus vom Rechtsradikalismus?", o:["Er tritt nicht zu Wahlen an","Er lehnt die Demokratie als Ganzes ab","Er richtet sich gegen Migration"], a:1, ex:"Radikal heißt gegen Teile, extrem gegen das Ganze.",
  w:{0:"Auch extremistische Parteien können kandidieren.",2:"Das tun beide."}},
 {q:"Was ist Nativismus?", o:["Der Staat soll den Einheimischen gehören","Der Staat soll hart durchgreifen","Der Staat soll sich aus allem heraushalten"], a:0, ex:"Fremde Menschen und Ideen gelten als Bedrohung.",
  w:{1:"Das ist Autoritarismus.",2:"Das wäre eine libertäre Forderung."}},
 {q:"Welches Ziel ordnet Lewandowsky dem Rechtspopulismus zu?", o:["Totalitärer Führerstaat","Rückkehr zur Monarchie","Illiberale Demokratie"], a:2, ex:"Wahlen bleiben, aber Rechtsstaat, Gewaltenteilung und Minderheitenschutz werden geschwächt.",
  w:{0:"Das ist das Ziel des Rechtsextremismus.",1:"Das wollten die frühen Rechten im 18. und 19. Jahrhundert."}}
]},
{id:"v9-4", t:"Ist Populismus undemokratisch?", html:`
<p>Das ist eine typische Essayfrage. Die kurze Antwort beider Texte: Populismus ist <b>nicht grundsätzlich antidemokratisch</b>, steht aber im Konflikt mit der <b>liberalen</b> Demokratie.</p>
<h3>Zwei Seiten der Demokratie</h3>
<ul><li><b>Volksherrschaft:</b> Wahlen und Mehrheit. Darauf beruft sich der Populismus.</li>
<li><b>Liberaler Teil:</b> Gewaltenteilung, Rechtsstaat, Schutz von Minderheiten. Hier entsteht der Konflikt.</li></ul>
<h3>Drei Gründe für den Konflikt</h3>
<ol><li><b>Ein einziger Volkswille:</b> Populisten gehen davon aus, dass „das Volk“ einer Meinung ist. In einer pluralistischen Gesellschaft gibt es aber viele Interessen (Heinze S. 163).</li>
<li><b>Alleinvertretung:</b> Nur die eigene Partei soll den Volkswillen kennen. Andere gelten dann als illegitim (Lew. S. 35).</li>
<li><b>Schranken stören:</b> Gerichte und freie Medien erscheinen als Hindernis für das Volk statt als Schutz (Lew. S. 95).</li></ol>
<p>Dazu passt die Forderung nach <b>mehr direkter Demokratie</b>. Sie klingt demokratisch, kann laut Heinze aber zu Polarisierung und zur Verletzung von Minderheitenrechten beitragen. Ihr Beispiel sind Volksabstimmungen der SVP in der Schweiz (S. 163).</p>
<div class="ergbox"><b>Ergänzung, die Gegenposition:</b> Manche Forscher sehen im Populismus auch ein <b>Korrektiv</b>. Er kann Themen sichtbar machen, die etablierte Parteien übergehen, und Menschen zur Wahl bewegen, die sich nicht vertreten fühlen. Das schließt an die Repräsentationslücken aus Sitzung 6 an. Nenne diese Seite im Essay, bevor du urteilst. Zu Embedded Democracy (Merkel) siehe Sitzung 1: Populismus greift vor allem Gewaltenkontrolle und bürgerliche Rechte an.</div>`,
check:[
 {q:"Mit welchem Teil der Demokratie steht Populismus vor allem im Konflikt?", o:["Mit der Mehrheitsregel","Mit den Wahlen","Mit dem liberalen Teil"], a:2, ex:"Gemeint sind Gewaltenteilung, Rechtsstaat und Minderheitenschutz.",
  w:{0:"Auf die Mehrheit beruft er sich gerade.",1:"Wahlen will er behalten."}},
 {q:"Warum passt Populismus nicht zum Pluralismus?", o:["Weil er einen einheitlichen Volkswillen annimmt","Weil er zu viele Parteien zulassen will","Weil er Volksabstimmungen ablehnt"], a:0, ex:"Pluralismus geht von vielen berechtigten Interessen aus.",
  w:{1:"Er sieht eher nur eine Partei als wahre Stimme des Volkes.",2:"Er fordert sie sogar häufig."}},
 {q:"Welche Forderung klingt demokratisch, kann aber laut Heinze Minderheiten gefährden?", o:["Längere Wahlperioden","Mehr direkte Demokratie","Höhere Sperrklauseln"], a:1, ex:"Eine Mehrheit kann dann über Rechte einer Minderheit abstimmen.",
  w:{0:"Davon handelt der Text nicht.",2:"Auch das ist nicht ihr Thema."}}
]},
{id:"v9-5", t:"Von der alten zur Neuen Rechten", html:`
<h3>Vier Wellen (Mudde 2019, bei Heinze S. 163 f. und 168)</h3>
<p>Die Forschung teilt die Zeit nach 1945 in vier Wellen. Am Anfang stand der <b>Neofaschismus</b>, die Parteien waren isoliert. In der dritten Welle bröckelte die Ausgrenzung. Heute, in der <b>vierten Welle</b>, sind Rechtsaußenparteien <b>normalisiert</b> und teils in Regierungen.</p>
<h3>Die Neue Rechte (Lew. S. 46–52)</h3>
<p>Sie entstand <b>1968 in Frankreich</b> um <b>Alain de Benoist</b> als Antwort auf die linke Studentenbewegung. Ihr Ziel: rechte Ideen modernisieren und gesellschaftsfähig machen.</p>
<div class="merk"><b>Zwei Schlüsselbegriffe</b><div class="mrows">
<div><span class="ml">Metapolitik</span><span>Erst die <b>Sprache und Kultur</b> verändern, dann kommt die politische Macht. Tabus sollen langsam verschoben werden.</span></div>
<div><span class="ml">Ethnopluralismus</span><span>Statt „Rasse“ sagt man „Kultur“: Jede Kultur soll <b>unter sich</b> bleiben, weil Vermischung angeblich zu Konflikten führt.</span></div></div></div>
<p>Die Idee der Metapolitik übernahm sie ausgerechnet von einem linken Denker: <b>Antonio Gramsci</b> und seiner Theorie der <b>kulturellen Hegemonie</b>. Danach beruht Macht nicht nur auf Zwang, sondern auch auf Medien, Bildung und Kultur.</p>
<p>Beispiel im Text: der Begriff <b>„Remigration“</b>. Er klingt sachlich. Laut Lewandowsky meinte Martin Sellner damit beim Potsdamer Treffen von 2023 aber die Ausweisung auch von Menschen mit Bleiberecht und von „nicht-assimilierten“ deutschen Staatsbürgern (S. 49).</p>
<h3>Vorbild aus der Weimarer Zeit</h3>
<p>Die Neue Rechte knüpft an die <b>Konservative Revolution</b> an, etwa an <b>Carl Schmitt</b>. Für ihn war die Unterscheidung von <b>Freund und Feind</b> der Kern des Politischen.</p>`,
check:[
 {q:"Was ist Metapolitik?", o:["Politik auf der Ebene der Europäischen Union","Politik über Volksabstimmungen","Politik über Sprache und Kultur"], a:2, ex:"Erst sollen sich Begriffe und Tabus verschieben, dann die Politik.",
  w:{0:"Dafür gibt es Begriffe wie Mehrebenenpolitik.",1:"Das ist direkte Demokratie."}},
 {q:"Von wem übernahm die Neue Rechte die Idee der kulturellen Hegemonie?", o:["Von Carl Schmitt","Von Antonio Gramsci","Von Cas Mudde"], a:1, ex:"Gramsci war Marxist.",
  w:{0:"Von ihm stammt der Freund-Feind-Gedanke.",2:"Er erforscht die radikale Rechte."}},
 {q:"Was behauptet der Ethnopluralismus?", o:["Kulturen sollen getrennt bleiben","Kulturen bereichern sich gegenseitig","Alle Kulturen werden sich angleichen"], a:0, ex:"Er ersetzt das Wort „Rasse“ durch „Kultur“, fordert aber ebenfalls Trennung.",
  w:{1:"Das wäre die Idee des Multikulturalismus.",2:"Vor einer solchen Vermischung warnt er gerade."}}
]},
{id:"v9-6", t:"Die Angebotsseite: Wie sich diese Parteien wandeln", html:`
<p>Die Forschung fragt zuerst nach dem <b>Angebot</b>: Was bieten die Parteien, und wie sind sie aufgebaut? Heinze (S. 163–165) räumt mit drei Klischees auf.</p>
<div class="merk"><b>Klischee und Befund</b><div class="mrows">
<div><span class="ml">„Einthemenparteien“</span><span>Stimmt nicht mehr. Sie haben zu fast allen Themen Positionen, auch zu Klima, Gender oder Gesundheit.</span></div>
<div><span class="ml">„Ein charismatischer Führer“</span><span>Traf auf Le Pen oder Haider zu. Heute oft nicht: Die AfD hatte laut Heinze nie einen solchen Führer und viel innerparteiliche Demokratie.</span></div>
<div><span class="ml">„Einfache Sprache“</span><span>Nicht unbedingt. Manche Reden sind sogar komplexer als die der Konkurrenz.</span></div></div></div>
<h3>Beispiel AfD</h3>
<p>Laut Heinze entwickelte sie sich von einer <b>euroskeptischen, neoliberalen</b> zu einer <b>rechtsradikalen</b> Partei (S. 164). Teile treten wie eine <b>Bewegung</b> auf und arbeiten offen mit Protesten wie PEGIDA zusammen.</p>
<h3>Ein weiterer Wandel</h3>
<ul><li>Viele bemühen sich um ein <b>gemäßigtes Bild</b>.</li><li>Sie vernetzen sich <b>international</b>.</li><li>Sie nutzen <b>soziale Medien</b>, eigene Plattformen und Bilder.</li></ul>
<p>Lewandowsky spricht von einer „nationalistischen Internationale“ (S. 10): Parteien, die die eigene Nation über alles stellen, arbeiten weltweit zusammen.</p>
<div class="ergbox"><b>Ergänzung:</b> Heinzes Text ist von 2022, seine Angaben zur AfD beschreiben den Stand davor. Die Einordnung einer Partei ist politisch und rechtlich umstritten. Schreibe im Essay deshalb, <b>wer</b> sie so einordnet, zum Beispiel: „Heinze ordnet die AfD als rechtsradikal ein.“</div>`,
check:[
 {q:"Welches Klischee über Rechtsaußenparteien widerlegt Heinze?", o:["Dass sie Einthemenparteien sind","Dass sie das Internet nutzen","Dass sie sich international vernetzen"], a:0, ex:"Sie besetzen heute fast alle Politikfelder.",
  w:{1:"Das bestätigt sie.",2:"Auch das bestätigt sie."}},
 {q:"Wie beschreibt Heinze die Entwicklung der AfD?", o:["Von rechtsextrem zu konservativ","Von euroskeptisch zu rechtsradikal","Von regional zu europäisch"], a:1, ex:"Am Anfang stand die Kritik am Euro.",
  w:{0:"Sie beschreibt keine Mäßigung.",2:"Darum geht es in ihrem Text nicht."}},
 {q:"Was meint die „Angebotsseite“ in der Forschung?", o:["Einstellungen und Lage der Wähler","Berichte und Wirkung der Medien","Programm und Organisation der Parteien"], a:2, ex:"Die Nachfrageseite sind dagegen die Wähler.",
  w:{0:"Das ist die Nachfrageseite.",1:"Medien gelten als eigener Faktor."}}
]},
{id:"v9-7", t:"Die Nachfrageseite: Warum wählen Menschen so?", html:`
<p>Beide Texte sind sich einig: Es gibt <b>nicht die eine Ursache</b>. Heinze ordnet die Gründe nach <b>Arzheimer</b> auf drei Ebenen (S. 165 f.).</p>
<div class="merk"><b>Drei Ebenen</b><div class="mrows">
<div><span class="ml">Mikro: der Mensch</span><span>Einstellungen, Bindung an Parteien, Kandidaten</span></div>
<div><span class="ml">Meso: die Parteien</span><span>Organisation, Ideologie, Verhalten der anderen Parteien</span></div>
<div><span class="ml">Makro: das Land</span><span>Institutionen, Zuwanderung, Arbeitslosigkeit, Kriminalität, Medien</span></div></div></div>
<p>Für die Makroebene sind die Belege laut Heinze <b>dünn und uneindeutig</b>.</p>
<h3>Reine Protestwahl?</h3>
<p>Diese Erklärung ist beliebt, aber schwer zu belegen. Viele Wähler wollen die <b>Politik</b> dieser Parteien tatsächlich, etwa eine strengere Migrationspolitik. Dazu kommen Autoritarismus und <b>relative Deprivation</b>, also das Gefühl, im Vergleich zu anderen zu kurz zu kommen.</p>
<h3>Aktivierung statt Überzeugung (Lew. S. 87–94)</h3>
<p>Solche Einstellungen sind oft schon lange da, aber <b>inaktiv</b>. Erst Auslöser machen sie für die Wahl wichtig:</p>
<ol><li>rechte und populistische <b>Einstellungen</b> sind vorhanden</li><li>dazu kommen <b>Krisen</b>, Abstiegsangst oder schneller gesellschaftlicher Wandel</li><li>das <b>Vertrauen</b> in etablierte Parteien schwindet</li><li>eine Partei benennt <b>Schuldige</b></li></ol>
<p>Lewandowsky erklärt damit auch, warum wirtschaftliche Krisen rechten Parteien nützen: nicht wegen ihrer Wirtschaftsprogramme, sondern weil sie <b>Sündenböcke</b> anbieten (S. 92).</p>
<p class="small muted">Achtung im Essay: Das sind Wahrscheinlichkeiten für Gruppen. Von einem einzelnen Wähler weiß man damit nichts.</p>`,
check:[
 {q:"Zu welcher Ebene gehört das Verhalten der anderen Parteien?", o:["Zur Mikroebene","Zur Mesoebene","Zur Makroebene"], a:1, ex:"Meso ist die Ebene von Parteien und Parteiensystem.",
  w:{0:"Dort geht es um einzelne Wähler.",2:"Dort geht es um Bedingungen im ganzen Land."}},
 {q:"Was bedeutet relative Deprivation?", o:["Objektive Armut nach amtlicher Statistik","Verlust des Wahlrechts durch ein Urteil","Gefühl, im Vergleich zu kurz zu kommen"], a:2, ex:"Es zählt der Vergleich mit anderen, nicht die tatsächliche Not.",
  w:{0:"Es geht um das Empfinden, nicht um eine Grenze.",1:"Mit dem Wahlrecht hat der Begriff nichts zu tun."}},
 {q:"Warum nützen Wirtschaftskrisen laut Lewandowsky rechten Parteien?", o:["Weil sie Schuldige benennen","Weil sie bessere Konzepte haben","Weil andere Parteien nicht antreten"], a:0, ex:"Beschuldigt werden Eliten und als fremd dargestellte Gruppen.",
  w:{1:"Ihre Wirtschaftsprogramme erklären den Erfolg gerade nicht.",2:"Das ist nicht der Fall."}}
]},
{id:"v9-8", t:"Folgen: Normalisierung und Umbau der Demokratie", html:`
<h3>Zwei Wege des Einflusses (Heinze S. 167)</h3>
<ul><li><b>direkt:</b> Die Partei regiert selbst mit.</li><li><b>indirekt:</b> Andere Parteien übernehmen ihre Positionen. Beispiel: Dänemark 2001–2011, wo eine Minderheitsregierung toleriert wurde.</li></ul>
<h3>Mainstreaming und Normalisierung</h3>
<p>Zwei Bewegungen laufen aufeinander zu (S. 168):</p>
<ol><li>Rechtsaußenparteien <b>radikalisieren</b> die Positionen der etablierten Parteien.</li><li>Etablierte Parteien <b>übernehmen</b> deren Positionen. So werden diese zum Mainstream.</li></ol>
<p>Das beginnt oft <b>vor Ort</b>: Bröckelt die Abgrenzung in Gemeinden, kann sie auch weiter oben fallen (S. 168 f.).</p>
<h3>Was tun solche Parteien an der Regierung? (Lew. S. 95–107)</h3>
<div class="merk"><b>Drei Felder, Beispiele Polen und Ungarn</b><div class="mrows">
<div><span class="ml">Justiz</span><span>Verfassungsgericht schwächen, mit eigenen Leuten besetzen, Richter als Feinde des Volkes darstellen</span></div>
<div><span class="ml">Medien</span><span>öffentlichen Rundfunk kontrollieren, kritische Sender behindern, Journalisten einschüchtern</span></div>
<div><span class="ml">Gesellschaft</span><span>Rechte von Minderheiten einschränken, Druck auf Organisationen</span></div></div></div>
<p>Das Ergebnis können <b>hybride Systeme</b> sein: Es gibt weiter Wahlen, aber der Wettbewerb ist zugunsten der Regierung verzerrt (S. 118).</p>
<h3>Wichtige Einschränkung</h3>
<p>In den <b>meisten</b> europäischen Fällen hat eine Regierungsbeteiligung die Qualität der Demokratie <b>nicht dauerhaft</b> verändert, vor allem wenn die Partei nur kleiner Partner war (S. 96). Und Macht kann wieder verloren gehen: In Polen wurde die PiS <b>2023</b> abgewählt.</p>
<div class="ergbox"><b>Ergänzung:</b> Der Text ist von 2025. Auch in Ungarn gab es inzwischen einen Wechsel: Bei der Wahl am 12. April 2026 verlor Viktor Orbáns Fidesz nach 16 Jahren die Macht an die Partei Tisza von Péter Magyar. Das ist ein starkes, aktuelles Beispiel für deinen Essay.</div>`,
check:[
 {q:"Was ist Mainstreaming?", o:["Rechte Parteien verlieren an Bedeutung","Medien berichten neutral über alle Parteien","Radikale Positionen werden allgemein üblich"], a:2, ex:"Etablierte Parteien übernehmen sie, die Grenzen verschwimmen.",
  w:{0:"Es ist eher das Gegenteil.",1:"Um neutrale Berichte geht es nicht."}},
 {q:"Was ist ein Beispiel für indirekten Einfluss?", o:["Eine andere Partei übernimmt die Forderung","Die Partei stellt den Innenminister","Die Partei gewinnt die absolute Mehrheit"], a:0, ex:"Die Rechtsaußenpartei muss dafür nicht regieren.",
  w:{1:"Das wäre direkter Einfluss.",2:"Auch das wäre direkter Einfluss."}},
 {q:"Was zeigt der europäische Vergleich bei Lewandowsky?", o:["Jede Beteiligung zerstört die Demokratie","Meist gab es keine dauerhafte Verschlechterung","Beteiligung stärkt meist die Gewaltenteilung"], a:1, ex:"Polen und Ungarn sind Ausnahmen, dort regierte eine Partei lange allein oder als stärkste Kraft.",
  w:{0:"So pauschal stimmt es nicht.",2:"Eine Stärkung berichtet er nicht."}}
]},
{id:"v9-9", t:"Was tun? Strategien und offene Fragen", html:`
<h3>Ausgrenzen oder einbinden?</h3>
<div class="merk"><b>Zwei Grundstrategien (nach Downs)</b><div class="mrows">
<div><span class="ml">Disengage</span><span>Abstand halten, isolieren. Bekannteste Form: <b>Cordon sanitaire</b>, der konsequente Ausschluss von Zusammenarbeit.</span></div>
<div><span class="ml">Engage</span><span>Sich auseinandersetzen: Themen übernehmen, zusammenarbeiten oder koalieren.</span></div></div></div>
<h3>Lohnt es sich, Positionen zu übernehmen?</h3>
<ul><li><b>Heinze</b> nennt das eine <b>empirisch umstrittene</b> Frage (S. 167).</li>
<li><b>Lewandowsky</b> ist skeptischer: Meist gewinnen konservative Parteien damit nicht genug Stimmen, oder die Rechten profitieren sogar (S. 115 f.).</li></ul>
<p>Seine Gründe: Wähler populistischer Parteien <b>misstrauen</b> den anderen grundsätzlich und sind sehr treu. Außerdem gelten rechte Parteien bei diesem Thema als „Eigentümer“ (<b>issue owner</b>).</p>
<p>Als Gegenbeispiel gilt <b>Dänemark 2019</b>. Dort verkleinerten Sozialdemokraten mit strengerer Migrationspolitik die Rechtspopulisten stark. Zugleich verloren sie Stimmen an andere linke Parteien. Das ging nur auf, weil in Dänemark feste <b>Blöcke</b> koalieren (S. 115).</p>
<h3>Worauf es ankommt</h3>
<p>Laut Lewandowsky wirkt Ausgrenzung nur, wenn sie <b>von Anfang an</b> und <b>von allen</b> betrieben wird. Ein ständiges Schwanken schadet (S. 115 f.). Das Dilemma im Parlament: Ausschluss bestätigt die Opferrolle, Einbindung normalisiert (S. 113).</p>
<h3>Vier Lücken der Forschung (Heinze S. 168–170)</h3>
<ol><li>mehr Blick auf <b>Länder und Gemeinden</b></li><li>nicht nur Parteien, auch <b>Bewegungen und Netzwerke</b></li><li>mehr Einblick <b>von innen</b>, etwa durch Interviews</li><li>Wie lässt sich die <b>liberale Demokratie stärken</b>?</li></ol>
<h3>Ausblick</h3>
<p>Lewandowsky nennt Polen als Beispiel, wie es gehen kann: Ein breites Bündnis gewann 2023, mobilisierte Nichtwähler und passte sich der PiS inhaltlich <b>nicht</b> an (S. 119).</p>
<div class="ergbox"><b>Ergänzung für den Essay:</b> Gegen konsequente Ausgrenzung lässt sich einwenden, dass sie Millionen Wähler dauerhaft von Mehrheiten ausschließt und Koalitionen erschwert. Dafür spricht, dass Demokratien ihre Grundlagen schützen dürfen (wehrhafte Demokratie, Sitzung 5). Stelle beide Seiten dar.</div>`,
check:[
 {q:"Was ist ein Cordon sanitaire?", o:["Die Übernahme von Themen einer Partei","Der Ausschluss einer Partei von Zusammenarbeit","Das gerichtliche Verbot einer Partei"], a:1, ex:"In Deutschland spricht man oft von der „Brandmauer“.",
  w:{0:"Das gehört zu den Engage-Strategien.",2:"Das kann nur das Bundesverfassungsgericht."}},
 {q:"Wie bewertet Lewandowsky die Übernahme rechter Positionen durch andere Parteien?", o:["Sie nützt ihnen meist nicht","Sie schwächt die Rechten sicher","Sie hat keinerlei Wirkung"], a:0, ex:"Oft werden die rechten Themen dadurch sogar wichtiger.",
  w:{1:"Das hoffen viele Parteien, er bezweifelt es.",2:"Er sieht durchaus eine Wirkung, nämlich Normalisierung."}},
 {q:"Welche Forschungslücke nennt Heinze?", o:["Zu wenige Studien zu nationalen Wahlprogrammen","Zu wenige Studien zur Definition von Populismus","Zu wenige Studien zu Ländern und Gemeinden"], a:2, ex:"Dort fassen diese Parteien oft zuerst Fuß.",
  w:{0:"Davon gibt es bereits viele.",1:"Auch das ist gut erforscht."}}
]}
];

CARDS[9]=[
 {id:"v9-c01", f:"Konservatismus und radikale Rechte", b:"Konservatismus: Bewährtes erhalten, Wandel bremsen\nRadikale Rechte: Gruppen gelten als ungleich, die Gemeinschaft soll einheitlich sein"},
 {id:"v9-c02", f:"Fünf Gemeinsamkeiten der globalen Rechten (Lewandowsky)", b:"1. Nationalismus\n2. Ablehnung demokratischer Prinzipien\n3. Ablehnung von Pluralismus\n4. „Natürliche“ Ungleichheit\n5. Antisemitismus"},
 {id:"v9-c03", f:"Was ist Populismus? (Mudde)", b:"Ein **„reines Volk“** steht gegen eine **„korrupte Elite“**. Politik soll nur den **Volkswillen** ausdrücken.\nBeispiel: „Wir hier unten gegen die da oben.“"},
 {id:"v9-c04", f:"Warum heißt Populismus „dünne Ideologie“?", b:"Er hat nur einen **kleinen Kern** und kaum eigenes Programm. Darum **verbindet er sich** mit anderen Ideologien.\nBeispiel im Text: mit Nationalismus oder Sozialismus"},
 {id:"v9-c05", f:"Populismus: Was genau ist das? Zwei Sichtweisen", b:"Mudde: eine Ideologie, also eine Weltsicht\nAndere: ein Stil oder eine Strategie, also ein Auftreten\nBeispiel: Glaubt er es (Ideologie), oder redet er nur so (Stil)?"},
 {id:"v9-c06", f:"Rechtsradikal und rechtsextrem", b:"Radikal: gegen Teile der liberalen Demokratie\nExtrem: gegen die Demokratie als Ganzes, Gewalt wird verherrlicht"},
 {id:"v9-c07", f:"Rechtspopulismus, -radikalismus, -extremismus: Welches Ziel? (Lewandowsky)", b:"1. Rechtspopulismus: illiberale Demokratie\n2. Rechtsradikalismus: autoritäre Demokratie\n3. Rechtsextremismus: Autokratie"},
 {id:"v9-c08", f:"Was ist Nativismus? (Mudde)", b:"Im Staat sollen nur **„Einheimische“** leben, Fremdes gilt als **Bedrohung**. Für Mudde der Kern der radikalen Rechten.\nBeispiel: „Dieses Land gehört nur denen, die hier schon immer waren.“"},
 {id:"v9-c09", f:"Was ist Autoritarismus als Einstellung? (Mudde)", b:"Der Glaube an eine **streng geordnete Gesellschaft**. Wer Autorität missachtet, soll **hart bestraft** werden."},
 {id:"v9-c10", f:"Was ist „far right“ (Rechtsaußen)?", b:"Der **Oberbegriff** für radikale und extreme Rechte. Mudde sagt far right, Heinze Rechtsaußenparteien."},
 {id:"v9-c11", f:"Was ist eine illiberale Demokratie?", b:"**Gewählt wird**, aber **Rechtsstaat, Gewaltenteilung und Minderheitenschutz** werden geschwächt, angeblich im Namen des Volkes.\nBeispiel: Die Regierung tauscht unbequeme Richter aus."},
 {id:"v9-c12", f:"Drei Gründe: Warum gerät Populismus mit der liberalen Demokratie in Konflikt?", b:"1. Er nimmt einen einzigen Volkswillen an.\n2. Er will allein für das Volk sprechen.\n3. Er sieht Gerichte und Medien als Hindernis.\nBeispiel: „Wir sind das Volk, alle anderen sind Elite“ lässt keinen Platz für Minderheiten."},
 {id:"v9-c13", f:"Was meint Mudde mit „vierter Welle“?", b:"Rechtsaußenparteien sind heute **normalisiert**: Sie auszugrenzen ist die **Ausnahme** geworden.\nBeispiel: Sie sitzen in Talkshows und teils in Regierungen."},
 {id:"v9-c14", f:"Was ist die Neue Rechte?", b:"Ein Kreis um **Alain de Benoist**, entstanden **1968 in Frankreich**. Er will rechte Ideen **modernisieren**, als Antwort auf die 68er."},
 {id:"v9-c15", f:"Was ist Metapolitik?", b:"**Erst Sprache und Kultur** verändern, **dann die Politik**. Vorbild ist Gramscis kulturelle Hegemonie.\nBeispiel im Text: der Begriff „Remigration“"},
 {id:"v9-c16", f:"Was ist Ethnopluralismus? (Neue Rechte)", b:"Kulturen sollen **getrennt bleiben**. Das Wort **„Kultur“ ersetzt „Rasse“**, die Ausgrenzung bleibt.\nBeispiel: „Jedes Volk hat seinen Platz, aber bitte bei sich.“"},
 {id:"v9-c17", f:"Konservative Revolution: Was wollte sie, und was war Schmitts Kerngedanke?", b:"In der Weimarer Republik suchte sie eine **autoritäre Alternative zur Demokratie**. Für Carl Schmitt ist Politik die Unterscheidung von **Freund und Feind**."},
 {id:"v9-c18", f:"Drei Klischees über Rechtsaußenparteien, die Heinze widerlegt", b:"1. Nur ein Thema\n2. Immer ein charismatischer Führer\n3. Immer einfache Sprache"},
 {id:"v9-c19", f:"Angebotsseite und Nachfrageseite", b:"Angebot: Programm, Organisation, Strategie der Partei\nNachfrage: Einstellungen und Lage der Wähler\nBeispiel: Neues Spitzenpersonal (Angebot), Angst vor Abstieg (Nachfrage)"},
 {id:"v9-c20", f:"Drei Ebenen: Warum haben Rechtsaußenparteien Erfolg? (Arzheimer)", b:"1. Mikro: der einzelne Wähler\n2. Meso: Parteien und Parteiensystem\n3. Makro: Land und Lage, etwa Arbeitslosigkeit, Medien, Zuwanderung"},
 {id:"v9-c21", f:"Was ist relative Deprivation?", b:"Das **Gefühl, im Vergleich zu anderen zu kurz zu kommen**. Es zählt das Empfinden, nicht die messbare Armut.\nBeispiel: Gut verdienend, aber überzeugt, dass andere bevorzugt werden"},
 {id:"v9-c22", f:"Reicht „Protestwahl“ als Erklärung?", b:"**Nein.** Viele Wähler **wollen die Inhalte** dieser Parteien tatsächlich. Reiner Protest ist schwer zu belegen."},
 {id:"v9-c23", f:"Wie entstehen aus Einstellungen Stimmen? (Lewandowsky)", b:"Die Einstellungen sind **schon da**. Krise, Abstiegsangst oder Misstrauen **aktivieren** sie, dann bestimmen sie die Wahl.\nBeispiel: Wie ein Schalter: Das Kabel lag schon, die Krise macht das Licht an."},
 {id:"v9-c24", f:"Direkter und indirekter Einfluss rechter Parteien", b:"Direkt: Die Partei regiert mit.\nIndirekt: Andere übernehmen ihre Positionen.\nBeispiel im Text: Dänemark 2001–2011 (indirekt)"},
 {id:"v9-c25", f:"Mainstreaming: Welche zwei Bewegungen?", b:"1. Rechtsaußenparteien ziehen die anderen nach rechts\n2. Etablierte Parteien übernehmen ihre Positionen\nBeispiel: Eine Forderung gilt als extrem, zehn Jahre später steht sie im Programm der Mitte."},
 {id:"v9-c26", f:"Drei Felder, in denen rechte Regierungen umbauen", b:"1. Justiz\n2. Medien\n3. Gesellschaft (Minderheiten, Organisationen)\nBeispiel: Höhere Hürden für Vereine, die Geld aus dem Ausland bekommen (Nr. 3)."},
 {id:"v9-c27", f:"Was ist ein hybrides System?", b:"**Gewählt wird**, aber der **Wettbewerb ist verzerrt**, zugunsten der Regierung.\nBeispiel im Text: Ungarn, Türkei"},
 {id:"v9-c28", f:"Schadet eine Regierungsbeteiligung der Demokratie dauerhaft?", b:"In den meisten europäischen Fällen **nicht**. Ausnahmen sind **Polen und Ungarn**, wo sie lange allein oder als stärkste Kraft regierten."},
 {id:"v9-c29", f:"Engage und Disengage: zwei Strategien gegen Rechtsaußen", b:"Engage: Themen übernehmen, zusammenarbeiten, koalieren\nDisengage: Abstand halten, isolieren"},
 {id:"v9-c30", f:"Was ist ein Cordon sanitaire, und wann wirkt er?", b:"**Alle schließen jede Zusammenarbeit aus**, umgangssprachlich „Brandmauer“. Er wirkt nach Lewandowsky nur **von Anfang an und bei allen**."},
 {id:"v9-c31", f:"Hilft es, rechte Positionen zu übernehmen?", b:"Heinze: empirisch umstritten\nLewandowsky: nützt meist nicht, stärkt oft die rechten Themen"},
 {id:"v9-c32", f:"Vier Forschungslücken nach Heinze", b:"1. Länder und Gemeinden\n2. Bewegungen und Netzwerke\n3. Blick von innen\n4. Stärkung der liberalen Demokratie"}
];
Object.assign(CARD_CTX,{
 "v9-c01":"Leicht zu verwechseln","v9-c02":"Überblick","v9-c03":"Definition","v9-c04":"Fachbegriff","v9-c05":"Streitfrage","v9-c06":"Leicht zu verwechseln","v9-c07":"Drei Formen","v9-c08":"Fachbegriff","v9-c09":"Fachbegriff","v9-c10":"Oberbegriff",
 "v9-c11":"Demokratie","v9-c12":"Demokratie","v9-c13":"Geschichte","v9-c14":"Geschichte","v9-c15":"Strategie","v9-c16":"Ideologie","v9-c17":"Vorbilder","v9-c18":"Angebotsseite","v9-c19":"Zwei Blickrichtungen","v9-c20":"Nachfrageseite",
 "v9-c21":"Fachbegriff","v9-c22":"Nachfrageseite","v9-c23":"Nachfrageseite","v9-c24":"Einfluss","v9-c25":"Einfluss","v9-c26":"Folgen","v9-c27":"Fachbegriff","v9-c28":"Folgen","v9-c29":"Gegenstrategien","v9-c30":"Gegenstrategien","v9-c31":"Streitfrage","v9-c32":"Ausblick"});
Object.assign(CARD_INFO,{
 "v9-c09":"Nicht verwechseln mit „autoritäres Regime“ (Sitzung 1). Hier geht es um eine Einstellung bzw. Ideologie.",
 "v9-c27":"Stand des Textes: 2025. In Ungarn verlor Fidesz die Wahl im April 2026 (Ergänzung)."});

KREUZ.push(
 {id:"v9-x01", ch:9, stem:"Zum Populismus gilt:", s:[
  ["Mudde versteht ihn als dünne Ideologie.", true, "Er hat nur einen kleinen Kern und verbindet sich mit anderen Ideologien."],
  ["Er kommt nur auf der politischen Rechten vor.", false, "Es gibt auch <b>Linkspopulismus</b>."],
  ["Er geht von vielen gleichberechtigten Interessen in der Gesellschaft aus.", false, "Das ist <b>Pluralismus</b>. Populismus nimmt einen einheitlichen Volkswillen an."]]},
 {id:"v9-x02", ch:9, stem:"Zu radikaler und extremer Rechter gilt:", s:[
  ["Rechtsextremismus lehnt die Demokratie als Ganzes ab.", true, "Er strebt eine Diktatur an."],
  ["Rechtsradikalismus verherrlicht nach Lewandowsky grundsätzlich Gewalt.", false, "Er lehnt sie ab oder duldet sie. <b>Verherrlicht</b> wird sie im Rechtsextremismus."],
  ["Für Mudde ist der Nativismus prägender als der Populismus.", true, "Deshalb spricht er von der (populist) radical right."]]},
 {id:"v9-x03", ch:9, stem:"Zur Neuen Rechten gilt:", s:[
  ["Sie entstand als Reaktion auf die Studentenbewegung von 1968.", true, "Ausgangspunkt war ein Kreis um Alain de Benoist in Frankreich."],
  ["Metapolitik bedeutet, zuerst Wahlen zu gewinnen und dann die Kultur zu verändern.", false, "Umgekehrt: <b>erst</b> Kultur und Sprache, <b>dann</b> die politische Macht."],
  ["Ethnopluralismus fordert die Mischung der Kulturen.", false, "Er fordert ihre <b>Trennung</b>."]]},
 {id:"v9-x04", ch:9, stem:"Zu den Ursachen des Erfolgs gilt:", s:[
  ["Laut Heinze lässt sich der Erfolg nicht auf eine Ursache zurückführen.", true, "Sie unterscheidet Mikro-, Meso- und Makroebene."],
  ["Reine Protestwahl ist als Erklärung gut belegt.", false, "Sie ist beliebt, aber <b>schwer nachzuweisen</b>. Viele teilen die Inhalte."],
  ["Einstellungen können lange vorhanden sein, ohne die Wahl zu bestimmen.", true, "Lewandowsky spricht davon, dass sie erst aktiviert werden."]]},
 {id:"v9-x05", ch:9, stem:"Zu Folgen und Gegenstrategien gilt:", s:[
  ["Rechtsaußenparteien können auch ohne Regierungsbeteiligung Einfluss haben.", true, "Indirekt, wenn andere ihre Positionen übernehmen."],
  ["Lewandowsky empfiehlt konservativen Parteien, rechte Positionen zu übernehmen.", false, "Er hält das meist für <b>nicht erfolgreich</b>."],
  ["Ein Cordon sanitaire schließt die Zusammenarbeit mit einer Partei aus.", true, "Er wirkt laut Lewandowsky nur, wenn alle ihn von Anfang an einhalten."]]}
);
