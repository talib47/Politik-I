/* ================= Seminar, Block I: Folien des Dozenten (Schwarz, 29.10.2026, 26 Folien), nachgetragen am 27.12. =================
   Kern (unmarkiert). Fachinhalt nur Folien 2–6, dazu Klausurhinweise Folien 19–24. IDs se1-… nie umbenennen.
   Beispielfragen (Folien 20–22) sinngemäß gekürzt. Frage 1 als Probe-Essay se2-e4 (Block II); Frage 2 gehört zu Block III/IV, Frage 3 zu Block V. */
{ const u=UPLOADS.find(x=>x.ch===101), i=u.items.find(x=>x.k==="Folien"); i.ok=true; i.t="Folien des Dozenten (01_einführung)"; u.added="2026-12-27"; }
chOf(101).lit="Folien „I. Einführung“ (29.10.). "+chOf(101).lit;

LESSONS[101].unshift({id:"se1-13", t:"Folien: Politik, System und die Klausurfragen", html:`
<p>Du willst morgens in den Bus steigen, und das Ticket ist teurer geworden. Wer hat das entschieden, wie lief das ab, und nach welchen Regeln? Genau so sortiert die Politikwissenschaft Politik.</p>
<h3>Was Wissenschaft leisten soll</h3>
<p>Schwarz beginnt mit <b>Patzelt (2007, S. 67)</b>: Wissenschaft will Aussagen, die <b>empirisch und logisch</b> besser abgesichert sind als das, was der gesunde Menschenverstand schon hergibt. Für dein Essay heißt das: nicht nur meinen, sondern mit Begriffen und Belegen begründen.</p>
<h3>Politik in einer Frage</h3>
<div class="quote">Was soll wie in welchem Rahmen allgemein verbindlich gemacht werden?<cite>Folie 4, nach Bernauer et al. 2009, S. 56</cite></div>
<div class="merk"><b>Drei Wörter, drei Dimensionen</b><div class="mrows">
<div><span class="ml">Was → Policy</span><span>Inhalte, Ziele, Programme und Instrumente in einem Politikfeld</span></div>
<div><span class="ml">Wie → Politics</span><span>Prozesse: Konflikt und Konsens, Macht erwerben und erhalten, konkurrierende Interessen</span></div>
<div><span class="ml">Rahmen → Polity</span><span>Struktur des Systems: Institutionen, Organisation, Normen</span></div></div></div>
<p>Auf der Folie überschneiden sich die drei Kreise. Sie lassen sich also trennen, kommen in der Wirklichkeit aber zusammen vor.</p>
<h3>Politisches System: zwei Schaubilder</h3>
<ul><li><b>Easton (1965):</b> Aus der Umwelt kommen <b>Forderungen</b> (demands) und <b>Unterstützung</b> (support) als Inputs. Das System macht daraus <b>Entscheidungen und Handlungen</b> (Outputs). Diese wirken zurück auf neue Inputs.</li>
<li><b>Almond et al. (2010):</b> Sie öffnen Eastons Kasten und zeigen <b>drei Gruppen von Funktionen</b>, dazu <b>zwei Umwelten</b>, die gesellschaftliche und die internationale.</li></ul>
<div class="merk"><b>Funktionen bei Almond et al.</b><div class="mrows">
<div><span class="ml">System</span><span>Sozialisation, Rekrutierung, Kommunikation</span></div>
<div><span class="ml">Prozess</span><span>Interessen artikulieren, Interessen bündeln (Aggregation), Policy-making, umsetzen und bewerten</span></div>
<div><span class="ml">Policy</span><span>Extraktion, Regulierung, Distribution</span></div></div></div>
<div class="ergbox"><b>Ergänzung</b>Extraktion heißt: Der Staat holt sich Mittel, zum Beispiel Steuern. Beide Modelle kennst du ausführlicher aus der Vorlesung, Sitzung 1.</div>
<h3>So sehen Klausurfragen bei Schwarz aus</h3>
<p>Er zeigt drei Beispiele (hier gekürzt). Alle drei sind gleich gebaut: <b>erst ein Konzept erläutern, dann einen aktuellen Fall diskutieren.</b></p>
<ol class="gl"><li><b>AfD und Parteiensystem:</b> Rolle der Parteien erläutern, Stellung der AfD analysieren, Herausforderungen für Parlament, Repräsentation und Parteiendemokratie diskutieren. <span class="small muted">Block II</span></li>
<li><b>Social Media und Jugendschutz:</b> Rolle von Bundestag und Bundesregierung darstellen, Chancen und Grenzen der Regulierung im Föderalismus diskutieren, mit Beispielen aus anderen Ländern. <span class="small muted">Block III und IV</span></li>
<li><b>Deutschlands Rolle in der EU:</b> mit theoretischen Ansätzen erläutern, dann diskutieren: gestaltende Führungsmacht oder zurückhaltender Koordinator? <span class="small muted">Block V</span></li></ol>
<p class="small muted">Es sind Beispiele. Welche Themen drankommen, wird abgestimmt und am 28.01. bekannt gegeben, die genauen Fragen nicht.</p>
<h3>Woran er das Essay misst</h3>
<ul><li><b>Aufbau und Struktur:</b> Ist der Text nachvollziehbar gegliedert?</li>
<li><b>Argumentation:</b> Führt ein roter Faden zur Antwort? Gibt es einen <b>analytischen Rahmen</b>?</li>
<li><b>Fachwissen:</b> Sind Konzepte und Begriffe richtig verwendet und erklärt?</li>
<li><b>Anwendung:</b> Werden Theorien und Konzepte wirklich für die Frage eingesetzt?</li></ul>
<div class="merk"><b>Das bleibt hängen</b>Was = Policy, wie = Politics, Rahmen = Polity. Und im Essay: ein Konzept erklären und es dann auf den Fall anwenden.</div>`,
check:[
 {q:"„Was soll wie in welchem Rahmen allgemein verbindlich gemacht werden?“ Welches Wort steht für Politics?", o:["Was","Wie","Rahmen"], a:1, ex:"Politics ist der Prozess: Wie wird gestritten, verhandelt und entschieden?",
  w:{0:"„Was“ steht für Policy, also für die Inhalte.",2:"„In welchem Rahmen“ steht für Polity, also für Institutionen und Normen."}},
 {q:"Was zeigen Almond et al. (2010) zusätzlich zu Easton?", o:["Forderungen und Unterstützung als zwei Arten von Inputs","Die Rückwirkung von Outputs auf neue Inputs","Welche Funktionen im Inneren des Systems ablaufen"], a:2, ex:"Easton zeigt das System als Kasten. Almond et al. füllen ihn mit System-, Prozess- und Policy-Funktionen.",
  w:{0:"Diese Unterscheidung steht schon in Eastons Schaubild.",1:"Auch die Rückkopplung gibt es schon bei Easton."}},
 {q:"Wie sind die drei Beispielfragen von Schwarz aufgebaut?", o:["Konzept erläutern, dann einen aktuellen Fall diskutieren","Einen Text aus dem Seminar zusammenfassen, dann den Autor kritisieren","Begriffe definieren, dann Jahreszahlen und Urteile aufzählen"], a:0, ex:"Darum brauchst du für jedes Thema beides: ein passendes Konzept mit Autor und einen Fall, auf den du es anwendest.",
  w:{1:"Eine Zusammenfassung verlangt keine der drei Fragen. Texte sind Werkzeug, nicht Thema.",2:"Reines Aufzählen reicht nicht: Alle drei Fragen verlangen am Ende eine Diskussion."}}
]});

