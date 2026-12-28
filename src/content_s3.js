/* ================= Seminar, Block III (19.11.): Regierung und Parlament =================
   Kern (unmarkiert): Folien des Dozenten „03_regieren“ (13 Folien, auf den Folien steht 20.11.2026) und Textgrundlage
   Schuett-Wetschky (2005), Regierung, Parlament oder Parteien: Wer entscheidet, wer beschließt?, ZParl 3/2005, S. 489–507.
   Empfehlungen (EMPF, litbox): Schmidt (2016) Bundestag S. 50–64 und Exekutive S. 65–81, von Beyme (2010) S. 264–281, Decker (2018) S. 3–39.
   Referat (13 Folien) geprüft: bringt nichts über die Texte hinaus, darum nur die Leitfrage übernommen. Keine Namen von Studierenden.
   Darüber hinaus: ergbox. IDs se3-… nie umbenennen. */
UPLOADS.push({c:"se", ch:103, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten (03_regieren)", ok:true}, {k:"Referat", t:"Folien zum Referat", ok:true},
 {k:"Textgrundlage", t:"Schuett-Wetschky 2005", ok:true}, {k:"Empfehlung", t:"Von Beyme 2010", ok:true},
 {k:"Empfehlung", t:"Schmidt 2016 (Bundestag)", ok:true}, {k:"Empfehlung", t:"Schmidt 2016 (Exekutive)", ok:true}, {k:"Empfehlung", t:"Decker 2018", ok:true}], added:"2026-12-28"});
chOf(103).lit="Folien „III. Regierung und Parlament“ (19.11.). Textgrundlage: Schuett-Wetschky (2005), ZParl 3/2005, S. 489–507. Empfehlungen: von Beyme (2010), Schmidt (2016, Bundestag und Exekutive), Decker (2018). Alle als PDF im Moodle-Kurs.";

const FIG_ZENTRUM=`<svg viewBox="0 0 360 250" role="img" aria-label="Informelles Entscheidungszentrum nach Rudzio: Bundesregierung, Regierungsparteien und Regierungsfraktionen ragen hinein, Ministerialbürokratie, Oppositionsparteien und Oppositionsfraktionen bleiben außen" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <g style="stroke:var(--accent);stroke-width:1.5"><line x1="180" y1="62" x2="180" y2="92"/><line x1="98" y1="178" x2="128" y2="152"/><line x1="262" y1="178" x2="232" y2="152"/></g>
  <ellipse cx="180" cy="124" rx="88" ry="36" style="fill:var(--accent)"/>
  <g text-anchor="middle" style="fill:var(--accent-ink);font-weight:600"><text x="180" y="120" style="fill:var(--accent-ink);font-weight:600">informelles</text><text x="180" y="136" style="fill:var(--accent-ink);font-weight:600">Entscheidungszentrum</text></g>
  <g style="fill:none;stroke:var(--accent);stroke-width:1.5"><rect x="110" y="34" width="140" height="28" rx="4"/><rect x="14" y="178" width="150" height="28" rx="4"/><rect x="196" y="178" width="150" height="28" rx="4"/></g>
  <g text-anchor="middle" style="fill:var(--ink)"><text x="180" y="53">Bundesregierung</text><text x="89" y="197">Regierungsparteien</text><text x="271" y="197">Regierungsfraktionen</text></g>
  <g text-anchor="middle" style="fill:var(--muted)"><text x="180" y="20" style="fill:var(--muted);font-size:11px">außen: Ministerialbürokratie</text><text x="89" y="226" style="fill:var(--muted);font-size:11px">außen: Oppositionsparteien</text><text x="271" y="226" style="fill:var(--muted);font-size:11px">außen: Oppositionsfraktionen</text></g>
</svg><p class="small muted" style="text-align:center;margin-top:0">Vereinfacht nach Rudzio 2019, S. 247 (Folie 7)</p>`;

