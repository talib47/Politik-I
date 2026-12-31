/* ================= Vorlesung, Sitzung 10 (14.01.2027): Polarisierung, Fallstudien und Vergleiche =================
   Vor der Sitzung aus den beiden Moodle-Texten gebaut (Stand 27.12.2026), Folien fehlen noch. Kern sind die Texte, unmarkiert mit Seiten:
   Schwanholz (2026), Polarisierung vor Ort, Politikum 3/2026, S. 50–59 (ganz gelesen), und
   Lauth/Pickel/Pickel (2015), Methoden der vergleichenden Politikwissenschaft, Kap. 1–3 (S. 1–69). Kap. 4–7 (Statistik, QCA, Umfragen) sind nicht eingebaut.
   Nicht verwechseln mit „Lauth 2015“ aus Sitzung 1, das ist ein anderer Text. Kommen Folien: Neues mit neuen IDs, bei Widerspruch gilt die Folie. IDs v10-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:10, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Lektüre", t:"Schwanholz 2026", ok:true}, {k:"Lektüre", t:"Lauth/Pickel/Pickel 2015 (Kap. 1–3)", ok:true}, {k:"Folien", t:"Folien 14.01.", ok:false}], added:"2026-12-27"});
chOf(10).lit="Grundlage: Schwanholz (2026) und Lauth/Pickel/Pickel (2015, Kap. 1–3). Die Folien der Sitzung am 14.01. kommen danach dazu.";

LESSONS[10]=[
{id:"v10-1", t:"Was ist Polarisierung?", html:`
<p class="small muted">Die Sitzung ist erst am 14.01. Grundlage sind zwei Texte: der Aufsatz deiner Dozentin <b>Schwanholz</b> (2026) und das Methodenbuch von <b>Lauth, Pickel und Pickel</b> (2015, kurz „Lauth“). Die Folien kommen später dazu.</p>
<p>Zwei Klassen stimmen über eine Handyregel ab. In der ersten finden fast alle einen Mittelweg gut. In der zweiten ist die eine Hälfte streng dafür, die andere streng dagegen. Die zweite Klasse ist <b>polarisiert</b>.</p>
<h3>Der Begriff ist zunächst neutral</h3>
<p>Polarisierung beschreibt eine <b>Verteilung</b>: Die Ränder sind stark besetzt, nicht die Mitte (S. 53). Schwanholz nutzt dafür ein Bild:</p>
<div class="merk"><b>Das Kamelbild</b><div class="mrows">
<div><span class="ml">Dromedar</span><span><b>ein</b> Höcker: Die meisten stehen in der Mitte.</span></div>
<div><span class="ml">Trampeltier</span><span><b>zwei</b> Höcker: Zwei Lager stehen sich gegenüber. Das ist Polarisierung.</span></div></div></div>
<h3>Gut oder schlecht?</h3>
<p>Beides ist möglich. Die Forschung unterscheidet (Merkel 2017, bei Schwanholz S. 53):</p>
<ul><li><b>demokratisierend:</b> Unterschiede werden sichtbar, Wähler erkennen, wofür Parteien stehen.</li>
<li><b>demokratiegefährdend:</b> Aus Meinungsverschiedenheiten werden <b>Feindbilder</b>. Man will nicht mehr miteinander streiten, sondern sich nur noch abgrenzen.</li></ul>
<p>Auch für <b>Helms</b> gehört ein gewisses Maß zur Demokratie. Problematisch wird es, wenn die Verlierer einer Wahl dem System nicht mehr vertrauen oder Gegner der liberalen Demokratie die Polarisierung vorantreiben. Entscheidend ist die <b>Qualität der Auseinandersetzung</b> (S. 56).</p>
<p>Merksatz: <b>Gegner ja, Feinde nein.</b></p>`,
check:[
 {q:"Welches Bild steht für eine polarisierte Gesellschaft?", o:["Das Trampeltier","Das Dromedar","Das Mosaik"], a:0, ex:"Zwei Höcker stehen für zwei Lager.",
  w:{1:"Ein Höcker bedeutet: Die meisten stehen in der Mitte.",2:"Das Mosaik ist Lewandowskys Bild für die globale Rechte (Sitzung 9)."}},
 {q:"Wann wird Polarisierung nach Schwanholz demokratiegefährdend?", o:["Wenn Parteien verschiedene Programme haben","Wenn aus Kontroversen Feindschaften werden","Wenn mehr als zwei Lager entstehen"], a:1, ex:"Unterschiede dienen dann nur noch der Abgrenzung.",
  w:{0:"Verschiedene Programme gehören zum Wettbewerb.",2:"Polarisierung meint gerade zwei Lager."}},
 {q:"Was ist nach Helms entscheidend?", o:["Dass Polarisierung ganz verschwindet","Dass eine Seite sich durchsetzt","Die Qualität der Auseinandersetzung"], a:2, ex:"Ein gewisses Maß an Polarisierung gehört zur Demokratie.",
  w:{0:"Das hält er für verfehlt.",1:"Darum geht es ihm nicht."}}
]},
{id:"v10-2", t:"Drei Arten von Polarisierung", html:`
<p>Diese Unterscheidung ist der Kern des Aufsatzes (S. 53). Lerne sie sicher.</p>
<div class="merk"><b>Kognitiv</b><div class="mrows">
<div><span class="ml">Worum geht es?</span><span>um <b>Sachthemen</b>: Menschen haben unterschiedliche Einstellungen</span></div>
<div><span class="ml">Beispiel</span><span>„Ich bin für ein Tempolimit.“ – „Ich dagegen.“</span></div></div></div>
<div class="merk"><b>Affektiv</b><div class="mrows">
<div><span class="ml">Worum geht es?</span><span>um <b>Gefühle gegenüber Gruppen</b>: Die eigene wird aufgewertet, die andere abgewertet</span></div>
<div><span class="ml">Beispiel</span><span>„Mit Leuten von der anderen Seite will ich nichts zu tun haben.“</span></div></div></div>
<div class="merk"><b>Wahrgenommen</b><div class="mrows">
<div><span class="ml">Worum geht es?</span><span>um den <b>Eindruck</b>, wie gespalten die Gesellschaft ist</span></div>
<div><span class="ml">Beispiel</span><span>„Das ganze Land ist zerstritten, das sehe ich jeden Tag im Netz.“</span></div></div></div>
<h3>Warum ist das wichtig?</h3>
<p>Die drei Arten treten <b>nicht immer zusammen</b> auf. Menschen können sich in der Sache nahe sein und die andere Gruppe trotzdem ablehnen. Und eine Gesellschaft kann gespaltener <b>wirken</b>, als sie ist.</p>
<p>Merkhilfe: <b>Kopf</b> (kognitiv), <b>Herz</b> (affektiv), <b>Brille</b> (wahrgenommen).</p>
<div class="ergbox"><b>Ergänzung, Abgrenzung zu Sitzung 8:</b> Dort hieß Polarisierung der inhaltliche Abstand zwischen <b>Parteien</b> im Parteiensystem. Hier geht es um die <b>Gesellschaft</b>.</div>`,
check:[
 {q:"„Mit denen setze ich mich nicht an einen Tisch.“ Welche Art passt?", o:["Kognitive Polarisierung","Wahrgenommene Polarisierung","Affektive Polarisierung"], a:2, ex:"Eine Gruppe wird abgewertet, es geht nicht um ein Sachthema.",
  w:{0:"Dann stünde eine Sachfrage im Mittelpunkt.",1:"Dann ginge es um den Eindruck von der ganzen Gesellschaft."}},
 {q:"Worauf bezieht sich kognitive Polarisierung?", o:["Auf Gefühle gegenüber Gruppen","Auf Einstellungen zu Sachthemen","Auf die Häufigkeit von Wahlen"], a:1, ex:"Merkhilfe: Kopf.",
  w:{0:"Das ist affektive Polarisierung.",2:"Mit der Häufigkeit von Wahlen hat sie nichts zu tun."}},
 {q:"Was bedeutet wahrgenommene Polarisierung?", o:["Man hält die Gesellschaft für gespalten","Man ändert die eigene Meinung zu einem Thema","Man misst die Einstellungen in einer Umfrage"], a:0, ex:"Der Eindruck kann stärker sein als die tatsächliche Spaltung.",
  w:{1:"Das wäre eine Einstellungsänderung.",2:"So würde man eher kognitive Polarisierung erfassen."}}
]},
{id:"v10-3", t:"Ist Deutschland polarisiert?", html:`
<p>Schwanholz stellt zwei Positionen gegenüber (S. 53 f.). Das ist eine gute Vorlage für eine Erörterung.</p>
<div class="merk"><b>Nein: Mau, Lux und Westheuser</b><div class="mrows">
<div><span class="ml">These</span><span>Es gibt <b>keinen großen Kulturkampf</b>.</span></div>
<div><span class="ml">Begründung</span><span>Bei einzelnen Themen wird emotional gestritten. Insgesamt liegen die Gruppen aber näher beieinander, als oft behauptet wird.</span></div></div></div>
<div class="merk"><b>Ja: Wolfgang Merkel</b><div class="mrows">
<div><span class="ml">These</span><span>Polarisierung prägt die Gesellschaft.</span></div>
<div><span class="ml">Begründung</span><span>Zum alten Konflikt <b>Kapital gegen Arbeit</b> kam nach 1989 eine <b>kulturelle Konfliktlinie</b>.</span></div></div></div>
<h3>Merkels zwei Pole</h3>
<ul><li><b>Kosmopoliten:</b> städtisch, akademisch, offen für Migration, Klimapolitik und Gendergerechtigkeit</li>
<li><b>Kommunitaristen:</b> weniger formal gebildet, traditionsbewusst, national orientiert, für sozialen Schutz</li></ul>
<h3>Merkels Erklärung: Moralisierung</h3>
<p>Beide Lager halten sich für <b>moralisch überlegen</b>. Dann werden Gegner zu Feinden, und Kompromisse gelten als Verrat. Merkel kritisiert auch, dass <b>Wissenschaft</b> zunehmend moralisch auftrete („follow the science“).</p>
<h3>Schwanholz’ eigener Punkt</h3>
<p>Beide Seiten beachten ihrer Ansicht nach <b>zu wenig</b>, wie stark das <b>Internet</b> und soziale Netzwerke Polarisierung antreiben (S. 54). Darum geht es in der nächsten Lektion.</p>
<p class="small muted">Merkel kennst du schon: In Sitzung 1 ging es um seine Embedded Democracy.</p>`,
check:[
 {q:"Welche These vertreten Mau, Lux und Westheuser?", o:["Es gibt keinen großen Kulturkampf","Die Gesellschaft zerfällt in zwei Lager","Streit gibt es nur um Wirtschaftsfragen"], a:0, ex:"Die Gruppen liegen näher beieinander, als viele annehmen.",
  w:{1:"Das entspricht eher Merkels Sicht.",2:"Sie sehen durchaus auch andere Streitthemen."}},
 {q:"Welche Konfliktlinie ist nach Merkel seit 1989 hinzugekommen?", o:["Arbeitgeber gegen Gewerkschaften","Staat gegen Kirche und Religion","Kosmopoliten gegen Kommunitaristen"], a:2, ex:"Sie ist kulturell und ergänzt den wirtschaftlichen Konflikt.",
  w:{0:"Das ist der ältere, sozioökonomische Konflikt.",1:"Diese Linie nennt er hier nicht."}},
 {q:"Warum verschärft sich der Konflikt nach Merkel?", o:["Weil es zu viele Parteien gibt","Weil Politik moralisiert wird","Weil Wahlen zu selten stattfinden"], a:1, ex:"Wer sich moralisch überlegen fühlt, schließt kaum Kompromisse.",
  w:{0:"Die Zahl der Parteien ist nicht sein Argument.",2:"Auch das ist nicht sein Argument."}}
]},
{id:"v10-4", t:"Was treibt Polarisierung an?", html:`
<p>Schwanholz prüft mehrere Faktoren (S. 54). Nicht alles, was man vermutet, wirkt auch so.</p>
<div class="merk"><b>Wirkung der Faktoren</b><div class="mrows">
<div><span class="ml">Wahlsystem</span><span>eher <b>neutral</b></span></div>
<div><span class="ml">Verfassungsgerichte</span><span>können <b>abschwächen</b>, weil ihnen viele vertrauen</span></div>
<div><span class="ml">Parteiprogramme</span><span><b>verstärken</b>: Sie sollen Unterschiede zeigen</span></div>
<div><span class="ml">Populistische Parteien</span><span><b>verstärken</b>, vor allem affektiv</span></div>
<div><span class="ml">Ungleichheit</span><span><b>verstärkt</b>, besonders zusammen mit anderen Konflikten</span></div>
<div><span class="ml">Medien</span><span>nicht allgemein, <b>Online-Medien</b> sind aber ein Sonderfall</span></div></div></div>
<h3>Der Sonderfall Online-Medien</h3>
<p>Der wichtigste Befund (Krämer 2025, S. 54): Online-Medien lassen die Gesellschaft <b>gespaltener wirken, als sie ist</b>. Extreme Positionen sind dort überrepräsentiert, der Ton ist rau.</p>
<ol><li>Extreme Beiträge bekommen viel Aufmerksamkeit.</li><li>Man glaubt: „Alle sind zerstritten.“</li><li>Dieser <b>Eindruck</b> hat Folgen und kann am Ende auch <b>Einstellungen</b> verändern.</li></ol>
<p>Kurz: Das Netz verstärkt zuerst die <b>wahrgenommene</b> Polarisierung, nicht direkt die Meinungen.</p>
<h3>Folgen für die Demokratie vor Ort (S. 51)</h3>
<ul><li><b>Lokalzeitungen</b> verschwinden, die lange über das Geschehen vor Ort informierten.</li><li>Plattformen treten an ihre Stelle, vor allem bei Jugendlichen.</li><li>Datenmacht ist bei wenigen <b>zentral</b> gebündelt, Demokratie lebt dagegen <b>dezentral</b>.</li></ul>`,
check:[
 {q:"Wie wirken Verfassungsgerichte nach Schwanholz auf Polarisierung?", o:["Sie verstärken sie stark","Sie können sie abschwächen","Sie erzeugen sie erst"], a:1, ex:"Grund ist das hohe Vertrauen, das sie genießen.",
  w:{0:"Verstärkend wirken eher populistische Parteien.",2:"Dafür gibt es im Text keinen Hinweis."}},
 {q:"Was bewirken Online-Medien laut Krämer vor allem?", o:["Die Gesellschaft wirkt gespaltener, als sie ist","Alle Nutzer werden sofort radikaler","Sie gleichen unterschiedliche Meinungen an"], a:0, ex:"Es geht um wahrgenommene Polarisierung.",
  w:{1:"Die Einstellungen ändern sich nicht unbedingt direkt.",2:"Das Gegenteil ist eher der Fall."}},
 {q:"Welcher Faktor gilt als eher neutral?", o:["Parteiprogramme","Ökonomische Ungleichheit","Das Wahlsystem"], a:2, ex:"Ihm wird keine klare Wirkung zugeschrieben.",
  w:{0:"Sie verstärken, weil sie Unterschiede betonen.",1:"Sie verstärkt, vor allem mit anderen Konflikten zusammen."}}
]},
{id:"v10-5", t:"Gegenmittel: Begegnung vor Ort und Schule", html:`
<p>Schwanholz’ Hauptthese: Die <b>lokale Ebene</b>, vor allem die <b>Schule</b>, kann ein Gegengewicht bilden.</p>
<h3>Warum die lokale Ebene?</h3>
<p>Der größte Gegner der Polarisierung ist die <b>persönliche, respektvolle Begegnung</b> (S. 52). Von Angesicht zu Angesicht bekommt die andere Seite ein Gesicht, und die Hemmschwelle für Eskalation liegt meist höher als im Netz.</p>
<p>Ein Vorschlag von <b>Jarren u. a.</b> ist der <b>Local Open Public Space</b>: ein öffentlicher Diskussionsraum vor Ort als Gegengewicht zu den großen Plattformen. Schwanholz bleibt vorsichtig: Es gibt ihn noch nicht flächendeckend, und ob Jugendliche ihn annehmen, ist offen (S. 51).</p>
<h3>Warum die Schule? (S. 52 f., 56)</h3>
<ol><li>Wegen der <b>Schulpflicht</b> erreicht sie alle, auch jenseits von Filterblasen.</li><li>Sie ist ein <b>analoger</b> Ort der täglichen Begegnung.</li><li>Dort lässt sich <b>Kontroversitätskompetenz</b> üben: Streit aushalten, auch ohne eindeutige Antwort.</li></ol>
<h3>Was es dafür braucht (S. 57 f.)</h3>
<ul><li>Demokratiebildung <b>fest verankert</b>, nicht nur kurz vor Wahlen</li><li><b>Medienkompetenz</b> als Pflichtteil</li><li><b>echte Mitbestimmung</b>: Beteiligung ohne Wirkung frustriert</li><li>mehr Unterrichtszeit, gutes Material, verlässliche Partner</li></ul>
<h3>Müssen Lehrkräfte neutral sein?</h3>
<p>Hier unterscheidet Schwanholz zwei Dinge (S. 58):</p>
<div class="merk"><b>Neutralität richtig verstehen</b><div class="mrows">
<div><span class="ml">Neutralität gegenüber Parteien</span><span>Der <b>Staat</b> darf keine demokratische Partei bevorzugen oder benachteiligen (Chancengleichheit, Art. 21 GG).</span></div>
<div><span class="ml">Keine Wertneutralität</span><span>Lehrkräfte sollen für <b>Grundgesetz, Demokratie und Menschenrechte</b> eintreten, ohne zu indoktrinieren.</span></div></div></div>
<p>Kontroverses muss dabei <b>kontrovers</b> dargestellt werden.</p>
<div class="ergbox"><b>Ergänzung, ein Einwand für den Essay:</b> Schule allein kann Ursachen wie Ungleichheit oder die Logik der Plattformen nicht beseitigen. Schwanholz sagt selbst, dass diese Probleme nur <b>politisch</b>, etwa durch Gesetze, eingehegt werden können (S. 59). Kontroversität und Indoktrinationsverbot kennst du auch aus dem <b>Beutelsbacher Konsens</b>.</div>
<p class="small muted">Für deinen GL-Unterricht: Eine Pro-Kontra-Debatte mit zugelosten Rollen trainiert genau diese Kontroversitätskompetenz. Schwanholz hat zur Kommunalwahl 2025 übrigens in Duisburg geforscht (S. 57, 59).</p>`,
check:[
 {q:"Was ist Kontroversitätskompetenz?", o:["Jede Diskussion gewinnen können","Streitfragen aus dem Weg gehen können","Meinungsverschiedenheiten aushalten können"], a:2, ex:"Auch dann, wenn es keine eindeutige Antwort gibt.",
  w:{0:"Es geht nicht ums Gewinnen.",1:"Das wäre gerade das Gegenteil."}},
 {q:"Warum eignet sich die Schule nach Schwanholz besonders?", o:["Sie erreicht durch die Schulpflicht alle","Sie ist frei von jedem Konflikt","Sie kann soziale Netzwerke verbieten"], a:0, ex:"Auch Jugendliche aus verschiedenen Filterblasen treffen sich dort.",
  w:{1:"Polarisierte Debatten gibt es auch im Klassenzimmer.",2:"Regeln für Plattformen sind Sache der Politik."}},
 {q:"Was folgt aus dem Neutralitätsgebot für Lehrkräfte?", o:["Sie dürfen über Politik nicht sprechen","Sie dürfen für Demokratie eintreten","Sie müssen jede Aussage gleich bewerten"], a:1, ex:"Neutral muss der Staat gegenüber Parteien sein, nicht gegenüber den Werten des Grundgesetzes.",
  w:{0:"Kontroverse Themen gehören gerade in den Unterricht.",2:"Menschenfeindliche Aussagen müssen sie nicht gleich behandeln."}}
]},
{id:"v10-6", t:"Wozu vergleicht die Politikwissenschaft?", html:`
<p>Ab hier geht es um <b>Methoden</b>. Grundlage ist das Buch von Lauth, Pickel und Pickel.</p>
<h3>Äpfel und Birnen</h3>
<p>„Äpfel und Birnen kann man nicht vergleichen.“ Doch, sagt Lauth: nach Preis, Vitaminen oder Haltbarkeit (S. 1). <b>Vergleichen heißt nicht gleichsetzen.</b> Man braucht nur einen gemeinsamen Maßstab. Er heißt <b>tertium comparationis</b>, „das Dritte des Vergleichs“.</p>
<p>Beispiel: Vergleichst du Deutschland und die USA, kann der Maßstab sein, wie die Regierung ins Amt kommt.</p>
<h3>Wichtige Ziele (S. 15)</h3>
<ul><li>Gemeinsamkeiten und Unterschiede <b>erkennen</b></li><li>Fälle <b>ordnen</b>, etwa in Typen</li><li>Hypothesen und Theorien <b>entwickeln und prüfen</b></li><li>Lösungen für andere Länder finden (Politikberatung)</li></ul>
<h3>Variablen: Ursache und Wirkung (S. 28)</h3>
<div class="merk"><b>Drei Arten</b><div class="mrows">
<div><span class="ml">Abhängige Variable (y)</span><span>das, was <b>erklärt</b> werden soll</span></div>
<div><span class="ml">Unabhängige Variable (x)</span><span>die vermutete <b>Ursache</b></span></div>
<div><span class="ml">Kontextvariablen</span><span>die übrigen <b>Rahmenbedingungen</b></span></div></div></div>
<p>Beispiel: Führt hohe Arbeitslosigkeit (<b>x</b>) zu Erfolgen rechtsradikaler Parteien (<b>y</b>)? Die politische Kultur des Landes gehört zum <b>Kontext</b>.</p>
<h3>Was ist ein Fall? (S. 19–23)</h3>
<p>Oft ein Land, aber nicht immer. Auch eine Partei, eine Gemeinde oder eine Entscheidung kann ein Fall sein. Das hängt von der <b>Forschungsfrage</b> ab. Wichtig ist, dass sich Fälle klar <b>abgrenzen</b> lassen.</p>
<ul><li><b>synchron:</b> mehrere Fälle im selben Zeitraum</li><li><b>diachron:</b> Fälle aus verschiedenen Zeiten, etwa Weimar und Bonn</li></ul>`,
check:[
 {q:"Was ist das tertium comparationis?", o:["Der dritte untersuchte Fall im Vergleich","Der gemeinsame Vergleichsmaßstab","Das Ergebnis des gesamten Vergleichs"], a:1, ex:"Bei Äpfeln und Birnen zum Beispiel der Preis.",
  w:{0:"„Das Dritte“ meint keinen weiteren Fall.",2:"Es steht am Anfang, nicht am Ende."}},
 {q:"Eine Studie fragt, warum Demokratien zusammenbrechen. Was ist der Zusammenbruch?", o:["Die abhängige Variable","Die unabhängige Variable","Eine Kontextvariable"], a:0, ex:"Er soll erklärt werden.",
  w:{1:"Das wäre die vermutete Ursache.",2:"Das wären die übrigen Rahmenbedingungen."}},
 {q:"Der Vergleich der Weimarer Republik mit der Bundesrepublik ist …", o:["synchron","experimentell","diachron"], a:2, ex:"Die Fälle liegen in verschiedenen Zeiten.",
  w:{0:"Synchron hieße: im selben Zeitraum.",1:"Geschichte lässt sich nicht im Labor wiederholen."}}
]},
{id:"v10-7", t:"Einen Fall oder viele? Der Überblick", html:`
<p><b>Arend Lijphart</b> (1971) unterscheidet vier Methoden (bei Lauth S. 2 f., 49 f.). Ihn kennst du aus Sitzung 2.</p>
<div class="merk"><b>Vier Methoden</b><div class="mrows">
<div><span class="ml">Experiment</span><span>alle Bedingungen kontrolliert, in der Politik kaum möglich</span></div>
<div><span class="ml">Statistische Methode</span><span><b>viele</b> Fälle, wenige Variablen (large-N)</span></div>
<div><span class="ml">Vergleichende Methode</span><span><b>wenige</b> Fälle, gezielt ausgewählt (small-N)</span></div>
<div><span class="ml">Fallstudie</span><span><b>ein</b> Fall, viele Variablen</span></div></div></div>
<h3>Das Grundproblem: Breite oder Tiefe (S. 51)</h3>
<ul><li><b>Viele Fälle:</b> Das Ergebnis lässt sich eher <b>verallgemeinern</b>, bleibt aber oberflächlicher.</li><li><b>Wenige Fälle:</b> Man versteht sie <b>genau</b>, kann aber weniger auf andere schließen.</li></ul>
<p>Was besser ist, entscheidet die <b>Forschungsfrage</b>. Eine hohe Fallzahl allein macht eine Studie nicht gut (S. 50).</p>
<h3>Warum kein Experiment?</h3>
<p>Niemand kann ein Land testweise in eine Diktatur verwandeln. Deshalb versucht man, dem Experiment durch <b>kluge Auswahl der Fälle</b> nahezukommen (S. 61). Genau das leisten die Designs in Lektion 9.</p>
<h3>Typologien helfen beim Ordnen (S. 33–40)</h3>
<p>Eine Typologie kombiniert mindestens <b>zwei Merkmale</b>. Beispiel <b>Aristoteles</b>: Wie viele herrschen, und herrschen sie gut oder schlecht? Daraus ergeben sich sechs Herrschaftsformen.</p>
<div class="merk"><b>Zwei Arten von Typen</b><div class="mrows">
<div><span class="ml">Idealtyp (Weber)</span><span>gedanklich zugespitzt, kommt so <b>nicht rein</b> vor</span></div>
<div><span class="ml">Realtyp</span><span>ein <b>wirklicher Fall</b> als Muster, etwa Großbritannien für das parlamentarische System</span></div></div></div>
<p class="small muted">„Ideal“ heißt hier nicht „gut“. Auch für die Diktatur gibt es einen Idealtyp.</p>`,
check:[
 {q:"Was kennzeichnet die statistische Methode?", o:["Ein einziger Fall und viele Variablen","Viele Fälle, wenige Variablen","Wenige Fälle in einem Labor"], a:1, ex:"Man spricht von large-N.",
  w:{0:"Das ist die Fallstudie.",2:"Ein Labor gibt es in der Politik kaum."}},
 {q:"Welcher Nachteil entsteht, wenn man sehr viele Fälle untersucht?", o:["Man kann nichts verallgemeinern","Man braucht keine Theorie mehr","Man erfasst die Fälle weniger genau"], a:2, ex:"Breite geht zulasten der Tiefe.",
  w:{0:"Verallgemeinern gelingt dann gerade besser.",1:"Ohne Theorie weiß man nicht, was man vergleichen soll."}},
 {q:"Was ist ein Idealtyp nach Max Weber?", o:["Ein gedanklich zugespitztes Modell","Der moralisch beste Fall","Ein typisches Beispiel aus der Geschichte"], a:0, ex:"In der Wirklichkeit kommt er nicht rein vor.",
  w:{1:"„Ideal“ ist hier keine Wertung.",2:"Das wäre ein Realtyp."}}
]},
{id:"v10-8", t:"Fallstudien: fünf Typen", html:`
<p>Eine <b>Fallstudie</b> untersucht <b>einen Fall</b> möglichst genau. Lauth nennt fünf Typen nach Hague, Harrop und Breslin (S. 54–57).</p>
<div class="merk"><b>Fünf Typen</b><div class="mrows">
<div><span class="ml">1. repräsentativ</span><span><b>typisch</b> für eine Gruppe. Beispiel: Großbritannien für die Mehrheitsdemokratie</span></div>
<div><span class="ml">2. prototypisch</span><span><b>früh dran</b>: zeigt, was später typisch wird. Beispiel: Tocqueville über die Demokratie in Amerika (1835)</span></div>
<div><span class="ml">3. abweichend (deviant)</span><span><b>passt nicht</b> zur Theorie. Beispiel: viel Fremdenfeindlichkeit, aber keine erfolgreiche rechtspopulistische Partei</span></div>
<div><span class="ml">4. entscheidend (crucial)</span><span><b>Härtetest</b> unter besonders günstigen oder ungünstigen Bedingungen. Beispiel: Michels und die SPD (1911)</span></div>
<div><span class="ml">5. archetypisch</span><span><b>begründet eine neue Theorie</b>. Beispiel: O’Donnell über Argentinien, daraus die „delegative Demokratie“</span></div></div></div>
<h3>Der Härtetest von Michels</h3>
<p>Robert Michels behauptete: In jeder großen Organisation herrscht am Ende eine kleine Gruppe. Er prüfte das ausgerechnet an der <b>SPD</b>, die besonders demokratisch sein wollte. Selbst dort fand er Belege. Das machte seine These stark. Solche ungünstigen Bedingungen heißen <b>least likely</b>, besonders günstige <b>most likely</b>.</p>
<h3>Zählt eine Fallstudie überhaupt als Vergleich?</h3>
<p>Nur, wenn sie einen <b>Bezug zur Theorie</b> hat, also Hypothesen prüft oder entwickelt. Eine reine Beschreibung reicht nicht (S. 58).</p>
<h3>Stärken und Grenzen (S. 59)</h3>
<ul><li><b>Stärken:</b> erklärt komplexe Zusammenhänge, liefert neue Hypothesen, prüft vorhandene</li><li><b>Grenzen:</b> lässt sich nur begrenzt verallgemeinern, ist aufwendig, Gefahr nachträglicher Ad-hoc-Erklärungen</li></ul>
<p>Ein wichtiges Werkzeug ist das <b>Process Tracing</b>: Man verfolgt Schritt für Schritt, wie eine Ursache zur Wirkung führte.</p>`,
check:[
 {q:"Warum war Michels’ Untersuchung der SPD ein entscheidender Fall?", o:["Weil die SPD damals die größte Partei war","Weil die Bedingungen ungünstig waren","Weil die SPD typisch für alle Parteien war"], a:1, ex:"Findet man die Oligarchie sogar dort, ist die These stark.",
  w:{0:"Die Größe allein macht noch keinen Härtetest.",2:"Das wäre ein repräsentativer Fall."}},
 {q:"Ein Land ist reich und gebildet, trotzdem bricht die Demokratie zusammen. Die Theorie hatte Stabilität erwartet. Was liegt vor?", o:["Ein Vorläufer einer späteren Entwicklung","Ein typischer Fall für die ganze Gruppe","Ein Fall, der der Theorie widerspricht"], a:2, ex:"Lauth nennt Weimar als Fall mit günstigen Bedingungen (most likely), in dem das Erwartete ausblieb.",
  w:{0:"Prototypisch hieße: Vorläufer einer späteren Entwicklung.",1:"Repräsentativ hieße: typisch, also wie erwartet."}},
 {q:"Wann gehört eine Fallstudie zu den vergleichenden Methoden?", o:["Wenn sie einen Bezug zur Theorie hat","Wenn sie besonders umfangreich ist","Wenn sie den Fall nur beschreibt"], a:0, ex:"Sie soll Hypothesen prüfen oder entwickeln.",
  w:{1:"Der Umfang ist kein Kriterium.",2:"Reine Beschreibung reicht gerade nicht."}}
]},
{id:"v10-9", t:"Ähnliche oder verschiedene Fälle? MSCD und MDCD", html:`
<p>Das ist der <b>wichtigste Methodenteil</b>. Beide Designs gehen auf <b>John Stuart Mill</b> (1843) zurück (Lauth S. 61–69).</p>
<h3>Zum Einstieg: Bauchschmerzen nach dem Schulfest</h3>
<ul><li>Zwei Geschwister essen <b>fast dasselbe</b>. Nur Ali isst Kartoffelsalat, nur Ali wird krank. Verdächtig ist der <b>Unterschied</b>.</li>
<li>Drei Gäste essen <b>fast nur Verschiedenes</b>, alle werden krank. Alle hatten Kartoffelsalat. Verdächtig ist die <b>Gemeinsamkeit</b>.</li></ul>
${fig("mscd")}
<div class="merk"><b>Most Similar Cases Design (MSCD)</b><div class="mrows">
<div><span class="ml">Fälle</span><span>möglichst <b>ähnlich</b></span></div>
<div><span class="ml">Ergebnis (y)</span><span><b>verschieden</b></span></div>
<div><span class="ml">Gesucht</span><span>der <b>Unterschied</b>, der das erklärt</span></div>
<div><span class="ml">Logik nach Mill</span><span><b>Differenzmethode</b></span></div></div></div>
<div class="merk"><b>Most Different Cases Design (MDCD)</b><div class="mrows">
<div><span class="ml">Fälle</span><span>möglichst <b>verschieden</b></span></div>
<div><span class="ml">Ergebnis (y)</span><span><b>gleich</b></span></div>
<div><span class="ml">Gesucht</span><span>die <b>Gemeinsamkeit</b>, die das erklärt</span></div>
<div><span class="ml">Logik nach Mill</span><span><b>Konkordanzmethode</b></span></div></div></div>
<p>Merksatz: <b>Ähnliche Fälle, suche den Unterschied. Verschiedene Fälle, suche das Gemeinsame.</b></p>
<h3>Beispiele</h3>
<ul><li><b>MSCD:</b> die skandinavischen Länder. Sie ähneln sich in vielem, also lässt sich ein einzelner Unterschied gut prüfen.</li><li><b>MDCD:</b> Demokratisierung in Lateinamerika, Asien und Osteuropa. Gab es überall einen gemeinsamen Faktor, etwa wirtschaftlichen Aufschwung?</li></ul>
<h3>Schwächen</h3>
<ul><li><b>MSCD:</b> Ganz gleiche Fälle gibt es nicht. Vielleicht wirkt ein Unterschied, den man übersehen hat.</li>
<li><b>MDCD:</b> Ein Ergebnis kann <b>mehrere Ursachen</b> haben. Außerdem droht ein <b>selection bias</b>: Wer nur Fälle <b>mit</b> dem Ergebnis auswählt, verzerrt den Befund. Man braucht <b>Prüffälle</b> ohne das Ergebnis.</li>
<li><b>Beide:</b> Sie kennen nur „vorhanden“ oder „nicht vorhanden“. Die Wirklichkeit ist oft abgestuft.</li></ul>
<div class="ergbox"><b>Ergänzung zu den Abkürzungen:</b> Oft heißen die Designs auch Most Similar bzw. Most Different <b>Systems</b> Design (MSSD, MDSD). Gemeint ist im Kern dasselbe. Streng genommen sind Mills Methoden Verfahren der <b>Auswertung</b>, MSCD und MDCD dagegen Arten der <b>Fallauswahl</b>. Lauth koppelt beide zum Einstieg (S. 61).</div>`,
check:[
 {q:"Was sucht man im Most Similar Cases Design?", o:["Den Unterschied, der das Ergebnis erklärt","Die Gemeinsamkeit, die das Ergebnis erklärt","Den Fall, der am besten regiert wird"], a:0, ex:"Die Fälle sind ähnlich, das Ergebnis ist verschieden.",
  w:{1:"Das macht das Most Different Cases Design.",2:"Eine Wertung ist nicht das Ziel."}},
 {q:"Welche Methode von Mill gehört zum MDCD?", o:["Die Differenzmethode","Die statistische Methode","Die Konkordanzmethode"], a:2, ex:"Konkordanz heißt Übereinstimmung.",
  w:{0:"Sie gehört zum MSCD.",1:"Sie stammt nicht aus diesem Paar."}},
 {q:"Eine Forscherin untersucht nur Länder, in denen es eine Revolution gab. Welches Problem droht?", o:["Zu viele abhängige Variablen","Verzerrung durch Fallauswahl","Ein zu kurzer Zeitraum der Studie"], a:1, ex:"Selection bias: Es fehlen Prüffälle ohne Revolution.",
  w:{0:"Das ist hier nicht das Hauptproblem.",2:"Über den Zeitraum sagt die Frage nichts."}}
]}
];

CARDS[10]=[
 {id:"v10-c01", f:"Was heißt Polarisierung, ganz neutral?", b:"Viele stehen **an den Rändern**, wenige **in der Mitte**.\nBeispiel im Text: Trampeltier mit zwei Höckern, Gegenbild ist das Dromedar mit einem"},
 {id:"v10-c02", f:"Wann hilft Polarisierung der Demokratie, wann schadet sie?", b:"Sie hilft: Unterschiede werden klar erkennbar.\nSie schadet: Aus Kontroversen werden Feindschaften.\nBeispiel: Zwei Parteien mit klaren Programmen (hilft), „Mit denen rede ich nicht“ (schadet)."},
 {id:"v10-c03", f:"Drei Arten von Polarisierung (Schwanholz)", b:"1. Kognitiv: Wir sind uns in der Sache uneinig\n2. Affektiv: Wir mögen die andere Gruppe nicht\n3. Wahrgenommen: Wir glauben, gespalten zu sein"},
 {id:"v10-c04", f:"Was ist affektive Polarisierung?", b:"Man wertet die **eigene Gruppe auf** und die **andere ab**. Es geht um Gefühle, nicht um Sachfragen.\nBeispiel: „Mit denen rede ich gar nicht erst.“"},
 {id:"v10-c05", f:"Ist Deutschland polarisiert? Mau und Merkel", b:"Mau u. a.: kein großer Kulturkampf, die Gruppen liegen nah beieinander\nMerkel: ja, entlang einer neuen kulturellen Konfliktlinie"},
 {id:"v10-c06", f:"Kosmopoliten und Kommunitaristen (Merkel)", b:"Kosmopoliten: städtisch, akademisch, offen für Migration\nKommunitaristen: traditionsbewusst, national, für sozialen Schutz"},
 {id:"v10-c07", f:"Was richtet Moralisierung an? (Merkel)", b:"Die eigene Position gilt als **moralisch überlegen**. So werden Gegner zu **Feinden** und Kompromisse **unmöglich**.\nBeispiel: „Wer anders denkt, ist ein schlechter Mensch.“"},
 {id:"v10-c08", f:"Drei Verstärker von Polarisierung", b:"1. Parteien: polarisierende Programme und Populismus\n2. Ungleichheit: große Unterschiede beim Einkommen\n3. Online-Medien: verstärken vor allem den Eindruck"},
 {id:"v10-c09", f:"Wahlsystem und Verfassungsgericht: Wirken sie auf Polarisierung?", b:"Wahlsystem: eher neutral\nVerfassungsgericht: kann abschwächen, weil die Menschen ihm stark vertrauen"},
 {id:"v10-c10", f:"Was machen Online-Medien mit Polarisierung? (Krämer)", b:"Extreme sind dort **überrepräsentiert**. Darum **wirkt** die Gesellschaft gespaltener, als sie ist. Später können sich auch die Einstellungen ändern.\nBeispiel: Zehn Leute schreiben tausend wütende Kommentare."},
 {id:"v10-c11", f:"Was hilft am besten gegen Polarisierung? (Schwanholz)", b:"**Persönliche, respektvolle Begegnung.** Die andere Seite bekommt ein Gesicht.\nBeispiel: Beim Sport oder in der Schule trifft man Leute, denen man online nie zuhören würde."},
 {id:"v10-c12", f:"Was ist ein Local Open Public Space? (Jarren u. a.)", b:"Ein **öffentlicher Raum zum Diskutieren vor Ort**, als Gegengewicht zu den großen Plattformen. Offen ist, ob Jugendliche ihn annehmen."},
 {id:"v10-c13", f:"Was ist Kontroversitätskompetenz?", b:"**Streitfragen aushalten**, auch wenn es keine eindeutige Antwort gibt. Lernen kann man das besonders in der Schule.\nBeispiel: Debatte mit zugelosten Rollen"},
 {id:"v10-c14", f:"Drei Gründe für die Schule als Gegengewicht", b:"1. Schulpflicht: Sie erreicht alle.\n2. Begegnung ohne Bildschirm\n3. Ort, um Streiten zu üben"},
 {id:"v10-c15", f:"Was Demokratiebildung in der Schule braucht: vier Punkte", b:"1. Feste Verankerung statt Aktionen vor Wahlen\n2. Medienkompetenz\n3. Echte Mitbestimmung\n4. Zeit und gutes Material"},
 {id:"v10-c16", f:"Muss Schule neutral sein? (Schwanholz)", b:"Gegenüber **Parteien ja**, gegenüber den **Werten des Grundgesetzes nein**. Verboten ist Indoktrination.\nBeispiel: Keine Wahlempfehlung geben, aber Menschenwürde verteidigen."},
 {id:"v10-c17", f:"Was ist das Tertium comparationis?", b:"Der **gemeinsame Maßstab**, ohne den man nicht vergleichen kann.\nBeispiel: Äpfel und Birnen nach dem Preis vergleichen"},
 {id:"v10-c18", f:"Abhängige und unabhängige Variable", b:"Abhängig (y): was erklärt werden soll\nUnabhängig (x): die vermutete Ursache\nBeispiel: Arbeitslosigkeit (x) und Wahlerfolg (y)"},
 {id:"v10-c19", f:"Was sind Kontextvariablen?", b:"Die **übrigen Rahmenbedingungen**. Sie zählen, weil eine Ursache nicht überall gleich wirkt.\nBeispiel: Arbeitslosigkeit wirkt anders, wenn der Sozialstaat stark ist."},
 {id:"v10-c20", f:"Was ist ein „Fall“?", b:"Die **Einheit, die man vergleicht**. Was das ist, hängt von der Forschungsfrage ab.\nBeispiel: ein Land, eine Partei oder eine Entscheidung"},
 {id:"v10-c21", f:"Synchroner und diachroner Vergleich", b:"Synchron: zur gleichen Zeit\nDiachron: zu verschiedenen Zeiten\nBeispiel im Text: Weimar und Bonn (diachron)"},
 {id:"v10-c22", f:"Vier Methoden nach Lijphart", b:"1. Experiment\n2. Statistische Methode (viele Fälle)\n3. Vergleichende Methode (wenige Fälle)\n4. Fallstudie (ein Fall)\nBeispiel: Zu 2: Wahlbeteiligung in 100 Ländern. Zu 4: nur Polen, dafür ganz genau."},
 {id:"v10-c23", f:"Viele Fälle oder wenige?", b:"Viele: besser zu verallgemeinern, aber ungenauer\nWenige: genauer, aber schlechter zu verallgemeinern\nBeispiel: Umfrage in 100 Schulen oder ein Jahr in einer Schule mitlaufen"},
 {id:"v10-c24", f:"Idealtyp und Realtyp", b:"Idealtyp: gedanklich zugespitzt, kommt nicht rein vor (Weber)\nRealtyp: ein wirklicher Fall als Muster\nBeispiel im Text: Großbritannien (Realtyp)"},
 {id:"v10-c25", f:"Fünf Typen von Fallstudien: Wofür steht der Fall?", b:"1. Repräsentativ: typisch für viele\n2. Prototypisch: Vorläufer\n3. Abweichend: passt nicht zur Theorie\n4. Entscheidend: Härtetest\n5. Archetypisch: begründet eine Theorie"},
 {id:"v10-c26", f:"Was ist ein entscheidender Fall (crucial case)?", b:"Ein **Härtetest für eine Theorie**, unter ungünstigen (**least likely**) oder günstigen Bedingungen (**most likely**).\nBeispiel im Text: Michels und die SPD (least likely)"},
 {id:"v10-c27", f:"Stärken und Grenzen von Fallstudien", b:"Stärken: erklären genau, liefern neue Hypothesen\nGrenzen: kaum verallgemeinerbar, aufwendig, Gefahr von Ad-hoc-Erklärungen"},
 {id:"v10-c28", f:"Was ist Process Tracing?", b:"Man verfolgt **Schritt für Schritt**, wie eine Ursache zur Wirkung führt.\nBeispiel: Vom ersten Protest über die Anhörung bis zum Gesetz."},
 {id:"v10-c29", f:"Most Similar Cases Design (MSCD): Welche Fälle, was sucht man?", b:"**Ähnliche Fälle, verschiedenes Ergebnis.** Gesucht ist der **Unterschied**, der es erklärt.\nBeispiel im Text: skandinavische Länder"},
 {id:"v10-c30", f:"Most Different Cases Design (MDCD): Welche Fälle, was sucht man?", b:"**Verschiedene Fälle, gleiches Ergebnis.** Gesucht ist die **Gemeinsamkeit**, die es erklärt.\nBeispiel im Text: Demokratisierung auf drei Kontinenten"},
 {id:"v10-c31", f:"Differenz- und Konkordanzmethode (Mill)", b:"Differenzmethode: gehört zum MSCD, sucht den Unterschied\nKonkordanzmethode: gehört zum MDCD, sucht das Gemeinsame"},
 {id:"v10-c32", f:"Was ist ein Selection bias?", b:"Eine **Verzerrung durch die Auswahl** der Fälle, typisch: nur Fälle **mit** dem gesuchten Ergebnis. Abhilfe sind Prüffälle **ohne** das Ergebnis.\nBeispiel: Wer nur erfolgreiche Gründer befragt, hält Mut für das Erfolgsrezept."}
];
Object.assign(CARD_CTX,{
 "v10-c01":"Definition","v10-c02":"Leicht zu verwechseln","v10-c03":"Überblick","v10-c04":"Fachbegriff","v10-c05":"Streitfrage","v10-c06":"Zwei Pole","v10-c07":"Ursache","v10-c08":"Ursachen","v10-c09":"Ursachen","v10-c10":"Ursachen",
 "v10-c11":"Gegenmittel","v10-c12":"Gegenmittel","v10-c13":"Schule","v10-c14":"Schule","v10-c15":"Schule","v10-c16":"Schule","v10-c17":"Methoden","v10-c18":"Methoden","v10-c19":"Methoden","v10-c20":"Methoden",
 "v10-c21":"Methoden","v10-c22":"Methoden im Überblick","v10-c23":"Methoden im Überblick","v10-c24":"Typologien","v10-c25":"Fallstudien","v10-c26":"Fallstudien","v10-c27":"Fallstudien","v10-c28":"Fallstudien","v10-c29":"Vergleichsdesigns","v10-c30":"Vergleichsdesigns","v10-c31":"Vergleichsdesigns","v10-c32":"Vergleichsdesigns"});
Object.assign(CARD_INFO,{
 "v10-c03":"Merkhilfe: Kopf (kognitiv), Herz (affektiv), Brille (wahrgenommen).",
 "v10-c29":"Auch Most Similar Systems Design (MSSD) genannt.",
 "v10-c30":"Auch Most Different Systems Design (MDSD) genannt."});

KREUZ.push(
 {id:"v10-x01", ch:10, stem:"Zum Begriff Polarisierung gilt:", s:[
  ["Der Begriff ist zunächst neutral.", true, "Er beschreibt eine Verteilung mit stark besetzten Rändern."],
  ["Affektive Polarisierung meint unterschiedliche Meinungen zu Sachthemen.", false, "Das ist <b>kognitive</b> Polarisierung. Affektiv meint Gefühle gegenüber Gruppen."],
  ["Eine Gesellschaft kann gespaltener wirken, als sie ist.", true, "Das ist wahrgenommene Polarisierung."]]},
 {id:"v10-x02", ch:10, stem:"Zu Befunden und Ursachen gilt:", s:[
  ["Mau, Lux und Westheuser sehen Deutschland in einem großen Kulturkampf.", false, "Sie <b>widersprechen</b> dieser These gerade."],
  ["Merkel nennt Moralisierung als Ursache.", true, "Beide Lager halten sich für moralisch überlegen."],
  ["Verfassungsgerichte verstärken nach Schwanholz die Polarisierung.", false, "Sie können sie wegen des hohen Vertrauens eher <b>abschwächen</b>."]]},
 {id:"v10-x03", ch:10, stem:"Zur Rolle der Schule gilt nach Schwanholz:", s:[
  ["Lehrkräfte müssen auch gegenüber Demokratie und Menschenrechten neutral sein.", false, "Sie sollen dafür <b>eintreten</b>, ohne zu indoktrinieren."],
  ["Demokratiebildung soll dauerhaft verankert sein.", true, "Einzelne Aktionen kurz vor Wahlen reichen nicht."],
  ["Beteiligung ohne echte Wirkung kann frustrieren.", true, "Mitbestimmung muss als wirksam erlebt werden."]]},
 {id:"v10-x04", ch:10, stem:"Zu Fallstudien gilt:", s:[
  ["Ein abweichender Fall passt nicht zur Theorie.", true, "Er hilft, die Theorie zu verbessern."],
  ["Fallstudien lassen sich besonders leicht verallgemeinern.", false, "Das ist gerade ihre <b>Schwäche</b>."],
  ["Michels prüfte seine These an einer Partei, die besonders demokratisch sein wollte.", true, "Es war die SPD, ein least-likely-Fall."]]},
 {id:"v10-x05", ch:10, stem:"Zu MSCD und MDCD gilt:", s:[
  ["Beim MSCD sind die Fälle ähnlich und die Ergebnisse verschieden.", true, "Gesucht wird der entscheidende Unterschied."],
  ["Das MDCD folgt der Differenzmethode.", false, "Es folgt der <b>Konkordanzmethode</b>."],
  ["Das MDCD ist gegen selection bias geschützt.", false, "Dort <b>droht</b> er besonders, wenn nur Fälle mit dem Ergebnis gewählt werden."]]}
);