CARDS[101].unshift(
 {id:"se1-c45", f:"Politik in einer Frage: Welches Wort gehört zu welcher Dimension?", b:"Was: Policy\nWie: Politics\nIn welchem Rahmen: Polity\nBeispiel: Handyverbot an Schulen (was), Streit im Landtag (wie), Kultur ist Ländersache (Rahmen)"},
 {id:"se1-c46", f:"Wissenschaft nach Patzelt (2007)", b:"Was: Aussagen herstellen, die über den gesunden Menschenverstand hinausgehen\nWorin besser: im empirischen und logischen Wahrheitsgehalt\nBeispiel: Statt „Die Jugend wählt nicht“ die Wahlbeteiligung nach Alter prüfen"},
 {id:"se1-c47", f:"Eastons Schaubild (1965): Weg vom Input zum Output", b:"Inputs: Forderungen und Unterstützung\nSystem: verarbeitet sie\nOutputs: Entscheidungen und Handlungen\nDanach: Rückwirkung auf neue Inputs"},
 {id:"se1-c48", f:"Almond et al. (2010): drei Gruppen von Funktionen", b:"System: Sozialisation, Rekrutierung, Kommunikation\nProzess: Artikulation, Aggregation, Policy-making, Umsetzung und Bewertung\nPolicy: Extraktion, Regulierung, Distribution"},
 {id:"se1-c49", f:"Essay bei Schwarz: Was prüft er bei „Argumentation“?", b:"1. Roter Faden bis zur Antwort auf die Frage\n2. Analytischer Rahmen\nBeispiel: Mit Repräsentation und Integration (Mielke) durch das ganze Essay führen"},
 {id:"se1-c50", f:"Bauplan der Beispiel-Klausurfragen von Schwarz", b:"Teil 1: Konzept oder Institution erläutern\nTeil 2: auf einen aktuellen Fall anwenden und diskutieren\nBeispiel: Theorien zur Europapolitik erläutern, dann „Führungsmacht oder Koordinator?“"});
Object.assign(CARD_CTX,{"se1-c45":"Folie 4","se1-c46":"Folie 2","se1-c47":"Folie 5","se1-c48":"Folie 6","se1-c49":"Folie 23","se1-c50":"Folien 20–22"});
Object.assign(CARD_INFO,{"se1-c48":"Extraktion: Der Staat holt sich Mittel, etwa Steuern. Distribution: Er verteilt sie."});

KREUZ.push({id:"se1-x10", ch:101, stem:"Zu den Einführungsfolien von Schwarz gilt:", s:[
 ["Polity bezeichnet die Prozesse von Konfliktaustragung und Machterwerb.", false, "Das ist Politics. Polity ist die Struktur: Institutionen, Organisation, Normen."],
 ["In Eastons Schaubild sind Forderungen und Unterstützung Inputs.", true, "Demands und support gehen in das System hinein, Entscheidungen und Handlungen kommen heraus."],
 ["Bei Almond et al. gehört die Rekrutierung zu den Prozessfunktionen.", false, "Rekrutierung ist eine Systemfunktion, zusammen mit Sozialisation und Kommunikation."]]});