LESSONS[103]=[
{id:"se3-1", t:"Folien: Was heißt Regierung, was heißt regieren?", html:`
<p>„Die Regierung senkt die Stromsteuer“, steht in der Zeitung. Wer ist da gemeint? Der Kanzler und seine Minister? Die Ministerien? Oder auch der Bundestag, der das Gesetz beschließt? Schwarz beginnt genau mit dieser Unschärfe.</p>
<h3>Rückblick: Art. 20 Abs. 2 GG</h3>
<p>Alle Staatsgewalt geht vom Volk aus. Das Volk übt sie in Wahlen und Abstimmungen aus und durch <b>besondere Organe</b> für Gesetzgebung, vollziehende Gewalt und Rechtsprechung.</p>
<h3>Regierung: drei Sichtweisen</h3>
<div class="merk"><b>Von klein nach groß</b><div class="mrows">
<div><span class="ml">engste</span><span>nur das <b>Kabinett</b>. Regierung = Exekutive</span></div>
<div><span class="ml">enge</span><span>Kabinett, <b>Kanzleramt und Ministerien</b>. Regierung = ein Teil der Exekutive</span></div>
<div><span class="ml">weite</span><span>enge Sichtweise <b>und das Parlament</b>. Regierung = Government</span></div></div></div>
<h3>Regieren: die Definition von Zürn (1998)</h3>
<p>Beim Wort <b>Regieren</b> geht es nicht um eine Gruppe, sondern um eine Tätigkeit. Die Definition hat drei Teile:</p>
<ul><li><b>Was:</b> gezielt Beziehungen und Konflikte in der Gesellschaft regeln, die ein Problem darstellen</li>
<li><b>Womit:</b> mit verlässlichen, dauerhaften Regeln und Institutionen</li>
<li><b>Nicht:</b> durch unvermittelte Macht oder Gewalt</li></ul>
<div class="ergbox"><b>Ergänzung</b>In Zürns Definition kommt das Wort Staat nicht vor. Regieren können darum auch mehrere Staaten zusammen, etwa in der EU. Das hilft dir für Block V.</div>
<div class="merk"><b>Das bleibt hängen</b>Regierung ist ein Wer, Regieren ist ein Tun. Sag im Essay zuerst, welche der drei Sichtweisen du meinst.</div>`,
check:[
 {q:"Wer gehört nur in der weiten Sichtweise zur Regierung?", o:["Das Parlament","Das Kanzleramt","Die Ministerien"], a:0, ex:"Die weite Sichtweise nimmt das Parlament dazu. Im Englischen heißt das Government.",
  w:{1:"Das Kanzleramt zählt schon in der engen Sichtweise dazu.",2:"Die Ministerien zählen schon in der engen Sichtweise dazu."}},
 {q:"Was gehört nach Zürn zum Regieren?", o:["Der gezielte Einsatz von staatlicher Gewalt gegen Konfliktparteien","Konflikte mit verlässlichen, dauerhaften Regeln zu bearbeiten","Die Wahl einer Regierung durch das Parlament"], a:1, ex:"Regieren setzt auf dauerhafte Regelungen und Institutionen.",
  w:{0:"Unvermittelte Macht und Gewalt schließt die Definition gerade aus.",2:"Das beschreibt, wie eine Regierung ins Amt kommt, nicht die Tätigkeit selbst."}}
]},
{id:"se3-2", t:"Folien: Wo wird wirklich entschieden?", html:`
<p>Kurz vor Mitternacht im Kanzleramt: Parteichefs und Fraktionschefs verhandeln. Diese Runde steht in keinem Artikel des Grundgesetzes. Trotzdem weiß man am nächsten Morgen, welches Gesetz kommt.</p>
<h3>Das Modell: ein zentrales Entscheidungssystem</h3>
<p>Schwarz zeigt ein Modell von <b>Schreyer und Schwarzmeier</b>. Es erweitert Eastons Kreislauf aus Block I:</p>
<ol class="gl"><li><b>Inputs:</b> Forderungen (demands) und Unterstützung (supports) kommen aus der Gesellschaft.</li>
<li><b>Vermittlungsagenturen:</b> Parteien, Medien und Interessengruppen geben sie weiter.</li>
<li><b>ZPES:</b> Das zentrale politische Entscheidungssystem wandelt sie um. Es besteht aus <b>Parlament, Regierung und Rechtsprechung</b>.</li>
<li><b>Outputs:</b> Entscheidungen gehen hinaus und wirken über Rückkopplung zurück.</li></ol>
<p>Schwarz umkreist das ZPES. Parlament und Regierung stehen dort im <b>selben Kasten</b>, nicht als Gegner.</p>
<h3>Informelle Entscheidungszentren (Rudzio 2019)</h3>
${FIG_ZENTRUM}
<p>In das Zentrum ragen drei Gruppen hinein: <b>Bundesregierung, Regierungsparteien und Regierungsfraktionen</b>.</p>
<ul><li><b>Formen:</b> Koalitionsausschüsse und Koalitionsgespräche, Treffen der Parteivorsitzenden, Verhandlungsgruppen bei der Regierungsbildung</li>
<li><b>Funktionen:</b> faktisch verbindlich über strittige zentrale Fragen entscheiden, Konflikte im Regierungslager beilegen, Regierung bilden und Gesetzgebungsprogramm festlegen</li>
<li><b>Anforderungen:</b> politische und sachliche Information, Entscheidungsfähigkeit, Durchsetzungspotenzial</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Informell heißt nicht unwichtig. Es heißt: Die Runde hat faktisch Gewicht, aber kein Recht, selbst ein Gesetz zu beschließen.</div>`,
check:[
 {q:"Woraus besteht das ZPES im Modell auf Folie 4?", o:["Parteien, Medien und Interessengruppen","Parlament, Regierung und Rechtsprechung","Kabinett, Kanzleramt und Ministerien"], a:1, ex:"Diese drei wandeln Inputs in Outputs um.",
  w:{0:"Das sind die Vermittlungsagenturen vor dem ZPES.",2:"Das ist die enge Sichtweise von Regierung."}},
 {q:"Welche Gruppe ragt nach Rudzio nicht in das informelle Entscheidungszentrum?", o:["Die Regierungsfraktionen","Die Bundesregierung","Die Oppositionsfraktionen"], a:2, ex:"Oppositionsfraktionen, Oppositionsparteien und Ministerialbürokratie liegen außen.",
  w:{0:"Sie gehören zu den drei Gruppen im Zentrum.",1:"Sie gehört zu den drei Gruppen im Zentrum."}},
 {q:"Welche Funktion hat ein Koalitionsausschuss nach Rudzio?", o:["Er legt Konflikte im Regierungslager bei","Er beschließt Gesetze anstelle des Bundestages","Er prüft Gesetze auf ihre Verfassungsmäßigkeit"], a:0, ex:"Dazu entscheidet er faktisch über strittige Fragen und legt Programme fest.",
  w:{1:"Seine Entscheidung ist faktisch verbindlich. Rechtlich beschließt weiter der Bundestag.",2:"Das ist Aufgabe des Bundesverfassungsgerichts."}}
]},
{id:"se3-3", t:"Folien: Gewaltenteilung heißt Verschränkung", html:`
<p>In der Schule lernt man drei saubere Kästchen: Bundestag, Regierung, Gerichte. Dann sitzt der Kanzler als Abgeordneter im Bundestag und stimmt über das Gesetz seiner eigenen Regierung ab. Passt das noch zur Gewaltenteilung?</p>
<h3>Sechs Formen der Gewaltenteilung</h3>
<div class="merk"><b>Wer oder was begrenzt die Macht?</b><div class="mrows">
<div><span class="ml">horizontal</span><span>Staatsorgane kontrollieren sich gegenseitig</span></div>
<div><span class="ml">vertikal</span><span>getrennte Ebenen im Föderalismus</span></div>
<div><span class="ml">zeitlich</span><span>Ämter gelten nur für begrenzte Zeit</span></div>
<div><span class="ml">konstitutionell</span><span>die Verfassung setzt besondere Schranken</span></div>
<div><span class="ml">sozial</span><span>Macht und Ämter stehen allen offen</span></div>
<div><span class="ml">dezisiv</span><span>viele Akteure wirken an der Willensbildung mit: Staat, Gesellschaft, Kultur, Medien</span></div></div></div>
<div class="ergbox"><b>Ergänzung</b>Diese Einteilung geht auf Winfried Steffani zurück, den Schwarz auf der Folie nicht nennt. Beispiel zeitlich: Wahl alle vier Jahre. Beispiel dezisiv: Ein Verband nimmt zu einem Gesetzentwurf Stellung.</div>
<h3>Wozu das Ganze? Der Blick des Systems</h3>
<p>Aus Sicht des politischen Systems heißt Gewaltenteilung: Macht wird auf <b>mehrere Subsysteme</b> verteilt. Das fördert <b>Stabilität und Rationalität</b>:</p>
<ul><li>politische Minderheiten werden eingebunden</li>
<li>mehrere Lösungen werden geprüft</li>
<li>das System überdehnt seine Grenzen nicht</li>
<li>Legitimität bleibt erhalten</li>
<li>Ressourcen werden nicht übermäßig verbraucht</li></ul>
<h3>Fazit von Schwarz</h3>
<ul><li>Die Begriffe <b>Government</b>, <b>politisch-administratives System (PAS)</b> und <b>ZPES</b> zeigen: Regierung und Parlament sind in der Wirklichkeit eng verbunden.</li>
<li>Die klassische, nach Funktionen getrennte Sicht passt darum <b>nur bedingt</b> zur Verfassungswirklichkeit.</li>
<li>Gewaltenteilung bedeutet <b>nicht strikte Trennung, sondern Verschränkung</b>.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Die Kästchen aus dem Schulbuch sind durch Türen verbunden, und die Regierungsparteien haben den Schlüssel.</div>`,
check:[
 {q:"Alle vier Jahre wird der Bundestag neu gewählt. Welche Form der Gewaltenteilung ist das?", o:["Die konstitutionelle","Die soziale","Die zeitliche"], a:2, ex:"Macht auf Zeit ist begrenzte Macht.",
  w:{0:"Damit sind besondere Schranken der Verfassung gemeint, etwa die Grundrechte. Hier begrenzt die Zeit.",1:"Dabei geht es darum, dass Ämter allen offenstehen."}},
 {q:"Was ist mit dezisiver Gewaltenteilung gemeint?", o:["Viele verschiedene Akteure wirken an der Willensbildung mit","Entscheidungen werden zwischen Bund und Ländern aufgeteilt","Gerichte können Entscheidungen der Regierung aufheben"], a:0, ex:"Dazu gehören auch Verbände, Medien und kulturelle Gruppen.",
  w:{1:"Das ist die vertikale Gewaltenteilung.",2:"Das ist gegenseitige Kontrolle der Organe, also horizontal."}},
 {q:"Welches Fazit zieht Schwarz zur Gewaltenteilung?", o:["Sie ist im parlamentarischen System praktisch abgeschafft","Sie bedeutet Verschränkung statt strikter Trennung","Sie verlangt, dass Minister ihr Mandat im Bundestag abgeben"], a:1, ex:"Regierung und Parlament sind in der Praxis eng verbunden.",
  w:{0:"Abgeschafft ist sie nicht. Sie funktioniert anders, als das Schulmodell nahelegt.",2:"Das verlangt er nicht. In Deutschland dürfen Minister zugleich Abgeordnete sein."}}
]},
{id:"se3-4", t:"Entscheiden ist nicht beschließen", html:`
<p>Deine Klasse stimmt über das Ausflugsziel ab. Alle heben die Hand für den Zoo. In Wahrheit haben sich drei Leute schon in der Pause geeinigt und die anderen überzeugt. Wer hat entschieden, wer hat beschlossen?</p>
<h3>Die Frage des Textes</h3>
<p><b>Eberhard Schuett-Wetschky (2005)</b> fragt: Sind <b>Organe</b> (Regierung, Parlament) oder <b>Parteien</b> die wahren Entscheidungsträger? Die Medien schreiben, das Kabinett werde über ein Gesetz „entscheiden“. Das hält er für eine Fehlinformation: Die Eckpunkte sind vorher zwischen den Regierungsparteien ausgehandelt.</p>
<h3>Zwei Seiten einer Entscheidung</h3>
<div class="merk"><b>Die wichtigste Unterscheidung in Block III</b><div class="mrows">
<div><span class="ml">Entscheidung</span><span><b>materiell</b>: der Inhalt wird festgelegt</span></div>
<div><span class="ml">Beschluss</span><span><b>formal</b>: das zuständige Organ stimmt rechtlich gültig ab</span></div></div></div>
<p>Beides fällt fast immer <b>auseinander</b>. Das Grundgesetz passt dazu: Bundesgesetze werden vom Bundestag <b>beschlossen</b> (Art. 77 Abs. 1). Die Mehrheit kann die Minderheit von der Entscheidung ausschließen, aber nicht von der Beschlussfassung.</p>
<h3>Auch das Kabinett beschließt nur</h3>
<ol class="gl"><li><b>Einigung vorab:</b> Auf die Tagesordnung kommt in der Regel nur, worüber sich die Ministerien einig sind.</li>
<li><b>Staatssekretärslage:</b> Zwei Tage vorher bereiten die beamteten Staatssekretäre unter dem Chef des Kanzleramtes die Sitzung vor.</li>
<li><b>TOP-1-Liste:</b> Punkte ohne Aussprache werden am Anfang gemeinsam beschlossen.</li></ol>
<p>Wer entscheidet also?</p>
<ul><li><b>Randfragen:</b> Fachbeamte in den Ministerien</li>
<li><b>politisch wichtige Fragen:</b> die <b>Regierungsparteien</b>, oft in Wochen oder Monaten</li></ul>
<p>Mit Parteien meint er immer auch ihre <b>Fraktionen</b>. Fraktionen sind Parteien im Parlament.</p>
<div class="merk"><b>Das bleibt hängen</b>Organe beschließen, Parteien entscheiden. Die Organe sind laut Schuett-Wetschky die Arme, mit denen die Regierungsparteien rechtlich korrekt handeln.</div>`,
check:[
 {q:"Was ist nach Schuett-Wetschky ein Beschluss?", o:["Die inhaltliche Einigung der Parteien vor der Sitzung","Die rechtlich wirksame Abstimmung im zuständigen Organ","Die Vorbereitung einer Kabinettssitzung durch Staatssekretäre"], a:1, ex:"Der Beschluss ist die formale Seite, die Entscheidung die inhaltliche.",
  w:{0:"Das ist die Entscheidung, also die materielle Seite.",2:"Das ist die Staatssekretärslage, sie kommt vor dem Beschluss."}},
 {q:"Wer entscheidet laut Text über politisch wichtige Gesetzentwürfe?", o:["Das Kabinett in seiner wöchentlichen Sitzung","Die Fachbeamten der zuständigen Ministerien","Die Regierungsparteien"], a:2, ex:"Sie handeln den Inhalt in einem langen Prozess vor der Kabinettssitzung aus.",
  w:{0:"Das Kabinett beschließt den Entwurf, der Inhalt steht dann schon fest.",1:"Das gilt für Randfragen ohne machtpolitische Bedeutung."}}
]},
{id:"se3-5", t:"Warum Parteien geschlossen handeln", html:`
<p>Zwei Ministerinnen derselben Partei sagen am selben Abend das Gegenteil. Am nächsten Tag titelt die Zeitung: „Zerrissen“. Darum einigen sich Parteien intern und reden nach außen mit einer Stimme.</p>
<h3>Zwei Begriffe von Partei</h3>
<ul><li><b>Traditionell:</b> eine dauerhafte Organisation von Bürgern, um bei Wahlen Mandate zu gewinnen</li>
<li><b>Realistisch:</b> dasselbe <b>plus Geschlossenheit</b></li></ul>
<p><b>Geschlossenheit</b> heißt: Die führenden Leute einigen sich bei wichtigen Fragen auf eine Position und vertreten sie nach außen gemeinsam. Gemeint ist <b>relative</b> Geschlossenheit. Es müssen so viele zustimmen, wie für die Mehrheit nötig sind, nicht alle.</p>
<h3>Gründe für Geschlossenheit</h3>
<ol class="gl"><li><b>Handlungsfähigkeit:</b> Eine Koalition setzt sich nur durch, solange ihre Abgeordneten gemeinsam stimmen.</li>
<li><b>Glaubwürdigkeit:</b> Streit wirkt auf Wähler wie Unfähigkeit zum Kompromiss. Und weil bei schweren Problemen niemand die sichere Lösung kennt, überzeugt nur, wer gemeinsam argumentiert.</li>
<li><b>Interesse der Minister:</b> Es geht um ihr Amt. Sie binden die Fachleute der Fraktionen früh ein.</li></ol>
<p>Kompromisse herbeizuführen ist darum die wichtigste alltägliche Aufgabe von Spitzenpolitikern. Mittel sind Überzeugen, Interessenausgleich und auch Druck.</p>
<h3>Zwei Konzepte von Repräsentation</h3>
<div class="merk"><b>1 Traditionell</b><div class="mrows">
<div><span class="ml">Wer vertritt</span><span>das Parlament als Ganzes, jeder Abgeordnete für sich</span></div>
<div><span class="ml">Wie</span><span>offen beraten, dann entscheiden, wechselnde Mehrheiten</span></div>
<div><span class="ml">Urteil</span><span>Konstruktion von Theoretikern, nirgends verwirklicht</span></div></div></div>
<div class="merk"><b>2 Realistisch</b><div class="mrows">
<div><span class="ml">Wer vertritt</span><span>Regierungs- und Oppositionsparteien</span></div>
<div><span class="ml">Wie</span><span>Parteien entscheiden, das Parlament beschließt, feste Mehrheit für die Wahlperiode</span></div>
<div><span class="ml">Urteil</span><span>beschreibt die Praxis</span></div></div></div>
<div class="ergbox"><b>Ergänzung</b>Hier liegt eine Spannung zu Art. 38 GG: Abgeordnete sind nur ihrem Gewissen unterworfen. Eine Fraktion darf für ihre Linie werben und Druck machen, das Mandat entziehen kann sie nicht.</div>
<div class="merk"><b>Das bleibt hängen</b>Ohne Geschlossenheit keine Mehrheit, ohne Mehrheit keine Politik.</div>`,
check:[
 {q:"Welches Merkmal unterscheidet den realistischen vom traditionellen Parteibegriff?", o:["Die Geschlossenheit","Die Teilnahme an Wahlen","Die dauerhafte Organisation"], a:0, ex:"Geschlossenheit ist das einzige zusätzliche Merkmal.",
  w:{1:"Mandate bei Wahlen zu gewinnen gehört zu beiden Begriffen.",2:"Auch das gehört zu beiden Begriffen."}},
 {q:"Was bedeutet relative Geschlossenheit?", o:["Alle Mitglieder der Partei stimmen immer gleich ab","Die Partei legt sich erst nach der Debatte im Plenum fest","Es stimmen genug gemeinsam für die nötige Mehrheit"], a:2, ex:"Einzelne Abweichler sind möglich, solange die Mehrheit steht.",
  w:{0:"Das wäre absolute Geschlossenheit. Die ist meistens gar nicht nötig.",1:"Die Linie steht in der Regel schon vor der Debatte fest."}},
 {q:"Welche Aussage passt zum realistischen Repräsentationskonzept?", o:["Jeder Abgeordnete berät und entscheidet unabhängig von seiner Partei","Das Parlament ist Beschlussorgan, entschieden wird in den Parteien","Mehrheiten bilden sich zu jedem einzelnen Gesetz neu"], a:1, ex:"So beschreibt Schuett-Wetschky die Praxis.",
  w:{0:"Das ist das traditionelle Konzept.",2:"Wechselnde Mehrheiten gehören zum traditionellen Konzept. In der Praxis steht die Mehrheit meist vier Jahre."}}
]},
{id:"se3-6", t:"Der Streit: Entparlamentarisierung?", html:`
<p>„Der Bundestag nickt nur noch ab.“ Diesen Satz hört man oft. Er setzt voraus, dass es früher anders war. Genau das bestreitet Schuett-Wetschky.</p>
<h3>Position 1: Paul Kirchhof</h3>
<p>Der frühere Verfassungsrichter beklagt eine <b>Entparlamentarisierung</b>: Politische Entscheidungen fallen nicht mehr im Parlament. Vier Ursachen nennt er:</p>
<ul><li>die <b>EU</b> übernimmt Gesetzgebung</li>
<li>die <b>Parteien</b> entscheiden in informellen Zirkeln</li>
<li><b>Kommissionen</b> von Sachverständigen treffen Grundsatzentscheidungen</li>
<li><b>paktierte Gesetzgebung:</b> Regierung und Verbände treffen Absprachen</li></ul>
<p>Sein Maßstab: Abgeordnete sollen unparteilich sein, die Entscheidungsmitte gehört ins Parlament. Die Parteien gefährden das.</p>
<h3>Position 2: Matthias Herdegen</h3>
<p>Auch er sieht das Parlament ausgehöhlt. Er lehnt Parteien aber nicht ab, er <b>blendet sie aus</b> und spricht vom Parlament, als handle es als Ganzes. Seinen Leitsatz nimmt er von <b>James Madison</b>, aus einer Zeit vor der Parteiendemokratie.</p>
<h3>Die Antwort von Schuett-Wetschky</h3>
<ol class="gl"><li><b>Historisch falsch:</b> Die gute alte Zeit gab es nicht. Schon in den 1950ern entschieden Kanzler und Spitzen der Mehrheitsfraktion informell (Sternberger, Domes).</li>
<li><b>Praxisfremd:</b> Das Parlament besteht aus Parteileuten. Parteien können ihm keine Macht wegnehmen, sie sind darin.</li>
<li><b>Nicht realisierbar:</b> Parteien dürfen frei gegründet werden (Art. 21 GG). Niemand kann verbieten, dass sie sich intern einigen.</li>
<li><b>Verfassungsrechtlich erlaubt:</b> Das Bundesverfassungsgericht hält eine Vorverlagerung in Ausschüsse und Fraktionen für vereinbar mit repräsentativer Demokratie.</li></ol>
<h3>Sein Fazit</h3>
<p>Die „Krise des Parlamentarismus“ ist eine <b>Krise der Theorie</b>, nicht der Praxis. Wer die Praxis an einem Wunschbild misst, vergrößert die Distanz zwischen Bürgern und Politik.</p>
<div class="ergbox"><b>Ergänzung: So prüfst du die These</b>Schuett-Wetschky antwortet nur auf den Punkt Parteien. EU und Expertenrunden lässt er weitgehend beiseite. Und dass eine Praxis üblich ist, zeigt noch nicht, dass sie gut ist: Informelle Runden sind für Bürger schwer zu durchschauen. Beides sind starke Punkte für deinen Essay.</div>
<div class="merk"><b>Das bleibt hängen</b>Kirchhof misst die Praxis an einem Ideal. Schuett-Wetschky passt die Theorie der Praxis an.</div>`,
check:[
 {q:"Was meint Kirchhof mit Entparlamentarisierung?", o:["Politische Entscheidungen fallen nicht mehr im Parlament","Der Bundestag wird zu selten neu gewählt","Kleine Parteien scheitern an der Fünfprozenthürde"], a:0, ex:"Er nennt EU, Parteien, Kommissionen und Absprachen mit Verbänden.",
  w:{1:"Um die Länge der Wahlperiode geht es ihm nicht.",2:"Um das Wahlrecht geht es ihm nicht."}},
 {q:"Worin unterscheidet sich Herdegen von Kirchhof?", o:["Er hält das Parlament für zu mächtig","Er verteidigt geschlossenes Handeln der Fraktionen","Er blendet Parteien aus, statt sie abzulehnen"], a:2, ex:"Er spricht vom Parlament als Ganzem und erwähnt die Mehrheit nur am Rande.",
  w:{0:"Auch er beklagt, dass das Parlament ausgehöhlt werde.",1:"Das tut Schuett-Wetschky."}},
 {q:"Warum ist die Krise nach Schuett-Wetschky eine Krise der Theorie?", o:["Weil die Theorie bisher keinen Begriff für Parteien entwickelt hat","Weil die Theorie ein Ideal zum Maßstab nimmt, das es nie gab","Weil Theoretiker die Gesetzgebung in Deutschland zu selten untersuchen"], a:1, ex:"Die Praxis entsprach fast von Anfang an dem realistischen Konzept.",
  w:{0:"Begriffe gibt es, etwa Fraktionenparlament. Er kritisiert den falschen Maßstab.",2:"Sein Vorwurf ist nicht mangelnder Fleiß, sondern das Festhalten am Wunschbild."}}
]},
{id:"se3-7", t:"Empfehlung: Der Bundestag nach Schmidt", html:`
${EMPF("Schmidt (2016), Kapitel IV, S. 50–64")}
<div class="litbox"><b>Empfehlung: Wie stark ist der Bundestag?</b>
<p>Manfred G. Schmidt bestätigt den Kern des Blocks: Die Front verläuft nicht zwischen Parlament und Regierung, sondern zwischen <b>Regierung mit Mehrheit</b> und <b>Opposition</b>. Er nennt den Bundestag ein <b>Fraktionenparlament</b>.</p>
<h3>Vier Haupttätigkeiten und ihre Note</h3>
<ul><li><b>Wahl:</b> überwiegend gut. Der Bundestag brachte meist stabile Regierungen hervor.</li>
<li><b>Gesetzgebung:</b> fleißig. In 17 Wahlperioden wurden 7.590 Gesetze verabschiedet.</li>
<li><b>Kontrolle:</b> Die Mehrheit kontrolliert ihre Regierung nur in kleinster Dosis, vor allem die Opposition nutzt die Instrumente.</li>
<li><b>Kommunikation:</b> am schlechtesten bewertet.</li></ul>
<h3>Arbeitsparlament und Redeparlament</h3>
<p>Das <b>Arbeitsparlament</b> betont Ausschüsse, Gesetzgebung und Kontrolle. Im <b>Redeparlament</b> zählt die Debatte. Der Bundestag mischt beides, das <b>Arbeitsparlament überwiegt</b>.</p>
<h3>Kooperativer Parlamentarismus</h3>
<p>Der Begriff stammt von <b>Klaus von Beyme</b>: Regierung und Opposition müssen sich oft einigen, weil der Bundesrat zustimmen muss oder zwei Drittel nötig sind. Schmidt spricht vom <b>Staat der Großen Koalition</b>. Sein Kern ist der <b>Vermittlungsausschuss</b> mit je 16 Mitgliedern aus Bundestag und Bundesrat.</p>
<h3>Mächtig, aber nicht allmächtig</h3>
<ul><li><b>Dafür:</b> „Der Gesetzgeber“ (von Beyme), das einflussreichste deutsche Parlament der Geschichte</li>
<li><b>Dagegen:</b> viele Mitregenten, EU-Recht, Verfassungsgericht, Ministerialbürokratie</li>
<li><b>Ratifikationslage:</b> Ist alles ausgehandelt, kann der Bundestag nur noch ganz annehmen oder ganz ablehnen.</li></ul></div>
<div class="ergbox"><b>Ergänzung: Zwei Stellen nicht übernehmen</b><ul>
<li>Schmidt schreibt, der Bundestag könne den Bundesrat auch bei einem <b>zustimmungspflichtigen</b> Gesetz überstimmen. Das geht nur beim <b>Einspruchsgesetz</b>.</li>
<li>Eine Kleine Anfrage stellt nicht ein einzelner Abgeordneter, sondern eine Fraktion oder fünf Prozent der Abgeordneten.</li></ul></div>`,
check:[
 {q:"Welcher Parlamentstyp überwiegt nach Schmidt im Bundestag?", o:["Das Redeparlament","Das Arbeitsparlament","Das Honoratiorenparlament"], a:1, ex:"Die meiste Zeit der Abgeordneten fließt in Ausschüsse.",
  w:{0:"Merkmale davon gibt es, sie überwiegen aber nicht.",2:"Das gehört ins 19. Jahrhundert, vor die Zeit der starken Fraktionen."}},
 {q:"Was bedeutet kooperativer Parlamentarismus?", o:["Regierung und Opposition müssen sich oft einigen","Bundestag und Kabinett tagen regelmäßig gemeinsam","Alle Fraktionen sind an der Regierung beteiligt"], a:0, ex:"Der Zwang entsteht durch zustimmungspflichtige Gesetze und Zweidrittelmehrheiten.",
  w:{1:"Gemeinsame Sitzungen sind nicht gemeint, sondern inhaltliche Einigung.",2:"Die Opposition bleibt Opposition, sie regiert nur bei einzelnen Gesetzen mit."}},
 {q:"Was heißt Ratifikationslage?", o:["Der Bundesrat muss einem Gesetz mit zwei Dritteln zustimmen","Der Bundespräsident prüft ein Gesetz vor der Unterschrift","Der Bundestag kann ein fertiges Paket nur annehmen oder ablehnen"], a:2, ex:"Das passiert bei Kompromissen auf EU-Ebene oder zwischen Bund und Ländern.",
  w:{0:"Das ist die Hürde für Änderungen des Grundgesetzes.",1:"Das ist die Ausfertigung, sie kommt erst nach dem Beschluss."}}
]},
{id:"se3-8", t:"Empfehlung: Die Exekutive nach Schmidt", html:`
${EMPF("Schmidt (2016), Kapitel V, S. 65–81")}
<div class="litbox"><b>Empfehlung: starke Kanzler, viele Mitregenten</b>
<p>Deutschland hat ein parlamentarisches Regierungssystem mit <b>schwachem Präsidenten</b> und <b>Kanzlerdominanz</b>. Der Bundespräsident ist meist Repräsentant und „Staatsnotar“, nur in Ausnahmelagen eine Reservegewalt.</p>
<h3>Machtmittel</h3>
<ul><li><b>konstruktives Misstrauensvotum:</b> schützt den Kanzler vor bloßer Abwahl</li>
<li><b>Kabinettsbildung:</b> Zuschnitt der Ministerien und Auswahl der Minister</li>
<li><b>Richtlinienkompetenz</b></li>
<li><b>Veto</b> mit dem Finanzminister gegen teure Beschlüsse</li>
<li><b>Mehrheit im Bundestag</b>, Personalpolitik, Geld, Ministerien</li></ul>
<h3>Machtgrenzen</h3>
<ul><li>Opposition und <b>Bundesrat</b></li>
<li>Verfassung und <b>Gerichte</b></li>
<li><b>EU</b> und Globalisierung</li>
<li><b>Verwaltung</b> vor allem bei den Ländern: Nur rund 11 % der öffentlich Beschäftigten arbeiten beim Bund (2013)</li>
<li>knapper Haushalt, <b>Medien</b></li></ul>
<h3>Vetospieler und Mitregenten</h3>
<p>Beide begrenzen die Regierung, aber verschieden:</p>
<ul><li><b>Vetospieler:</b> Ohne ihre Zustimmung ändert sich nichts. Beispiele: Koalitionspartner, Bundesrat bei Zustimmungsgesetzen.</li>
<li><b>Mitregenten:</b> haben Einfluss, aber nicht unbedingt ein förmliches Veto. Beispiel: ein mächtiger Verband.</li></ul>
<p><b>Folgen:</b> Deutschland mischt Mehrheits- und Verhandlungsdemokratie. Regieren braucht viel Abstimmung, große Reformen sind schwer. Peter Katzenstein nennt das einen <b>semisouveränen Staat</b>.</p></div>
<div class="ergbox"><b>Ergänzung</b>Schmidts Zahlen und Namen reichen nur bis 2015. Seine Angabe „Joachim Gauck (CDU)“ stimmt nicht, Gauck war parteilos.</div>`,
check:[
 {q:"Was unterscheidet Vetospieler von Mitregenten?", o:["Vetospieler sitzen im Parlament, Mitregenten in der Verwaltung","Ohne Vetospieler geht nichts, Mitregenten haben nur Einfluss","Vetospieler werden gewählt, Mitregenten vom Kanzler ernannt"], a:1, ex:"Der Bundesrat kann ein Zustimmungsgesetz stoppen. Ein Verband kann nur Druck machen.",
  w:{0:"Der Ort ist nicht entscheidend. Der Bundesrat ist Vetospieler und sitzt nicht im Bundestag.",2:"Ein Verband wird nicht vom Kanzler ernannt und regiert trotzdem mit."}},
 {q:"Was gehört nach Schmidt zu den Machtmitteln des Kanzlers?", o:["Das Recht, den Bundestag jederzeit aufzulösen","Der Oberbefehl über die Bundeswehr im Frieden","Der Zuschnitt der Ministerien"], a:2, ex:"Das ist das organisatorische Kabinettsbildungsrecht.",
  w:{0:"Das kann er gerade nicht. Schmidt vergleicht ihn darin mit dem britischen Premier.",1:"Im Frieden liegt die Befehlsgewalt beim Verteidigungsminister, erst im Verteidigungsfall beim Kanzler."}}
]},
{id:"se3-9", t:"Empfehlung: Parlamente nach von Beyme", html:`
${EMPF("von Beyme (2010), Parlamente, S. 264–281")}
<div class="litbox"><b>Empfehlung: Was Parlamente tun und verlieren</b>
<h3>Vier Funktionen, geordnet nach dem Gegenüber</h3>
<ul><li><b>Wähler:</b> Repräsentation und Artikulation</li>
<li><b>Regierung und Verwaltung:</b> Kontrolle</li>
<li><b>Gesamtheit:</b> Gesetzgebung</li>
<li><b>das Parlament selbst:</b> Rekrutierung</li></ul>
<p>Die Gewichte haben sich verschoben: Die <b>Kontrolle</b> verlor, die <b>Rekrutierung</b> gewann stark.</p>
<h3>Vom Plenum zum Ausschuss</h3>
<p>Das klassische Redeparlament gibt es kaum noch. Faustregel: Je mehr Zeit ein Parlament im Plenum verbringt, desto <b>weniger</b> Einfluss hat es. Der Bundestag ist ein <b>von Parteien gesteuertes Gremienparlament</b>.</p>
<h3>Entparlamentarisierung hat zwei Seiten</h3>
<ul><li><b>innen:</b> Medien, Expertenrunden, Verbände, die Regierung als wichtigste Quelle von Gesetzen, Verfassungsgerichte</li>
<li><b>außen:</b> Europäisierung und Globalisierung</li></ul>
<p>Trotzdem ist das Parlament <b>kein bloßes Stempelkissen</b>. Es bildet den Rahmen, in dem Abgeordnete, Parteien, Verbände, Beamte und Länder ihre Netzwerke abstimmen.</p>
<h3>Missverstandenes System</h3>
<p>Viele Deutsche beurteilen den Bundestag nach dem alten Bild der strikten Trennung. Die Handlungseinheit von Regierung und Mehrheit bleibt ihnen fremd. Von Beyme verweist auf die Mehrheit der Forscher: lieber politische Bildung verbessern als das System umbauen.</p></div>
<div class="ergbox"><b>Ergänzung: von Beyme gegen Schuett-Wetschky</b>Beide sehen starke Parteien. Von Beyme spricht aber von einem allmählichen Machtverlust der Parlamente, Schuett-Wetschky hält die Klage über Machtverlust durch Parteien für falsch. Dieser Gegensatz trägt einen ganzen Essay. Für deinen GL-Unterricht passt der letzte Punkt: Das Schulbild der drei Kästchen erzeugt das Missverständnis mit.</div>`,
check:[
 {q:"Welche Funktion verlor nach von Beyme an Gewicht?", o:["Die Kontrolle","Die Rekrutierung","Alle vier in gleichem Maß"], a:0, ex:"Die Kontrolle erlebte einen Niedergang, die Rekrutierung einen Aufstieg.",
  w:{1:"Gerade sie gewann stark, weil aus dem Parlament die Regierung hervorgeht.",2:"Die Gewichte verschoben sich unterschiedlich."}},
 {q:"Wie beurteilt von Beyme die Rolle des Parlaments heute?", o:["Es ist nur noch das Stempelkissen für andere Netzwerke","Es ist mächtiger als in der Zeit der Honoratioren","Es verliert Macht, bleibt aber Rahmen für die Abstimmung"], a:2, ex:"Er beschreibt Entparlamentarisierung und widerspricht zugleich dem Bild vom Stempelkissen.",
  w:{0:"Dieses Bild lehnt er ausdrücklich ab.",1:"Er sieht insgesamt einen allmählichen Machtverlust."}}
]},
{id:"se3-10", t:"Empfehlung: Parteiendemokratie nach Decker", html:`
${EMPF("Decker (2018), Parteiendemokratie im Wandel, S. 3–39, gelesen in Auszügen")}
<div class="litbox"><b>Empfehlung: Krise oder Wandel?</b>
<h3>Vier Funktionen der Parteien</h3>
<ul><li><b>Repräsentation:</b> Interessen aufnehmen und bündeln</li>
<li><b>Legitimation:</b> Bürger mobilisieren und beteiligen</li>
<li><b>Sozialisation und Elitenrekrutierung:</b> Führungspersonal auswählen und schulen</li>
<li><b>Steuerung:</b> Regierungsmacht anstreben und Politik gestalten</li></ul>
<p>Am besten klappen noch <b>Rekrutierung und Steuerung</b>. Probleme sieht Decker bei <b>Repräsentation und Legitimation</b>.</p>
<h3>Zeichen des Wandels</h3>
<ul><li>Die Parteien verloren von 1990 bis 2016 etwa die Hälfte ihrer Mitglieder: von 2,4 auf 1,2 Millionen.</li>
<li><b>Dealignment:</b> Feste Bindungen an Parteien lockern sich.</li>
<li>Mehr Parteien im Parlament, schwierigere Koalitionen.</li></ul>
<h3>Parteiendemokratie oder Parteienstaat?</h3>
<p>Parteien und Staat sind verflochten, vor allem in drei Bereichen: <b>Personal, Geld, Recht</b>. Als viertes nennen manche Autoren die Bildung eines <b>Kartells</b>. Beim Personal unterscheidet Decker:</p>
<ul><li><b>Herrschaftspatronage:</b> Posten sichern die eigene Politik. In Regierung und Ministeriumsspitze legitim, bei Gerichten und Rundfunk nicht.</li>
<li><b>Versorgungspatronage:</b> Posten belohnen verdiente Parteifreunde. Kaum zu rechtfertigen.</li></ul>
<h3>Bewertung</h3>
<p>Für eine <b>Krise</b> spricht, dass vor allem sozial Schwache nicht mehr erreicht werden. Für bloßen <b>Wandel</b> spricht, dass das System insgesamt besser bewertet wird als einzelne Parteien und kritische Bürger auch ein gutes Zeichen sein können.</p></div>
<div class="ergbox"><b>Ergänzung: Verbindung zum Kerntext</b>Wenn Parteien entscheiden, wie Schuett-Wetschky zeigt, dann wird jede Schwäche der Parteien zu einem Problem für das ganze Regierungssystem.</div>`,
check:[
 {q:"Welche beiden Funktionen erfüllen Parteien nach Decker noch am ehesten?", o:["Repräsentation und Legitimation","Rekrutierung und Steuerung","Kontrolle und Rechtsprechung"], a:1, ex:"Beim politischen Personal haben sie fast ein Monopol.",
  w:{0:"Gerade bei diesen beiden sieht er die Krise.",2:"Das sind keine der vier Funktionen von Parteien."}},
 {q:"Eine Partei gibt einem treuen Mitglied einen gut bezahlten Posten als Dank. Was ist das?", o:["Herrschaftspatronage","Kartellbildung","Versorgungspatronage"], a:2, ex:"Es geht um Belohnung, nicht um politische Ziele.",
  w:{0:"Dabei sichern Posten die Durchsetzung der eigenen Politik.",1:"Dabei sprechen sich mehrere Parteien ab, um Konkurrenz fernzuhalten."}}
]}
];

