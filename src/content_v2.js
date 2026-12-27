/* ================= Vorlesung, Sitzung 2 (05.11.): Demokratien bestimmen, Regierungssysteme, Grundgesetz =================
   Kern (unmarkiert): Folien Schwanholz „Folien 261105“ (27 Folien).
   Lektüre (lit/litbox): Lijphart (2012) Kap. 1, 14, 16, 17; Steffani (1979) S. 61–104; Grotz/Schroeder (2021) Kap. 1.1 und 2;
   Schmidt (2022) Kap. I; von Beyme/Busch (2023) Kap. 2.
   Föderalismus (Grotz/Schroeder Kap. 4, von Beyme/Busch Kap. 10) und Kommunen (Grotz/Schroeder Kap. 14) stehen bei Moodle auch unter dem 05.11.,
   kommen auf den Folien aber nicht vor. Sie gehören inhaltlich zu Sitzung 4 (Föderalismus, Bund, Länder, Kommunen).
   Darüber hinaus: erg/ergbox. IDs v2-… nie umbenennen. Umfang schlank wie Seminar Block II. */
UPLOADS.push({c:"vl", ch:2, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"Folien 05.11.", ok:true}, {k:"Lektüre", t:"Lijphart 2012", ok:true}, {k:"Lektüre", t:"Steffani 1979", ok:true},
 {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 2", ok:true}, {k:"Lektüre", t:"von Beyme/Busch 2023, Kap. 2", ok:true}, {k:"Lektüre", t:"Schmidt 2022, Kap. I", ok:true}], added:"2026-12-27"});
chOf(2).lit="Lektüre: Lijphart (2012), Steffani (1979), Grotz/Schroeder (2021, Kap. 2), von Beyme/Busch (2023, Kap. 2), Schmidt (2022, Kap. I). Die Kapitel zu Föderalismus und Kommunen kommen in Sitzung 4.";

const FIG_LANDKARTE=(()=>{ const X=v=>180+v*72, Y=v=>140-v*50;
  const P=[["UK",1.1,1.05,1],["SWE",-.8,1.05,1],["GER",-.8,-2.4,1],["USA",.65,-2.2,1],["NZ",.45,1.7],["CH",-1.7,-1.45],["FRA",.85,.2],["AUT",-.45,-1.05],["CAN",1,-1.7],["ITA",-1.1,.4]];
  return `<svg viewBox="0 0 360 300" role="img" aria-label="Landkarte der Demokratien nach Lijphart: links Konsensus, rechts Mehrheit, oben Einheitsstaat, unten Bundesstaat" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <line x1="30" y1="140" x2="330" y2="140" style="stroke:var(--muted);stroke-width:1.2"/><line x1="180" y1="30" x2="180" y2="278" style="stroke:var(--muted);stroke-width:1.2"/>
  <text x="180" y="20" text-anchor="middle" style="fill:var(--muted)">Einheitsstaat</text><text x="180" y="294" text-anchor="middle" style="fill:var(--muted)">Bundesstaat</text>
  <text x="30" y="156" style="fill:var(--muted)">Konsensus</text><text x="330" y="156" text-anchor="end" style="fill:var(--muted)">Mehrheit</text>
  ${P.map(([n,x,y,b])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="${b?5.5:3.5}" style="fill:${b?"var(--accent)":"var(--muted)"}"/><text x="${X(x)+8}" y="${Y(y)+4}" style="fill:${b?"var(--ink)":"var(--muted)"};font-weight:${b?700:400}">${n}</text>`).join("")}
</svg><p class="small muted" style="text-align:center;margin-top:0">Nach Lijphart 2012, S. 244 (Folie 10), Lage gerundet. Fett: auf der Folie rot eingekreist.</p>`; })();

LESSONS[2]=[
{id:"v2-1", t:"Lijphart: Macht konzentrieren oder streuen?", html:`
<p>In Sitzung 1 ging es darum, Demokratien von Autokratien zu trennen. Jetzt geht es um Unterschiede <i>zwischen</i> Demokratien. <b>Arend Lijphart</b> untersucht sie in <b>„Patterns of Democracy“</b> (2012).</p>
<div class="quote">Wie lassen sich die Strukturen von Demokratien unterscheiden, und wie hängen sie mit Leistung und Partizipation zusammen?<cite>Leitfrage, Folie 7, sinngemäß</cite></div>
<p>Der zentrale Gedanke ist <b>Machtstreuung gegen Machtkonzentration</b>.</p>
<div class="merk"><b>So geht Lijphart vor</b><div class="mrows">
<div><span class="ml">Fälle</span><span>36 etablierte Demokratien</span></div>
<div><span class="ml">Messung</span><span>zehn Variablen, mit einer Faktoranalyse auf zwei Dimensionen verteilt</span></div>
<div><span class="ml">Dimensionen</span><span>Exekutive-Parteien-Dimension und föderal-unitarische Dimension</span></div>
<div><span class="ml">Ergebnis</span><span>zweidimensionale Landkarte mit Mehrheits- und Konsensusdemokratien</span></div></div></div>
<div class="litbox"><b>Lektüre: Wer soll regieren, wenn das Volk uneins ist?</b>
<p>So stellt Lijphart die Frage (S. 1 f.). Das <b>Mehrheitsmodell</b> antwortet: die Mehrheit des Volkes. Das <b>Konsensusmodell</b> antwortet: so viele Menschen wie möglich. Auch dort zählt die Mehrheit, aber nur als <b>Mindestanforderung</b>.</p>
<p>Grotz/Schroeder (S. 4–6) übersetzen das in zwei Ansprüche an jede Demokratie:</p>
<table class="kvq"><tr><th>Konsensprinzip</th><th>Mehrheitsprinzip</th></tr>
<tr><td>Interessenvielfalt abbilden</td><td>handlungsfähig sein</td></tr>
<tr><td>Inklusion, Repräsentation</td><td>Effizienz, Transparenz</td></tr>
<tr><td>vor allem Input-Legitimation</td><td>vor allem Output-Legitimation</td></tr></table>
<p>Beides zugleich voll zu erfüllen geht nicht: Es bleibt ein <b>Zielkonflikt</b>. Je mehr Interessen mitreden, desto schwieriger wird die Entscheidung.</p></div>
<p class="small muted">Für deinen GL-Unterricht: Klassenrat. Einfache Abstimmung geht schnell (Mehrheit), reden bis fast alle zustimmen dauert länger, bindet aber mehr Kinder ein (Konsensus).</p>`,
check:[
 {q:"Welcher Gedanke steht im Zentrum von Lijpharts „Patterns of Democracy“?", o:["Freie Wahlen gegen manipulierte Wahlen","Machtstreuung gegen Machtkonzentration","Direkte gegen repräsentative Demokratie"], a:1, ex:"Alle zehn Variablen fragen im Kern, ob Macht gebündelt oder verteilt ist.",
  w:{0:"Das trennt Demokratien von Autokratien. Lijphart vergleicht nur etablierte Demokratien.",2:"Volksabstimmungen sind keine seiner zehn Variablen."}},
 {q:"Wie antwortet das Konsensusmodell auf die Frage, wer regieren soll, wenn das Volk uneins ist?", o:["So viele Menschen wie möglich","Die Mehrheit der Wählerinnen und Wähler","Unabhängige Fachleute und Gerichte"], a:0, ex:"Die einfache Mehrheit ist dort nur die Mindestanforderung. Ziel ist breite Beteiligung.",
  w:{1:"Das ist die Antwort des Mehrheitsmodells.",2:"Gerichte begrenzen Macht, sollen aber auch im Konsensusmodell nicht selbst regieren."}},
 {q:"Welche Legitimation betont das Mehrheitsprinzip nach Grotz/Schroeder besonders?", o:["Die Input-Legitimation durch Inklusion","Die Output-Legitimation durch Handlungsfähigkeit","Die Legitimation durch Tradition und Herkunft"], a:1, ex:"Eine klare Mehrheit entscheidet zügig, und alle wissen, wer verantwortlich ist.",
  w:{0:"Das ist der Schwerpunkt des Konsensprinzips.",2:"Das gehört nicht zu den beiden Prinzipien."}}
]},
{id:"v2-2", t:"Zehn Merkmale, zwei Dimensionen", html:`
<p>Lijphart misst jede Demokratie an <b>zehn Merkmalen</b>. Fünf gehören zur Exekutive-Parteien-Dimension, fünf zur föderal-unitarischen Dimension (Folien 9 und 11).</p>
<h3>Exekutive-Parteien-Dimension</h3>
<table class="kvq"><tr><th>Konsensusdemokratie</th><th>Mehrheitsdemokratie</th></tr>
<tr><td>Koalitionsregierung</td><td>Einparteienregierung</td></tr>
<tr><td>Gleichgewicht von Exekutive und Legislative</td><td>Dominanz der Exekutive</td></tr>
<tr><td>Mehrparteiensystem</td><td>Zweiparteiensystem</td></tr>
<tr><td>Verhältniswahl</td><td>Mehrheitswahl</td></tr>
<tr><td>Korporatismus</td><td>Pluralismus der Interessengruppen</td></tr></table>
<h3>Föderal-unitarische Dimension</h3>
<table class="kvq"><tr><th>Konsensusdemokratie</th><th>Mehrheitsdemokratie</th></tr>
<tr><td>Bundesstaat</td><td>Zentralstaat</td></tr>
<tr><td>Zweikammersystem</td><td>Einkammersystem</td></tr>
<tr><td>schwer veränderbare Verfassung</td><td>leicht veränderbare Verfassung</td></tr>
<tr><td>richterliche Überprüfung der Gesetze</td><td>keine richterliche Überprüfung</td></tr>
<tr><td>autonome Zentralbank</td><td>von der Exekutive abhängige Zentralbank</td></tr></table>
<p><b>Merkhilfe:</b> Dimension 1 fragt, wer <i>in der Regierung und im Parlament</i> mitredet. Dimension 2 fragt, welche <i>getrennten Institutionen</i> die Regierung bremsen.</p>
<div class="litbox"><b>Lektüre: zwei schwierige Begriffe</b>
<p><b>Korporatismus</b> heißt: Wenige starke Spitzenverbände stimmen sich mit der Regierung ab. <b>Pluralismus</b> heißt hier: Viele Verbände konkurrieren frei gegeneinander (Lijphart, S. 3; Grotz/Schroeder, S. 6).</p></div>
<div class="ergbox"><b>Ergänzung:</b> Auch „Pluralismus“ steht hier auf der Seite der <i>Mehrheits</i>demokratie. Das überrascht, weil das Wort sonst nach Vielfalt klingt. Gemeint ist nur der ungeordnete Wettbewerb der Verbände.</div>`,
check:[
 {q:"Welche Merkmalsgruppe gehört komplett zur Konsensusdemokratie?", o:["Verhältniswahl, Koalitionsregierung, Zweikammersystem","Mehrheitswahl, Zweiparteiensystem, abhängige Zentralbank","Verhältniswahl, Einparteienregierung, Pluralismus der Verbände"], a:0, ex:"Alle drei streuen Macht: bei der Wahl, in der Regierung und in der Gesetzgebung.",
  w:{1:"Das sind durchweg Merkmale der Mehrheitsdemokratie.",2:"Die Verhältniswahl passt, Einparteienregierung und Pluralismus stehen aber auf der Mehrheitsseite."}},
 {q:"Welches Merkmal gehört zur föderal-unitarischen Dimension?", o:["Zahl der Parteien im Parlament","Art des Wahlsystems","Autonomie der Zentralbank"], a:2, ex:"Eine unabhängige Zentralbank ist eine eigene Institution, die die Regierung begrenzt.",
  w:{0:"Die Parteienzahl gehört zur Exekutive-Parteien-Dimension.",1:"Auch das Wahlsystem gehört zur Exekutive-Parteien-Dimension."}},
 {q:"Was bedeutet Korporatismus?", o:["Viele kleine Verbände konkurrieren frei miteinander","Wenige Spitzenverbände stimmen sich mit der Regierung ab","Unternehmen übernehmen staatliche Aufgaben und Betriebe"], a:1, ex:"Die Abstimmung zielt auf Kompromisse und passt deshalb zur Konsensusdemokratie.",
  w:{0:"Das ist der Pluralismus der Interessengruppen, ein Merkmal der Mehrheitsdemokratie.",2:"Das wäre Privatisierung."}}
]},
{id:"v2-3", t:"Die Landkarte: vier Typen, Ergebnisse, Kritik", html:`
<p>Legt man beide Dimensionen übereinander, entsteht die <b>„Landkarte der Demokratien“</b> mit vier Feldern (Folien 10 und 12).</p>
${FIG_LANDKARTE}
<table class="kvq"><tr><th colspan="2">Vier Typen mit Beispiel</th></tr>
<tr><td>Konsensus, einheitsstaatlich</td><td>nordische Staaten, z. B. Schweden</td></tr>
<tr><td>Konsensus, föderalistisch</td><td>Deutschland</td></tr>
<tr><td>Mehrheit, einheitsstaatlich</td><td>Vereinigtes Königreich</td></tr>
<tr><td>Mehrheit, föderal</td><td>USA</td></tr></table>
<h3>Lijpharts Ergebnisse (Folie 13)</h3>
<ul><li>Konsensusdemokratien steuern Politik und Wirtschaft <b>nicht schlechter</b> als Mehrheitsdemokratien.</li>
<li>Sie haben eine <b>höhere Demokratiequalität</b> und sind sozialpolitisch <b>„kinder and gentler“</b>, also freundlicher und sanfter.</li>
<li>Mehrheitsdemokratien passen zu <b>homogenen</b>, Konsensusdemokratien zu <b>heterogenen</b> Gesellschaften.</li></ul>
<h3>Kritik (Folie 13)</h3>
<ul><li>Die <b>Fallauswahl</b> gilt als willkürlich.</li>
<li>Die <b>Auswahl der Variablen</b> ist schlecht begründet.</li>
<li>Die Länder sind <b>sozioökonomisch sehr unterschiedlich</b> (reichere und ärmere).</li>
<li>Die <b>Datengrundlage</b> ist uneinheitlich: teils Zahlen, teils Expertenwissen.</li>
<li>Die <b>Wertung</b> wird angezweifelt. Schmidt (2013): Ein „besser oder schlechter“ taugt nicht.</li></ul>
<div class="litbox"><b>Lektüre: Lijphart im Original</b>
<p>„Kinder, gentler“ zeigt sich für ihn an vier Feldern: <b>Sozialstaat, Umweltschutz, Strafjustiz, Entwicklungshilfe</b> (S. 274 f., 288). Die Vorteile gelten aber nur für die <b>Exekutive-Parteien-Dimension</b>. Die föderale Dimension hat kaum messbare Wirkung, hilft aber großen und tief gespaltenen Ländern (S. 295).</p>
<p>Er schränkt selbst ein: Vielleicht steckt hinter Konsensus-Institutionen <i>und</i> sanfter Politik dieselbe <b>konsensorientierte Kultur</b> (S. 301). Dann wären die Institutionen nicht die Ursache.</p></div>
<div class="litbox"><b>Lektüre: Und Deutschland?</b>
<p>Schmidt (2022, S. 18 f.) nennt es eine <b>Mischung aus Mehrheits- und Konkordanzdemokratie</b>: Wahlen und Parteienwettbewerb folgen der Mehrheit, Bundesrat und Verfassungsänderungen verlangen breite Einigung.</p></div>`,
check:[
 {q:"Wo ordnet Lijphart die USA ein?", o:["Föderale Mehrheitsdemokratie","Föderalistische Konsensusdemokratie","Einheitsstaatliche Mehrheitsdemokratie"], a:0, ex:"In der ersten Dimension liegen die USA auf der Mehrheitsseite, in der zweiten sind sie stark föderal.",
  w:{1:"Das ist das Feld von Deutschland.",2:"Das ist das Feld des Vereinigten Königreichs."}},
 {q:"Was meint Lijphart, wenn er Konsensusdemokratien „kinder and gentler“ nennt?", o:["Sie führen kürzere und seltenere Wahlkämpfe","Sie machen eine sozialere, sanftere Politik","Sie haben jüngere Abgeordnete im Parlament"], a:1, ex:"Belege sucht er bei Sozialstaat, Umwelt, Strafjustiz und Entwicklungshilfe.",
  w:{0:"Über die Häufigkeit von Wahlkämpfen sagt der Begriff nichts.",2:"„Kinder“ ist hier Englisch und heißt „freundlicher“."}},
 {q:"Welche Kritik an Lijphart steht auf der Folie?", o:["Er vergleicht nur Autokratien miteinander","Er verzichtet vollständig auf messbare Variablen","Er mischt Zahlen und Expertenwissen als Datengrundlage"], a:2, ex:"Dazu kommen Fallauswahl, Variablenauswahl, sozioökonomische Unterschiede und die Wertung.",
  w:{0:"Es sind 36 etablierte Demokratien.",1:"Er nutzt gerade zehn Variablen. Umstritten ist ihre Auswahl."}}
]},
{id:"v2-4", t:"Steffani: parlamentarisch oder präsidentiell?", html:`
<p>Regierungssysteme werden danach unterschieden, wie <b>Exekutive und Legislative</b> zueinander stehen: Wie wirken Staatsoberhaupt, Regierung und Parlament zusammen, und wer hat welche Kompetenz (Folie 15)?</p>
<p><b>Winfried Steffani</b> (1979) braucht dafür ein einziges entscheidendes Merkmal:</p>
<div class="merk"><b>Primäres Merkmal</b><div class="mrows">
<div><span class="ml">parlamentarisch</span><span>Das Parlament kann die Regierung aus politischen Gründen abberufen.</span></div>
<div><span class="ml">präsidentiell</span><span>Politische Abberufung ist nicht möglich, höchstens eine verfassungsrechtliche.</span></div></div></div>
<h3>Supplementäre Merkmale (Folie 16)</h3>
<table class="kvq"><tr><th>parlamentarisch</th><th>präsidentiell</th></tr>
<tr><td>Regierungsamt und Mandat vereinbar</td><td>Inkompatibilität: beides zusammen ist verboten</td></tr>
<tr><td>Fraktionsdisziplin</td><td>geringe oder keine Fraktionsdisziplin</td></tr>
<tr><td>Regierung kann das Parlament auflösen</td><td>kein Auflösungsrecht</td></tr>
<tr><td>Rücktrittspflicht der gesamten Regierung</td><td>keine Rücktrittspflicht</td></tr></table>
<p><b>Die Logik dahinter:</b> Kann das Parlament die Regierung stürzen, braucht sie eine verlässliche Mehrheit. Darum gibt es Fraktionsdisziplin. Kann es sie nicht stürzen, dürfen Abgeordnete freier abstimmen.</p>
<div class="litbox"><b>Lektüre: Steffani, S. 77–83 und 100–104</b>
<ul><li>Fraktionsdisziplin ist laut Steffani vor allem <b>systembedingt</b>, nicht Ausdruck von Ideologie.</li>
<li>Im parlamentarischen System bilden <b>Regierung und Parlamentsmehrheit eine Einheit</b>. Die Gegenspielerin ist die <b>Opposition</b>.</li>
<li>Im präsidentiellen System stehen sich <b>Präsident und Parlament</b> als getrennte Organe gegenüber.</li></ul></div>
<p class="small muted">Folie 17 zeigt genau das: Regierung und Parlamentsmehrheit in einem Kasten, die Opposition mit Kritik, Kontrolle und Alternativen daneben.</p>`,
check:[
 {q:"Welches ist Steffanis primäres Unterscheidungsmerkmal?", o:["Ob das Volk den Regierungschef direkt wählt","Ob das Parlament die Regierung politisch abberufen kann","Ob der Staat ein Bundesstaat oder Einheitsstaat ist"], a:1, ex:"Alle anderen Merkmale sind supplementär, also ergänzend.",
  w:{0:"Die Direktwahl ist ein wichtiger Punkt, aber nicht Steffanis Hauptkriterium.",2:"Das ist eine andere Ebene. Bundesstaaten gibt es in beiden Systemen, etwa Deutschland und die USA."}},
 {q:"Warum gibt es im parlamentarischen System starke Fraktionsdisziplin?", o:["Weil das Grundgesetz Abgeordnete an Weisungen bindet","Weil Abgeordnete dort weniger politische Erfahrung haben","Weil die Regierung sich auf eine stabile Mehrheit stützen muss"], a:2, ex:"Ohne verlässliche Mehrheit könnte die Regierung jederzeit stürzen. Steffani nennt das systembedingt.",
  w:{0:"Im Gegenteil: Nach Art. 38 GG sind Abgeordnete an Weisungen nicht gebunden.",1:"Davon ist nirgends die Rede."}},
 {q:"Was bedeutet Inkompatibilität?", o:["Regierungsamt und Parlamentsmandat schließen sich aus","Regierung und Opposition arbeiten nicht zusammen","Gesetze des Parlaments verstoßen gegen die Verfassung"], a:0, ex:"Wer in den USA Minister wird, muss sein Mandat im Kongress abgeben.",
  w:{1:"Inkompatibilität betrifft Ämter, nicht die Zusammenarbeit von Lagern.",2:"Das wäre Verfassungswidrigkeit."}}
]},
{id:"v2-5", t:"USA, Deutschland, Großbritannien im Vergleich", html:`
<p>Die USA sind das Musterbeispiel des präsidentiellen, Großbritannien und Deutschland Beispiele des parlamentarischen Systems.</p>
<table class="kvq"><tr><th>Deutschland</th><th>USA</th></tr>
<tr><td>Bundestagsmehrheit und Kabinett bilden die Regierungsmehrheit</td><td>Gewaltenteilung: Der Präsident ist nicht auf eine Mehrheit im Kongress gestützt</td></tr>
<tr><td>Kanzler wird vom Bundestag gewählt</td><td>Präsident wird vom Volk über Wahlleute gewählt</td></tr>
<tr><td>Abwahl durch konstruktives Misstrauensvotum</td><td>politische Abwahl nicht möglich</td></tr>
<tr><td>Vertrauensfrage und Auflösung möglich</td><td>beides nicht möglich</td></tr>
<tr><td>geteilte Exekutive: Kanzler und Bundespräsident</td><td>geschlossene Exekutive: Präsident ist Regierungschef und Staatsoberhaupt</td></tr>
<tr><td>Parteien zentral, Opposition als Minderheit im Bundestag</td><td>Parteien weniger wichtig, keine Opposition in diesem Sinn</td></tr></table>
<p class="small muted">Folie 19, gekürzt.</p>
<h3>Legitimation</h3>
<p>In den USA sind <b>Präsident und Kongress jeweils direkt</b> durch Wahlen legitimiert. In Deutschland hat die <b>Exekutive nur eine indirekte</b> Legitimation, vermittelt über den Bundestag.</p>
<h3>Checks and Balances (Folie 18)</h3>
<ul><li>Der Präsident hat ein <b>aufschiebendes Veto</b> gegen Gesetze.</li>
<li>Der Kongress hat das <b>Ausgabenbewilligungsrecht</b>, kann den Präsidenten aber nicht per Misstrauensvotum stürzen.</li>
<li>Der Präsident ernennt die obersten Richter <b>mit Zustimmung des Senats</b>. Das Gericht kontrolliert die Verfassungsmäßigkeit.</li></ul>
<div class="litbox"><b>Lektüre: Steffani 1979</b>
<p>Die USA kennzeichnet weniger die Trennung als die <b>Verschränkung der Gewalten</b>. Neustadts Formel: „separated institutions sharing powers“ (S. 63 f.).</p>
<table class="kvq"><tr><th colspan="2">Drei Kombinationen (S. 100–104)</th></tr>
<tr><td>USA</td><td>präsidentiell, Bundesstaat, <b>Arbeitsparlament</b> (Macht in den Ausschüssen)</td></tr>
<tr><td>Großbritannien</td><td>parlamentarisch, Einheitsstaat, <b>Redeparlament</b> (Macht im Plenum)</td></tr>
<tr><td>Deutschland</td><td>parlamentarisch, Bundesstaat, <b>Zwischenform</b> aus beidem</td></tr></table>
<p>Dazu passen seine Etiketten: Großbritannien mit <b>Premierhegemonie</b>, Deutschland mit <b>Kanzlerhegemonie</b>.</p></div>
<div class="ergbox"><b>Ergänzung:</b> Steffanis Text ist von 1979. Heute stimmen die Parteien im US-Kongress deutlich geschlossener ab. „Geringe Fraktionsdisziplin“ beschreibt also das Grundmodell, nicht mehr jede Abstimmung.</div>`,
check:[
 {q:"Was heißt „geschlossene Exekutive“ in den USA?", o:["Der Präsident ist Staatsoberhaupt und Regierungschef zugleich","Die Sitzungen des Kabinetts sind nicht öffentlich","Präsident und Kongress regieren als eine Einheit"], a:0, ex:"In Deutschland ist die Exekutive geteilt: Kanzler und Bundespräsident.",
  w:{1:"„Geschlossen“ meint die Ämter in einer Hand, nicht die Vertraulichkeit.",2:"Präsident und Kongress sind gerade getrennt gewählt und getrennt im Amt."}},
 {q:"Warum hat die deutsche Bundesregierung nur eine indirekte Legitimation?", o:["Weil der Bundespräsident sie allein auswählt","Weil das Volk den Bundestag wählt und dieser den Kanzler","Weil der Bundesrat jeder Ministerin zustimmen muss"], a:1, ex:"In den USA sind dagegen Präsident und Kongress jeweils durch eigene Wahlen legitimiert.",
  w:{0:"Der Bundespräsident schlägt den Kanzler vor und ernennt ihn, gewählt wird er vom Bundestag.",2:"Der Bundesrat wirkt bei Gesetzen mit, nicht bei der Regierungsbildung."}},
 {q:"Wie ordnet Steffani den Deutschen Bundestag ein?", o:["Als reines Redeparlament nach britischem Vorbild","Als reines Arbeitsparlament nach US-Vorbild","Als Zwischenform aus Rede- und Arbeitsparlament"], a:2, ex:"Im Bundestag zählen Plenarredner und Ausschussexperten gleichermaßen.",
  w:{0:"Das britische Unterhaus ist das Redeparlament.",1:"Der US-Kongress ist das Arbeitsparlament."}}
]},
{id:"v2-6", t:"Dazwischen: Semi-Präsidentialismus und Subtypen", html:`
<p>Viele Länder passen in keine der beiden Schubladen. <b>Maurice Duverger</b> (1980) beschreibt deshalb den <b>Semi-Präsidentialismus</b>, Beispiel <b>Frankreich</b> (Folie 20).</p>
<ul><li>Der Präsident wird <b>direkt oder quasi-direkt</b> für eine feste Amtszeit gewählt.</li>
<li>Er hat <b>beachtliche exekutive Befugnisse</b>, muss sie aber mit <b>Premierminister und Kabinett</b> teilen.</li>
<li>Die Regierung ist vom <b>Vertrauen des Parlaments</b> abhängig. Der Präsident kann sie nicht gegen den Willen der Versammlung entlassen.</li>
<li>Er ist nicht unbedingt Chef der Exekutive und muss mit dem Premier <b>koexistieren</b>.</li></ul>
<h3>Fünf Typen nach Shugart und Carey (1992)</h3>
<table class="kvq"><tr><th colspan="2">Wo liegt die Macht? (Folie 21)</th></tr>
<tr><td>präsidentiell</td><td>beim Präsidenten</td></tr>
<tr><td>präsidentiell-parlamentarisch</td><td>überwiegend beim Präsidenten, Minister sind ihm <i>und</i> dem Parlament verpflichtet</td></tr>
<tr><td>premier-präsidentiell</td><td>überwiegend beim Parlament, Präsident und Premier teilen sich die Macht</td></tr>
<tr><td>parlamentarisch</td><td>beim Parlament</td></tr>
<tr><td>versammlungsunabhängige Regierung</td><td>Das Parlament wählt die Regierung, danach handelt sie unabhängig von ihm</td></tr></table>
<div class="ergbox"><b>Ergänzung: Beispiele zum Merken</b> Präsidentiell: USA. Präsidentiell-parlamentarisch: Weimarer Republik. Premier-präsidentiell: Frankreich. Parlamentarisch: Deutschland. Versammlungsunabhängig: Schweiz.</div>
<h3>Steffanis Gegenposition</h3>
<p>Steffani bleibt bei <b>zwei</b> Grundtypen und kennt keinen dritten. Entscheidend ist nur die Abberufbarkeit (Folie 21, rechts):</p>
<ul><li><b>Präsidentiell</b> heißt <b>geschlossene Exekutive</b>.</li>
<li><b>Parlamentarisch</b> heißt <b>doppelte Exekutive</b>. Frankreich und Weimar sind für ihn nur Untertypen, parlamentarische Systeme mit <b>Präsidialdominanz</b>.</li></ul>
<p>Das ist ein guter Streitpunkt für einen Essay: Braucht man die dritte Kategorie, oder reicht eine genauere Beschreibung der zwei Grundtypen?</p>`,
check:[
 {q:"Was kennzeichnet den Semi-Präsidentialismus nach Duverger?", o:["Ein vom Parlament gewählter Präsident ohne eigene Befugnisse","Ein gewählter Präsident neben einem Premier, den das Parlament stützt","Ein gewählter Präsident, der ohne Premier und Kabinett regiert"], a:1, ex:"Beide teilen sich die Exekutive und müssen koexistieren. Beispiel: Frankreich.",
  w:{0:"Das erinnert an ein parlamentarisches System mit repräsentativem Präsidenten.",2:"Das wäre das präsidentielle System wie in den USA."}},
 {q:"Wo liegt die Macht im premier-präsidentiellen System überwiegend?", o:["Beim Parlament","Beim Präsidenten","Beim Verfassungsgericht"], a:0, ex:"Der Name hilft: Der Premier steht vorn, und er hängt vom Parlament ab.",
  w:{1:"Das gilt für den präsidentiell-parlamentarischen Typ.",2:"Gerichte kommen in dieser Typologie nicht vor."}},
 {q:"Wie ordnet Steffani die Weimarer Republik und Frankreich ein?", o:["Als eigenen dritten Grundtyp zwischen den Systemen","Als präsidentielle Systeme mit geschlossener Exekutive","Als parlamentarische Systeme mit Präsidialdominanz"], a:2, ex:"Das Parlament kann die Regierung abberufen. Nach dem primären Merkmal sind beide parlamentarisch.",
  w:{0:"Das ist Duvergers Idee. Steffani lehnt eine dritte Kategorie ab.",1:"Beide haben eine doppelte Exekutive aus Präsident und Regierungschef."}}
]},
{id:"v2-7", t:"Das Grundgesetz: Entstehung, Aufbau, Organe", html:`
<p>Keine andere deutsche Verfassung galt so lange. Dabei war das Grundgesetz <b>1949 als Provisorium</b> gedacht. Darum heißt es <b>„Grundgesetz“ und nicht „Verfassung“</b>: Der Name sollte die Vorläufigkeit zeigen (Folie 23).</p>
<div class="litbox"><b>Lektüre: Warum Provisorium, und von wem?</b>
<p>Man hoffte, die deutsche Teilung bald zu überwinden (Grotz/Schroeder, S. 26). Der Weg: <b>Frankfurter Dokumente</b> der Westalliierten (1. Juli 1948), <b>Verfassungskonvent von Herrenchiemsee</b> (August 1948), <b>Parlamentarischer Rat</b> in Bonn, gewählt von den Landtagen. Verkündet am <b>23. Mai 1949</b>, ohne Volksabstimmung.</p>
<p>Schmidt (S. 14 f.) widerspricht der These, das Grundgesetz sei von den Besatzungsmächten diktiert: Der Anstoß und Vorgaben kamen von den Alliierten, Entwurf und Beschluss waren deutsches Werk.</p></div>
<h3>Aufbau in sechs Teilen (Folien 23 und 24)</h3>
<ol><li><b>Präambel</b>, nach der Wiedervereinigung geändert</li>
<li><b>Grundrechte</b>, Art. 1–19</li>
<li><b>Grundlagen der Staatsorganisation</b>, Art. 20–37, mit den Strukturprinzipien in Art. 20</li>
<li><b>Verfassungsorgane</b>, Art. 38–69</li>
<li><b>Verfahren der Staatstätigkeit</b>, Art. 70–115, etwa Gesetzgebung, Rechtsprechung, Finanzen</li>
<li><b>Übergangs- und Schlussbestimmungen</b>, Art. 116–146</li></ol>
<p>Die Grundrechte sind <b>Abwehrrechte</b> des Einzelnen gegen den Staat. Sie binden alle drei Gewalten <b>unmittelbar</b> (Art. 1 Abs. 3).</p>
<h3>Verfassungsorgane (Folie 25)</h3>
<table class="kvq"><tr><th>fünf ständige</th><th>zwei nicht ständige</th></tr>
<tr><td>Bundestag, Bundesrat, Bundespräsident, Bundesregierung, Bundesverfassungsgericht</td><td>Bundesversammlung (wählt den Bundespräsidenten), Gemeinsamer Ausschuss (Verteidigungsfall)</td></tr></table>
<p class="small muted">Mehr zu den einzelnen Organen in Sitzung 4 und 5.</p>`,
check:[
 {q:"Warum heißt die deutsche Verfassung „Grundgesetz“?", o:["Der Name sollte ihren vorläufigen Charakter zeigen","Der Name war schon in der Weimarer Republik üblich","Der Name sollte die Grundrechte an den Anfang stellen"], a:0, ex:"Man hoffte 1949, die Teilung bald zu überwinden, und wollte sie nicht festschreiben.",
  w:{1:"Dort hieß sie Weimarer Reichsverfassung.",2:"Die Grundrechte stehen zwar vorn, das ist aber nicht der Grund für den Namen."}},
 {q:"Welches Organ gehört zu den nicht ständigen Verfassungsorganen?", o:["Bundesrat","Bundesversammlung","Bundesverfassungsgericht"], a:1, ex:"Sie tritt nur zusammen, um den Bundespräsidenten zu wählen. Das zweite ist der Gemeinsame Ausschuss.",
  w:{0:"Der Bundesrat ist ein ständiges Organ (Art. 50–53 GG).",2:"Das Bundesverfassungsgericht ist ein ständiges Organ."}},
 {q:"Wer erarbeitete das Grundgesetz in Bonn?", o:["Die drei westlichen Militärgouverneure","Eine vom Volk direkt gewählte Nationalversammlung","Der von den Landtagen gewählte Parlamentarische Rat"], a:2, ex:"Er tagte vom 1. September 1948 bis zum 23. Mai 1949. Grundlage war der Bericht aus Herrenchiemsee.",
  w:{0:"Die Alliierten gaben Anstoß und Rahmen und mussten zustimmen, schrieben den Text aber nicht.",1:"Auf eine direkte Wahl wurde bewusst verzichtet, um den vorläufigen Charakter zu betonen."}}
]},
{id:"v2-8", t:"Strukturprinzipien, Lehren aus Weimar, Europa", html:`
<p>Der Kern des Grundgesetzes steht in <b>Art. 20</b>. Die Folie nennt ihn „Strukturprinzipien“.</p>
<div class="litbox"><b>Lektüre: fünf Prinzipien plus eins</b> (Grotz/Schroeder, S. 36–39; Schmidt, S. 11–14)
<table class="kvq">
<tr><td><b>Demokratie</b></td><td>Alle Staatsgewalt geht vom Volke aus, vor allem durch Wahlen.</td></tr>
<tr><td><b>Republik</b></td><td>Staatsoberhaupt auf Zeit statt Monarch.</td></tr>
<tr><td><b>Rechtsstaat</b></td><td>Bindung an Recht und Gesetz, Gewaltenteilung, unabhängige Gerichte.</td></tr>
<tr><td><b>Bundesstaat</b></td><td>Macht ist auf Bund und Länder verteilt.</td></tr>
<tr><td><b>Sozialstaat</b></td><td>sozialer Ausgleich, im Text kaum ausgeführt.</td></tr>
<tr><td><b>Offener Staat</b></td><td>Hoheitsrechte dürfen an zwischenstaatliche Einrichtungen gehen (Art. 24). Steht nicht in Art. 20.</td></tr></table>
<p><b>Merkwort:</b> <b>D</b>ie <b>R</b>ote <b>R</b>ose <b>B</b>lüht <b>S</b>chön: Demokratie, Republik, Rechtsstaat, Bundesstaat, Sozialstaat.</p></div>
<div class="litbox"><b>Lektüre: Schutz der Verfassung</b>
<ul><li><b>Zweidrittelmehrheit</b> in Bundestag <i>und</i> Bundesrat für jede Änderung (Art. 79 Abs. 2)</li>
<li><b>Ewigkeitsklausel</b> (Art. 79 Abs. 3): Die Grundsätze der Art. 1 und 20 sind unabänderlich, ebenso die Gliederung in Länder</li>
<li><b>Wehrhafte Demokratie</b>: Parteiverbot (Art. 21), Verwirkung von Grundrechten (Art. 18), Widerstandsrecht (Art. 20 Abs. 4)</li></ul></div>
<div class="litbox"><b>Lektüre: Lehren aus Weimar</b> (Grotz/Schroeder, Tab. 2.2)
<table class="kvq"><tr><th>Weimar</th><th>Grundgesetz</th></tr>
<tr><td>starker, direkt gewählter Reichspräsident</td><td>schwacher, indirekt gewählter Bundespräsident</td></tr>
<tr><td>Kanzler vom Präsidenten abhängig</td><td>Kanzler vom Bundestag gewählt, konstruktives Misstrauensvotum</td></tr>
<tr><td>Volksentscheide möglich</td><td>fast nur repräsentativ</td></tr>
<tr><td>Parteien ohne Verfassungsrang</td><td>Parteien in Art. 21</td></tr>
<tr><td>kaum Schutz vor Verfassungsfeinden</td><td>wehrhafte Demokratie</td></tr></table></div>
<h3>Die EU im Grundgesetz (Folie 26)</h3>
<p>Schon die <b>Präambel</b> bekennt sich ausdrücklich zur europäischen Integration: Deutschland will „als gleichberechtigtes Glied in einem vereinten Europa“ dem Frieden dienen.</p>
<div class="litbox"><b>Lektüre:</b> Lange reichte ein einfaches Gesetz, um Hoheitsrechte zu übertragen (<b>Art. 24</b>, „Integrationshebel“). Mit dem Vertrag von Maastricht kam 1992 der <b>Europaartikel 23</b>. Seitdem braucht es für solche Schritte in der EU Zweidrittelmehrheiten in Bundestag und Bundesrat. Der Kern des Art. 79 Abs. 3 bleibt tabu (Grotz/Schroeder, S. 45 f.). Der Preis des offenen Staates ist laut Schmidt (S. 21) ein <b>Demokratieproblem</b>: Der demokratisch kontrollierbare Bereich wird kleiner.</div>
<div class="ergbox"><b>Ergänzung:</b> Ende 2024 wurden Stellung und Aufbau des Bundesverfassungsgerichts genauer im Grundgesetz verankert (Art. 93 und 94), um es besser vor politischem Zugriff zu schützen. Ein gutes aktuelles Beispiel für wehrhafte Demokratie.</div>`,
check:[
 {q:"Was schützt die Ewigkeitsklausel (Art. 79 Abs. 3 GG)?", o:["Alle Artikel des Grundgesetzes vor jeder Änderung","Nur die Vorschriften über die Verfassungsorgane","Die Grundsätze der Art. 1 und 20 und die Gliederung in Länder"], a:2, ex:"Selbst eine Zweidrittelmehrheit in Bundestag und Bundesrat kann sie nicht abschaffen.",
  w:{0:"Das Grundgesetz wurde oft geändert, zwischen 1949 und 2020 durch 65 Gesetze.",1:"Die Regeln über einzelne Organe lassen sich mit Zweidrittelmehrheit ändern."}},
 {q:"Welche Lehre aus Weimar betrifft das Staatsoberhaupt?", o:["Es wird indirekt gewählt und hat wenig Macht","Es wird direkt gewählt und kann Notverordnungen erlassen","Es wird vom Kanzler ernannt und führt die Regierung"], a:0, ex:"Der Reichspräsident hatte seine Macht am Ende gegen die Demokratie eingesetzt.",
  w:{1:"Das beschreibt den Weimarer Reichspräsidenten.",2:"Die Bundesversammlung wählt den Bundespräsidenten, die Regierung führt der Kanzler."}},
 {q:"Welcher Artikel regelt seit 1992 die Mitwirkung Deutschlands an der EU?", o:["Artikel 1","Artikel 23","Artikel 146"], a:1, ex:"Vorher lief die Übertragung von Hoheitsrechten über Art. 24. Der alte Art. 23 hatte den Beitritt der ostdeutschen Länder geregelt.",
  w:{0:"Art. 1 schützt die Menschenwürde.",2:"Art. 146 regelt, wann das Grundgesetz seine Gültigkeit verliert."}}
]}
];

CARDS[2]=[
 {id:"v2-c01", f:"Worum geht es in Lijpharts „Patterns of Democracy“ (2012)?", b:"Frage: Wie unterscheiden sich Demokratien, und wie hängt das mit Leistung und Partizipation zusammen?\nKern: Machtstreuung gegen Machtkonzentration"},
 {id:"v2-c02", f:"Lijphart: Wie viele Fälle, Variablen und Dimensionen?", b:"Fälle: 36 etablierte Demokratien\nVariablen: zehn\nDimensionen: zwei (Exekutive-Parteien und föderal-unitarisch)"},
 {id:"v2-c03", f:"Wer soll regieren, wenn das Volk uneins ist? Mehrheits- und Konsensusmodell", b:"Mehrheitsmodell: die Mehrheit\nKonsensusmodell: so viele wie möglich\nBeispiel: Klassenrat stimmt sofort ab (Mehrheit) oder verhandelt, bis fast alle zustimmen (Konsensus)."},
 {id:"v2-c04", f:"Die fünf Merkmale der Exekutive-Parteien-Dimension", b:"1. Regierung: Koalition oder eine Partei\n2. Exekutive und Legislative: Gleichgewicht oder Dominanz\n3. Parteiensystem\n4. Wahlsystem\n5. Interessengruppen"},
 {id:"v2-c05", f:"Die fünf Merkmale der föderal-unitarischen Dimension", b:"1. Bundesstaat oder Zentralstaat\n2. Zwei Kammern oder eine\n3. Verfassung schwer oder leicht änderbar\n4. Richterliche Überprüfung ja oder nein\n5. Zentralbank autonom oder abhängig"},
 {id:"v2-c06", f:"Korporatismus und Pluralismus bei Lijphart", b:"Korporatismus: Spitzenverbände stimmen sich mit der Regierung ab (Konsensus)\nPluralismus: viele Verbände konkurrieren frei (Mehrheit)"},
 {id:"v2-c07", f:"Landkarte der Demokratien: vier Typen mit Beispiel", b:"Konsensus, einheitsstaatlich: Schweden\nKonsensus, föderalistisch: Deutschland\nMehrheit, einheitsstaatlich: Großbritannien\nMehrheit, föderal: USA"},
 {id:"v2-c08", f:"Lijpharts drei Ergebnisse", b:"1. Konsensusdemokratien steuern nicht schlechter.\n2. Sie haben höhere Demokratiequalität und sind „kinder and gentler“.\n3. Mehrheit passt zu homogenen, Konsensus zu heterogenen Gesellschaften."},
 {id:"v2-c09", f:"Fünf Kritikpunkte an Lijphart", b:"1. Fallauswahl willkürlich\n2. Variablen schlecht begründet\n3. Länder sozioökonomisch sehr verschieden\n4. Datengrundlage uneinheitlich\n5. Wertung „besser oder schlechter“ zweifelhaft (Schmidt)"},
 {id:"v2-c10", f:"Steffanis primäres Merkmal", b:"Frage: Kann das Parlament die Regierung politisch abberufen?\nJa: parlamentarisch\nNein: präsidentiell"},
 {id:"v2-c11", f:"Vier supplementäre Merkmale des parlamentarischen Systems (Steffani)", b:"1. Amt und Mandat vereinbar\n2. Fraktionsdisziplin\n3. Regierung kann das Parlament auflösen\n4. Rücktrittspflicht der gesamten Regierung"},
 {id:"v2-c12", f:"Inkompatibilität", b:"Was: Regierungsamt und Parlamentsmandat schließen sich aus.\nWo: präsidentielles System\nBeispiel: Wer in den USA Minister wird, gibt seinen Sitz im Kongress ab."},
 {id:"v2-c13", f:"Warum ist Fraktionsdisziplin im parlamentarischen System nötig?", b:"Grund: Das Parlament kann die Regierung stürzen, sie braucht also eine stabile Mehrheit.\nSteffani: systembedingt, nicht ideologisch"},
 {id:"v2-c14", f:"Wer steht wem gegenüber? Parlamentarisch und präsidentiell", b:"Parlamentarisch: Regierung plus Parlamentsmehrheit gegen Opposition\nPräsidentiell: Präsident gegen Parlament"},
 {id:"v2-c15", f:"Exekutive in Deutschland und in den USA", b:"Deutschland: geteilt (Kanzler und Bundespräsident), indirekt legitimiert\nUSA: geschlossen (Präsident ist beides), durch eigene Wahl legitimiert"},
 {id:"v2-c16", f:"Checks and Balances in den USA: drei Beispiele", b:"Präsident: aufschiebendes Veto gegen Gesetze\nKongress: bewilligt die Ausgaben\nSenat: muss der Ernennung oberster Richter zustimmen"},
 {id:"v2-c17", f:"Redeparlament und Arbeitsparlament (Steffani)", b:"Redeparlament: Macht im Plenum (Großbritannien)\nArbeitsparlament: Macht in den Ausschüssen (USA)\nBundestag: Zwischenform"},
 {id:"v2-c18", f:"Semi-Präsidentialismus nach Duverger (1980)", b:"Präsident: direkt oder quasi-direkt gewählt, eigene Befugnisse\nDaneben: Premier und Kabinett, vom Vertrauen des Parlaments abhängig\nFolge: Beide müssen koexistieren.\nBeispiel im Text: Frankreich"},
 {id:"v2-c19", f:"Fünf Typen nach Shugart/Carey (1992)", b:"1. Präsidentiell\n2. Präsidentiell-parlamentarisch\n3. Premier-präsidentiell\n4. Parlamentarisch\n5. Versammlungsunabhängige Regierung"},
 {id:"v2-c20", f:"Präsidentiell-parlamentarisch und premier-präsidentiell: Wo liegt die Macht?", b:"Präsidentiell-parlamentarisch: überwiegend beim Präsidenten\nPremier-präsidentiell: überwiegend beim Parlament\nBeispiel: Weimar (präsidentiell-parlamentarisch), Frankreich (premier-präsidentiell)"},
 {id:"v2-c21", f:"Wie ordnet Steffani Frankreich und Weimar ein?", b:"Einordnung: parlamentarisch mit Präsidialdominanz\nGrund: Das Parlament kann die Regierung abberufen.\nFolge: Einen dritten Grundtyp lehnt er ab."},
 {id:"v2-c22", f:"Warum „Grundgesetz“ statt „Verfassung“?", b:"Grund: 1949 als Provisorium gedacht, die Teilung sollte bald enden.\nHeute: seit 1990 gilt es für das gesamte deutsche Volk."},
 {id:"v2-c23", f:"Aufbau des Grundgesetzes in sechs Teilen", b:"1. Präambel\n2. Grundrechte (Art. 1–19)\n3. Grundlagen der Staatsorganisation (Art. 20–37)\n4. Verfassungsorgane\n5. Verfahren der Staatstätigkeit\n6. Schlussbestimmungen (bis Art. 146)"},
 {id:"v2-c24", f:"Die fünf ständigen Verfassungsorgane", b:"Bundestag\nBundesrat\nBundespräsident\nBundesregierung\nBundesverfassungsgericht"},
 {id:"v2-c25", f:"Die zwei nicht ständigen Verfassungsorgane und ihre Aufgabe", b:"Bundesversammlung: wählt den Bundespräsidenten\nGemeinsamer Ausschuss: ersetzt Bundestag und Bundesrat im Verteidigungsfall"},
 {id:"v2-c26", f:"Fünf Strukturprinzipien aus Art. 20 GG", b:"Demokratie\nRepublik\nRechtsstaat\nBundesstaat\nSozialstaat"},
 {id:"v2-c27", f:"Ewigkeitsklausel", b:"Wo: Art. 79 Abs. 3 GG\nSchützt: Grundsätze der Art. 1 und 20, Gliederung in Länder\nFolge: Auch eine Zweidrittelmehrheit kann sie nicht abschaffen."},
 {id:"v2-c28", f:"Vier Lehren aus Weimar im Grundgesetz", b:"1. Schwacher statt starker Präsident\n2. Kanzler gestärkt (konstruktives Misstrauensvotum)\n3. Parteien mit Verfassungsrang\n4. Wehrhafte Demokratie"},
 {id:"v2-c29", f:"Wo steht Europa im Grundgesetz?", b:"Präambel: Glied in einem vereinten Europa\nArt. 24: Hoheitsrechte per einfachem Gesetz übertragbar\nArt. 23 (seit 1992): für die EU Zweidrittelmehrheit in Bundestag und Bundesrat"}
];
Object.assign(CARD_CTX,{
 "v2-c01":"Demokratien vergleichen","v2-c02":"Methode","v2-c03":"Zwei Grundmodelle (Lektüre)","v2-c04":"Dimension 1","v2-c05":"Dimension 2","v2-c06":"Verbände (Lektüre)",
 "v2-c07":"Wer liegt wo?","v2-c08":"Was herauskommt","v2-c09":"Grenzen der Studie","v2-c10":"Regierungssysteme unterscheiden","v2-c11":"Ergänzende Merkmale","v2-c12":"Amt und Mandat",
 "v2-c13":"Die Logik des Systems","v2-c14":"Wo verläuft die Grenze?","v2-c15":"Ländervergleich","v2-c16":"USA","v2-c17":"Parlamentstypen (Lektüre)","v2-c18":"Zwischen den Systemen",
 "v2-c19":"Subtypen","v2-c20":"Leicht zu verwechseln","v2-c21":"Steffani gegen Duverger","v2-c22":"Entstehung","v2-c23":"Überblick","v2-c24":"Organe","v2-c25":"Organe",
 "v2-c26":"Kern des Grundgesetzes (Lektüre)","v2-c27":"Schutz der Verfassung (Lektüre)","v2-c28":"Warum das Grundgesetz so aussieht (Lektüre)","v2-c29":"Offener Staat"});
Object.assign(CARD_INFO,{
 "v2-c01":"Arend Lijphart, niederländisch-amerikanischer Politikwissenschaftler. Erste Auflage 1999, zweite 2012. Aussprache etwa „Leip-hart“.",
 "v2-c10":"Winfried Steffani, Parlamentarische und präsidentielle Demokratie (1979). Gelesen wurde der Aufsatz zu USA, Großbritannien und Deutschland (S. 61–104).",
 "v2-c18":"Maurice Duverger ist auch durch „Duvergers Gesetz“ bekannt: Mehrheitswahl begünstigt Zweiparteiensysteme.",
 "v2-c20":"Die Länderbeispiele stehen nicht auf der Folie, sie sind ergänzt."});

KREUZ.push(
 {id:"v2-x01", ch:2, stem:"Zu Lijpharts Landkarte der Demokratien gilt:", s:[
  ["Deutschland liegt im Feld der föderalistischen Konsensusdemokratien.", true, "Koalitionen, Verhältniswahl, Bundesrat und Verfassungsgericht streuen Macht."],
  ["Ein pluralistisches Verbändesystem ist ein Merkmal der Konsensusdemokratie.", false, "Es steht auf der Seite der <b>Mehrheits</b>demokratie. Zur Konsensusdemokratie gehört der Korporatismus."],
  ["Lijphart untersucht 36 Demokratien anhand von zehn Variablen.", true, "Je fünf Variablen bilden eine Dimension."]]},
 {id:"v2-x02", ch:2, stem:"Zum parlamentarischen Regierungssystem nach Steffani gilt:", s:[
  ["Regierungsmitglieder müssen ihr Mandat im Parlament abgeben.", false, "Amt und Mandat sind <b>vereinbar</b>. Die Inkompatibilität gehört zum präsidentiellen System."],
  ["Das Parlament kann die Regierung aus politischen Gründen abberufen.", true, "Das ist das primäre Merkmal."],
  ["Die Fraktionsdisziplin ist gering, weil jede Abgeordnete frei gewählt ist.", false, "Fraktionsdisziplin ist hier <b>typisch</b>, weil die Regierung eine stabile Mehrheit braucht."]]},
 {id:"v2-x03", ch:2, stem:"Zu den Mischformen gilt:", s:[
  ["Im premier-präsidentiellen System liegt die Macht überwiegend beim Präsidenten.", false, "Sie liegt überwiegend beim <b>Parlament</b>. Beim präsidentiell-parlamentarischen Typ ist es der Präsident."],
  ["Frankreich ist das Fallbeispiel für Semi-Präsidentialismus.", true, "Der Präsident muss mit einem Premier koexistieren, der vom Parlament abhängt."],
  ["Steffani führt den Semi-Präsidentialismus als dritten Grundtyp ein.", false, "Das tut <b>Duverger</b>. Steffani bleibt bei zwei Grundtypen."]]},
 {id:"v2-x04", ch:2, stem:"Zum Grundgesetz gilt:", s:[
  ["Es wurde 1949 als Provisorium verabschiedet.", true, "Darum heißt es nicht „Verfassung“."],
  ["Die Grundrechte binden nur Verwaltung und Gerichte, nicht den Gesetzgeber.", false, "Sie binden <b>alle drei</b> Gewalten unmittelbar (Art. 1 Abs. 3 GG)."],
  ["Die Präambel bekennt sich zur europäischen Integration.", true, "Sie spricht vom gleichberechtigten Glied in einem vereinten Europa."]]}
);
