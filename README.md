# Politik I – Lern-App (Vorlesung Schwanholz + Seminar Schwarz)

Live: https://talib47.github.io/Politik-I/

Modul Grundlagen Politik I (UDE, Lehramt GyGe), zwei getrennt geprüfte Veranstaltungen, oben in der App umschaltbar:

- **Vorlesung** „Politische Systeme im Vergleich“ (PD Dr. Julia Schwanholz, Do 14–16). Prüfung: Essay, 60 Min. am PC, unbenotet. 04.02.2027, 15–16 Uhr (HISinOne), Zweittermin 04.03.2027.
- **Seminar** „Das politische System Deutschlands und der EU“ (Dr. Oliver Schwarz, online, asynchron über Moodle). Prüfung: Essayklausur, etwa 500 Wörter zu einer von drei Fragen, 60 Min., 04.02.2027, 8–10 Uhr, PC-Hall Essen; bestanden, wenn keines der vier Kriterien (Aufbau und Struktur, Argumentation, Fachwissen, Anwendung) unzureichend ist. Studienleistung: Presseschau (10 Min., vertonte PPT als MP4) und Bibliotheksschein (abgegeben, Stand 28.12.2026).

Vor jeder Arbeit `CLAUDE.md` lesen (Claude-Brücke: gemeinsame Regeln, Bausteine aller Apps, Logbuch).

Eine Datei (`index.html`, Vanilla-JS, kein Framework), gebaut aus den Modulen in `src/`:

```
python3 build.py      # erzeugt index.html neu
```

## Aufbau von `src/`

Grundgerüst und Lernformen aus Wirtschaft II übernommen und auf zwei Veranstaltungen (Umschalter oben) angepasst.

