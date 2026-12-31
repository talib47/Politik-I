/* ================= Vorlesung, Sitzung 8 (17.12.): Parteien, Wahlen und Wahlverhalten =================
   Kern: Folien 17.12. (48 Folien, Bildfolien 10–15, 17–22, 25, 27–30, 39–41, 44, 45, 47 als Bild gelesen; Folien 2–5 wiederholen Sitzung 7).
   Lektüre: Grotz/Schroeder (2021) Kap. 5 und 6, Schmidt (2022) Kap. II und III, von Beyme/Busch (2023) Kap. 4 und 5 (gezielt gelesene Abschnitte).
   Bücher Stand 2021/23, Neueres (Urteil 30.07.2024, Wahl 2025) ist Folie oder Ergänzung. IDs v8-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:8, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"Folien 261217", ok:true}, {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 5 und 6", ok:true},
 {k:"Lektüre", t:"von Beyme/Busch 2023, Kap. 4 und 5", ok:true}, {k:"Lektüre", t:"Schmidt 2022, Kap. II und III", ok:true}], added:"2026-12-27"});
chOf(8).lit="Lektüre: Grotz/Schroeder (2021, Kap. 5 und 6), Schmidt (2022, Kap. II und III), von Beyme/Busch (2023, Kap. 4 und 5). Parteien kommen im Seminar in Block II noch einmal vor.";

LESSONS[8]=[
{id:"v8-1", t:"Was ist eine Partei?", html:`
<p>Ein Sportverein, Greenpeace und die SPD sind alle freiwillige Zusammenschlüsse. Was macht nur die SPD zur Partei? Sie tritt zu <b>Wahlen</b> an und will selbst <b>Ämter</b> besetzen.</p>
<h3>Vier Definitionen von den Folien</h3>
<div class="merk"><b>Wer betont was?</b><div class="mrows">
<div><span class="ml">Weber</span><span><b>Macht:</b> freiwillige Organisation, die Macht erwerben will, für Inhalte oder persönliche Vorteile</span></div>
<div><span class="ml">Michels</span><span><b>Kampf:</b> eine kämpfende Organisation, die taktisch handelt</span></div>
<div><span class="ml">Duverger</span><span><b>Interessen:</b> Vertretung von Kollektivinteressen</span></div>
<div><span class="ml">Sartori</span><span><b>Wahl:</b> Gruppe, die über Wahlen Kandidaten in Ämter bringt</span></div></div></div>
<p>Sartoris Sicht heißt <b>elektoraler Parteibegriff</b>. Er trennt Parteien am klarsten von Verbänden und sozialen Bewegungen.</p>
<h3>Vier Eigenschaften nach Wiesendahl (Folie 13)</h3>
<ol><li>Parteien streben nach <b>Macht</b>.</li>
<li>Sie sind <b>Gesinnungsgemeinschaften</b> mit gemeinsamer Ideologie.</li>
<li>Sie leben von <b>freiwilliger</b> Mitarbeit, die jederzeit enden kann.</li>
<li>Sie <b>vermitteln</b> zwischen Gesellschaft und Staat.</li></ol>
<p>Wegen Punkt 4 heißen sie <b>intermediäre Organisationen</b>. Den Begriff kennst du aus Sitzung 6.</p>`,
check:[
 {q:"Was unterscheidet Parteien von Verbänden und sozialen Bewegungen?", o:["Sie vertreten gemeinsame Interessen","Sie treten zu Wahlen an","Sie haben freiwillige Mitglieder"], a:1, ex:"Das ist der elektorale Parteibegriff nach Sartori.",
  w:{0:"Das tun Verbände auch.",2:"Auch Vereine und Verbände leben von Freiwilligen."}},
 {q:"Wer stellt den Erwerb von Macht in den Mittelpunkt der Definition?", o:["Weber","Duverger","Sartori"], a:0, ex:"Macht dient bei ihm sachlichen Zielen oder persönlichen Vorteilen.",
  w:{1:"Er betont die Vertretung von Kollektivinteressen.",2:"Er betont die Teilnahme an Wahlen."}},
 {q:"Warum nennt man Parteien „intermediär“?", o:["Weil sie zwischen links und rechts stehen","Weil sie von Medien abhängig sind","Weil sie Gesellschaft und Staat verbinden"], a:2, ex:"Lateinisch inter heißt zwischen.",
  w:{0:"Gemeint ist die Stellung zwischen Bürgern und Staat, nicht im politischen Spektrum.",1:"Mit Medien hat das Wort nichts zu tun."}}
]},
{id:"v8-2", t:"Ziele und Funktionen von Parteien", html:`
<h3>Drei Ziele (Strøm 1990)</h3>
<div class="merk"><b>Was wollen Parteien?</b><div class="mrows">
<div><span class="ml">Vote seeking</span><span>möglichst viele <b>Stimmen</b></span></div>
<div><span class="ml">Office seeking</span><span><b>Ämter</b> und Ministerien</span></div>
<div><span class="ml">Policy seeking</span><span>eigene <b>Inhalte</b> durchsetzen</span></div></div></div>
<p>Die Ziele können sich widersprechen. Wer regieren will (office), muss im Koalitionsvertrag oft Inhalte aufgeben (policy) und verliert dann vielleicht Wähler (vote).</p>
<h3>Drei Bausteine jeder Partei (Folie 9)</h3>
<ul><li><b>elektoral:</b> Wähler und Wahlen</li><li><b>organisatorisch:</b> Mitglieder und Aufbau</li><li><b>programmatisch:</b> Ideen und Ziele</li></ul>
<h3>Vier Grundfunktionen</h3>
<p>Parteien sind „Multifunktionsgebilde“. Die Folie nennt mehrere Listen. Am besten merkst du dir die vier von Grotz/Schroeder:</p>
<ol><li><b>Interessenrepräsentation:</b> Interessen aufnehmen, auswählen, bündeln</li>
<li><b>Politische Gestaltung:</b> Vorschläge machen und durchsetzen, auch aus der Opposition</li>
<li><b>Integration:</b> Bürger informieren und beteiligen</li>
<li><b>Elitenrekrutierung:</b> Personal für Ämter finden und ausbilden</li></ol>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Eine einzelne Partei darf einseitig sein. Entscheidend ist, dass <b>alle Parteien zusammen</b> die wichtigen Interessen abdecken. Gelingt das nicht, entstehen <b>Repräsentationslücken</b>, die neue Parteien füllen können (S. 140 f.).</p></div>`,
check:[
 {q:"Eine Partei verzichtet in den Koalitionsverhandlungen auf ein Wahlversprechen, um ein Ministerium zu bekommen. Welches Ziel siegt?", o:["Office seeking","Policy seeking","Vote seeking"], a:0, ex:"Das Amt ist ihr hier wichtiger als der Inhalt.",
  w:{1:"Genau dieses Ziel stellt sie zurück.",2:"Um Stimmen geht es nach der Wahl gerade nicht."}},
 {q:"Eine Partei bereitet junge Mitglieder auf Mandate vor. Welche Funktion ist das?", o:["Interessenrepräsentation","Politische Gestaltung","Elitenrekrutierung"], a:2, ex:"Sie sorgt für Personal in politischen Ämtern.",
  w:{0:"Dabei ginge es darum, Wünsche der Gesellschaft zu bündeln.",1:"Dabei ginge es um inhaltliche Vorschläge."}},
 {q:"Wann entstehen nach Grotz/Schroeder Repräsentationslücken?", o:["Wenn eine einzelne Partei nur eine Gruppe anspricht","Wenn alle Parteien wichtige Interessen auslassen","Wenn eine große Partei in die Opposition gehen muss"], a:1, ex:"Dann haben neue Parteien eine Chance.",
  w:{0:"Einzelne Parteien dürfen einseitig sein.",2:"Auch die Opposition vertritt Interessen im Parlament."}}
]},
{id:"v8-3", t:"Woher Parteien kommen: fünf Konfliktlinien", html:`
<p>Parteien entstehen nicht zufällig. Hinter ihnen stehen große gesellschaftliche <b>Konflikte</b>. Jeder brachte eine <b>Parteienfamilie</b> hervor (Folie 14 nach Grotz/Schroeder, Tab. 6.4).</p>
<div class="merk"><b>Konflikt und Partei</b><div class="mrows">
<div><span class="ml">Staat gegen Kirche</span><span>frühes 19. Jh.: Liberale (FDP) und Christdemokraten (CDU, CSU)</span></div>
<div><span class="ml">Arbeit gegen Kapital</span><span>spätes 19. Jh.: Sozialdemokratie (SPD)</span></div>
<div><span class="ml">Reform gegen Revolution</span><span>frühes 20. Jh.: Kommunisten und Linke (Die Linke)</span></div>
<div><span class="ml">Materialismus gegen Postmaterialismus</span><span>spätes 20. Jh.: Grüne</span></div>
<div><span class="ml">Offene gegen geschlossene Gesellschaft</span><span>frühes 21. Jh.: Rechtspopulisten (AfD)</span></div></div></div>
<p><b>Postmaterialismus</b> heißt: Umwelt, Gleichstellung und Selbstverwirklichung zählen mehr als Wohlstand und Sicherheit.</p>
<h3>Zwei Achsen statt einer</h3>
<p>„Links“ und „rechts“ reichen allein nicht aus. Die Folie ordnet Parteien auf zwei Achsen:</p>
<ul><li><b>wirtschaftspolitisch:</b> links mehr Staat, rechts mehr Markt</li>
<li><b>gesellschaftspolitisch:</b> links offen und liberal, rechts konservativ und national</li></ul>
<p>So wird sichtbar: Die FDP steht wirtschaftlich rechts, gesellschaftlich aber eher links. Beim BSW ist es umgekehrt.</p>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Links und rechts unterscheiden sich vor allem im Verständnis von <b>Gleichheit</b> (nach Bobbio): Linke wollen Ungleichheit abbauen, Rechte sehen Unterschiede als gegeben und wollen sie eher bewahren (S. 163).</p></div>
<div class="ergbox"><b>Ergänzung:</b> Der Fachbegriff für solche dauerhaften Konfliktlinien ist <b>Cleavages</b>, geprägt von Lipset und Rokkan (1967). Er kommt auch im Seminar in Block II vor.</div>`,
check:[
 {q:"Aus welcher Konfliktlinie entstand die SPD?", o:["Staat gegen Kirche","Reform gegen Revolution","Arbeit gegen Kapital"], a:2, ex:"Sie vertrat im 19. Jahrhundert die Arbeiterschaft.",
  w:{0:"Daraus gingen Liberale und christliche Parteien hervor.",1:"An diesem Streit spaltete sich später die Arbeiterbewegung, und es entstanden kommunistische Parteien."}},
 {q:"Welcher Wunsch ist postmaterialistisch?", o:["Mehr Klimaschutz und Gleichstellung","Höhere Löhne und stabile Preise","Mehr Polizei und sichere Grenzen"], a:0, ex:"Es geht um Lebensqualität und Selbstverwirklichung.",
  w:{1:"Das ist ein klassisch materialistisches Ziel.",2:"Sicherheit gehört ebenfalls zu den materialistischen Werten."}},
 {q:"Warum nutzt die Folie zwei Achsen?", o:["Weil es in Deutschland zwei große Parteien gibt","Weil Wirtschaft und Gesellschaft zwei Themen sind","Weil Bund und Länder getrennt betrachtet werden"], a:1, ex:"Beispiel FDP: wirtschaftlich rechts, gesellschaftlich eher links.",
  w:{0:"Die Achsen stehen für Themen, nicht für Parteien.",2:"Die Grafik zeigt die Bundesparteien."}}
]},
{id:"v8-4", t:"Vom Honoratiorenclub zur Kartellpartei: Parteitypen", html:`
<p>Parteien haben sich mit der Gesellschaft verändert. Die Folie ordnet sie in einer <b>Entwicklungstypologie</b>.</p>
<ol><li><b>Honoratiorenpartei</b> (etwa 1860–1920): kleiner Kreis angesehener Bürger, kaum Mitglieder, entstanden im Parlament</li>
<li><b>Massenpartei</b> (etwa 1880–1950): viele Mitglieder aus einer Gruppe, feste Ideologie, entstanden außerhalb des Parlaments</li>
<li><b>Volkspartei</b> oder Catch-all-Partei (ab 1950): will Wähler aus allen Schichten, Ideologie wird schwächer</li>
<li><b>Kartellpartei</b> (ab 1950): eng mit dem Staat verflochten, Macht liegt bei Fraktion und Regierung</li>
<li><b>Unternehmerpartei</b> (ab 1990): von einer reichen Einzelperson gegründet und gelenkt, Mitglieder unwichtig</li></ol>
<p>Die Folie nennt außerdem Mitgliederparteien, professionalisierte Wählerparteien, Berufspolitikerparteien und professionalisierte Medienkommunikationsparteien.</p>
<p class="small muted">Die Typen sind Modelle. Echte Parteien mischen sie. Zeiträume nach der Tabelle auf Folie 15.</p>
<h3>Das Muster dahinter</h3>
<p>Die Bedeutung der <b>Mitglieder</b> steigt bis zur Massenpartei und sinkt danach. Die Nähe zum <b>Staat</b> nimmt zu.</p>
<div class="litbox">${LIT("Schmidt, Kap. III")}<p>Die CDU wandelte sich von der Honoratiorenpartei und dem <b>„Kanzlerwahlverein“</b> der Ära Adenauer zu einer modernen Partei mit hauptamtlichem Apparat. CDU, CSU und SPD gelten als Volksparteien, ihr Fundament schrumpft aber.</p></div>
<div class="ergbox"><b>Ergänzung:</b> Bekannte Namen dazu: <b>Kirchheimer</b> (Catch-all- bzw. Allerweltspartei, 1965) und <b>Katz/Mair</b> (Kartellpartei, 1995). Beispiel für eine Unternehmerpartei: Forza Italia von Silvio Berlusconi.</div>`,
check:[
 {q:"Woran erkennst du eine Massenpartei?", o:["Sie hat viele Mitglieder aus einer Gruppe und eine feste Ideologie","Sie spricht alle Schichten an und bleibt inhaltlich eher offen","Sie besteht aus wenigen angesehenen Bürgern ohne feste Organisation"], a:0, ex:"Typisch war die frühe Arbeiterpartei.",
  w:{1:"Das ist die Volkspartei.",2:"Das ist die Honoratiorenpartei."}},
 {q:"Was kennzeichnet die Kartellpartei?", o:["Lenkung durch einen reichen Gründer","Enge Verflechtung mit dem Staat","Starke Bindung an eine soziale Klasse"], a:1, ex:"Fraktion und Regierung sind wichtiger als die Basis.",
  w:{0:"Das ist die Unternehmerpartei.",2:"Das ist die Massenpartei."}},
 {q:"In welcher Reihenfolge entstanden die Typen?", o:["Volkspartei, Honoratiorenpartei, Massenpartei","Massenpartei, Volkspartei, Honoratiorenpartei","Honoratiorenpartei, Massenpartei, Volkspartei"], a:2, ex:"Erst wenige Angesehene, dann eine Klasse, dann alle.",
  w:{0:"Die Volkspartei kam erst nach dem Zweiten Weltkrieg.",1:"Honoratiorenparteien waren die ersten."}}
]},
{id:"v8-5", t:"Das Parteiensystem: sieben Kriterien, vier Phasen", html:`
<p>Eine Partei ist ein Spieler. Das <b>Parteiensystem</b> ist das ganze Spiel: alle Parteien und ihre Beziehungen im Wettbewerb (nach <b>Sartori</b>).</p>
<h3>Sieben Kriterien (Folie 17)</h3>
<p><b>Numerisch</b></p>
<ul><li><b>Format:</b> Wie viele Parteien gibt es?</li><li><b>Fragmentierung:</b> Wie zersplittert ist die Landschaft?</li><li><b>Symmetrie:</b> Gibt es eine übermächtige Partei?</li><li><b>Volatilität:</b> Wie stark ändern sich die Größen von Wahl zu Wahl?</li><li><b>Regionalisierung:</b> Wie sind die Parteien übers Land verteilt?</li></ul>
<p><b>Inhaltlich</b></p>
<ul><li><b>Polarisierung:</b> Wie weit liegen die Parteien auseinander?</li><li><b>Segmentierung:</b> Welche rechnerisch möglichen Koalitionen sind auch politisch möglich?</li></ul>
<h3>Vier Phasen in Deutschland</h3>
<div class="litbox">${LIT("Grotz/Schroeder")}<ol><li><b>1945–1953:</b> zersplittert und polarisiert, viele kleine Parteien</li>
<li><b>1953–1983:</b> <b>Zweieinhalb-Parteiensystem</b> aus CDU/CSU, SPD und der kleinen FDP</li>
<li><b>1983–2005:</b> zwei Lager, die Grünen und später die PDS kommen dazu</li>
<li><b>seit 2005:</b> bewegliches <b>Vielparteiensystem</b>, seit 2017 auch mit der AfD</li></ol>
<p>Zwischen 2017 und 2021 gab es rechnerisch <b>4,6</b> „effektive“ Parteien im Bundestag, in der zweiten Phase rund 2,5 (S. 165–168).</p></div>
<div class="ergbox"><b>Ergänzung:</b> Die Segmentierung ist heute hoch, weil die anderen Bundestagsparteien Koalitionen mit der AfD im Bund ausschließen. Auch wenn eine Mehrheit rechnerisch da wäre, kommt sie so politisch nicht zustande. Das macht Koalitionen über Lagergrenzen hinweg häufiger.</div>`,
check:[
 {q:"Zwischen zwei Wahlen verlieren die großen Parteien viele Stimmen an kleine. Welches Merkmal ist hoch?", o:["Die Volatilität","Die Regionalisierung","Die Symmetrie"], a:0, ex:"Sie misst die Veränderung von Wahl zu Wahl.",
  w:{1:"Dabei geht es um die Verteilung im Land.",2:"Dabei geht es darum, ob eine Partei übermächtig ist."}},
 {q:"Was beschreibt die Segmentierung?", o:["Wie weit die Parteiprogramme auseinanderliegen","Wie viele Parteien zur Wahl antreten","Welche möglichen Koalitionen auch realistisch sind"], a:2, ex:"Verglichen werden rechnerische und tatsächlich denkbare Bündnisse.",
  w:{0:"Das ist die Polarisierung.",1:"Das ist das Format."}},
 {q:"Welche Parteien bildeten das „Zweieinhalb-Parteiensystem“?", o:["CDU/CSU, SPD und Grüne","CDU/CSU, SPD und FDP","CDU/CSU, FDP und KPD"], a:1, ex:"Die FDP war die „halbe“ Partei und oft Zünglein an der Waage.",
  w:{0:"Die Grünen kamen erst 1983 in den Bundestag.",2:"Die KPD wurde 1956 verboten, die SPD fehlt hier."}}
]},
{id:"v8-6", t:"Parteien verlieren Mitglieder", html:`
<p>In den 1970er Jahren hatte die SPD über <b>eine Million</b> Mitglieder. 2021 waren es noch rund <b>394.000</b>, bei der CDU rund 384.000 (Folien 19 und 20).</p>
<h3>Der Verlauf</h3>
<ul><li>Bis in die 1970er und 1980er Jahre wachsen die großen Parteien.</li>
<li>Seit 1990 schrumpfen SPD und CDU stark.</li>
<li>Einzelne kleinere Parteien wachsen, vor allem die <b>Grünen</b> seit etwa 2017.</li></ul>
<h3>Wer ist Mitglied?</h3>
<ul><li><b>Frauenanteil 2021:</b> Grüne 42,3&nbsp;%, Linke 36,8&nbsp;%, SPD 33,1&nbsp;%, CDU 26,6&nbsp;%, CSU 21,6&nbsp;%, FDP 20,1&nbsp;%, AfD 18,7&nbsp;%</li>
<li><b>Junge bis 30:</b> bei CDU, CSU und SPD unter 10&nbsp;%, bei FDP und Linken zuletzt über 20&nbsp;%</li></ul>
<p>Auch die Mitglieder sind also kein Spiegelbild der Gesellschaft.</p>
<h3>Warum ist das ein Problem?</h3>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Mitglieder erfüllen vier Aufgaben (S. 147):</p><ol><li>Sie zahlen Beiträge.</li><li>Sie werben im Alltag und im Wahlkampf.</li><li>Sie bringen Themen aus der Gesellschaft ein.</li><li>Aus ihnen kommt das politische Personal.</li></ol><p>Schrumpfende Zahlen gelten deshalb als sichtbares Zeichen einer <b>Krise der Parteiendemokratie</b>. Von 1985 bis 2019 verloren die Bundestagsparteien zusammen über ein Drittel.</p></div>
<div class="litbox">${LIT("von Beyme/Busch")}<p>Partizipation verschwindet nicht unbedingt, sie <b>verlagert sich</b>, etwa zu Bürgerinitiativen und Demonstrationen. Ob das die Verluste ausgleicht, ist umstritten (S. 145).</p></div>`,
check:[
 {q:"Welche Partei hatte 2021 den höchsten Frauenanteil unter den Mitgliedern?", o:["Die SPD","Die Linke","Die Grünen"], a:2, ex:"42,3 %, also auch hier unter der Hälfte.",
  w:{0:"Sie liegt mit 33,1 % auf Platz drei.",1:"Sie liegt mit 36,8 % auf Platz zwei."}},
 {q:"Wie entwickelten sich die Mitgliederzahlen von SPD und CDU seit 1990?", o:["Sie sanken stark","Sie blieben stabil","Sie stiegen leicht"], a:0, ex:"Beide lagen 2021 unter 400.000.",
  w:{1:"Beide haben etwa die Hälfte verloren.",2:"Gewachsen sind eher kleinere Parteien wie die Grünen."}},
 {q:"Warum sind Mitglieder nach Grotz/Schroeder für eine Partei wichtig?", o:["Weil nur Mitglieder die Partei wählen dürfen","Weil sie Themen, Geld und Personal einbringen","Weil das Grundgesetz eine Mindestzahl vorschreibt"], a:1, ex:"Ohne sie leidet auch die Verbindung zur Gesellschaft.",
  w:{0:"Wählen dürfen alle Wahlberechtigten.",2:"Eine feste Zahl nennt das Grundgesetz nicht."}}
]},
{id:"v8-7", t:"Wahlen: Funktionen und zwei Grundtypen", html:`
<h3>Drei Grundfunktionen (Folie 24)</h3>
<ol><li><b>Repräsentation</b> des Volkes</li><li><b>Legitimation und Kontrolle</b> von Herrschaft</li><li><b>Integration</b> verschiedener Meinungen</li></ol>
<p>Das <b>Wahlsystem</b> regelt, wie Wähler ihre Stimme abgeben und wie daraus <b>Sitze</b> werden (nach Nohlen).</p>
<h3>Mehrheitswahl oder Verhältniswahl?</h3>
<p><b>Mehrheitswahl</b></p>
<ul><li>Im Wahlkreis gewinnt nur eine Person, die anderen Stimmen verfallen.</li><li>Ziel: <b>klare Mehrheiten</b></li><li>Folge: wenige Parteien, oft Einparteienregierung</li><li>Maßstab: <b>Funktionalität</b></li></ul>
<p><b>Verhältniswahl</b></p>
<ul><li>Sitze entsprechen dem Stimmenanteil.</li><li>Ziel: <b>genaues Abbild</b> des Wählerwillens</li><li>Folge: viele Parteien, meist Koalitionen</li><li>Maßstab: <b>Gerechtigkeit</b></li></ul>
<p>Das ist ein echter <b>Zielkonflikt</b>: Ein Wahlsystem kann nicht beides zugleich voll erfüllen.</p>
<h3>Fünf Wahlrechtsgrundsätze</h3>
<p>Allgemein, unmittelbar, frei, gleich, geheim. Sie stehen in <b>Art. 38 GG</b> für den Bundestag und in <b>Art. 28 GG</b> für Länder, Kreise und Gemeinden. Einzelheiten regelt das <b>Bundeswahlgesetz</b>.</p>
<div class="ergbox"><b>Ergänzung:</b> Die Folie fragt, ob Wahlsysteme Parteiensysteme formen. Dafür steht <b>Duvergers Gesetz</b>: Relative Mehrheitswahl begünstigt zwei Parteien, Verhältniswahl viele. Es ist eher eine Tendenz als ein Gesetz. In Großbritannien gibt es trotz Mehrheitswahl starke Regionalparteien.</div>`,
check:[
 {q:"Welchen Maßstab erfüllt die Verhältniswahl nach der Folie besser?", o:["Funktionalität","Gerechtigkeit","Einfachheit"], a:1, ex:"Der Wählerwille bildet sich genauer im Parlament ab.",
  w:{0:"Klare Mehrheiten fördert eher die Mehrheitswahl.",2:"Einfachheit ist auf der Folie kein Maßstab."}},
 {q:"Welche Folge hat Mehrheitswahl typischerweise?", o:["Wenige Parteien und klare Mehrheiten","Viele Parteien und Koalitionen","Gleich viele Sitze für alle Parteien"], a:0, ex:"Kleine Parteien gewinnen selten einen Wahlkreis.",
  w:{1:"Das ist typisch für Verhältniswahl.",2:"Das leistet kein Wahlsystem, und es wäre auch nicht gerecht."}},
 {q:"Wo stehen die Wahlgrundsätze für Länder und Gemeinden?", o:["In Art. 65 GG","In Art. 38 GG","In Art. 28 GG"], a:2, ex:"Er verlangt auch dort allgemeine, unmittelbare, freie, gleiche und geheime Wahlen.",
  w:{0:"Dort stehen die Prinzipien der Bundesregierung.",1:"Dort stehen sie für den Bundestag."}}
]},
{id:"v8-8", t:"Drei Länder, drei Wahlverfahren", html:`
<div class="merk"><b>Wer wählt wie?</b><div class="mrows">
<div><span class="ml">Deutschland</span><span><b>Personalisierte Verhältniswahl</b></span></div>
<div><span class="ml">Großbritannien</span><span><b>Relative Mehrheitswahl</b></span></div>
<div><span class="ml">Frankreich</span><span><b>Absolute Mehrheitswahl</b></span></div></div></div>
<h3>Deutschland: zwei Stimmen</h3>
<ul><li><b>Erststimme:</b> eine Person im Wahlkreis</li><li><b>Zweitstimme:</b> eine Landesliste. Sie entscheidet, <b>wie viele Sitze</b> eine Partei bekommt, und ist deshalb die wichtigere.</li></ul>
<p><b>Kritik:</b> komplizierte Berechnung, unklare Mehrheiten trotz Fünfprozenthürde.</p>
<h3>Großbritannien: Wer vorne liegt, gewinnt</h3>
<ul><li>650 Wahlkreise, eine Stimme</li><li>Es reicht die <b>relative</b> Mehrheit, also mehr als alle anderen.</li></ul>
<p><b>Kritik:</b> Viele Stimmen gehen verloren, kleine Parteien haben schlechte Chancen.</p>
<h3>Frankreich: zwei Wahlgänge</h3>
<ul><li>577 Wahlkreise</li><li><b>1. Wahlgang:</b> absolute Mehrheit und Stimmen von mindestens 25&nbsp;% der registrierten Wähler</li>
<li><b>2. Wahlgang:</b> Dabei ist, wer mindestens 12,5&nbsp;% der registrierten Wähler hatte. Dann genügt die relative Mehrheit.</li></ul>
<p><b>Kritik:</b> aufwendig, schlechte Chancen für kleine Parteien.</p>
<div class="litbox">${LIT("Grotz/Schroeder")}<p>Das deutsche System entstand als <b>Kompromiss</b>: Im Parlamentarischen Rat wollte nur die CDU/CSU die Mehrheitswahl. „Personalisiert“ heißt es, weil die Erststimme bestimmt, <b>wer</b> im Bundestag sitzt, aber nicht, <b>wie stark</b> die Parteien sind. Zwei getrennte Stimmen gibt es seit 1953 (S. 111 f.).</p></div>`,
check:[
 {q:"Welche Stimme entscheidet bei der Bundestagswahl über die Stärke der Parteien?", o:["Die Zweitstimme","Die Erststimme","Beide zu gleichen Teilen"], a:0, ex:"Sie geht an die Landesliste einer Partei.",
  w:{1:"Sie bestimmt, wer im Wahlkreis vorne liegt.",2:"Der Proporz richtet sich nur nach der Zweitstimme."}},
 {q:"Ein Kandidat gewinnt mit 35 %, weil alle anderen weniger haben. In welchem System reicht das sofort?", o:["In Frankreich","In beiden Ländern","In Großbritannien"], a:2, ex:"Dort genügt die relative Mehrheit.",
  w:{0:"Dort käme es zum zweiten Wahlgang, weil die absolute Mehrheit fehlt.",1:"Frankreich verlangt im ersten Wahlgang mehr als die Hälfte."}},
 {q:"Warum heißt das deutsche System „personalisiert“?", o:["Weil der Kanzler persönlich gewählt wird","Weil ein Teil der Sitze an Personen aus Wahlkreisen geht","Weil Wähler die Listen selbst umsortieren dürfen"], a:1, ex:"Im Kern bleibt es eine Verhältniswahl.",
  w:{0:"Den Kanzler wählt der Bundestag.",2:"Bei der Bundestagswahl sind die Listen starr."}}
]},
{id:"v8-9", t:"Aus Stimmen werden Sitze: drei Verfahren", html:`
<p>8 Sitze sind zu verteilen. Partei A hat 10.000 Stimmen, B 6.000 und C 1.500, zusammen 17.500 (Beispiel von Folie 27).</p>
<h3>1. D’Hondt: teilen und Höchstzahlen suchen</h3>
<p>Jede Stimmenzahl wird durch 1, 2, 3 und so weiter geteilt. Die acht größten Ergebnisse bekommen je einen Sitz.</p>
<ul><li>A: 10.000, 5.000, 3.333, 2.500, 2.000 → <b>5 Sitze</b></li><li>B: 6.000, 3.000, 2.000 → <b>3 Sitze</b></li><li>C: 1.500 → <b>0 Sitze</b></li></ul>
<h3>2. Hare/Niemeyer: Anteil und größter Rest</h3>
<p>Formel: Sitze mal Stimmen der Partei, geteilt durch alle Stimmen.</p>
<ul><li>A: 4,57 → 4 Sitze</li><li>B: 2,74 → 2 Sitze, dazu 1 für den größten Rest</li><li>C: 0,69 → 0 Sitze, dazu 1 für den zweitgrößten Rest</li></ul>
<p>Ergebnis: <b>4 : 3 : 1</b></p>
<h3>3. Sainte-Laguë/Schepers: teilen und runden</h3>
<p>Alle Stimmen werden durch denselben <b>Divisor</b> geteilt und normal gerundet. Passt die Summe nicht, ändert man den Divisor.</p>
<ul><li>Start: 17.500 : 8 = 2.187,5. Das ergibt 5 + 3 + 1 = 9, also einen Sitz zu viel.</li><li>Mit 2.300: 4,35 / 2,61 / 0,65 → <b>4 : 3 : 1</b>. Das sind 8.</li></ul>
<div class="merk"><b>Was du behalten solltest</b><div class="mrows">
<div><span class="ml">D’Hondt</span><span>begünstigt größere Parteien, hier geht C leer aus</span></div>
<div><span class="ml">Sainte-Laguë/Schepers</span><span>gilt heute bei Bundestagswahlen</span></div></div></div>
<p class="small muted">Für die Klausur reicht wahrscheinlich das Prinzip. Rechne das Beispiel einmal selbst nach, dann sitzt es.</p>`,
check:[
 {q:"Welches Verfahren wird heute bei Bundestagswahlen benutzt?", o:["Hare/Niemeyer","Sainte-Laguë/Schepers","D’Hondt"], a:1, ex:"Es teilt durch einen gemeinsamen Divisor und rundet.",
  w:{0:"Es wurde früher verwendet.",2:"Es galt bis in die 1980er Jahre."}},
 {q:"Was zeigt das Beispiel zu D’Hondt?", o:["Die kleine Partei geht leer aus","Es wird ein Sitz zu viel verteilt","Stimmenzahlen spielen keine Rolle"], a:0, ex:"C bekommt keinen Sitz, bei den anderen Verfahren einen.",
  w:{1:"Verteilt werden genau acht Sitze.",2:"Die Stimmen werden durch 1, 2, 3 und so weiter geteilt."}},
 {q:"Was macht man bei Hare/Niemeyer mit den übrigen Sitzen?", o:["Sie gehen an die größte Partei","Sie bleiben einfach unbesetzt","Sie gehen an die größten Reste"], a:2, ex:"Im Beispiel profitieren B und C.",
  w:{0:"Im Beispiel bekommt A gerade keinen weiteren Sitz.",1:"Alle acht Sitze werden vergeben."}}
]},
{id:"v8-10", t:"Wahlrechtsreform 2023 und Wahlen vor Ort", html:`
<h3>Das Problem: Überhangmandate</h3>
<p>Gewann eine Partei mehr Wahlkreise, als ihr nach Zweitstimmen zustand, durfte sie diese Sitze behalten. Das verzerrte den Wählerwillen und vergrößerte das Parlament.</p>
<ol><li><b>2013 und 2020:</b> Die anderen Parteien bekamen <b>Ausgleichsmandate</b>. Folge: Der Bundestag wuchs auf <b>736</b> Sitze (2021) statt 598.</li>
<li><b>2023:</b> Die Größe wird fest auf <b>630</b> Sitze begrenzt.</li></ol>
<div class="merk"><b>Was sich 2023 änderte</b><div class="mrows">
<div><span class="ml">Zweitstimmendeckung</span><span>Ein Wahlkreissieger bekommt nur dann einen Sitz, wenn die Zweitstimmen seiner Partei reichen.</span></div>
<div><span class="ml">Folge</span><span>Es gibt keine Überhang- und Ausgleichsmandate mehr. Einzelne Wahlkreise bleiben ohne direkt gewählten Abgeordneten.</span></div>
<div><span class="ml">Karlsruhe</span><span>Die Streichung der <b>Grundmandatsklausel</b> wurde gekippt.</span></div></div></div>
<p><b>Grundmandatsklausel:</b> Wer drei Wahlkreise gewinnt, kommt auch mit weniger als fünf Prozent in den Bundestag.</p>
<div class="ergbox"><b>Ergänzung:</b> Das Urteil fiel am 30. Juli 2024. Die Zweitstimmendeckung ist zulässig. Die Fünfprozenthürde ohne Grundmandatsklausel verstieß gegen das Grundgesetz, deshalb gilt die Klausel vorerst weiter. Die Folie nennt noch 733 Abgeordnete als aktuelle Zahl, seit der Wahl 2025 sind es 630.</div>
<h3>Landtagswahlen und Kommunalwahlen</h3>
<ul><li><b>Landtage:</b> Wahl alle 5 Jahre (Bremen 4), Fünfprozenthürde, Wahlalter 16 oder 18</li>
<li><b>Gemeinden:</b> Wahl meist alle 5 Jahre (Bayern 6), Verhältniswahl, <b>keine Sperrklausel</b>, auch <b>EU-Bürger</b> dürfen wählen</li>
<li><b>Bürgermeister:</b> direkt gewählt, im 1. Wahlgang absolute, im 2. relative Mehrheit</li>
<li><b>Gemeinderat:</b> oberstes Beschlussorgan der Gemeinde, ehrenamtlich, macht keine Gesetze</li></ul>
<div class="ergbox"><b>Ergänzung:</b> Laut Folie darf man in Hessen erst mit 21 in den Landtag gewählt werden. Das ist überholt: Seit einer Volksabstimmung 2018 gilt auch dort 18.</div>`,
check:[
 {q:"Was bedeutet Zweitstimmendeckung?", o:["Ein Stimmzettel gilt nur, wenn beide Stimmen abgegeben sind","Ein Wahlkreissieg zählt nur, wenn die Zweitstimmen reichen","Die Zweitstimme zählt doppelt so viel wie die Erststimme"], a:1, ex:"So bleibt der Bundestag bei 630 Sitzen.",
  w:{0:"Man darf auch nur eine Stimme abgeben.",2:"Eine solche Gewichtung gibt es nicht."}},
 {q:"Warum wuchs der Bundestag vor der Reform von 2023 so stark?", o:["Wegen der Überhang- und Ausgleichsmandate","Wegen der Senkung des Wahlalters auf 16 Jahre","Wegen der vielen neu gebildeten Wahlkreise"], a:0, ex:"2021 waren es 736 statt 598 Sitze.",
  w:{1:"Das Wahlalter ändert die Zahl der Wähler, nicht der Sitze.",2:"Die Zahl der Wahlkreise blieb bei 299."}},
 {q:"Wer darf bei Kommunalwahlen wählen, aber nicht bei Bundestagswahlen?", o:["Alle Einwohner ab 14 Jahren","Alle Menschen mit Aufenthaltstitel","Bürger anderer EU-Staaten"], a:2, ex:"Voraussetzung ist, dass sie dort wohnen.",
  w:{0:"Das Mindestalter ist je nach Land 16 oder 18.",1:"Menschen von außerhalb der EU dürfen nicht mitwählen."}}
]},
{id:"v8-11", t:"Wer wird gewählt? Zwei Arten von Repräsentation", html:`
<div class="merk"><b>Zwei Begriffe</b><div class="mrows">
<div><span class="ml">Deskriptiv</span><span><b>Abbild:</b> Das Parlament sieht aus wie die Gesellschaft (Geschlecht, Alter, Beruf).</span></div>
<div><span class="ml">Substanziell</span><span><b>Handeln für andere:</b> Abgeordnete vertreten die Interessen der Bürger („acting for“, Pitkin 1967).</span></div></div></div>
<p>Merkhilfe: Deskriptiv fragt „Wer sitzt da?“, substanziell fragt „Was tun sie?“.</p>
<h3>Der 21. Bundestag (Folien 39 bis 41)</h3>
<ul><li><b>Frauen:</b> Linke 36 von 64, Grüne 52 von 85, SPD 50 von 120, CDU/CSU 48 von 208, AfD 18 von 152</li>
<li><b>Alter:</b> Die größte Gruppe ist 50 bis 59 Jahre alt (186). Unter 30 sind 32.</li>
<li><b>Herkunft:</b> 5,1&nbsp;% wurden außerhalb Deutschlands geboren.</li>
<li><b>Beruf:</b> Die größte Gruppe kommt aus dem öffentlichen Dienst (179).</li>
<li><b>Arbeiter:</b> Ihr Anteil fiel von gut 13&nbsp;% (1949) auf unter 5&nbsp;% (2017).</li></ul>
<h3>Folgen laut Vorlesung (Folie 42)</h3>
<ul><li><b>Deskriptiv:</b> Nur kleine Teile der Bevölkerung sind abgebildet, die <b>soziale Schieflage</b> nimmt zu.</li>
<li><b>Substanziell:</b> Die <b>soziale Schließung</b> nimmt zu.</li>
<li>Schon das <b>Gefühl</b>, nicht vertreten zu sein, führt weg von der Wahlurne oder zu den politischen Rändern.</li></ul>
<p class="small muted">Das passt zu Sitzung 6: Hülder nennt das Erste die demografische Lücke, und die „ungleiche Responsivität“ ist ein Problem der substanziellen Repräsentation.</p>`,
check:[
 {q:"Eine reiche Anwältin setzt sich erfolgreich für Mindestlohnempfänger ein. Was liegt vor?", o:["Deskriptive Repräsentation","Substanzielle Repräsentation","Keine Repräsentation"], a:1, ex:"Sie handelt im Interesse der Gruppe, ohne ihr anzugehören.",
  w:{0:"Dafür müsste sie selbst zu dieser Gruppe gehören.",2:"Interessen anderer zu vertreten ist gerade Repräsentation."}},
 {q:"Wie entwickelte sich der Anteil von Abgeordneten mit Arbeiterhintergrund?", o:["Er stieg auf rund 13 %","Er blieb bei rund 9 %","Er fiel auf unter 5 %"], a:2, ex:"1949 lag er noch bei gut 13 %.",
  w:{0:"So hoch war er am Anfang, 1949.",1:"So hoch war er nur in den 1950er Jahren."}},
 {q:"Welche Folge hat das Gefühl, nicht repräsentiert zu sein, laut Folie?", o:["Nichtwahl oder Wahl der Ränder","Eintritt in eine Volkspartei","Häufigere Briefwahl"], a:0, ex:"So hängen Repräsentation und Wahlverhalten zusammen.",
  w:{1:"Die Volksparteien verlieren eher Mitglieder.",2:"Die Briefwahl hat andere Gründe, etwa Bequemlichkeit oder die Pandemie."}}
]},
{id:"v8-12", t:"Wer wählt, wer nicht, und warum?", html:`
${fig("btwahl")}
<p>Höchststand <b>1972</b>, Tiefpunkt <b>2009</b>, 2025 wieder <b>82,5&nbsp;%</b>. Bei Landtags- und Europawahlen gehen meist weniger Menschen wählen.</p>
<h3>Gründe für Nichtwahl 2021 (Folie 45)</h3>
<ul><li>„Politiker machen doch, was sie wollen“: <b>65&nbsp;%</b></li><li>kein überzeugender Politiker: 56&nbsp;%</li><li>keine Partei setzt sich für meine Themen ein: 47&nbsp;%</li></ul>
<p>Die Haupterklärung der Vorlesung ist die <b>Ausstattung mit Ressourcen</b>: Mehr Bildung und mehr Kaufkraft bedeuten höhere Beteiligung. Arbeitslosigkeit senkt sie.</p>
<div class="litbox">${LIT("Grotz/Schroeder")}<p><b>Vier Typen von Nichtwählern</b> (S. 125 f.):</p><ul><li><b>unecht:</b> verhindert, etwa krank</li><li><b>abwägend:</b> Wahl erscheint unwichtig</li><li><b>unzufrieden:</b> findet kein passendes Angebot</li><li><b>politikfern:</b> kein Interesse</li></ul>
<p>Problematisch ist die <b>soziale Schieflage</b>: Wählen vor allem Bessergestellte, leidet die politische Gleichheit.</p></div>
<h3>Wovon hängt ab, wen man wählt?</h3>
<div class="litbox">${LIT("Schmidt, Kap. II")}<ul><li><b>Langfristig:</b> soziale Lage, Konfession und <b>Parteiidentifikation</b>, eine Art gefühlte Mitgliedschaft</li><li><b>Kurzfristig:</b> Spitzenkandidaten, Streitfragen, zugeschriebene Kompetenz</li></ul><p>Die Parteibindung nimmt ab, im Osten ist sie besonders gering. Kurzfristige Faktoren werden deshalb wichtiger.</p></div>
<h3>Was könnte die Beteiligung steigern? (Folie 46)</h3>
<ul><li><b>Wahlpflicht.</b> Dagegen: Freiheit, nicht zu wählen, und mögliche Protestwahl.</li>
<li><b>Wahlalter senken.</b> Dagegen: mehr Berechtigte, nicht unbedingt mehr Wähler.</li>
<li><b>Einfache Sprache, mehrere Sprachen.</b> Dagegen: Aufwand und Kosten.</li>
<li><b>Termine bündeln, Briefwahl erleichtern.</b> Dagegen: Briefwahl war als Ausnahme gedacht.</li>
<li><b>Politische Bildung</b> in der Schule stärken.</li></ul>
<p><b>Briefwahl:</b> 1957 rund 5&nbsp;%, 2021 in der Pandemie 47,3&nbsp;%, 2025 noch 37&nbsp;%.</p>
<p class="small muted">Für deinen GL-Unterricht: Der letzte Punkt ist genau deine Aufgabe.</p>`,
check:[
 {q:"Was ist laut Vorlesung die Haupterklärung für Nichtwahl?", o:["Das schlechte Wetter am Wahltag","Zu viele Parteien auf dem Zettel","Ungleiche Ausstattung mit Ressourcen"], a:2, ex:"Bildung und Kaufkraft erhöhen die Beteiligung.",
  w:{0:"Das Wetter kommt auf den Folien nicht vor.",1:"Genannt wird eher, dass keine Partei die eigenen Themen vertritt."}},
 {q:"Jemand geht nicht wählen, weil das Ergebnis ohnehin feststeht. Welcher Typ ist das?", o:["Unechter Nichtwähler","Abwägender Nichtwähler","Politikferner Nichtwähler"], a:1, ex:"Er macht seine Teilnahme davon abhängig, wie wichtig die Wahl ist.",
  w:{0:"Der wäre gern gegangen, war aber verhindert.",2:"Der interessiert sich grundsätzlich nicht für Politik."}},
 {q:"Was passiert, wenn die Parteiidentifikation abnimmt?", o:["Kandidaten und aktuelle Themen werden wichtiger","Die soziale Herkunft wird entscheidend","Die Wahlergebnisse werden stabiler"], a:0, ex:"Die Wähler sind beweglicher.",
  w:{1:"Auch diese langfristige Prägung wird schwächer.",2:"Im Gegenteil, die Volatilität steigt."}}
]}
];

CARDS[8]=[
 {id:"v8-c01", f:"Was unterscheidet Parteien von Verbänden? (Sartori)", b:"Parteien **treten zu Wahlen an**, um Kandidaten **in Ämter** zu bringen. Verbände und Bewegungen tun das nicht.\nBeispiel: Greenpeace kämpft für Umweltschutz, steht aber nicht auf dem Stimmzettel."},
 {id:"v8-c02", f:"Was ist eine Partei? Drei Sichtweisen", b:"1. Weber: eine Organisation, die Macht erwerben will\n2. Michels: eine kämpfende Organisation mit Taktik\n3. Duverger: eine Vertretung gemeinsamer Interessen"},
 {id:"v8-c03", f:"Vier Eigenschaften von Parteien (Wiesendahl)", b:"1. Streben nach Macht\n2. Gemeinsame Gesinnung\n3. Freiwillige Mitarbeit\n4. Vermittlung zwischen Gesellschaft und Staat"},
 {id:"v8-c04", f:"Drei Ziele von Parteien (Strøm)", b:"1. Vote seeking: Stimmen\n2. Office seeking: Ämter\n3. Policy seeking: Inhalte\nBeispiel: Eine Partei verzichtet auf ein Ministerium, bekommt dafür ihr Klimagesetz: policy vor office."},
 {id:"v8-c05", f:"Drei Komponenten einer Partei", b:"1. Elektoral (Wähler)\n2. Organisatorisch (Mitglieder)\n3. Programmatisch (Ideen)"},
 {id:"v8-c06", f:"Vier Grundfunktionen von Parteien", b:"1. Interessen vertreten\n2. Politik gestalten\n3. Bürger integrieren\n4. Personal finden (Elitenrekrutierung)\nBeispiel: Die Partei stellt eine Kandidatin für den Stadtrat auf (Nr. 4)."},
 {id:"v8-c07", f:"Fünf Konfliktlinien und ihre Parteien", b:"Staat gegen Kirche: FDP, CDU/CSU\nArbeit gegen Kapital: SPD\nReform gegen Revolution: Die Linke\nMaterialismus gegen Postmaterialismus: Grüne\nOffene gegen geschlossene Gesellschaft: AfD"},
 {id:"v8-c08", f:"Was heißt Postmaterialismus?", b:"**Selbstverwirklichung, Umwelt, Gleichstellung** zählen mehr als Wohlstand und Sicherheit. Passt vor allem zu den Grünen.\nBeispiel: Lieber eine Vier-Tage-Woche als mehr Gehalt."},
 {id:"v8-c09", f:"Zwei Achsen des Parteienwettbewerbs", b:"Wirtschaftlich: mehr Staat oder mehr Markt\nGesellschaftlich: offen oder konservativ\nBeispiel im Text: FDP wirtschaftlich rechts, gesellschaftlich eher links"},
 {id:"v8-c10", f:"Honoratiorenpartei und Massenpartei", b:"Honoratiorenpartei: wenige Angesehene, kaum Mitglieder\nMassenpartei: viele Mitglieder aus einer Gruppe, feste Ideologie\nBeispiel: Die SPD der Arbeiterbewegung war eine Massenpartei."},
 {id:"v8-c11", f:"Was ist eine Volkspartei (Catch-all-Partei)?", b:"Sie will Wähler **aus allen Schichten**. Der Preis: Ihre **Ideologie wird schwächer**.\nBeispiel im Text: CDU, CSU, SPD"},
 {id:"v8-c12", f:"Was ist eine Kartellpartei?", b:"Sie ist **eng mit dem Staat verflochten**. Die Macht liegt bei Fraktion und Regierung, **nicht bei der Basis**.\nBeispiel: Staatliches Geld zählt mehr als Mitgliedsbeiträge."},
 {id:"v8-c13", f:"Was ist ein Parteiensystem? (Sartori)", b:"**Alle Parteien zusammen** und wie sie **miteinander konkurrieren**, nicht die einzelne Partei.\nBeispiel: Wie beim Fußball: nicht der Verein, sondern die Liga."},
 {id:"v8-c14", f:"Fünf Zahlen beschreiben ein Parteiensystem: Welche?", b:"1. Format: Wie viele Parteien?\n2. Fragmentierung: Wie zersplittert?\n3. Symmetrie: Wie groß ist der Abstand der beiden größten?\n4. Volatilität: Wie viele Wähler wechseln?\n5. Regionalisierung: Wie verschieden sind die Regionen?"},
 {id:"v8-c15", f:"Polarisierung und Segmentierung", b:"Polarisierung: Wie weit liegen die Parteien inhaltlich auseinander?\nSegmentierung: Wer schließt eine Koalition mit wem aus?\nBeispiel: Keine Partei will mit einer bestimmten anderen regieren: hohe Segmentierung."},
 {id:"v8-c16", f:"Format und Fragmentierung", b:"Format: Zahl der Parteien\nFragmentierung: Zersplitterung, die Größe zählt mit\nBeispiel: Zwei große und vier winzige Parteien: hohes Format, geringe Fragmentierung"},
 {id:"v8-c17", f:"Vier Phasen des deutschen Parteiensystems", b:"1. 1945–1953: zersplittert\n2. 1953–1983: Zweieinhalb-Parteiensystem\n3. 1983–2005: zwei Lager\n4. Seit 2005: Vielparteiensystem"},
 {id:"v8-c18", f:"Mitglieder der großen Parteien: der Trend", b:"1970er: SPD über 1 Million\n2021: SPD rund 394.000, CDU rund 384.000\nGegentrend: Grüne wachsen"},
 {id:"v8-c19", f:"Vier Gründe, warum Parteien Mitglieder brauchen", b:"1. Beiträge\n2. Werbung im Alltag und Wahlkampf\n3. Themen aus der Gesellschaft\n4. Personal für Ämter"},
 {id:"v8-c20", f:"Drei Grundfunktionen von Wahlen", b:"1. Repräsentation: Vertreter bestimmen\n2. Legitimation und Kontrolle: Macht geben und nehmen\n3. Integration: Bürger einbinden"},
 {id:"v8-c21", f:"Mehrheitswahl und Verhältniswahl", b:"Mehrheitswahl: klare Mehrheiten, wenige Parteien\nVerhältniswahl: genaues Abbild, viele Parteien, Koalitionen\nBeispiel: 10 % der Stimmen im ganzen Land bringen in Deutschland rund 10 % der Sitze, in Großbritannien manchmal fast keine."},
 {id:"v8-c22", f:"Zwei Maßstäbe für Wahlsysteme: Wer schneidet wo besser ab?", b:"Gerechtigkeit: die Verhältniswahl\nFunktionalität: die Mehrheitswahl"},
 {id:"v8-c23", f:"Wahlverfahren: Deutschland, Großbritannien, Frankreich", b:"Deutschland: personalisierte Verhältniswahl\nGroßbritannien: relative Mehrheitswahl\nFrankreich: absolute Mehrheitswahl"},
 {id:"v8-c24", f:"Erststimme und Zweitstimme", b:"Erststimme: eine Person im Wahlkreis\nZweitstimme: die Liste einer Partei, sie bestimmt deren Stärke im Bundestag"},
 {id:"v8-c25", f:"Relative und absolute Mehrheit", b:"Relativ: mehr Stimmen als jeder andere\nAbsolut: mehr als die Hälfte\nBeispiel: 40 zu 35 zu 25 ist nur eine relative Mehrheit"},
 {id:"v8-c26", f:"Drei Verfahren der Sitzverteilung", b:"D’Hondt: teilen durch 1, 2, 3 …, Höchstzahlen\nHare/Niemeyer: Anteil, dann größte Reste\nSainte-Laguë/Schepers: teilen und runden (Bundestag)"},
 {id:"v8-c27", f:"Was war ein Überhangmandat (bis 2023)?", b:"Eine Partei **gewann mehr Wahlkreise**, als ihr nach Zweitstimmen zustanden. Die anderen bekamen **Ausgleich**, der Bundestag wuchs.\nBeispiel im Text: 736 statt 598 Sitze (2021)"},
 {id:"v8-c28", f:"Wahlrechtsreform 2023: Was ist neu? Drei Punkte", b:"1. Immer 630 Sitze\n2. Ein Wahlkreissieg zählt nur, wenn die Zweitstimmen reichen (Zweitstimmendeckung)\n3. Keine Überhang- und Ausgleichsmandate mehr"},
 {id:"v8-c29", f:"Was ist die Grundmandatsklausel?", b:"**Drei gewonnene Wahlkreise** ersetzen die Fünfprozenthürde. 2023 sollte sie wegfallen, **Karlsruhe** hat das 2024 gestoppt.\nBeispiel: 2021 kam Die Linke mit 4,9 %, aber drei Wahlkreisen in den Bundestag."},
 {id:"v8-c30", f:"Kommunalwahlen: Was ist anders als beim Bundestag?", b:"1. Keine Sperrklausel\n2. EU-Bürger dürfen wählen\n3. Bürgermeister wird direkt gewählt"},
 {id:"v8-c31", f:"Deskriptive und substanzielle Repräsentation", b:"Deskriptiv: Das Parlament sieht aus wie die Gesellschaft.\nSubstanziell: Das Parlament handelt im Interesse der Leute (Pitkin).\nBeispiel: Mehr Frauen im Bundestag (deskriptiv), ein Gesetz für Alleinerziehende (substanziell)"},
 {id:"v8-c32", f:"Zwei Folgen mangelnder Repräsentation", b:"1. Abkehr von der Wahlurne\n2. Wahl an den politischen Rändern"},
 {id:"v8-c33", f:"Wahlbeteiligung bei Bundestagswahlen: drei Zahlen", b:"1972: 91,1 % (Höchststand)\n2009: 70,8 % (Tiefpunkt)\n2025: 82,5 %"},
 {id:"v8-c34", f:"Vier Typen von Nichtwählern", b:"1. Unecht: verhindert, etwa krank\n2. Abwägend: Diese Wahl erscheint unwichtig\n3. Unzufrieden: kein passendes Angebot\n4. Politikfern: kein Interesse"},
 {id:"v8-c35", f:"Wovon hängt die Wahlbeteiligung ab?", b:"Von den **Ressourcen** der Menschen: Mehr **Bildung und Kaufkraft** heben sie, **Arbeitslosigkeit** senkt sie.\nBeispiel: In reichen Stadtteilen gehen oft viel mehr Leute wählen als in armen."},
 {id:"v8-c36", f:"Wahlentscheidung: Was wirkt lange, was kurz?", b:"Langfristig: soziale Lage, Konfession, Bindung an eine Partei\nKurzfristig: Kandidaten, Streitfragen, Kompetenz\nBeispiel: „Bei uns wählt man SPD“ (lang), „Die Kandidatin überzeugt mich“ (kurz)"},
 {id:"v8-c37", f:"Wahlpflicht: ein Argument dafür, eines dagegen", b:"Dafür: höhere Beteiligung, auch von Ärmeren\nDagegen: Bevormundung, mehr Protestwahl\nBeispiel: Ein Ausweg wäre das Feld „Enthaltung“ auf dem Stimmzettel."}
];
Object.assign(CARD_CTX,{
 "v8-c01":"Was ist eine Partei?","v8-c02":"Drei Klassiker","v8-c03":"Was ist eine Partei?","v8-c04":"Was wollen Parteien?","v8-c05":"Aufbau","v8-c06":"Aufgaben","v8-c07":"Entstehung","v8-c08":"Fachbegriff","v8-c09":"Links und rechts",
 "v8-c10":"Parteitypen","v8-c11":"Parteitypen","v8-c12":"Parteitypen","v8-c13":"Grundbegriff","v8-c14":"Parteiensystem","v8-c15":"Leicht zu verwechseln","v8-c16":"Leicht zu verwechseln","v8-c17":"Geschichte","v8-c18":"Mitglieder","v8-c19":"Mitglieder",
 "v8-c20":"Wozu wählen?","v8-c21":"Wahlsysteme","v8-c22":"Bewertung","v8-c23":"Vergleich","v8-c24":"Bundestagswahl","v8-c25":"Leicht zu verwechseln","v8-c26":"Aus Stimmen werden Sitze","v8-c27":"Wahlrecht","v8-c28":"Wahlrecht","v8-c29":"Wahlrecht","v8-c30":"Wahlen vor Ort",
 "v8-c31":"Leicht zu verwechseln","v8-c32":"Wer wird gewählt?","v8-c33":"Wahlbeteiligung","v8-c34":"Nichtwahl","v8-c35":"Nichtwahl","v8-c36":"Wahlverhalten","v8-c37":"Streitfrage"});
Object.assign(CARD_INFO,{
 "v8-c06":"Die Folie zeigt daneben weitere Listen, z. B. fünf Funktionen: Personalbeschaffung, Interessenartikulation, Programm, Partizipation, Legitimation. Inhaltlich überschneiden sie sich.",
 "v8-c37":"Das Argument dafür ist eine Ergänzung, die Folie nennt vor allem Gegenargumente."});

KREUZ.push(
 {id:"v8-x01", ch:8, stem:"Zu politischen Parteien gilt:", s:[
  ["Office seeking meint das Streben nach politischen Ämtern.", true, "Dazu kommen vote seeking und policy seeking."],
  ["Auch Interessenverbände treten nach Sartori zu Wahlen an.", false, "Gerade die Teilnahme an Wahlen <b>unterscheidet</b> Parteien von Verbänden."],
  ["Die Grünen gehen auf den Konflikt um postmaterialistische Werte zurück.", true, "Dieser Konflikt entstand im späten 20. Jahrhundert."]]},
 {id:"v8-x02", ch:8, stem:"Zu Parteitypen und Mitgliedern gilt:", s:[
  ["Volksparteien richten sich an eine einzige soziale Klasse.", false, "Sie wollen Wähler aus <b>allen</b> Schichten. Auf eine Klasse zielt die Massenpartei."],
  ["Kartellparteien sind eng mit dem Staat verflochten.", true, "Fraktion und Regierung sind wichtiger als die Basis."],
  ["SPD und CDU haben seit 1990 viele Mitglieder verloren.", true, "2021 lagen beide unter 400.000."]]},
 {id:"v8-x03", ch:8, stem:"Zu Wahlsystemen gilt:", s:[
  ["Verhältniswahl führt eher zu Koalitionsregierungen.", true, "Weil viele Parteien ins Parlament kommen."],
  ["In Großbritannien braucht man im Wahlkreis die absolute Mehrheit.", false, "Die <b>relative</b> Mehrheit genügt."],
  ["Die Erststimme bestimmt die Stärke der Parteien im Bundestag.", false, "Das tut die <b>Zweitstimme</b>."]]},
 {id:"v8-x04", ch:8, stem:"Zur Wahlrechtsreform 2023 gilt:", s:[
  ["Der Bundestag hat jetzt höchstens 630 Sitze.", true, "Überhang- und Ausgleichsmandate entfallen."],
  ["Jeder Wahlkreissieger zieht sicher in den Bundestag ein.", false, "Nur wenn die <b>Zweitstimmen</b> seiner Partei den Sitz decken."],
  ["Das Bundesverfassungsgericht hat die Zweitstimmendeckung verworfen.", false, "Es hat sie <b>gebilligt</b>. Beanstandet wurde die Hürde ohne Grundmandatsklausel."]]},
 {id:"v8-x05", ch:8, stem:"Zum Wahlverhalten gilt:", s:[
  ["Menschen mit höherer Bildung gehen häufiger wählen.", true, "Die Vorlesung erklärt Nichtwahl vor allem mit Ressourcen."],
  ["Die niedrigste Beteiligung an einer Bundestagswahl gab es 2009.", true, "70,8 %."],
  ["Deskriptive Repräsentation bedeutet, im Interesse anderer zu handeln.", false, "Das ist <b>substanzielle</b> Repräsentation. Deskriptiv meint das Abbild der Gesellschaft."]]}
);