CARDS[103]=[
 {id:"se3-c01", f:"Drei Sichtweisen von Regierung", b:"Engste: nur das Kabinett\nEnge: Kabinett, Kanzleramt, Ministerien\nWeite: dazu das Parlament (Government)"},
 {id:"se3-c02", f:"Was ist Regieren nach Zürn (1998)?", b:"Was: gesellschaftliche Konflikte gezielt regeln\nWomit: verlässliche, dauerhafte Regeln und Institutionen\nNicht: unvermittelte Macht oder Gewalt\nBeispiel: ein Tarifgesetz statt eines Polizeieinsatzes gegen Streikende"},
 {id:"se3-c03", f:"ZPES: Wofür steht es und wer gehört dazu?", b:"Name: zentrales politisches Entscheidungssystem\nWer: Parlament, Regierung, Rechtsprechung\nAufgabe: Inputs in Outputs umwandeln"},
 {id:"se3-c04", f:"Informelles Entscheidungszentrum: Welche drei Gruppen (Rudzio)?", b:"1. Bundesregierung\n2. Regierungsparteien\n3. Regierungsfraktionen\nBeispiel: Im Koalitionsausschuss sitzen Kanzler, Parteichefs und Fraktionschefs zusammen."},
 {id:"se3-c05", f:"Drei Funktionen informeller Entscheidungszentren (Rudzio)", b:"1. Strittige zentrale Fragen faktisch verbindlich entscheiden\n2. Konflikte im Regierungslager beilegen\n3. Regierung bilden und Gesetzgebungsprogramm festlegen"},
 {id:"se3-c06", f:"Drei Anforderungen an informelle Entscheidungszentren", b:"1. Politische und sachliche Information\n2. Entscheidungsfähigkeit\n3. Durchsetzungspotenzial"},
 {id:"se3-c07", f:"Die sechs Formen der Gewaltenteilung", b:"Horizontal\nVertikal\nZeitlich\nKonstitutionell\nSozial\nDezisiv"},
 {id:"se3-c08", f:"Soziale und dezisive Gewaltenteilung: Was ist der Unterschied?", b:"Sozial: Ämter und Macht stehen allen offen.\nDezisiv: Viele Akteure wirken an der Willensbildung mit.\nBeispiel sozial: Eine Pflegerin wird Abgeordnete.\nBeispiel dezisiv: Ein Pflegeverband nimmt zum Gesetz Stellung."},
 {id:"se3-c09", f:"Fünf Vorteile der Gewaltenteilung für das System", b:"1. Minderheiten einbinden\n2. Mehrere Lösungen prüfen\n3. Grenzen nicht überdehnen\n4. Legitimität erhalten\n5. Ressourcen schonen"},
 {id:"se3-c10", f:"Gewaltenteilung: Welches Fazit zieht Schwarz?", b:"Nicht: strikte Trennung\nSondern: Verschränkung der Gewalten\nGrund: Regierung und Parlament sind in der Praxis eng verbunden."},
 {id:"se3-c11", f:"Entscheidung oder Beschluss (Schuett-Wetschky)?", b:"Entscheidung: materiell, legt den Inhalt fest\nBeschluss: formal, rechtlich gültige Abstimmung im Organ\nBeispiel: Die Koalition einigt sich nachts, der Bundestag stimmt eine Woche später ab."},
 {id:"se3-c12", f:"Wer entscheidet, wer beschließt (Schuett-Wetschky)?", b:"Entscheiden: die Regierungsparteien mit ihren Fraktionen\nBeschließen: die Organe Regierung und Parlament\nBild: Die Organe sind die Arme der Regierungsparteien."},
 {id:"se3-c13", f:"Wie wird eine Kabinettssitzung vorbereitet?", b:"Vorab: Die Ministerien einigen sich.\nZwei Tage vorher: Staatssekretärslage unter dem Chef des Kanzleramtes\nIn der Sitzung: TOP-1-Liste ohne Aussprache"},
 {id:"se3-c14", f:"Traditioneller und realistischer Parteibegriff", b:"Traditionell: dauerhafte Organisation, um Mandate zu gewinnen\nRealistisch: dasselbe plus Geschlossenheit"},
 {id:"se3-c15", f:"Drei Gründe für geschlossenes Handeln", b:"1. Handlungsfähigkeit im Parlament\n2. Glaubwürdigkeit bei den Wählern\n3. Interesse der Minister an ihrem Amt\nBeispiel: Streit auf offener Bühne liefert der Konkurrenz die Schlagzeile „zerstritten“."},
 {id:"se3-c16", f:"Relative Geschlossenheit", b:"Was: Es stimmen so viele gemeinsam, wie für die Mehrheit nötig sind.\nNicht: dass ausnahmslos alle gleich stimmen"},
 {id:"se3-c17", f:"Traditionelles Repräsentationskonzept", b:"Wer: das Parlament als Ganzes, jeder für sich\nWie: offen beraten, wechselnde Mehrheiten\nUrteil von Schuett-Wetschky: nirgends verwirklicht"},
 {id:"se3-c18", f:"Realistisches Repräsentationskonzept", b:"Wer: Regierungs- und Oppositionsparteien\nWie: Parteien entscheiden, das Parlament beschließt\nMehrheit: steht meist für die ganze Wahlperiode"},
 {id:"se3-c19", f:"Entparlamentarisierung: vier Ursachen nach Kirchhof", b:"1. EU\n2. Parteien\n3. Kommissionen von Sachverständigen\n4. Absprachen von Regierung und Verbänden (paktierte Gesetzgebung)"},
 {id:"se3-c20", f:"Kirchhof und Herdegen: Wie gehen sie mit Parteien um?", b:"Kirchhof: lehnt sie als Entscheidungsträger ab\nHerdegen: blendet sie aus\nGemeinsam: Beide messen am traditionellen Konzept."},
 {id:"se3-c21", f:"Vier Einwände gegen die Klage über Entparlamentarisierung", b:"1. Historisch falsch: Es war nie anders.\n2. Praxisfremd: Das Parlament besteht aus Parteileuten.\n3. Nicht realisierbar: Parteigründung ist frei.\n4. Vom Bundesverfassungsgericht gebilligt"},
 {id:"se3-c22", f:"Krise des Parlamentarismus: Fazit von Schuett-Wetschky", b:"These: Krise der Theorie, nicht der Praxis\nGrund: Theoretiker messen an einem Wunschbild.\nFolge: mehr Distanz zwischen Bürgern und Politik"},
 {id:"se3-c23", f:"Arbeitsparlament und Redeparlament (Schmidt)", b:"Arbeitsparlament: Ausschüsse, Gesetze, Kontrolle\nRedeparlament: Debatte im Plenum\nBundestag: Mischform, das Arbeitsparlament überwiegt"},
 {id:"se3-c24", f:"Kooperativer Parlamentarismus (von Beyme)", b:"Was: Regierung und Opposition müssen sich oft einigen.\nUrsache: Zustimmung des Bundesrates oder Zweidrittelmehrheit\nBeispiel: Für eine Änderung des Grundgesetzes braucht die Regierung meist Stimmen der Opposition."},
 {id:"se3-c25", f:"Vier Machtgrenzen der Bundesregierung (Schmidt)", b:"1. Opposition und Bundesrat\n2. Verfassung und Gerichte\n3. EU\n4. Verwaltung vor allem bei den Ländern"},
 {id:"se3-c26", f:"Vetospieler und Mitregent: Was ist der Unterschied?", b:"Vetospieler: Ohne seine Zustimmung ändert sich nichts.\nMitregent: hat Einfluss, aber nicht unbedingt ein Vetorecht\nBeispiel Vetospieler: Bundesrat beim Zustimmungsgesetz\nBeispiel Mitregent: mächtiger Verband"},
 {id:"se3-c27", f:"Vier Funktionen des Parlaments nach von Beyme", b:"Gegenüber Wählern: Repräsentation und Artikulation\nGegenüber der Regierung: Kontrolle\nFür die Gesamtheit: Gesetzgebung\nFür sich selbst: Rekrutierung"},
 {id:"se3-c28", f:"Vier Funktionen der Parteien nach Decker", b:"1. Repräsentation\n2. Legitimation\n3. Sozialisation und Elitenrekrutierung\n4. Steuerung"},
 {id:"se3-c29", f:"Herrschafts- und Versorgungspatronage (Decker)", b:"Herrschaft: Posten sichern die eigene Politik.\nVersorgung: Posten belohnen Parteifreunde.\nBeispiel Herrschaft: Ministerin holt vertraute Staatssekretärin.\nBeispiel Versorgung: Dankesposten bei einem öffentlichen Unternehmen"}
];
Object.assign(CARD_CTX,{"se3-c01":"Folie 5","se3-c02":"Folie 6","se3-c03":"Folie 4","se3-c04":"Folie 7","se3-c05":"Folie 7","se3-c06":"Folie 7","se3-c07":"Folie 8","se3-c08":"Folie 8","se3-c09":"Folie 9","se3-c10":"Folie 10",
 "se3-c11":"S. 491 f.","se3-c12":"S. 492 f., 506","se3-c13":"S. 492 f.","se3-c14":"S. 489 f.","se3-c15":"S. 497–499","se3-c16":"S. 497","se3-c17":"S. 499","se3-c18":"S. 499 f.","se3-c19":"S. 494 f.","se3-c20":"S. 494–504","se3-c21":"S. 496–504","se3-c22":"S. 507",
 "se3-c23":"Empfehlung · Schmidt 2016, S. 56","se3-c24":"Empfehlung · Schmidt 2016, S. 57","se3-c25":"Empfehlung · Schmidt 2016, S. 73–76","se3-c26":"Empfehlung · Schmidt 2016, S. 77","se3-c27":"Empfehlung · von Beyme 2010, S. 276","se3-c28":"Empfehlung · Decker 2018, S. 3 f.","se3-c29":"Empfehlung · Decker 2018, S. 19"});
