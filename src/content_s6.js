/* ================= Seminar, Block VI (10.12.): Die wichtigsten Organe der EU und ihre Funktionen =================
   Kern (unmarkiert): Folien des Dozenten „07_EUorgane“ (14 Folien) und Textgrundlage Weidenfeld (2021), Kap. 4–6, S. 118–177.
   Empfehlung (EMPF, litbox): McCormick (2020, englisch) Kap. 10–14, S. 158–243, gescannt, per Texterkennung gelesen.
   Weidenfeld mischt mehrere Stände (751 Sitze, Barroso-Zeit). Überholtes steht berichtigt in ergbox.
   Presseschau (04.–09.12.) geprüft: Tagesnachrichten, kein Lernstoff zu den Organen; das Thema Kapitalmarktunion ist als Beispiel für
   das Gesetzgebungsverfahren in se6-11 selbst recherchiert. Keine Namen von Studierenden.
   Lektion se6-16 ist ganz Ergänzung, Stand 28.12.2026, vor der Klausur prüfen. IDs se6-… nie umbenennen. */
UPLOADS.push({c:"se", ch:106, known:true, src:"Moodle-Screenshot (27.12.) und Verlaufsplan", items:[
 {k:"Folien", t:"Folien des Dozenten (07_EUorgane)", ok:true}, {k:"Presseschau", t:"Folien zur Presseschau", ok:true},
 {k:"Textgrundlage", t:"Weidenfeld 2021", ok:true}, {k:"Empfehlung", t:"McCormick 2020, Kap. 10 Kommission", ok:true},
 {k:"Empfehlung", t:"McCormick 2020, Kap. 11 Ministerrat", ok:true}, {k:"Empfehlung", t:"McCormick 2020, Kap. 12 Parlament", ok:true},
 {k:"Empfehlung", t:"McCormick 2020, Kap. 13 Europäischer Rat", ok:true}, {k:"Empfehlung", t:"McCormick 2020, Kap. 14 Gerichtshof", ok:true}], added:"2026-12-28"});
chOf(106).lit="Folien „VI. Die wichtigsten Organe der EU und ihre Funktionen“ (10.12.). Textgrundlage: Weidenfeld (2021), Die institutionelle Architektur, S. 118–177. Empfehlung: McCormick (2020), European Union Politics, Kapitel 10 bis 14 (englisch). Alle als PDF im Moodle-Kurs.";

const FIG_ORGANE=`<svg viewBox="0 0 360 178" role="img" aria-label="Zwei Pfeile zeigen aufeinander. Links intergouvernemental: Europäischer Rat und Rat der EU, für nationale Interessen. Rechts supranational: Parlament, Kommission und Gerichtshof, für das Gemeinschaftsinteresse" style="width:100%;max-width:440px;display:block;margin:10px auto;font:12px var(--sans)">
  <text x="6" y="14" style="fill:var(--ink);font-weight:600">Intergouvernemental</text><text x="354" y="14" text-anchor="end" style="fill:var(--ink);font-weight:600">Supranational</text>
  <path d="M6 44H128V24L174 88L128 152V132H6Z" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><path d="M354 44H232V24L186 88L232 152V132H354Z" style="fill:var(--accent)"/>
  <text x="16" y="84" style="fill:var(--ink)">Europäischer Rat</text><text x="16" y="104" style="fill:var(--ink)">Rat der EU</text>
  <text x="344" y="74" text-anchor="end" style="fill:var(--accent-ink)">Parlament</text><text x="344" y="94" text-anchor="end" style="fill:var(--accent-ink)">Kommission</text><text x="344" y="114" text-anchor="end" style="fill:var(--accent-ink)">Gerichtshof</text>
  <text x="6" y="172" style="fill:var(--muted)">nationale Interessen</text><text x="354" y="172" text-anchor="end" style="fill:var(--muted)">Interesse aller</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze nach Folie 5</p>`;

const FIG_GESETZ=`<svg viewBox="0 0 360 206" role="img" aria-label="Ordentliches Gesetzgebungsverfahren: Die Kommission schlägt vor, Parlament und Rat beraten in bis zu drei Lesungen, bei Einigung ist das Gesetz erlassen, sonst gescheitert" style="width:100%;max-width:420px;display:block;margin:10px auto;font:12px var(--sans)">
  <defs><marker id="s6pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"/></marker></defs>
  <rect x="100" y="6" width="160" height="32" rx="6" style="fill:var(--accent)"/><text x="180" y="27" text-anchor="middle" style="fill:var(--accent-ink);font-weight:600">Kommission schlägt vor</text>
  <rect x="14" y="78" width="138" height="34" rx="6" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><text x="83" y="99" text-anchor="middle" style="fill:var(--ink);font-weight:600">Parlament</text>
  <rect x="208" y="78" width="138" height="34" rx="6" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><text x="277" y="99" text-anchor="middle" style="fill:var(--ink);font-weight:600">Rat der EU</text>
  <g style="stroke:var(--accent);stroke-width:2;fill:none"><line x1="140" y1="40" x2="100" y2="74" marker-end="url(#s6pf)"/><line x1="156" y1="95" x2="204" y2="95" marker-start="url(#s6pf)" marker-end="url(#s6pf)"/><line x1="180" y1="136" x2="180" y2="158" marker-end="url(#s6pf)"/></g>
  <text x="180" y="130" text-anchor="middle" style="fill:var(--muted)">bis zu drei Lesungen, notfalls Vermittlung</text>
  <text x="180" y="178" text-anchor="middle" style="fill:var(--ink);font-weight:600">Beide sagen Ja: erlassen</text><text x="180" y="198" text-anchor="middle" style="fill:var(--ink)">Einer sagt endgültig Nein: gescheitert</text>
</svg><p class="small muted" style="text-align:center;margin-top:0">Eigene Skizze, vereinfacht nach Weidenfeld S. 167</p>`;

