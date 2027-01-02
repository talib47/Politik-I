/* ================= Auswertung: Wissen dieser App (02.01.2027) =================
   auswertung.js ist in Politik I, BiWi II und Wirtschaft II wortgleich. Alles, was vom Fach abhängt, steht hier:
   Gleichbedeutendes, Namen, Ausnahmen, typische Irrtümer und wie die App ihre Aufgaben ablegt. */
const AW_EINH="dieser Sitzung";
const AW_ANDER="Andere Sitzung";
const awSoll=()=>1;                                 /* richtige Aussagen, damit ein Thema sitzt */
const AW_GEGEN_X="";                                /* weitere Gegenteile dieses Fachs, Form a/b */
const AW_SATZWEISE=false;                            /* Karten sind kurz, sie zählen als Ganzes */
const AW_HINWEISE=true;                             /* in Essays auch weiche Hinweise („Prüf das“) zeigen */
const AW_MINW=200;                                  /* kürzere Prüfungsessays bestehen nie */
const AW_ZIEL=250;                                  /* Wörter für das Häkchen bei der Länge (Vorlesung) */
const awCh=x=>x.ch, awLang=x=>x.kind==="lang", awMinW=()=>8, awMaxP=(x,k)=>k.length;
const awFalsche=n=>KREUZ.filter(x=>x.ch===n).flatMap(x=>x.s.filter(s=>!s[1]).map(s=>({t:awPlain(s[0]),why:awPlain(s[2])})));
const AW_SYN=`beschluss beschliessen beschlossen entschluss entscheidung entscheidungen entscheiden entscheidet entschieden entscheidungssystem decision
regel regeln regelwerk spielregeln rahmen
prozess ablauf
streit streiten ringen konflikt konflikte auseinandersetzung machtkampf gegeneinander
ergebnis resultat
programm handlungsprogramm handlungsprogramme
anpassung anpassen adaptation adaption
ziel ziele goal attainment zielerreichung zielverfolgung
integration zusammenhalt zusammenhalten zusammenhaelt gemeinschaftlich gemeinschaft zusammen
werterhaltung werterhalt wertmuster muster werte latent pattern maintenance strukturerhaltung normerhaltung
gericht gerichte justiz judikative
repression unterdrueckung unterdruecken unterdrueckt
kooptation einbinden eingebunden einbindung
rueckkopplung feedback rueckmeldung
forderung forderungen demands wuensche wunsch
unterstuetzung support
buerger volk bevoelkerung staatsbuerger staatsvolk
verband verbaende interessengruppe interessengruppen vereine lobby
dichotomie dichotom zweiteilung
kontrolle kontrollieren kontrolliert ueberpruefen
verantwortlichkeit gewaltenkontrolle accountability
parlament legislative
regierung exekutive kabinett
beschreiben beschreibung beschreibt
erklaeren erklaerung erklaert
prognose prognostizieren prognostiziert vorhersage vorhersagen
pluralismus pluralistisch vielfalt
wahl wahlen waehlen gewaehlt waehlt
verfassung grundgesetz
gewaltenteilung gewaltenteilend
weltanschauung ideologie ideologien
stimme stimmen
umwelt gesellschaft
mitwirken mitwirkung beteiligung partizipation teilhabe
widerstreben widerstand
artikulation artikulieren aeussern aeussert interessenartikulation
aggregation aggregieren buendeln buendelt buendelung interessenaggregation
umsetzen umsetzung implementierung implementation implementieren
stabil stabilitaet
mittelbar indirekt
unmittelbar direkt
abgeordnete abgeordneten mdb
misstrauensvotum abwahl abwaehlen abgewaehlt
zweidrittelmehrheit zwei-drittel-mehrheit`.split("\n").map(z=>z.split(" "));
/* Namen, damit „Schlupener“ als Schumpeter erkannt wird. Neue Sitzung: neue Autoren hier ergänzen */
const AW_NAMEN="Abels Almond Arendt Aristoteles Arzheimer Axt Bachrach Baratz Barber Benz Bernauer Bernstein Beyme Bicchi Bobbio Böckenförde Brettschneider Broschek Brzezinski Bull Bulmer Busch Bytzek Carey Cheibub Crawford Croissant Dahl Decker Diez Downs Duchêne Duverger Easton Elazar Elsässer Emerson Follesdal Friedrich Fröhlich Geddes Gerschewski Grimm Grotz Gurr Habermas Hallstein Hättich Heclo Heinze Heller Hesse Hix Hülder Hüller Hüttmann Ismayr Jaggers Janning Jarren Jellinek Junne Kaeding Kaltefleiter Katz Kelemen Kelsen Kielmansegg Kingdon Kirchheimer Kirchhof Korte Kropp Kundnani Laakso Lammert Lauth Lehmbruch Leibholz Levitsky Lewandowsky Lijphart Lindblom Linz Lippert Lipset Loewenstein Lowi Lucardie Luhmann Mair Majone Manners Mayntz McCormick Merkel Merten Meyer Mielke Milososki Montesquieu Moravcsik Mudde Murswieck Nicolaïdis Niedermayer Niemann Pappi Parsons Patzelt Pehle Pfetsch Pickel Pitkin Popper Powell Pressman Przeworski Radaelli Raschke Ringen Rokkan Roßteutscher Rucht Rudzio Sarcinelli Sartori Scharpf Schedler Schimmelfennig Schmidt Schmitt Schmitter Schneider Schroeder Schuett-Wetschky Schumpeter Schuppert Schwanholz Schwarz Shugart Simon Sjöblom Steffani Sternberger Streeck Strøm Sturm Taagepera Tils Tsebelis Vanhanen Verba Wagner Webber Weber Weidenfeld Wiesendahl Wildavsky Winkelmann Zürn".split(" ");
/* Wörter, die nur genau so zählen, weil ähnliche etwas anderes bedeuten */
const AW_GENAU=new Set("polity politics policy politik politisch politische nation national international demokratie demokratisierung input output inputs outputs bundestag bundesrat union unionsrat kommission kommissar".split(" ").map(ckStem));
/* Lektion, zu der eine Karte gehört: Wortabgleich aus views.js, Ausnahmen hier */
const AW_LI={"v1-c27":0,"v1-c52":5};
const AW_DT={"Adaptation":"Anpassung (Adaptation)","Goal Attainment":"Zielerreichung (Goal Attainment)","Integration":"Integration (Zusammenhalt)","Latent Pattern Maintenance":"Werterhalt (Latent Pattern Maintenance)"};
/* ---------- Typische Irrtümer von Hand ----------
   m = Muster auf dem bereinigten Text (klein, ae/oe/ue/ss, Tippfehler berichtigt, ohne Satzzeichen), not = Ausnahme, li = Lektion (ab 0).
   r 0 = stimmt nicht, 1 = halb, 2 = richtig, ohne r = Hinweis, der an das normale Urteil angehängt wird. */
