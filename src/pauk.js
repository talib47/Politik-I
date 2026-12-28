/* ================= Paukzettel: das Nötigste je Kapitel auf einer A4-Seite =================
   PAUK[n] = Gruppen [Titel, [Zeile, …]]. Zeile = {c: Stichwort links, a: Antwort rechts, t: Muster, k: 1 = Thema einer Beispielfrage von Dr. Schwarz, h: Merkhilfe unter dem Stichwort}. „ *“ am Ende eines Listenpunkts = nur dieser Thema einer Beispielfrage von Dr. Schwarz.
   Muster (immer gleich verwenden, die Form verrät schon die Art der Antwort):
     ohne t   ein Satzstück (a = Text)
     "seq"    Reihenfolge, Stufen, Schritte: nummeriert untereinander. a = ["Wort|Anker|Kern", …] (Kern optional)
     "stair"  wie seq, dazu treppenartig eingerückt, wenn jede Stufe auf der vorigen aufbaut
     "set"    Bestandteile ohne Reihenfolge: nebeneinander. a = ["Wort|Anker", …], 2 bis 4 Stück
     "tab"    Zuordnung ohne Reihenfolge: a = ["Wort|Erklärung|Zusatz", …] (Zusatz optional)
     "list"   kurze Aufzählung ab 5 Punkten, zweispaltig mit Punkten: a = ["Wort", …]
     "dir"    Merkmale mit Richtung: a = ["↑ …", "↓ …"], Ausnahme steht abgesetzt zuletzt
     "pair"   Gegensatz: c = "A ↔ B", a = ["zu A", "zu B"]
   [[Name]] = Forscher oder Institution, wird dezent farbig. **…** nur für das eine Schlüsselwort.
   Regeln: Telegrammstil, alles steht auch in der Lektion. Muss auf eine Seite passen, tools/pdf.py bricht sonst ab. */