Object.assign(CARD_INFO,{"se3-c07":"Die Einteilung geht auf Winfried Steffani zurück (Ergänzung, auf der Folie nicht genannt).",
 "se3-c03":"Schwarz nennt daneben die Begriffe Government und politisch-administratives System (PAS)."});

KREUZ.push(
 {id:"se3-x01", ch:103, stem:"Zu den Begriffen Regierung und Regieren (Folien) gilt:", s:[
  ["In der engsten Sichtweise gehören die Ministerien zur Regierung.", false, "Die engste Sichtweise meint nur das <b>Kabinett</b>."],
  ["Government umfasst auch das Parlament.", true, "Das ist die weite Sichtweise."],
  ["Nach Zürn ist Regieren die Durchsetzung durch unvermittelte Macht.", false, "Gerade <b>nicht</b>: Regieren nutzt verlässliche Regeln und Institutionen."]]},
 {id:"se3-x02", ch:103, stem:"Zur Gewaltenteilung (Folien) gilt:", s:[
  ["Die Kontrolle durch begrenzte Amtszeiten heißt zeitliche Gewaltenteilung.", true, "Macht auf Zeit ist begrenzte Macht."],
  ["Schwarz versteht Gewaltenteilung als Verschränkung.", true, "Strikte Trennung passt nur bedingt zur Verfassungswirklichkeit."],
  ["Der Föderalismus ist ein Beispiel für horizontale Gewaltenteilung.", false, "Er ist <b>vertikal</b>: Bund und Länder sind verschiedene Ebenen."]]},
 {id:"se3-x03", ch:103, stem:"Nach Schuett-Wetschky (2005) gilt:", s:[
  ["Das Kabinett ist Beschlussorgan, aber in der Regel nicht Entscheidungsorgan.", true, "Der Inhalt steht vorher fest."],
  ["Fraktionen sind von ihren Parteien klar zu trennen.", false, "Fraktionen sind <b>Teil</b> ihrer Partei, also Parteien im Parlament."],
  ["Randfragen entscheiden Fachbeamte in den Ministerien.", true, "Wichtige Fragen handeln die Regierungsparteien aus."]]},
 {id:"se3-x04", ch:103, stem:"Zum Streit um die Entparlamentarisierung gilt:", s:[
  ["Kirchhof hält unparteiliche Abgeordnete für das Leitbild der Verfassung.", true, "Er spricht von einer Erwartung der Verfassung."],
  ["Schuett-Wetschky sieht eine frühere Blütezeit des unabhängigen Parlaments.", false, "Er nennt das einen <b>Mythos</b>: Schon in den 1950ern entschied die Spitze des Regierungslagers."],
  ["Das Bundesverfassungsgericht hat die Vorentscheidung in Fraktionen verboten.", false, "Es hält sie für <b>vereinbar</b> mit repräsentativer Demokratie."]]},
 {id:"se3-x05", ch:103, stem:"Zu den Empfehlungen (Schmidt, von Beyme, Decker) gilt:", s:[
  ["Der Bundestag ist nach Schmidt vor allem ein Arbeitsparlament.", true, "Ausschussarbeit überwiegt."],
  ["Ein Vetospieler kann nur beraten, aber nichts verhindern.", false, "Ohne seine Zustimmung ändert sich <b>nichts</b>."],
  ["Von Beyme sieht das Parlament als bloßes Stempelkissen.", false, "Er sieht Machtverlust, lehnt dieses Bild aber <b>ab</b>."]]}
);
