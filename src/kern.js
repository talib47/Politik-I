/* ================= Kernkarten (31.12.2026) =================
   Etwa die Hälfte der Karten trägt das Essay: Definitionen, Modelle, Gegenpositionen. Der Rest ist Vertiefung (Jahreszahlen,
   Listen, Einzelbefunde). Die Tageseinheit bringt erst alle Kernkarten der Hälfte, danach die Vertiefung; in der Sitzung selbst
   sind alle Karten jederzeit da. Grund: 666 Karten in fünf Wochen wären über 25 neue je Tag. Neue Karte: Nummer hier eintragen, sonst ist sie Vertiefung. */
const KERN={
 1:"01 03 05 09 10 11 14 16 18 20 24 25 26 28 32 34 35 38 39 45 47 49 50", 2:"01 03 04 05 07 08 09 10 11 13 14 18 22 26 27 28",
 3:"01 02 03 04 08 09 10 13 14 15 16 19 20 21", 4:"03 04 07 10 11 12 14 15 16 17 18 22 24 26 28 30",
 5:"01 02 03 05 06 07 10 12 13 15 16 19 21 28 29 30 31 35", 6:"01 02 04 05 09 11 14 16 18 21 22 24",
 7:"01 02 03 05 12 13 16 18 19 21 22 24", 8:"01 04 06 07 08 09 11 13 14 15 20 21 24 28 29 31 34 35 36",
 9:"01 03 04 06 07 08 11 12 13 15 19 20 21 24 25 28 29 30 31", 10:"01 02 03 05 06 08 10 11 13 16 18 22 23 24 29 30 32",
 101:"01 02 04 07 08 09 14 16 19 20 24 28 29 30 31 33 34 35 36 37 38 45 49 50", 102:"01 03 04 08 10 11 12 13 15 16 17 23 24 25 27 28 29 30 32",
 103:"01 04 05 07 08 10 11 12 16 17 18 19 21 22 23 24 26", 104:"01 02 03 06 07 08 11 12 13 14 18 21 23 27 28 29",
 105:"01 04 05 06 07 13 14 15 16 17 18 19 21 22 23 24 28 31 32", 106:"01 03 04 07 10 11 12 13 14 15 17 19 21 25 26 27 28 30 36 40 41",
 107:"01 04 06 07 08 09 11 13 16 19 20 22 25 27 29 30 31 33 34 40 42 43", 108:"01 02 03 04 06 10 11 13 14 15 16 18 19 20 23 25 26 29 30 35 40 41 42 43",
 109:"01 02 05 06 07 08 09 10 11 12 13 15 19 20 21 23 26 29 31 33 34 36 37 39 40 42"};
const KERN_SET=new Set(Object.entries(KERN).flatMap(([n,s])=>s.split(" ").map(x=>(+n>100?"se"+(n-100):"v"+n)+"-c"+x)));
const isKern=c=>KERN_SET.has(c.id);
/* Ungesehene Kernkarten einer Sitzung bzw. der ganzen Hälfte */
const kernOffen=n=>(CARDS[n]||[]).filter(c=>isKern(c)&&!isSeen(c.id));
const kernAlle=()=>courseChs().reduce((a,c)=>a+(isReady(c.n)?kernOffen(c.n).length:0),0);
/* Bild auf der Rückseite: ersetzt die Aufzählung, die es zeigt */
const CARD_FIG={"v1-c03":"ppp","v1-c10":"easton","v1-c18":"kontinuum","v1-c24":"embedded","v1-c35":"staat","v1-c49":"saeulen","v2-c07":"landkarte","v2-c14":"steffani","v4-c22":"veto","v5-c10":"koalition","v6-c01":"haus","v10-c29":"mscd","v10-c30":"mscd",
 "se1-c16":"zugaenge","se1-c37":"zyklus","se2-c24":"rucht","se3-c04":"zentrum","se4-c02":"formen","se5-c07":"europ","se6-c01":"organe","se6-c28":"gesetz","se7-c01":"achsen","se7-c33":"stufen","se8-c02":"debatte","se9-c08":"through"};