const AW_IRR={
 1:[
  {m:/autokrat\w*.*\b(weg|verschwunden|ausgestorben|abgeschafft|kaum noch|gibt es nicht mehr|vorbei)\b/,not:/faschist|rassist/,r:0,li:13,t:"Weitgehend verschwunden sind nur faschistische und rassistische Autokratien. Autokratien insgesamt gibt es weiter. Am häufigsten ist heute der elektorale Autoritarismus: Es wird gewählt, aber manipuliert."},
  {m:/(faschist|rassist)\w*.*autokrat\w*.*(weg|verschwunden|ausgestorben)|autokrat\w*.*(faschist|rassist)\w*.*(weg|verschwunden)/,r:2,li:13,t:"Genau, nur diese beiden. Andere Autokratien gibt es weiter."},
  {m:/\b(enge|engen|weite|weiten)\b( \w+)? demokrati|\beng\w*\b.*\bweit\w*\b.*demokrati|demokrati\w*.*\beng\w*\b.*\bweit\w*/,not:/system|zpes/,r:0,li:4,t:"„Eng“ und „weit“ gehören zum politischen System: eng = nur das ZPES, weit = dazu Parteien, Verbände und Wirtschaft. Bei der Demokratie heißen die Modelle minimal, mittel und maximal. Und falls du die Einteilung nach Autoren meinst: Linz teilt Autokratien (totalitär, autoritär), Merkel Demokratien (eingebettet, defekt)."},
  {m:/\bphasen?\b.*(autoritaer|totalitaer|defekt)/,li:8,t:"Genauer heißt es „Stufen“: Kein Land muss sie der Reihe nach durchlaufen."},
  {m:/politics (sind|ist|bedeutet|heisst|meint) (die |nur die )?parteien/,r:1,li:1,t:"Politics sind nicht die Parteien selbst, sondern der Prozess: wie Parteien und andere um Entscheidungen ringen, mit Interessen, Macht, Streit und Kompromiss."},
  {m:/^empirisch\w* .*\bwas ist$|^normativ\w* .*(was )?sein soll(te)?$/,r:2,li:3,t:""},
  {m:/linz.*demokrati\w*.*(eingebettet|embedded|defekt)|merkel.*autokrat\w*.*(totalitaer|autoritaer)/,not:/linz.*merkel|merkel.*linz|lauth|embedded.*merkel/,r:0,li:7,t:"Umgekehrt: Linz teilt Autokratien in totalitäre und autoritäre, Merkel Demokratien in eingebettete und defekte."},
  {m:/linz.*(totalitaer|autoritaer).*merkel.*(embedded|eingebettet|defekt)|merkel.*(embedded|eingebettet|defekt).*linz.*(totalitaer|autoritaer)/,r:2,li:7,t:""},
  {m:/defekt\w* demokrati\w*.*\b(ist|sind|zaehlt|gehoert|gehoeren)\b.*autokrati/,not:/nicht|kein|keine/,r:0,li:8,t:"Die defekte Demokratie steht auf der Seite der Demokratie. Sie ist ein Typ mit Mängeln, keine Autokratie."},
  {m:/defekt\w* demokrati\w*.*hybrid|hybrid\w*.*defekt\w* demokrati/,not:/nicht|kein|keine|sondern/,r:0,li:8,t:"Zwei verschiedene Dinge: Die defekte Demokratie ist ein Typ mit Mängeln (verminderter Subtyp). Ein hybrides Regime mischt zwei Typen."},
  {m:/zpes.*(partei|verbaende|verband|wirtschaft)/,not:/nicht|ohne|kein|weit/,r:0,li:4,t:"Parteien, Verbände und Wirtschaft gehören erst zum weiten Begriff. Das ZPES ist der enge: nur Institutionen, die verbindlich entscheiden."},
  {m:/(forderung\w*|unterstuetzung|support).*\boutputs?\b|\boutputs?\b.*\b(forderungen|unterstuetzung)\b/,not:/input/,r:0,li:4,t:"Forderungen und Unterstützung sind Inputs. Der Output ist die Entscheidung."},
  {m:/input legitimation.*(problem|leistung|ergebnis)|output legitimation.*(verfahren|wahl\w*|beteiligung)/,not:/input legitimation.*output legitimation|output legitimation.*input legitimation/,r:0,li:4,t:"Umgekehrt: Input-Legitimation kommt aus dem demokratischen Verfahren, Output-Legitimation aus gelösten Problemen."},
  {m:/outcomes?.*\b(ist|sind|bedeutet)\b.*(entscheidung|gesetz)\b|outputs?.*\b(ist|sind|bedeutet)\b.*wirkung/,not:/outcome.*wirkung/,r:0,li:4,t:"Output ist die Entscheidung selbst, Outcome ihre Wirkung in der Gesellschaft."},
  {m:/autoritaer\w*.*\b(mobilisier\w*|weltanschauung|monismus|monistisch)|totalitaer\w*.*\b(begrenzter? pluralismus|mentalitaet\w*|demobilisier\w*)/,not:/autoritaer.*totalitaer|totalitaer.*autoritaer|demobilisier|kein|nicht|ziemlich/,r:0,li:7,t:"Umgekehrt (Linz): Autoritär heißt begrenzter Pluralismus, Mentalitäten, stillgehaltene Bürger. Totalitär heißt Monismus, eine Weltanschauung für alles, dauernde Mobilisierung."},
  {m:/schumpeter.*(maximal|output|verteilung|sozialstaat)/,r:0,li:11,t:"Schumpeter steht für das minimale Modell: Freie Wahlen genügen. Faire Verteilung gehört zum maximalen Modell (Meyer, Heller)."},
  {m:/embedded democracy.*(maximal|minimal)/,not:/nicht|weder|zwischen|statt/,r:0,li:11,t:"Die Embedded Democracy ist das mittlere Modell: Wahlen plus Rechtsstaat und Kontrolle, aber ohne Ergebnis in der Definition."},
  {m:/zivilgesellschaft.*teilregime|teilregime.*zivilgesellschaft/,not:/aussen|extern|huelle|einbettung|nicht/,r:0,li:12,t:"Die Zivilgesellschaft ist kein Teilregime, sondern eine der drei äußeren Hüllen, neben Staatlichkeit und wirtschaftlich-sozialen Voraussetzungen."},
  {m:/foederalismus.*horizontal|horizontal\w*.*(bund|laender|kommune)/,not:/vertikal/,r:0,li:9,t:"Bund, Länder und Kommunen sind vertikale Gewaltenteilung (Ebenen übereinander). Horizontal heißt: Regierung, Parlament und Gerichte nebeneinander."},
  {m:/militaerregime.*(laengst|stabilst|am laengsten)/,r:0,li:13,t:"Militärregime halten am kürzesten (8,8 Jahre). Am längsten halten Einparteienregime mit knapp 23 Jahren (Geddes)."},
  {m:/reliab\w*.*(misst was|gemessen werden soll|gueltig)|valid\w*.*(wiederhol|dasselbe ergebnis|verlaesslich)/,not:/reliab.*valid|valid.*reliab/,r:0,li:2,t:"Umgekehrt: Reliabel heißt, dass eine Wiederholung dasselbe ergibt. Valide heißt, dass gemessen wird, was gemessen werden soll."},
  {m:/politikwissenschaft.*(normativ|gibt vor|sagt was gut)/,not:/nicht|empirisch/,r:0,li:2,t:"Die moderne Politikwissenschaft ist vor allem empirisch-analytisch: Sie beschreibt, erklärt und prognostiziert, statt vorzugeben, was gute Politik ist."},
  {m:/normativ\w*.*(wahr oder falsch|ueberpruefbar|pruefbar)|empirisch\w*.*(sein soll|was sein sollte)/,not:/nicht|normativ.*empirisch|empirisch.*normativ/,r:0,li:3,t:"Umgekehrt: Empirisch sagt, was ist, und ist prüfbar. Normativ sagt, was sein soll, und ist nur gut oder schlecht begründet."},
  {m:/specific support.*(system als ganz|demokratie an sich)|diffuse support.*(leistung|amtstraeger)|spezifisch\w* unterstuetzung.*(system als ganz)|diffus\w* unterstuetzung.*(leistung|amtstraeger)/,not:/specific.*diffuse|diffuse.*specific|diffus.*spezifisch|spezifisch.*diffus/,r:0,li:4,t:"Umgekehrt: Specific support gilt Leistungen und Amtsträgern, diffuse support dem System als Ganzem."},
  {m:/parteien.*artikul|verbaende.*(buendel|aggreg)/,not:/verbaende.*artikul|parteien.*(buendel|aggreg)/,r:0,li:5,t:"Umgekehrt (Almond/Powell): Verbände äußern Interessen (Artikulation), Parteien bündeln sie (Aggregation)."},
  {m:/staat.*wechsel\w* am schnellsten|regierung.*(am dauerhaftesten|dauerhafter als)/,r:0,li:6,t:"Umgekehrt: Die Regierung wechselt am schnellsten, dann das Regime, am dauerhaftesten ist der Staat."}
 ]
};
