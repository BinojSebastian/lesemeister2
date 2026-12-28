# Lerninhalte – Lese-Meister Tiere (Version 3)

## Grundsatz: nichts erfunden

Alles, was im Lesetext, im Bildtext, im „Hast du gewusst …?“-Kasten, im Quiz und
im Tier-Fenster des Reisepasses steht, ist belegt. Die Quelle steht unten in der Tabelle. Wenn zwei Quellen
sich widersprechen, wird die Angabe vorsichtig formuliert oder weggelassen.
Die Sprechblasen von Ben, Lina und Papagei Kiko sind nur Ausrufe und Fragen – sie enthalten
keine neuen Behauptungen über Tiere. Die Ballon-Reise selbst ist der Spielrahmen.

## Stil und Schwierigkeit (Klasse 2)

- **Sachtexte** mit Überschrift auf jeder Seite, Bild mit Bildtext, Zeilen nach Sinnschritten.
- **Etwa 200–250 Wörter** pro Kapitel einschließlich „Hast du gewusst …?“ (5–7 Minuten). Vergleich: Übungstexte für das
  chorische Lesen in Klasse 2 haben auf der leichten Stufe 230–260 Wörter mit kurzen,
  einfachen Sätzen ([Leseroute Vorarlberg, Fördermaterial Leseflüssigkeit](https://sprachelesen.vobs.at/fileadmin/material/leseroute/foerdermaterial/2_Lesefluessigkeit.pdf)).
- **Kurze Sätze**: im Schnitt etwa 7 Wörter pro Satz, fast nur Hauptsätze.
- **Lesbarkeit**: Für jedes Kapitel wird der Lesbarkeitsindex LIX berechnet
  (Wörter pro Satz + Anteil der Wörter mit mehr als 6 Buchstaben). Ziel: höchstens etwa 30
  (sehr leichte Texte, Kinderbücher). Die 20 Kapitel liegen zwischen 18 und 30.
- Fachwörter nur, wenn sie im Text erklärt werden.
- **Eine Seite = ein Thema.**

## Quizfragen

Zu jedem Kapitel gibt es acht Fragen, vier davon kommen je Lesequiz dran. Es gibt fünf Arten: Auswahl, „Stimmt das?“,
Satz zu Ende lesen, Reihenfolge und „Wer bin ich?“. Von den drei Antworten ist eine richtig, eine klingt möglich
und eine ist witzig. Zu jeder Frage steht in `daten/tier-texte.js` die Seite mit der Antwort (`seite`) und der Satz,
der sie belegt (`satz`).

## Silben

Regeln wie in der Schulfibel **„ABC der Tiere – Die Silbenfibel“ (Mildenberger)**:
Sprechsilben, abwechselnd blau und rot. Beispiele aus der Fibel: E-sel, O-ma, a-ßen, hi-nein,
Rü-cken, Zu-cker, Kat-ze, Fens-ter-brett, Ge-burts-tag, Weih-nachts-baum, fei-ern, schrei-en.

Jedes Wort der Texte steht mit geprüften Silben in `daten/silben-texte.js` – die App rät
nicht mehr. `node werkzeug/silben-pruefen.js` meldet Wörter ohne Eintrag.

## Fakten und Quellen

Die Kapitel 1–12 stützen sich auf den Steckbrief von [tierchenwelt.de](https://www.tierchenwelt.de) und
mindestens eine zweite Quelle, die Kapitel 13–20 vor allem auf WWF Junior, das Kinderlexikon Klexikon, das
Tierlexikon des Tierparks Hagenbeck, Seiten von Zoos und Wikipedia (abgerufen im Dezember 2026). Die Texte sind selbst geschrieben; aus den Quellen stammen nur
die Fakten. Zahlen sind gerundet und stehen mit „ungefähr“, „bis zu“ oder „mehr als“ im Text, wenn
die Quellen leicht voneinander abweichen.

### Kapitel 1 „Der Wolf“ (Deutschland)

Quellen: [tierchenwelt.de – Wolf](https://www.tierchenwelt.de/raubtiere/685-wolf.html) ·
[HLNUG Hessen – Wie lebt ein Wolf?](https://www.hlnug.de/fileadmin/dokumente/naturschutz/Arten_melden/wolf/Wie_lebt_ein_Wolf.pdf)

Belegt: Wölfe in Deutschland, meist im Nordosten (2022/23: 1.339 Tiere); auch in Asien und Nordamerika; so groß wie
ein Schäferhund; Rudel = Elternpaar mit Nachwuchs, meist etwa 8 Tiere; ältere Geschwister helfen; Jungwölfe
wandern mit 1–2 Jahren ab; Heulen zum Wiederfinden und als Reviermarkierung, nicht wegen des Mondes; erkennen
sich an der Stimme; riechen Beute auf 2–2,5 km; Hauptbeute Rehe und Rothirsche; mehr als 20 km pro Nacht;
4–6 Welpen Ende April/Anfang Mai in einer Höhle, blind und taub, Augen öffnen sich nach 11–15 Tagen;
ausgewachsen mit einem Jahr; alle Haushunde stammen vom Wolf ab.

### Kapitel 2 „Der Elefant“ (Kenia)

Quellen: [tierchenwelt.de – Afrikanischer Elefant](https://www.tierchenwelt.de/elefanten/84-afrikanisch-elefant-steppe.html) ·
[NABU – Afrikanischer Elefant](https://www.nabu.de/natur-und-artenwissen/saeugetiere/portraets-saeugetiere/sanfte-dickhaeuter) ·
[WWF Österreich – Wissen Elefanten (PDF)](https://www.wwf.at/wp-content/uploads/2021/07/TEAMPANDA_Wissen_Elefanten.pdf)

Belegt: größtes Landtier, nur die Giraffe ist höher; Bulle bis fast 4 m, etwa 6 t (≈ sechs Kleinwagen); Savanne;
Rüssel = Nase und Oberlippe, ohne Knochen, viele Muskeln; riechen, greifen, trinken, tragen, Schnorchel; Ohren bis
2 m, kühlen das Blut; Schlammbad schützt die Haut; Kühe und Jungtiere in Gruppen von etwa 10, Bullen meist allein;
bis 150 kg Futter am Tag; Tragzeit 22 Monate, Kalb etwa 100 kg, steht nach 30 Minuten, etwa ein Jahr Milch;
bis zu 3 Liter Wasser pro Sekunde in den Rüssel (Messung 2021).

### Kapitel 3 „Das Chamäleon“ (Madagaskar)

Quellen: [tierchenwelt.de – Chamäleon](https://www.tierchenwelt.de/echsen/128-chamaeleon.html) ·
[wissen.de – Chamäleons](https://www.wissen.de/lexikon/chamaeleons) ·
[WildMadagascar – Chameleons](https://wildmadagascar.org/wildlife/chameleons.html)

Belegt: etwa die Hälfte aller Arten lebt auf Madagaskar; mehr als 200 Arten; Baumbewohner mit Zangenfüßen und
Greifschwanz; schwankender Gang wie ein Blatt im Wind; Farbwechsel zeigt vor allem Stimmung und dient der
Verständigung (wütend = dunkel, Balz = bunt), Tarnung nur am Rande; Augen unabhängig beweglich; klebrige Zunge,
länger als der Körper; fressen Insekten; größte Arten fast 70 cm; die meisten legen Eier; stellen sich bei Gefahr
tot; Feinde Schlangen und Vögel; kleinste Art etwa 2 cm (Brookesia nana, Madagaskar).

**Neu in Version 3:** eigene Seite über Feinde. Chamäleons bewegen sich langsam (schwankender Gang, Quellen oben; [Wikipedia (englisch): Cape dwarf chameleon](https://en.wikipedia.org/wiki/Cape_dwarf_chameleon)).

### Kapitel 4 „Der Tiger“ (Indien)

Quellen: [tierchenwelt.de – Tiger](https://www.tierchenwelt.de/raubtiere/115-tiger.html) ·
[NABU – Tiger](https://www.nabu.de/natur-und-artenwissen/saeugetiere/portraets-saeugetiere/gestreift-und-bedroht)

Belegt: größte Katze; mit Schwanz etwa 3 m; über 200 kg möglich, Weibchen kleiner; die meisten wilden Tiger in
Indien, früher in fast ganz Asien; Streifenmuster bei jedem Tier anders, auch die Haut ist gestreift; Einzelgänger;
nachtaktiv, schleicht sich gegen den Wind an; Hirsche und Wildschweine; 6–8 kg Fleisch am Tag; gute Schwimmer;
klettern selten; 5–6 m aus dem Stand; meist 2–3 Junge, Fleisch ab 6 Monaten, selbstständige Jagd mit 18–20 Monaten;
1920 über 100.000 Tiger, heute wenige Tausend.

### Kapitel 5 „Der Große Panda“ (China)

Quellen: [tierchenwelt.de – Großer Panda](https://www.tierchenwelt.de/raubtiere/624-panda.html) ·
[WWF Österreich – Referat Großer Panda](https://wwf.at/referat/referat-grosser-panda/teampanda_wissen_pandabaer)

Belegt: nur in China, kühle und feuchte Bergwälder mit Bambus; dickes Fell; 70–160 kg; fast nur Bambus, wenig
nahrhaft, frisst fast den ganzen Tag, etwa 20 kg; gelegentlich Gras und Früchte; „sechster Finger“ = verlängerter
Handwurzelknochen zum Greifen; klettert und schwimmt gut; Einzelgänger; dämmerungs- und nachtaktiv; mindestens
11 Laute; Neugeborenes rosa, nackt, blind, etwa 100 g; nach einem Jahr etwa 45 kg; bleibt mindestens 1,5 Jahre bei
der Mutter; etwa 1.800 Tiere in freier Wildbahn, Bestand erholt sich.

**Neu in Version 3:** Das Schwimmen wird jetzt erklärt: Dass Pandas schwimmen können, steht in beiden Quellen oben; die Filmaufnahme eines wilden Pandas, der 2022 in China einen Fluss durchschwimmt, ist nur mit einer Quelle belegt (CGTN, 23.02.2022). Junge Pandas warten im Baum auf die Mutter, Kratzspuren und Duft markieren das Revier ([San Diego Zoo Wildlife Alliance – Giant Panda, Behavior](https://ielc.libguides.com/sdzg/factsheets/giantpanda/behavior), [WWF Junior: Großer Panda](https://www.wwf.de/junior/tiere/tiere-entdecken/grosser-panda)).

### Kapitel 6 „Der Schneeaffe“ (Japan)

Quellen: [Pairi Daiza – Japanmakak](https://www.pairidaiza.eu/de/die-welten/the-islands-of-the-rising-sun/der-japanmakak/) ·
[tierchenwelt.de – Tiere und ihre Tricks gegen Kälte](https://www.tierchenwelt.de/tierleben/415-tiere-tricks-kaelte.html) ·
[tierchenwelt.de – Schneeaffen gehen im Winter angeln](https://www.tierchenwelt.de/news/3848-schneeaffen-gehen-im-winter-angeln.html)

Belegt: lebt in Japan, in Wäldern; nach dem Menschen der am weitesten nördlich lebende Primat; rotes Gesicht
(„Rotgesichtsmakak“); bis −20 °C; dichtes Fell; baden bei Frost und Schnee stundenlang in vulkanisch erwärmten
Quellen; Gruppen mit Dutzenden Tieren, von Weibchen geführt, Männchen wechseln die Gruppe; etwa 10 kg, 80–95 cm,
kurzer Schwanz; Allesfresser, vor allem pflanzlich; im Winter Baumrinde; fangen im Winter Fische in nicht
zufrierenden Flüssen (Studie von 2021).

### Kapitel 7 „Das Känguru“ (Australien)

Quellen: [tierchenwelt.de – Rotes Riesenkänguru](https://www.tierchenwelt.de/beuteltiere/104-riesenkaenguru.html) ·
[Zoo Berlin – Red kangaroo](https://www.zoo-berlin.de/en/animals/red-kangaroo)

Belegt: größtes Beuteltier; Männchen deutlich größer und rötlich; heiße, trockene Gebiete; Sprünge von 8–9 m
(Zoo Berlin: bis 14 m) und 2–3 m Höhe – im Text vorsichtig „mehr als acht Meter“; kann nicht rückwärts gehen;
Schwanz für Gleichgewicht und als Stütze; nur Weibchen haben einen Beutel; Neugeborenes etwa 2,5 cm; verlässt den
Beutel erstmals nach etwa 190 Tagen, endgültig mit etwa 235 Tagen; ruht tagsüber im Schatten, abends und nachts
aktiv; Gras, Blätter, Rinde; Männchen boxen und treten; Tempo 55 km/h (Zoo Berlin: bis 90) – im Text „mehr als 50“.

**Neu in Version 3:** Männchen boxen, um zu zeigen, wer stärker ist ([Wikipedia (englisch): Red kangaroo](https://en.wikipedia.org/wiki/Red_kangaroo)).

### Kapitel 8 „Der Kiwi“ (Neuseeland)

Quellen: [tierchenwelt.de – Kiwi](https://www.tierchenwelt.de/laufvoegel/620-kiwi.html) ·
[Save the Kiwi (Neuseeland) – An unusual beak](https://savethekiwi.nz/about-kiwi/kiwi-facts/an-unusual-beak/)

Belegt: nur in Neuseeland; flugunfähig, Flügel etwa 5 cm, unter den Federn verborgen; Weibchen größer; Federn
wie Fell; früher keine Landraubtiere; einziger Vogel mit Nasenlöchern an der Schnabelspitze; sehr guter
Geruchssinn; stochert nach Würmern und schnauft dabei; nachtaktiv; Würmer, Insekten, Beeren; sieht schlecht,
kleine Augen, Tasthaare am Schnabel; Ei bis 450 g; Weibchen frisst vorher dreimal so viel; meist brütet das
Männchen 63–92 Tage; eingeschleppte Hunde und Katzen sind gefährlich; geschützt seit 1921.

### Kapitel 9 „Der Tukan“ (Brasilien)

| Aussage im Text | Quelle |
|---|---|
| Lebt in Südamerika, u. a. Brasilien; größter Tukan | [oiseaux-birds.com: Toco Toucan](https://www.oiseaux-birds.com/card-toco-toucan.html), [SeaWorld: Toco Toucan](https://seaworld.org/animals/facts/birds/toco-toucan/) |
| Körper schwarz, Kehle weiß, Schnabel orange | beide Quellen oben |
| Schnabel fast 20 cm lang (18,75 cm) | SeaWorld |
| Schnabel sieht schwer aus, ist leicht; innen fast hohl, wie ein harter Schwamm; außen aus Horn (Keratin – wie Fingernägel) | SeaWorld |
| Frisst vor allem Früchte, auch Insekten, Eidechsen, Eier anderer Vögel; erreicht Früchte auf dünnen Ästen | oiseaux-birds.com, SeaWorld |
| Zunge lang und dünn, vorne wie ein Pinsel (14–15 cm, bürstenartige Spitze) | oiseaux-birds.com |
| Fliegt nicht gut, hüpft meist von Ast zu Ast | SeaWorld, oiseaux-birds.com |
| Sucht Futter oft in kleinen Gruppen (5–6 Vögel) | oiseaux-birds.com |
| Ruf tief und laut, klingt fast wie ein Frosch | SeaWorld, oiseaux-birds.com |
| Schläft in Baumhöhlen: Schnabel auf dem Rücken, Schwanz über den Kopf, „Kugel aus Federn“ | SeaWorld |
| Nest in Baumhöhle, 2–4 Eier, beide Eltern brüten, etwa 17–18 Tage | oiseaux-birds.com (SeaWorld: 16–20 Tage) |
| Schnabel gibt Wärme ab; mehr Blut im Schnabel bei Hitze; mit Wärmebildkamera gefilmt | Tattersall, Andrade & Abe (2009), Science – zusammengefasst bei [All About Birds (Cornell Lab)](https://www.allaboutbirds.org/news/?p=802) |
| Länder-Fenster: etwa 60 cm lang; meist unter 1 kg (500–860 g); verteilt Samen | oiseaux-birds.com, SeaWorld |

**Bewusst vorsichtig:** Der Lebensraum wird nicht „Regenwald“ genannt – der Riesentukan lebt
eher an Waldrändern und in offenen Landschaften mit Palmen (die Quellen sind sich hier nicht einig).
Die Nestlingszeit wird nicht genannt (Quellen: 6–7 Wochen bzw. 8–9 Wochen).

**Neu in Version 3:** kleine Flügel, die Vögel hüpfen in kleinen Gruppen von Ast zu Ast ([Wikipedia (englisch): Toco toucan](https://en.wikipedia.org/wiki/Toco_toucan) und die Quellen oben).

### Kapitel 10 „Das Faultier“ (Peru)

Quellen: [tierchenwelt.de – Faultier](https://www.tierchenwelt.de/nebengelenktiere/723-faultier-schlafen.html) ·
[kribbelbunt.de – Faultier](https://www.kribbelbunt.de/artikel/news/faultier/) ·
[wissen.de – Faultiere](https://www.wissen.de//lexikon/faultiere-steckbrief)

Belegt: Regenwälder Mittel- und Südamerikas; hängt kopfüber, frisst und schläft so; gebogene Krallen bis 10 cm;
langsamstes Säugetier, 1,8–2,4 m pro Minute, 100 m in 42–55 Minuten; Zweifinger- und Dreifinger-Faultiere;
vor allem Blätter, wenige Lieblingsbäume; Verdauung 7–28 Tage; etwa alle 5–7 Tage zum Boden; Algen färben das
Fell grünlich und tarnen; Motten im Fell; wilde Faultiere schlafen 8–10 Stunden (ältere Angaben: 15–20 Stunden,
aus Zoos); gute Schwimmer, kraulen mit den Vorderarmen; Kopf bis 270° drehbar, zusätzliche Halswirbel.

**Neu in Version 3:** Blätter geben wenig Kraft, darum ist das Faultier so langsam ([Wikipedia (englisch): Sloth](https://en.wikipedia.org/wiki/Sloth) und die Quellen oben).

### Kapitel 11 „Der Biber“ (Kanada)

Quellen: [tierchenwelt.de – Biber](https://www.tierchenwelt.de/nagetiere/107-biber.html) ·
[NABU – Biber](https://www.nabu.de/natur-und-artenwissen/saeugetiere/portraets-saeugetiere/der-biber-ein-multitalent-im-oekosystem)

Belegt: lebt am Wasser, in Kanada (Kanadischer Biber) und in Deutschland (rund 40.000 Tiere); zweitgrößtes
Nagetier; bis 30 kg (NABU: bis 36); orange, eisenhaltige, harte Zähne; fällt auch dicke Bäume; Damm staut Wasser,
bis 100 m lang; Teiche als Lebensraum für andere Arten; Burg aus Ästen, Zweigen, Schlamm, Eingang unter Wasser,
innen trocken; Schwimmhäute hinten; Schwanz als Antrieb und Ruder; taucht bis 15 Minuten; wasserdichtes Fell;
reiner Pflanzenfresser, im Winter Rinde; Paare bleiben zusammen, 2–4 Junge, bleiben zwei Jahre; längster Damm
850 m, Kanada, 2007 entdeckt.

**Neu in Version 3:** viele Dämme in Kanada sind 10–100 m lang, der längste 850 m ([phys.org, 05/2010](https://phys.org/news/2010-05-world-biggest-beaver-northern-canada.html), [Guinness World Records](https://www.guinnessworldrecords.com/world-records/longest-beaver-dam)); im Teich leben Fische, Frösche und Enten ([Wikipedia (englisch): Beaver dam](https://en.wikipedia.org/wiki/Beaver_dam), [Wikipedia (englisch): Environmental impacts of beavers](https://en.wikipedia.org/wiki/Environmental_impacts_of_beavers)).

### Kapitel 12 „Der Eisbär“ (Grönland)

Quellen: [tierchenwelt.de – Eisbär](https://www.tierchenwelt.de/raubtiere/112-eisbaer.html) ·
[WWF Österreich – Referat Eisbär](https://wwf.at/referat/referat-der-eisbaer/teampanda_wissen_eisbaer_2020)

Belegt: Arktis rund um den Nordpol; einer der größten Bären; Männchen 400–600 kg; Haare durchsichtig und hohl,
Haut schwarz; Fettschicht etwa 10 cm; vor allem Robben; lauert stundenlang am Atemloch; riecht Robben auf über
einen Kilometer; Tatzen bis 30 cm, sinkt im Schnee nicht ein; Schwimmhäute; paddelt mit den Vorderbeinen; Mutter
gräbt im Winter eine Schneehöhle, meist zwei Junge, blind und taub, 600–700 g, verlassen die Höhle im Frühling;
Klimawandel lässt das Meereis schmelzen, damit fehlt die Jagdfläche.

### Kapitel 13 „Der Pinguin“ (Antarktis)

Quellen: [WWF Junior: Pinguine](https://www.wwf.de/junior/tiere/tiere-entdecken/pinguine) · [Klexikon: Pinguine](https://klexikon.zum.de/wiki/Pinguine) · [Wikipedia (englisch): Penguin](https://en.wikipedia.org/wiki/Penguin)

Belegt: Vogel, der nicht fliegt; Flügel wie Flossen; 18 Arten, fast alle auf der Südhalbkugel; Eselspinguin bis etwa
30 km/h; fressen Fische, Krebse, Tintenfische; springen zum Luftholen aus dem Wasser; Fettschicht 2–3 cm, dichte
Federn; Kaiserpinguine stehen bei Kälte eng zusammen und wechseln sich ab; das Männchen trägt das Ei etwa zwei Monate
auf den Füßen unter einer Hautfalte; andere Arten bauen Nester aus Steinen; Eltern wechseln sich beim Füttern ab;
Küken stehen in „Kindergärten“; rutschen auf dem Bauch.

### Kapitel 14 „Das Schuppentier“ (Thailand)

Quellen: [WWF Junior: Schuppentiere](https://www.wwf.de/junior/tiere/tiere-entdecken/schuppentiere) · [Wikipedia: Schuppentiere](https://de.wikipedia.org/wiki/Schuppentiere) · [Wikipedia (englisch): Pangolin](https://en.wikipedia.org/wiki/Pangolin) · [Wikipedia (englisch): White-bellied pangolin](https://en.wikipedia.org/wiki/White-bellied_pangolin)

Belegt: Afrika und Asien; nachtaktiv, schläft in Höhlen oder hohlen Bäumen; einziges Säugetier mit Hornschuppen,
dachziegelartig; frisst Ameisen und Termiten, reißt Nester mit den Krallen auf; klebrige Zunge bis 30 cm; keine Zähne;
rollt sich zur Kugel; meist ein Junges, Schuppen anfangs weich; Junges reitet auf dem Schwanz; nach 3–6 Monaten
selbstständig; alle Arten bedroht, Handel verboten, Wälder schwinden.

### Kapitel 15 „Der Weiße Hai“ (Südafrika)

Quellen: [WWF Junior: Haie](https://www.wwf.de/junior/tiere/tiere-entdecken/haie) · [Klexikon: Haie](https://klexikon.zum.de/wiki/Haie) · [Wikipedia: Weißer Hai](https://de.wikipedia.org/wiki/Wei%C3%9Fer_Hai) · [Wikipedia (englisch): Great white shark](https://en.wikipedia.org/wiki/Great_white_shark)

Belegt: größter Raubfisch, über 6 m möglich; fast alle Meere außer an den Polen; weißer Bauch; Zähne in mehreren Reihen,
wachsen lebenslang nach, dreieckig, gezackt, bis etwa 7 cm; riecht und hört sehr gut, spürt schwache Ströme; Jungtiere
fressen Fische, große auch Robben, Angriff von unten, bis 60 km/h, springt aus dem Wasser; Menschen gehören nicht zur
Beute, 2022 weltweit weniger als 60 Unfälle mit Haien ([Wikipedia (englisch): Shark attack](https://en.wikipedia.org/wiki/Shark_attack): 57 Bisse ohne Anlass); Verwechslung mit Robben ist eine Vermutung (im Text „vielleicht“);
viele sterben in Fischernetzen; in manchen Ländern geschützt.

### Kapitel 16 „Das Krokodil“ (Afrika)

Quellen: [Hagenbeck: Nilkrokodil](https://www.hagenbeck.de/de/tropen-aquarium/tiere/Steckbriefe/nilkrokodil.php) · [Klexikon: Krokodile](https://klexikon.zum.de/wiki/Krokodile) · [Wikipedia: Nilkrokodil](https://de.wikipedia.org/wiki/Nilkrokodil) · [Wikipedia (englisch): Nile crocodile](https://en.wikipedia.org/wiki/Nile_crocodile) ·
[Wikipedia: Krokodile](https://de.wikipedia.org/wiki/Krokodile) · [Wikipedia (englisch): Crocodylia](https://en.wikipedia.org/wiki/Crocodylia) · [wissen.de – Reptilien](https://www.wissen.de/reptilien-erfolgreiche-eroberer)

Belegt: Nilkrokodil in Afrika an Flüssen, Seen und Sümpfen, etwa 4 m; Krokodile gab es schon zur Zeit der Dinosaurier;
Lauerjäger, nur Augen und Nase über Wasser; vor allem Fische, große Tiere auch Zebras; hält Beute mit den Zähnen,
kann nicht kauen und schluckt Stücke ganz; Reptil, wärmt sich in der Sonne; Eier im Sand, Mutter bewacht das Nest etwa
drei Monate, Junge rufen im Ei, Mutter trägt sie im Maul; Vögel sind die nächsten lebenden Verwandten der Krokodile.

### Kapitel 17 „Der Gecko“ (Indonesien)

Quellen: [Klexikon: Geckos](https://klexikon.zum.de/wiki/Geckos) · [Wikipedia: Tokeh](https://de.wikipedia.org/wiki/Tokeh) · [Wikipedia (englisch): Gecko](https://en.wikipedia.org/wiki/Gecko) · [Zoo Leipzig – Tokeh](https://www.zoo-leipzig.de/en/animal/tokeh/) ·
[wissen.de – Wieso haften Geckos an der Decke?](https://www.wissen.de/wieso-haften-geckos-der-decke) ·
[Spektrum.de, 2008 – Geckos](https://www.spektrum.de/news/gierende-geckos/946950)

Belegt: Echsen, mögen Wärme, leben in Wald, Wüste und Häusern; kleinste Arten etwa 2 cm, Tokeh bis 35 cm, Asien; laufen an
Wand, Decke und Glas; sehr schnell; Millionen feiner Haare statt Klebstoff, auf nasser Fläche schlechter
Halt; werfen den Schwanz ab, er zappelt weiter und wächst nach; viele Arten nachtaktiv, sehen im Dunkeln sehr gut;
fressen Insekten; die meisten haben keine beweglichen Lider und putzen die Augen mit der Zunge; der Name Tokeh kommt vom Ruf.

### Kapitel 18 „Der Kugelfisch“ (Japan)

Quellen: [wissen.de – Kugelfische](https://www.wissen.de/lexikon/kugelfische) · [Wikipedia (englisch): Tetraodontidae](https://en.wikipedia.org/wiki/Tetraodontidae) ·
[zooplus Magazin – Kugelfisch](https://www.zooplus.de/magazin/aquaristik/fischarten-portraits/kugelfisch) ·
[Natural History Museum – Pufferfish beak](https://www.nhm.ac.uk/discover/news/2017/may/pufferfish-beak-originates-from-stem-cell-tweak.html) ·
[zwp online, 2013 – Kugelfisch-Schnäbel](https://www.zwp-online.info/zwpnews/dental-news/wissenschaft-und-forschung/haben-menschen-bald-kugelfisch-schnaebel) ·
[Kawase, Okata und Ito 2013, Scientific Reports](https://www.nature.com/articles/srep02106) ·
[NRDC – Meet the fish that builds works of love](https://www.nrdc.org/stories/meet-fish-builds-works-love-seafloor)

Belegt: etwa 200 Arten, die meisten in warmen Meeren, etwa 35 nur im Süßwasser; kleine Flossen, langsam; schluckt bei
Gefahr Wasser und wird fast kugelrund, dabei stehen die Stacheln ab; vier Zahnplatten wie ein Schnabel, die lebenslang
nachwachsen und sich an harten Schalen abnutzen; frisst Muscheln, Schnecken und Krebse; sehr starkes Gift, unter anderem in
Leber und Haut; in Japan dürfen ihn nur eigens ausgebildete Köche zubereiten; Weißpunkt-Kugelfisch vor der Insel
Amami-Ōshima: Männchen etwa 12 cm, Kreis etwa 2 m, Bauzeit 7–9 Tage, das Weibchen legt die Eier in die Mitte; Kreise 1995
entdeckt, erst 2011 beim Bauen beobachtet.

### Kapitel 19 „Das Glühwürmchen“ (Deutschland)

Quellen: [WWF Junior: Glühwürmchen](https://www.wwf.de/junior/tiere/tiere-entdecken/gluehwuermchen) · [WWF Junior: Käfer](https://www.wwf.de/junior/tiere/tiere-entdecken/kaefer) · [Wikipedia: Großer Leuchtkäfer](https://de.wikipedia.org/wiki/Gro%C3%9Fer_Leuchtk%C3%A4fer) ·
[SRF – Tier des Jahres 2019](https://www.srf.ch/news/panorama/tier-des-jahres-2019-das-gluehwuermchen-soll-die-lage-der-insekten-in-den-fokus-ruecken) ·
[Utopia mit Angaben des NABU](https://utopia.de/ratgeber/gluehwuermchen-warum-sie-leuchten-und-wie-du-sie-finden-kannst_279976/)

Belegt: Käfer, kein Wurm; weltweit etwa 2.000 Arten, drei in Deutschland; etwa 1 cm; Leuchtorgan unten am Hinterleib,
zwei Stoffe (Luziferin und Luziferase) und Sauerstoff, kaltes, gelbgrünes Licht, etwa ein Tausendstel einer Kerze; das Licht
bringt Weibchen und Männchen zusammen; die Weibchen unserer Arten können nicht fliegen und sehen aus wie ein Wurm; die
Larven fressen Schnecken, auch viel größere, ihr Biss ist giftig; zwei bis drei Jahre als Larve; Mitte Juni bis Anfang
Juli, warme Nächte, Waldrand, Park, am Wasser; helles Licht und Schneckengift schaden, hohes Gras und Laubhaufen helfen.
Zur Nahrung gibt WWF Junior „Schnecken“ an; das gilt für die Larven, die fertigen Käfer fressen nichts mehr (Wikipedia,
NABU, SRF). Sie leben meist nur einige Tage (NABU: fünf bis zehn), manche etwas länger – darum im Text „oft“.

### Kapitel 20 „Der Ameisenbär“ (Brasilien)

Quellen: [Planet Wissen – Ameisenbären](https://www.planet-wissen.de/natur/wildtiere/ameisenbaer/index.html) ·
[Zoo Dortmund – Ameisenbären](https://www.dortmund.de/dortmund-erleben/freizeit-und-kultur/zoo-dortmund/tiere-im-zoo/ausgewaehlte-tierarten/ameisenbaeren/) ·
[Zoo Leipzig – Giant anteater](https://zoo-leipzig.de/en/animal/giant-anteater) · [Los Angeles Zoo – Giant anteater](https://lazoo.org/explore-your-zoo/our-animals/mammals/giant-anteater/) ·
[Wikipedia: Großer Ameisenbär](https://de.wikipedia.org/wiki/Gro%C3%9Fer_Ameisenb%C3%A4r)

Belegt: kein Bär, verwandt mit Faultier und Gürteltier; Süd- und Mittelamerika; mit Schwanz etwa 2 m; keine Zähne,
klebrige Zunge bis 60 cm, etwa 30.000 Ameisen und Termiten am Tag; reißt Hügel mit den Krallen auf, frisst dort nur kurz und
geht weiter, damit der Bau erhalten bleibt; läuft mit eingeklappten Krallen, so bleiben sie scharf; schläft in einer Mulde, der
buschige Schwanz ist die Decke; sieht schlecht, riecht sehr gut; ein Junges, das viele Monate auf dem Rücken der Mutter
reitet, das Fellmuster geht ineinander über und tarnt es; stellt sich bei Gefahr (Puma, Jaguar) auf die Hinterbeine; der
Straßenverkehr ist eine große Gefahr.

### Stempel-Stationen ohne Kapitel

- Giraffe (Tansania): [tierchenwelt.de – Giraffe](https://www.tierchenwelt.de/huftiere/73-giraffe.html) ·
  [WWF Junior – Giraffen](https://www.wwf-junior.de/tiere/giraffen)
- Kaiserpinguin (Antarktis): [tierchenwelt.de – Kaiserpinguin](https://www.tierchenwelt.de/pinguine/113-kaiserpinguin.html) ·
  [WWF Junior – Pinguine](https://www.wwf-junior.de/tiere/pinguine)
- Gibbon (Thailand): [tierchenwelt.de – Menschenaffen](https://www.tierchenwelt.de/specials/wo-ist-der-unterschied/692-menschenaffen-affen-halbaffen-unterschied.html) ·
  [Tierpark Berlin – Weißhandgibbon](https://www.tierpark-berlin.de/de/tierpark-erleben/tiere-erlebniswelten/weisshandgibbon) ·
  ergänzend [WWF Österreich – Wissen Menschenaffen (PDF)](https://www.wwf.at/wp-content/uploads/2022/09/TEAMPANDA_Wissen_Menschenaffen.pdf)

  Belegt: Weißhandgibbon lebt u. a. in Thailand (Tierpark Berlin); Gibbons zählen zu den kleinen Menschenaffen,
  Menschenaffen haben keinen Schwanz (WWF Österreich; tierchenwelt nennt den Gibbon „sehr eng mit den Menschenaffen
  verwandt“); Arme länger als die Beine, schwingen und hangeln von Ast zu Ast (tierchenwelt, WWF Österreich);
  Schwinghangeln über bis zu 15 m (WWF Österreich) – im Text vorsichtig „über zehn Meter“; Paare singen jeden Morgen
  und Abend im Duett und markieren so ihr Revier (Tierpark Berlin; WWF Österreich: früh morgens im Duett).

Die Fakten der ersten Weltreise im Tier-Fenster stammen aus denselben Quellen wie das jeweilige Kapitel.

### Tiere der zweiten und dritten Weltreise

Die Fakten stehen in `daten/reisen.js`. Jede Aussage steht in mindestens zwei der genannten Quellen (abgerufen im
Dezember 2026). Angaben, die nur in einer Quelle standen, wurden weggelassen – zum Beispiel das Tempo der
Hirschziegenantilope, der Winterschlaf des Marderhunds und die Größe eines neugeborenen Blauwals.

| Reise | Land | Tier | Quellen |
|---|---|---|---|
| 2 | Deutschland | Eisvogel | [WWF Junior: Eisvogel](https://www.wwf.de/junior/tiere/tiere-entdecken/eisvogel) · [Wikipedia: Eisvogel](https://de.wikipedia.org/wiki/Eisvogel) · [Wikipedia (englisch): Common kingfisher](https://en.wikipedia.org/wiki/Common_kingfisher) |
| 2 | Kenia | Nacktmull | [Wikipedia: Nacktmull](https://de.wikipedia.org/wiki/Nacktmull) · [Wikipedia (englisch): Naked mole-rat](https://en.wikipedia.org/wiki/Naked_mole-rat) |
| 2 | Tansania | Schuhschnabel | [Wikipedia: Schuhschnabel](https://de.wikipedia.org/wiki/Schuhschnabel) · [Wikipedia (englisch): Shoebill](https://en.wikipedia.org/wiki/Shoebill) |
| 2 | Madagaskar | Fingertier | [Wikipedia: Fingertier](https://de.wikipedia.org/wiki/Fingertier) · [Wikipedia (englisch): Aye-aye](https://en.wikipedia.org/wiki/Aye-aye) |
| 2 | Indien | Gangesgavial | [Klexikon: Krokodile](https://klexikon.zum.de/wiki/Krokodile) · [Wikipedia: Gangesgavial](https://de.wikipedia.org/wiki/Gangesgavial) · [Wikipedia (englisch): Gharial](https://en.wikipedia.org/wiki/Gharial) |
| 2 | China | Roter Panda | [WWF Junior: Roter Panda](https://www.wwf.de/junior/tiere/tiere-entdecken/roter-panda) · [Wikipedia: Kleine Pandas](https://de.wikipedia.org/wiki/Kleine_Pandas) |
| 2 | Japan | Marderhund | [Wikipedia: Marderhund](https://de.wikipedia.org/wiki/Marderhund) · [Wikipedia (englisch): Japanese raccoon dog](https://en.wikipedia.org/wiki/Japanese_raccoon_dog) |
| 2 | Thailand | Schuppentier | siehe Kapitel 14 |
| 2 | Australien | Schnabeltier | [Klexikon: Schnabeltier](https://klexikon.zum.de/wiki/Schnabeltier) · [Wikipedia (englisch): Platypus](https://en.wikipedia.org/wiki/Platypus) |
| 2 | Neuseeland | Kakapo | [Wikipedia: Kakapo](https://de.wikipedia.org/wiki/Kakapo) · [Wikipedia (englisch): Kākāpō](https://en.wikipedia.org/wiki/K%C4%81k%C4%81p%C5%8D) |
| 2 | Antarktis | Seeleopard | [Wikipedia: Seeleopard](https://de.wikipedia.org/wiki/Seeleopard) · [Wikipedia (englisch): Leopard seal](https://en.wikipedia.org/wiki/Leopard_seal) |
| 2 | Brasilien | Großer Ameisenbär | siehe Kapitel 20 · [Wikipedia (englisch): Giant anteater](https://en.wikipedia.org/wiki/Giant_anteater) |
| 2 | Peru | Kaiserschnurrbart-Tamarin | [Hagenbeck: Kaiserschnurrbart-Tamarin](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Tamarin_Kaiserschnurrbart.php) · [Wikipedia (englisch): Emperor tamarin](https://en.wikipedia.org/wiki/Emperor_tamarin) |
| 2 | Kanada | Sternmull | [Wikipedia: Sternmull](https://de.wikipedia.org/wiki/Sternmull) · [PBS Nature – Star-nosed mole](https://www.pbs.org/wnet/nature/star-nosed-mole-fact-sheet/466/) |
| 2 | Grönland | Narwal | [WWF Junior: Wale](https://www.wwf.de/junior/tiere/tiere-entdecken/wale) · [Wikipedia: Narwal](https://de.wikipedia.org/wiki/Narwal) · [Wikipedia (englisch): Narwhal](https://en.wikipedia.org/wiki/Narwhal) |
| 3 | Deutschland | Feldhamster | [WWF Junior: Hamster](https://www.wwf.de/junior/tiere/tiere-entdecken/hamster) · [Klexikon: Hamster](https://klexikon.zum.de/wiki/Hamster) |
| 3 | Kenia | Von-der-Decken-Toko | [Hagenbeck: Toko](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Toko.php) · [Wikipedia: Von-der-Decken-Toko](https://de.wikipedia.org/wiki/Von-der-Decken-Toko) · [Wikipedia (englisch): Von der Decken's hornbill](https://en.wikipedia.org/wiki/Von_der_Decken%27s_hornbill) |
| 3 | Tansania | Warzenschwein | [Hagenbeck: Warzenschwein](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Warzenschwein.php) · volksstimme.de (Zoo Magdeburg) · waldwissen.net · [Wikipedia (englisch): Common warthog](https://en.wikipedia.org/wiki/Common_warthog) |
| 3 | Madagaskar | Katta | [Hagenbeck: Katta](https://www.hagenbeck.de/de/tropen-aquarium/tiere/Steckbriefe/katta.php) · [Wikipedia: Katta](https://de.wikipedia.org/wiki/Katta) · [Klexikon: Lemuren](https://klexikon.zum.de/wiki/Lemuren) |
| 3 | Indien | Hirschziegenantilope | [Hagenbeck: Hirschziegenantilope](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Antilope_Hirschziegen.php) · [Wikipedia (englisch): Blackbuck](https://en.wikipedia.org/wiki/Blackbuck) |
| 3 | China | Mandschurenkranich | [Hagenbeck: Mandschurenkranich](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Mandschurenkranich.php) · [Wikipedia: Mandschurenkranich](https://de.wikipedia.org/wiki/Mandschurenkranich) · [Wikipedia (englisch): Red-crowned crane](https://en.wikipedia.org/wiki/Red-crowned_crane) |
| 3 | Japan | Japanischer Riesensalamander | [Wikipedia: Japanischer Riesensalamander](https://de.wikipedia.org/wiki/Japanischer_Riesensalamander) · [Wikipedia (englisch): Japanese giant salamander](https://en.wikipedia.org/wiki/Japanese_giant_salamander) |
| 3 | Thailand | Schlammspringer | [Wikipedia: Schlammspringer](https://de.wikipedia.org/wiki/Schlammspringer) · [Wikipedia (englisch): Mudskipper](https://en.wikipedia.org/wiki/Mudskipper) |
| 3 | Australien | Dornteufel | [Wikipedia: Dornteufel](https://de.wikipedia.org/wiki/Dornteufel) · [Wikipedia (englisch): Thorny devil](https://en.wikipedia.org/wiki/Thorny_devil) |
| 3 | Neuseeland | Brückenechse | [Wikipedia: Brückenechse](https://de.wikipedia.org/wiki/Br%C3%BCckenechse) · [Wikipedia (englisch): Tuatara](https://en.wikipedia.org/wiki/Tuatara) |
| 3 | Antarktis | Blauwal | [WWF Junior: Wale](https://www.wwf.de/junior/tiere/tiere-entdecken/wale) · [Klexikon: Blauwal](https://klexikon.zum.de/wiki/Blauwal) |
| 3 | Brasilien | Riesenotter | [Hagenbeck: Riesenotter](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Riesenotter.php) · [Wikipedia: Riesenotter](https://de.wikipedia.org/wiki/Riesenotter) · [Wikipedia (englisch): Giant otter](https://en.wikipedia.org/wiki/Giant_otter) |
| 3 | Peru | Brillenbär | [Wikipedia: Brillenbär](https://de.wikipedia.org/wiki/Brillenb%C3%A4r) · [Wikipedia (englisch): Spectacled bear](https://en.wikipedia.org/wiki/Spectacled_bear) |
| 3 | Kanada | Baumstachler | [Hagenbeck: Baumstachler](https://www.hagenbeck.de/de/tierpark/tiere/steckbriefe/Baumstachler.php) · [Wikipedia: Urson](https://de.wikipedia.org/wiki/Urson) · [Wikipedia (englisch): North American porcupine](https://en.wikipedia.org/wiki/North_American_porcupine) |
| 3 | Grönland | Grönlandhai | [NOAA – How long do Greenland sharks live?](https://oceanservice.noaa.gov/facts/greenland-shark.html) · [Wikipedia: Grönlandhai](https://de.wikipedia.org/wiki/Gr%C3%B6nlandhai) · [Wikipedia (englisch): Greenland shark](https://en.wikipedia.org/wiki/Greenland_shark) |

## Bilder

- **Zeichnungen** (`daten/zeichnungen.js`, `daten/bilder.js`): Umriss und Farbflächen der meisten Tiere sind nach echten
  Naturfotos gezeichnet, Farben, Augen und Umgebung sind von Hand ergänzt. Ganz von Hand gezeichnet sind zum Beispiel
  das springende Känguru, das Schuppentier, der Hai, das laufende Krokodil, der Kugelfisch, die leuchtenden Glühwürmchen
  und der aufrecht stehende Ameisenbär. Der kleine Kugelfisch am Sandkreis ist größer gezeichnet, als er ist. Stark vereinfachte Darstellungen
  (Fenster in Schnabel und Biberburg, Lupen bei Eisbär und Gecko, gelbe Bögen beim Hai) erklären, was der Text sagt.
- **Naturfotos** (`bilder/`): 50 Fotos, alle gemeinfrei, CC0 oder CC BY. Fotografen, Quellen und Lizenzen – auch die der
  Zeichenvorlagen – stehen in `daten/fotos.js` und in der App unter ⚙️ › Bildnachweise.
- Das Foto des Schuppentiers zeigt eine afrikanische Art, das des Kranichs wurde in Japan und das des Schlammspringers in
  Hongkong gemacht. Darauf weist die App beim Foto hin.

## Sichtwörter (`daten/sichtwoerter.js`)

Ausgewählt nach Häufigkeit (die häufigsten Wörter der deutschen Sprache) und danach, ob ein Kind
der 2. Klasse sie kennt und braucht. Neu in Version 2: weitere häufige Wörter (durch, gegen, ohne,
hatte, waren, wurde …; können, müssen, zuerst, danach, trotzdem …) und Tiere der Reise.
Sehr lange Tiernamen (Schildkröte, Schmetterling, Fledermaus, Regenwurm) stehen nur noch im
Silben-Spiel.

## Silbenwörter (`daten/silben.js`)

Sprechsilben wie in der Silbenfibel. Leicht: 2 Silben. Mittel: 3 Silben. Schwer: alle Wörter aus
Leicht und Mittel in Schwarz. Profi: lange Wörter. Neu in Version 2: Tier- und Reisewörter.