LESSONS[106]=[
{id:"se6-1", t:"Folien: Zwei Arten von Organen", html:`
<p>In einem Mietshaus gibt es die Eigentümerversammlung, dort denkt jeder an seine Wohnung. Und es gibt den Hausverwalter, der an das ganze Haus denken soll. Genau so sortiert Schwarz die Organe der EU.</p>
${FIG_ORGANE}
<div class="merk"><b>Die Einteilung auf Folie 5</b><div class="mrows">
<div><span class="ml">Intergouvernemental</span><span><b>Europäischer Rat</b> und <b>Rat der EU</b>. Regierungen verhandeln für <b>nationalstaatliche Partikularinteressen</b>.</span></div>
<div><span class="ml">Supranational</span><span><b>Parlament, Kommission, Gerichtshof</b>. Sie stehen für das <b>europäische Gemeinschaftsinteresse</b>.</span></div></div></div>
<h3>Woher das kommt</h3>
<p>Schon die Montanunion hatte beides: eine <b>Hohe Behörde</b> über den Staaten und daneben einen <b>Ministerrat</b> der Staaten. Die fünf Organe von damals kennst du aus Block V, Lektion 1.</p>
<h3>Sieben offizielle Organe (Weidenfeld, S. 118)</h3>
<ol class="gl"><li>Europäisches Parlament</li><li>Europäischer Rat</li><li>Rat der EU</li><li>Kommission</li><li>Gerichtshof der EU</li><li>Europäische Zentralbank</li><li>Rechnungshof</li></ol>
<ul><li><b>Institutionelles Dreieck:</b> Kommission, Rat und Parlament. Sie machen die Gesetze.</li>
<li><b>Institutionelles Viereck:</b> dazu der Europäische Rat, seit ihn der Vertrag von Lissabon aufgewertet hat.</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Frag bei jedem Organ: Wen vertreten die Leute, die dort sitzen? Die eigene Regierung oder das Ganze?</div>`,
check:[
 {q:"Welche Organe ordnet Folie 5 als intergouvernemental ein?", o:["Kommission und Gerichtshof der Europäischen Union","Rat der EU und Europäisches Parlament","Europäischer Rat und Rat der EU"], a:2, ex:"In beiden sitzen Vertreter der nationalen Regierungen.",
  w:{0:"Beide sollen unabhängig von den Staaten handeln, also supranational.",1:"Das Parlament steht auf der supranationalen Seite."}},
 {q:"Was meint das „institutionelle Dreieck“?", o:["Kommission, Rat und Parlament","Kommission, Gerichtshof und Zentralbank","Europäischer Rat, Rat und Europarat"], a:0, ex:"Diese drei machen zusammen die Gesetze.",
  w:{1:"Gerichtshof und Zentralbank sind Organe, aber nicht Teil des Dreiecks.",2:"Der Europarat gehört gar nicht zur EU."}}
]},
{id:"se6-2", t:"Der Europäische Rat: Die Chefs geben die Richtung vor", html:`
<p>Im Verein trifft sich der Vorstand ein paar Mal im Jahr. Er entscheidet, wohin es geht, und wer welchen Posten bekommt. Die Arbeit machen danach andere. So funktioniert der Europäische Rat.</p>
<div class="merk"><b>Steckbrief (S. 127–131)</b><div class="mrows">
<div><span class="ml">Wer?</span><span>27 <b>Staats- und Regierungschefs</b>, sein Präsident und der Kommissionspräsident. Die beiden letzten haben <b>kein Stimmrecht</b>.</span></div>
<div><span class="ml">Seit wann?</span><span>1974, auf Initiative von <b>Giscard d’Estaing und Helmut Schmidt</b>. Offizielles Organ erst seit Lissabon.</span></div>
<div><span class="ml">Wie oft?</span><span>mindestens zweimal pro Halbjahr, meist in Brüssel</span></div>
<div><span class="ml">Wie?</span><span>fast immer im <b>Konsens</b></span></div></div></div>
<h3>Drei Aufgaben</h3>
<ul><li><b>Lenken:</b> Er beschließt die großen Leitlinien. Gesetze macht er <b>nicht</b>.</li>
<li><b>Wählen:</b> Er schlägt den Kommissionspräsidenten vor, bestimmt seinen eigenen Präsidenten, den Hohen Vertreter für Außenpolitik und die Spitze der EZB.</li>
<li><b>System gestalten:</b> Er entscheidet über Vertiefung und Erweiterung. Weidenfeld nennt ihn deshalb <b>„konstitutionellen Architekten“</b>.</li></ul>
<h3>Der ständige Präsident</h3>
<p>Seit Lissabon wählt der Europäische Rat ihn für <b>zweieinhalb Jahre</b>, einmal ist Wiederwahl möglich. Er soll Kontinuität und ein Gesicht geben. Problem: Es gibt mehrere „Gesichter“, nämlich auch den Kommissionspräsidenten und den Hohen Vertreter.</p>
<h3>Wie kommt eine Einigung zustande?</h3>
<ul><li><b>Verhandlungspakete:</b> Jeder bekommt etwas, abfällig „Kuhhandel“ genannt.</li>
<li><b>Beichtstuhlverfahren:</b> Der Präsident spricht einzeln mit den Unwilligen.</li>
<li><b>Risiko:</b> der kleinste gemeinsame Nenner, zum Beispiel in Nizza 2000.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Präsident ist seit Dezember 2024 António Costa. Ihm gingen Herman Van Rompuy, Donald Tusk und Charles Michel voraus.</div>`,
check:[
 {q:"Was macht der Europäische Rat nicht?", o:["Den Kommissionspräsidenten vorschlagen","Gesetze der EU beschließen","Leitlinien für die Politik festlegen"], a:1, ex:"Er steht über dem Dreieck, das die Gesetze macht.",
  w:{0:"Das gehört zu seiner Wahlfunktion.",2:"Das ist seine Lenkungsfunktion."}},
 {q:"Wozu wurde das Amt des ständigen Präsidenten geschaffen?", o:["Um mehr Kontinuität zu schaffen","Um das Parlament stärker zu kontrollieren","Um die Zahl der Mitglieder zu senken"], a:0, ex:"Vorher wechselte der Vorsitz alle sechs Monate.",
  w:{1:"Er kontrolliert das Parlament nicht, sondern berichtet ihm.",2:"An der Zahl der Staaten ändert das Amt nichts."}}
]},
{id:"se6-3", t:"Der Rat der EU: Minister und ihre Vorarbeiter", html:`
<p>Heute treffen sich die Agrarminister, morgen die Finanzminister. Trotzdem heißt es jedes Mal: Der Rat hat entschieden. Es ist wie eine Schulkonferenz, bei der je nach Thema andere Fachlehrer am Tisch sitzen.</p>
<div class="merk"><b>Steckbrief (S. 131–136)</b><div class="mrows">
<div><span class="ml">Wer?</span><span>ein Vertreter je Staat auf <b>Ministerebene</b>, je nach Fach in <b>zehn Formationen</b></span></div>
<div><span class="ml">Vorsitz</span><span>wechselt <b>alle sechs Monate</b>. Ausnahme: Im Rat für Auswärtige Angelegenheiten führt der <b>Hohe Vertreter</b>.</span></div>
<div><span class="ml">Teampräsidentschaft</span><span>Drei Staaten hintereinander stimmen ihr Programm ab, seit 2007.</span></div></div></div>
<h3>Was macht er?</h3>
<ul><li><b>Gesetze</b> und <b>Haushalt</b>, meist gemeinsam mit dem Parlament</li>
<li><b>Ausführung:</b> Er kontrolliert die Kommission über Ausschüsse aus nationalen Beamten. Das heißt <b>Komitologie</b>.</li>
<li><b>Außen- und Sicherheitspolitik:</b> Hier ist er das zentrale Organ und beschließt in der Regel <b>einstimmig</b>.</li>
<li><b>Koordinieren</b> der Wirtschaftspolitik, etwa bei zu hohen Defiziten</li></ul>
<h3>Wo die Arbeit wirklich passiert</h3>
<p>Der <b>Ausschuss der Ständigen Vertreter</b> (AStV, französisch COREPER) bereitet alles vor. Seine Mitglieder sind so etwas wie Botschafter ihrer Staaten.</p>
<ul><li><b>A-Punkte:</b> schon geklärt, der Rat nickt sie ohne Aussprache ab.</li><li><b>B-Punkte:</b> noch strittig, die Minister müssen verhandeln.</li></ul>
<h3>Intergouvernemental, aber nicht nur</h3>
<p>Weidenfeld sieht im Rat <b>auch supranationale Züge</b>: Weil er oft mit Mehrheit entscheidet, kann ein Staat überstimmt werden und muss sich trotzdem daran halten. Das ergänzt die Einteilung auf Folie 5.</p>
<div class="ergbox"><b>Ergänzung</b>Bis Ende Dezember 2026 hat Irland den Vorsitz, ab dem 1. Januar 2027 Litauen.</div>`,
check:[
 {q:"Was ist ein A-Punkt?", o:["Ein Thema, das nur der Europäische Rat entscheiden darf","Ein Streitpunkt, über den Minister lange verhandeln","Ein geklärtes Thema, das der Rat nur noch annimmt"], a:2, ex:"Die Einigung gelang schon im Ausschuss der Ständigen Vertreter.",
  w:{0:"A und B sortieren nur die Tagesordnung des Rates.",1:"Das wäre ein B-Punkt."}},
 {q:"Warum hat der Rat nach Weidenfeld auch supranationale Züge?", o:["Weil die Bürger seine Mitglieder direkt wählen","Weil Staaten dort überstimmt werden können","Weil die Kommission dort den Vorsitz führt"], a:1, ex:"Mehrheitsbeschlüsse binden auch den, der dagegen war.",
  w:{0:"Direkt gewählt wird nur das Parlament.",2:"Der Vorsitz wechselt unter den Staaten, nur im Außenrat führt der Hohe Vertreter."}}
]},
{id:"se6-4", t:"Abstimmen im Rat: einstimmig oder mit Mehrheit?", html:`
<p>27 Freunde wollen Pizza bestellen. Müssen alle zustimmen, bleibt der Tisch oft leer. Reicht eine Mehrheit, isst einer vielleicht etwas, das er nicht mag. Genau darum streitet die EU seit Jahrzehnten.</p>
<div class="merk"><b>Drei Regeln (S. 136 f.)</b><div class="mrows">
<div><span class="ml">Einfache Mehrheit</span><span>nur bei Verfahrensfragen</span></div>
<div><span class="ml">Qualifizierte Mehrheit</span><span>der Regelfall, etwa im Binnenmarkt</span></div>
<div><span class="ml">Einstimmigkeit</span><span>Außen- und Verteidigungspolitik, Finanzrahmen, Steuern</span></div></div></div>
<h3>Die doppelte Mehrheit</h3>
<ul><li><b>55 %</b> der Staaten</li><li>mit <b>65 %</b> der Bevölkerung</li><li>Zum Blockieren braucht es <b>mindestens vier Staaten</b>.</li></ul>
<p>Die Vier-Staaten-Regel haben die Kleinen durchgesetzt. Drei große Länder allein sollen nichts verhindern können.</p>
<h3>Was vorher galt</h3>
<p>Nach dem Vertrag von Nizza hatte jeder Staat gewichtete Stimmen, Deutschland 29 und Malta 3. Nötig war eine <b>dreifache Mehrheit</b>. Das war schwer zu durchschauen und leicht zu blockieren. Seit November 2014 gilt die doppelte Mehrheit.</p>
<h3>Zwei Notausgänge</h3>
<ul><li><b>Ioannina:</b> Ist eine Minderheit fast groß genug zum Blockieren, wird weiterverhandelt.</li>
<li><b>Brückenklausel (Passerelle):</b> Der Europäische Rat kann einstimmig beschließen, dass in einem Feld künftig die Mehrheit genügt (S. 175).</li></ul>
<p>In der Praxis sucht der Rat fast immer <b>Konsens</b>, auch wenn er abstimmen dürfte.</p>
<div class="merk"><b>Das bleibt hängen</b>Einstimmigkeit schützt jeden Einzelnen. Mehrheit macht alle zusammen handlungsfähig. Beides zugleich geht nicht.</div>`,
check:[
 {q:"14 von 27 Staaten mit 70 % der Bevölkerung sind dafür. Reicht das für die qualifizierte Mehrheit?", o:["Nein, es sind zu wenige Staaten","Ja, denn die Bevölkerung überwiegt deutlich","Nein, es braucht immer alle 27 Staaten"], a:0, ex:"55 % von 27 sind 14,85. Es müssen also mindestens 15 Staaten sein.",
  w:{1:"Beide Hürden müssen erfüllt sein, nicht nur eine.",2:"Das wäre Einstimmigkeit."}},
 {q:"Was bewirkt die Brückenklausel?", o:["Ein Staat darf einen Beschluss für sich ignorieren","Neue Staaten dürfen schneller beitreten","Ein Feld wechselt von Einstimmigkeit zur Mehrheit"], a:2, ex:"Der Wechsel selbst braucht aber Einstimmigkeit.",
  w:{0:"Das ähnelt der konstruktiven Enthaltung in der Außenpolitik.",1:"Beitritte regelt ein eigenes Verfahren."}}
]},
{id:"se6-5", t:"Das Europäische Parlament: Wahl und Alltag", html:`
<p>Ein deutscher Abgeordneter vertritt rund 860.000 Menschen, ein maltesischer nur etwa 79.000. Klingt unfair. Dahinter steckt aber eine Absicht.</p>
<h3>Wie die Sitze verteilt werden</h3>
<p>Das Prinzip heißt <b>degressive Proportionalität</b>: Große Staaten bekommen mehr Sitze, aber weniger pro Kopf. Höchstens 96 (Deutschland), mindestens 6 (etwa Malta).</p>
<ul><li><b>Vorteil:</b> Auch kleine Länder können ihre Parteien abbilden, und das Parlament bleibt arbeitsfähig.</li>
<li><b>Nachteil:</b> Die Wahl ist nicht <b>gleich</b>. Das ist ein Argument für das Demokratiedefizit.</li></ul>
<h3>Die Wahl</h3>
<ul><li>alle fünf Jahre, direkt seit <b>1979</b>, überall Verhältniswahl</li><li>kein einheitliches Verfahren, sondern so viele Einzelwahlen wie Staaten</li>
<li><b>Nationale Nebenwahlen:</b> Es geht oft um Themen von zu Hause, manchmal um einen Denkzettel für die Regierung.</li></ul>
<h3>Der Alltag (S. 126 f.)</h3>
<ul><li><b>Fraktionen</b> nach politischer Richtung, nicht nach Herkunft</li>
<li><b>Arbeitsparlament:</b> Die Hauptarbeit läuft in Ausschüssen. <b>Berichterstatter</b> bereiten ein Thema vor.</li>
<li><b>Keine Regierung und Opposition:</b> Mehrheiten bilden sich von Fall zu Fall. Das gibt Einzelnen Einfluss, macht aber unklar, wer verantwortlich ist.</li>
<li><b>Drei Orte:</b> Straßburg, Brüssel, Luxemburg. Kritiker spotten über einen „Wanderzirkus“. Ändern ginge nur einstimmig.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Weidenfeld nennt noch 751 Sitze und rechnet Großbritannien mit. Seit der Wahl 2024 sind es <b>720</b>. Auch die Fraktionen im Text haben zum Teil den Stand von 2009.</div>`,
check:[
 {q:"Was bedeutet degressive Proportionalität?", o:["Jeder Staat hat genau gleich viele Sitze","Große Staaten haben mehr Sitze, aber weniger je Einwohner","Die Sitze richten sich nur nach der Wahlbeteiligung"], a:1, ex:"So bleiben kleine Staaten sichtbar.",
  w:{0:"Die Spanne reicht von 6 bis 96.",2:"Maßgeblich ist die Einwohnerzahl, abgeschwächt."}},
 {q:"Warum ist im Europäischen Parlament oft unklar, wer verantwortlich ist?", o:["Es gibt keine feste Regierungsmehrheit","Die Abstimmungen im Plenum sind geheim","Die Abgeordneten wechseln jedes Jahr"], a:0, ex:"Mehrheiten bilden sich je nach Thema neu.",
  w:{1:"Das Problem liegt bei den wechselnden Mehrheiten, nicht bei Geheimhaltung.",2:"Gewählt wird für fünf Jahre."}}
]},
{id:"se6-6", t:"Fünf Funktionen des Parlaments", html:`
<p>Ist das Europäische Parlament ein richtiges Parlament? Weidenfeld prüft das wie ein Zeugnis mit fünf Fächern (S. 123–125). Ergebnis: Es hat sich nationalen Parlamenten stark angenähert, aber nicht überall.</p>
<div class="merk"><b>Das Zeugnis</b><div class="mrows">
<div><span class="ml">System gestalten</span><span><b>schwach.</b> Über die Verträge entscheiden die Staaten. Es darf aber Änderungen vorschlagen und muss Beitritten zustimmen.</span></div>
<div><span class="ml">Politik gestalten</span><span><b>stark.</b> In den meisten Feldern gleichberechtigt mit dem Rat, dazu der Haushalt. Kein eigenes Initiativrecht.</span></div>
<div><span class="ml">Wählen</span><span><b>mittel.</b> Es wählt den Kommissionspräsidenten auf Vorschlag und stimmt der ganzen Kommission zu.</span></div>
<div><span class="ml">Kontrollieren</span><span><b>stark gegenüber der Kommission.</b> Mit Zweidrittelmehrheit kann es sie stürzen.</span></div>
<div><span class="ml">Repräsentieren</span><span><b>problematisch.</b> Es gibt kaum eine europäische Öffentlichkeit.</span></div></div></div>
<h3>Drei Fälle zum Merken</h3>
<ul><li><b>1984, Spinelli-Entwurf:</b> Das Parlament legt eine europäische Verfassung vor. Unverbindlich, aber sie macht Druck.</li>
<li><b>1999, Kommission Santer:</b> Nach einem Korruptionsskandal droht das Parlament mit dem Misstrauen. Die Kommission tritt zurück.</li>
<li><b>2004 und 2010, Barroso:</b> Er muss Kandidaten austauschen, weil das Parlament sonst die ganze Kommission ablehnt.</li></ul>
<h3>Indirektes Initiativrecht</h3>
<p>Das Parlament kann die Kommission auffordern, ein Gesetz vorzuschlagen. Sie muss innerhalb von <b>drei Monaten</b> antworten und ein Nein ausführlich begründen.</p>
<div class="merk"><b>Das bleibt hängen</b>Mitentscheiden und kontrollieren kann es wie ein Vollparlament. Anfangen darf es nicht, und eine Regierung aus seiner Mitte stellt es auch nicht.</div>`,
check:[
 {q:"Bei welcher Funktion ist das Parlament nach Weidenfeld rechtlich eher schwach?", o:["Bei der Mitentscheidung über Gesetze","Bei der Kontrolle der Kommission","Bei der Gestaltung der Verträge"], a:2, ex:"Über Zuständigkeiten entscheiden die souveränen Staaten selbst.",
  w:{0:"Hier ist es dem Rat meist gleichgestellt.",1:"Hier sind seine Rechte am stärksten."}},
 {q:"Was zeigt der Fall Santer von 1999?", o:["Der Rat kann einzelne Abgeordnete entlassen","Schon die Drohung mit dem Misstrauen wirkt","Das Parlament darf selbst Gesetze vorschlagen"], a:1, ex:"Die Kommission trat zurück, bevor ein Misstrauensvotum erfolgreich war.",
  w:{0:"Abgeordnete entlässt niemand, sie sind gewählt.",2:"Dieses Recht hat nur die Kommission."}}
]},
{id:"se6-7", t:"Die Kommission: Motor, Hüterin, Exekutive", html:`
<p>Stell dir jemanden vor, der im Verein alle Anträge schreibt, die Beschlüsse umsetzt und aufpasst, dass sich alle an die Satzung halten. Entscheiden dürfen andere. Das ist die Kommission.</p>
<div class="merk"><b>Vier Aufgaben (S. 140–143)</b><div class="mrows">
<div><span class="ml">Motor</span><span><b>Initiativmonopol:</b> Fast jedes Gesetz beginnt mit ihrem Vorschlag.</span></div>
<div><span class="ml">Exekutive</span><span>Sie führt Gesetze und den Haushalt aus.</span></div>
<div><span class="ml">Hüterin der Verträge</span><span>Sie klagt gegen Staaten, die EU-Recht verletzen.</span></div>
<div><span class="ml">Außenvertretung</span><span>Sie verhandelt etwa Handelsverträge.</span></div></div></div>
<h3>Wie kommt sie ins Amt?</h3>
<ol class="gl"><li>Der <b>Europäische Rat</b> schlägt einen Präsidenten vor und berücksichtigt die Europawahl.</li>
<li>Das <b>Parlament</b> wählt ihn. Fällt er durch, kommt ein neuer Vorschlag.</li>
<li>Die Regierungen nennen je <b>einen Kommissar</b>, abgestimmt mit dem Präsidenten.</li>
<li>Das <b>Parlament</b> stimmt über die Kommission <b>als Ganzes</b> ab.</li>
<li>Der <b>Europäische Rat</b> ernennt sie für <b>fünf Jahre</b>.</li></ol>
<h3>Drei Ebenen</h3>
<ul><li><b>Kollegium:</b> 27 Kommissare. Jeder hat sein Fach (Ressortprinzip), nach außen stehen alle zu jedem Beschluss (Kollegialitätsprinzip).</li>
<li><b>Kabinette:</b> kleine Beraterteams der Kommissare</li><li><b>Generaldirektionen:</b> die Verwaltung, ähnlich wie Ministerien</li></ul>
<h3>Der wunde Punkt</h3>
<p>Kommissare sollen unabhängig sein. Wer eine zweite Amtszeit will, braucht aber das Wohlwollen seiner Regierung. Eine Verkleinerung der Kommission war geplant, scheiterte jedoch: Nach dem Nein der Iren zum Vertrag von Lissabon blieb es bei <b>einem Kommissar pro Land</b>.</p>
<h3>Hoher Vertreter mit „Doppelhut“</h3>
<p>Er ist <b>Vizepräsident der Kommission</b> und leitet zugleich den <b>Rat für Auswärtige Angelegenheiten</b>. So soll die EU nach außen mit einer Stimme sprechen.</p>
<div class="ergbox"><b>Ergänzung</b>Präsidentin ist seit 2019 Ursula von der Leyen. Hohe Vertreterin ist seit Dezember 2024 Kaja Kallas aus Estland. Das Buch nennt noch ihren Vorgänger Josep Borrell.</div>`,
check:[
 {q:"Warum heißt die Kommission „Hüterin der Verträge“?", o:["Sie verklagt Staaten, die EU-Recht verletzen","Sie bewahrt die Originale der Gründungsverträge auf","Sie beschließt allein, wie Verträge geändert werden"], a:0, ex:"Das geschieht im Vertragsverletzungsverfahren vor dem Gerichtshof.",
  w:{1:"Gemeint ist die Kontrolle, nicht die Aufbewahrung.",2:"Über Änderungen entscheiden die Mitgliedstaaten."}},
 {q:"Worüber stimmt das Parlament bei der neuen Kommission ab?", o:["Über jeden Kommissar einzeln","Nur über die Vizepräsidenten","Über die Kommission als Ganzes"], a:2, ex:"Trotzdem kann die Drohung mit einem Nein einzelne Kandidaten verhindern.",
  w:{0:"Einzeln ablehnen kann es sie rechtlich nicht.",1:"Die ernennt der Präsident selbst."}}
]},
{id:"se6-8", t:"Der Gerichtshof: Schiedsrichter und heimlicher Motor", html:`
<p>Ein italienischer Anwalt will 1964 eine kleine Stromrechnung nicht bezahlen. Am Ende steht ein Urteil, das bis heute das Verhältnis von EU und Staaten bestimmt.</p>
<div class="merk"><b>Steckbrief (S. 144–147)</b><div class="mrows">
<div><span class="ml">Aufgabe</span><span>EU-Recht einheitlich auslegen und anwenden</span></div>
<div><span class="ml">Wer?</span><span>ein Richter je Staat, <b>sechs Jahre</b>, von den Regierungen im Einvernehmen ernannt. Das Parlament spielt keine Rolle.</span></div>
<div><span class="ml">Dazu</span><span><b>Generalanwälte</b> schreiben unabhängige Vorschläge, das <b>Gericht</b> entlastet den Gerichtshof.</span></div>
<div><span class="ml">Wo?</span><span>Luxemburg</span></div></div></div>
<h3>Vier Verfahren</h3>
<ul><li><b>Vertragsverletzung:</b> meist Kommission gegen Staat</li><li><b>Nichtigkeit:</b> Verstößt ein EU-Rechtsakt gegen EU-Recht?</li>
<li><b>Untätigkeit:</b> Hätte ein Organ handeln müssen?</li><li><b>Vorabentscheidung:</b> Ein nationales Gericht fragt, wie EU-Recht zu verstehen ist, und urteilt dann selbst.</li></ul>
<h3>Zwei Urteile, die alles veränderten</h3>
<ul><li><b>Van Gend &amp; Loos (1963):</b> EU-Recht wirkt <b>direkt</b>, auch Einzelne können sich darauf berufen.</li>
<li><b>Costa/ENEL (1964):</b> EU-Recht hat <b>Vorrang</b> vor nationalem Recht.</li></ul>
<h3>Zu politisch?</h3>
<p>Der Gerichtshof entscheidet im Zweifel eher <b>integrationsfreundlich</b>. Kritiker werfen ihm eine zu aktive Rolle vor (judicial activism). Er kann aber nie von selbst loslegen: Er braucht immer eine <b>Klage oder Anfrage</b>. Für die Außen- und Sicherheitspolitik ist er nicht zuständig.</p>
<div class="ergbox"><b>Ergänzung</b>Seit dem Buch hat sich zweierlei geändert: Das Gericht für den öffentlichen Dienst gibt es seit 2016 nicht mehr. Und es arbeiten inzwischen elf Generalanwälte am Gerichtshof.</div>`,
check:[
 {q:"Was entschied der Gerichtshof im Fall Costa/ENEL?", o:["Bürger dürfen Kommissare direkt verklagen","EU-Recht geht nationalem Recht vor","Strompreise legt künftig die Kommission fest"], a:1, ex:"Sonst würde EU-Recht in jedem Land anders gelten.",
  w:{0:"Um Kommissare ging es nicht.",2:"Der Strompreis war nur der Anlass."}},
 {q:"Ein deutsches Gericht weiß nicht, wie eine EU-Regel gemeint ist. Was hilft?", o:["Das Vorabentscheidungsverfahren","Die Untätigkeitsklage","Das Vertragsverletzungsverfahren"], a:0, ex:"Der Gerichtshof klärt die Auslegung, das deutsche Gericht fällt das Urteil.",
  w:{1:"Die richtet sich gegen Organe, die nicht handeln.",2:"Das leitet in der Regel die Kommission gegen einen Staat ein."}}
]},
{id:"se6-9", t:"EZB, Rechnungshof und die Berater", html:`
<p>Neben den fünf bekannten Organen gibt es zwei weitere und eine Reihe von Beratern. Für den Essay genügt der Überblick.</p>
<div class="merk"><b>Zwei Organe (S. 147–150)</b><div class="mrows">
<div><span class="ml">Zentralbank (EZB)</span><span>Frankfurt, seit 1998. Geldpolitik für den Euro. Oberstes Ziel: <b>stabile Preise</b>. <b>Unabhängig</b> von Staaten und Organen.</span></div>
<div><span class="ml">Rechnungshof</span><span>Luxemburg, seit 1977. Prüft Einnahmen und Ausgaben der EU.</span></div></div></div>
<h3>Wer entscheidet in der EZB?</h3>
<ul><li><b>EZB-Rat:</b> Direktorium plus Chefs der nationalen Zentralbanken im Euroraum. Er legt den Kurs fest.</li>
<li><b>Direktorium:</b> sechs Personen für acht Jahre, ohne Wiederwahl. Es führt aus.</li></ul>
<p>Deutschland setzte das Vorbild der Bundesbank durch. In der Eurokrise kaufte die EZB Staatsanleihen verschuldeter Länder. Weidenfeld schreibt, sie sei damit vom unangreifbaren Wächter zu einem <b>Akteur unter vielen</b> geworden. Zwei führende deutsche Notenbanker gaben 2011 ihre Ämter ab.</p>
<h3>Wer berät? (S. 153–156)</h3>
<ul><li><b>Wirtschafts- und Sozialausschuss:</b> Arbeitgeber, Arbeitnehmer, verschiedene Interessen</li>
<li><b>Ausschuss der Regionen:</b> Länder, Regionen und Kommunen, seit Maastricht</li>
<li><b>Agenturen:</b> Fachaufgaben, zum Beispiel <b>Frontex</b> in Warschau für die Außengrenzen</li></ul>
<p>Beide Ausschüsse werden angehört, <b>entscheiden aber nichts</b>. Darum suchen Verbände und Länder eigene Wege nach Brüssel.</p>
<h3>Lobbyismus (S. 156–159)</h3>
<p>Schätzungen reichen von 15.000 bis 25.000 Interessenvertretern. Am liebsten setzen sie früh an, also bei der <b>Kommission</b>, weil sie die Vorschläge schreibt.</p>
<ul><li><b>Nutzen:</b> Die EU braucht Fachwissen.</li><li><b>Kritik:</b> wenig transparent, Übergewicht der Industrie. Darum gibt es ein Lobbyregister.</li></ul>`,
check:[
 {q:"Was ist das vorrangige Ziel der EZB?", o:["Hohes Wirtschaftswachstum in allen Staaten","Niedrige Schulden der Mitgliedstaaten","Stabile Preise im Euroraum"], a:2, ex:"Die Wirtschaftspolitik zu unterstützen kommt erst an zweiter Stelle.",
  w:{0:"Das kann sie nur nachrangig unterstützen.",1:"Für Staatshaushalte sind die Staaten selbst zuständig."}},
 {q:"Warum wenden sich Lobbyisten zuerst an die Kommission?", o:["Sie entscheidet am Ende allein","Sie schreibt die Gesetzesvorschläge","Sie vergibt die Sitze im Parlament"], a:1, ex:"Je früher man mitredet, desto mehr lässt sich ändern.",
  w:{0:"Am Ende entscheiden Rat und Parlament.",2:"Die Sitze vergeben die Wähler."}}
]},
{id:"se6-10", t:"Regeln des EU-Rechts: Was darf Brüssel?", html:`
<p>Ein Babysitter darf nur, was die Eltern erlaubt haben. Was erlaubt ist, gilt dann aber auch gegen den Willen der Kinder. So ähnlich ist es mit der EU und ihren Staaten.</p>
<div class="merk"><b>Drei Prinzipien (S. 160–163)</b><div class="mrows">
<div><span class="ml">Begrenzte Einzelermächtigung</span><span>Die EU darf nur, was die Staaten ihr <b>ausdrücklich</b> übertragen haben. Sie hat keine <b>Kompetenz-Kompetenz</b>.</span></div>
<div><span class="ml">Vorrang</span><span>Wo sie zuständig ist, geht EU-Recht nationalem Recht vor.</span></div>
<div><span class="ml">Subsidiarität</span><span>Außerhalb ihrer ausschließlichen Zuständigkeit handelt sie nur, wenn die Staaten es nicht ausreichend können.</span></div></div></div>
<h3>Das Frühwarnsystem</h3>
<p>Nationale Parlamente haben <b>acht Wochen</b>, um gegen einen Entwurf die Subsidiarität geltend zu machen. Tut das <b>ein Drittel</b>, muss der Entwurf überprüft werden. Bei Innerem und Justiz genügt ein Viertel.</p>
<h3>Zwei Stufen des Rechts</h3>
<ul><li><b>Primärrecht:</b> die Verträge, faktisch eine Art Verfassung</li><li><b>Sekundärrecht:</b> alles, was die Organe daraus machen</li></ul>
<div class="merk"><b>Rechtsakte (S. 164)</b><div class="mrows">
<div><span class="ml">Verordnung</span><span>gilt sofort und überall</span></div>
<div><span class="ml">Richtlinie</span><span>gibt nur das <b>Ziel</b> vor, die Staaten setzen sie mit einem eigenen Gesetz um</span></div>
<div><span class="ml">Beschluss</span><span>gilt für einen Einzelfall</span></div>
<div><span class="ml">Empfehlung, Stellungnahme</span><span>unverbindlich</span></div></div></div>
<p>Alles zusammen heißt <b>acquis communautaire</b>. Wer beitritt, muss ihn komplett übernehmen.</p>
<div class="merk"><b>Das bleibt hängen</b>Die Staaten sind die <b>„Herren der Verträge“</b>. Innerhalb der Verträge sind sie aber gebunden.</div>
<div class="ergbox"><b>Ergänzung</b>Das Bundesverfassungsgericht erkennt den Vorrang nicht unbegrenzt an. Was es prüft, steht in Block V, Lektion 12.</div>`,
check:[
 {q:"Was heißt „keine Kompetenz-Kompetenz“?", o:["Die EU kann ihre Zuständigkeiten nicht selbst erweitern","Die EU darf in keinem Bereich verbindliche Regeln setzen","Die EU hat keine fachlich geeigneten Beamten"], a:0, ex:"Neue Zuständigkeiten müssen die Staaten übertragen.",
  w:{1:"In übertragenen Bereichen darf sie das sehr wohl.",2:"Kompetenz meint hier Zuständigkeit, nicht Können."}},
 {q:"Ein EU-Rechtsakt nennt ein Ziel, jedes Land schreibt dafür ein eigenes Gesetz. Was ist das?", o:["Eine Verordnung","Ein Beschluss","Eine Richtlinie"], a:2, ex:"Die Staaten bekommen dafür eine Frist.",
  w:{0:"Die gilt sofort, ohne eigenes Gesetz.",1:"Der regelt einen Einzelfall."}}
]},
{id:"se6-11", t:"So entsteht ein EU-Gesetz", html:`
<p>Zwei Lehrkräfte müssen sich auf eine Klassenarbeit einigen, den Entwurf schreibt eine dritte Person. Er wandert hin und her, bis beide unterschreiben oder das Ganze platzt.</p>
${FIG_GESETZ}
<h3>Das ordentliche Gesetzgebungsverfahren (S. 165–168)</h3>
<ol class="gl"><li><b>Vorschlag</b> der Kommission</li>
<li><b>Erste Lesung:</b> Das Parlament legt seinen Standpunkt fest. Stimmt der Rat zu, ist das Gesetz fertig.</li>
<li><b>Zweite Lesung:</b> Der Rat hat einen eigenen Standpunkt, das Parlament antwortet binnen drei Monaten.</li>
<li><b>Vermittlungsausschuss:</b> Rat und Parlament sitzen in gleicher Zahl zusammen, sechs Wochen lang.</li>
<li><b>Dritte Lesung:</b> Beide sagen Ja, oder das Gesetz ist gescheitert.</li></ol>
<p>Früher hieß das <b>Mitentscheidungsverfahren</b>, eingeführt mit Maastricht. Seit Lissabon ist es der Regelfall.</p>
<h3>Triloge: die Abkürzung</h3>
<p>In der Praxis treffen sich <b>kleine Runden</b> aus Kommission, Rat und Parlament informell und suchen einen Kompromiss. In den Verträgen steht davon nichts.</p>
<h3>Besonderes Verfahren</h3>
<ul><li><b>Zustimmung:</b> Das Parlament kann nur Ja oder Nein sagen, etwa beim Beitritt neuer Staaten.</li>
<li><b>Anhörung:</b> Es wird gefragt, der Rat ist aber nicht gebunden, etwa bei manchen Fragen der sozialen Sicherheit.</li></ul>
<h3>Zwei Trends</h3>
<p>Das Parlament entscheidet immer öfter mit, und der Rat stimmt immer öfter mit Mehrheit ab. Beides macht die EU <b>supranationaler</b>.</p>
<div class="ergbox"><b>Ergänzung: Beispiel vom Dezember 2026</b>Die Kommission schlug im Dezember 2025 vor, Europas Finanzmärkte enger zusammenzuführen und stärker gemeinsam zu beaufsichtigen. Der Rat legte am 9. November 2026 seine Verhandlungslinie fest, der Wirtschaftsausschuss des Parlaments folgte am 7. Dezember. Als Nächstes stehen Triloge an.</div>`,
check:[
 {q:"Was ist ein Trilog?", o:["Die dritte Lesung im Plenum des Parlaments","Ein informelles Treffen dreier Organe","Ein Gipfel von drei Regierungschefs"], a:1, ex:"Kommission, Rat und Parlament sind dabei. Dort lässt sich leichter ein Kompromiss finden als im großen Ausschuss.",
  w:{0:"Die ist Teil des förmlichen Verfahrens.",2:"Es geht um Organe, nicht um einzelne Staaten."}},
 {q:"Der Rat fragt das Parlament, darf aber anders entscheiden. Welches Verfahren ist das?", o:["Das Anhörungsverfahren","Das Zustimmungsverfahren","Das ordentliche Gesetzgebungsverfahren"], a:0, ex:"Es ist die schwächste Form der Beteiligung.",
  w:{1:"Dort kann das Parlament mit einem Nein alles stoppen.",2:"Dort sind beide gleichberechtigt."}}
]},
{id:"se6-12", t:"Sonderregeln: Geld, Außenpolitik, Verträge", html:`
<p>Beim Alltag darf die Mehrheit entscheiden. Geht es um Geld, Sicherheit oder die Satzung selbst, wollen die Staaten das letzte Wort behalten. An diesen drei Stellen ist die EU besonders <b>intergouvernemental</b>.</p>
<h3>Geld (S. 168–172)</h3>
<ul><li><b>Ausgaben:</b> Rat und Parlament gemeinsam. Beim jährlichen Haushalt kann sich am Ende das Parlament durchsetzen.</li>
<li><b>Einnahmen:</b> Die Staaten allein, einstimmig. Das Parlament wird nur angehört. Eine eigene EU-Steuer gibt es nicht.</li>
<li><b>Mehrjähriger Finanzrahmen:</b> einstimmig im Rat, mit Zustimmung des Parlaments</li></ul>
<h3>Außen- und Sicherheitspolitik (S. 172 f.)</h3>
<p>Der Europäische Rat gibt Leitlinien vor, der Rat beschließt, meist <b>einstimmig</b>. Kommission und Parlament haben wenig zu sagen, der Gerichtshof ist nicht zuständig.</p>
<ul><li><b>Konstruktive Enthaltung:</b> Ein Staat macht nicht mit, blockiert die anderen aber auch nicht.</li></ul>
<h3>Verträge ändern (S. 174 f.)</h3>
<ol class="gl"><li><b>Entwurf</b> von einer Regierung, dem Parlament oder der Kommission</li>
<li><b>Konvent</b> berät und empfiehlt. Darauf verzichten geht nur, wenn das Parlament zustimmt.</li>
<li><b>Regierungskonferenz</b> entscheidet.</li><li><b>Ratifizierung</b> in allen Staaten, teils mit Volksabstimmung</li></ol>
<p>Einfacher geht es mit dem <b>vereinfachten Verfahren</b> oder der <b>Brückenklausel</b>. Bei ihr reicht das Veto eines einzigen nationalen Parlaments, um sie zu stoppen.</p>
<h3>Offene Methode der Koordinierung</h3>
<p>Die Staaten setzen sich gemeinsame Ziele, vergleichen sich und lernen voneinander, <b>freiwillig</b>. Beispiele sind Beschäftigung und Bildung. Befürworter loben die Flexibilität, Kritiker vermissen Verbindlichkeit.</p>
<div class="ergbox"><b>Ergänzung</b>Weidenfeld schreibt, die EU dürfe keine Schulden machen. Für den Corona-Fonds nahm die Kommission ab 2021 erstmals in großem Umfang Kredite auf, ausdrücklich als Ausnahme.</div>`,
check:[
 {q:"Wer bestimmt über die Einnahmen der EU?", o:["Das Parlament mit einfacher Mehrheit","Die Kommission im Rahmen des Haushaltsplans","Die Mitgliedstaaten, und zwar einstimmig"], a:2, ex:"Das Parlament wird dabei nur angehört.",
  w:{0:"Es bestimmt bei den Ausgaben mit.",1:"Sie führt den Haushalt aus, legt aber die Einnahmen nicht fest."}},
 {q:"Was ist eine konstruktive Enthaltung?", o:["Ein Staat verlässt aus Protest den Saal","Ein Staat macht nicht mit, lässt die anderen aber handeln","Ein Staat verschiebt die Abstimmung um ein Jahr"], a:1, ex:"Er erkennt an, dass der Beschluss die EU bindet.",
  w:{0:"Es ist ein geregeltes Verfahren, kein Protest.",2:"Der Beschluss kommt sofort zustande."}}
]},
{id:"se6-13", t:"Folien: Was ist die EU eigentlich?", html:`
<p>Ein Schnabeltier legt Eier, säugt aber seine Jungen. Es passt in keine Schublade. Schwarz sagt über die EU am Ende etwas Ähnliches: Sie ist <b>sui generis</b>, eine Regierungsform eigener Art.</p>
<h3>Mehrebenensystem (Folie 6)</h3>
<p>Drei Ebenen sind miteinander verbunden:</p>
<ul><li><b>Europäisch:</b> die Organe der EU</li><li><b>National:</b> 27 Staaten mit Regierungen, Parlamenten, Parteien, nicht-staatlichen Akteuren und öffentlicher Meinung</li>
<li><b>Sub-national:</b> dasselbe noch einmal innerhalb der Staaten, also Länder und Kommunen</li></ul>
<h3>Governance (Folie 7)</h3>
<p>Die Kommission meinte 2001 mit <b>Governance</b> die Regeln, Verfahren und Verhaltensweisen, nach denen auf europäischer Ebene Macht ausgeübt wird. Fünf Maßstäbe nennt sie:</p>
<ol class="gl"><li>Offenheit</li><li>Partizipation</li><li>Verantwortlichkeit</li><li>Wirksamkeit</li><li>Kohärenz</li></ol>
<p>Diese Liste kannst du im Essay als <b>Prüfraster</b> benutzen.</p>
<h3>Staatenverbund (Folie 8)</h3>
<p>Der Begriff stammt aus dem Maastricht-Urteil des Bundesverfassungsgerichts (BVerfGE 89, 155). Die EU verbindet demnach <b>staatlich organisierte Völker</b> immer enger, stützt sich aber nicht auf ein <b>europäisches Staatsvolk</b>.</p>
<h3>Das Fazit von Schwarz (Folie 12)</h3>
<ul><li>Die EU ist ein <b>hochkomplexes Mehrebenensystem</b>.</li><li>Verschiedene Arten zu entscheiden bestehen <b>gleichzeitig</b>, verteilt auf viele Ebenen und Akteure. Das gibt es so nur hier.</li>
<li>Wohin sich der Staatenverbund entwickelt, <b>bleibt offen</b>.</li></ul>
<div class="ergbox"><b>Ergänzung</b>Zwischen <b>Bundesstaat</b> (die EU wäre selbst ein Staat) und <b>Staatenbund</b> (lose Verbindung souveräner Staaten) liegt der Staatenverbund. Das Urteil stammt von 1993. Mehr dazu in der Vorlesung, Sitzung 3 und 7.</div>`,
check:[
 {q:"Warum ist die EU für das Bundesverfassungsgericht kein Staat?", o:["Ihr fehlt ein europäisches Staatsvolk","Ihr fehlen eigene Gesetze und Gerichte","Ihr fehlt eine gemeinsame Währung"], a:0, ex:"Sie verbindet Völker, die weiter in eigenen Staaten leben.",
  w:{1:"Beides hat die EU.",2:"Viele Staaten der EU teilen den Euro."}},
 {q:"Was macht die EU laut Fazit zu einem System eigener Art?", o:["Sie hat mehr Einwohner als jeder Staat der Welt","Sie kommt völlig ohne nationale Regierungen aus","Verschiedene Entscheidungsarten gelten gleichzeitig"], a:2, ex:"Dazu verteilen sie sich auf viele Ebenen und Akteure.",
  w:{0:"Das stimmt nicht und steht dort auch nicht.",1:"Die Regierungen sitzen in zwei Organen."}}
]},
{id:"se6-14", t:"Folien: Wie könnte sich die EU ändern?", html:`
<p>Drei Folien zeigen drei Wege zu einer Reform. Einmal fragen die Bürger, einmal beraten die Politiker, und einmal sagt die Kommission: Fangen wir mit dem an, was schon geht.</p>
<h3>Weg 1: Bürger fragen (Folie 9)</h3>
<p>Die <b>Konferenz zur Zukunft Europas</b> (CoFoE) lief vom <b>9. Mai 2021 bis 9. Mai 2022</b>. Drei Zahnräder griffen ineinander:</p>
<ul><li><b>Digitale Plattform</b> für Ideen</li><li><b>Bürgerforen</b></li><li><b>Plenarversammlung</b></li></ul>
<p>Dazu kamen dezentrale Veranstaltungen. Es ging um neun Themen, von Klima und Gesundheit bis Demokratie und Migration.</p>
<h3>Weg 2: Konvent (Folie 10)</h3>
<p>Nach <b>Art. 48 Abs. 3 EUV</b> beruft der Präsident des Europäischen Rates einen Konvent ein, wenn der Europäische Rat die Prüfung von Änderungen mit <b>einfacher Mehrheit</b> beschließt. Mitglieder kommen aus:</p>
<ol class="gl"><li>nationalen Parlamenten</li><li>den Staats- und Regierungschefs</li><li>dem Europäischen Parlament</li><li>der Kommission</li></ol>
<h3>Weg 3: Nutzen, was schon geht (Folie 11)</h3>
<p>In ihren Leitlinien von <b>2024</b> kündigt die Kommission Vorschläge an, damit die EU handlungsfähiger wird, auch mit mehr Mitgliedern. Sie will sich auf das konzentrieren, was <b>schon jetzt möglich</b> ist und breite Zustimmung findet.</p>
<div class="ergbox"><b>Ergänzung: Was daraus wurde</b><ul><li>Die Konferenz endete mit <b>49 Vorschlägen</b>, manche davon bräuchten neue Verträge.</li>
<li>Das Parlament legte im <b>November 2023</b> eigene Entwürfe vor und verlangte einen Konvent. Einberufen wurde bisher keiner.</li>
<li>Die Kommission lieferte ihre Vorschläge im <b>Oktober 2026</b>. Das ist der Fall in der letzten Lektion.</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>Den Konvent zu starten ist leicht, eine einfache Mehrheit genügt. Schwer ist das Ende: Neue Verträge müssen alle Staaten ratifizieren.</div>`,
check:[
 {q:"Welche Mehrheit braucht der Europäische Rat, damit ein Konvent einberufen wird?", o:["Eine Zweidrittelmehrheit","Eine einfache Mehrheit","Die Zustimmung aller Staaten"], a:1, ex:"So steht es in Art. 48 Abs. 3 EUV.",
  w:{0:"Diese Hürde gibt es beim Misstrauen gegen die Kommission.",2:"Einstimmig müssen erst die neuen Verträge angenommen werden."}},
 {q:"Welche drei Teile hatte die Konferenz zur Zukunft Europas?", o:["Kommission, Rat und Gerichtshof","Volksabstimmung, Konvent und Regierungskonferenz","Plattform, Bürgerforen und Plenarversammlung"], a:2, ex:"Auf der Folie greifen sie wie Zahnräder ineinander.",
  w:{0:"Das sind Organe der EU.",1:"Eine Volksabstimmung gehörte nicht dazu."}}
]},
{id:"se6-15", t:"Empfehlung: McCormick und die Machtfrage", html:`
${EMPF("McCormick (2020), European Union Politics, Kapitel 10 bis 14, S. 158–243, englisch")}
<div class="litbox"><p>John McCormick stellt bei jedem Organ dieselbe Frage: Womit in einem normalen Staat lässt es sich vergleichen? Die Antwort ist fast immer: ein bisschen, aber nicht ganz.</p>
<div class="merk"><b>Fünf Vergleiche</b><div class="mrows">
<div><span class="ml">Kommission</span><span>Regierung <b>und</b> Verwaltung, aber nicht direkt gewählt und mit wenig eigener Entscheidungsmacht</span></div>
<div><span class="ml">Ministerrat</span><span>fast ein <b>Senat</b>, also eine zweite Kammer. Die Regierungen wollen ihre Macht darin aber nicht abgeben.</span></div>
<div><span class="ml">Parlament</span><span>fast ein Parlament, kann aber <b>keine Regierung</b> bilden oder stürzen wie im Nationalstaat</span></div>
<div><span class="ml">Europäischer Rat</span><span><b>„board of directors“</b>, ein Aufsichtsrat mit wenigen Regeln: flexibel, informell, Details macht er nicht</span></div>
<div><span class="ml">Gerichtshof</span><span>mächtigstes internationales Gericht, aber ohne eigene Mittel, Urteile <b>durchzusetzen</b></span></div></div></div>
<h3>Kein Organ ist nur das eine</h3>
<p>Für McCormick ist keines der fünf Organe rein intergouvernemental oder supranational. Am klarsten <b>supranational</b> ist der Gerichtshof. Der Ministerrat hat von beidem etwas.</p>
<p>Er schlägt ein drittes Wort vor: <b>konföderal</b>. Die Bürger sind im Rat nur <b>indirekt</b> vertreten, über ihre Regierungen.</p>
<h3>Spitzenkandidaten: Wer bestimmt den Kommissionspräsidenten?</h3>
<ul><li><b>2014:</b> Die Parteien stellen Spitzenkandidaten auf. Juncker gewinnt mit der EVP und wird Präsident.</li>
<li><b>2019:</b> Der Spitzenkandidat Manfred Weber findet keine Mehrheit. Der Europäische Rat schlägt <b>Ursula von der Leyen</b> vor.</li></ul>
<p>McCormick sieht darin einen Machtkampf: Das Parlament beruft sich auf die Wähler, die Staaten holen sich Einfluss zurück.</p></div>
<div class="ergbox"><b>Ergänzung</b>2024 trat von der Leyen selbst als Spitzenkandidatin der EVP an und wurde wiedergewählt.</div>`,
check:[
 {q:"Welches Organ hält McCormick für am klarsten supranational?", o:["Den Gerichtshof","Den Ministerrat","Den Europäischen Rat"], a:0, ex:"Richter vertreten keine Regierung und stützen sich auf die Verträge.",
  w:{1:"Dort verteidigen Minister auch nationale Interessen.",2:"Den nennt er klar zwischenstaatlich geprägt."}},
 {q:"Was zeigte sich 2019 bei der Wahl der Kommissionspräsidentin?", o:["Das Parlament setzte seinen Kandidaten durch","Der Europäische Rat überging den Spitzenkandidaten","Die Bürger wählten die Präsidentin direkt"], a:1, ex:"Statt Manfred Weber wurde Ursula von der Leyen vorgeschlagen.",
  w:{0:"So lief es 2014 bei Juncker.",2:"Eine Direktwahl gibt es nicht."}}
]},
{id:"se6-16", t:"Fallwissen: Soll das Veto fallen?", html:`
<p class="small muted">Diese Lektion ist komplett Ergänzung. Sie liefert dir einen aktuellen Fall zu den Organen, passend zu Folie 11. Stand 28.12.2026, Ende Januar noch einmal prüfen.</p>
<p>Ein Land sagt Nein, und 26 andere kommen nicht weiter. Das passiert in der Außenpolitik immer wieder. Seit 2026 wird ernsthaft darüber gestritten, ob Mehrheiten genügen sollen.</p>
<div class="ergbox"><b>Was geschah</b><ol class="gl">
<li><b>Frühjahr 2026:</b> Ungarn blockiert unter Viktor Orbán ein EU-Darlehen von 90 Milliarden Euro für die Ukraine. Im April verliert Orbán die Wahl.</li>
<li><b>Direkt danach:</b> Kommissionspräsidentin von der Leyen fordert qualifizierte Mehrheiten in der Außenpolitik. Außenminister Wadephul unterstützt das.</li>
<li><b>6. Oktober:</b> Die Kommission legt das Papier <b>„Bereit für eine größere Union“</b> vor.</li>
<li><b>15./16. Oktober:</b> Der Europäische Rat nimmt es nur <b>zur Kenntnis</b>. Der Rat soll es prüfen.</li>
<li><b>15. Dezember:</b> Auch der Rat nimmt es zur Kenntnis. Entschieden ist nichts.</li></ol></div>
<div class="ergbox"><b>Was die Kommission will</b><ul>
<li><b>Brückenklauseln</b> nutzen, etwa bei Sanktionen, Menschenrechten, zivilen Missionen und gegen Steuerbetrug</li>
<li>Zwischenschritte in <b>Beitrittsverhandlungen</b> mit Mehrheit beschließen. Der Beitritt selbst bleibt einstimmig.</li>
<li><b>keine</b> neuen Verträge, solange die alten genügen</li></ul></div>
<div class="ergbox"><b>Dafür</b><ul><li>Ein einzelner Staat kann nicht mehr alle aufhalten oder Gegenleistungen erzwingen.</li><li>Mit mehr als 27 Mitgliedern wird Einstimmigkeit noch schwerer.</li><li>Auch bei Mehrheitsregeln sucht der Rat meist Konsens.</li></ul></div>
<div class="ergbox"><b>Dagegen</b><ul><li>Außenpolitik gehört zum Kern der Souveränität. Kleine Staaten fürchten, überstimmt zu werden.</li><li>Einstimmige Beschlüsse wirken geschlossener. So argumentiert Österreichs Kanzler Stocker.</li><li>Wer überstimmt wird, setzt Beschlüsse vielleicht nur widerwillig um.</li></ul></div>
<div class="merk"><b>Das bleibt hängen</b>Das Paradox: Um die Einstimmigkeit abzuschaffen, müssen alle zustimmen. Die supranationale Kommission drängt, die intergouvernementalen Räte zögern. Genau das ist Folie 5 in Aktion.</div>`,
check:[
 {q:"Warum ist es so schwer, das Veto abzuschaffen?", o:["Der Gerichtshof hat es verboten","Das Parlament lehnt Mehrheiten ab","Alle Staaten müssten zustimmen"], a:2, ex:"Die Brückenklausel selbst verlangt Einstimmigkeit.",
  w:{0:"Ein solches Verbot gibt es nicht.",1:"Das Parlament wünscht sich seit Jahren mehr Mehrheitsentscheidungen."}},
 {q:"Wie reagierte der Europäische Rat im Oktober 2026 auf das Papier?", o:["Er nahm es zur Kenntnis und ließ es prüfen","Er beschloss Mehrheiten in der Außenpolitik","Er berief einen Konvent zur Vertragsänderung ein"], a:0, ex:"Eine Entscheidung steht aus.",
  w:{1:"Dafür fehlt die Einigkeit bisher.",2:"Die Kommission will gerade ohne neue Verträge auskommen."}}
]}
];