const PAUK={};
const paukName=n=>pdfName(n).replace(".pdf","_Paukzettel.pdf");
/* ---------- Vorlesung (Schwanholz) ---------- */
PAUK[1]=[
 ["Politik",[
  {c:"3 Dimensionen", t:"tab", a:["Polity|Form|Regelwerk, Verfassung","Politics|Prozess|Interessen, Streit, Macht","Policy|Inhalt|Programme, Gesetze"], h:"Schulgesetz, Streit im Landtag, Rückkehr zu G9"},
  {c:"Politik, [[Bernauer]]", a:"soziales Handeln für **allgemein verbindliche** Entscheidungen"},
  {c:"Aussagen prüfen", t:"tab", a:["empirisch|wahr oder falsch","normativ|brauchbar oder unbrauchbar"]}]],
 ["System",[
  {c:"[[Easton]], Kreislauf", t:"seq", a:["Input|Forderungen, Unterstützung","System|macht daraus Entscheidungen","Output|wirkt auf die Umwelt","Feedback|führt zu neuem Input"]},
  {c:"Unterstützung", t:"set", a:["spezifisch|Leistung, Personen","diffus|das System selbst"]},
  {c:"Legitimation, 3 Formen", t:"set", a:["sozial|Zustimmung","Input|Verfahren","Output|Ergebnis"]}]],
 ["Demokratie",[
  {c:"[[Lauth]], 3 Dimensionen", t:"set", a:["Freiheit|politisch","Gleichheit|politisch","Kontrolle|politisch, rechtlich"]},
  {c:"[[Merkel]], 3 Modelle", t:"stair", a:["minimal|nur Wahlen (Schumpeter)","mittel|plus Rechtsstaat, Kontrolle","maximal|plus gerechte Ergebnisse"]},
  {c:"Embedded Democracy, 5 Teilregime", t:"list", a:["Wahlen","politische Freiheiten","bürgerliche Rechte","horizontale Kontrolle","effektive Regierungsgewalt"]},
  {c:"Defekte Demokratie, 4 Typen", t:"tab", a:["exklusiv|Gruppen ohne Wahlrecht","illiberal|Rechtsstaat beschädigt","delegativ|Exekutive umgeht die anderen","Enklave|Vetomächte"]}]],
 ["Autokratie",[
  {c:"[[Linz]], 2 Formen", t:"tab", a:["autoritär|begrenzter Pluralismus, Mentalität","totalitär|Monismus, Weltanschauung"]},
  {c:"3 Säulen der Herrschaft", t:"set", a:["Legitimation|Ideologie, Leistung","Repression|weich, hart","Kooptation|Eliten einbinden"]}]],
 ["Nicht verwechseln",[
  {c:"Regime ↔ Regierung", t:"pair", a:["Regeln der Macht","Personen auf Zeit"]},
  {c:"defekt ↔ hybrid", t:"pair", a:["Merkmale eingeschränkt","Merkmale gemischt"]},
  {c:"Idealtyp ↔ Realtyp", t:"pair", a:["gedachte Leitidee","echter Fall als Muster"]}]]
];
PAUK[2]=[
 ["Lijphart",[
  {c:"Leitfrage [[Lijphart]]", a:"Wer regiert, wenn das Volk **uneins** ist?"},
  {c:"2 Modelle", t:"tab", a:["Mehrheit|Macht bündeln|wenige entscheiden","Konsensus|Macht streuen|möglichst viele"]},
  {c:"2 Dimensionen", t:"tab", a:["Exekutive-Parteien|Regierung, Parteien, Wahl, Verbände","föderal-unitarisch|Staatsaufbau, Kammern, Gericht"]},
  {c:"4 Typen", t:"tab", a:["Deutschland|Konsensus, föderal","Schweden|Konsensus, einheitlich","USA|Mehrheit, föderal","Großbritannien|Mehrheit, einheitlich"]},
  {c:"Ergebnis", a:"Konsensus steuert nicht schlechter, ist „kinder and gentler“"},
  {c:"Kritik ([[Schmidt]])", a:"Fallauswahl, Variablen, Daten, Wertung „besser“"}]],
 ["Regierungssystem",[
  {c:"[[Steffani]], 1 Frage", a:"Kann das Parlament die Regierung **politisch abberufen**?"},
  {c:"Antwort", t:"set", a:["Ja|parlamentarisch","Nein|präsidentiell"]},
  {c:"Parlamentarisch, 4 Zusatzmerkmale", t:"list", a:["Amt und Mandat vereinbar","Fraktionsdisziplin","Auflösung möglich","Rücktritt der ganzen Regierung"]},
  {c:"[[Duverger]], semi-präsidentiell", a:"gewählter Präsident **und** Premier, der das Vertrauen des Parlaments braucht"}]],
 ["Grundgesetz",[
  {c:"Art. 20, 5 Prinzipien", t:"list", a:["Demokratie","Republik","Rechtsstaat","Bundesstaat","Sozialstaat"]},
  {c:"Ewigkeitsklausel", a:"Art. 79 Abs. 3 schützt Art. 1, Art. 20 und die Länder"},
  {c:"4 Lehren aus Weimar", t:"list", a:["schwacher Präsident","starker Kanzler","Parteien im GG","wehrhafte Demokratie"]}]],
 ["Nicht verwechseln",[
  {c:"Deutschland ↔ USA", t:"pair", a:["Mehrheit gegen Opposition","Präsident gegen Parlament"]},
  {c:"Rede- ↔ Arbeitsparlament", t:"pair", a:["Plenum (London)","Ausschüsse (USA)"]},
  {c:"Art. 24 ↔ Art. 23", t:"pair", a:["einfaches Gesetz","EU: Zweidrittelmehrheit"]}]]
];
PAUK[3]=[
 ["Was ist die EU?",[
  {c:"Kein Staat, 3 Gründe", t:"set", a:["Gewalt|kein Monopol","Steuern|darf sie nicht","Verwaltung|kein Unterbau"]},
  {c:"[[BVerfG]]: Staatenverbund", a:"mehr als Staatenbund, weniger als **Bundesstaat**"},
  {c:"Wachstum", t:"tab", a:["Vertiefung|mehr Zuständigkeiten|Maastricht 1992","Erweiterung|mehr Staaten|Osterweiterung 2004"]},
  {c:"Kopenhagen, 3 Kriterien", t:"set", a:["Politik|Demokratie, Recht","Wirtschaft|Markt","Recht|acquis"]}]],
 ["Recht",[
  {c:"2 Ebenen", t:"tab", a:["Primärrecht|die Verträge","Sekundärrecht|Beschlüsse der Organe"]},
  {c:"Einzelermächtigung", a:"Die EU darf nur, was die Verträge ihr **zuweisen**"},
  {c:"3 Zuständigkeiten", t:"tab", a:["ausschließlich|Zollunion, Euro","geteilt|Umwelt, Landwirtschaft","unterstützend|Bildung, Kultur"]}]],
 ["Organe",[
  {c:"Wer macht was?", t:"tab", a:["Europäischer Rat|Regierungschefs, Ziele","Rat der EU|Fachminister, Gesetze","Parlament|entscheidet mit, kein Initiativrecht","Kommission|schlägt vor, überwacht","EuGH|legt EU-Recht aus"]},
  {c:"Doppelte Mehrheit", t:"set", a:["55 %|der Staaten","65 %|der Bevölkerung"]}]],
 ["Demokratie",[
  {c:"Defizit, 4 Argumente", t:"list", a:["kein Initiativrecht","ungleiche Stimmen","Organe nicht direkt gewählt","kein Demos"]},
  {c:"Zwei Urteile", t:"tab", a:["Grotz/Schroeder|Demokratie mit Abstrichen","Schmidt|strukturelles Defizit"]},
  {c:"[[Schmidt]], wer gewinnt?", t:"dir", a:["↑ Bundesregierung, EuGH, EZB","↓ Bundestag, Bundesrat, Länder"]}]],
 ["Nicht verwechseln",[
  {c:"Verordnung ↔ Richtlinie", t:"pair", a:["gilt sofort","erst nationales Gesetz"]},
  {c:"Rat der EU ↔ Europarat", t:"pair", a:["Organ der EU","gehört nicht zur EU"]},
  {c:"supranational<br>↔ intergouvernemental", t:"pair", a:["Organe entscheiden<br>über den Staaten","Regierungen entscheiden<br>miteinander"]}]]
];
PAUK[4]=[
 ["Gewaltenteilung",[
  {c:"[[Steffani]], 6 Dimensionen", t:"list", a:["horizontal","vertikal (föderativ)","zeitlich","konstitutionell","dezisiv","sozial"]},
  {c:"Verschränkung", a:"Organe wählen, ernennen und **kontrollieren** sich gegenseitig"}]],
 ["Föderalismus",[
  {c:"3 Gründe", t:"set", a:["historisch|Lehre aus NS-Zeit","normativ|Machtkontrolle","ökonomisch|Wettbewerb"]},
  {c:"Gesetzgebung, 3 Bereiche", t:"tab", a:["nur Bund|Verteidigung","konkurrierend|Strafrecht","Länder|Schule, Polizei"]},
  {c:"[[Scharpf]]", a:"**Politikverflechtung**: Bund und Länder müssen, Verantwortung unklar"},
  {c:"[[Lehmbruch]]", a:"**Strukturbruch**: Parteienstreit trifft auf Zwang zur Einigung"},
  {c:"Pro und Kontra", t:"dir", a:["↑ Regionen zählen, Machtkontrolle","↓ langsam, kleinster gemeinsamer Nenner"]}]],
 ["Bundesrat, MPK",[
  {c:"Bundesrat", a:"Landesregierungen, weisungsgebunden, einheitlich"},
  {c:"Stimmen", t:"set", a:["3 bis 6|je Land","69|insgesamt","35|absolute Mehrheit"]},
  {c:"MPK", a:"kein Verfassungsorgan, Beschlüsse nur **politisch** bindend"}]],
 ["Präsident",[
  {c:"Wahl", a:"Bundesversammlung, 5 Jahre, eine Wiederwahl"},
  {c:"3 Arten von Macht", t:"tab", a:["Gestaltung|unterschreibt, schlägt Kanzler vor","Diskurs|Kraft des Wortes","Reserve|entscheidet in der Krise"]},
  {c:"Reserve, 3 Fälle", t:"list", a:["Kanzler ohne absolute Mehrheit","Vertrauensfrage verloren","Gesetzgebungsnotstand"]}]],
 ["Nicht verwechseln",[
  {c:"Zustimmung ↔ Einspruch", t:"pair", a:["absolutes Veto","überstimmbar"]},
  {c:"kooperativ ↔ dual", t:"pair", a:["gemeinsam (Deutschland)","getrennt (USA früher)"]},
  {c:"geteilt ↔ geschlossen", t:"pair", a:["2 Personen (Deutschland)","1 Person (USA)"]}]]
];
PAUK[5]=[
 ["Regierung",[
  {c:"Art. 65, 3 Prinzipien", t:"tab", a:["Kanzler|Richtlinien","Ressort|Minister, eigenes Haus","Kollegial|Kabinett entscheidet Streit"]},
  {c:"Grenze des Kanzlers", a:"braucht den Partner: „oberster **Koalitionsmanager**“"},
  {c:"Koalitionen", t:"tab", a:["minimal winning|keiner ist überflüssig","minimum winning|knappste Mehrheit","übergroß|mehr als nötig","Minderheit|wird geduldet"]},
  {c:"Motive", t:"set", a:["office|Ämter","policy|Inhalte"]}]],
 ["Bundestag",[
  {c:"4 Funktionen", t:"list", a:["Wahl","Gesetzgebung","Kontrolle","Kommunikation"]},
  {c:"Neuer Dualismus", a:"Regierung **plus Mehrheit** gegen Opposition"},
  {c:"Typ", a:"„arbeitendes Redeparlament“, Mischform ([[Steffani]])"},
  {c:"Gesetz, 7 Schritte", t:"list", a:["1. Initiative","2. erste Lesung","3. Ausschuss","4. zweite, dritte Lesung","5. Bundesrat","6. Unterschrift","7. Verkündung"]}]],
 ["Karlsruhe",[
  {c:"Richter", a:"Bundestag und Bundesrat je halb, **zwei Drittel**, 12 Jahre"},
  {c:"5 Verfahren", t:"list", a:["Organstreit","Verfassungsbeschwerde","Normenkontrolle","Parteiverbot","Wahlprüfung"]},
  {c:"[[Böckenförde]]", a:"**Rahmenordnung**: Grenzen ja, nicht jede Lösung"},
  {c:"[[Schmidt]]", a:"„Regieren mit Richtern“, Gericht als **Mitregent**"}]],
 ["Nicht verwechseln",[
  {c:"Misstrauen ↔ Vertrauen", t:"pair", a:["Bundestag, neuer Kanzler","Kanzler fragt, Neuwahl"]},
  {c:"Immunität ↔ Indemnität", t:"pair", a:["Schutz vor Strafverfahren","Schutz für Rede und Stimme"]},
  {c:"abstrakt ↔ konkret", t:"pair", a:["Politik fragt, kein Fall","Gericht fragt, mit Fall"]},
  {c:"frei ↔ imperativ", t:"pair", a:["Mandat im Bundestag","Mandat im Bundesrat"]}]]
];
PAUK[6]=[
 ["Legitimation",[
  {c:"[[Hülder]], 3 Säulen", t:"set", a:["Repräsentation|Wahl, Mandat","Responsivität|zuhören, handeln","Rückbindung|sprachlich"]},
  {c:"[[Ismayr]]", a:"Legitimation ist ein **Prozess**, die Wahl allein reicht nicht"},
  {c:"Wahlgrundsätze, 5", t:"list", a:["allgemein","unmittelbar","frei","gleich","geheim"]}]],
 ["Repräsentation",[
  {c:"21. Bundestag", t:"set", a:["32,4 %|Frauen","5,1 %|unter 30"]},
  {c:"Spiegelbild nötig?", t:"tab", a:["Oschmann|ja, sonst „Demokratiesimulation“","Schäuble|nein, gibt es nie genau"]},
  {c:"Systemische Lücke", a:"Nichtwähler **plus** Wähler gescheiterter Parteien"},
  {c:"In Zahlen", t:"set", a:["2013|44,2 %","2025|31,2 %"]}]],
 ["Responsivität",[
  {c:"[[Walter]], 2 Teile", t:"seq", a:["aufnehmen|Wünsche der Bürger","handeln|in der Gesetzgebung"]},
  {c:"Eher ja", t:"tab", a:["Brettschneider|besser als behauptet","Köhler|für die eigenen Wähler"]},
  {c:"Eher nein", t:"tab", a:["Elsässer u. a.|Ärmere werden selten gehört","Mau|Politik folgt der Generation 50 plus"]}]],
 ["Kommunikation",[
  {c:"[[Sarcinelli]], Kette", t:"seq", a:["zustimmen|Politik braucht Zustimmung","begründen|also muss sie erklären","kommunizieren|also muss sie sprechen"]},
  {c:"[[Klein]]", a:"Plenardebatten sind **Legitimationsdebatten**"},
  {c:"Vermittler", t:"set", a:["Parteien|","Verbände|","Medien|"]}]],
 ["Fazit",[
  {c:"[[Hülder]], 4 Lücken", t:"tab", a:["demografisch|wer sitzt drin?","systemisch|wer fehlt ganz?","inhaltlich|welches Thema fehlt?","kommunikativ|wer wird angesprochen?"]}]],
 ["Nicht verwechseln",[
  {c:"Repräsentation<br>↔ Repräsentativität", t:"pair", a:["für andere handeln","zusammengesetzt wie<br>das Volk"]},
  {c:"legitimieren<br>↔ delegitimieren", t:"pair", a:["ich spreche fürs Volk","du sprichst nicht fürs Volk"]}]]
];
PAUK[7]=[
 ["Eigener Art",[
  {c:"Sui generis, 3 Gründe", t:"set", a:["Geschichte|Vertiefung, Erweiterung","Aufbau|eigene Architektur","Gewalt|kein Monopol"]},
  {c:"6 Prinzipien", t:"list", a:["Subsidiarität","Supranationalität","Solidarität","Rechtstreue","Kompromiss","degressive Proportionalität"]},
  {c:"Binnenmarkt, 4 Freiheiten", t:"list", a:["Waren","Personen","Dienstleistungen","Kapital"]}]],
 ["Geschichte",[
  {c:"Verträge, 8 Schritte", t:"list", a:["1. EGKS","2. Rom","3. Fusion","4. Einheitliche Akte","5. Maastricht","6. Amsterdam","7. Nizza","8. Lissabon"]},
  {c:"Erweiterung", t:"tab", a:["1973|Dänemark, Großbritannien, Irland","1995|Finnland, Österreich, Schweden","2004|zehn Staaten, vor allem im Osten"]}]],
 ["Demokratiedefizit",[
  {c:"Dreieck der Vorlesung", t:"set", a:["Legitimation|","Partizipation|","Repräsentation|"]},
  {c:"Lissabon, 4 Antworten", t:"list", a:["stärkeres Parlament","nationale Parlamente","Bürgerinitiative","doppelte Mehrheit"]},
  {c:"Bürgerinitiative", a:"7 Bürger aus 7 Ländern, **1 Million** Unterschriften"}]],
 ["Europawahl",[
  {c:"[[Reif]], [[Schmitt]] 1980", a:"**nationale Nebenwahlen**: weniger wichtig, Innenpolitik zählt"},
  {c:"Merkmale", t:"dir", a:["↑ kleine Parteien","↓ Beteiligung, Regierungsparteien"]},
  {c:"Beteiligung", t:"set", a:["1979|rund 62 %","2014|knapp 43 %","2024|rund 51 %"]}]],
 ["Nicht verwechseln",[
  {c:"strukturell<br>↔ institutionell", t:"pair", a:["kein europäisches Volk","Organe ohne genug<br>Mitsprache"]},
  {c:"EU27: 2007 ↔ 2020", t:"pair", a:["mit Großbritannien,<br>ohne Kroatien","mit Kroatien,<br>ohne Großbritannien"]},
  {c:"EVP ↔ S&D", t:"pair", a:["Christdemokraten, 188","Sozialdemokraten, 136"]}]]
];
PAUK[8]=[
 ["Parteien",[
  {c:"[[Sartori]]", a:"tritt zu **Wahlen** an, um Kandidaten in Ämter zu bringen"},
  {c:"[[Strøm]], 3 Ziele", t:"set", a:["vote|Stimmen","office|Ämter","policy|Inhalte"]},
  {c:"4 Funktionen", t:"list", a:["Interessen vertreten","Politik gestalten","integrieren","Personal auswählen"]},
  {c:"5 Konfliktlinien", t:"tab", a:["Staat, Kirche|CDU/CSU, FDP","Arbeit, Kapital|SPD","Reform, Revolution|Die Linke","materiell, postmateriell|Grüne","offen, geschlossen|AfD"]},
  {c:"4 Parteitypen", t:"seq", a:["Honoratioren|wenige Angesehene","Masse|eine Gruppe, feste Ideologie","Volkspartei|alle Schichten, weniger Ideologie","Kartell|eng mit dem Staat"]}]],
 ["Wahlen",[
  {c:"3 Funktionen", t:"set", a:["Repräsentation|","Legitimation|und Kontrolle","Integration|"]},
  {c:"3 Länder", t:"tab", a:["Deutschland|personalisierte Verhältniswahl","Großbritannien|relative Mehrheit","Frankreich|absolute Mehrheit"]},
  {c:"Reform 2023", t:"set", a:["630 Sitze|fest","Zweitstimme|muss decken","Überhang|abgeschafft"]},
  {c:"Grundmandatsklausel", a:"3 Wahlkreise ersetzen 5 %; Karlsruhe 2024: **gilt weiter**"}]],
 ["Wahlverhalten",[
  {c:"Nichtwähler, 4 Typen", t:"list", a:["unecht (verhindert)","abwägend","unzufrieden","politikfern"]},
  {c:"Beteiligung", t:"dir", a:["↑ Bildung, Kaufkraft","↓ Arbeitslosigkeit"]},
  {c:"Wahlentscheidung", t:"tab", a:["langfristig|Lage, Konfession, Parteibindung","kurzfristig|Kandidat, Thema, Kompetenz"]}]],
 ["Nicht verwechseln",[
  {c:"Mehrheit ↔ Verhältnis", t:"pair", a:["klare Mehrheit","genaues Abbild"]},
  {c:"Format ↔ Fragmentierung", t:"pair", a:["Zahl der Parteien","zählt auch die Größe"]},
  {c:"deskriptiv ↔ substanziell", t:"pair", a:["Abbild","Handeln für andere"]}]]
];
PAUK[9]=[
 ["Populismus",[
  {c:"[[Mudde]]", a:"„reines **Volk**“ gegen „korrupte **Elite**“"},
  {c:"Dünne Ideologie", a:"kleiner Kern, verbindet sich mit anderen Ideologien"},
  {c:"Konflikt mit der Demokratie, 3 Gründe", t:"seq", a:["ein Volkswille|kein Pluralismus","Alleinvertretung|nur wir sprechen fürs Volk","Hindernis|Gerichte, Medien"]}]],
 ["Drei Stufen",[
  {c:"Ziel, [[Lewandowsky]]", t:"stair", a:["populistisch|illiberale Demokratie","radikal|autoritäre Demokratie","extrem|Autokratie"]},
  {c:"[[Mudde]], radikale Rechte", t:"set", a:["Nativismus|nur „Einheimische“","Autoritarismus|strenge Ordnung"]}]],
 ["Neue Rechte",[
  {c:"Woher", a:"Frankreich 1968, Kreis um [[Benoist]]"},
  {c:"Metapolitik", a:"erst **Kultur und Sprache**, dann Politik (nach Gramsci)"},
  {c:"Ethnopluralismus", a:"Kulturen trennen; „Kultur“ ersetzt „Rasse“"}]],
 ["Ursachen, Folgen",[
  {c:"[[Arzheimer]], 3 Ebenen", t:"tab", a:["Mikro|Einstellungen, Kandidaten","Meso|Parteien, Parteiensystem","Makro|Zuwanderung, Medien, Institutionen"]},
  {c:"Relative Deprivation", a:"**Gefühl**, zu kurz zu kommen, nicht messbare Armut"},
  {c:"Protestwahl?", a:"reicht nicht: Viele wollen die **Inhalte**"},
  {c:"Einfluss", t:"tab", a:["direkt|regiert mit","indirekt|andere übernehmen die Positionen"]},
  {c:"Umbau, 3 Felder", t:"set", a:["Justiz|","Medien|","Gesellschaft|"]}]],
 ["Was tun?",[
  {c:"2 Strategien", t:"tab", a:["Engage|übernehmen, koalieren","Disengage|Abstand halten, isolieren"]},
  {c:"Cordon sanitaire", a:"wirkt nur **von Anfang an** und **von allen**"},
  {c:"Positionen übernehmen", t:"tab", a:["Heinze|umstritten","Lewandowsky|nützt meist nicht"]}]],
 ["Nicht verwechseln",[
  {c:"radikal ↔ extrem", t:"pair", a:["gegen Teile der<br>liberalen Demokratie","gegen die Demokratie<br>als Ganzes"]},
  {c:"Angebot ↔ Nachfrage", t:"pair", a:["Partei, Strategie","Wähler, Einstellungen"]}]]
];
PAUK[10]=[
 ["Polarisierung",[
  {c:"Bild", t:"set", a:["Trampeltier|2 Höcker: polarisiert","Dromedar|1 Höcker: Mitte stark"]},
  {c:"[[Schwanholz]], 3 Arten", t:"tab", a:["kognitiv|Sachthemen","affektiv|Gefühle gegen Gruppen","wahrgenommen|Eindruck von Spaltung"]},
  {c:"Ist Deutschland polarisiert?", t:"tab", a:["Mau|nein, Gruppen liegen nah","Merkel|ja, Kosmopoliten gegen Kommunitaristen"]},
  {c:"3 Verstärker", t:"set", a:["Parteien|populistische","Ungleichheit|ökonomisch","Online|nur Eindruck"]}]],
 ["Gegenmittel",[
  {c:"Kern", a:"persönliche, respektvolle **Begegnung**"},
  {c:"Schule, 3 Gründe", t:"set", a:["Schulpflicht|erreicht alle","Begegnung|ohne Bildschirm","Übung|streiten lernen"]},
  {c:"Neutral?", a:"gegenüber Parteien ja, gegenüber dem **Grundgesetz** nein"}]],
 ["Vergleichen",[
  {c:"[[Lijphart]], 4 Methoden", t:"list", a:["Experiment","Statistik (viele Fälle)","Vergleich (wenige)","Fallstudie (ein Fall)"]},
  {c:"Variablen", t:"tab", a:["x, unabhängig|vermutete Ursache","y, abhängig|wird erklärt","Kontext|Rahmen"]},
  {c:"Tertium comparationis", a:"gemeinsamer **Maßstab** des Vergleichs"}]],
 ["Fallstudien",[
  {c:"5 Typen", t:"tab", a:["repräsentativ|typisch","prototypisch|Vorläufer","abweichend|passt nicht zur Theorie","entscheidend|Härtetest","archetypisch|begründet eine Theorie"]},
  {c:"Selection bias", a:"nur Fälle **mit** dem Ergebnis gewählt"}]],
 ["Nicht verwechseln",[
  {c:"MSCD ↔ MDCD", t:"pair", a:["ähnliche Fälle,<br>Ergebnis verschieden","verschiedene Fälle,<br>Ergebnis gleich"]},
  {c:"Differenz ↔ Konkordanz", t:"pair", a:["suche den Unterschied","suche das Gemeinsame"]},
  {c:"synchron ↔ diachron", t:"pair", a:["gleiche Zeit","verschiedene Zeiten"]}]]
];
/* ---------- Seminar (Dr. Schwarz): k:1 = Thema einer Beispielfrage von ihm ---------- */
PAUK[101]=[
 ["Grundbegriffe",[
  {c:"Politik, 3 Fragen", t:"tab", a:["Polity|in welchem Rahmen?","Politics|wie?","Policy|was?"]},
  {c:"Macht, [[Korte]]", a:"kein Besitz, täglich **erarbeitet**, vor allem durch Kommunikation"},
  {c:"Governance, 4 Formen", t:"list", a:["Hierarchie","Netzwerk","Verhandlung","Wettbewerb"]},
  {c:"[[Schuppert]], 4 Zugänge", t:"tab", a:["Struktur|Institutionen","Prozess|Politikmanagement","Inhalte|Politikfelder","Kommunikation|Medien"]}]],
 ["Regierungssysteme",[
  {c:"[[Steffani]], Primärmerkmal", a:"Kann das Parlament die Regierung **abberufen**?"},
  {c:"[[Linz]], Gefahr Präsident", t:"list", a:["starr (divided government)","doppelte Legitimation","winner takes all"]},
  {c:"[[Lijphart]]: Deutschland", a:"**föderale Konsensdemokratie**"},
  {c:"[[Tsebelis]], Vetospieler", a:"ihre Zustimmung ist für einen Wechsel **nötig**"},
  {c:"Politikwechsel leichter bei", t:"set", a:["wenigen|Vetospielern","Nähe|im Programm"]}]],
 ["Kultur",[
  {c:"[[Almond]], [[Verba]]", t:"tab", a:["parochial|kein Bezug zum System","subject|bewertet nur Ergebnisse","participant|weiß und beteiligt sich"]},
  {c:"[[Lipset]], Raster", t:"tab", a:["A|legitim und effektiv: stabil","B|nur legitim: Krise","C|nur effektiv: instabil","D|weder noch: Zusammenbruch"], h:"BRD: von C nach A"}]],
 ["Policy",[
  {c:"Zyklus", t:"seq", a:["Problem|Agenda-Setting","Programm|Formulierung","Umsetzung|Implementation","Bewertung|Evaluation, Ende"]},
  {c:"[[Mayntz]], 3 Programme", t:"set", a:["regulativ|Verbot","Anreiz|Prämie","Leistung|Angebot"]},
  {c:"[[Lowi]]", a:"**Policy** bestimmt **Politics**"}]],
 ["Nicht verwechseln",[
  {c:"Darstellung<br>↔ Entscheidung", t:"pair", a:["Bühne, Medien","Verfahren, Ausschuss"]},
  {c:"diffus ↔ spezifisch", t:"pair", a:["System, langfristig","Leistung, schwankt"]},
  {c:"innen ↔ außen", t:"pair", a:["mehr Mitspieler im Land","EU, Globalisierung"], h:"Verlust an Souveränität"}]]
];
PAUK[102]=[
 ["Parteien",[
  {c:"[[Mielke]], 2 Aufgaben", k:1, t:"set", a:["Repräsentation|Konflikte übertragen","Integration|Gruppen einbinden"]},
  {c:"3 Besonderheiten", k:1, t:"seq", a:["Einfluss|strukturell hoch","Gatekeeper|im Parlament","bündeln|und durchsetzen"]},
  {c:"Art. 21 GG, 4 Grundsätze", t:"list", a:["Freiheit","Gleichheit","Öffentlichkeit","innere Demokratie"]},
  {c:"Verbot", a:"nur [[BVerfG]]; NPD 2017: verfassungsfeindlich, **ohne Potenzialität**"}]],
 ["Parteiensystem",[
  {c:"Union + SPD", k:1, t:"set", a:["1976|91,2 %","2005|69,4 %","2009|56,8 %"]},
  {c:"Seit 1990, 3 Trends", k:1, t:"dir", a:["↑ mehr Parteien","↑ stärkere Schwankung","↓ Beteiligung, Bindung"]},
  {c:"2 Cleavages", t:"tab", a:["ökonomisch|Gerechtigkeit gegen Marktfreiheit","kulturell|libertär gegen autoritär"]},
  {c:"[[Mielke]], These", a:"Nicht die Wähler, die **Eliten** haben sich entfernt"},
  {c:"Repräsentationslücke", a:"Kurs der SPD unter Schröder → Raum für **Die Linke**"}]],
 ["Wahlverhalten",[
  {c:"4 Ansätze", t:"tab", a:["mikrosoziologisch|Umfeld|Lazarsfeld","makrosoziologisch|Cleavages|Lipset, Rokkan","sozialpsychologisch|Partei, Kandidat, Thema|Campbell","Rational Choice|Nutzen|Downs"]},
  {c:"Kritik", t:"tab", a:["mikro|erklärt keinen schnellen Wechsel","makro|erklärt nicht den Einzelnen","psychologisch|Gewichtung unklar","rational|niemand weiß alles"]}]],
 ["Nicht verwechseln",[
  {c:"Volkspartei ↔ catch-all", t:"pair", a:["breit, aber mit Profil","breit, ohne Profil"]},
  {c:"system ↔ party change", t:"pair", a:["Zahl und Größe","Typ der Partei"]},
  {c:"Duverger: innen ↔ außen", t:"pair", a:["im Parlament entstanden","außerhalb entstanden"]}]]
];
PAUK[103]=[
 ["Begriffe",[
  {c:"Regierung, 3 Kreise", t:"stair", a:["engste|nur das Kabinett","enge|plus Kanzleramt, Ministerien","weite|plus Parlament"]},
  {c:"[[Zürn]], regieren", a:"Konflikte **gezielt regeln**, dauerhaft, ohne bloße Gewalt"},
  {c:"ZPES", a:"Parlament, Regierung, Gerichte: aus **Input** wird **Output**"}]],
 ["Wer entscheidet?",[
  {c:"[[Schuett-Wetschky]]", t:"tab", a:["entscheiden|Regierungsparteien, Fraktionen","beschließen|Regierung und Parlament"], h:"Die Organe sind die Arme der Parteien."},
  {c:"[[Rudzio]], informelles Zentrum", t:"list", a:["Bundesregierung","Regierungsparteien","Regierungsfraktionen"]},
  {c:"Geschlossen, 3 Gründe", t:"set", a:["handeln|Mehrheit","glaubwürdig|beim Wähler","Amt|der Minister"]}]],
 ["Der Streit",[
  {c:"[[Kirchhof]]: Parlament verliert an", t:"list", a:["EU","Parteien","Kommissionen","Absprachen mit Verbänden"]},
  {c:"[[Schuett-Wetschky]] dagegen", t:"list", a:["war nie anders","Parlament = Parteileute","Parteigründung ist frei","BVerfG billigt es"]},
  {c:"Fazit", a:"Krise der **Theorie**, nicht der Praxis"}]],
 ["Grenzen",[
  {c:"[[Schmidt]], 4 Machtgrenzen", t:"list", a:["Opposition, Bundesrat","Verfassung, Gerichte","EU","Verwaltung der Länder"]},
  {c:"[[Beyme]]", a:"**kooperativer Parlamentarismus**: oft muss man sich einigen"},
  {c:"[[Schwarz]], Fazit", a:"Gewaltenteilung heißt **Verschränkung**, nicht Trennung"}]],
 ["Nicht verwechseln",[
  {c:"Entscheidung<br>↔ Beschluss", t:"pair", a:["legt Inhalt fest","formale Abstimmung"]},
  {c:"Vetospieler ↔ Mitregent", t:"pair", a:["ohne ihn geht nichts","Einfluss, kein Veto nötig"]},
  {c:"sozial ↔ dezisiv", t:"pair", a:["Ämter offen für alle","viele wirken mit"]},
  {c:"Herrschaft ↔ Versorgung", t:"pair", a:["Posten für die Politik","Posten als Dank"], h:"Patronage (Decker)"}]]
];
PAUK[104]=[
 ["Grundlagen",[
  {c:"Wer ist souverän?", t:"tab", a:["Staatenbund|die Glieder","Bundesstaat|beide Ebenen","Einheitsstaat|das Zentrum"]},
  {c:"3 Leitbilder", k:1, t:"tab", a:["kooperativ|gemeinsam absprechen","verflochten|gemeinsam entscheiden müssen","Wettbewerb|selbst entscheiden"]},
  {c:"[[Elazar]]", t:"set", a:["self rule|jede für sich","shared rule|gemeinsam"]}]],
 ["Verflechtung",[
  {c:"[[Scharpf]] 1985, die Falle", t:"seq", a:["schlechte Lösungen|ineffizient, passen nicht","kein Ausweg|kann eigene Regeln nicht ändern"]},
  {c:"Einwände", t:"list", a:["Akteure lernen","zu viel Blick auf Geld","löste auch Probleme","Schwächen gibt es auch ohne"]},
  {c:"Parteienbundesstaat", a:"Opposition bremst über den **Bundesrat**"}]],
 ["Reformen",[
  {c:"5 Stationen", t:"tab", a:["1969|Verflechtung","1994|nach der Einheit","2006|Entflechtung","2009|Schuldenbremse","2017|Finanzausgleich, mehr Bund"]},
  {c:"Zustimmungsgesetze", t:"set", a:["55 %|nach 1969","37 %|2017 bis 2021"]},
  {c:"[[Benz]]: 2004 scheitert", t:"set", a:["Leitidee|Nullsummenspiel","Ablauf|schlecht organisiert","Spitze|schwach"]}]],
 ["Fall: Social Media",[
  {c:"Wer regelt was?", k:1, t:"tab", a:["Bund|Jugendschutzgesetz","Länder|Staatsvertrag","EU|Digital Services Act"]},
  {c:"Altersgrenze (12/2026)", k:1, t:"tab", a:["13|Bundesregierung","14|elf Länder","15|EU-Kommission","16|Australien, gilt schon"]}]],
 ["Nicht verwechseln",[
  {c:"funktional ↔ dual", t:"pair", a:["Bund: Gesetz, Land: Vollzug","jede Ebene ganz"]},
  {c:"arguing ↔ bargaining", t:"pair", a:["mit Gründen, öffentlich","Tausch, hinter Türen"]},
  {c:"Landesregierung<br>↔ Landtag", t:"pair", a:["gewinnt Mitsprache","verliert Macht"]}]]
];
PAUK[105]=[
 ["Europäisierung",[
  {c:"Definition", a:"**Rückwirkung** der Integration auf den Nationalstaat"},
  {c:"2 Richtungen", t:"tab", a:["uploading|eigenes Modell nach Brüssel|EZB nach Muster der Bundesbank","downloading|EU-Vorgabe ins Land|Richtlinie wird Gesetz"]},
  {c:"[[Radaelli]], 4 Stufen", t:"tab", a:["−|Retrenchment, Gegenreaktion","0|Inertia, nichts ändert sich","+|Absorption, Kern bleibt","++|Transformation"]},
  {c:"Goodness of fit", a:"je schlechter es **passt**, desto mehr Druck"}]],
 ["Mitreden",[
  {c:"Art. 23 GG", t:"tab", a:["Abs. 2|Regierung informiert früh","Abs. 4|Bundesrat ist beteiligt"]},
  {c:"Wer verliert?", t:"dir", a:["↑ Bundesregierung im Rat","↓ Bundestag, Landtage"]},
  {c:"Länder", t:"tab", a:["Sturm|in der Defensive","Grünhage|umfassend beteiligt"]}]],
 ["Deutschlands Rolle",[
  {c:"[[Schimmelfennig]]", k:1, a:"**Status-quo-Macht**: bremst Ausbau, rettet vor Zerfall"},
  {c:"Intergouvernemental, 3 Schritte", k:1, t:"seq", a:["Interessen|aus der Gesellschaft","verhandeln|Regierungen","Macht|entscheidet"]},
  {c:"Macht kommt von", k:1, t:"set", a:["Verwundbarkeit|gering","Unverzichtbarkeit|hoch"]},
  {c:"Wenig Macht bei", k:1, t:"set", a:["Steuern|Veto anderer","Asyl|selbst verwundbar"]},
  {c:"[[Bulmer]], [[Paterson]]", k:1, a:"**reluctant hegemon**: zögerliche Führungsmacht"},
  {c:"Leitbilder", t:"tab", a:["ab 1950|Vereinigte Staaten von Europa","1990er|Subsidiarität","Eurokrise|Stabilitätsunion","ab 2022|geopolitisches Europa"]}]],
 ["Nicht verwechseln",[
  {c:"Integration<br>↔ Europäisierung", t:"pair", a:["Staaten bauen Europa","Europa verändert Staaten"]},
  {c:"ultra vires ↔ Identität", t:"pair", a:["EU überschreitet Befugnis","Kern des GG berührt"]},
  {c:"Herzog ↔ Töller", t:"pair", a:["84 % (umstritten)","etwa 40 %"], h:"Anteil der EU an deutschen Gesetzen"}]]
];
PAUK[106]=[
 ["Organe",[
  {c:"2 Arten", t:"tab", a:["intergouvernemental|Europäischer Rat, Rat der EU","supranational|Parlament, Kommission, Gerichtshof"]},
  {c:"Europäischer Rat", t:"set", a:["lenken|Leitlinien","wählen|Spitzenposten","gestalten|System"]},
  {c:"Rat der EU", a:"Minister, Vorsitz wechselt alle **6 Monate**"},
  {c:"Parlament", t:"dir", a:["↑ Politik gestalten, kontrollieren","↓ Initiativrecht fehlt"]},
  {c:"Kommission, 4 Rollen", t:"list", a:["Motor","Exekutive","Hüterin der Verträge","Außenvertretung"]},
  {c:"Gerichtshof, 2 Urteile", t:"tab", a:["Van Gend & Loos|EU-Recht wirkt direkt","Costa/ENEL|EU-Recht hat Vorrang"]}]],
 ["Entscheiden",[
  {c:"Qualifizierte Mehrheit", t:"set", a:["55 %|der Staaten","65 %|der Bevölkerung","4|Staaten blockieren"]},
  {c:"Einstimmig bei", t:"set", a:["Außenpolitik|","Finanzrahmen|","Steuern|"]},
  {c:"Brückenklausel", a:"von einstimmig zu Mehrheit **ohne neuen Vertrag**"},
  {c:"Gesetz", t:"seq", a:["Kommission|schlägt vor","Parlament + Rat|entscheiden gleichberechtigt","Trilog|informeller Kompromiss"]},
  {c:"Subsidiarität", a:"EU nur, wenn Staaten es **nicht ausreichend** können"}]],
 ["Was ist die EU?",[
  {c:"[[BVerfG]] 1993", a:"**Staatenverbund**, kein europäisches Staatsvolk"},
  {c:"[[Schwarz]]", a:"**sui generis**: mehrere Arten zu entscheiden zugleich"},
  {c:"Vertrag ändern", t:"list", a:["1. Entwurf","2. Konvent","3. Regierungskonferenz","4. Ratifizierung"]}]],
 ["Nicht verwechseln",[
  {c:"A-Punkt ↔ B-Punkt", t:"pair", a:["geklärt, nur annehmen","strittig, verhandeln"]},
  {c:"Zustimmung ↔ Anhörung", t:"pair", a:["Nein stoppt alles","Rat ist nicht gebunden"]},
  {c:"Ausgaben ↔ Einnahmen", t:"pair", a:["Rat und Parlament","Staaten einstimmig"]},
  {c:"Ressort ↔ Kollegialität", t:"pair", a:["eigenes Fach","Beschluss aller"]}]]
];
PAUK[107]=[
 ["Beitritt",[
  {c:"Art. 49 EUV", k:1, a:"jeder **europäische** Staat, der die Werte (Art. 2) achtet"},
  {c:"Kopenhagen 1993", k:1, t:"tab", a:["politisch|Institutionen, Menschenrechte, Minderheiten","wirtschaftlich|wettbewerbsfähiger Markt","Acquis|das ganze EU-Recht","„vergessen“|Aufnahmefähigkeit der EU"]},
  {c:"Weg", k:1, t:"seq", a:["Antrag|Stellungnahme der Kommission","Kandidat|Rat einstimmig","Kapitel|Screening, 35 Kapitel","Vertrag|Rat, Parlament, alle Staaten"]}]],
 ["Runden",[
  {c:"Jahre", t:"tab", a:["1973|Großbritannien, Irland, Dänemark","1981/86|Griechenland, Spanien, Portugal","1995|Österreich, Schweden, Finnland","2004/07|zwölf Staaten","2013|Kroatien"]},
  {c:"[[Schwarz]], 3 Modelle", t:"tab", a:["Krönung|erst erfüllen, dann hinein|2004","Sozialisierung|hinein, dann nacharbeiten|2007","Überbrückung|Angebote auf Zeit|Westbalkan"]}]],
 ["Warum?",[
  {c:"3 Motive, 3 Theorien", t:"tab", a:["Wohlstand|Intergouvernementalismus","Sicherheit|Realismus","Identität|Konstruktivismus"]},
  {c:"[[Schimmelfennig]]", a:"**rhetorical action**: Wer mit Werten wirbt, ist gebunden"},
  {c:"[[Lippert]], Bilanz", t:"dir", a:["↑ Stabilität, größerer Markt","↓ uneinheitlich, überdehnt"]}]],
 ["Dilemma",[
  {c:"Kopenhagen-Dilemma", a:"vor dem Beitritt streng, **danach** kaum Mittel"},
  {c:"Art. 7 EUV", t:"seq", a:["Gefahr|vier Fünftel im Rat","Verletzung|Europäischer Rat einstimmig","Rechte weg|qualifizierte Mehrheit"]},
  {c:"Beitritt in Stufen", t:"set", a:["50 %|Beobachter","75 %|Rederecht","100 %|ohne Veto","voll|Mitglied"]},
  {c:"Chancen und Risiken, 3 Prüfpunkte", k:1, t:"set", a:["handeln|Vetos","Struktur|Organe, Geld","Zusammenhalt|Werte"]}]],
 ["Nicht verwechseln",[
  {c:"Vertiefung ↔ Erweiterung", t:"pair", a:["Gegenteil: Desintegration","Gegenteil: Austritt"]},
  {c:"Preparedness ↔ Progress", t:"pair", a:["Stand der Vorbereitung","Verbesserung zuletzt"]}]]
];
PAUK[108]=[
 ["Drei Mächte",[
  {c:"Wodurch wirken sie?", t:"tab", a:["Militärmacht|Zwang, Waffen","Zivilmacht|Handel, Verträge","normative Macht|prägt, was normal ist"]},
  {c:"Wer steht wofür?", t:"tab", a:["Duchêne 1972|Zivilmacht","Bull 1982|ohne Militär ein Widerspruch","Manners 2002|normative Macht","Diez 2005|Was bewirkt diese Rede?"]}]],
 ["Manners",[
  {c:"5 Hauptnormen", t:"list", a:["Frieden","Freiheit","Demokratie","Rechtsstaat","Menschenrechte"]},
  {c:"3 Gründe", t:"set", a:["Geschichte|nach dem Krieg","Hybrid|über und zwischen Staaten","Verträge|Werte im Recht"]},
  {c:"3 Behauptungen", t:"seq", a:["Sein|sie verändert Normen","Handeln|sie verhält sich so","Sollen|sie soll es tun"]},
  {c:"Beispiel", a:"**Todesstrafe**: kein eigener Nutzen, auch gegen Partner"}]],
 ["Prüfen",[
  {c:"[[Niemann]], [[Junne]], 3 Fragen", t:"seq", a:["Wirkung|Ändert sich die Norm?","Motiv|Norm oder Interesse?","Umgang|zuhören oder Einheitslösung?"]},
  {c:"3 Hegemonen", t:"tab", a:["sanft|Soft Power","normativ|meint es ernst, nutzt Druck","strategisch|Normen als Tarnung"]},
  {c:"2 Fälle", t:"tab", a:["Bosnien|wenig Mitsprache, harte Mittel","Moldau|Anreize, doppelte Standards"]},
  {c:"Fazit", a:"in der Nähe **soft hegemony**, in der Welt mehr Anspruch als Wirkung"}]],
 ["Kritik",[
  {c:"4 Stimmen", t:"tab", a:["Bicchi|Eurozentrismus","Sjursen|klingt wie Selbstlob","Hyde-Price|Werkzeug der Mächtigen","Nicolaïdis|EUtopie: innen verfehlt"]},
  {c:"[[Diez]]", a:"**Othering**: „wir“ schafft „die anderen“. Hilfe: Reflexivität"}]],
 ["Nicht verwechseln",[
  {c:"Zivil- ↔ normative Macht", t:"pair", a:["greifbare Mittel, bewahrt","Ideen, verändert"]},
  {c:"Soft ↔ Hard Power", t:"pair", a:["anziehen, überzeugen","drohen, bestrafen"]},
  {c:"inklusiv ↔ reflexiv", t:"pair", a:["andere reden mit","sich selbst prüfen"]}]]
];
PAUK[109]=[
 ["Legitimation",[
  {c:"3 Formen", k:1, t:"tab", a:["Input|Wer darf mitbestimmen?|Scharpf","Output|Was kommt heraus?|Scharpf","Throughput|Wie läuft das Verfahren?|Schmidt"]},
  {c:"[[Schmidt]], gutes Verfahren", t:"list", a:["wirksam","verantwortlich","transparent","inklusiv","offen"]},
  {c:"Zusammenspiel", a:"Schlechter **Throughput** beschädigt alles, guter fällt kaum auf"},
  {c:"Wende: Maastricht", t:"seq", a:["permissive consensus|still gewähren lassen","constraining dissensus|Streit bremst"]}]],
 ["Die Debatte",[
  {c:"Vorwürfe, 5", k:1, t:"list", a:["nationale Parlamente verlieren","EU-Parlament zu schwach","keine europäischen Wahlen","zu weit weg","Politik weicht ab"]},
  {c:"Kein Defizit", k:1, t:"tab", a:["Majone|EU ist Regulierer, unabhängig ist gut","Moravcsik|mit echten Staaten vergleichen"]},
  {c:"Doch ein Defizit", k:1, t:"tab", a:["Follesdal, Hix|Wettbewerb um Führung fehlt","Kielmansegg|kein europäisches Volk"]},
  {c:"[[Habermas]]", a:"**Exekutivföderalismus**: Regierungen an Parlamenten vorbei"},
  {c:"[[Nicolaïdis]]", a:"**Demoi-kratie**: Völker regieren gemeinsam, nicht als eines"}]],
 ["Reformen",[
  {c:"Nutzen und Grenze", k:1, t:"tab", a:["Parlament|mehr Input|kein Initiativrecht","Bürgerinitiative|setzt Themen|erzwingt nichts","Frühwarnsystem|bindet Parlamente ein|kein Veto","Spitzenkandidat|Wahl mit Gesicht|nicht verbindlich"]},
  {c:"Kongruenz-Dilemma", a:"entschieden wird **europäisch**, kontrolliert **national**"},
  {c:"Fälle (12/2026)", k:1, t:"tab", a:["SAFE|150 Mrd. ohne Parlament, Klage","My Voice, My Choice|über 1,1 Mio., nur Verweis auf Fonds"]}]],
 ["Nicht verwechseln",[
  {c:"voice ↔ influence", t:"pair", a:["gehört werden","etwas ändern"]},
  {c:"Legitimität ↔ Legitimation", t:"pair", a:["ist anerkannt","Weg dorthin"]},
  {c:"Effizienz ↔ Umverteilung", t:"pair", a:["unabhängige Stelle genügt","gewählte Mehrheit nötig"], h:"Majone"}]]
];
