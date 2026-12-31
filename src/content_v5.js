/* ================= Vorlesung, Sitzung 5 (26.11.): Bundesregierung, Bundestag, Bundesverfassungsgericht =================
   Kern: Folien 26.11. (29 Folien, Bildfolien 5, 8–11, 18, 20–22, 28 als Bild gelesen). Lektüre: Grotz/Schroeder (2021) Kap. 9, 10.1–10.2, 12;
   Schmidt (2022) Kap. IV, V, VII; von Beyme/Busch (2023) Kap. 8, 9.1, 11. Ereignisse nach 2021 sind Ergänzung (Bücher Stand 2021/22).
   Folien 3 und 4 wiederholen Sitzung 4. IDs v5-… nie umbenennen. */
UPLOADS.push({c:"vl", ch:5, known:true, src:"Moodle-Screenshot (27.12.)", items:[
 {k:"Folien", t:"Folien 261126", ok:true}, {k:"Lektüre", t:"Grotz/Schroeder 2021, Kap. 9 und 12 (dazu 10)", ok:true},
 {k:"Lektüre", t:"von Beyme/Busch 2023, Kap. 8 und 11", ok:true}, {k:"Lektüre", t:"Schmidt 2022, Kap. IV und VII", ok:true}], added:"2026-12-27"});
chOf(5).lit="Lektüre: Grotz/Schroeder (2021, Kap. 9, 10, 12), Schmidt (2022, Kap. IV, V, VII), von Beyme/Busch (2023, Kap. 8, 9.1, 11).";