CARDS[106]=[
 {id:"se6-c01", f:"Welche Organe sind intergouvernemental, welche supranational?", b:"Intergouvernemental: Europäischer Rat, Rat der EU\nSupranational: Parlament, Kommission, Gerichtshof\nUnterschied: nationale Interessen oder Gemeinschaftsinteresse"},
 {id:"se6-c02", f:"Die sieben offiziellen Organe der EU", b:"1. Parlament\n2. Europäischer Rat\n3. Rat der EU\n4. Kommission\n5. Gerichtshof\n6. Zentralbank\n7. Rechnungshof"},
 {id:"se6-c03", f:"Institutionelles Dreieck und Viereck", b:"Dreieck: Kommission, Rat, Parlament\nViereck: dazu der Europäische Rat\nGrund: Lissabon hat ihn aufgewertet"},
 {id:"se6-c04", f:"Europäischer Rat: drei Funktionen", b:"1. Lenken: Leitlinien, keine Gesetze\n2. Wählen: Spitzenposten besetzen oder vorschlagen\n3. System gestalten: Vertiefung und Erweiterung"},
 {id:"se6-c05", f:"Präsident des Europäischen Rates: Amtszeit und Zweck", b:"Amtszeit: zweieinhalb Jahre, einmal wiederwählbar\nZweck: Kontinuität und ein Gesicht für die EU\nProblem: Konkurrenz mit Kommissionspräsident und Hohem Vertreter"},
 {id:"se6-c06", f:"Beichtstuhlverfahren", b:"Was: Einzelgespräche des Vorsitzes mit unwilligen Staaten\nWo: im Europäischen Rat\nWozu: eine Blockade lösen\nBeispiel: Ein Klassensprecher redet einzeln mit denen, die noch dagegen sind."},
 {id:"se6-c07", f:"Rat der EU: Wer sitzt dort, und wer führt den Vorsitz?", b:"Wer: ein Minister je Staat, zehn Formationen\nVorsitz: wechselt alle sechs Monate\nAusnahme: Im Außenrat führt der Hohe Vertreter."},
 {id:"se6-c08", f:"AStV (COREPER): Was tut er, was sind A- und B-Punkte?", b:"Was: Ständige Vertreter bereiten den Rat vor.\nA-Punkt: geklärt, wird nur angenommen\nB-Punkt: strittig, Minister verhandeln"},
 {id:"se6-c09", f:"Komitologie", b:"Was: Ausschüsse aus nationalen Beamten\nWozu: Sie kontrollieren, wie die Kommission Gesetze ausführt.\nKritik: wenig transparent, schwach legitimiert"},
 {id:"se6-c10", f:"Qualifizierte Mehrheit im Rat seit 2014", b:"55 % der Staaten\n65 % der Bevölkerung\nZum Blockieren: mindestens vier Staaten"},
 {id:"se6-c11", f:"Wo gilt im Rat noch Einstimmigkeit?", b:"Außen-, Sicherheits- und Verteidigungspolitik\nMehrjähriger Finanzrahmen\nSteuerharmonisierung"},
 {id:"se6-c12", f:"Brückenklausel (Passerelle)", b:"Was: Wechsel von Einstimmigkeit zu Mehrheit ohne neuen Vertrag\nWer: Europäischer Rat, einstimmig\nHürde: Ein nationales Parlament kann stoppen.\nBeispiel: Vorschlag für Sanktionen, Oktober 2026"},
 {id:"se6-c13", f:"Degressive Proportionalität: Was, Vorteil, Nachteil?", b:"Was: große Staaten mehr Sitze, aber weniger pro Kopf\nVorteil: kleine Staaten bleiben sichtbar\nNachteil: Stimmen zählen ungleich\nBeispiel: 96 Sitze für Deutschland, 6 für Malta"},
 {id:"se6-c14", f:"Fünf Funktionen des Europäischen Parlaments", b:"1. System gestalten (schwach)\n2. Politik gestalten (stark)\n3. Wählen (mittel)\n4. Kontrollieren (stark)\n5. Repräsentieren (problematisch)"},
 {id:"se6-c15", f:"Was unterscheidet das Europäische Parlament vom Bundestag?", b:"Kein eigenes Initiativrecht\nKeine feste Regierungsmehrheit\nMehrheiten von Fall zu Fall\nFolge: Verantwortung ist schwer zuzuordnen"},
 {id:"se6-c16", f:"Misstrauensvotum gegen die Kommission", b:"Wer: das Parlament\nHürde: Zweidrittelmehrheit\nWirkung: Die ganze Kommission muss gehen.\nBeispiel: 1999 tritt die Kommission Santer schon unter dem Druck zurück."},
 {id:"se6-c17", f:"Kommission: vier Aufgaben", b:"1. Motor: Gesetze vorschlagen\n2. Exekutive: Beschlüsse und Haushalt ausführen\n3. Hüterin der Verträge: Verstöße verfolgen\n4. Außenvertretung: etwa Handelsverträge"},
 {id:"se6-c18", f:"Wie kommt die Kommission ins Amt? Fünf Schritte", b:"1. Europäischer Rat schlägt Präsidenten vor\n2. Parlament wählt ihn\n3. Regierungen nennen Kommissare\n4. Parlament stimmt über alle ab\n5. Europäischer Rat ernennt"},
 {id:"se6-c19", f:"Ressortprinzip und Kollegialitätsprinzip", b:"Ressort: Jeder Kommissar leitet sein Fach.\nKollegialität: Beschlüsse gelten als Beschlüsse aller.\nBeispiel: Der Agrarkommissar verteidigt auch ein Klimagesetz."},
 {id:"se6-c20", f:"Hoher Vertreter: Was heißt „Doppelhut“?", b:"Hut 1: Vizepräsident der Kommission\nHut 2: Vorsitz im Rat für Auswärtige Angelegenheiten\nWozu: Außenpolitik aus einem Guss"},
 {id:"se6-c21", f:"Zwei Grundsatzurteile des Gerichtshofs", b:"Van Gend & Loos (1963): EU-Recht wirkt direkt.\nCosta/ENEL (1964): EU-Recht hat Vorrang."},
 {id:"se6-c22", f:"Vorabentscheidungsverfahren", b:"Wer fragt: ein nationales Gericht\nWas: Wie ist EU-Recht auszulegen, ist es gültig?\nDanach: Das nationale Gericht urteilt selbst.\nWozu: gleiche Anwendung in allen Staaten"},
 {id:"se6-c23", f:"EZB: Ziel, Stellung, Sitz", b:"Ziel: stabile Preise\nStellung: unabhängig\nSitz: Frankfurt\nVorbild: Bundesbank"},
 {id:"se6-c24", f:"Zwei beratende Ausschüsse der EU", b:"Wirtschafts- und Sozialausschuss: Verbände\nAusschuss der Regionen: Länder und Kommunen\nGemeinsam: werden gehört, entscheiden nichts"},
 {id:"se6-c25", f:"Begrenzte Einzelermächtigung", b:"Was: Die EU darf nur, was ihr ausdrücklich übertragen ist.\nFolge: keine Kompetenz-Kompetenz\nUnterschied zum Staat: Ein Bundesstaat kann seine Zuständigkeiten selbst ändern."},
 {id:"se6-c26", f:"Subsidiarität und Frühwarnsystem", b:"Subsidiarität: EU handelt nur, wenn Staaten es nicht ausreichend können.\nFrühwarnung: nationale Parlamente, acht Wochen\nSchwelle: ein Drittel, dann wird überprüft"},
 {id:"se6-c27", f:"Verordnung, Richtlinie, Beschluss", b:"Verordnung: gilt sofort und überall\nRichtlinie: gibt das Ziel vor, Staaten setzen um\nBeschluss: regelt einen Einzelfall"},
 {id:"se6-c28", f:"Ordentliches Gesetzgebungsverfahren", b:"Vorschlag: Kommission\nEntscheidung: Parlament und Rat gleichberechtigt\nAblauf: bis zu drei Lesungen\nNotfalls: Vermittlungsausschuss"},
 {id:"se6-c29", f:"Trilog", b:"Was: informelles Treffen von Kommission, Rat und Parlament\nWozu: schneller Kompromiss\nBesonderheit: steht nicht in den Verträgen"},
 {id:"se6-c30", f:"Zustimmung und Anhörung: Was kann das Parlament?", b:"Zustimmung: Ja oder Nein, sein Nein stoppt alles\nAnhörung: Es wird gefragt, der Rat ist nicht gebunden.\nBeispiel Zustimmung: Beitritt neuer Staaten"},
 {id:"se6-c31", f:"EU-Haushalt: Wer entscheidet über Ausgaben, wer über Einnahmen?", b:"Ausgaben: Rat und Parlament gemeinsam\nEinnahmen: Staaten einstimmig, Parlament nur angehört"},
 {id:"se6-c32", f:"Ordentliche Vertragsänderung: vier Schritte", b:"1. Entwurf\n2. Konvent\n3. Regierungskonferenz\n4. Ratifizierung in allen Staaten"},
 {id:"se6-c33", f:"Offene Methode der Koordinierung", b:"Was: gemeinsame Ziele, freiwillige Umsetzung\nWie: vergleichen und voneinander lernen\nKritik: wenig verbindlich\nBeispiel: Schulen tauschen gute Konzepte aus, jede entscheidet selbst."},
 {id:"se6-c34", f:"Governance: fünf Maßstäbe der Kommission (2001)", b:"Offenheit\nPartizipation\nVerantwortlichkeit\nWirksamkeit\nKohärenz"},
 {id:"se6-c35", f:"Staatenverbund (Maastricht-Urteil)", b:"Was: immer engere Union staatlich organisierter Völker\nFehlt: ein europäisches Staatsvolk\nFolge: Die EU ist kein Staat."},
 {id:"se6-c36", f:"Warum nennt Schwarz die EU „sui generis“?", b:"Bedeutung: von eigener Art\nGrund: Verschiedene Entscheidungsarten bestehen gleichzeitig.\nDazu: viele Ebenen, viele Akteure"},
 {id:"se6-c37", f:"Konferenz zur Zukunft Europas: Wann und mit welchen drei Teilen?", b:"Wann: 9. Mai 2021 bis 9. Mai 2022\nTeil 1: digitale Plattform\nTeil 2: Bürgerforen\nTeil 3: Plenarversammlung"},
 {id:"se6-c38", f:"Konvent nach Art. 48 Abs. 3 EUV", b:"Auslöser: einfache Mehrheit im Europäischen Rat\nMitglieder: nationale Parlamente, Staats- und Regierungschefs, Europäisches Parlament, Kommission\nAufgabe: Vertragsänderungen beraten"},
 {id:"se6-c39", f:"McCormick: Was meint „konföderal“ beim Rat?", b:"Bürger sind nur indirekt vertreten.\nWeg: Bürger, Regierung, Rat\nGegensatz: Das Parlament wird direkt gewählt."},
 {id:"se6-c40", f:"Spitzenkandidaten 2014 und 2019", b:"2014: Juncker, Kandidat der EVP, wird Präsident.\n2019: Weber scheitert, von der Leyen wird vorgeschlagen.\nStreit: Wer bestimmt, Parlament oder Staaten?"},
 {id:"se6-c41", f:"Veto in der Außenpolitik: Wer will was (Stand Dezember 2026)?", b:"Kommission: Brückenklausel nutzen, keine neuen Verträge\nDeutschland: für mehr Mehrheiten\nÖsterreich: warnt vor weniger Legitimität\nStand: zur Kenntnis genommen, nichts entschieden"}
];
Object.assign(CARD_CTX,{"se6-c01":"Folie 5","se6-c02":"S. 118","se6-c03":"S. 118","se6-c04":"S. 129 f.","se6-c05":"S. 128","se6-c06":"S. 131","se6-c07":"S. 131–133","se6-c08":"S. 135","se6-c09":"S. 134","se6-c10":"S. 137","se6-c11":"S. 136","se6-c12":"S. 175","se6-c13":"S. 119","se6-c14":"S. 123–125","se6-c15":"S. 124–126","se6-c16":"S. 125","se6-c17":"S. 140–142","se6-c18":"S. 139 f.","se6-c19":"S. 144","se6-c20":"S. 143","se6-c21":"S. 147","se6-c22":"S. 146","se6-c23":"S. 147–149","se6-c24":"S. 153–155","se6-c25":"S. 160 f.","se6-c26":"S. 162 f.","se6-c27":"S. 164","se6-c28":"S. 165–168","se6-c29":"S. 168","se6-c30":"S. 168","se6-c31":"S. 168–171","se6-c32":"S. 174","se6-c33":"S. 175–177","se6-c34":"Folie 7","se6-c35":"Folie 8","se6-c36":"Folie 12","se6-c37":"Folie 9","se6-c38":"Folie 10",
 "se6-c39":"Empfehlung · McCormick 2020, S. 181","se6-c40":"Empfehlung · McCormick 2020, S. 165","se6-c41":"Ergänzung · Fallwissen"});
