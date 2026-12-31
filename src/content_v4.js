/* ================= Vorlesung, Sitzung 4 (19.11., online): Gewaltenteilung, Föderalismus, Bundesrat, Bundespräsident =================
   Kern: Folien 19.11. (26 Folien, Bildfolien 7–9, 12, 17, 18, 20 als Bild gelesen). Lektüre (LIT/litbox): Grotz/Schroeder (2021) Kap. 4, 10.4, 11;
   Schmidt (2022) Kap. V.3 und VI; von Beyme/Busch (2023) Kap. 9.2 und 10. Moodle nennt bei von Beyme „9“; der Föderalismus steht im Buch in Kap. 10, beides gelesen.
   Die Folien nennen Steffanis sechs Dimensionen nur mit Bildern: Erklärungen dazu sind Ergänzung. IDs v4-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:4, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"FOLIEN Vorlesung 261119", ok:true}, {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 10 und 11 (dazu Kap. 4)", ok:true},
 {k:"Lektüre", t:"von Beyme/Busch 2023, Kap. 9.2 und 10", ok:true}, {k:"Lektüre", t:"Schmidt 2022, Kap. V (dazu VI)", ok:true}], added:"2026-12-27"});
chOf(4).lit="Lektüre: Grotz/Schroeder (2021, Kap. 4, 10, 11), Schmidt (2022, Kap. V und VI), von Beyme/Busch (2023, Kap. 9.2 und 10).";

LESSONS[4]=[
{id:"v4-1", t:"Verfassungsorgane: Wer sind die obersten Organe?", html:`
<p><b>Verfassungsorgane</b> sind die obersten Organe eines Staates, die in der Verfassung vorgesehen sind. In Deutschland sind es sieben: fünf arbeiten ständig, zwei treten nur bei Bedarf zusammen.</p>
<table class="kvq"><tr><th colspan="2">Fünf ständige Organe</th></tr>
<tr><td><b>Bundesrat</b></td><td>Art. 50–53 GG</td></tr>
<tr><td><b>Bundespräsident</b></td><td>Art. 54–61 GG</td></tr>
<tr><td><b>Bundestag</b></td><td>Art. 38–48 GG</td></tr>
<tr><td><b>Bundesregierung</b></td><td>Art. 62–69 GG</td></tr>
<tr><td><b>Bundesverfassungsgericht</b></td><td>Art. 93, 94, 99, 100 GG</td></tr></table>
<div class="merk"><b>Zwei nicht ständige Organe</b><div class="mrows">
<div><span class="ml">Bundesversammlung</span><span>wählt den Bundespräsidenten (Art. 54 GG)</span></div>
<div><span class="ml">Gemeinsamer Ausschuss</span><span>nur im Verteidigungsfall (Art. 53a GG)</span></div></div></div>
<h3>Teilung oder Verschränkung?</h3>
<p>Das Schaubild auf Folie 7 heißt <b>„Gewaltenverschränkung“</b>. Die Organe stehen nicht getrennt nebeneinander. Sie wählen, ernennen und kontrollieren sich gegenseitig. Macht wird also durch <b>Kontrolle und Verflechtung</b> begrenzt.</p>
<ul><li>Der Bundestag <b>wählt</b> den Bundeskanzler.</li>
<li>Bundestag und Bundesrat <b>wählen</b> je die Hälfte der Verfassungsrichter.</li>
<li>Der Bundespräsident <b>ernennt</b> Kanzler, Minister und Richter.</li>
<li>Das Bundesverfassungsgericht <b>kontrolliert</b> die Gesetzgebung.</li></ul>
<p class="small muted">Für deinen GL-Unterricht: Klassenrat, Klassenleitung und Schulkonferenz haben eigene Aufgaben und schauen sich gegenseitig auf die Finger.</p>`,
check:[
 {q:"Welches Verfassungsorgan arbeitet nicht ständig?", o:["Der Bundesrat","Die Bundesversammlung","Das Bundesverfassungsgericht"], a:1, ex:"Sie tritt nur zusammen, um den Bundespräsidenten zu wählen.",
  w:{0:"Der Bundesrat tagt laufend und gilt sogar als „ewiges Organ“.",2:"Es ist ein ständiges Organ."}},
 {q:"Was zeigt der Begriff „Gewaltenverschränkung“?", o:["Alle Gewalten liegen in der Hand der Regierung","Jedes Organ arbeitet streng getrennt für sich","Die Organe wirken aufeinander ein und kontrollieren sich"], a:2, ex:"Beispiel: Der Bundestag wählt den Kanzler und kontrolliert ihn.",
  w:{0:"Das wäre Machtkonzentration, also das Gegenteil.",1:"Eine so strenge Trennung gibt es im deutschen System nicht."}},
 {q:"Wann kommt der Gemeinsame Ausschuss zum Einsatz?", o:["Im Verteidigungsfall","Bei Streit über ein Gesetz","Bei der Wahl des Kanzlers"], a:0, ex:"Er ist ein Notparlament aus Mitgliedern von Bundestag und Bundesrat (Art. 53a GG).",
  w:{1:"Dafür gibt es den Vermittlungsausschuss.",2:"Den Kanzler wählt der Bundestag."}}
]},
{id:"v4-2", t:"Gewaltenteilung: sechs Dimensionen nach Steffani", html:`
<p>Bei Gewaltenteilung denkt man an Legislative, Exekutive und Judikative. Für die Politikwissenschaft ist das nur <b>eine von sechs</b> Dimensionen. So sieht es Winfried <b>Steffani</b> (1962).</p>
<table class="kvq"><tr><th>Teilungslehre</th><th>Macht wird geteilt …</th></tr>
<tr><td><b>1. staatsrechtlich</b> (horizontal)</td><td>zwischen Parlament, Regierung und Gerichten</td></tr>
<tr><td><b>2. föderativ</b> (vertikal)</td><td>zwischen Bund, Ländern und Kommunen</td></tr>
<tr><td><b>3. temporär</b></td><td>durch Zeit: Ämter werden nur bis zur nächsten Wahl vergeben</td></tr>
<tr><td><b>4. konstitutionell</b></td><td>zwischen Verfassung und einfacher Mehrheit: Das Grundgesetz steht über den Gesetzen</td></tr>
<tr><td><b>5. dezisiv</b></td><td>bei der Entscheidung: Regierung, Parteien, Verbände, Medien und Öffentlichkeit reden mit</td></tr>
<tr><td><b>6. sozial</b></td><td>in der Gesellschaft: Verschiedene Gruppen können sich beteiligen</td></tr></table>
<p>Die <b>dezisive</b> Teilungslehre nennt die Folie das <b>„Herzstück“</b>.</p>
<h3>Drei Ziele der Gewaltenteilung</h3>
<ul><li>Machtkonzentration verhindern und gegen Machtmissbrauch sichern</li>
<li>Diktatur einer Minderheit <b>und</b> einer Mehrheit verhindern</li>
<li>auch benachteiligte Gruppen aktivieren und integrieren</li></ul>
<div class="merk"><b>Eselsbrücke</b><div class="mrows"><div><span class="ml">Erst der Staat</span><span>horizontal, vertikal, temporär, konstitutionell</span></div><div><span class="ml">dann die Leute</span><span>dezisiv und sozial</span></div></div></div>
<div class="ergbox"><b>Ergänzung:</b> Die Folien zeigen die sechs Dimensionen nur mit Bildern (Stimmzettel, Grundgesetz, Verhandlungsrunde). Die rechte Spalte ist die übliche Deutung. Patzelt in Sitzung 1 nennt fünf davon, bei ihm fehlt die konstitutionelle.</div>`,
check:[
 {q:"Der Bundestag wird alle vier Jahre neu gewählt. Welche Dimension ist das?", o:["Die soziale","Die temporäre","Die föderative"], a:1, ex:"Macht gibt es nur auf Zeit. Die Folie zeigt dazu einen Stimmzettel.",
  w:{0:"Sozial meint die Beteiligung gesellschaftlicher Gruppen.",2:"Föderativ meint die Teilung zwischen Bund und Ländern."}},
 {q:"Welche Dimension gilt als „Herzstück“ der politologischen Teilungslehre?", o:["Die staatsrechtliche","Die konstitutionelle","Die dezisive"], a:2, ex:"Sie fragt, wer an der politischen Entscheidung tatsächlich mitwirkt.",
  w:{0:"Sie ist die bekannteste, für Steffani aber nur eine von sechs.",1:"Sie betrifft den Vorrang der Verfassung."}},
 {q:"Was soll Gewaltenteilung laut Folie auch verhindern?", o:["Eine Diktatur der Mehrheit","Den Wechsel der Regierung","Den Streit zwischen Parteien"], a:0, ex:"Auch eine gewählte Mehrheit darf nicht alles.",
  w:{1:"Regierungswechsel sind gerade erwünscht.",2:"Streit gehört zur Demokratie, er soll nur nach Regeln ablaufen."}}
]},
{id:"v4-3", t:"Föderalismus: Begriff, Gründe, Formen", html:`
<p><b>Föderalismus</b> kommt von lateinisch <i>foedus</i>: Bund, Vertrag. Die Staatsgewalt ist auf Zentralstaat und Gliedstaaten verteilt.</p>
<h3>In Europa die Ausnahme</h3>
<table class="kvq"><tr><th>Staatsaufbau</th><th>Beispiele (EU und Großbritannien)</th></tr>
<tr><td><b>föderal</b> (11 %)</td><td>Deutschland, Österreich, Belgien</td></tr>
<tr><td><b>regionalisiert</b> (11 %)</td><td>Italien, Spanien, Vereinigtes Königreich</td></tr>
<tr><td><b>unitarisch</b> (78 %)</td><td>Frankreich, Polen, Schweden und viele mehr</td></tr></table>
<p>Der Vergleich ist schwierig: Es gibt nur wenige Fälle, und die unterscheiden sich stark. Vergleichen kann man <b>Zweite Kammern</b>, die <b>Verteilung der Kompetenzen</b>, die Einbettung ins Regierungssystem und die Gestaltung der Demokratie.</p>
<h3>Verankerung in Deutschland</h3>
<p>Art. 20 GG macht Deutschland zum Bundesstaat. Art. 79 Abs. 3 GG, die <b>„Ewigkeitsklausel“</b>, schützt das vor jeder Änderung. Auf der Folie steht dazu: „als erstes gab es die Länder“. Sie entstanden ab 1945, vor der Bundesrepublik.</p>
<div class="merk"><b>Drei Arten von Gründen</b><div class="mrows">
<div><span class="ml">historisch</span><span>lange Tradition vieler Einzelstaaten, Reaktion auf den NS-Einheitsstaat</span></div>
<div><span class="ml">normativ</span><span>mehr Machtkontrolle, mehr Nähe zu den Bürgern</span></div>
<div><span class="ml">ökonomisch</span><span>Länder stehen im Wettbewerb und lernen voneinander</span></div></div></div>
<h3>Drei Gegensatzpaare (fett: Deutschland)</h3>
<ul><li><b>kooperativ</b> oder dual: Arbeiten die Ebenen zusammen, oder hat jede eigene Aufgaben?</li>
<li><b>exekutiv</b> oder parlamentarisch bzw. gewählt: Wer vertritt die Länder im Bund, Regierungen oder Abgeordnete?</li>
<li><b>symmetrisch</b> oder asymmetrisch: Haben alle Gliedstaaten die gleichen Rechte?</li></ul>
<div class="ergbox"><b>Ergänzung:</b> Die Folie nennt nur „historische, normative, ökonomische“ Gründe. Die Ausführung stützt sich auf Grotz/Schroeder (S. 78–80) und von Beyme/Busch (S. 350). Dual war lange der Föderalismus der USA (Schmidt, S. 87).</div>`,
check:[
 {q:"Welche drei EU-Staaten sind laut Folie föderal aufgebaut?", o:["Deutschland, Österreich, Belgien","Deutschland, Frankreich, Polen","Deutschland, Spanien, Italien"], a:0, ex:"Das sind nur 11 % der betrachteten Staaten.",
  w:{1:"Frankreich und Polen sind unitarisch.",2:"Spanien und Italien gelten als regionalisiert."}},
 {q:"Was meint „kooperativer Föderalismus“?", o:["Jede Ebene hat eigene, getrennte Aufgaben","Bund und Länder erfüllen viele Aufgaben gemeinsam","Die Länder dürfen aus dem Bund austreten"], a:1, ex:"Das Gegenstück ist der duale Föderalismus mit getrennten Zuständigkeiten.",
  w:{0:"Das ist der duale Föderalismus.",2:"Ein Austrittsrecht hat damit nichts zu tun."}},
 {q:"Kann der Bundestag den Bundesstaat mit Zweidrittelmehrheit abschaffen?", o:["Ja, wenn der Bundesrat ebenfalls zustimmt","Ja, aber nur nach einer Volksabstimmung","Nein, die Ewigkeitsklausel schützt ihn"], a:2, ex:"Art. 79 Abs. 3 GG schützt die Gliederung in Länder und ihre Mitwirkung an der Gesetzgebung.",
  w:{0:"So lassen sich andere Teile des Grundgesetzes ändern, dieser nicht.",1:"Eine solche Möglichkeit sieht das Grundgesetz dafür nicht vor."}}
]},
{id:"v4-4", t:"Wer macht was? Bund, Länder, Politikverflechtung", html:`
<p>${LIT("Grotz/Schroeder Kap. 4, Schmidt Kap. VI")} Die Folien nennen die Begriffe, die Bücher erklären, wie der deutsche Bundesstaat arbeitet.</p>
<h3>Faustregel</h3>
<p>Der <b>Bund macht die meisten Gesetze</b>, die <b>Länder führen sie aus</b>. Das heißt <b>Vollzugsföderalismus</b>. Dafür reden die Länder über den Bundesrat bei Bundesgesetzen mit: <b>Beteiligungsföderalismus</b>.</p>
<table class="kvq"><tr><th>Gesetzgebung</th><th>Beispiele</th></tr>
<tr><td><b>ausschließlich Bund</b></td><td>Außenpolitik, Verteidigung, Staatsangehörigkeit</td></tr>
<tr><td><b>konkurrierend</b>: Länder nur, solange der Bund nichts regelt</td><td>Strafrecht, Arbeitsrecht, Teile des Umweltrechts</td></tr>
<tr><td><b>Länder</b></td><td>Schule, Polizei, Kommunalrecht</td></tr></table>
<p>Die Kommunen sind Teil der Länder, keine eigene staatliche Ebene neben Bund und Ländern.</p>
<h3>Politikverflechtung</h3>
<p><b>Politikverflechtung</b> (Scharpf) heißt: Bund und Länder <b>müssen</b> bei den meisten Aufgaben zusammenarbeiten, auch beim Geld. Ziel sind <b>gleichwertige Lebensverhältnisse</b> im ganzen Land. Deshalb nennt Konrad Hesse Deutschland einen <b>„unitarischen Bundesstaat“</b>.</p>
<p><b>Vorteile</b></p>
<ul><li>regionale Interessen zählen mit</li><li>ähnliche Standards für alle</li><li>Machtkontrolle, weniger Konflikte zwischen Regionen</li><li>Bund und Länder lernen voneinander</li></ul>
<p><b>Nachteile</b></p>
<ul><li>schwer erkennbar, wer verantwortlich ist</li><li>Kompromisse auf dem kleinsten gemeinsamen Nenner</li><li>Reformen dauern oder werden blockiert</li><li>Regierungen handeln aus, Parlamente haben das Nachsehen</li></ul>
<p class="small muted">Dein eigener Fall: Schule ist Ländersache. Darum gilt an deiner Schule der Lehrplan von NRW und nicht der von Bayern.</p>`,
check:[
 {q:"Wer führt die meisten Bundesgesetze aus?", o:["Die Länder","Der Bundesrat","Die Bundesministerien"], a:0, ex:"Das ist der Vollzugsföderalismus. Eigene Bundesbehörden wie die Bundespolizei sind die Ausnahme.",
  w:{1:"Er wirkt an Gesetzen mit, führt sie aber nicht aus.",2:"Sie bereiten Gesetze vor, haben aber selten einen eigenen Unterbau."}},
 {q:"Was bedeutet „konkurrierende Gesetzgebung“?", o:["Länder dürfen Bundesgesetze jederzeit aufheben","Länder dürfen regeln, solange der Bund es nicht tut","Länder stimmen im Bundesrat gegeneinander ab"], a:1, ex:"In der Praxis hat der Bund die Oberhand, weil er sehr oft zugreift.",
  w:{0:"Bundesrecht bricht Landesrecht.",2:"Das hat mit der Verteilung der Gesetzgebung nichts zu tun."}},
 {q:"Welche Kritik trifft die Politikverflechtung?", o:["Der Bund kann den Ländern alles vorschreiben","Die Länder arbeiten kaum miteinander","Verantwortung ist schwer zuzuordnen"], a:2, ex:"Weil immer viele Beteiligte mitentscheiden, wissen Wähler oft nicht, wen sie belohnen oder abstrafen sollen.",
  w:{0:"Gerade nicht, er braucht oft ihre Zustimmung.",1:"Das Problem ist eher der Zwang zur Zusammenarbeit."}}
]},
{id:"v4-5", t:"Bundesrat: die Länderregierungen in Berlin", html:`
<p>Durch den <b>Bundesrat</b> wirken die Länder „bei der Gesetzgebung und Verwaltung des Bundes“ und in Angelegenheiten der EU mit (Art. 50 GG).</p>
<div class="merk"><b>Vier Merkmale</b><div class="mrows">
<div><span class="ml">Wer?</span><span>Mitglieder der Länder<b>regierungen</b>, nicht gewählte Abgeordnete</span></div>
<div><span class="ml">Wie frei?</span><span>an Weisungen gebunden: <b>imperatives Mandat</b></span></div>
<div><span class="ml">Wie lange?</span><span><b>„ewiges Organ“</b>: keine Wahlperiode, er erneuert sich nach jeder Landtagswahl in Teilen</span></div>
<div><span class="ml">Was ist er?</span><span>ein Organ <b>„sui generis“</b> (eigener Art), keine echte zweite Parlamentskammer</span></div></div></div>
<h3>69 Stimmen</h3>
<table class="kvq"><tr><th>Einwohner</th><th>Stimmen</th></tr>
<tr><td>unter 2 Mio.</td><td>3 (z. B. Bremen)</td></tr>
<tr><td>über 2 Mio.</td><td>4 (z. B. Sachsen)</td></tr>
<tr><td>über 6 Mio.</td><td>5 (nur Hessen)</td></tr>
<tr><td>über 7 Mio.</td><td>6 (NRW, Bayern, Baden-Württemberg, Niedersachsen)</td></tr></table>
<p>Die <b>absolute Mehrheit</b> liegt bei <b>35</b> Stimmen. Kleine Länder zählen pro Einwohner mehr. Das kennst du aus Sitzung 3 als degressive Proportionalität.</p>
<h3>Drei Funktionen</h3>
<ul><li><b>Wahlfunktion:</b> wählt die Hälfte der Richter am Bundesverfassungsgericht</li>
<li><b>Öffentlichkeitsfunktion:</b> tagt öffentlich, eher sachlich als kämpferisch</li>
<li><b>Gesetzgebungsfunktion:</b> wirkt an Bundesgesetzen mit, seine wichtigste Aufgabe</li></ul>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 308–312</b><ul>
<li><b>Entstehung:</b> 1948/49 wollten SPD und Teile der CDU einen gewählten Senat wie in den USA, Süddeutsche wie die CSU einen starken Bundesrat. Der Kompromiss: Bundesrat ja, aber nicht gleich stark wie der Bundestag.</li>
<li><b>Einheitliche Abgabe:</b> Ein Land kann nur geschlossen abstimmen. Sind sich die Koalitionspartner uneinig, enthält es sich meist.</li></ul></div>`,
check:[
 {q:"Wer sitzt im Bundesrat?", o:["Vom Volk gewählte Senatoren der Länder","Mitglieder der Länderregierungen","Abgeordnete der Landtage"], a:1, ex:"Sie werden von den Regierungen entsandt und sind an Weisungen gebunden.",
  w:{0:"Das wäre das Senatsmodell wie in den USA.",2:"Die Landtage haben keinen direkten Einfluss auf die Stimmen."}},
 {q:"Warum heißt der Bundesrat „ewiges Organ“?", o:["Er steht unter dem Schutz der Ewigkeitsklausel","Seine Mitglieder sind auf Lebenszeit ernannt","Er hat keine Wahlperiode und wird nie ganz neu besetzt"], a:2, ex:"Nach jeder Landtagswahl kann sich ein Teil ändern, aber nie alles auf einmal.",
  w:{0:"Geschützt ist die Mitwirkung der Länder, der Name kommt aber von der fehlenden Wahlperiode.",1:"Sie bleiben nur, solange ihre Regierung sie entsendet."}},
 {q:"Wie viele Stimmen hat Nordrhein-Westfalen?", o:["Sechs","Fünf","Achtzehn"], a:0, ex:"Sechs ist das Maximum, auch für das größte Land mit 18 Millionen Einwohnern.",
  w:{1:"Fünf hat nur Hessen.",2:"Die Stimmen steigen nicht im gleichen Maß wie die Einwohner."}}
]},
{id:"v4-6", t:"Bundesrat: Ländervertretung oder Blockade?", html:`
<p>Die Folie fragt: Ist der Bundesrat <b>Ländervertretung</b> oder <b>Blockadeinstrument</b>? Entscheidend ist, wie stark sein Veto ist.</p>
${LIT("Grotz/Schroeder Kap. 11, Schmidt Kap. VI")}
<table class="kvq"><tr><th>Art des Gesetzes</th><th>Was kann der Bundesrat?</th></tr>
<tr><td><b>Änderung des Grund&shy;gesetzes</b></td><td>Er muss mit <b>zwei Dritteln</b> zustimmen.</td></tr>
<tr><td><b>Zustimmungs&shy;gesetz</b></td><td><b>Absolutes Veto:</b> Ohne seine Mehrheit scheitert das Gesetz. Betrifft vor allem Geld und Verwaltung der Länder.</td></tr>
<tr><td><b>Einspruchs&shy;gesetz</b></td><td><b>Aufschiebendes Veto:</b> Der Bundestag kann ihn überstimmen.</td></tr></table>
${fig("veto")}
<p>Bei Zustimmungsgesetzen wirkt eine <b>Enthaltung wie ein Nein</b>, weil 35 Ja-Stimmen nötig sind.</p>
<p>Bei Streit hilft der <b>Vermittlungsausschuss</b>: 16 Mitglieder aus dem Bundesrat, 16 aus dem Bundestag. Er tagt nicht öffentlich, und seine Mitglieder sind frei von Weisungen.</p>
<h3>Lehmbruch: der „Strukturbruch“</h3>
<p>Im Bundestag gilt <b>Wettbewerb</b> zwischen Regierung und Opposition. Im Bundesrat braucht es <b>Zusammenarbeit</b>. Hat die Opposition dort die Mehrheit, stoßen beide Logiken zusammen. Dann drohen Blockade oder ein Kompromiss, für den niemand klar verantwortlich ist.</p>
<p><b>Spricht für „Blockade“</b></p>
<ul><li>absolutes Veto bei Zustimmungsgesetzen</li><li>Opposition kann den Bundesrat parteipolitisch nutzen</li><li>Die Regierung passt Gesetze schon vorher an.</li></ul>
<p><b>Spricht dagegen</b></p>
<ul><li>Es scheitern nur wenige Gesetze.</li><li>Seit 2006 sind weniger Gesetze zustimmungspflichtig (35 bis 40 %).</li><li>Viele gemischte Koalitionen: keine festen Lager.</li></ul>
<p><b>Folie:</b> Der Bundesrat ist ein <b>föderales Gegengewicht</b> zu Bundestag und Bundesregierung und ein zentrales <b>konsensdemokratisches Element</b> (vergleiche Lijphart, Sitzung 2).</p>`,
check:[
 {q:"Was passiert, wenn der Bundesrat einem Zustimmungsgesetz nicht zustimmt?", o:["Der Bundespräsident entscheidet","Der Bundestag überstimmt ihn","Das Gesetz scheitert"], a:2, ex:"Hier hat der Bundesrat ein absolutes Veto. Vorher kann noch der Vermittlungsausschuss helfen.",
  w:{0:"Er prüft Gesetze, entscheidet aber keinen Streit zwischen den Kammern.",1:"Das geht nur bei Einspruchsgesetzen."}},
 {q:"Warum wirkt eine Enthaltung bei Zustimmungsgesetzen wie ein Nein?", o:["Weil die Mehrheit aller 69 Stimmen nötig ist","Weil Enthaltungen im Bundesrat verboten sind","Weil dann der Bundestag neu abstimmen muss"], a:0, ex:"Nötig sind 35 Ja-Stimmen. Jede Enthaltung fehlt dabei.",
  w:{1:"Sie sind erlaubt und bei uneinigen Koalitionen üblich.",2:"Einen solchen Automatismus gibt es nicht."}},
 {q:"Was meint Lehmbruch mit „Strukturbruch“?", o:["Der Bundesrat hat zu wenige Stimmen für große Länder","Parteienwettbewerb trifft auf den Zwang zur Zusammenarbeit","Die Länder verlieren Aufgaben an die Europäische Union"], a:1, ex:"Er tritt vor allem auf, wenn Bundestag und Bundesrat gegenläufige Mehrheiten haben.",
  w:{0:"Das betrifft die Stimmenverteilung, nicht Lehmbruchs These.",2:"Das ist ein Thema der Europäisierung."}}
]},
{id:"v4-7", t:"Ministerpräsidentenkonferenz: die Nebenregierung?", html:`
<p>In der Corona-Zeit schauten viele auf die <b>MPK</b>: Dort wurden die Regeln ausgehandelt. Dabei steht sie nicht einmal im Grundgesetz.</p>
<div class="merk"><b>Steckbrief MPK</b><div class="mrows">
<div><span class="ml">Wer?</span><span>Regierungschefs der 16 Länder</span></div>
<div><span class="ml">Seit wann?</span><span>dauerhaft seit 1954</span></div>
<div><span class="ml">Rang</span><span><b>kein</b> Verfassungsorgan, ohne Satzung, Büro, Haushalt und Website</span></div>
<div><span class="ml">Themen</span><span>Föderalismus und Finanzen, Europa, Bildung, Innere Sicherheit</span></div>
<div><span class="ml">Beschlüsse</span><span>rechtlich <b>nicht</b> bindend, politisch aber sehr</span></div></div></div>
<p>Das ist <b>horizontale</b> Zusammenarbeit: Länder stimmen sich mit Ländern ab.</p>
<h3>Warum „Nebenregierung“?</h3>
<p>So heißt das Buch von Ariane <b>Leendertz</b> auf der Folie. Die These: Die MPK ist eine <b>„zweite nationale Politikarena“</b>, in der die Regierungen von Bund und Ländern verhandeln, und zwar informell.</p>
<ul><li><b>Demokratieproblem:</b> Regierungen entscheiden, die Parlamente bleiben außen vor.</li>
<li><b>Vorteil:</b> Es gilt das <b>Einstimmigkeitsprinzip</b>. Man verhandelt, bis alle zustimmen. Das mäßigt und schützt vor Polarisierung, anders als in den USA.</li>
<li><b>Offene Frage der Folie:</b> Wie geht es weiter, wenn die Parteien weiter auseinanderrücken?</li></ul>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 101</b> Hier weicht das Buch von der Folie ab. Danach reicht seit 2004 eine Mehrheit von <b>13 der 16</b> Länder, und die MPK hat eine Geschäftsordnung. Im Essay kannst du bei der Folie bleiben und die Abweichung in einem Satz erwähnen.</div>`,
check:[
 {q:"Welche Aussage über die MPK stimmt?", o:["Sie ist ein Verfassungsorgan nach Art. 50 des Grundgesetzes","Ihre Beschlüsse sind nicht rechtsverbindlich","Sie beschließt Gesetze gemeinsam mit dem Bundesrat"], a:1, ex:"Gerade diese informelle Macht macht sie interessant und umstritten.",
  w:{0:"Art. 50 GG regelt den Bundesrat. Die MPK steht nicht im Grundgesetz.",2:"Sie hat keine Gesetzgebungskompetenz."}},
 {q:"Worin liegt das Demokratieproblem der MPK?", o:["Exekutiven handeln aus, Parlamente bleiben außen vor","Kleine Länder dürfen nicht teilnehmen","Der Bundeskanzler kann jeden Beschluss aufheben"], a:0, ex:"Landtage und Bundestag können oft nur noch nachvollziehen, was ausgehandelt wurde.",
  w:{1:"Alle 16 Regierungschefs sind dabei.",2:"Ein solches Recht hat er nicht."}},
 {q:"Welchen Vorteil sieht die Folie im Einstimmigkeitsprinzip?", o:["Es macht Entscheidungen besonders schnell","Es stärkt die Opposition im Bundestag","Es mäßigt und schützt vor Polarisierung"], a:2, ex:"Alle müssen mitgenommen werden. Die Folie sieht darin einen zentralen Unterschied zu den USA.",
  w:{0:"Im Gegenteil, man verhandelt oft lange.",1:"Die Opposition im Bundestag ist gar nicht beteiligt."}}
]},
{id:"v4-8", t:"Bundespräsident: wenig Macht, viel Wort", html:`
<p>Der Bundespräsident ist ein <b>Gegenmodell zur Weimarer Verfassung</b>. Der Reichspräsident wurde vom Volk gewählt, konnte den Reichstag auflösen und mit Notverordnungen regieren. Das half 1933 mit, die Demokratie zu zerstören.</p>
<table class="kvq"><tr><th>Reichspräsident (Weimar)</th><th>Bundespräsident</th></tr>
<tr><td>Weimar: Volkswahl, 7 Jahre</td><td>Wahl durch die <b>Bundesversammlung</b>, 5 Jahre, eine Wiederwahl</td></tr>
<tr><td>Weimar: Notverordnungen</td><td>keine</td></tr>
<tr><td>Weimar: löst das Parlament auf</td><td>nur in eng geregelten Ausnahmen</td></tr>
<tr><td>Weimar: Oberbefehl über das Militär</td><td>keiner</td></tr></table>
<p>Die <b>Bundesversammlung</b> besteht zur Hälfte aus dem Bundestag und zur Hälfte aus Vertretern, die die Landtage wählen.</p>
<h3>Zwei Arten von Macht</h3>
<div class="merk"><b>Gestaltungsmacht und diskursive Macht</b><div class="mrows">
<div><span class="ml">Gestaltung</span><span><b>Staatsnotar</b> (unterschreibt Gesetze, dadurch möglicher Vetospieler), Vorschlag des Kanzlers, Ernennung und Entlassung, Begnadigung</span></div>
<div><span class="ml">Diskurs</span><span>integriert durch die <b>„Kraft des Wortes“</b></span></div></div></div>
<p>Im Alltag bleibt es ein Amt <b>„im Schatten anderer Staatsorgane“</b> (Grimm). Die Amtsinhaber sind meist erfahrene Politiker, müssen aber parteipolitisch neutral sein.</p>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 294–303; Schmidt, S. 64 f.</b><ul>
<li><b>Prüfungsrecht:</b> Bis 2021 haben Bundespräsidenten nur <b>acht</b> Gesetze zurückgewiesen. Ob sie den Inhalt prüfen dürfen, ist umstritten.</li>
<li><b>Reservemacht in Krisen:</b> wenn ein Kanzler nur die relative Mehrheit bekommt, eine Vertrauensfrage scheitert oder der Gesetzgebungsnotstand droht.</li>
<li><b>Berühmte Worte:</b> von Weizsäcker nannte 1985 den 8. Mai „Tag der Befreiung“, Herzog hielt 1997 die „Ruck-Rede“.</li>
<li><b>Steinmeier 2017:</b> brachte nach dem Scheitern von „Jamaika“ Union und SPD wieder an einen Tisch.</li></ul></div>
<div class="ergbox"><b>Aktuell:</b> Laut Folie wählt die Bundesversammlung am <b>30.01.2027</b> den Nachfolger von Frank-Walter Steinmeier, fünf Tage vor deiner Prüfung. Schau dir das Ergebnis an, es ist ein gutes Beispiel für den Essay.</div>`,
check:[
 {q:"Wer wählt den Bundespräsidenten?", o:["Der Bundestag und der Bundesrat gemeinsam","Das Volk in direkter Wahl","Die Bundesversammlung"], a:2, ex:"Sie besteht je zur Hälfte aus dem Bundestag und aus Vertretern, die die Landtage wählen.",
  w:{0:"Der Bundesrat ist nicht beteiligt. Die Ländervertreter wählen die Landtage.",1:"So war es in Weimar. Man wollte keine Konkurrenz zum gewählten Parlament."}},
 {q:"Warum ist der Bundespräsident ein „potenzieller Vetospieler“?", o:["Weil er die Unterschrift unter ein Gesetz verweigern kann","Weil er den Bundeskanzler jederzeit entlassen kann","Weil er im Bundesrat eine eigene Stimme hat"], a:0, ex:"Er prüft, ob Gesetze verfassungsgemäß zustande kamen. Verweigert wurde das sehr selten.",
  w:{1:"Er entlässt den Kanzler nicht aus eigener Entscheidung.",2:"Er gehört dem Bundesrat nicht an."}},
 {q:"Was meint „diskursive Macht“?", o:["Er leitet die Debatten im Bundestag","Er wirkt durch Reden und öffentliche Worte","Er verhandelt die Koalitionsverträge"], a:1, ex:"Beispiel: von Weizsäckers Rede zum 8. Mai 1985.",
  w:{0:"Das macht der Bundestagspräsident.",2:"Das tun die Parteien."}}
]},
{id:"v4-9", t:"Staatsoberhäupter im Vergleich", html:`
<p>Jeder Staat hat ein Staatsoberhaupt. Wie viel es zu sagen hat, hängt vom Regierungssystem ab. Die Folie ordnet nach zwei Grundformen.</p>
<p><b>Monarchie: König</b></p>
<ul><li>absolut, konstitutionell oder parlamentarisch</li><li>uneingeschränkte oder nur repräsentative Macht</li><li>Erb- oder Wahlmonarchie</li></ul>
<p><b>Republik: Präsident</b></p>
<ul><li>parlamentarisch, präsidentiell oder semipräsidentiell</li><li>geteilte oder geschlossene Exekutive</li><li>unterschiedliche Amtszeiten</li></ul>
<h3>Geteilt oder geschlossen?</h3>
<div class="merk"><b>Wer führt die Regierung?</b><div class="mrows">
<div><span class="ml">geschlossen</span><span>Staatsoberhaupt und Regierungschef sind <b>eine</b> Person, z. B. der Präsident der USA</span></div>
<div><span class="ml">geteilt</span><span><b>zwei</b> Personen, z. B. Bundespräsident und Bundeskanzler</span></div></div></div>
<p>Auch bei geteilter Exekutive kann der Präsident stark sein: In <b>Frankreich</b> (semipräsidentiell) hat er großen Einfluss, in Deutschland kaum.</p>
<p>Schmidt (S. 65) fasst den Vergleich so: Gegenüber dem Weimarer Reichspräsidenten, dem US-Präsidenten und dem französischen Präsidenten ist der Bundespräsident <b>schwach</b>.</p>
<div class="ergbox"><b>Ergänzung, Beispiele zu den Monarchien:</b> absolut: Saudi-Arabien. Parlamentarisch mit rein repräsentativer Rolle: Großbritannien, Schweden, Spanien. Wahlmonarchie: Vatikan, Malaysia. Die Folie nennt nur die Begriffe.</div>
<h3>Ausblick</h3>
<p>In Sitzung 5 folgen die übrigen Verfassungsorgane: Bundesregierung, Bundestag und Bundesverfassungsgericht.</p>`,
check:[
 {q:"Welches Land hat eine geschlossene Exekutive?", o:["Deutschland","USA","Frankreich"], a:1, ex:"Der US-Präsident ist Staatsoberhaupt und Regierungschef zugleich.",
  w:{0:"Hier teilen sich Bundespräsident und Bundeskanzler die Exekutive.",2:"Hier gibt es Präsident und Premierminister."}},
 {q:"Was ist typisch für eine parlamentarische Monarchie?", o:["Der König ernennt Minister nach eigenem Willen","Der König wird vom Parlament auf Zeit gewählt","Der König hat vor allem repräsentative Aufgaben"], a:2, ex:"Regiert wird von einer Regierung, die vom Parlament abhängt.",
  w:{0:"Das passt eher zu einer absoluten oder konstitutionellen Monarchie.",1:"Das wäre eine Wahlmonarchie mit befristetem Amt, nicht das Merkmal hier."}}
]}
];

CARDS[4]=[
 {id:"v4-c01", f:"Fünf ständige Verfassungsorgane", b:"1. Bundestag\n2. Bundesrat\n3. Bundespräsident\n4. Bundesregierung\n5. Bundesverfassungsgericht"},
 {id:"v4-c02", f:"Zwei nicht ständige Verfassungsorgane", b:"Bundesversammlung: wählt den Bundespräsidenten\nGemeinsamer Ausschuss: Notparlament im Verteidigungsfall"},
 {id:"v4-c03", f:"Was heißt Gewaltenverschränkung?", b:"Die Gewalten sind **nicht streng getrennt**. Sie wählen, ernennen und **kontrollieren sich gegenseitig**.\nBeispiel: Der Bundestag wählt den Kanzler, der Bundespräsident ernennt ihn."},
 {id:"v4-c04", f:"Sechs Dimensionen der Gewaltenteilung (Steffani 1962)", b:"1. Horizontal: Regierung, Parlament, Gerichte\n2. Vertikal: Bund und Länder\n3. Temporär: Macht auf Zeit\n4. Konstitutionell: Verfassung steht über Gesetzen\n5. Dezisiv: viele wirken mit\n6. Sozial: Zugang für alle Schichten"},
 {id:"v4-c05", f:"Was meint die dezisive Gewaltenteilung? (Steffani)", b:"**Viele wirken an Entscheidungen mit**: Parteien, Verbände, Medien, Öffentlichkeit. Sie gilt als „Herzstück“ der Teilungslehre.\nBeispiel: Gewerkschaften nehmen Stellung zu einem neuen Arbeitsgesetz."},
 {id:"v4-c06", f:"Temporäre und konstitutionelle Gewaltenteilung", b:"Temporär: Macht gibt es nur auf Zeit.\nKonstitutionell: Die Verfassung steht über einfachen Gesetzen.\nBeispiel: Wahl alle vier Jahre (temporär), Zweidrittelmehrheit für das Grundgesetz (konstitutionell)"},
 {id:"v4-c07", f:"Drei Ziele der Gewaltenteilung", b:"1. Machtkonzentration und Machtmissbrauch verhindern\n2. Diktatur von Minderheit und Mehrheit verhindern\n3. Auch benachteiligte Gruppen integrieren\nBeispiel: Kein Einzelner kann allein Krieg erklären, Gesetze machen und Richter ernennen (Nr. 1)."},
 {id:"v4-c08", f:"Föderal, regionalisiert, unitarisch: je zwei Beispiele aus Europa", b:"Föderal: Deutschland, Österreich\nRegionalisiert: Italien, Spanien\nUnitarisch: Frankreich, Polen"},
 {id:"v4-c09", f:"Wo steht der Föderalismus im Grundgesetz?", b:"In **Art. 20** (Deutschland ist ein Bundesstaat). **Art. 79 Abs. 3** schützt ihn für immer."},
 {id:"v4-c10", f:"Warum gibt es Föderalismus? Drei Arten von Gründen", b:"1. Historisch: alte Einzelstaaten, Lehre aus der NS-Zeit\n2. Normativ: Macht begrenzen, nah am Bürger sein\n3. Ökonomisch: Länder lernen voneinander\nBeispiel: Ein Land testet ein neues Schulmodell, andere übernehmen es, wenn es klappt."},
 {id:"v4-c11", f:"Kooperativer und dualer Föderalismus", b:"Kooperativ: Bund und Länder erfüllen Aufgaben gemeinsam.\nDual: Jede Ebene hat ihre eigenen Aufgaben.\nBeispiel im Text: Deutschland (kooperativ), USA bis zum New Deal (dual)"},
 {id:"v4-c12", f:"Was ist Exekutivföderalismus?", b:"Im Bund vertreten die **Landesregierungen** ihr Land, keine eigens gewählten Abgeordneten.\nBeispiel: Im Bundesrat sitzen Minister, im US-Senat gewählte Senatoren."},
 {id:"v4-c13", f:"Vollzugsföderalismus und Beteiligungsföderalismus", b:"Vollzug: Die Länder führen Bundesgesetze aus.\nBeteiligung: Die Länder wirken über den Bundesrat an Bundesgesetzen mit.\nBeispiel: Das BAföG ist ein Bundesgesetz, die Anträge bearbeiten Ämter der Länder (Vollzug)."},
 {id:"v4-c14", f:"Wer macht die Gesetze? Drei Bereiche", b:"1. Nur der Bund: etwa Verteidigung\n2. Konkurrierend: Länder nur, solange der Bund nichts regelt, etwa Strafrecht\n3. Nur die Länder: etwa Schule und Polizei"},
 {id:"v4-c15", f:"Was ist Politikverflechtung? (Scharpf)", b:"Bund und Länder **müssen zusammen entscheiden**, damit die Lebensverhältnisse überall ähnlich sind. Der Preis: Niemand ist mehr **klar verantwortlich**.\nBeispiel: Beim Digitalpakt Schule zahlt der Bund, die Länder setzen um. Bei Pannen ist unklar, wer schuld ist."},
 {id:"v4-c16", f:"Drei Vorteile des deutschen Föderalismus", b:"1. Regionale Interessen zählen mit\n2. Ähnliche Standards für alle\n3. Mehr Machtkontrolle\nBeispiel: Bayern und Bremen haben verschiedene Sorgen, beide sitzen mit am Tisch (Nr. 1)."},
 {id:"v4-c17", f:"Vier Nachteile des deutschen Föderalismus", b:"1. Unklare Verantwortung\n2. Kleinster gemeinsamer Nenner\n3. Langsame oder blockierte Reformen\n4. Übergewicht der Regierungen gegenüber den Parlamenten\nBeispiel: Bei der Bildung zeigt der Bund auf die Länder und umgekehrt (Nr. 1)."},
 {id:"v4-c18", f:"Wer sitzt im Bundesrat, und wie frei stimmt er ab?", b:"**Mitglieder der Landesregierungen**. Sie sind an **Weisungen gebunden**, und jedes Land stimmt nur **einheitlich** ab.\nBeispiel: Ist sich eine Koalition im Land uneins, enthält es sich meist."},
 {id:"v4-c19", f:"Warum heißt der Bundesrat „ewiges Organ“?", b:"Er hat **keine Wahlperiode**. Er ändert sich nur Stück für Stück, wenn ein Land eine neue Regierung bekommt."},
 {id:"v4-c20", f:"Bundesrat in Zahlen: Stimmen je Land, insgesamt, Mehrheit", b:"Je Land **3 bis 6** Stimmen, zusammen **69**. Die absolute Mehrheit sind **35**.\nBeispiel im Text: Bremen 3, Hessen 5, NRW 6"},
 {id:"v4-c21", f:"Drei Funktionen des Bundesrates", b:"1. Wahlfunktion (Hälfte der Verfassungsrichter)\n2. Öffentlichkeitsfunktion\n3. Gesetzgebungsfunktion"},
 {id:"v4-c22", f:"Zustimmungsgesetz und Einspruchsgesetz", b:"Zustimmungsgesetz: Ohne den Bundesrat scheitert es (absolutes Veto).\nEinspruchsgesetz: Der Bundestag kann ihn überstimmen (aufschiebendes Veto)."},
 {id:"v4-c23", f:"Was macht der Vermittlungsausschuss?", b:"Er sucht einen **Kompromiss**, wenn Bundestag und Bundesrat über ein Gesetz streiten: **16 plus 16** Mitglieder, nicht öffentlich, frei von Weisungen."},
 {id:"v4-c24", f:"Was meint Lehmbruch mit „Strukturbruch“?", b:"Im Bundestag herrscht **Wettbewerb** der Parteien, im Bundesstaat der **Zwang zur Einigung**. Beides passt schlecht zusammen.\nBeispiel: Die Opposition im Bund hat im Bundesrat die Mehrheit und kann bremsen."},
 {id:"v4-c25", f:"Was ist die Ministerpräsidentenkonferenz (MPK)?", b:"Das Treffen der **16 Länderchefs** seit 1954. Sie ist **kein Verfassungsorgan**. Ihre Beschlüsse binden politisch, nicht rechtlich."},
 {id:"v4-c26", f:"Warum gilt die MPK als „Nebenregierung“?", b:"Die Regierungen einigen sich **informell unter sich**, die **Parlamente bleiben außen vor**.\nBeispiel im Text: Corona-Beschlüsse 2020/21"},
 {id:"v4-c27", f:"Wer wählt den Bundespräsidenten, und für wie lange?", b:"Die **Bundesversammlung**: halb Bundestag, halb von den Landtagen gewählte Mitglieder. Für **fünf Jahre**, eine Wiederwahl ist möglich."},
 {id:"v4-c28", f:"Warum hat der Bundespräsident so wenig Macht?", b:"Lehre aus **Weimar**: Dort konnte der Präsident Notverordnungen erlassen und den Reichstag auflösen. Heute **repräsentiert und verbindet** er vor allem."},
 {id:"v4-c29", f:"Vier Teile der Gestaltungsmacht des Bundespräsidenten", b:"1. Staatsnotar (unterschreibt Gesetze)\n2. Schlägt den Kanzler vor\n3. Ernennt und entlässt\n4. Begnadigt"},
 {id:"v4-c30", f:"Was ist die diskursive Macht des Bundespräsidenten?", b:"Er wirkt durch die **„Kraft des Wortes“** und verbindet über Parteigrenzen hinweg.\nBeispiel im Text: von Weizsäcker nennt den 8. Mai 1985 einen „Tag der Befreiung“"},
 {id:"v4-c31", f:"Reservemacht: drei Krisenfälle des Bundespräsidenten", b:"1. Kanzler nur mit relativer Mehrheit gewählt\n2. Vertrauensfrage gescheitert\n3. Gesetzgebungsnotstand"},
 {id:"v4-c32", f:"Geteilte und geschlossene Exekutive", b:"Geteilt: Staatsoberhaupt und Regierungschef sind zwei Personen.\nGeschlossen: Beides liegt in einer Hand.\nBeispiel: Deutschland (geteilt), USA (geschlossen)"}
];
Object.assign(CARD_CTX,{
 "v4-c01":"Grundgesetz","v4-c02":"Grundgesetz","v4-c03":"Zusammenspiel der Organe","v4-c04":"Gewaltenteilung","v4-c05":"Steffani","v4-c06":"Steffani","v4-c07":"Gewaltenteilung","v4-c08":"Staatsaufbau",
 "v4-c09":"Verankerung","v4-c10":"Föderalismus","v4-c11":"Leicht zu verwechseln","v4-c12":"Deutscher Föderalismus","v4-c13":"Leicht zu verwechseln","v4-c14":"Wer darf was regeln?","v4-c15":"Deutscher Föderalismus",
 "v4-c16":"Pro","v4-c17":"Contra","v4-c18":"Bundesrat","v4-c19":"Bundesrat","v4-c20":"Bundesrat","v4-c21":"Bundesrat","v4-c22":"Leicht zu verwechseln","v4-c23":"Gesetzgebung","v4-c24":"Blockade?",
 "v4-c25":"Länder unter sich","v4-c26":"Streitfrage","v4-c27":"Staatsoberhaupt","v4-c28":"Lehre aus Weimar","v4-c29":"Bundespräsident","v4-c30":"Bundespräsident","v4-c31":"Bundespräsident","v4-c32":"Vergleich"});
Object.assign(CARD_INFO,{
 "v4-c04":"Patzelt (Sitzung 1) nennt fünf davon, die konstitutionelle fehlt bei ihm.",
 "v4-c22":"Einspruch mit Mehrheit: Der Bundestag braucht die Mehrheit seiner Mitglieder. Einspruch mit zwei Dritteln: Auch der Bundestag braucht zwei Drittel (Art. 77 Abs. 4 GG).",
 "v4-c25":"Laut Folie gilt Einstimmigkeit. Nach Grotz/Schroeder (S. 101) genügen seit 2004 13 von 16 Stimmen."});

KREUZ.push(
 {id:"v4-x01", ch:4, stem:"Zur Gewaltenteilung nach Steffani gilt:", s:[
  ["Föderalismus gehört zur vertikalen Teilungslehre.", true, "Macht wird zwischen Bund und Ländern verteilt."],
  ["Die staatsrechtliche Dimension gilt als Herzstück der politologischen Teilungslehre.", false, "Das Herzstück ist die <b>dezisive</b> Teilungslehre."],
  ["Gewaltenteilung soll nur vor der Herrschaft einer Minderheit schützen.", false, "Sie soll auch eine Diktatur der <b>Mehrheit</b> verhindern."]]},
 {id:"v4-x02", ch:4, stem:"Zum Föderalismus gilt:", s:[
  ["Die meisten EU-Staaten sind föderal aufgebaut.", false, "78 % der verglichenen Staaten sind <b>unitarisch</b>."],
  ["In Deutschland ist er durch die Ewigkeitsklausel geschützt.", true, "Art. 20 in Verbindung mit Art. 79 Abs. 3 GG."],
  ["Der deutsche Föderalismus ist eher kooperativ als dual.", true, "Bund und Länder erfüllen viele Aufgaben gemeinsam."]]},
 {id:"v4-x03", ch:4, stem:"Zum Bundesrat gilt:", s:[
  ["Seine Mitglieder werden von den Landtagen gewählt.", false, "Die Länder<b>regierungen</b> entsenden sie."],
  ["Ein Land darf seine Stimmen aufteilen.", false, "Die Stimmen werden nur <b>einheitlich</b> abgegeben."],
  ["Bei Zustimmungsgesetzen hat er ein absolutes Veto.", true, "Der Bundestag kann ihn dann nicht überstimmen."]]},
 {id:"v4-x04", ch:4, stem:"Zur Ministerpräsidentenkonferenz gilt:", s:[
  ["Sie ist im Grundgesetz festgeschrieben.", false, "Sie ist <b>kein</b> Verfassungsorgan und steht nicht im Grundgesetz."],
  ["Ihre Beschlüsse haben hohe politische Bindungskraft.", true, "Rechtsverbindlich sind sie aber nicht."],
  ["Sie ist ein Beispiel für horizontale Zusammenarbeit der Länder.", true, "Länder stimmen sich untereinander ab."]]},
 {id:"v4-x05", ch:4, stem:"Zum Bundespräsidenten gilt:", s:[
  ["Er kann beliebig oft wiedergewählt werden.", false, "Anschließend ist nur <b>eine</b> Wiederwahl möglich."],
  ["Er ist Oberbefehlshaber der Bundeswehr.", false, "Das ist im Frieden der <b>Verteidigungsminister</b>, im Verteidigungsfall der Kanzler."],
  ["Seine Stellung ist eine Lehre aus der Weimarer Republik.", true, "Er ist als Gegenmodell zum Reichspräsidenten angelegt."]]}
);