| Datei | Inhalt |
|---|---|
| `head.html` | Kopf, Icons, Manifest, Bandfarbe Politik I (`--accent`, `--plate-top`, `--plate-bot`, `--numeral`), Grund-CSS und Politik-Klassen |
| `design.css` | Gemeinsames Design aller Apps („Die Reihe“): Farben hell/dunkel, Newsreader-Titel, Platte „Heute“, Tableiste aus Glas mit Symbolen, Knopf „Aa“, Lernkarte mit Stapel. `build.py` setzt sie in `head.html` ein. Schrift in `fonts/` (SIL OFL) |
| `ansicht.css` | Ruhige Ansicht (seit 31.12., in allen Apps wortgleich): keine Trennung im Wort, feste Spalten, grüne Beispiele, Aufklapper `.tief`, Abbildungen `.fg`. Wird nach `design.css` eingesetzt |
| `fig.js` | Baukasten für alle Abbildungen (`FG`, `fig("id")`, `fig("id",true)` für Karten), `tief(Titel, HTML)` für Vertiefung, `nbx` für feste Leerzeichen |
| `kern.js` | Kernkarten je Sitzung (`KERN`), Bild auf der Kartenrückseite (`CARD_FIG`) |
| `core.js` | Speicher (`localStorage`), Geräte-Abgleich über GitHub, Hilfsfunktionen |
| `content.js` | Veranstaltungen (`COURSES`), Sitzungsliste (`CHAPTERS`, `c` = vl/se, `no` = angezeigte Nummer) |
| `cardinfo.js` | i-Infos auf der Rückseite; die Kontextzeile (`CARD_CTX`) wird seit 31.12. nicht mehr angezeigt |
| `format.js` | Textformat aus Wirtschaft II: Listen, Begriff: Erklärung, Gegenüberstellungen (auf dem Handy gestapelt), Klammern leiser |
| `views.js` | Lernpfad, Sitzung, Lektionen (Tabellen werden Listen bzw. Vergleiche), Karten (`cardBack`: Definition, zwei Begriffe nebeneinander oder Liste, dazu ein Beispiel), `ebnen` gegen Umbrüche im Wort, Üben, Statistik |
| `recall.js` | Verständnisfragen als Auswahlkarte: erst abrufen, Tippen zeigt die Auswahl (gemischte Reihenfolge), Begründung je falscher Wahl (`w`), Wiederholungsplan `state.qbox` |
| `who.js` | „Was gehört wohin?“: Zuordnung zu Autor, Regimetyp, Teilregime, Polity/Politics/Policy; Verwechslungen kommen öfter |
| `terms.js` | Begriffe und Abkürzungen: Karten in beide Richtungen (`b-`, `br-`) und Lexikon |
| `session.js` | Tägliche Einheit „Heute“ mit höchstens vier Schritten (Karten, Fragen gemischt, Gliederung oder Alles aufschreiben, Neu lernen), übt nur begonnene Sitzungen; Schritt zählt nur, wenn bearbeitet |
| `plan.js` | Prüfungstermin je Veranstaltung (Standard aus der Folie), Probe-Essay-Plan, Schwachstellen |
| `status.js` | Stand der Unterlagen (`UPLOADS`: je Sitzung bzw. Block mit Einzeldateien `items` und `ok`; `known:true` nur, wenn der volle Umfang aus Moodle-Screenshot, Verlaufsplan oder Folie bekannt ist, sonst `known:false` mit Hinweis auf fehlenden Screenshot; nur Begonnenes eintragen), Erledigt-Liste je Veranstaltung (`TODOS`, `state.todo`), Motivationssatz unter der Wochenübersicht |
| `kreuz.js` | Selbsttest (drei Aussagen, wahr/falsch) und `qcRender`: Auswahlkarten mit Gesten für Fragen, Selbsttest, Zuordnen |
| `dictate.js` | Diktieren in Essay üben, Gliederung, Alles aufschreiben (Spracherkennung des Geräts, nicht im Probe-Essay) |
| `essay.js` | Essay-Trainer, Probe-Essay mit 60-Min.-Timer, Gliederung in 10 Minuten. Seminar: Wortziel 500, vier Kriterien (gut/hinreichend/unzureichend), Probe-Essay mit drei Fragen zur Wahl |
| `content_v1.js`, `content_v1_lit.js` | Vorlesung Sitzung 1: Folien und Lektüre (Patzelt, Lauth, Merkel) |
| `content_v1_train.js` | Sitzung 1: Begründungen falscher Antworten, Zuordnungen, Begriffe |
| `content_s1.js` | Seminar Sitzung 1 (Kapitel 101): Lektionen mit Begründung je falscher Wahl (`w` direkt in der Frage), Karten, Selbsttests |
| `content_s2.js`, `content_s2_train.js` | Seminar Block II (Kapitel 102): Parteien und Wahlen, Muster für die weiteren Blöcke |
| `content_s3.js`, `content_s3_train.js` | Seminar Block III (Kapitel 103): Regierung und Parlament, Folien und Texte zusammen |
| `content_s4.js`, `content_s4_train.js` | Seminar Block IV (Kapitel 104): Föderalismus, Folien und Texte zusammen, dazu Fallwissen Social Media |
| `content_s5.js`, `content_s5_train.js` | Seminar Block V (Kapitel 105): Deutschland in der EU, Folien und Texte zusammen, dazu Fallwissen EU-Haushalt |
| `content_s8.js`, `content_s8_train.js` | Seminar Block VIII (Kapitel 108): Europa als normative Macht, vorab aus den Texten, Folien fehlen noch |
| `content_s9.js`, `content_s9_train.js` | Seminar Block IX (Kapitel 109): Demokratiedefizit der EU, vorab aus den Texten, Folien fehlen noch |
| `content_s7.js`, `content_s7_train.js` | Seminar Block VII (Kapitel 107): Erweiterung der EU, Folien und Texte zusammen, dazu Fallwissen zu Chancen und Risiken |
| `content_s6.js`, `content_s6_train.js` | Seminar Block VI (Kapitel 106): Organe der EU, Folien und Texte zusammen, dazu Fallwissen Veto in der Außenpolitik |
| `content_s1_train.js` | Seminar Sitzung 1: Essays (Musteressay etwa 500 Wörter), Zuordnungen (`se_…`-Sets), Begriffe |
| `start.js` | Start, Schriftgröße („Aa“), Token aus dem Link |
| `export.js`, `pauk.js`, `tools/pdf.py` | „Theorie mitnehmen“: Paukzettel, „Ausführlich“ und Podcast-Auftrag für NotebookLM, Vorlesung und Seminar getrennt. Nach jedem `build.py` ausführen: `python3 tools/pdf.py` |
| `check.js` | Abgleich der Essays mit dem Erwartungshorizont nach Schlüsselwörtern (genutzt von `auswertung.js`), Test: `python3 tools/check-test.py` |
| `auswertung.js`, `auswertung.css` | Wertet eigene Texte aus: Aussagen zerlegen, je Aussage urteilen, Verschriebenes, Fehlendes, Punkte, Gesamturteil (ohne KI). Test: `node tools/auswertung-test.js` |
| `stapel.js`, `stapel_app.js`, `stapel.css` | Lesezeichen auf jeder Seite, Stapel unter Statistik, `STAPEL_OK` für Erledigtes (CLAUDE.md, Regel 13) |
| `../woerter.txt` | Wortstämme häufiger deutscher Wörter für die Rechtschreibprüfung, abgeleitet aus [wordfreq](https://github.com/rspeer/wordfreq) (Robyn Speer), Lizenz CC BY-SA 4.0 |
| `glossary.js` | Abkürzungen zum Antippen |

Herkunft der Inhalte: Folien unmarkiert, Lektüre mit `lit`/`litbox`, sonstige Ergänzungen mit `erg`/`ergbox`.
Seminar: Folien des Dozenten gibt es je Block in Moodle (Block I und II seit 27.12. eingebaut, `content_s1_folien.js` und `content_s2_folien.js`; Block III seit 28.12. in `content_s3.js`; Block IV seit 28.12. in `content_s4.js`; Block V seit 28.12. in `content_s5.js`; Block VI seit 28.12. in `content_s6.js`; Block VII seit 28.12. in `content_s7.js`; Block VIII seit 28.12. aus den Texten in `content_s8.js`, Block IX ebenso in `content_s9.js`, Folien folgen), sie gehören zum Kern. Die Textgrundlage jeder Sitzung ist der Kern (unmarkiert), Literaturempfehlungen stehen als „Empfehlung“ (`EMPF()`, `litbox`), Ergänzungen wie gehabt.

Seminar-Kapitel: `n` 101–109 (= Sitzung I–IX laut Verlaufsplan), IDs `se<Nr>-…` (Lektion `se1-1`, Karte `se1-c01`, Selbsttest `se1-x01`, Essay `se1-e1`, Zuordnung `se1-w01`, Begriff `se-…`). Neue Sitzung: Datei `content_s<Nr>.js` und `content_s<Nr>_train.js` anlegen und in `build.py` vor `start.js` eintragen.

Lernstand: IDs von Lektionen, Karten, Fragen (`Lektions-ID#Nr`), Selbsttests, Essays, Zuordnungen und Begriffen nie umbenennen. Neue Felder werden beim Laden nur im Speicher angelegt, gespeichert wird erst bei einer Aktion.

## Geräte-Abgleich

- Fortschritt liegt als `fortschritt.json` im Zweig `fortschritt` dieses Repos.
- Gerät verbinden: `https://talib47.github.io/Politik-I/#t=<GitHub-Schlüssel>` einmal öffnen.
- Eigene Schlüssel: `p1-lernapp-v1`, `p1-gh-token`, `p1-zoom`.

## Stand der Inhalte

Vorlesung: Sitzung 1 (15.10.) mit Lektüre fertig: 14 Lektionen mit 39 Verständnisfragen, 52 Karten, 21 Begriffe, 37 Zuordnungen, 14 Selbsttests, 8 Essay-Fragen. Lektüretexte liegen aufbereitet im claude.ai-Projekt.
Seminar: Sitzung 1 (29.10.) mit Textgrundlage und allen vier Empfehlungen fertig: 12 Lektionen mit 36 Verständnisfragen, 40 Karten, 18 Begriffe, 42 Zuordnungen, 9 Selbsttests, 5 Essay-Fragen. Block II (12.11., Mielke 2013 mit drei Empfehlungen) fertig: 7 Lektionen mit 18 Verständnisfragen, 20 Karten, 9 Begriffe, 12 Zuordnungen, 4 Selbsttests, 3 Essay-Fragen. Dazu seit 27.12. die Folien vom 12.11. (`content_s2_folien.js`): 2 Lektionen, 12 Karten, 7 Fragen, 2 Selbsttests, 6 Zuordnungen, 4 Begriffe, Probe-Essays se2-e4 und se2-e5. Block III (19.11., Folien, Schuett-Wetschky 2005 und vier Empfehlungen) seit 28.12. fertig: 10 Lektionen mit 25 Verständnisfragen, 29 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Essay-Fragen. Block IV (26.11.) seit 28.12. fertig: 12 Lektionen, 30 Verständnisfragen, 29 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays. Block V (03.12.) seit 28.12. fertig: 13 Lektionen, 29 Verständnisfragen, 32 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays. Block VI (10.12.) seit 28.12. fertig: 16 Lektionen, 32 Verständnisfragen, 41 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays. Block VII (17.12.) seit 28.12. fertig: 15 Lektionen, 30 Verständnisfragen, 43 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays. Block VIII (14.01.) vorab aus den Texten: 15 Lektionen, 30 Verständnisfragen, 43 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays. Block IX (21.01.) vorab aus den Texten: 15 Lektionen, 30 Verständnisfragen, 42 Karten, 10 Begriffe, 12 Zuordnungen, 5 Selbsttests, 3 Probe-Essays.

## Updates

`build.py` schreibt neben `index.html` auch `version.txt` (Prüfsumme des Inhalts). Die App vergleicht beim Start und beim Zurückkehren ihre Version damit (`src/update.html`): beim Start lädt sie neu, mitten in einer Übung erscheint ein Hinweis zum Antippen. Deshalb immer über `build.py` bauen und `version.txt` mit hochladen.


## Offline

`sw.js` speichert die App-Dateien im Gerät, die App startet auch ohne Internet (Netz höchstens 3 Sekunden, sonst die gespeicherte Kopie). Registrierung am Ende von `src/start.js`. Alle Apps teilen sich `talib47.github.io`: Jede App löscht nur Caches mit eigenem Präfix. Der Lernstand liegt immer zuerst im Gerät und wird abgeglichen, sobald wieder Internet da ist (neuerer Stand gewinnt als Ganzes).