Object.assign(CARD_INFO,{"se6-c01":"Weidenfeld sieht beim Rat der EU auch supranationale Züge, weil Staaten dort überstimmt werden können (S. 131).",
 "se6-c13":"Die Zahlen für Deutschland und Malta gelten auch nach der Europawahl 2024. Insgesamt sind es jetzt 720 Sitze, bei Weidenfeld noch 751.",
 "se6-c16":"Laut McCormick (S. 166) fehlte 1999 die Zweidrittelmehrheit. Zurückgetreten ist die Kommission erst nach dem Bericht eines Untersuchungsausschusses.",
 "se6-c41":"Stand 28.12.2026. Vor der Klausur prüfen."});

KREUZ.push(
 {id:"se6-x01", ch:106, stem:"Zu den beiden Räten gilt:", s:[
  ["Der Europäische Rat beschließt gemeinsam mit dem Parlament Gesetze.", false, "Das macht der <b>Rat der EU</b>."],
  ["Im Rat der EU sitzen je nach Thema andere Minister.", true, "Es gibt zehn Formationen."],
  ["Der Kommissionspräsident stimmt im Europäischen Rat mit ab.", false, "Er ist Mitglied, aber <b>ohne Stimmrecht</b>."]]},
 {id:"se6-x02", ch:106, stem:"Zum Europäischen Parlament gilt (Weidenfeld):", s:[
  ["Es kann einzelne Kommissare rechtlich ablehnen.", false, "Es stimmt nur über die Kommission <b>als Ganzes</b> ab."],
  ["Es kann die Kommission mit Zweidrittelmehrheit stürzen.", true, "Das ist seine schärfste Waffe."],
  ["Seine Fraktionen richten sich nach politischer Richtung.", true, "Nicht nach dem Herkunftsland."]]},
 {id:"se6-x03", ch:106, stem:"Zu Kommission und Gerichtshof gilt:", s:[
  ["Die Kommission hat im Regelfall das Monopol auf Gesetzesvorschläge.", true, "Rat und Parlament können sie nur auffordern."],
  ["Der Gerichtshof darf von sich aus Fälle aufgreifen.", false, "Er braucht eine <b>Klage oder Anfrage</b>."],
  ["Der Vorrang des EU-Rechts stand schon in den Gründungsverträgen.", false, "Der Gerichtshof hat ihn im Urteil <b>Costa/ENEL</b> entwickelt."]]},
 {id:"se6-x04", ch:106, stem:"Zu Recht und Verfahren gilt:", s:[
  ["Eine Richtlinie gilt sofort, ohne nationales Gesetz.", false, "Das ist die <b>Verordnung</b>."],
  ["Triloge sind in den Verträgen genau geregelt.", false, "Sie sind <b>informell</b>."],
  ["Die Staaten entscheiden einstimmig über die Einnahmen der EU.", true, "Das Parlament wird nur angehört."]]},
 {id:"se6-x05", ch:106, stem:"Zu den Folien von Schwarz gilt:", s:[
  ["Die EU ist ein Mehrebenensystem eigener Art.", true, "So lautet das Fazit auf Folie 12."],
  ["Der Staatenverbund stützt sich auf ein europäisches Staatsvolk.", false, "Genau das <b>fehlt</b> laut Bundesverfassungsgericht."],
  ["Für einen Konvent müssen alle Staats- und Regierungschefs stimmen.", false, "Es genügt eine <b>einfache Mehrheit</b>."]]}
);