LESSONS[5]=[
{id:"v5-1", t:"Bundesregierung: wie sie entsteht und endet", html:`
<p>Die Bundesregierung besteht aus <b>Bundeskanzler und Bundesministern</b>. Vom Volk gewählt wird sie nicht direkt, sondern vom Bundestag getragen.</p>
<h3>Entstehen</h3>
<ul><li>Der <b>Bundestag wählt den Kanzler</b>, als einziges Mitglied der Regierung.</li>
<li>Die <b>Minister</b> schlägt der Kanzler vor, der <b>Bundespräsident ernennt</b> und entlässt sie.</li></ul>
<p>Der Bundestag kann also keinen einzelnen Minister abwählen.</p>
<h3>Enden</h3>
<div class="merk"><b>Zwei Wege, leicht zu verwechseln</b><div class="mrows">
<div><span class="ml">Misstrauensvotum (Art. 67)</span><span>geht vom <b>Bundestag</b> aus. Konstruktiv heißt: Er muss gleichzeitig einen neuen Kanzler wählen.</span></div>
<div><span class="ml">Vertrauensfrage (Art. 68)</span><span>geht vom <b>Kanzler</b> aus. Bekommt er keine Mehrheit, kann der Bundespräsident auf seinen Vorschlag den Bundestag auflösen.</span></div></div></div>
<p>Beides soll verhindern, was in Weimar geschah: Regierungen stürzen, ohne dass jemand eine neue bilden kann.</p>
<h3>Drei Regierungsfunktionen</h3>
<ul><li><b>politische Führung:</b> Ziele setzen, Gesetze vorbereiten</li>
<li><b>administrative Führung:</b> die Verwaltung leiten</li>
<li><b>Außenvertretung:</b> Deutschland international vertreten</li></ul>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 252 f.</b><ul>
<li><b>Misstrauensvotum:</b> bis 2021 nur zweimal. 1972 scheiterte Barzel gegen Brandt, 1982 löste Kohl Schmidt ab.</li>
<li><b>Vertrauensfrage:</b> bis 2021 fünfmal, dreimal davon mit dem Ziel, Neuwahlen herbeizuführen (1972, 1983, 2005).</li></ul></div>
<div class="ergbox"><b>Ergänzung (nach den Büchern):</b> Im Dezember 2024 verlor Olaf Scholz die Vertrauensfrage, im Februar 2025 wurde neu gewählt. Friedrich Merz wurde im Mai 2025 als erster Kanzler erst im zweiten Wahlgang gewählt.</div>`,
check:[
 {q:"Wer wird vom Bundestag gewählt?", o:["Nur der Bundeskanzler","Das ganze Kabinett","Kanzler und Vizekanzler"], a:0, ex:"Die Minister schlägt der Kanzler vor, der Bundespräsident ernennt sie.",
  w:{1:"Über die Minister stimmt der Bundestag nicht ab.",2:"Den Vizekanzler bestimmt der Kanzler aus dem Kreis der Minister."}},
 {q:"Was ist am „konstruktiven“ Misstrauensvotum konstruktiv?", o:["Der Kanzler darf sich vorher verteidigen","Der Bundestag wählt zugleich einen Nachfolger","Der Bundespräsident muss zustimmen"], a:1, ex:"Ohne neue Mehrheit kein Sturz. Das verhindert ein Machtvakuum.",
  w:{0:"Das ist nicht der Sinn des Begriffs.",2:"Er ernennt den neuen Kanzler, hat aber kein Vetorecht."}},
 {q:"Von wem geht die Vertrauensfrage aus?", o:["Von der Opposition","Vom Bundespräsidenten","Vom Bundeskanzler"], a:2, ex:"Er kann damit seine Mehrheit disziplinieren oder den Weg zu Neuwahlen öffnen.",
  w:{0:"Die Opposition kann ein Misstrauensvotum anstoßen.",1:"Er entscheidet erst danach über die Auflösung."}}
]},
{id:"v5-2", t:"Drei Prinzipien: Wer bestimmt in der Regierung?", html:`
<p>Artikel 65 GG verteilt die Macht in der Regierung auf drei Prinzipien. Die Folie zeichnet sie als Dreieck.</p>
<div class="merk"><b>Wer entscheidet worüber?</b><div class="mrows">
<div><span class="ml">Richtlinienkompetenz</span><span><b>Kanzler</b>: Grundlinien der Politik</span></div>
<div><span class="ml">Ressortprinzip</span><span><b>einzelner Minister</b>: eigenes Ministerium, innerhalb der Richtlinien</span></div>
<div><span class="ml">Kollegialprinzip</span><span><b>ganzes Kabinett</b>: Streit zwischen Ministerien, gemeinsame Beschlüsse</span></div></div></div>
<p class="small muted">Wie in der Schule: Die Schulleitung gibt den Rahmen vor (Richtlinie), du gestaltest deinen Unterricht selbst (Ressort), über Strittiges entscheidet die Lehrerkonferenz (Kollegium).</p>
<h3>Kanzlerdemokratie? Nur zum Teil</h3>
${LIT("Grotz/Schroeder Kap. 10, von Beyme/Busch Kap. 9.1")}
<ul><li>Die Richtlinienkompetenz klingt stark. In einer <b>Koalition</b> kann der Kanzler den Partner aber kaum überstimmen.</li>
<li>Wichtiges klärt oft der <b>Koalitionsausschuss</b>, ein informelles Gremium der Partei- und Fraktionsspitzen.</li>
<li>Das Kabinett bestätigt meist nur, was vorher geklärt wurde.</li></ul>
<p>Der Kanzler ist deshalb immer auch <b>„oberster Koalitionsmanager“</b> (Grotz/Schroeder, S. 287).</p>`,
check:[
 {q:"Die Umweltministerin organisiert ihr Ministerium neu. Welches Prinzip gilt?", o:["Richtlinienkompetenz","Kollegialprinzip","Ressortprinzip"], a:2, ex:"Ihr Haus leitet sie selbstständig, solange sie die Richtlinien beachtet.",
  w:{0:"Die betrifft die Grundlinien der gesamten Politik.",1:"Das gilt für gemeinsame Beschlüsse und Streit zwischen Ministerien."}},
 {q:"Zwei Ministerien streiten über ein Gesetz. Wer entscheidet laut Art. 65 GG?", o:["Das Kabinett","Der Bundespräsident","Der Bundestagspräsident"], a:0, ex:"Das ist das Kollegialprinzip.",
  w:{1:"Er mischt sich in Regierungsstreit nicht ein.",2:"Er leitet das Parlament, nicht die Regierung."}},
 {q:"Was begrenzt die Richtlinienkompetenz im Alltag am stärksten?", o:["Der Bundesrat muss jeder Richtlinie zustimmen","Der Koalitionspartner muss mitziehen","Der Bundestag beschließt die Richtlinien"], a:1, ex:"Ohne den Partner verliert der Kanzler seine Mehrheit.",
  w:{0:"Der Bundesrat stimmt über Gesetze ab, nicht über Richtlinien.",2:"Die Richtlinien bestimmt der Kanzler."}}
]},
{id:"v5-3", t:"Koalitionen: Namen und Gründe", html:`
<p>Seit 1949 regiert in Deutschland fast immer eine <b>Koalition</b>. Nur 1957 gewann eine Partei allein die absolute Mehrheit der Sitze (CDU/CSU).</p>
<table class="kvq"><tr><th colspan="2">Koalitionen und ihre Namen</th></tr>
<tr><td><b>Große Koalition</b></td><td>CDU/CSU + SPD, auf der Folie 2005–09, 2013–21 und seit 2025</td></tr>
<tr><td><b>Schwarz-Gelb</b></td><td>CDU/CSU + FDP</td></tr>
<tr><td><b>Rot-Grün</b></td><td>SPD + Grüne (1998–2005)</td></tr>
<tr><td><b>Ampel</b></td><td>SPD + Grüne + FDP (2021–24)</td></tr>
<tr><td><b>Jamaika</b></td><td>CDU/CSU + FDP + Grüne, im Bund nie</td></tr>
<tr><td><b>Kenia</b></td><td>CDU + SPD + Grüne, z. B. Sachsen-Anhalt 2016–21</td></tr>
<tr><td><b>Rot-Rot-Grün</b></td><td>SPD + Linke + Grüne, im Bund nie</td></tr>
<tr><td><b>Brombeer</b></td><td>CDU + BSW + SPD (Thüringen)</td></tr></table>
<h3>Warum schließen sich Parteien zusammen?</h3>
<div class="merk"><b>Zwei Grundmotive</b><div class="mrows">
<div><span class="ml">Office seeking</span><span>Parteien wollen <b>Ämter</b>. Dann reicht ein möglichst kleines Bündnis, um die Posten nicht teilen zu müssen.</span></div>
<div><span class="ml">Policy seeking</span><span>Parteien wollen <b>Inhalte</b> durchsetzen. Dann zählt, wer programmatisch nah ist.</span></div></div></div>
<p><b>Decker</b> (2013) nennt weitere Erklärungen:</p>
<ul><li>Eigenheiten des Regierungssystems und der politischen Kultur</li>
<li>Regierungsfähigkeit der Koalition</li>
<li>persönliche Verträglichkeit</li>
<li>Akzeptanz bei Wählern <b>und</b> in der eigenen Partei</li>
<li>Koalitionsaussagen vor der Wahl</li></ul>
<div class="ergbox"><b>Ergänzung:</b> Die Zusammensetzung der Brombeer-Koalition steht nicht auf der Folie, nur ihr Name.</div>`,
check:[
 {q:"Eine Partei koaliert vor allem, um viele Ministerposten zu bekommen. Wie heißt das Motiv?", o:["Policy seeking","Office seeking","Vote seeking"], a:1, ex:"Office heißt Amt.",
  w:{0:"Policy meint Inhalte.",2:"Das wäre das Streben nach Wählerstimmen. Die Folie nennt es nicht."}},
 {q:"Welche Parteien bilden eine Jamaika-Koalition?", o:["SPD, Grüne und FDP","CDU/CSU, SPD und Grüne","CDU/CSU, FDP und Grüne"], a:2, ex:"Schwarz, Gelb, Grün wie die Flagge. Im Bund gab es sie noch nie.",
  w:{0:"Das ist die Ampel.",1:"Das ist Kenia."}},
 {q:"Welche Erklärung nennt Decker zusätzlich?", o:["Koalitionsaussagen vor der Wahl","Die Größe des Bundesrates","Die Dauer der Wahlperiode"], a:0, ex:"Wer vorher ein Bündnis ausschließt, verliert Glaubwürdigkeit, wenn er es doch eingeht.",
  w:{1:"Sie steht nicht auf der Liste.",2:"Auch sie wird nicht genannt."}}
]},
{id:"v5-4", t:"Regierungsformationen: minimal, übergroß, Minderheit", html:`
<p>Wie viele Parteien braucht eine Regierung? Die Folie rechnet mit 100 Sitzen. Mehrheit heißt <b>mehr als 50</b>.</p>
${fig("koalition")}
<div class="merk"><b>Zwei ähnliche Begriffe</b><div class="mrows">
<div><span class="ml">Minimal winning</span><span><b>Keine Partei ist überflüssig.</b> Steigt eine aus, ist die Mehrheit weg. Davon gibt es hier fünf: 1+2, 1+3, 1+4+5, 2+3+4, 2+3+5.</span></div>
<div><span class="ml">Minimum winning</span><span>die <b>knappste</b> Mehrheit von allen. Hier nur eine: 2+3+5 mit 52 Sitzen.</span></div></div></div>
<p>Merke: Jede minimum winning coalition ist auch minimal winning, aber nicht umgekehrt.</p>
<h3>Fünf Erscheinungsformen (Kropp u. a. 2022)</h3>
<table class="kvq"><tr><th colspan="2">Mit Beispielen der Folie</th></tr>
<tr><td><b>Einparteienregierung</b></td><td>Großbritannien, Malta</td></tr>
<tr><td><b>Minimale Gewinnkoalition</b></td><td>Deutschland, Österreich</td></tr>
<tr><td><b>Übergroße Koalition</b> (surplus)</td><td>mehr Parteien als nötig, z. B. Finnland</td></tr>
<tr><td><b>Minderheits&shy;regierung</b></td><td>Schweden, Norwegen, Spanien</td></tr>
<tr><td><b>Vielfalt</b></td><td>wechselnde Formen, z. B. Portugal</td></tr></table>
<h3>Minderheitsregierung</h3>
<ul><li>keine eigene absolute Mehrheit im Parlament</li>
<li>lebt von <b>Duldung</b> durch andere Parteien, die dafür mitreden</li>
<li>Problem: <b>Instabilität</b></li>
<li>in Nordeuropa üblich, in Deutschland die Ausnahme</li></ul>`,
check:[
 {q:"Parteien mit 40, 30 und 15 Sitzen bilden eine Koalition (100 Sitze). Was ist das?", o:["Eine übergroße Koalition","Eine minimale Gewinnkoalition","Eine Minderheitsregierung"], a:0, ex:"40 + 30 reichen schon. Die dritte Partei ist überflüssig.",
  w:{1:"Dann dürfte keine Partei verzichtbar sein.",2:"Sie haben 85 Sitze, also klar eine Mehrheit."}},
 {q:"Woran erkennt man eine minimum winning coalition?", o:["Sie besteht aus nur zwei Parteien","Sie wird von der Opposition geduldet","Sie hat die knappste mögliche Mehrheit"], a:2, ex:"Im Beispiel sind das 2+3+5 mit 52 von 100 Sitzen.",
  w:{0:"Die Zahl der Parteien ist nicht entscheidend. Im Beispiel sind es drei.",1:"Das beschreibt eine Minderheitsregierung."}},
 {q:"Welches Problem nennt die Folie bei Minderheitsregierungen?", o:["Zu viele Minister","Instabilität","Fehlende Wahlen"], a:1, ex:"Die Regierung muss für jedes Vorhaben neue Unterstützung suchen.",
  w:{0:"Die Zahl der Minister spielt keine Rolle.",2:"Auch Minderheitsregierungen gehen aus Wahlen hervor."}}
]},
{id:"v5-5", t:"Bundestag: Merkmale und Aufgaben", html:`
<p>Der <b>Bundestag</b> ist das <b>einzige direkt gewählte Bundesorgan</b>. Daher kommt seine besondere Legitimation.</p>
<h3>Die Abgeordneten</h3>
<ul><li><b>Freies Mandat</b> (Art. 38 GG): Vertreter des ganzen Volkes, an Weisungen nicht gebunden, nur dem Gewissen unterworfen. Das Gegenteil hast du beim Bundesrat gelernt: imperatives Mandat.</li>
<li><b>Indemnität:</b> keine Verfolgung wegen Abstimmungen und Reden im Parlament.</li>
<li><b>Immunität:</b> Strafverfolgung nur, wenn der Bundestag zustimmt.</li></ul>
<h3>Der „Neue Dualismus“</h3>
<div class="merk"><b>Wer steht wem gegenüber?</b><div class="mrows">
<div><span class="ml">alter Dualismus</span><span>Parlament gegen Regierung</span></div>
<div><span class="ml">neuer Dualismus</span><span>Regierung <b>und ihre Mehrheit</b> gegen die <b>Opposition</b></span></div></div></div>
<p>Deshalb kontrolliert vor allem die <b>Opposition</b>. Die Mehrheit stützt ihre eigene Regierung.</p>
<h3>Funktionen des Parlaments</h3>
<ul><li><b>Wahl:</b> Kanzler, Hälfte der Verfassungsrichter</li>
<li><b>Gesetzgebung</b></li>
<li><b>Kontrolle</b> der Regierung: Anfragen, Untersuchungsausschuss</li>
<li><b>Kommunikation:</b> öffentliche Debatte, Bindung an die Bürger</li>
<li>dazu das <b>Budgetrecht</b>: Der Bundestag beschließt den Haushalt</li></ul>
<h3>Patzelts Typologie (Folie 18)</h3>
<p>Werner <b>Patzelt</b> ordnet Parlamentsfunktionen danach, <b>auf wen</b> sie sich beziehen:</p>
<ul><li>auf die <b>Repräsentierten</b>: vernetzen, auf Bürger reagieren, darstellen</li>
<li>auf die <b>Regierung</b>: kontrollieren, Gesetze geben, wählen</li>
<li>auf das <b>Parlament selbst</b>: sich organisieren und erneuern</li></ul>
<p>Prägend für ein <b>parlamentarisches</b> System ist nur eine Aufgabe: die <b>Kreationsfunktion</b>, also die Regierung hervorzubringen.</p>`,
check:[
 {q:"Was beschreibt der „Neue Dualismus“?", o:["Der Bundestag gegen den Bundesrat","Regierung und Mehrheit gegen Opposition","Der Bundeskanzler gegen den Bundespräsidenten"], a:1, ex:"In parlamentarischen Systemen gehören Regierung und Parlamentsmehrheit zusammen.",
  w:{0:"Das betrifft den Föderalismus.",2:"Das ist die geteilte Exekutive aus Sitzung 4."}},
 {q:"Was schützt die Indemnität?", o:["Reden und Abstimmungen im Parlament","Das Einkommen der Abgeordneten","Den Sitz bis zur nächsten Wahl"], a:0, ex:"Für das, was sie im Parlament sagen oder wie sie abstimmen, werden Abgeordnete nicht verfolgt.",
  w:{1:"Das regeln die Diäten.",2:"Der Sitz ist nicht durch Indemnität geschützt."}},
 {q:"Welche Funktion macht laut Patzelt ein System parlamentarisch?", o:["Die Selbstorganisation","Die Gesetzgebung","Die Kreation der Regierung"], a:2, ex:"Gesetze machen auch Parlamente in präsidentiellen Systemen, die Regierung bringen sie dort nicht hervor.",
  w:{0:"Sich zu organisieren, muss jedes Parlament leisten.",1:"Das tun Parlamente in allen Demokratien."}}
]},
{id:"v5-6", t:"Arbeitsteilung: Fraktionen, Ausschüsse, Plenum", html:`
<p>Im Fernsehen ist der Plenarsaal oft halb leer. Das liegt an der <b>Arbeitsteilung</b>: Die Detailarbeit läuft in Ausschüssen und Fraktionen.</p>
<table class="kvq"><tr><th colspan="2">Wer macht was?</th></tr>
<tr><td><b>Plenum</b></td><td>alle Abgeordneten: öffentliche Debatte und Abstimmung</td></tr>
<tr><td><b>Fraktionen</b></td><td>Abgeordnete einer Partei: gemeinsame Linie festlegen</td></tr>
<tr><td><b>Ständige Ausschüsse</b></td><td>Fachleute aller Fraktionen: Gesetze im Detail beraten</td></tr>
<tr><td><b>Untersuchungs&shy;ausschuss</b></td><td>Missstände aufklären, ein Viertel der Abgeordneten kann ihn verlangen</td></tr>
<tr><td><b>Enquete-Kommission</b></td><td>große Zukunftsthemen, auch mit Experten von außen</td></tr>
<tr><td><b>Petitionsausschuss</b></td><td>Bitten und Beschwerden von Bürgern</td></tr>
<tr><td><b>Präsidium und Ältestenrat</b></td><td>Sitzungen leiten, Tagesordnung planen</td></tr>
<tr><td><b>Vermittlungs&shy;ausschuss</b></td><td>Kompromiss mit dem Bundesrat (Sitzung 4)</td></tr></table>
<h3>Fraktionenparlament</h3>
<p>Entscheidend sind die <b>Fraktionen</b>, nicht einzelne Abgeordnete. Im <b>21. Bundestag</b> sitzen 630 Abgeordnete: CDU/CSU 208, AfD 151, SPD 120, Grüne 85, Linke 64, dazu 2 ohne Fraktion.</p>
<p>Rechne nach: CDU/CSU + SPD = 328. Die Mehrheit liegt bei 316.</p>
<h3>Rede- oder Arbeitsparlament?</h3>
<div class="merk"><b>Zwei Modelle</b><div class="mrows">
<div><span class="ml">Redeparlament</span><span>Schwerpunkt <b>Plenum</b>: öffentlicher Streit, z. B. britisches Unterhaus</span></div>
<div><span class="ml">Arbeitsparlament</span><span>Schwerpunkt <b>Ausschüsse</b>: Detailarbeit an Gesetzen, z. B. US-Kongress</span></div></div></div>
<div class="litbox"><b>Lektüre:</b> Der Bundestag ist eine Mischform. Steffani nennt ihn <b>„arbeitendes Redeparlament“</b> (Grotz/Schroeder, S. 237). Schmidt (S. 56) meint, das Arbeitsparlament überwiegt.</div>
<div class="ergbox"><b>Ergänzung:</b> Unterhaus und Kongress sind die üblichen Beispiele, sie stehen nicht auf der Folie.</div>`,
check:[
 {q:"Wo wird ein Gesetz im Detail bearbeitet?", o:["Im Plenum","Im Ältestenrat","Im Fachausschuss"], a:2, ex:"Danach empfiehlt der Ausschuss dem Plenum einen Beschluss.",
  w:{0:"Dort wird vor allem öffentlich debattiert und abgestimmt.",1:"Er plant Termine und Tagesordnung."}},
 {q:"Was kennzeichnet ein Redeparlament?", o:["Der Schwerpunkt liegt auf der Debatte im Plenum","Der Schwerpunkt liegt auf den Fachausschüssen","Der Schwerpunkt liegt auf der Verwaltung"], a:0, ex:"Es geht darum, vor der Öffentlichkeit Alternativen zu zeigen.",
  w:{1:"Das ist das Arbeitsparlament.",2:"Sie unterstützt das Parlament nur."}},
 {q:"Warum kann auch die Opposition einen Untersuchungsausschuss durchsetzen?", o:["Der Bundespräsident ordnet ihn auf Antrag an","Es genügt ein Viertel der Abgeordneten","Der Bundesrat setzt ihn für sie ein"], a:1, ex:"Das macht ihn zu einem wichtigen Kontrollmittel der Minderheit.",
  w:{0:"Damit hat er nichts zu tun.",2:"Der Bundestag setzt ihn selbst ein."}}
]},
{id:"v5-7", t:"Wie ein Bundesgesetz entsteht", html:`
<p>Folie 22 zeigt den Weg eines Gesetzes. So kannst du ihn dir merken:</p>
<ol><li><b>Initiative:</b> Einen Entwurf einbringen können <b>Bundesregierung, Bundestag oder Bundesrat</b>.</li>
<li><b>Erste Lesung</b> im Bundestag, dann Überweisung an die <b>Ausschüsse</b>.</li>
<li><b>Ausschuss:</b> Der <b>federführende</b> Ausschuss erarbeitet die Beschlussempfehlung, <b>mitberatende</b> geben Stellungnahmen ab.</li>
<li><b>Zweite und dritte Lesung</b> mit Abstimmung.</li>
<li><b>Bundesrat:</b> stimmt zu, legt Einspruch ein oder ruft den Vermittlungsausschuss an (Sitzung 4).</li>
<li><b>Bundesregierung</b> zeichnet gegen, <b>Bundespräsident</b> fertigt aus.</li>
<li><b>Verkündung</b> im Bundesgesetzblatt.</li></ol>
<div class="merk"><b>Eselsbrücke</b><div class="mrows"><div><span class="ml">I-L-A-L-B-U-V</span><span>Initiative, Lesung, Ausschuss, Lesungen, Bundesrat, Unterschrift, Verkündung</span></div></div></div>
<h3>Wer hat das Sagen?</h3>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 253–255</b><ul>
<li>Von den verabschiedeten Gesetzen stammen <b>68 bis 90 %</b> von der <b>Bundesregierung</b>. Die Ministerien haben die Fachleute.</li>
<li>Entwürfe der <b>Opposition</b> scheitern fast immer. Sie zeigen vor allem, was sie anders machen würde.</li></ul></div>
<p>Schmidt (S. 53) betont die andere Seite: Oft stimmt die Opposition trotzdem zu. Das nennt man <b>kooperativen Parlamentarismus</b>.</p>`,
check:[
 {q:"Wer darf im Bund ein Gesetz einbringen?", o:["Bundesregierung, Bundestag und Bundesrat","Nur die Bundesregierung","Jede Partei, auch ohne Sitze im Bundestag"], a:0, ex:"Am häufigsten nutzt es die Bundesregierung.",
  w:{1:"Sie bringt die meisten Entwürfe ein, aber nicht als Einzige.",2:"Nötig ist eine Fraktion oder mindestens 5 % der Abgeordneten."}},
 {q:"Was macht der federführende Ausschuss?", o:["Er beschließt das Gesetz endgültig","Er vermittelt mit dem Bundesrat","Er erarbeitet die Beschlussempfehlung"], a:2, ex:"Mitberatende Ausschüsse liefern Stellungnahmen dazu.",
  w:{0:"Beschließen kann nur das Plenum.",1:"Das macht der Vermittlungsausschuss."}},
 {q:"Warum stammen die meisten Gesetze von der Regierung?", o:["Der Bundestag darf selbst keine Entwürfe einbringen","Sie hat die Fachleute und die Mehrheit","Der Bundesrat lehnt andere Entwürfe grundsätzlich ab"], a:1, ex:"Das passt zum parlamentarischen System: Regierung und Mehrheit bilden eine Einheit.",
  w:{0:"Doch, er hat das Initiativrecht.",2:"Eine solche Regel gibt es nicht."}}
]},
{id:"v5-8", t:"Der Blick nach Europa: Regierungen und Parlamente", html:`
<p>Die Folien 16 und 23 vergleichen die EU-Staaten und Großbritannien (Stand 2018). Du musst die Tabelle nicht auswendig können. Wichtig ist, wo <b>Deutschland auffällt</b>.</p>
<h3>Regierung</h3>
<table class="kvq"><tr><th>Frage</th><th>Befund</th></tr>
<tr><td><b>Wer bestimmt den Regierungschef?</b></td><td>Meist ernennt ihn das Staatsoberhaupt (20 Staaten). Dass ihn das <b>Parlament wählt</b>, wie in Deutschland, ist seltener (6).</td></tr>
<tr><td><b>Ist das Misstrauensvotum konstruktiv?</b></td><td>Nur in 6 Staaten: Deutschland, Belgien, Spanien, Ungarn, Polen, Slowenien. Üblich ist das einfache (14).</td></tr>
<tr><td><b>Hat der Regierungschef Richtlinien&shy;kompetenz?</b></td><td>In Deutschland ja. Anderswo ist er teils nur Erster unter Gleichen, <b>primus inter pares</b> (z. B. Österreich, Niederlande).</td></tr>
<tr><td><b>Dürfen Minister Abgeordnete sein?</b></td><td>Meist ja. In Großbritannien, Irland und Malta <b>müssen</b> sie es, in Frankreich dürfen sie es <b>nicht</b>.</td></tr></table>
<h3>Parlament</h3>
<table class="kvq"><tr><th>Frage</th><th>Befund</th></tr>
<tr><td><b>Eine oder zwei Kammern?</b></td><td>15 Staaten haben eine, 13 haben zwei.</td></tr>
<tr><td><b>Wie stark ist die zweite?</b></td><td>Meist schwach. Gleichberechtigt nur in Italien und Rumänien, <b>stark in Deutschland</b>.</td></tr>
<tr><td><b>Welches Wahlsystem?</b></td><td>Meist Verhältniswahl. Mehrheitswahl nur in Großbritannien und Frankreich.</td></tr>
<tr><td><b>Welche Sperrklausel?</b></td><td>Am häufigsten 5 %, wie in Deutschland.</td></tr>
<tr><td><b>Wie lange dauert die Wahlperiode?</b></td><td>Meist vier Jahre, in 9 Staaten fünf.</td></tr></table>
<p><b>Für den Essay:</b> Deutschland verbindet einen gut geschützten Kanzler (konstruktives Misstrauensvotum) mit einer starken Länderkammer. Das passt zu Lijpharts Konsensdemokratie.</p>
<div class="ergbox"><b>Hinweis:</b> Der Bundesrat zählt hier als „zweite Kammer“. In Sitzung 4 hieß es, er sei keine <b>echte</b> zweite Parlamentskammer. Beides ist vereinbar: Er wirkt wie eine, besteht aber aus Regierungen.</div>`,
check:[
 {q:"Was ist in Europa die häufigste Form des Misstrauensvotums?", o:["Das konstruktive","Das einfache","Gar keines"], a:1, ex:"14 von 28 Staaten. Dort kann das Parlament stürzen, ohne einen Nachfolger zu wählen.",
  w:{0:"Das haben nur sechs Staaten, darunter Deutschland.",2:"Ohne formelles Verfahren sind nur zwei Staaten aufgeführt."}},
 {q:"Welche Aussage zu Ministern in Großbritannien stimmt?", o:["Sie dürfen kein Mandat haben","Ihr Mandat ruht während der Amtszeit","Sie müssen dem Parlament angehören"], a:2, ex:"Ebenso in Irland und Malta.",
  w:{0:"Das gilt für Frankreich.",1:"Das gilt zum Beispiel für Schweden."}},
 {q:"Wie stuft die Folie die zweite Kammer in Deutschland ein?", o:["Stark","Schwach","Gleichberechtigt"], a:0, ex:"Der Bundesrat hat bei Zustimmungsgesetzen ein absolutes Veto.",
  w:{1:"Das gilt für die meisten anderen, etwa Österreich.",2:"Das gilt für Italien und Rumänien."}}
]},
{id:"v5-9", t:"Bundesverfassungsgericht: Aufbau und Richter", html:`
<p>Das <b>Bundesverfassungsgericht</b> (BVerfG) in Karlsruhe arbeitet seit dem <b>7. September 1951</b>. Es wacht darüber, dass das Grundgesetz <b>Vorrang</b> hat. Auf der Folie heißt es: Verfassungsgerichtsbarkeit ist eher <b>Ausnahme als Regel</b>.</p>
<h3>Zwei Modelle</h3>
<div class="merk"><b>Wer prüft die Verfassung?</b><div class="mrows">
<div><span class="ml">Trennungsmodell</span><span>ein <b>eigenes</b> Verfassungsgericht neben den anderen Gerichten: Deutschland</span></div>
<div><span class="ml">Einheitsmodell</span><span>ein <b>oberstes Gericht für alles</b>: Supreme Court der USA</span></div></div></div>
<h3>Zwei Senate mit je acht Richtern</h3>
<div class="merk"><b>Wer ist zuständig?</b><div class="mrows">
<div><span class="ml">Erster Senat</span><span>Normenkontrolle, Verfassungsbeschwerden („Grundrechtssenat“)</span></div>
<div><span class="ml">Zweiter Senat</span><span>Organstreit, Bund-Länder-Streit, Parteiverbot, Wahlprüfung („Staatsrechtssenat“)</span></div></div></div>
<h3>Die Wahl der Richter</h3>
<ul><li><b>Bundestag</b> und <b>Bundesrat</b> wählen je die Hälfte.</li>
<li>Nötig ist jeweils eine <b>Zweidrittelmehrheit</b>. Das zwingt zu Kandidaten, die auch andere Parteien akzeptieren.</li>
<li>Amtszeit <b>12 Jahre</b>, <b>keine</b> Wiederwahl. So muss niemand auf eine zweite Wahl schielen.</li></ul>
<p><b>Böckenförde</b> (1976) nennt das Grundgesetz eine verbindliche <b>„Rahmenordnung“</b>: Es setzt der Politik Grenzen, schreibt ihr aber nicht jede Entscheidung vor.</p>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 329</b> Der Sitz weit weg vom Regierungssitz ist gewollt. Er soll die Trennung von Recht und Politik zeigen.</div>`,
check:[
 {q:"Was bedeutet „Trennungsmodell“?", o:["Erster und Zweiter Senat dürfen sich nicht absprechen","Ein eigenes Verfassungsgericht steht neben den übrigen Gerichten","Richter und Politiker dürfen keinen Kontakt haben"], a:1, ex:"Im Einheitsmodell der USA entscheidet der Supreme Court dagegen über alle Rechtsfragen.",
  w:{0:"Es geht um den Aufbau der Gerichte, nicht um die Senate.",2:"Das meint der Begriff nicht."}},
 {q:"Warum dürfen Verfassungsrichter nicht wiedergewählt werden?", o:["Damit sie unabhängig entscheiden","Damit jedes Land einmal vertreten ist","Damit das Gericht kleiner wird"], a:0, ex:"Wer nicht wiedergewählt werden kann, muss niemandem gefallen.",
  w:{1:"Eine solche Länderregel gibt es nicht.",2:"Die Zahl von 16 bleibt gleich."}},
 {q:"Wer wählt die Richter?", o:["Der Bundespräsident auf Vorschlag des Kanzlers","Die Bundesversammlung mit einfacher Mehrheit","Bundestag und Bundesrat je zur Hälfte"], a:2, ex:"Jeweils mit Zweidrittelmehrheit.",
  w:{0:"Er ernennt sie nach der Wahl nur noch.",1:"Sie wählt ausschließlich den Bundespräsidenten."}}
]},
{id:"v5-10", t:"Fünf Wege nach Karlsruhe", html:`
<p>Das Gericht wird <b>nie von sich aus</b> tätig. Jemand muss es anrufen. Die Folie nennt fünf Verfahrensarten.</p>
<table class="kvq"><tr><th colspan="2">Verfahren und typischer Fall</th></tr>
<tr><td><b>1. Organstreit</b></td><td>Verfassungsorgane streiten über ihre Rechte, z. B. eine Fraktion gegen die Regierung.</td></tr>
<tr><td><b>2. Verfassungs&shy;beschwerde</b></td><td><b>Jeder</b> kann klagen, der sich durch den Staat in Grundrechten verletzt sieht.</td></tr>
<tr><td><b>3a. Abstrakte Normenkontrolle</b></td><td>Politiker lassen ein Gesetz prüfen, <b>ohne</b> dass es einen Gerichtsfall gibt.</td></tr>
<tr><td><b>3b. Konkrete Normenkontrolle</b></td><td>Ein <b>Gericht</b> legt ein Gesetz vor, auf das es in einem laufenden Fall ankommt.</td></tr>
<tr><td><b>4. Parteiverbot</b></td><td>Eine Partei bekämpft die freiheitliche demokratische Grundordnung.</td></tr>
<tr><td><b>5. Wahlprüfung</b></td><td>Beschwerde gegen Entscheidungen zur Gültigkeit einer Wahl.</td></tr></table>
<div class="merk"><b>Eselsbrücke Normenkontrolle</b><div class="mrows">
<div><span class="ml">konkret</span><span>Es gibt einen <b>konkreten</b> Fall vor Gericht.</span></div>
<div><span class="ml">abstrakt</span><span>Es geht nur um das Gesetz selbst.</span></div></div></div>
<p>Das Parteiverbot gehört zur <b>wehrhaften Demokratie</b>. Die Folie nennt es eine Ausnahme, die es in den USA so nicht gibt.</p>
<div class="litbox"><b>Lektüre: Grotz/Schroeder, S. 330–334</b><ul>
<li>Verfassungsbeschwerden machen rund <b>96,5 %</b> aller Verfahren aus. Erfolg haben nur etwa <b>2,3 %</b>.</li>
<li>Die abstrakte Normenkontrolle können Bundesregierung, eine Landesregierung oder <b>ein Viertel des Bundestags</b> beantragen. Damit ist sie eine Waffe der Opposition.</li>
<li>Verboten wurden bisher zwei Parteien: <b>SRP 1952</b> und <b>KPD 1956</b>. Die NPD wurde 2017 nicht verboten: verfassungsfeindlich, aber zu bedeutungslos.</li></ul></div>
<div class="ergbox"><b>Nicht verwirren lassen:</b> Die Bücher nennen für die Verfahren Art. 93 GG, die Folie <b>Art. 94</b>. Ende 2024 wurde das Grundgesetz geändert, um das Gericht besser zu schützen. Dabei haben sich die Artikel verschoben. Es gilt die Folie.</div>`,
check:[
 {q:"Ein Richter hält ein Gesetz, das er anwenden muss, für verfassungswidrig. Welches Verfahren passt?", o:["Konkrete Normenkontrolle","Abstrakte Normenkontrolle","Organstreit"], a:0, ex:"Es gibt einen konkreten Fall, und das Gericht legt vor.",
  w:{1:"Dann gäbe es keinen laufenden Gerichtsfall.",2:"Dort streiten Verfassungsorgane miteinander."}},
 {q:"Eine Schülerin fühlt sich durch ein staatliches Verbot in ihrer Religionsfreiheit verletzt. Welchen Weg nach Karlsruhe hat sie?", o:["Den Organstreit","Die abstrakte Normenkontrolle","Die Verfassungsbeschwerde"], a:2, ex:"Sie steht jedem offen, in der Regel erst nach dem Weg durch die anderen Gerichte.",
  w:{0:"Der ist Verfassungsorganen und ihren Teilen vorbehalten.",1:"Die können nur Regierungen und ein Viertel des Bundestags beantragen."}},
 {q:"Warum wurde die NPD 2017 nicht verboten?", o:["Das Gericht war dafür nicht zuständig","Sie war zu schwach, um ihre Ziele zu erreichen","Ihre Ziele waren mit dem Grundgesetz vereinbar"], a:1, ex:"Verfassungsfeindliche Ziele allein reichen dem Gericht nicht.",
  w:{0:"Nur das Bundesverfassungsgericht kann Parteien verbieten.",2:"Es nannte sie ausdrücklich verfassungsfeindlich."}}
]},
{id:"v5-11", t:"Hüter der Verfassung oder Nebenregierung?", html:`
<p>${LIT("Grotz/Schroeder Kap. 12, Schmidt Kap. VII")} Das ist die typische Streitfrage zum Verfassungsgericht: Schützt es die Demokratie, oder regiert es mit?</p>
<p>Schmidt spricht vom <b>„Regieren mit Richtern“</b>. Oberste Quelle der Legitimation sei in Deutschland die <b>Verfassungssouveränität</b>, nicht die Souveränität des Parlaments wie in Großbritannien.</p>
<div class="merk"><b>Zwei Gefahren</b><div class="mrows">
<div><span class="ml">Politisierung</span><span>Das Gericht wirkt parteiisch und verliert Vertrauen.</span></div>
<div><span class="ml">Justizialisierung</span><span>Das Gericht engt die Politik zu stark ein.</span></div></div></div>
<p><b>Spricht für „Hüter“</b></p>
<ul><li>wird nur auf Antrag tätig</li><li>schützt Grundrechte und Minderheiten</li><li>Zweidrittelwahl sorgt für gemäßigte Richter</li><li>hohes Vertrauen in der Bevölkerung</li></ul>
<p><b>Spricht für „Mitregent“</b></p>
<ul><li>kann Gesetze für nichtig erklären und Fristen setzen</li><li>Opposition trägt politischen Streit nach Karlsruhe</li><li>Regierungen schreiben Gesetze schon vorher „verfassungsgerichtsfest“</li><li>Richter sind nicht direkt gewählt</li></ul>
<h3>Beispiele für den Essay</h3>
<ul><li><b>Volkszählungsurteil 1983:</b> Aus den Grundrechten leitet das Gericht den Datenschutz ab.</li>
<li><b>Kruzifix-Beschluss 1995:</b> Die Pflicht zum Kreuz im Klassenzimmer verletzt die Religionsfreiheit. Es gab große Proteste.</li>
<li><b>Klimabeschluss 2021:</b> Der Gesetzgeber darf Lasten nicht einfach auf die Jüngeren verschieben.</li></ul>
<p><b>Fazit bei Grotz/Schroeder:</b> Das Gericht hat die Balance meist gehalten, auch durch <b>richterliche Zurückhaltung</b> (judicial self-restraint). Ein zersplittertes Parteiensystem kann die Richterwahl aber schwieriger machen.</p>`,
check:[
 {q:"Was meint „Justizialisierung“?", o:["Richter werden nach Parteibuch ausgewählt","Die Politik beachtet Urteile nicht mehr","Das Gericht engt die Politik zu stark ein"], a:2, ex:"Dann entscheiden Richter, was eigentlich das Parlament entscheiden sollte.",
  w:{0:"Das wäre Politisierung.",1:"Das ist eher das Gegenteil."}},
 {q:"Warum wirkt das Gericht, auch wenn niemand klagt?", o:["Regierungen achten schon beim Entwurf auf mögliche Urteile","Es prüft jedes Gesetz automatisch vor der Verkündung","Es berät den Bundestag in allen Ausschüssen"], a:0, ex:"Gesetze sollen „verfassungsgerichtsfest“ sein. Das ist eine Wirkung im Voraus.",
  w:{1:"Es wird nur auf Antrag tätig.",2:"Eine solche Beratung gibt es nicht."}},
 {q:"Welches Argument spricht für die Rolle als „Hüter“?", o:["Es kann dem Gesetzgeber Fristen setzen","Es wird nur auf Antrag tätig","Seine Richter sind nicht direkt gewählt"], a:1, ex:"Es kann sich seine Themen nicht selbst aussuchen.",
  w:{0:"Das spricht eher für einen Mitregenten.",2:"Auch das wird eher kritisch eingewandt."}}
]}
];

CARDS[5]=[
 {id:"v5-c01", f:"Wie entsteht die Bundesregierung?", b:"1. Der Bundestag wählt den Kanzler\n2. Der Kanzler schlägt die Minister vor\n3. Der Bundespräsident ernennt sie"},
 {id:"v5-c02", f:"Was ist das konstruktive Misstrauensvotum (Art. 67 GG)?", b:"Der Bundestag kann den Kanzler **nur stürzen, wenn er zugleich einen Nachfolger wählt**. So gibt es keine Regierungslücke wie in Weimar.\nBeispiel im Text: Kohl löst Schmidt ab (1982)"},
 {id:"v5-c03", f:"Was ist die Vertrauensfrage (Art. 68 GG)?", b:"Der **Kanzler fragt** den Bundestag, ob er noch hinter ihm steht. Das diszipliniert die eigene Mehrheit. Verliert er, kann der Bundespräsident den **Bundestag auflösen**.\nBeispiel: Scholz verlor sie im Dezember 2024, im Februar 2025 wurde neu gewählt."},
 {id:"v5-c04", f:"Drei Funktionen der Regierung", b:"1. Politische Führung\n2. Administrative Führung\n3. Außenvertretung"},
 {id:"v5-c05", f:"Drei Prinzipien der Bundesregierung (Art. 65 GG)", b:"1. Richtlinienkompetenz: Der Kanzler gibt die Grundlinien vor\n2. Ressortprinzip: Jeder Minister leitet sein Haus selbst\n3. Kollegialprinzip: Bei Streit entscheidet das Kabinett"},
 {id:"v5-c06", f:"Warum kann der Kanzler nicht einfach durchregieren?", b:"Er braucht seinen **Koalitionspartner**. Wichtiges klärt der **Koalitionsausschuss**, der Kanzler ist „oberster Koalitionsmanager“."},
 {id:"v5-c07", f:"Office seeking und Policy seeking", b:"Office seeking: Parteien wollen Ämter.\nPolicy seeking: Parteien wollen Inhalte durchsetzen.\nBeispiel: Streit um Ministerposten (office), Einigung auf ein Klimagesetz (policy)"},
 {id:"v5-c08", f:"Koalitionen: vier der weiteren Gründe, die Decker nennt", b:"1. Regierungsfähigkeit\n2. Persönliche Verträglichkeit\n3. Akzeptanz bei Wählern und Partei\n4. Koalitionsaussagen vor der Wahl"},
 {id:"v5-c09", f:"Ampel, Jamaika, Kenia", b:"Ampel: SPD, Grüne, FDP\nJamaika: CDU/CSU, FDP, Grüne\nKenia: CDU, SPD, Grüne"},
 {id:"v5-c10", f:"Minimal winning und minimum winning", b:"Minimal winning: Keine Partei ist überflüssig.\nMinimum winning: Es ist die knappste mögliche Mehrheit.\nBeispiel im Text: 2+3+5 mit 52 von 100 Sitzen (minimum winning)"},
 {id:"v5-c11", f:"Was ist eine übergroße Koalition?", b:"Sie hat **mehr Parteien, als für die Mehrheit nötig** wären (surplus coalition). Eher die Ausnahme.\nBeispiel im Text: Finnland"},
 {id:"v5-c12", f:"Was ist eine Minderheitsregierung?", b:"Sie hat **keine eigene Mehrheit** und wird von anderen Parteien **geduldet**. Der Preis ist Instabilität.\nBeispiel im Text: Schweden, Norwegen"},
 {id:"v5-c13", f:"Was heißt freies Mandat (Art. 38 GG)?", b:"Abgeordnete sind **nicht an Weisungen gebunden**, nur an ihr Gewissen. Gegenteil: imperatives Mandat im Bundesrat.\nBeispiel: Eine Abgeordnete darf gegen ihre Fraktion stimmen, ein Land im Bundesrat stimmt nach Weisung."},
 {id:"v5-c14", f:"Immunität und Indemnität", b:"Immunität: Strafverfolgung nur, wenn der Bundestag zustimmt\nIndemnität: keine Verfolgung wegen Reden und Abstimmungen im Bundestag\nBeispiel: Ladendiebstahl (Immunität muss aufgehoben werden), scharfe Rede im Plenum (Indemnität)"},
 {id:"v5-c15", f:"Was meint „neuer Dualismus“?", b:"Nicht mehr Parlament gegen Regierung, sondern **Regierung und Mehrheit gegen die Opposition**. Kontrolle ist darum vor allem Sache der Opposition."},
 {id:"v5-c16", f:"Vier Hauptfunktionen des Bundestages", b:"1. Wahl, etwa des Kanzlers\n2. Gesetzgebung\n3. Kontrolle der Regierung\n4. Kommunikation mit den Bürgern"},
 {id:"v5-c17", f:"Patzelt: Auf wen beziehen sich Parlamentsfunktionen?", b:"1. Auf die Repräsentierten\n2. Auf die Regierung\n3. Auf das Parlament selbst"},
 {id:"v5-c18", f:"Was ist die Kreationsfunktion?", b:"Das Parlament **bringt die Regierung hervor**. Das prägt nach Patzelt das parlamentarische System.\nBeispiel: Der Bundestag wählt den Bundeskanzler."},
 {id:"v5-c19", f:"Redeparlament und Arbeitsparlament", b:"Redeparlament: Debatte im Plenum\nArbeitsparlament: Detailarbeit in Ausschüssen\nBeispiel im Text: Der Bundestag ist beides, ein „arbeitendes Redeparlament“ (Steffani)"},
 {id:"v5-c20", f:"Untersuchungsausschuss und Enquete-Kommission", b:"Untersuchungsausschuss: klärt Missstände auf, blickt zurück\nEnquete-Kommission: berät Zukunftsfragen mit Experten, blickt nach vorn\nBeispiel: Skandal um Steuergeld (Untersuchung), Umgang mit KI (Enquete)"},
 {id:"v5-c21", f:"Sieben Schritte zum Bundesgesetz", b:"1. Initiative\n2. Erste Lesung\n3. Ausschuss\n4. Zweite und dritte Lesung\n5. Bundesrat\n6. Unterschrift\n7. Verkündung\nBeispiel: Vom Vorschlag der Regierung bis zum Bundesgesetzblatt."},
 {id:"v5-c22", f:"Drei Organe mit Initiativrecht", b:"1. Bundesregierung\n2. Bundestag\n3. Bundesrat"},
 {id:"v5-c23", f:"Federführender und mitberatender Ausschuss", b:"Federführend: berät im Detail und empfiehlt einen Beschluss\nMitberatend: gibt eine Stellungnahme ab"},
 {id:"v5-c24", f:"Was ist an der deutschen Regierung im EU-Vergleich besonders?", b:"1. Das Parlament wählt den Regierungschef (nur 6 Staaten)\n2. Sturz nur mit Nachfolger (nur 6 Staaten)"},
 {id:"v5-c25", f:"Was heißt „primus inter pares“?", b:"**„Erster unter Gleichen“**: ein Regierungschef ohne Richtlinienkompetenz.\nBeispiel im Text: Österreich, Niederlande"},
 {id:"v5-c26", f:"Trennungsmodell und Einheitsmodell", b:"Trennungsmodell: eigenes Gericht nur für die Verfassung\nEinheitsmodell: ein oberstes Gericht für alles\nBeispiel im Text: Deutschland (Trennung), Supreme Court der USA (Einheit)"},
 {id:"v5-c27", f:"Erster und Zweiter Senat des Verfassungsgerichts", b:"Erster: Normenkontrolle, Verfassungsbeschwerden\nZweiter: Organstreit, Bund-Länder-Streit, Parteiverbot, Wahlprüfung"},
 {id:"v5-c28", f:"Wie werden Verfassungsrichter gewählt?", b:"Je zur Hälfte von **Bundestag und Bundesrat**, mit **Zweidrittelmehrheit**, für **12 Jahre** ohne Wiederwahl.\nBeispiel: Ohne Wiederwahl muss kein Richter der Politik gefallen."},
 {id:"v5-c29", f:"Die fünf Verfahrensarten in Karlsruhe", b:"1. Organstreit\n2. Verfassungsbeschwerde\n3. Normenkontrolle (abstrakt und konkret)\n4. Parteiverbot\n5. Wahlprüfung"},
 {id:"v5-c30", f:"Abstrakte und konkrete Normenkontrolle", b:"Abstrakt: Politiker lassen ein Gesetz prüfen, ganz ohne Gerichtsfall.\nKonkret: Ein Richter stoppt sein Verfahren und fragt in Karlsruhe nach.\nBeispiel: Eine Landesregierung klagt gegen ein Bundesgesetz (abstrakt)."},
 {id:"v5-c31", f:"Organstreit und Verfassungsbeschwerde", b:"Organstreit: Verfassungsorgane streiten über ihre Rechte.\nVerfassungsbeschwerde: Jeder kann klagen, der seine Grundrechte verletzt sieht.\nBeispiel: Fraktion gegen Bundesregierung (Organstreit), Schülerin gegen ein Gesetz (Beschwerde)"},
 {id:"v5-c32", f:"Wer kann eine Partei verbieten, und warum geht das?", b:"Nur das **Bundesverfassungsgericht**. Dahinter steht die **wehrhafte Demokratie**: Sie schützt sich vor ihren Feinden.\nBeispiel im Text: SRP (1952), KPD (1956)"},
 {id:"v5-c33", f:"Was meint Böckenförde mit „Rahmenordnung“?", b:"Das Grundgesetz **setzt Grenzen**, schreibt aber **nicht jede Entscheidung** vor.\nBeispiel: Es verlangt einen Sozialstaat, sagt aber nicht, wie hoch das Kindergeld ist."},
 {id:"v5-c34", f:"Politisierung und Justizialisierung", b:"Politisierung: Das Gericht wirkt parteiisch.\nJustizialisierung: Das Gericht engt die Politik zu stark ein."},
 {id:"v5-c35", f:"Was meint Schmidt mit „Regieren mit Richtern“?", b:"Das Verfassungsgericht **regiert mit**: Es kann Gesetze kippen und dem Gesetzgeber Vorgaben machen.\nBeispiel: 2021 verlangte es beim Klimaschutzgesetz Ziele auch für die Zeit nach 2030."}
];
Object.assign(CARD_CTX,{
 "v5-c01":"Bundesregierung","v5-c02":"Leicht zu verwechseln","v5-c03":"Leicht zu verwechseln","v5-c04":"Bundesregierung","v5-c05":"Bundesregierung","v5-c06":"Kanzlerdemokratie","v5-c07":"Warum Koalitionen?","v5-c08":"Warum Koalitionen?","v5-c09":"Koalitionsnamen",
 "v5-c10":"Leicht zu verwechseln","v5-c11":"Regierungsformen","v5-c12":"Regierungsformen","v5-c13":"Abgeordnete","v5-c14":"Leicht zu verwechseln","v5-c15":"Bundestag","v5-c16":"Bundestag","v5-c17":"Parlamentsfunktionen","v5-c18":"Parlamentsfunktionen",
 "v5-c19":"Zwei Modelle","v5-c20":"Gremien","v5-c21":"Gesetzgebung","v5-c22":"Gesetzgebung","v5-c23":"Gesetzgebung","v5-c24":"Vergleich","v5-c25":"Vergleich","v5-c26":"Verfassungsgericht","v5-c27":"Verfassungsgericht","v5-c28":"Verfassungsgericht",
 "v5-c29":"Verfassungsgericht","v5-c30":"Leicht zu verwechseln","v5-c31":"Leicht zu verwechseln","v5-c32":"Wehrhafte Demokratie","v5-c33":"Grundgesetz","v5-c34":"Zwei Gefahren","v5-c35":"Streitfrage"});
Object.assign(CARD_INFO,{
 "v5-c03":"Nach Stand der Bücher (2021) fünfmal gestellt. Dazu kam Dezember 2024 (Scholz), danach Neuwahl im Februar 2025.",
 "v5-c16":"Die Folie nennt zusätzlich das Haushalts- bzw. Budgetrecht.",
 "v5-c10":"Alle minimal winning coalitions im Beispiel (40, 30, 15, 8, 7 Sitze): 1+2, 1+3, 1+4+5, 2+3+4, 2+3+5."});

KREUZ.push(
 {id:"v5-x01", ch:5, stem:"Zur Bundesregierung gilt:", s:[
  ["Der Bundestag kann einen einzelnen Minister abwählen.", false, "Abwählen kann er nur den <b>Kanzler</b>."],
  ["Beim Misstrauensvotum muss zugleich ein neuer Kanzler gewählt werden.", true, "Darum heißt es „konstruktiv“."],
  ["Die Vertrauensfrage stellt die Opposition.", false, "Sie wird vom <b>Bundeskanzler</b> gestellt."]]},
 {id:"v5-x02", ch:5, stem:"Zu Regierungsformationen gilt:", s:[
  ["In einer minimal winning coalition ist keine Partei überflüssig.", true, "Ohne eine der Parteien wäre die Mehrheit weg."],
  ["Jede minimal winning coalition ist zugleich minimum winning.", false, "Umgekehrt. Minimum winning ist nur die mit der <b>knappsten</b> Mehrheit."],
  ["Minderheitsregierungen sind in Nordeuropa verbreitet.", true, "In Deutschland sind sie die Ausnahme."]]},
 {id:"v5-x03", ch:5, stem:"Zum Bundestag gilt:", s:[
  ["Er ist das einzige direkt gewählte Bundesorgan.", true, "Daraus folgt seine besondere Legitimation."],
  ["Abgeordnete müssen den Weisungen ihrer Partei folgen.", false, "Sie haben ein <b>freies Mandat</b>. Fraktionsdisziplin wirkt nur politisch."],
  ["Die Regierung wird vor allem von der eigenen Mehrheit kontrolliert.", false, "Kontrolle ist im Neuen Dualismus vor allem Sache der <b>Opposition</b>."]]},
 {id:"v5-x04", ch:5, stem:"Zur Gesetzgebung gilt:", s:[
  ["Der Bundesrat darf keine Gesetzentwürfe einbringen.", false, "Er hat das Initiativrecht, neben Bundestag und Bundesregierung."],
  ["Die Detailarbeit am Gesetz findet im Fachausschuss statt.", true, "Der federführende Ausschuss erarbeitet die Beschlussempfehlung."],
  ["Die meisten verabschiedeten Gesetze gehen auf die Bundesregierung zurück.", true, "68 bis 90 % je nach Wahlperiode."]]},
 {id:"v5-x05", ch:5, stem:"Zum Bundesverfassungsgericht gilt:", s:[
  ["Es kann Gesetze von sich aus prüfen.", false, "Es wird nur auf <b>Antrag</b> tätig."],
  ["Seine Richter können einmal wiedergewählt werden.", false, "Zwölf Jahre, <b>keine</b> Wiederwahl."],
  ["Bei der konkreten Normenkontrolle legt ein Gericht ein Gesetz vor.", true, "Anlass ist ein laufender Fall."]]}
);
