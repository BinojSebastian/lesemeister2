/* =====================================================================
   LESE-MEISTER TIERE – TIER-TEXTE (Version 3)
   =====================================================================
   Sachtexte über Tiere aus aller Welt im Stil von Erstlese-Sachbüchern.
   Ben, Lina und der Papagei Kiko reisen im Heißluftballon mit: Sie
   kommentieren in Sprechblasen und stellen am Ende das Lesequiz.

   WICHTIG: Alles, was im Text, im Bildtext, im „Hast du gewusst …?“-Kasten
   und im Lesequiz steht, ist wahr und belegt. Die Quellen stehen in
   LERNINHALTE.md. Die Sprechblasen sind nur Ausrufe und Fragen der
   Figuren – sie enthalten keine neuen Behauptungen über Tiere.

   Jedes Kapitel gibt es in zwei Längen:
   - „Ganz“: text und hastDuGewusst, zusammen etwa 200–250 Wörter.
   - „Kurz“: kurz und kurzGewusst, zusammen 90–110 Wörter. Sätze mit höchstens
     6 Wörtern, Wörter mit höchstens 3 Silben (außer Tiernamen und Länder).

   So ist ein Kapitel aufgebaut:

   {
       id: "tukan",                 ← Kennung. Nie mehr ändern, sonst gehen Sterne ⭐ und Pfoten 🐾 verloren.
       titel: "Der Tukan",
       land: "Brasilien",           ← hier macht der Ballon Halt
       bild: "Tukan",               ← Bild in der Kapitel-Liste (Name aus daten/bilder.js oder ein Emoji)
       neu: true,                   ← zeigt „Neu“, bis das Kapitel einmal gelesen wurde (darf fehlen)
       seiten: [
           {
               ueberschrift: "…",
               bild: "Tukan",
               bildtext: "…",                            ← steht nur in „Ganz“
               foto: "tukan",                            ← echtes Foto (Name aus daten/fotos.js, darf fehlen)
               text: [ "Zeile nach Sinnschritten", "", "neuer Absatz" ],
               hastDuGewusst: [ "… dass …?", "…" ],      ← Kasten, darf fehlen
               kurz: [ "Ein kurzer Satz." ],             ← Text für „Kurz“
               kurzGewusst: [ "… dass …?" ],             ← Kasten für „Kurz“
               sprechblase: { wer: "Kiko", text: "…" }  ← Ben, Lina oder Kiko (darf fehlen)
           }
       ],
       lesequiz: [ 8 Fragen, davon kommen je Durchgang 4 dran. Es gibt fünf Arten:
           { seite: 2, frage: "…?", antworten: ["richtig", "klingt möglich", "witzig"], satz: "…" },
           { art: "stimmt", seite: 2, frage: "Behauptung.", stimmt: false, satz: "…" },
           { art: "satz", seite: 2, frage: "Satz ohne Ende …", antworten: ["richtig.", "falsch.", "witzig."], satz: "…" },
           { art: "reihenfolge", seite: 3, frage: "…?", antworten: ["zuerst", "dann", "zuletzt"], satz: "…" },
           { art: "wer", seite: 1, frage: ["Ich …", "Wer bin ich?"], antworten: ["richtig", "falsch", "witzig"], satz: "…" }
       ]
       Bei antworten ist die ERSTE immer die richtige (bei „reihenfolge“ stehen alle drei schon richtig).
       Die App mischt. seite = Seite, auf der die Antwort steht (dorthin führt „Im Text nachschauen“).
       satz = der Satz aus dem Text, der die Antwort verrät. nurGanz: true = Antwort steht nur in „Ganz“,
       die Frage kommt nach „Kurz“ nicht dran. Mindestens 4 Fragen müssen ohne nurGanz sein.
   },

   Wichtig:
   - Im Text keine geraden Anführungszeichen " benutzen, sondern „ und “.
   - Keinen Bindestrich - im Text benutzen: Er bedeutet in dieser App „Silbengrenze“.
   - Jedes Wort der Texte braucht einen Eintrag in daten/silben-texte.js.
     Fehlt einer, zeigt die App das unter ⚙️ › Bibliothek › Texte an.
   ===================================================================== */
window.LESE_MEISTER = window.LESE_MEISTER || {};   // diese Zeile nicht ändern

LESE_MEISTER.tierTexte = [

    // ---------------------------------------------------------------- Kapitel 1: Der Wolf (Deutschland)
    {
        id: "wolf",
        titel: "Der Wolf",
        land: "Deutschland",
        bild: "Wolf",
        seiten: [
            {
                ueberschrift: "Der Wolf ist zurück",
                bild: "Wolf",
                bildtext: "Ein Wolf ist ungefähr so groß wie ein Schäferhund.",
                text: [
                    "In Deutschland leben wieder Wölfe.",
                    "Die meisten leben im Nordosten.",
                    "Am liebsten wohnen sie im Wald.",
                    "Wölfe gibt es auch in Asien",
                    "und in Nordamerika.",
                    "",
                    "Ein Wolf ist ungefähr so groß",
                    "wie ein Schäferhund.",
                    "Er hat spitze Ohren",
                    "und einen langen Schwanz."
                ],
                kurz: [
                    "In Deutschland leben wieder Wölfe.",
                    "Am liebsten wohnen sie im Wald.",
                    "Ein Wolf hat spitze Ohren."
                ],
                sprechblase: { wer: "Ben", text: "Ein Wolf! Ganz in echt!" }
            },
            {
                ueberschrift: "Eine große Familie",
                bild: "Rudel",
                bildtext: "Ein Rudel ist eine Wolfsfamilie.",
                text: [
                    "Wölfe leben in einem Rudel.",
                    "Das Rudel ist eine Familie.",
                    "Dazu gehören Mutter, Vater",
                    "und ihre Kinder.",
                    "Oft sind es ungefähr acht Wölfe.",
                    "",
                    "Die großen Geschwister",
                    "helfen bei den Kleinen.",
                    "Mit zwei Jahren ziehen",
                    "die jungen Wölfe fort.",
                    "Sie suchen ein eigenes Revier."
                ],
                kurz: [
                    "Wölfe leben in einem Rudel.",
                    "Sie sind alle verwandt.",
                    "Mutter und Vater gehören dazu.",
                    "Auch die Kinder sind dabei."
                ],
                sprechblase: { wer: "Lina", text: "Wie bei uns zu Hause!" }
            },
            {
                ueberschrift: "Warum heulen Wölfe?",
                bild: "Heulen",
                bildtext: "Mit dem Heulen ruft der Wolf sein Rudel.",
                text: [
                    "Wölfe heulen nicht den Mond an.",
                    "Sie rufen damit ihr Rudel.",
                    "So finden sie sich wieder.",
                    "",
                    "Mit dem Heulen sagen sie auch:",
                    "Hier wohnen wir!",
                    "Wölfe erkennen sich",
                    "an der Stimme."
                ],
                kurz: [
                    "Wölfe heulen nicht den Mond an.",
                    "Sie rufen damit ihr Rudel.",
                    "So finden sie sich wieder."
                ],
                sprechblase: { wer: "Kiko", text: "Auuu! War das gut?" }
            },
            {
                ueberschrift: "Eine Nase für alles",
                bild: "Wolfsnase",
                bildtext: "Der Wolf folgt einer Spur.",
                text: [
                    "Der Wolf riecht sehr gut.",
                    "Bei gutem Wind riecht er ein Reh,",
                    "das zwei Kilometer weit weg ist.",
                    "Auch hören kann er sehr gut.",
                    "",
                    "Wölfe jagen vor allem nachts.",
                    "Sie fressen vor allem",
                    "Rehe und Hirsche.",
                    "In einer Nacht laufen sie",
                    "oft mehr als 20 Kilometer."
                ],
                kurz: [
                    "Der Wolf riecht sehr gut.",
                    "Er hört auch sehr gut.",
                    "Wölfe jagen vor allem nachts.",
                    "Sie fressen Rehe und Hirsche."
                ]
            },
            {
                ueberschrift: "Die Welpen",
                bild: "Welpen",
                bildtext: "Die Welpen liegen in einer Höhle.",
                text: [
                    "Im Frühling kommen",
                    "die Welpen zur Welt.",
                    "Meistens sind es vier bis sechs.",
                    "Sie liegen in einer Höhle.",
                    "",
                    "Am Anfang sind sie",
                    "blind und taub.",
                    "Nach ungefähr zwei Wochen",
                    "öffnen sie die Augen.",
                    "Mit einem Jahr",
                    "sind sie ausgewachsen."
                ],
                kurz: [
                    "Im Frühling kommen die Welpen.",
                    "Sie liegen in einer Höhle.",
                    "Am Anfang sind sie blind.",
                    "Auch hören können sie nicht."
                ],
                sprechblase: { wer: "Lina", text: "Sind die süß!" }
            },
            {
                ueberschrift: "Vom Wolf zum Hund",
                bild: "Wolf und Hund",
                bildtext: "Alle Hunde stammen vom Wolf ab.",
                foto: "wolf",
                hastDuGewusst: [
                    "… dass alle Hunde",
                    "vom Wolf abstammen?",
                    "Das gilt für große Hunde",
                    "und auch für ganz kleine.",
                    "Der Wolf ist also",
                    "mit jedem Hund verwandt."
                ],
                kurzGewusst: [
                    "… dass alle Hunde vom Wolf abstammen?",
                    "Auch ein ganz kleiner Hund!",
                    "Der Wolf ist mit ihm verwandt."
                ],
                sprechblase: { wer: "Ben", text: "Sogar mit einem Dackel?" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Wer gehört zu einem Rudel?", antworten: ["Mutter, Vater und ihre Kinder","viele fremde Wölfe","Wölfe und ihr Lehrer"], satz: "Dazu gehören Mutter, Vater und ihre Kinder." },
            { seite: 3, frage: "Warum heulen Wölfe?", antworten: ["Sie rufen ihr Rudel.","Sie rufen den Mond.","Sie üben für den Chor."], satz: "Sie rufen damit ihr Rudel." },
            { seite: 5, frage: "Wie sind die Welpen am Anfang?", antworten: ["blind und taub","schon ausgewachsen","frisch gekämmt"], satz: "Am Anfang sind sie blind und taub." },
            { art: "wer", seite: 4, frage: ["Ich lebe im Rudel","und rieche sehr gut.","Wer bin ich?"], antworten: ["der Wolf","der Hirsch","der Käse"], satz: "Der Wolf riecht sehr gut." },
            { art: "stimmt", seite: 4, frage: "Wölfe jagen vor allem am Tag.", stimmt: false, satz: "Wölfe jagen vor allem nachts." },
            { art: "satz", seite: 6, frage: "Alle Hunde stammen ab vom …", antworten: ["Wolf.","Fuchs.","Postboten."], satz: "Der Wolf ist also mit jedem Hund verwandt." },
            { art: "reihenfolge", seite: 5, frage: "Wie wächst ein Welpe auf?", antworten: ["Der Welpe kommt zur Welt.","Er öffnet die Augen.","Er ist ausgewachsen."], satz: "Nach ungefähr zwei Wochen öffnen sie die Augen.", nurGanz: true },
            { seite: 2, frage: "Wann ziehen die jungen Wölfe fort?", antworten: ["mit zwei Jahren","mit zwei Wochen","nach dem Frühstück"], satz: "Mit zwei Jahren ziehen die jungen Wölfe fort.", nurGanz: true }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 2: Der Elefant (Kenia)
    {
        id: "elefant",
        titel: "Der Elefant",
        land: "Kenia",
        bild: "Elefant",
        seiten: [
            {
                ueberschrift: "Der Riese der Savanne",
                bild: "Elefant",
                bildtext: "Der Afrikanische Elefant lebt in der Savanne.",
                text: [
                    "Der Afrikanische Elefant",
                    "ist das größte Tier an Land.",
                    "Ein Bulle wird",
                    "fast vier Meter hoch.",
                    "Nur die Giraffe ist höher.",
                    "Er wiegt so viel",
                    "wie sechs kleine Autos.",
                    "",
                    "Elefanten leben in der Savanne.",
                    "Das ist ein weites Land",
                    "mit viel Gras."
                ],
                kurz: [
                    "Der Elefant ist riesig.",
                    "Kein Tier an Land ist größer.",
                    "Er lebt in der Savanne.",
                    "Dort wächst viel Gras."
                ],
                sprechblase: { wer: "Lina", text: "Ist der riesig!" }
            },
            {
                ueberschrift: "Ein Rüssel kann fast alles",
                bild: "Elefant trinkt",
                bildtext: "Mit dem Rüssel saugt der Elefant Wasser auf.",
                text: [
                    "Der Rüssel ist Nase",
                    "und Oberlippe zugleich.",
                    "Im Rüssel sind keine Knochen,",
                    "aber starke Muskeln.",
                    "",
                    "Mit dem Rüssel kann der Elefant",
                    "riechen, greifen und trinken.",
                    "Er trägt damit sogar",
                    "schwere Äste.",
                    "Beim Schwimmen ist der Rüssel",
                    "sein Schnorchel."
                ],
                kurz: [
                    "Der Rüssel ist eine lange Nase.",
                    "Er hat keine Knochen.",
                    "Damit kann der Elefant greifen.",
                    "Er trinkt auch damit."
                ],
                sprechblase: { wer: "Ben", text: "So einen Rüssel will ich auch!" }
            },
            {
                ueberschrift: "Ohren zum Kühlen",
                bild: "Schlammbad",
                bildtext: "Der Schlamm schützt die Haut.",
                text: [
                    "Die Ohren sind",
                    "bis zu zwei Meter lang.",
                    "Sie kühlen den Elefanten.",
                    "In den Ohren kühlt das Blut ab.",
                    "Dann fließt es zurück",
                    "in den Körper.",
                    "",
                    "Auch ein Bad im Schlamm hilft.",
                    "Der Schlamm schützt die Haut",
                    "vor Sonne und Hitze."
                ],
                kurz: [
                    "Die Ohren sind sehr groß.",
                    "Sie kühlen den Elefanten.",
                    "Auch ein Bad im Schlamm hilft.",
                    "Der Schlamm schützt die Haut."
                ],
                sprechblase: { wer: "Kiko", text: "Ein Bad im Schlamm? Igitt!" }
            },
            {
                ueberschrift: "Immer zusammen",
                bild: "Herde",
                bildtext: "Die Kühe und ihre Jungen leben in einer Herde.",
                text: [
                    "Die Elefantenkühe",
                    "und ihre Jungen",
                    "leben in einer Herde.",
                    "Oft sind es ungefähr zehn Tiere.",
                    "Die Bullen leben meistens allein.",
                    "",
                    "Elefanten fressen Gras,",
                    "Blätter und Früchte.",
                    "An einem Tag frisst ein Elefant",
                    "bis zu 150 Kilo.",
                    "Dazu trinkt er",
                    "sehr viel Wasser."
                ],
                kurz: [
                    "Die Kühe leben in einer Herde.",
                    "Auch ihre Jungen sind dabei.",
                    "Die Bullen leben meistens allein."
                ]
            },
            {
                ueberschrift: "Das Elefantenkind",
                bild: "Elefantenkind",
                bildtext: "Das Junge bleibt nah bei der Mutter.",
                text: [
                    "Ein Elefantenkind wächst",
                    "fast zwei Jahre",
                    "im Bauch der Mutter.",
                    "Bei der Geburt wiegt es",
                    "ungefähr 100 Kilo.",
                    "",
                    "Schon nach einer halben Stunde",
                    "kann es stehen.",
                    "Die Mutter gibt ihm",
                    "ungefähr ein Jahr lang Milch."
                ],
                kurz: [
                    "Ein Baby wiegt ungefähr 100 Kilo.",
                    "Bald kann es schon stehen.",
                    "Die Mutter gibt ihm Milch."
                ],
                sprechblase: { wer: "Ben", text: "Hallo, kleiner Elefant!" }
            },
            {
                ueberschrift: "Schnell getrunken",
                bild: "Elefant am Wasserloch",
                bildtext: "Elefanten trinken sehr viel Wasser.",
                foto: "elefant",
                hastDuGewusst: [
                    "… dass ein Elefant",
                    "sehr schnell trinkt?",
                    "In einer Sekunde saugt er",
                    "bis zu drei Liter Wasser",
                    "in seinen Rüssel.",
                    "Das haben Forscher gemessen."
                ],
                kurzGewusst: [
                    "… dass ein Elefant schnell trinkt?",
                    "Er saugt bis zu drei Liter.",
                    "Dafür braucht er eine Sekunde."
                ],
                sprechblase: { wer: "Lina", text: "Schlürf!" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Was ist der Rüssel?", antworten: ["eine lange Nase","ein langer Zahn","ein Gartenschlauch"], satz: "Der Rüssel ist Nase und Oberlippe zugleich." },
            { art: "stimmt", seite: 2, frage: "Im Rüssel sind viele Knochen.", stimmt: false, satz: "Im Rüssel sind keine Knochen, aber starke Muskeln." },
            { seite: 3, frage: "Wozu sind die großen Ohren gut?", antworten: ["Sie kühlen den Elefanten.","Sie halten ihn warm.","Er fliegt damit."], satz: "Sie kühlen den Elefanten." },
            { seite: 5, frage: "Wie viel wiegt ein Elefantenkind bei der Geburt?", antworten: ["ungefähr 100 Kilo","ungefähr 10 Kilo","so viel wie ein Keks"], satz: "Bei der Geburt wiegt es ungefähr 100 Kilo." },
            { art: "satz", seite: 4, frage: "Die Bullen leben meistens …", antworten: ["allein.","in der Herde.","im Hochhaus."], satz: "Die Bullen leben meistens allein." },
            { art: "reihenfolge", seite: 3, frage: "Wie kühlen die Ohren den Elefanten?", antworten: ["Das Blut fließt in die Ohren.","Dort kühlt es ab.","Es fließt zurück in den Körper."], satz: "In den Ohren kühlt das Blut ab.", nurGanz: true },
            { seite: 6, frage: "Wie viel Wasser saugt er in einer Sekunde auf?", antworten: ["bis zu drei Liter","bis zu 100 Liter","einen ganzen See"], satz: "In einer Sekunde saugt er bis zu drei Liter Wasser in seinen Rüssel." },
            { art: "wer", seite: 1, frage: ["Kein Tier an Land ist größer.","Ich habe einen Rüssel.","Wer bin ich?"], antworten: ["der Elefant","das Nashorn","der Bagger"], satz: "Der Afrikanische Elefant ist das größte Tier an Land." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 3: Das Chamäleon (Madagaskar)
    {
        id: "chamaeleon",
        titel: "Das Chamäleon",
        land: "Madagaskar",
        bild: "Chamäleon",
        seiten: [
            {
                ueberschrift: "Echsen auf den Bäumen",
                bild: "Chamäleon",
                bildtext: "Das Chamäleon hält sich am Ast fest.",
                text: [
                    "Chamäleons sind Echsen.",
                    "Es gibt mehr als 200 Arten.",
                    "Ungefähr die Hälfte davon",
                    "lebt auf der Insel Madagaskar.",
                    "Die meisten wohnen",
                    "auf Bäumen und Büschen.",
                    "",
                    "Mit den Füßen halten sie sich fest",
                    "wie mit einer Zange.",
                    "Auch der Schwanz kann greifen.",
                    "Beim Klettern schwanken sie",
                    "wie ein Blatt im Wind."
                ],
                kurz: [
                    "Das Chamäleon ist eine Echse.",
                    "Es wohnt auf Bäumen.",
                    "Seine Füße greifen wie Zangen.",
                    "Auch der Schwanz kann greifen."
                ],
                sprechblase: { wer: "Lina", text: "Wo ist es denn? Ach, da!" }
            },
            {
                ueberschrift: "Bunt wie die Laune",
                bild: "Farben",
                bildtext: "Chamäleons können ihre Farbe wechseln.",
                text: [
                    "Ein Chamäleon kann",
                    "seine Farbe wechseln.",
                    "Die Farbe zeigt,",
                    "wie es sich fühlt.",
                    "Ist es wütend, wird es dunkel.",
                    "Will es gefallen,",
                    "zeigt es bunte Farben.",
                    "",
                    "So sprechen Chamäleons",
                    "miteinander.",
                    "Mit Tarnung hat das",
                    "nur wenig zu tun."
                ],
                kurz: [
                    "Es kann die Farbe wechseln.",
                    "Die Farbe zeigt seine Laune.",
                    "Ist es wütend, wird es dunkel."
                ]
            },
            {
                ueberschrift: "Augen wie Kugeln",
                bild: "Augen",
                bildtext: "Jedes Auge schaut in eine andere Richtung.",
                text: [
                    "Jedes Auge bewegt sich",
                    "ganz für sich allein.",
                    "Ein Auge kann nach vorn schauen",
                    "und das andere nach hinten.",
                    "",
                    "So sieht das Chamäleon fast alles,",
                    "ohne den Kopf zu drehen.",
                    "Es entdeckt Feinde früh",
                    "und findet leichter Futter."
                ],
                kurz: [
                    "Jedes Auge bewegt sich allein.",
                    "Ein Auge schaut nach vorn.",
                    "Das andere schaut nach hinten.",
                    "So sieht es fast alles."
                ],
                sprechblase: { wer: "Ben", text: "Das will ich auch können!" }
            },
            {
                ueberschrift: "Die schnelle Zunge",
                bild: "Zunge",
                bildtext: "Die Zunge schießt aus dem Maul.",
                text: [
                    "Ein Chamäleon frisst Insekten.",
                    "Es wartet ganz still.",
                    "Dann schießt die Zunge heraus.",
                    "Sie ist klebrig",
                    "und länger als der ganze Körper.",
                    "",
                    "Das Insekt bleibt kleben.",
                    "Schwupp, ist es im Maul!"
                ],
                kurz: [
                    "Das Chamäleon frisst Insekten.",
                    "Es wartet ganz still.",
                    "Dann schießt die Zunge heraus.",
                    "Sie ist lang und klebrig."
                ],
                sprechblase: { wer: "Kiko", text: "Hilfe! Ich bin kein Insekt!" }
            },
            {
                ueberschrift: "Vorsicht, Feinde!",
                bild: "Schlange",
                bildtext: "Schlangen und Vögel fressen Chamäleons.",
                text: [
                    "Chamäleons haben Feinde.",
                    "Schlangen und Vögel",
                    "fressen sie gern.",
                    "",
                    "Schnell weglaufen",
                    "kann ein Chamäleon nicht.",
                    "Dafür ist es zu langsam.",
                    "Darum stellt es sich tot.",
                    "Dann bewegt es sich",
                    "gar nicht mehr.",
                    "So merkt der Feind vielleicht nicht,",
                    "dass es noch lebt."
                ],
                kurz: [
                    "Schlangen und Vögel sind gefährlich.",
                    "Das Chamäleon ist langsam.",
                    "Darum stellt es sich tot."
                ],
                sprechblase: { wer: "Kiko", text: "Psst! Nicht bewegen!" }
            },
            {
                ueberschrift: "Winzig und riesig",
                bild: "Winzling",
                bildtext: "Das kleinste Chamäleon passt auf eine Fingerspitze.",
                foto: "chamaeleon",
                hastDuGewusst: [
                    "… dass das kleinste Chamäleon",
                    "auf eine Fingerspitze passt?",
                    "Es ist nur ungefähr",
                    "zwei Zentimeter lang.",
                    "Es lebt auf Madagaskar.",
                    "Die größten Chamäleons",
                    "werden fast 70 Zentimeter lang."
                ],
                kurzGewusst: [
                    "… dass es ganz kleine Chamäleons gibt?",
                    "Das kleinste passt auf einen Finger.",
                    "Es lebt auf Madagaskar."
                ],
                sprechblase: { wer: "Lina", text: "So klein! Vorsicht, Ben!" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Was zeigt die Farbe?", antworten: ["wie sich das Chamäleon fühlt","wie alt es ist","welches Eis es mag"], satz: "Die Farbe zeigt, wie es sich fühlt." },
            { seite: 4, frage: "Womit fängt es Insekten?", antworten: ["mit der Zunge","mit den Füßen","mit einem Lasso"], satz: "Dann schießt die Zunge heraus." },
            { art: "stimmt", seite: 3, frage: "Beide Augen schauen immer nach vorn.", stimmt: false, satz: "Jedes Auge bewegt sich ganz für sich allein." },
            { seite: 1, frage: "Wo lebt ungefähr die Hälfte aller Arten?", antworten: ["auf Madagaskar","in Indien","im Kühlschrank"], satz: "Ungefähr die Hälfte davon lebt auf der Insel Madagaskar.", nurGanz: true },
            { art: "satz", seite: 5, frage: "Bei Gefahr stellt sich das Chamäleon …", antworten: ["tot.","auf ein Bein.","in die Ecke."], satz: "Darum stellt es sich tot." },
            { seite: 6, frage: "Wie klein ist das kleinste Chamäleon?", antworten: ["Es passt auf einen Finger.","Es ist so groß wie eine Maus.","Es ist so groß wie ein Bus."], satz: "Es ist nur ungefähr zwei Zentimeter lang." },
            { art: "reihenfolge", seite: 4, frage: "Wie fängt es ein Insekt?", antworten: ["Es wartet ganz still.","Die Zunge schießt heraus.","Das Insekt bleibt kleben."], satz: "Das Insekt bleibt kleben.", nurGanz: true },
            { art: "wer", seite: 2, frage: ["Ich bin eine Echse.","Ich wechsle meine Farbe.","Wer bin ich?"], antworten: ["das Chamäleon","das Krokodil","der Malkasten"], satz: "Ein Chamäleon kann seine Farbe wechseln." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 4: Der Tiger (Indien)
    {
        id: "tiger",
        titel: "Der Tiger",
        land: "Indien",
        bild: "Tiger",
        seiten: [
            {
                ueberschrift: "Die größte Katze der Welt",
                bild: "Tiger",
                bildtext: "Der Tiger ist die größte Katze der Welt.",
                text: [
                    "Der Tiger ist",
                    "die größte Katze der Welt.",
                    "Mit Schwanz wird er",
                    "ungefähr drei Meter lang.",
                    "Ein Tiger kann",
                    "mehr als 200 Kilo wiegen.",
                    "Die Weibchen sind etwas kleiner.",
                    "",
                    "Die meisten wilden Tiger",
                    "leben in Indien.",
                    "Früher lebten Tiger",
                    "fast überall in Asien."
                ],
                kurz: [
                    "Der Tiger ist eine Katze.",
                    "Keine Katze ist größer.",
                    "Er kann 200 Kilo wiegen.",
                    "Viele Tiger leben in Indien."
                ],
                sprechblase: { wer: "Ben", text: "Leise, Kiko! Nicht krächzen!" }
            },
            {
                ueberschrift: "Streifen wie ein Fingerabdruck",
                bild: "Streifen",
                bildtext: "Jeder Tiger hat ein anderes Muster.",
                text: [
                    "Das Fell ist gelbbraun",
                    "mit schwarzen Streifen.",
                    "Jeder Tiger hat",
                    "ein anderes Muster.",
                    "Kein Tiger sieht aus",
                    "wie ein anderer.",
                    "",
                    "Sogar die Haut",
                    "unter dem Fell",
                    "ist gestreift."
                ],
                kurz: [
                    "Sein Fell hat schwarze Streifen.",
                    "Jeder Tiger sieht anders aus.",
                    "Auch die Haut ist gestreift."
                ]
            },
            {
                ueberschrift: "Allein auf der Jagd",
                bild: "Tigerjagd",
                bildtext: "Der Tiger schleicht sich an.",
                text: [
                    "Tiger leben allein.",
                    "Nur die Mutter bleibt",
                    "bei ihren Jungen.",
                    "",
                    "Tiger jagen meistens nachts.",
                    "Sie schleichen sich leise an.",
                    "Dabei achten sie auf den Wind.",
                    "Die Beute soll sie nicht riechen.",
                    "Dann sprinten sie los.",
                    "Sie fressen Hirsche",
                    "und Wildschweine.",
                    "An einem Tag frisst ein Tiger",
                    "sechs bis acht Kilo Fleisch."
                ],
                kurz: [
                    "Tiger leben allein.",
                    "Sie jagen meistens nachts.",
                    "Leise schleichen sie sich an.",
                    "Dann rennen sie los.",
                    "Sie fressen Hirsche und Wildschweine."
                ],
                sprechblase: { wer: "Kiko", text: "Ich bin ganz still. Versprochen!" }
            },
            {
                ueberschrift: "Eine Katze im Wasser",
                bild: "Tiger schwimmt",
                bildtext: "Tiger sind gute Schwimmer.",
                text: [
                    "Tiger sind gute Schwimmer.",
                    "Sie schwimmen sogar",
                    "durch breite Flüsse.",
                    "",
                    "Auf Bäume klettern sie selten.",
                    "Dafür sind sie",
                    "zu groß und zu schwer.",
                    "Aus dem Stand springt ein Tiger",
                    "fünf Meter weit."
                ],
                kurz: [
                    "Tiger schwimmen sehr gut.",
                    "Sogar durch breite Flüsse!",
                    "Auf Bäume klettern sie selten.",
                    "Dafür sind sie zu schwer."
                ],
                sprechblase: { wer: "Lina", text: "Fünf Meter! So weit!" }
            },
            {
                ueberschrift: "Die Tigerkinder",
                bild: "Tigerkinder",
                bildtext: "Die Jungen bleiben lange bei der Mutter.",
                text: [
                    "Eine Tigerin bekommt",
                    "meistens zwei oder drei Junge.",
                    "Mit sechs Monaten",
                    "fressen sie Fleisch.",
                    "",
                    "Selbst jagen können sie erst",
                    "mit ungefähr anderthalb Jahren.",
                    "Sie bleiben lange",
                    "bei der Mutter."
                ],
                kurz: [
                    "Eine Tigerin bekommt oft zwei Junge.",
                    "Die Jungen bleiben lange bei ihr.",
                    "Erst später jagen sie selbst."
                ]
            },
            {
                ueberschrift: "Tiger brauchen Schutz",
                bild: "Tiger im Wald",
                bildtext: "Es gibt nur noch wenige wilde Tiger.",
                foto: "tiger",
                hastDuGewusst: [
                    "… dass es nur noch",
                    "wenige wilde Tiger gibt?",
                    "Vor 100 Jahren lebten",
                    "noch 100.000 Tiger.",
                    "Heute sind es nur noch",
                    "ein paar Tausend.",
                    "Darum werden Tiger geschützt."
                ],
                kurzGewusst: [
                    "… dass es wenige wilde Tiger gibt?",
                    "Früher waren es viel mehr.",
                    "Darum werden Tiger geschützt."
                ],
                sprechblase: { wer: "Ben", text: "Wir passen auf euch auf!" }
            }
        ],
        lesequiz: [
            { art: "satz", seite: 2, frage: "Die Streifen sind bei jedem Tiger …", antworten: ["anders.","gleich.","kariert."], satz: "Jeder Tiger hat ein anderes Muster." },
            { seite: 3, frage: "Wie leben Tiger?", antworten: ["allein","im Rudel","im Hotel"], satz: "Tiger leben allein." },
            { art: "stimmt", seite: 4, frage: "Tiger können nicht schwimmen.", stimmt: false, satz: "Tiger sind gute Schwimmer." },
            { art: "reihenfolge", seite: 3, frage: "Wie jagt der Tiger?", antworten: ["Er schleicht sich an.","Er rennt los.","Er frisst die Beute."], satz: "Sie schleichen sich leise an." },
            { seite: 1, frage: "Wo leben die meisten wilden Tiger?", antworten: ["in Indien","in Afrika","auf dem Mond"], satz: "Die meisten wilden Tiger leben in Indien." },
            { seite: 4, frage: "Wie weit springt ein Tiger aus dem Stand?", antworten: ["fünf Meter","fünfzig Meter","bis nach Hause"], satz: "Aus dem Stand springt ein Tiger fünf Meter weit.", nurGanz: true },
            { seite: 5, frage: "Wann können junge Tiger selbst jagen?", antworten: ["mit anderthalb Jahren","mit sechs Monaten","nach dem Mittagsschlaf"], satz: "Selbst jagen können sie erst mit ungefähr anderthalb Jahren.", nurGanz: true },
            { art: "wer", seite: 1, frage: ["Ich bin die größte Katze","und habe schwarze Streifen.","Wer bin ich?"], antworten: ["der Tiger","der Löwe","der Zebrastreifen"], satz: "Der Tiger ist die größte Katze der Welt." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 5: Der Große Panda (China)
    {
        id: "panda",
        titel: "Der Große Panda",
        land: "China",
        bild: "Panda",
        seiten: [
            {
                ueberschrift: "Der Bär aus den Bergen",
                bild: "Panda",
                bildtext: "Der Große Panda lebt in Wäldern aus Bambus.",
                text: [
                    "Der Große Panda",
                    "lebt nur in China.",
                    "Dort wohnt er in den Bergen.",
                    "In den Wäldern",
                    "wächst viel Bambus.",
                    "",
                    "Es ist dort kühl und feucht.",
                    "Sein dickes Fell",
                    "hält den Panda warm.",
                    "Ein Panda wiegt",
                    "70 bis 160 Kilo."
                ],
                kurz: [
                    "Der Große Panda lebt in China.",
                    "Dort wohnt er in den Bergen.",
                    "Sein Fell hält ihn warm."
                ],
                sprechblase: { wer: "Lina", text: "Der sieht aber kuschelig aus!" }
            },
            {
                ueberschrift: "Bambus, Bambus, Bambus",
                bild: "Panda frisst",
                bildtext: "Der Panda frisst fast nur Bambus.",
                text: [
                    "Der Panda frisst",
                    "fast nur Bambus.",
                    "Bambus gibt aber",
                    "nur wenig Kraft.",
                    "Darum frisst der Panda",
                    "fast den ganzen Tag.",
                    "",
                    "An einem Tag schafft er",
                    "ungefähr 20 Kilo Bambus.",
                    "Manchmal frisst er auch",
                    "Gras oder Früchte."
                ],
                kurz: [
                    "Der Panda frisst fast nur Bambus.",
                    "Bambus gibt aber wenig Kraft.",
                    "Darum frisst er sehr lange."
                ],
                sprechblase: { wer: "Kiko", text: "Und wann spielt er?" }
            },
            {
                ueberschrift: "Ein Daumen extra",
                bild: "Pandapfote",
                bildtext: "Mit dem Daumen hält der Panda den Bambus fest.",
                text: [
                    "An den Vorderpfoten",
                    "hat der Panda fünf Finger",
                    "und noch einen Daumen dazu.",
                    "",
                    "Der Daumen ist eigentlich",
                    "ein Knochen vom Handgelenk.",
                    "Damit hält der Panda",
                    "den Bambus fest."
                ],
                kurz: [
                    "An der Pfote sind fünf Finger.",
                    "Dazu kommt noch ein Daumen.",
                    "Damit hält er den Bambus."
                ]
            },
            {
                ueberschrift: "Klettern und schwimmen",
                bild: "Panda klettert",
                bildtext: "Pandas können gut klettern.",
                text: [
                    "Pandas können gut klettern.",
                    "Mit den scharfen Krallen",
                    "halten sie sich am Baum fest.",
                    "Junge Pandas warten oft",
                    "oben in einem Baum,",
                    "bis die Mutter gefressen hat.",
                    "",
                    "Pandas können auch schwimmen.",
                    "Im Jahr 2022 wurde in China",
                    "ein wilder Panda gefilmt.",
                    "Er schwamm in einem Fluss."
                ],
                kurz: [
                    "Pandas klettern gut.",
                    "Die Krallen halten sie am Baum.",
                    "Sie können auch schwimmen."
                ],
                sprechblase: { wer: "Lina", text: "Ein Panda im Wasser!" }
            },
            {
                ueberschrift: "Gern allein",
                bild: "Panda allein",
                bildtext: "Mit den Krallen macht der Panda Kratzspuren.",
                text: [
                    "Ein Panda lebt meistens allein.",
                    "Anderen Pandas",
                    "geht er aus dem Weg.",
                    "Mit Kratzspuren zeigt er:",
                    "Hier wohne ich!",
                    "",
                    "Er ist vor allem",
                    "am Abend und in der Nacht wach.",
                    "Pandas machen",
                    "viele verschiedene Laute."
                ],
                kurz: [
                    "Ein Panda lebt meistens allein.",
                    "Er macht Spuren mit den Krallen.",
                    "Sie sagen: Hier wohne ich!"
                ],
                sprechblase: { wer: "Kiko", text: "Hallo? Ist da jemand?" }
            },
            {
                ueberschrift: "Winzig klein",
                bild: "Pandababy",
                bildtext: "Ein Pandababy wiegt so viel wie eine Tafel Schokolade.",
                text: [
                    "Ein Pandababy ist",
                    "bei der Geburt",
                    "rosa, nackt und blind.",
                    "Es wiegt nur 100 Gramm.",
                    "Das ist so viel",
                    "wie eine Tafel Schokolade.",
                    "",
                    "Nach einem Jahr wiegt es",
                    "schon ungefähr 45 Kilo.",
                    "Das Junge bleibt mindestens",
                    "anderthalb Jahre bei der Mutter."
                ],
                kurz: [
                    "Ein Pandababy ist winzig.",
                    "Es ist rosa und blind.",
                    "Es wiegt nur 100 Gramm."
                ],
                sprechblase: { wer: "Ben", text: "So klein? Unglaublich!" }
            },
            {
                ueberschrift: "Pandas brauchen Schutz",
                bild: "Panda im Schutzwald",
                bildtext: "Menschen schützen die Wälder der Pandas.",
                foto: "panda",
                hastDuGewusst: [
                    "… dass es nur noch",
                    "ungefähr 1.800 wilde Pandas gibt?",
                    "Menschen schützen ihre Wälder.",
                    "Darum werden es",
                    "langsam wieder mehr."
                ],
                kurzGewusst: [
                    "… dass es wenige wilde Pandas gibt?",
                    "Menschen schützen ihre Wälder.",
                    "Darum werden es wieder mehr."
                ],
                sprechblase: { wer: "Lina", text: "Das ist eine gute Nachricht!" }
            }
        ],
        lesequiz: [
            { art: "satz", seite: 2, frage: "Der Panda frisst fast nur …", antworten: ["Bambus.","Fische.","Nudeln."], satz: "Der Panda frisst fast nur Bambus." },
            { seite: 3, frage: "Wozu braucht der Panda den Daumen?", antworten: ["Er hält den Bambus fest.","Er kratzt sich damit.","Er spielt damit Klavier."], satz: "Damit hält der Panda den Bambus fest." },
            { art: "stimmt", seite: 4, frage: "Pandas können schwimmen.", stimmt: true, satz: "Pandas können auch schwimmen." },
            { seite: 6, frage: "Wie viel wiegt ein Pandababy bei der Geburt?", antworten: ["100 Gramm","10 Kilo","so viel wie Papa"], satz: "Es wiegt nur 100 Gramm." },
            { seite: 5, frage: "Was sagen die Kratzspuren?", antworten: ["Hier wohne ich!","Hier gibt es Futter!","Hier ist die Toilette!"], satz: "Mit Kratzspuren zeigt er: Hier wohne ich!" },
            { seite: 2, frage: "Warum frisst der Panda so lange?", antworten: ["Bambus gibt nur wenig Kraft.","Er hat kleine Zähne.","Ihm ist langweilig."], satz: "Bambus gibt aber nur wenig Kraft." },
            { art: "reihenfolge", seite: 6, frage: "Wie wächst ein Panda auf?", antworten: ["Er ist rosa, nackt und blind.","Er wiegt schon 45 Kilo.","Er verlässt die Mutter."], satz: "Das Junge bleibt mindestens anderthalb Jahre bei der Mutter.", nurGanz: true },
            { art: "wer", seite: 1, frage: ["Ich bin ein Bär aus China.","Ich mag Bambus.","Wer bin ich?"], antworten: ["der Große Panda","der Eisbär","der Gummibär"], satz: "Der Große Panda lebt nur in China." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 6: Der Schneeaffe (Japan)
    {
        id: "schneeaffe",
        titel: "Der Schneeaffe",
        land: "Japan",
        bild: "Schneeaffe",
        seiten: [
            {
                ueberschrift: "Affen im Schnee",
                bild: "Schneeaffe",
                bildtext: "Der Schneeaffe hat ein rotes Gesicht.",
                text: [
                    "Der Japanmakak lebt in Japan.",
                    "Er wird auch",
                    "Schneeaffe genannt.",
                    "Man erkennt ihn",
                    "an seinem roten Gesicht.",
                    "",
                    "Kein anderer Affe",
                    "lebt so weit im Norden.",
                    "Er wohnt in den Wäldern.",
                    "Im Winter liegt dort viel Schnee.",
                    "Es wird bis zu",
                    "minus 20 Grad kalt."
                ],
                kurz: [
                    "Der Schneeaffe lebt in Japan.",
                    "Sein Gesicht ist rot.",
                    "Im Winter liegt dort viel Schnee.",
                    "Dann wird es sehr kalt."
                ],
                sprechblase: { wer: "Ben", text: "Brrr, ist das kalt hier!" }
            },
            {
                ueberschrift: "Ein Bad im heißen Wasser",
                bild: "Heiße Quelle",
                bildtext: "Die Schneeaffen wärmen sich im heißen Wasser.",
                text: [
                    "In Japan gibt es heiße Quellen.",
                    "Das Wasser kommt",
                    "warm aus der Erde.",
                    "Tief in der Erde ist es heiß.",
                    "Das wärmt das Wasser.",
                    "",
                    "Wenn es friert und schneit,",
                    "steigen manche Schneeaffen hinein.",
                    "Dort sitzen sie",
                    "oft stundenlang.",
                    "So bleiben sie schön warm."
                ],
                kurz: [
                    "Es gibt dort heiße Quellen.",
                    "Das Wasser kommt aus der Erde.",
                    "Manche Affen steigen hinein.",
                    "So wird ihnen wieder warm."
                ],
                sprechblase: { wer: "Kiko", text: "Platz da! Ich will auch rein!" }
            },
            {
                ueberschrift: "Viele Affen, eine Gruppe",
                bild: "Affengruppe",
                bildtext: "Schneeaffen leben in Gruppen.",
                text: [
                    "Schneeaffen leben in Gruppen.",
                    "Manchmal sind es",
                    "mehr als 20 Tiere.",
                    "Die Weibchen führen",
                    "die Gruppe an.",
                    "Sie bleiben immer",
                    "in ihrer Gruppe.",
                    "",
                    "Die Männchen ziehen",
                    "von Gruppe zu Gruppe."
                ],
                kurz: [
                    "Schneeaffen leben in Gruppen.",
                    "Die Weibchen führen die Gruppe an.",
                    "Sie bleiben immer zusammen.",
                    "Die Männchen ziehen weiter."
                ]
            },
            {
                ueberschrift: "Dick eingepackt",
                bild: "Dickes Fell",
                bildtext: "Das dichte Fell hält den Affen warm.",
                text: [
                    "Ein Schneeaffe wiegt",
                    "ungefähr zehn Kilo.",
                    "Sein Schwanz ist kurz.",
                    "Er wird 80 bis 95",
                    "Zentimeter groß.",
                    "",
                    "Sein Fell ist sehr dicht.",
                    "Es hält ihn",
                    "im kalten Winter warm."
                ],
                kurz: [
                    "Ihr Fell ist sehr dicht.",
                    "Es hält sie schön warm.",
                    "Ihr Schwanz ist kurz."
                ],
                sprechblase: { wer: "Lina", text: "Ich will auch so ein Fell!" }
            },
            {
                ueberschrift: "Was fressen Schneeaffen?",
                bild: "Baumrinde",
                bildtext: "Im Winter fressen Schneeaffen oft Baumrinde.",
                text: [
                    "Schneeaffen fressen Pflanzen,",
                    "Früchte, Nüsse und Insekten.",
                    "Sie sind Allesfresser.",
                    "",
                    "Im Winter finden sie",
                    "davon nur wenig.",
                    "Dann fressen sie",
                    "oft Baumrinde.",
                    "Davon werden sie",
                    "aber nicht richtig satt."
                ],
                kurz: [
                    "Sie fressen Früchte, Nüsse und Insekten.",
                    "Im Winter finden sie wenig.",
                    "Dann fressen sie oft Rinde."
                ]
            },
            {
                ueberschrift: "Affen beim Fischen",
                bild: "Affe fischt",
                bildtext: "Manche Schneeaffen fangen Fische.",
                foto: "schneeaffe",
                hastDuGewusst: [
                    "… dass Schneeaffen",
                    "Fische fangen?",
                    "Im Winter gehen manche an Flüsse,",
                    "die nicht zufrieren.",
                    "Dort fangen sie Fische",
                    "mit den Händen.",
                    "Das haben Forscher",
                    "im Jahr 2021 berichtet."
                ],
                kurzGewusst: [
                    "… dass manche Schneeaffen Fische fangen?",
                    "Sie fangen sie mit den Händen.",
                    "Das machen sie im Winter."
                ],
                sprechblase: { wer: "Ben", text: "Ganz ohne Angel!" }
            }
        ],
        lesequiz: [
            { art: "satz", seite: 1, frage: "Der Schneeaffe hat ein rotes …", antworten: ["Gesicht.","Fell.","Fahrrad."], satz: "Man erkennt ihn an seinem roten Gesicht." },
            { seite: 2, frage: "Was machen manche Schneeaffen, wenn es friert?", antworten: ["Sie baden in heißen Quellen.","Sie schlafen den ganzen Winter.","Sie kochen sich Tee."], satz: "Wenn es friert und schneit, steigen manche Schneeaffen hinein." },
            { seite: 3, frage: "Wer führt die Gruppe an?", antworten: ["die Weibchen","das stärkste Männchen","der Busfahrer"], satz: "Die Weibchen führen die Gruppe an." },
            { art: "stimmt", seite: 3, frage: "Die Männchen bleiben immer in ihrer Gruppe.", stimmt: false, satz: "Die Männchen ziehen von Gruppe zu Gruppe." },
            { seite: 5, frage: "Was fressen sie im Winter oft?", antworten: ["Rinde","Bananen","Schneebälle"], satz: "Dann fressen sie oft Baumrinde." },
            { seite: 6, frage: "Womit fangen Schneeaffen Fische?", antworten: ["mit den Händen","mit dem Schwanz","mit einer Angel"], satz: "Dort fangen sie Fische mit den Händen." },
            { art: "reihenfolge", seite: 2, frage: "Woher kommt das warme Wasser?", antworten: ["Tief in der Erde ist es heiß.","Das wärmt das Wasser.","Es kommt warm aus der Erde."], satz: "Das Wasser kommt warm aus der Erde.", nurGanz: true },
            { art: "wer", seite: 2, frage: ["Ich lebe in Japan","und mag ein heißes Bad.","Wer bin ich?"], antworten: ["der Schneeaffe","der Eisbär","das Badetuch"], satz: "So bleiben sie schön warm." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 7: Das Känguru (Australien)
    {
        id: "kaenguru",
        titel: "Das Känguru",
        land: "Australien",
        bild: "Känguru",
        seiten: [
            {
                ueberschrift: "Das größte Beuteltier",
                bild: "Känguru",
                bildtext: "Das Rote Riesenkänguru lebt in Australien.",
                text: [
                    "Das Rote Riesenkänguru",
                    "lebt in Australien.",
                    "Es ist das größte",
                    "Beuteltier der Welt.",
                    "",
                    "Die Männchen sind",
                    "viel größer als die Weibchen.",
                    "Sie haben rötliches Fell.",
                    "Kängurus leben dort,",
                    "wo es heiß und trocken ist."
                ],
                kurz: [
                    "Das Känguru lebt in Australien.",
                    "Dort ist es heiß und trocken.",
                    "Es ist ein Beuteltier.",
                    "Die Männchen sind sehr groß."
                ],
                sprechblase: { wer: "Lina", text: "Hallo, Känguru!" }
            },
            {
                ueberschrift: "Weit und hoch",
                bild: "Sprung",
                bildtext: "Ein Känguru springt mehr als acht Meter weit.",
                text: [
                    "Ein Känguru läuft nicht.",
                    "Es hüpft.",
                    "Dafür hat es",
                    "sehr starke Hinterbeine.",
                    "Mit einem Sprung kommt es",
                    "mehr als acht Meter weit.",
                    "Es springt auch höher,",
                    "als ein Mensch groß ist.",
                    "",
                    "Rückwärts gehen",
                    "kann es nicht."
                ],
                kurz: [
                    "Ein Känguru läuft nicht.",
                    "Es hüpft.",
                    "Seine Beine sind sehr stark.",
                    "Es springt acht Meter weit.",
                    "Rückwärts gehen kann es nicht."
                ],
                sprechblase: { wer: "Ben", text: "Hüpf, hüpf! Ich komme nicht mit!" }
            },
            {
                ueberschrift: "Ein Schwanz wie ein Bein",
                bild: "Känguru steht",
                bildtext: "Der Schwanz stützt das Känguru.",
                text: [
                    "Der Schwanz ist",
                    "lang und stark.",
                    "Beim Springen hält er",
                    "das Känguru im Gleichgewicht.",
                    "",
                    "Beim Stehen stützt sich",
                    "das Känguru darauf.",
                    "Dann ist der Schwanz",
                    "wie ein fünftes Bein."
                ],
                kurz: [
                    "Der Schwanz ist lang und stark.",
                    "Er hilft beim Springen.",
                    "Beim Stehen stützt er das Känguru."
                ]
            },
            {
                ueberschrift: "Das Baby im Beutel",
                bild: "Beutel",
                bildtext: "Das Junge schaut aus dem Beutel.",
                text: [
                    "Nur die Weibchen",
                    "haben einen Beutel.",
                    "Ein Kängurubaby ist",
                    "bei der Geburt so klein",
                    "wie ein Gummibärchen.",
                    "Im Beutel wächst es heran.",
                    "",
                    "Nach ungefähr einem halben Jahr",
                    "kommt es zum ersten Mal heraus.",
                    "Mit acht Monaten ist es",
                    "zu groß für den Beutel."
                ],
                kurz: [
                    "Nur die Weibchen haben einen Beutel.",
                    "Ein Kängurubaby ist winzig klein.",
                    "Im Beutel wächst es heran."
                ],
                sprechblase: { wer: "Lina", text: "Guck mal, da schaut es raus!" }
            },
            {
                ueberschrift: "Ruhe am Tag",
                bild: "Schatten",
                bildtext: "Am Tag ruhen Kängurus im Schatten.",
                text: [
                    "Am Tag ist es sehr heiß.",
                    "Dann suchen Kängurus Schatten.",
                    "Erst am Abend",
                    "und in der Nacht",
                    "werden sie munter.",
                    "Dann fressen sie",
                    "Gras und Blätter.",
                    "",
                    "Manchmal kämpfen zwei Männchen.",
                    "Sie boxen und treten.",
                    "So zeigen sie,",
                    "wer der Stärkste ist."
                ],
                kurz: [
                    "Am Tag ist es heiß.",
                    "Dann liegen Kängurus im Schatten.",
                    "Am Abend fressen sie Gras."
                ],
                sprechblase: { wer: "Kiko", text: "Ich boxe lieber nicht mit!" }
            },
            {
                ueberschrift: "Ganz schön schnell",
                bild: "Känguru schnell",
                bildtext: "Kängurus können sehr schnell hüpfen.",
                foto: "kaenguru",
                hastDuGewusst: [
                    "… dass ein Känguru",
                    "sehr schnell sein kann?",
                    "Es schafft mehr als",
                    "50 Kilometer in einer Stunde.",
                    "So schnell fährt",
                    "ein Auto in der Stadt."
                ],
                kurzGewusst: [
                    "… dass ein Känguru schnell ist?",
                    "So schnell fährt auch ein Auto!",
                    "Natürlich nur in der Stadt."
                ]
            }
        ],
        lesequiz: [
            { art: "stimmt", seite: 2, frage: "Ein Känguru kann gut rückwärts gehen.", stimmt: false, satz: "Rückwärts gehen kann es nicht." },
            { seite: 4, frage: "Wie groß ist ein Kängurubaby bei der Geburt?", antworten: ["wie ein Gummibärchen","wie eine Katze","wie ein Kühlschrank"], satz: "Ein Kängurubaby ist bei der Geburt so klein wie ein Gummibärchen.", nurGanz: true },
            { seite: 4, frage: "Wer hat einen Beutel?", antworten: ["nur die Weibchen","nur die Männchen","der Briefträger"], satz: "Nur die Weibchen haben einen Beutel." },
            { art: "satz", seite: 3, frage: "Beim Stehen stützt sich das Känguru auf den …", antworten: ["Schwanz.","Kopf.","Einkaufswagen."], satz: "Beim Stehen stützt sich das Känguru darauf." },
            { seite: 5, frage: "Was machen Kängurus am heißen Tag?", antworten: ["Sie ruhen im Schatten.","Sie springen um die Wette.","Sie kaufen ein Eis."], satz: "Dann suchen Kängurus Schatten." },
            { art: "reihenfolge", seite: 4, frage: "Wie wächst ein Känguru auf?", antworten: ["Das Baby ist winzig klein.","Es wächst im Beutel heran.","Es ist zu groß für den Beutel."], satz: "Im Beutel wächst es heran.", nurGanz: true },
            { seite: 5, frage: "Warum boxen zwei Männchen?", antworten: ["Sie zeigen, wer der Stärkste ist.","Sie suchen nach Futter.","Sie wollen ins Fernsehen."], satz: "So zeigen sie, wer der Stärkste ist.", nurGanz: true },
            { art: "wer", seite: 2, frage: ["Ich hüpfe weit","und lebe in Australien.","Wer bin ich?"], antworten: ["das Känguru","der Frosch","der Gummiball"], satz: "Mit einem Sprung kommt es mehr als acht Meter weit." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 8: Der Kiwi (Neuseeland)
    {
        id: "kiwi",
        titel: "Der Kiwi",
        land: "Neuseeland",
        bild: "Kiwi",
        seiten: [
            {
                ueberschrift: "Ein Vogel, der nicht fliegt",
                bild: "Kiwi am Tag",
                bildtext: "Der Kiwi hat einen langen Schnabel.",
                text: [
                    "Der Kiwi lebt",
                    "nur in Neuseeland.",
                    "Er ist ein Vogel.",
                    "Fliegen kann er aber nicht.",
                    "",
                    "Seine Flügel sind nur",
                    "fünf Zentimeter lang.",
                    "Man sieht sie kaum.",
                    "Sie stecken unter den Federn.",
                    "Die Weibchen sind größer",
                    "als die Männchen."
                ],
                kurz: [
                    "Der Kiwi ist ein Vogel.",
                    "Er kann aber nicht fliegen.",
                    "Seine Flügel sind winzig.",
                    "Er lebt nur in Neuseeland."
                ],
                sprechblase: { wer: "Kiko", text: "Nicht fliegen? Du Armer!" }
            },
            {
                ueberschrift: "Federn wie Fell",
                bild: "Kiwifedern",
                bildtext: "Die Federn sind weich wie Fell.",
                text: [
                    "Die Federn fühlen sich an",
                    "wie weiches Fell.",
                    "",
                    "Früher gab es in Neuseeland",
                    "keine Raubtiere am Boden.",
                    "Der Kiwi musste",
                    "nicht wegfliegen."
                ],
                kurz: [
                    "Die Federn sind weich.",
                    "Sie fühlen sich an wie Fell.",
                    "Früher gab es dort keine Raubtiere.",
                    "Der Kiwi musste nicht wegfliegen."
                ]
            },
            {
                ueberschrift: "Die Nase am Schnabel",
                bild: "Kiwi sucht",
                bildtext: "Der Kiwi sucht Würmer in der Erde.",
                text: [
                    "Der Schnabel ist",
                    "lang und dünn.",
                    "Ganz vorne sitzen",
                    "die Nasenlöcher.",
                    "Das gibt es",
                    "bei keinem anderen Vogel.",
                    "",
                    "Der Kiwi riecht sehr gut.",
                    "Er steckt den Schnabel",
                    "in die Erde",
                    "und findet so Würmer.",
                    "Dabei schnauft er laut."
                ],
                kurz: [
                    "Der Schnabel ist lang und dünn.",
                    "Ganz vorne ist die Nase.",
                    "Damit riecht er die Würmer."
                ],
                sprechblase: { wer: "Ben", text: "Hatschi! Erde in der Nase!" }
            },
            {
                ueberschrift: "Wach in der Nacht",
                bild: "Kiwi",
                bildtext: "In der Nacht sucht der Kiwi Futter.",
                text: [
                    "Am Tag schläft der Kiwi.",
                    "In der Nacht sucht er Futter.",
                    "Er frisst Würmer,",
                    "Insekten und Beeren.",
                    "",
                    "Sehen kann er nicht gut.",
                    "Seine Augen sind sehr klein.",
                    "Dafür hat er feine Tasthaare",
                    "am Schnabel."
                ],
                kurz: [
                    "Am Tag schläft der Kiwi.",
                    "In der Nacht sucht er Futter.",
                    "Seine Augen sind sehr klein."
                ]
            },
            {
                ueberschrift: "Ein riesiges Ei",
                bild: "Kiwi-Ei",
                bildtext: "Das Ei des Kiwis ist sehr groß.",
                text: [
                    "Das Ei des Kiwis",
                    "ist sehr groß.",
                    "Es wiegt bis zu 450 Gramm.",
                    "Das ist ungefähr so viel",
                    "wie acht Hühnereier.",
                    "Vorher frisst das Weibchen",
                    "dreimal so viel wie sonst.",
                    "",
                    "Meistens brütet das Männchen.",
                    "Es sitzt mehr als zwei Monate",
                    "auf dem Ei."
                ],
                kurz: [
                    "Das Ei ist sehr groß.",
                    "Meistens brütet das Männchen.",
                    "Es sitzt lange auf dem Ei."
                ],
                sprechblase: { wer: "Lina", text: "So ein großes Ei!" }
            },
            {
                ueberschrift: "Der Kiwi braucht Schutz",
                bild: "Kiwi im Gras",
                bildtext: "Der Kiwi wird streng geschützt.",
                foto: "kiwi",
                hastDuGewusst: [
                    "… dass Hunde und Katzen",
                    "für den Kiwi gefährlich sind?",
                    "Menschen haben sie",
                    "nach Neuseeland mitgebracht.",
                    "Darum wird der Kiwi",
                    "streng geschützt."
                ],
                kurzGewusst: [
                    "… dass Hunde für Kiwis gefährlich sind?",
                    "Auch Katzen sind gefährlich.",
                    "Darum wird der Kiwi geschützt."
                ]
            }
        ],
        lesequiz: [
            { seite: 3, frage: "Wo ist die Nase des Kiwis?", antworten: ["ganz vorne am Schnabel","oben am Kopf","in der Hosentasche"], satz: "Ganz vorne sitzen die Nasenlöcher." },
            { art: "stimmt", seite: 1, frage: "Der Kiwi kann gut fliegen.", stimmt: false, satz: "Fliegen kann er aber nicht." },
            { seite: 5, frage: "Wer brütet meistens?", antworten: ["das Männchen","das Weibchen","die Oma"], satz: "Meistens brütet das Männchen." },
            { art: "satz", seite: 2, frage: "Die Federn fühlen sich an wie …", antworten: ["Fell.","Holz.","Pudding."], satz: "Die Federn fühlen sich an wie weiches Fell." },
            { seite: 4, frage: "Wann sucht der Kiwi Futter?", antworten: ["in der Nacht","am Mittag","nur am Geburtstag"], satz: "In der Nacht sucht er Futter." },
            { art: "reihenfolge", seite: 3, frage: "Wie findet der Kiwi einen Wurm?", antworten: ["Er riecht den Wurm.","Er steckt den Schnabel in die Erde.","Er frisst den Wurm."], satz: "Er steckt den Schnabel in die Erde und findet so Würmer.", nurGanz: true },
            { seite: 5, frage: "Wie schwer ist das Ei?", antworten: ["wie acht Hühnereier","wie ein Hühnerei","wie ein Auto"], satz: "Das ist ungefähr so viel wie acht Hühnereier.", nurGanz: true },
            { art: "wer", seite: 1, frage: ["Ich bin ein Vogel,","aber fliegen kann ich nicht.","Ich lebe in Neuseeland.","Wer bin ich?"], antworten: ["der Kiwi","der Tukan","die Banane"], satz: "Der Kiwi lebt nur in Neuseeland." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 9: Der Tukan (Brasilien)
    {
        id: "tukan",
        titel: "Der Tukan",
        land: "Brasilien",
        bild: "Tukan",
        seiten: [
            {
                ueberschrift: "Ein Vogel mit Riesenschnabel",
                bild: "Tukan",
                bildtext: "Der Riesentukan hat einen bunten Schnabel.",
                text: [
                    "Der Riesentukan lebt in Südamerika,",
                    "zum Beispiel in Brasilien.",
                    "Er ist der größte Tukan.",
                    "",
                    "Sein Körper ist schwarz.",
                    "Die Kehle ist weiß.",
                    "Am meisten fällt sein Schnabel auf.",
                    "Er ist orange",
                    "und fast 20 Zentimeter lang."
                ],
                kurz: [
                    "Der Tukan hat einen großen Schnabel.",
                    "Der Schnabel ist orange.",
                    "Sein Körper ist schwarz.",
                    "Er lebt in Brasilien."
                ],
                sprechblase: { wer: "Kiko", text: "Mein Schnabel ist kleiner. Na und?" }
            },
            {
                ueberschrift: "Leicht wie ein Schwamm",
                bild: "Schnabel",
                bildtext: "Innen ist der Schnabel fast hohl.",
                text: [
                    "Der Schnabel sieht schwer aus.",
                    "Er ist aber ganz leicht.",
                    "Innen ist er fast hohl.",
                    "Dort sieht er aus",
                    "wie ein harter Schwamm.",
                    "",
                    "Außen ist der Schnabel aus Horn.",
                    "Daraus sind auch",
                    "deine Fingernägel."
                ],
                kurz: [
                    "Der Schnabel ist ganz leicht.",
                    "Innen ist er fast hohl.",
                    "Außen ist er aus Horn."
                ],
                sprechblase: { wer: "Ben", text: "So groß und doch so leicht!" }
            },
            {
                ueberschrift: "Was frisst der Tukan?",
                bild: "Früchte",
                bildtext: "Mit dem Schnabel pflückt der Tukan Früchte.",
                text: [
                    "Der Tukan frisst vor allem Früchte.",
                    "Mit dem langen Schnabel",
                    "kommt er auch an Früchte",
                    "auf ganz dünnen Ästen.",
                    "",
                    "Manchmal frisst er auch",
                    "Insekten, Eidechsen",
                    "oder die Eier anderer Vögel.",
                    "",
                    "Seine Zunge ist lang und dünn.",
                    "Vorne sieht sie aus wie ein Pinsel."
                ],
                kurz: [
                    "Der Tukan frisst gern Früchte.",
                    "Sein Schnabel ist sehr lang.",
                    "So kommt er an dünne Äste."
                ],
                sprechblase: { wer: "Lina", text: "Eine Zunge wie ein Pinsel!" }
            },
            {
                ueberschrift: "Hüpfen statt fliegen",
                bild: "Hüpfen",
                bildtext: "Der Tukan hüpft von Ast zu Ast.",
                text: [
                    "Der Tukan kann nicht gut fliegen.",
                    "Seine Flügel sind klein.",
                    "Im Wald ist das nicht schlimm:",
                    "Der Tukan hüpft einfach",
                    "von Ast zu Ast.",
                    "",
                    "Oft hüpfen mehrere Tukane",
                    "zusammen durch die Bäume.",
                    "Sie suchen in kleinen Gruppen",
                    "nach Futter.",
                    "Dabei rufen sie tief und laut.",
                    "Das klingt fast wie ein Frosch."
                ],
                kurz: [
                    "Der Tukan fliegt nicht gut.",
                    "Er hüpft von Ast zu Ast.",
                    "Er ruft fast wie ein Frosch."
                ],
                sprechblase: { wer: "Kiko", text: "Quak? Das will ich hören!" }
            },
            {
                ueberschrift: "Gute Nacht im Baum",
                bild: "Baumhöhle",
                bildtext: "Tukane schlafen in Baumhöhlen.",
                text: [
                    "Zum Schlafen sucht sich der Tukan",
                    "eine Höhle in einem Baum.",
                    "Er legt den Schnabel auf den Rücken",
                    "und klappt den Schwanz über den Kopf.",
                    "Dann sieht er aus",
                    "wie eine Kugel aus Federn.",
                    "",
                    "Auch die Eier liegen in einer Baumhöhle.",
                    "Das Weibchen legt zwei bis vier Eier.",
                    "Mutter und Vater brüten beide.",
                    "Nach ungefähr 18 Tagen",
                    "schlüpfen die Küken."
                ],
                kurz: [
                    "Zum Schlafen braucht er eine Höhle.",
                    "Die Höhle ist in einem Baum.",
                    "Dort liegen auch die Eier."
                ],
                sprechblase: { wer: "Lina", text: "Psst, der Tukan schläft!" }
            },
            {
                ueberschrift: "Ein Schnabel gegen die Hitze",
                bild: "Wärme",
                bildtext: "Über den Schnabel gibt der Tukan Wärme ab.",
                foto: "tukan",
                hastDuGewusst: [
                    "… dass der Schnabel den Tukan kühlt?",
                    "Ist dem Vogel zu warm,",
                    "fließt mehr Blut in den Schnabel.",
                    "Dort geht die Wärme in die Luft.",
                    "Forscher haben das",
                    "mit einer Wärmebildkamera gefilmt."
                ],
                kurzGewusst: [
                    "… dass der Schnabel den Tukan kühlt?",
                    "Warmes Blut fließt in den Schnabel.",
                    "Dort kühlt es ab."
                ],
                sprechblase: { wer: "Ben", text: "Das ist ja praktisch!" }
            }
        ],
        lesequiz: [
            { art: "satz", seite: 2, frage: ["Der Schnabel sieht schwer aus.","Er ist aber ganz …"], antworten: ["leicht.","weich.","salzig."], satz: "Er ist aber ganz leicht." },
            { seite: 2, frage: "Woraus ist der Schnabel außen?", antworten: ["aus Horn","aus Holz","aus Schokolade"], satz: "Außen ist der Schnabel aus Horn." },
            { seite: 3, frage: "Was frisst der Tukan vor allem?", antworten: ["Früchte","Fische","Pizza"], satz: "Der Tukan frisst vor allem Früchte." },
            { art: "stimmt", seite: 4, frage: "Der Tukan kann sehr gut fliegen.", stimmt: false, satz: "Der Tukan kann nicht gut fliegen." },
            { seite: 5, frage: "Wo schläft der Tukan?", antworten: ["in einer Höhle im Baum","auf dem Boden","im Bett von Ben"], satz: "Zum Schlafen sucht sich der Tukan eine Höhle in einem Baum." },
            { art: "reihenfolge", seite: 5, frage: "Wie geht der Tukan schlafen?", antworten: ["Er sucht eine Höhle.","Er legt den Schnabel auf den Rücken.","Er klappt den Schwanz über den Kopf."], satz: "Er legt den Schnabel auf den Rücken und klappt den Schwanz über den Kopf.", nurGanz: true },
            { seite: 6, frage: "Wozu ist der Schnabel auch gut?", antworten: ["Er kühlt den Tukan.","Er wärmt die Eier.","Er macht Musik."], satz: "Ist dem Vogel zu warm, fließt mehr Blut in den Schnabel." },
            { art: "wer", seite: 3, frage: ["Ich mag Früchte","und habe einen riesigen Schnabel.","Wer bin ich?"], antworten: ["der Tukan","der Specht","die Zange"], satz: "Mit dem langen Schnabel kommt er auch an Früchte auf ganz dünnen Ästen." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 10: Das Faultier (Peru)
    {
        id: "faultier",
        titel: "Das Faultier",
        land: "Peru",
        bild: "Faultier",
        seiten: [
            {
                ueberschrift: "Kopfüber im Regenwald",
                bild: "Faultier",
                bildtext: "Das Faultier hängt kopfüber am Ast.",
                text: [
                    "Das Faultier lebt im Regenwald",
                    "von Mittelamerika",
                    "und Südamerika.",
                    "",
                    "Fast immer hängt es",
                    "kopfüber an einem Ast.",
                    "So frisst es.",
                    "So schläft es.",
                    "Seine langen Krallen",
                    "halten es fest.",
                    "Sie sind gebogen",
                    "und bis zu zehn Zentimeter lang."
                ],
                kurz: [
                    "Das Faultier lebt im Regenwald.",
                    "Es hängt fast immer am Ast.",
                    "Der Kopf ist dabei unten."
                ],
                sprechblase: { wer: "Ben", text: "Hallo? Schläfst du?" }
            },
            {
                ueberschrift: "Langsam, langsam",
                bild: "Faultier klettert",
                bildtext: "Kein anderes Säugetier ist so langsam.",
                text: [
                    "Kein anderes Säugetier",
                    "ist so langsam.",
                    "In einer Minute kommt es",
                    "nur ungefähr zwei Meter weit.",
                    "Für 100 Meter braucht es",
                    "fast eine Stunde.",
                    "",
                    "Warum ist das so?",
                    "Faultiere fressen Blätter.",
                    "Blätter geben nur wenig Kraft.",
                    "Darum spart das Faultier Kraft",
                    "und bewegt sich langsam."
                ],
                kurz: [
                    "Das Faultier ist sehr langsam.",
                    "Für 100 Meter braucht es lange.",
                    "Fast eine ganze Stunde!"
                ],
                sprechblase: { wer: "Lina", text: "Bist du heute noch da?" }
            },
            {
                ueberschrift: "Blätter zum Frühstück",
                bild: "Faultier frisst",
                bildtext: "Das Faultier frisst vor allem Blätter.",
                text: [
                    "Das Faultier frisst",
                    "vor allem Blätter.",
                    "Es hat ein paar Lieblingsbäume.",
                    "Bis ein Blatt verdaut ist,",
                    "dauert es mindestens",
                    "eine Woche.",
                    "",
                    "Ungefähr einmal in der Woche",
                    "klettert das Faultier",
                    "nach unten.",
                    "Am Boden macht es",
                    "sein Geschäft."
                ],
                kurz: [
                    "Es frisst vor allem Blätter.",
                    "Nur selten klettert es nach unten.",
                    "Dort macht es sein Geschäft."
                ],
                sprechblase: { wer: "Kiko", text: "Nur einmal in der Woche?" }
            },
            {
                ueberschrift: "Grün im Fell",
                bild: "Grünes Fell",
                bildtext: "Algen färben das Fell ein wenig grün.",
                text: [
                    "Im Fell wachsen",
                    "winzige Algen.",
                    "Sie färben das Fell",
                    "ein wenig grün.",
                    "So ist das Faultier",
                    "gut getarnt.",
                    "Zwischen den Blättern",
                    "sieht man es kaum.",
                    "",
                    "Im Fell wohnen",
                    "auch kleine Motten."
                ],
                kurz: [
                    "In seinem Fell wachsen Algen.",
                    "Davon wird das Fell etwas grün.",
                    "So sieht man es kaum."
                ]
            },
            {
                ueberschrift: "Schlafen und schwimmen",
                bild: "Faultier schwimmt",
                bildtext: "Faultiere können gut schwimmen.",
                text: [
                    "Früher dachte man:",
                    "Faultiere schlafen",
                    "fast den ganzen Tag.",
                    "Forscher haben",
                    "wilde Faultiere beobachtet.",
                    "Sie schlafen nur",
                    "acht bis zehn Stunden am Tag.",
                    "",
                    "Faultiere können",
                    "gut schwimmen.",
                    "Dabei paddeln sie",
                    "mit den Armen."
                ],
                kurz: [
                    "Faultiere schlafen ungefähr zehn Stunden.",
                    "Sie können auch gut schwimmen.",
                    "Dabei paddeln sie mit den Armen."
                ],
                sprechblase: { wer: "Lina", text: "Es schwimmt ja! Toll!" }
            },
            {
                ueberschrift: "Ein Kopf, der sich weit dreht",
                bild: "Faultier dreht den Kopf",
                bildtext: "Das Faultier kann den Kopf sehr weit drehen.",
                foto: "faultier",
                hastDuGewusst: [
                    "… dass ein Faultier",
                    "seinen Kopf",
                    "sehr weit drehen kann?",
                    "Viel weiter als du!",
                    "Dafür hat es",
                    "extra Knochen im Hals."
                ],
                kurzGewusst: [
                    "… dass es den Kopf weit dreht?",
                    "Viel weiter als du!",
                    "Es hat mehr Knochen im Hals."
                ]
            }
        ],
        lesequiz: [
            { seite: 1, frage: "Wie hängt das Faultier am Ast?", antworten: ["mit dem Kopf nach unten","auf einem Bein","an den Ohren"], satz: "Fast immer hängt es kopfüber an einem Ast." },
            { art: "satz", seite: 2, frage: "Für 100 Meter braucht das Faultier fast eine …", antworten: ["Stunde.","Minute.","Rakete."], satz: "Für 100 Meter braucht es fast eine Stunde." },
            { seite: 4, frage: "Was wächst im Fell?", antworten: ["winzige Algen","kurzes Gras","rote Erdbeeren"], satz: "Im Fell wachsen winzige Algen." },
            { seite: 3, frage: "Was macht das Faultier am Boden?", antworten: ["sein Geschäft","ein Nest","einen Handstand"], satz: "Am Boden macht es sein Geschäft." },
            { art: "stimmt", seite: 5, frage: "Faultiere können gut schwimmen.", stimmt: true, satz: "Faultiere können gut schwimmen." },
            { seite: 2, frage: "Warum ist das Faultier so langsam?", antworten: ["Es spart Kraft.","Es hat kurze Beine.","Es hat sich verlaufen."], satz: "Darum spart das Faultier Kraft und bewegt sich langsam.", nurGanz: true },
            { art: "reihenfolge", seite: 3, frage: "Was passiert mit einem Blatt?", antworten: ["Das Faultier frisst das Blatt.","Das Blatt wird lange verdaut.","Das Faultier klettert zum Boden."], satz: "Bis ein Blatt verdaut ist, dauert es mindestens eine Woche.", nurGanz: true },
            { art: "wer", seite: 4, frage: ["Ich bin sehr langsam","und ein wenig grün.","Wer bin ich?"], antworten: ["das Faultier","die Schildkröte","der Salat"], satz: "Sie färben das Fell ein wenig grün." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 11: Der Biber (Kanada)
    {
        id: "biber",
        titel: "Der Biber",
        land: "Kanada",
        bild: "Biber",
        seiten: [
            {
                ueberschrift: "Der Baumeister am Wasser",
                bild: "Biber",
                bildtext: "Der Biber hat einen flachen Schwanz.",
                text: [
                    "Biber leben am Wasser.",
                    "Es gibt sie in Kanada",
                    "und auch in Deutschland.",
                    "",
                    "Der Biber ist ein Nagetier,",
                    "so wie die Maus.",
                    "Aber er ist viel größer.",
                    "Er ist das zweitgrößte",
                    "Nagetier der Welt.",
                    "Ein Biber wird",
                    "bis zu 30 Kilo schwer."
                ],
                kurz: [
                    "Der Biber lebt am Wasser.",
                    "Er ist ein Nagetier.",
                    "Die Maus ist auch ein Nagetier.",
                    "Der Biber ist aber viel größer."
                ],
                sprechblase: { wer: "Lina", text: "Guten Tag, Herr Biber!" }
            },
            {
                ueberschrift: "Zähne wie Werkzeuge",
                bild: "Biberzähne",
                bildtext: "Mit den Zähnen nagt der Biber Holz.",
                text: [
                    "Die Zähne des Bibers",
                    "sind orange.",
                    "Darin steckt Eisen.",
                    "Das macht sie besonders hart.",
                    "",
                    "Damit nagt der Biber Holz.",
                    "Er fällt sogar",
                    "dicke Bäume."
                ],
                kurz: [
                    "Seine Zähne sind orange.",
                    "Sie sind sehr hart.",
                    "Damit nagt er Holz.",
                    "Er fällt sogar dicke Bäume."
                ],
                sprechblase: { wer: "Ben", text: "Achtung, Baum fällt!" }
            },
            {
                ueberschrift: "Ein Damm im Fluss",
                bild: "Damm",
                bildtext: "Der Damm staut das Wasser.",
                text: [
                    "Der Biber baut einen Damm.",
                    "Der Damm staut das Wasser.",
                    "So entsteht ein Teich.",
                    "In Kanada sind viele Dämme",
                    "10 bis 100 Meter lang.",
                    "",
                    "Im Teich finden auch",
                    "andere Tiere ein Zuhause.",
                    "Dort leben Fische und Frösche.",
                    "Enten schwimmen auf dem Wasser."
                ],
                kurz: [
                    "Der Biber baut einen Damm.",
                    "Das Wasser staut sich.",
                    "So entsteht ein Teich.",
                    "Dort leben auch andere Tiere."
                ],
                sprechblase: { wer: "Kiko", text: "Ein Teich für alle!" }
            },
            {
                ueberschrift: "Die Biberburg",
                bild: "Biberburg",
                bildtext: "Der Eingang der Burg liegt unter Wasser.",
                text: [
                    "Der Biber wohnt in einer Burg.",
                    "Sie ist aus Ästen,",
                    "Zweigen und Schlamm.",
                    "Der Eingang liegt",
                    "unter Wasser.",
                    "So kommen Feinde",
                    "nicht hinein.",
                    "",
                    "Innen ist es trocken.",
                    "Dort schläft",
                    "die Biberfamilie."
                ],
                kurz: [
                    "Er wohnt in einer Burg.",
                    "Der Eingang ist unter Wasser.",
                    "Innen ist es aber trocken."
                ],
                sprechblase: { wer: "Lina", text: "Eine Burg mit Geheimgang!" }
            },
            {
                ueberschrift: "Im Wasser zu Hause",
                bild: "Biber schwimmt",
                bildtext: "Der Schwanz ist Motor und Ruder zugleich.",
                text: [
                    "Der Biber schwimmt sehr gut.",
                    "An den Hinterpfoten",
                    "hat er Schwimmhäute.",
                    "Sein flacher Schwanz",
                    "ist Motor und Ruder zugleich.",
                    "",
                    "Unter Wasser hält er",
                    "bis zu 15 Minuten",
                    "die Luft an.",
                    "Sein dichtes Fell",
                    "lässt kein Wasser durch."
                ],
                kurz: [
                    "Der Biber schwimmt sehr gut.",
                    "Sein Schwanz hilft ihm dabei.",
                    "Er kann lange tauchen."
                ],
                sprechblase: { wer: "Kiko", text: "Ich bleibe lieber trocken!" }
            },
            {
                ueberschrift: "Familie Biber",
                bild: "Biberfamilie",
                bildtext: "Die Jungen bleiben zwei Jahre bei den Eltern.",
                foto: "biber",
                text: [
                    "Biber fressen nur Pflanzen.",
                    "Im Winter fressen sie",
                    "vor allem Rinde.",
                    "",
                    "Bibereltern bleiben",
                    "ein Leben lang zusammen.",
                    "Die Jungen wohnen",
                    "zwei Jahre bei den Eltern.",
                    "Meistens bekommen sie",
                    "zwei oder drei Junge."
                ],
                hastDuGewusst: [
                    "… dass der längste Biberdamm",
                    "850 Meter lang ist?",
                    "Er steht in Kanada.",
                    "Er wurde 2007 entdeckt."
                ],
                kurz: [
                    "Biber fressen nur Pflanzen.",
                    "Die Eltern bleiben immer zusammen.",
                    "Die Jungen wohnen bei ihnen."
                ]
            }
        ],
        lesequiz: [
            { seite: 4, frage: "Wo ist der Eingang der Biberburg?", antworten: ["unter Wasser","oben im Dach","neben der Klingel"], satz: "Der Eingang liegt unter Wasser." },
            { seite: 2, frage: "Welche Farbe haben die Zähne des Bibers?", antworten: ["orange","schwarz","lila mit Punkten"], satz: "Die Zähne des Bibers sind orange." },
            { art: "reihenfolge", seite: 3, frage: "Wie entsteht ein Teich?", antworten: ["Der Biber baut einen Damm.","Das Wasser staut sich.","Ein Teich entsteht."], satz: "Der Damm staut das Wasser." },
            { art: "stimmt", seite: 6, frage: "Biber fressen gern Fische.", stimmt: false, satz: "Biber fressen nur Pflanzen." },
            { art: "satz", seite: 5, frage: "Mit dem flachen Schwanz kann der Biber gut …", antworten: ["schwimmen.","fliegen.","telefonieren."], satz: "Sein flacher Schwanz ist Motor und Ruder zugleich." },
            { seite: 5, frage: "Wie lange hält der Biber die Luft an?", antworten: ["bis zu 15 Minuten","bis zu 15 Stunden","bis zum Wochenende"], satz: "Unter Wasser hält er bis zu 15 Minuten die Luft an.", nurGanz: true },
            { seite: 2, frage: "Warum sind die Zähne so hart?", antworten: ["Darin steckt Eisen.","Sie sind aus Stein.","Er putzt sie mit Kleber."], satz: "Darin steckt Eisen.", nurGanz: true },
            { art: "wer", seite: 4, frage: ["Ich baue Dämme","und wohne in einer Burg.","Wer bin ich?"], antworten: ["der Biber","die Maus","der Ritter"], satz: "Der Biber wohnt in einer Burg." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 12: Der Eisbär (Grönland)
    {
        id: "eisbaer",
        titel: "Der Eisbär",
        land: "Grönland",
        bild: "Eisbär",
        seiten: [
            {
                ueberschrift: "Der Bär vom Nordpol",
                bild: "Eisbär",
                bildtext: "Der Eisbär lebt auf dem Eis.",
                text: [
                    "Der Eisbär lebt in der Arktis.",
                    "Das ist das Gebiet",
                    "rund um den Nordpol.",
                    "Dort gibt es",
                    "viel Eis und Schnee.",
                    "",
                    "Der Eisbär gehört zu den",
                    "größten Bären der Welt.",
                    "Ein Männchen wiegt",
                    "400 bis 600 Kilo."
                ],
                kurz: [
                    "Der Eisbär lebt im Eis.",
                    "Es ist dort sehr kalt.",
                    "Er ist ein riesiger Bär."
                ],
                sprechblase: { wer: "Ben", text: "Hallo, großer Bär!" }
            },
            {
                ueberschrift: "Warm eingepackt",
                bild: "Eisbärfell",
                bildtext: "Unter dem Fell ist die Haut schwarz.",
                text: [
                    "Das Fell sieht weiß aus.",
                    "Die Haare sind aber",
                    "durchsichtig und innen hohl.",
                    "Die Haut darunter ist schwarz.",
                    "",
                    "Unter der Haut liegt",
                    "eine dicke Schicht Fett.",
                    "Sie ist bis zu",
                    "zehn Zentimeter dick.",
                    "So friert der Eisbär nicht."
                ],
                kurz: [
                    "Sein Fell sieht weiß aus.",
                    "Die Haut darunter ist schwarz.",
                    "Er hat viel Fett.",
                    "So friert er nicht."
                ],
                sprechblase: { wer: "Kiko", text: "Ich brauche einen Schal!" }
            },
            {
                ueberschrift: "Warten am Eisloch",
                bild: "Eisloch",
                bildtext: "Der Eisbär wartet auf eine Robbe.",
                text: [
                    "Eisbären fressen",
                    "vor allem Robben.",
                    "Robben müssen",
                    "zum Atmen auftauchen.",
                    "",
                    "Der Eisbär wartet",
                    "an einem Loch im Eis.",
                    "Manchmal wartet er stundenlang.",
                    "Taucht eine Robbe auf,",
                    "packt er zu.",
                    "Eine Robbe riecht er",
                    "schon von weitem."
                ],
                kurz: [
                    "Er frisst vor allem Robben.",
                    "Robben müssen zum Atmen auftauchen.",
                    "Er wartet an einem Eisloch.",
                    "Dann packt er zu."
                ]
            },
            {
                ueberschrift: "Große Tatzen",
                bild: "Eisbär schwimmt",
                bildtext: "Der Eisbär ist ein guter Schwimmer.",
                text: [
                    "Die Tatzen sind bis zu",
                    "30 Zentimeter groß.",
                    "Damit sinkt der Eisbär",
                    "im Schnee nicht ein.",
                    "",
                    "Zwischen den Zehen",
                    "hat er Schwimmhäute.",
                    "Er ist ein guter Schwimmer.",
                    "Beim Schwimmen paddelt er",
                    "mit den Vorderbeinen."
                ],
                kurz: [
                    "Seine Tatzen sind sehr groß.",
                    "Damit sinkt er nicht ein.",
                    "Er kann auch gut schwimmen."
                ],
                sprechblase: { wer: "Lina", text: "Wie schnell er schwimmt!" }
            },
            {
                ueberschrift: "Geboren im Schnee",
                bild: "Schneehöhle",
                bildtext: "Die Jungen kommen in einer Schneehöhle zur Welt.",
                text: [
                    "Im Winter gräbt die Mutter",
                    "eine Höhle in den Schnee.",
                    "Dort kommen",
                    "die Jungen zur Welt.",
                    "Meistens sind es zwei.",
                    "",
                    "Sie sind blind und taub",
                    "und leichter als ein Kilo.",
                    "Im Frühling verlassen sie",
                    "die Höhle."
                ],
                kurz: [
                    "Die Mutter gräbt eine Höhle.",
                    "Die Höhle ist im Schnee.",
                    "Dort bekommt sie ihre Jungen.",
                    "Meistens sind es zwei."
                ]
            },
            {
                ueberschrift: "Das Eis schmilzt",
                bild: "Schmelzendes Eis",
                bildtext: "Eisbären brauchen das Eis für die Jagd.",
                foto: "eisbaer",
                hastDuGewusst: [
                    "… dass das Eis",
                    "in der Arktis schmilzt?",
                    "Die Erde wird wärmer.",
                    "Eisbären brauchen das Eis",
                    "für die Jagd.",
                    "Ohne Eis finden sie",
                    "zu wenig Futter."
                ],
                kurzGewusst: [
                    "… dass das Eis im Norden schmilzt?",
                    "Der Eisbär braucht es zum Jagen.",
                    "Ohne Eis findet er wenig Futter."
                ],
                sprechblase: { wer: "Ben", text: "Wir müssen das Eis schützen!" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Welche Farbe hat die Haut des Eisbären?", antworten: ["schwarz","weiß","rosa mit Herzen"], satz: "Die Haut darunter ist schwarz." },
            { art: "satz", seite: 3, frage: "Der Eisbär wartet an einem Loch im …", antworten: ["Eis.","Sand.","Käse."], satz: "Der Eisbär wartet an einem Loch im Eis." },
            { seite: 5, frage: "Wo kommen die Jungen zur Welt?", antworten: ["in einer Höhle im Schnee","auf einer Eisscholle","im Krankenhaus"], satz: "Dort kommen die Jungen zur Welt." },
            { seite: 4, frage: "Wozu sind die großen Tatzen gut?", antworten: ["Er sinkt im Schnee nicht ein.","Er macht damit das Eis kaputt.","Er winkt damit den Robben."], satz: "Damit sinkt der Eisbär im Schnee nicht ein." },
            { art: "stimmt", seite: 4, frage: "Eisbären können nicht schwimmen.", stimmt: false, satz: "Er ist ein guter Schwimmer." },
            { art: "reihenfolge", seite: 3, frage: "Wie jagt der Eisbär?", antworten: ["Er wartet am Eisloch.","Eine Robbe taucht auf.","Er packt zu."], satz: "Taucht eine Robbe auf, packt er zu." },
            { seite: 6, frage: "Wozu braucht der Eisbär das Eis?", antworten: ["für die Jagd","zum Trinken","für sein Erdbeereis"], satz: "Eisbären brauchen das Eis für die Jagd." },
            { art: "wer", seite: 2, frage: ["Mein Fell sieht weiß aus.","Meine Haut ist schwarz.","Wer bin ich?"], antworten: ["der Eisbär","der Schneehase","der Schneemann"], satz: "Das Fell sieht weiß aus." }
        ]
    },

    // ================================================================ Neu in Version 3.0

    // ---------------------------------------------------------------- Kapitel 13: Der Pinguin (Antarktis)
    {
        id: "pinguin",
        titel: "Der Pinguin",
        land: "Antarktis",
        bild: "Pinguin",
        neu: true,
        seiten: [
            {
                ueberschrift: "Ein Vogel mit Flossen",
                bild: "Pinguin",
                bildtext: "Pinguine sind Vögel, die nicht fliegen.",
                text: [
                    "Der Pinguin ist ein Vogel.",
                    "Fliegen kann er aber nicht.",
                    "Seine Flügel sehen aus",
                    "wie Flossen.",
                    "",
                    "Es gibt 18 verschiedene Arten.",
                    "Fast alle leben auf der",
                    "südlichen Hälfte der Erde.",
                    "Der Bauch ist weiß,",
                    "der Rücken ist dunkel."
                ],
                kurz: [
                    "Der Pinguin ist ein Vogel.",
                    "Er kann aber nicht fliegen.",
                    "Seine Flügel sind wie Flossen."
                ],
                sprechblase: { wer: "Lina", text: "Er sieht aus wie ein Kellner!" }
            },
            {
                ueberschrift: "Schnell im Wasser",
                bild: "Pinguin taucht",
                bildtext: "Unter Wasser sind Pinguine sehr schnell.",
                text: [
                    "An Land watschelt der Pinguin.",
                    "Im Wasser ist er",
                    "aber ein Meister.",
                    "Der Eselspinguin schwimmt",
                    "bis zu 30 Kilometer",
                    "in einer Stunde.",
                    "",
                    "Pinguine fangen Fische,",
                    "Krebse und Tintenfische.",
                    "Zum Luftholen springen manche",
                    "hoch aus dem Wasser."
                ],
                kurz: [
                    "An Land watschelt er langsam.",
                    "Im Wasser ist er schnell.",
                    "Dort fängt er viele Fische."
                ],
                sprechblase: { wer: "Ben", text: "Wie ein Torpedo!" }
            },
            {
                ueberschrift: "Gut eingepackt",
                bild: "Pinguine im Sturm",
                bildtext: "Bei Kälte stehen Kaiserpinguine eng zusammen.",
                text: [
                    "Unter der Haut hat der Pinguin",
                    "eine Schicht Fett.",
                    "Sie ist zwei bis drei",
                    "Zentimeter dick.",
                    "Darüber liegen viele Federn.",
                    "Sie lassen kein Wasser durch.",
                    "",
                    "Wird es sehr kalt,",
                    "stehen Kaiserpinguine",
                    "ganz eng zusammen.",
                    "Sie wechseln sich ab:",
                    "Jeder darf einmal nach innen."
                ],
                kurz: [
                    "Der Pinguin hat viel Fett.",
                    "Seine Federn sind ganz dicht.",
                    "Bei Kälte stehen Kaiserpinguine zusammen."
                ]
            },
            {
                ueberschrift: "Ein Ei auf den Füßen",
                bild: "Pinguin-Ei",
                bildtext: "Das Ei liegt warm auf den Füßen.",
                text: [
                    "Das Weibchen vom Kaiserpinguin",
                    "legt ein Ei.",
                    "Das Männchen nimmt es",
                    "auf seine Füße.",
                    "Eine Hautfalte hält es warm.",
                    "Nach ungefähr zwei Monaten",
                    "schlüpft das Küken.",
                    "",
                    "Andere Pinguine bauen Nester",
                    "am Boden, zum Beispiel",
                    "aus kleinen Steinen."
                ],
                kurz: [
                    "Viele Pinguine bauen ein Nest.",
                    "Der Kaiserpinguin macht das nicht.",
                    "Sein Ei liegt auf den Füßen."
                ],
                sprechblase: { wer: "Lina", text: "Nicht fallen lassen!" }
            },
            {
                ueberschrift: "Ein Kindergarten im Eis",
                bild: "Pinguinküken",
                bildtext: "Viele Küken stehen zusammen.",
                text: [
                    "Am Anfang sitzt das Küken",
                    "auf den Füßen der Eltern.",
                    "Vater und Mutter",
                    "bringen ihm Fisch.",
                    "Dabei wechseln sie sich ab.",
                    "",
                    "Später stehen viele Küken",
                    "dicht zusammen.",
                    "Das ist wie ein Kindergarten.",
                    "So können beide Eltern",
                    "im Meer Futter suchen."
                ],
                kurz: [
                    "Vater und Mutter bringen Fisch.",
                    "Bald stehen viele Küken zusammen.",
                    "So ist kein Küken allein."
                ],
                sprechblase: { wer: "Ben", text: "Wer passt denn da auf?" }
            },
            {
                ueberschrift: "Auf dem Bauch zum Meer",
                bild: "Pinguin rutscht",
                bildtext: "Auf dem Bauch geht es schnell voran.",
                foto: "kaiserpinguin",
                hastDuGewusst: [
                    "… dass Pinguine",
                    "auf dem Bauch rutschen?",
                    "Auf Eis und Schnee",
                    "geht das schneller als Laufen.",
                    "So kommen sie schnell",
                    "zum Meer."
                ],
                kurzGewusst: [
                    "… dass Pinguine auf dem Bauch rutschen?",
                    "Das geht schneller als Laufen.",
                    "So kommen sie zum Meer."
                ],
                sprechblase: { wer: "Kiko", text: "Juhu! Ich rutsche mit!" }
            }
        ],
        lesequiz: [
            { art: "stimmt", seite: 1, frage: "Der Pinguin ist ein Vogel.", stimmt: true, satz: "Der Pinguin ist ein Vogel." },
            { seite: 4, frage: "Wo liegt das Ei des Kaiserpinguins?", antworten: ["auf den Füßen","in einem Nest","in der Pfanne"], satz: "Das Männchen nimmt es auf seine Füße." },
            { art: "satz", seite: 1, frage: "Seine Flügel sehen aus wie …", antworten: ["Flossen.","Blätter.","Pfannkuchen."], satz: "Seine Flügel sehen aus wie Flossen." },
            { seite: 6, frage: "Wie kommen Pinguine auf dem Eis schnell voran?", antworten: ["Sie rutschen auf dem Bauch.","Sie fliegen ein Stück.","Sie nehmen den Bus."], satz: "Auf Eis und Schnee geht das schneller als Laufen." },
            { seite: 3, frage: "Was machen Kaiserpinguine, wenn es sehr kalt ist?", antworten: ["Sie stehen eng zusammen.","Sie schwimmen weit weg.","Sie ziehen eine Mütze an."], satz: "Wird es sehr kalt, stehen Kaiserpinguine ganz eng zusammen." },
            { art: "reihenfolge", seite: 4, frage: "Wie kommt das Küken zur Welt?", antworten: ["Das Weibchen legt ein Ei.","Das Männchen nimmt es auf die Füße.","Das Küken schlüpft."], satz: "Nach ungefähr zwei Monaten schlüpft das Küken.", nurGanz: true },
            { seite: 5, frage: "Was machen die Eltern, wenn viele Küken zusammen sind?", antworten: ["Sie suchen Futter im Meer.","Sie bauen ein Nest.","Sie gehen ins Kino."], satz: "So können beide Eltern im Meer Futter suchen.", nurGanz: true },
            { art: "wer", seite: 2, frage: ["Ich bin ein Vogel.","Ich schwimme und fange Fische.","Wer bin ich?"], antworten: ["der Pinguin","der Kiwi","der Taucher"], satz: "Pinguine fangen Fische, Krebse und Tintenfische." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 14: Das Schuppentier (Thailand)
    {
        id: "schuppentier",
        titel: "Das Schuppentier",
        land: "Thailand",
        bild: "Schuppentier",
        neu: true,
        seiten: [
            {
                ueberschrift: "Ein Zapfen mit Beinen",
                bild: "Schuppentier",
                bildtext: "Das Schuppentier sieht aus wie ein Tannenzapfen.",
                text: [
                    "Was ist das?",
                    "Ein Tannenzapfen mit Beinen?",
                    "Nein, das ist ein Schuppentier!",
                    "",
                    "Schuppentiere leben",
                    "in Afrika und in Asien,",
                    "zum Beispiel in Thailand.",
                    "In der Nacht sind sie wach.",
                    "Am Tag schlafen sie",
                    "in einer Höhle",
                    "oder in einem hohlen Baum."
                ],
                kurz: [
                    "Das Schuppentier hat viele Schuppen.",
                    "Es sieht aus wie ein Zapfen.",
                    "In der Nacht ist es wach."
                ],
                sprechblase: { wer: "Ben", text: "So ein Tier kannte ich nicht!" }
            },
            {
                ueberschrift: "Schuppen aus Horn",
                bild: "Schuppen",
                bildtext: "Die Schuppen liegen wie Ziegel auf dem Dach.",
                text: [
                    "Kein anderes Säugetier",
                    "hat solche Schuppen.",
                    "Sie liegen übereinander",
                    "wie Ziegel auf dem Dach.",
                    "",
                    "Die Schuppen sind aus Horn.",
                    "Daraus sind auch",
                    "deine Fingernägel.",
                    "Sie schützen das Schuppentier",
                    "vor Krallen und Zähnen."
                ],
                kurz: [
                    "Die Schuppen sind aus Horn.",
                    "Deine Nägel sind auch aus Horn.",
                    "Die Schuppen schützen das Tier."
                ],
                sprechblase: { wer: "Lina", text: "Ein Panzer aus Fingernägeln!" }
            },
            {
                ueberschrift: "Die lange Zunge",
                bild: "Schuppentier frisst",
                bildtext: "Die Zunge ist lang und klebrig.",
                text: [
                    "Das Schuppentier frisst",
                    "fast nur Ameisen und Termiten.",
                    "Das sind kleine Insekten.",
                    "Mit den Krallen reißt es",
                    "ihre Nester auf.",
                    "",
                    "Dann kommt die Zunge.",
                    "Sie ist klebrig",
                    "und bis zu 30 Zentimeter lang.",
                    "Die Insekten bleiben kleben.",
                    "Zähne hat das Schuppentier nicht."
                ],
                kurz: [
                    "Es frisst Ameisen und Termiten.",
                    "Die Zunge ist lang und klebrig.",
                    "Zähne hat es nicht."
                ],
                sprechblase: { wer: "Kiko", text: "Ameisen? Nein danke!" }
            },
            {
                ueberschrift: "Eine Kugel zum Schutz",
                bild: "Schuppenkugel",
                bildtext: "Zusammengerollt ist das Schuppentier gut geschützt.",
                text: [
                    "Kommt ein Feind,",
                    "rollt sich das Schuppentier ein.",
                    "Es sieht dann aus",
                    "wie eine Kugel.",
                    "",
                    "Außen sind die harten Schuppen.",
                    "Innen liegen",
                    "der weiche Bauch",
                    "und der Kopf.",
                    "Beißen hilft dem Feind nun nicht."
                ],
                kurz: [
                    "Bei Gefahr rollt es sich ein.",
                    "Dann ist es eine Kugel.",
                    "So ist der Bauch geschützt."
                ],
                sprechblase: { wer: "Ben", text: "Das merke ich mir!" }
            },
            {
                ueberschrift: "Huckepack bei Mama",
                bild: "Schuppentierkind",
                bildtext: "Das Junge reitet auf dem Schwanz.",
                text: [
                    "Meistens bekommt die Mutter",
                    "nur ein Junges.",
                    "Am Anfang sind seine Schuppen",
                    "noch weich.",
                    "Nach ein paar Tagen",
                    "werden sie hart.",
                    "",
                    "Das Junge reitet",
                    "auf dem Schwanz der Mutter.",
                    "Nach drei bis sechs Monaten",
                    "zieht es allein los."
                ],
                kurz: [
                    "Die Mutter bekommt ein Junges.",
                    "Es reitet auf ihrem Schwanz.",
                    "Seine Schuppen sind noch weich."
                ],
                sprechblase: { wer: "Lina", text: "Einmal Huckepack, bitte!" }
            },
            {
                ueberschrift: "Schuppentiere brauchen Schutz",
                bild: "Schuppentier im Wald",
                bildtext: "Schuppentiere brauchen den Wald.",
                foto: "schuppentier",
                hastDuGewusst: [
                    "… dass alle Schuppentiere",
                    "bedroht sind?",
                    "Menschen fangen sie",
                    "wegen der Schuppen.",
                    "Das ist streng verboten.",
                    "Auch viele Wälder",
                    "werden gefällt.",
                    "Darum gibt es immer weniger",
                    "Schuppentiere."
                ],
                kurzGewusst: [
                    "… dass Schuppentiere in Gefahr sind?",
                    "Menschen fangen sie.",
                    "Das ist streng verboten."
                ],
                sprechblase: { wer: "Ben", text: "Lasst sie in Ruhe!" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Woraus sind die Schuppen?", antworten: ["aus Horn","aus Eisen","aus Keksen"], satz: "Die Schuppen sind aus Horn." },
            { art: "satz", seite: 3, frage: "Das Schuppentier frisst Ameisen und …", antworten: ["Termiten.","Blätter.","Kuchen."], satz: "Das Schuppentier frisst fast nur Ameisen und Termiten." },
            { art: "stimmt", seite: 3, frage: "Das Schuppentier hat spitze Zähne.", stimmt: false, satz: "Zähne hat das Schuppentier nicht." },
            { seite: 4, frage: "Was macht es bei Gefahr?", antworten: ["Es rollt sich ein.","Es brüllt laut.","Es ruft die Polizei."], satz: "Kommt ein Feind, rollt sich das Schuppentier ein." },
            { seite: 5, frage: "Wo reitet das Junge?", antworten: ["auf dem Schwanz der Mutter","in einem Beutel","auf einem Pony"], satz: "Das Junge reitet auf dem Schwanz der Mutter." },
            { art: "reihenfolge", seite: 3, frage: "Wie frisst das Schuppentier?", antworten: ["Es reißt das Nest auf.","Es streckt die Zunge hinein.","Die Insekten bleiben kleben."], satz: "Mit den Krallen reißt es ihre Nester auf.", nurGanz: true },
            { seite: 6, frage: "Warum sind Schuppentiere bedroht?", antworten: ["Menschen fangen sie.","Sie fressen zu wenig.","Sie rollen zu oft weg."], satz: "Menschen fangen sie wegen der Schuppen." },
            { art: "wer", seite: 1, frage: ["Ich sehe aus wie ein Zapfen.","In der Nacht bin ich wach.","Wer bin ich?"], antworten: ["das Schuppentier","der Igel","der Weihnachtsbaum"], satz: "In der Nacht sind sie wach." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 15: Der Weiße Hai (Südafrika)
    {
        id: "hai",
        titel: "Der Weiße Hai",
        land: "Südafrika",
        bild: "Hai",
        neu: true,
        seiten: [
            {
                ueberschrift: "Der größte Raubfisch",
                bild: "Hai",
                bildtext: "Am Bauch ist der Weiße Hai weiß.",
                text: [
                    "Der Weiße Hai ist",
                    "der größte Raubfisch der Welt.",
                    "Er kann mehr als",
                    "sechs Meter lang werden.",
                    "Er ist dann so schwer",
                    "wie drei kleine Autos.",
                    "",
                    "Er lebt in fast allen Meeren.",
                    "Nur am Nordpol und am Südpol",
                    "lebt er nicht.",
                    "Sein Bauch ist weiß.",
                    "Daher kommt sein Name."
                ],
                kurz: [
                    "Der Weiße Hai ist riesig.",
                    "Sein Bauch ist weiß.",
                    "Er lebt in vielen Meeren."
                ],
                sprechblase: { wer: "Ben", text: "Gut, dass wir im Ballon sitzen!" }
            },
            {
                ueberschrift: "Zähne ohne Ende",
                bild: "Haizähne",
                bildtext: "Hinter jedem Zahn wartet schon ein neuer.",
                text: [
                    "Ein Hai hat viele Zähne.",
                    "Sie stehen in mehreren Reihen.",
                    "Fällt vorne ein Zahn aus,",
                    "rückt von hinten ein neuer nach.",
                    "Das geht sein Leben lang so.",
                    "",
                    "Die Zähne sind dreieckig.",
                    "Am Rand sind sie gezackt",
                    "wie eine Säge.",
                    "Sie werden bis zu",
                    "sieben Zentimeter lang."
                ],
                kurz: [
                    "Er hat sehr viele Zähne.",
                    "Sie sind spitz und scharf.",
                    "Fällt einer aus, kommt ein neuer."
                ],
                sprechblase: { wer: "Lina", text: "Da hat die Zahnfee viel zu tun!" }
            },
            {
                ueberschrift: "Ein Sinn mehr als du",
                bild: "Hai im Dunkeln",
                bildtext: "Der Hai findet seine Beute auch im Dunkeln.",
                text: [
                    "Der Hai riecht seine Beute",
                    "aus 100 Metern.",
                    "Er hört sehr gut",
                    "und sieht auch im Dunkeln.",
                    "",
                    "Und er kann etwas,",
                    "das du nicht kannst:",
                    "Er spürt Strom.",
                    "Jedes Tier macht",
                    "ein winziges bisschen Strom.",
                    "So findet der Hai",
                    "auch versteckte Fische."
                ],
                kurz: [
                    "Der Hai riecht sehr gut.",
                    "Er hört auch sehr gut.",
                    "Im Dunkeln findet er seine Beute."
                ],
                sprechblase: { wer: "Kiko", text: "Ich verstecke mich lieber nicht!" }
            },
            {
                ueberschrift: "Ein schneller Jäger",
                bild: "Hai springt",
                bildtext: "Manchmal springt der Hai aus dem Wasser.",
                text: [
                    "Junge Haie fressen Fische.",
                    "Große Haie jagen auch Robben.",
                    "",
                    "Dabei kommen sie von unten.",
                    "Sie sind sehr schnell.",
                    "Bis zu 60 Kilometer",
                    "in einer Stunde schafft ein Hai.",
                    "So schnell fährt",
                    "ein Auto in der Stadt nicht.",
                    "Manchmal springt der Hai sogar",
                    "ganz aus dem Wasser."
                ],
                kurz: [
                    "Er frisst Fische und Robben.",
                    "Er schwimmt sehr schnell.",
                    "Manchmal springt er aus dem Wasser."
                ],
                sprechblase: { wer: "Kiko", text: "Ich fliege etwas höher!" }
            },
            {
                ueberschrift: "Sind Haie gefährlich?",
                bild: "Hai und Taucher",
                bildtext: "Haie beißen nur sehr selten Menschen.",
                text: [
                    "Viele Menschen haben",
                    "Angst vor Haien.",
                    "Haie jagen aber keine Menschen.",
                    "Sie beißen sehr selten zu.",
                    "Im Jahr 2022 gab es",
                    "auf der ganzen Welt",
                    "weniger als 60 solche Unfälle.",
                    "",
                    "Vielleicht hält der Hai",
                    "den Menschen dann",
                    "für eine Robbe."
                ],
                kurz: [
                    "Viele haben Angst vor Haien.",
                    "Haie beißen aber sehr selten.",
                    "Sie jagen keine Menschen."
                ],
                sprechblase: { wer: "Ben", text: "Ich bin doch keine Robbe!" }
            },
            {
                ueberschrift: "Der Hai braucht Schutz",
                bild: "Fischernetz",
                bildtext: "Viele Haie sterben in Netzen.",
                foto: "hai",
                hastDuGewusst: [
                    "… dass Menschen",
                    "für Haie gefährlicher sind",
                    "als Haie für Menschen?",
                    "Viele Haie sterben",
                    "in den Netzen der Fischer.",
                    "Darum ist der Weiße Hai",
                    "heute selten.",
                    "In manchen Ländern",
                    "ist er geschützt."
                ],
                kurzGewusst: [
                    "… dass der Hai Schutz braucht?",
                    "Viele Haie sterben in Netzen.",
                    "Darum gibt es nur noch wenige."
                ],
                sprechblase: { wer: "Lina", text: "Armer Hai!" }
            }
        ],
        lesequiz: [
            { art: "satz", seite: 1, frage: "Am Bauch ist der Weiße Hai …", antworten: ["weiß.","schwarz.","kariert."], satz: "Sein Bauch ist weiß." },
            { seite: 2, frage: "Was passiert, wenn ein Zahn ausfällt?", antworten: ["Ein neuer rückt nach.","Die Lücke bleibt.","Der Hai kauft einen neuen."], satz: "Fällt vorne ein Zahn aus, rückt von hinten ein neuer nach." },
            { art: "stimmt", seite: 5, frage: "Haie beißen jeden Tag viele Menschen.", stimmt: false, satz: "Sie beißen sehr selten zu." },
            { seite: 4, frage: "Was fressen große Weiße Haie?", antworten: ["Fische und Robben","Algen und Gras","Pommes mit Ketchup"], satz: "Große Haie jagen auch Robben." },
            { seite: 3, frage: "Was spürt der Hai, das du nicht spürst?", antworten: ["Strom","Wärme","Langeweile"], satz: "Er spürt Strom.", nurGanz: true },
            { art: "reihenfolge", seite: 2, frage: "Was passiert im Maul des Hais?", antworten: ["Vorne fällt ein Zahn aus.","Von hinten kommt ein neuer.","Die Lücke ist wieder zu."], satz: "Fällt vorne ein Zahn aus, rückt von hinten ein neuer nach." },
            { seite: 6, frage: "Warum gibt es nur noch wenige Weiße Haie?", antworten: ["Viele sterben in Netzen.","Das Meer ist zu kalt geworden.","Sie wohnen jetzt im Wald."], satz: "Viele Haie sterben in den Netzen der Fischer." },
            { art: "wer", seite: 2, frage: ["Ich lebe im Meer.","Ich habe sehr viele Zähne.","Wer bin ich?"], antworten: ["der Weiße Hai","der Seestern","das Klavier"], satz: "Ein Hai hat viele Zähne." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 16: Das Krokodil (Afrika)
    {
        id: "krokodil",
        titel: "Das Krokodil",
        land: "Afrika",
        bild: "Krokodil",
        neu: true,
        seiten: [
            {
                ueberschrift: "Ein Tier aus alter Zeit",
                bild: "Krokodil",
                bildtext: "Das Nilkrokodil lebt in Afrika.",
                text: [
                    "Das Nilkrokodil lebt in Afrika.",
                    "Dort wohnt es an Flüssen,",
                    "an Seen und in Sümpfen.",
                    "Es wird ungefähr",
                    "vier Meter lang.",
                    "Das ist so lang wie ein Auto.",
                    "",
                    "Krokodile sind sehr alte Tiere.",
                    "Es gab sie schon",
                    "zur Zeit der Dinosaurier."
                ],
                kurz: [
                    "Das Krokodil lebt in Afrika.",
                    "Es wohnt an Flüssen und Seen.",
                    "Es ist lang wie ein Auto."
                ],
                sprechblase: { wer: "Kiko", text: "Pst! Es schläft vielleicht." }
            },
            {
                ueberschrift: "Warten im Wasser",
                bild: "Krokodil lauert",
                bildtext: "Nur Augen und Nase schauen heraus.",
                text: [
                    "Das Krokodil jagt im Wasser.",
                    "Es liegt ganz still.",
                    "Nur die Augen und die Nase",
                    "schauen heraus.",
                    "So sieht man es kaum.",
                    "",
                    "Dann schnappt es zu.",
                    "Meistens fängt es Fische.",
                    "Große Krokodile packen",
                    "sogar ein Zebra",
                    "am Ufer."
                ],
                kurz: [
                    "Es liegt still im Wasser.",
                    "Man sieht nur Augen und Nase.",
                    "Dann schnappt es schnell zu."
                ],
                sprechblase: { wer: "Lina", text: "Zebra, pass auf!" }
            },
            {
                ueberschrift: "Zähne zum Festhalten",
                bild: "Krokodilmaul",
                bildtext: "Mit den Zähnen hält das Krokodil die Beute fest.",
                text: [
                    "Im Maul sitzen",
                    "viele spitze Zähne.",
                    "Damit hält das Krokodil",
                    "seine Beute fest.",
                    "Es beißt sehr stark zu.",
                    "",
                    "Kauen kann es nicht.",
                    "Darum schluckt es",
                    "große Stücke",
                    "einfach hinunter."
                ],
                kurz: [
                    "Im Maul sind viele Zähne.",
                    "Damit hält es die Beute fest.",
                    "Kauen kann es nicht."
                ],
                sprechblase: { wer: "Ben", text: "Meine Mama sagt immer: Gut kauen!" }
            },
            {
                ueberschrift: "Ein Bad in der Sonne",
                bild: "Krokodil in der Sonne",
                bildtext: "Die Sonne wärmt das Krokodil.",
                text: [
                    "Das Krokodil ist ein Reptil,",
                    "so wie die Schlange.",
                    "Sein Körper macht sich",
                    "nicht selbst warm.",
                    "Darum liegt es gern",
                    "am Ufer in der Sonne.",
                    "",
                    "Wird es ihm zu heiß,",
                    "geht es ins Wasser.",
                    "Dort kühlt es sich ab."
                ],
                kurz: [
                    "Das Krokodil braucht die Sonne.",
                    "Sie macht den Körper warm.",
                    "Im Wasser kühlt es ab."
                ]
            },
            {
                ueberschrift: "Eine gute Mutter",
                bild: "Krokodilbaby",
                bildtext: "Die Mutter trägt die Jungen im Maul.",
                text: [
                    "Die Mutter vergräbt ihre Eier",
                    "am Ufer im Sand.",
                    "Drei Monate passt sie",
                    "auf das Nest auf.",
                    "",
                    "Dann rufen die Jungen",
                    "aus den Eiern.",
                    "Die Mutter gräbt sie aus.",
                    "Sie trägt die Kleinen",
                    "im Maul zum Wasser.",
                    "Dabei beißt sie nicht zu."
                ],
                kurz: [
                    "Die Eier liegen im Sand.",
                    "Die Mutter passt gut auf.",
                    "Sie trägt die Jungen im Maul."
                ],
                sprechblase: { wer: "Lina", text: "Ganz schön mutig, die Kleinen!" }
            },
            {
                ueberschrift: "Eine seltsame Familie",
                bild: "Krokodil und Huhn",
                bildtext: "Krokodile und Vögel sind verwandt.",
                foto: "krokodil",
                hastDuGewusst: [
                    "… dass Krokodile",
                    "mit den Vögeln verwandt sind?",
                    "Ein Krokodil ist sogar näher",
                    "mit einem Huhn verwandt",
                    "als mit einer Eidechse.",
                    "Das haben Forscher",
                    "herausgefunden."
                ],
                kurzGewusst: [
                    "… dass es mit Vögeln verwandt ist?",
                    "Sogar mit einem Huhn!",
                    "Das sagen die Forscher."
                ],
                sprechblase: { wer: "Kiko", text: "Hallo, Cousin! Bitte nicht beißen!" }
            }
        ],
        lesequiz: [
            { seite: 2, frage: "Was schaut aus dem Wasser, wenn das Krokodil wartet?", antworten: ["Augen und Nase","der ganze Rücken","ein Schnorchel"], satz: "Nur die Augen und die Nase schauen heraus." },
            { art: "satz", seite: 1, frage: "Ein Nilkrokodil ist ungefähr so lang wie ein …", antworten: ["Auto.","Fahrrad.","Kaugummi."], satz: "Das ist so lang wie ein Auto." },
            { art: "stimmt", seite: 3, frage: "Das Krokodil kaut sein Futter gut.", stimmt: false, satz: "Kauen kann es nicht." },
            { seite: 5, frage: "Wie bringt die Mutter die Jungen zum Wasser?", antworten: ["im Maul","auf dem Rücken","im Kinderwagen"], satz: "Sie trägt die Kleinen im Maul zum Wasser." },
            { seite: 4, frage: "Warum liegt das Krokodil in der Sonne?", antworten: ["Die Sonne wärmt es.","Dort gibt es viel Futter.","Es will braun werden."], satz: "Darum liegt es gern am Ufer in der Sonne." },
            { art: "reihenfolge", seite: 5, frage: "Wie kommen die Jungen zur Welt?", antworten: ["Die Mutter vergräbt ihre Eier.","Die Jungen rufen aus den Eiern.","Die Mutter gräbt sie aus."], satz: "Dann rufen die Jungen aus den Eiern.", nurGanz: true },
            { seite: 6, frage: "Mit wem ist das Krokodil verwandt?", antworten: ["mit dem Huhn","mit dem Nilpferd","mit dem Staubsauger"], satz: "Ein Krokodil ist sogar näher mit einem Huhn verwandt als mit einer Eidechse." },
            { art: "wer", seite: 2, frage: ["Ich liege still im Wasser.","Dann schnappe ich zu.","Wer bin ich?"], antworten: ["das Krokodil","der Pinguin","die Badeente"], satz: "Dann schnappt es zu." }
        ]
    },

    // ---------------------------------------------------------------- Kapitel 17: Der Gecko (Indonesien)
    {
        id: "gecko",
        titel: "Der Gecko",
        land: "Indonesien",
        bild: "Gecko",
        neu: true,
        seiten: [
            {
                ueberschrift: "Eine Echse im Haus",
                bild: "Gecko",
                bildtext: "Der Tokeh ist ein großer Gecko.",
                text: [
                    "Geckos sind Echsen.",
                    "Sie mögen es warm.",
                    "Sie leben im Wald,",
                    "in der Wüste und sogar",
                    "in den Häusern der Menschen.",
                    "",
                    "Die kleinsten Geckos sind nur",
                    "zwei Zentimeter lang.",
                    "Der Tokeh ist größer.",
                    "Er lebt in Asien und wird",
                    "bis zu 35 Zentimeter lang."
                ],
                kurz: [
                    "Der Gecko ist eine Echse.",
                    "Er mag es gern warm.",
                    "Er wohnt auch in Häusern."
                ],
                sprechblase: { wer: "Lina", text: "Da sitzt einer an der Wand!" }
            },
            {
                ueberschrift: "Kopfüber an der Decke",
                bild: "Gecko an der Decke",
                bildtext: "Geckos laufen sogar an der Decke.",
                text: [
                    "Ein Gecko kann",
                    "an der Wand laufen.",
                    "Er läuft sogar kopfüber",
                    "an der Decke.",
                    "Auch an einer Glasscheibe",
                    "fällt er nicht herunter.",
                    "",
                    "Dabei ist er sehr schnell.",
                    "In einer Sekunde läuft er",
                    "15 Mal so weit,",
                    "wie er selbst lang ist."
                ],
                kurz: [
                    "Er läuft an der Wand hoch.",
                    "Er hängt sogar an der Decke.",
                    "Dabei ist er sehr schnell."
                ],
                sprechblase: { wer: "Ben", text: "Wie ein Superheld!" }
            },
            {
                ueberschrift: "Haare an den Füßen",
                bild: "Geckofuß",
                bildtext: "Unter den Zehen sitzen winzige Haare.",
                text: [
                    "Wie macht der Gecko das?",
                    "Klebstoff hat er nicht.",
                    "Unter seinen Zehen sitzen",
                    "Millionen winzige Haare.",
                    "Sie sind viel dünner",
                    "als ein Haar von dir.",
                    "",
                    "Die Haare kommen",
                    "ganz nah an die Wand.",
                    "So hält sich der Gecko fest.",
                    "Auf einer sehr nassen Wand",
                    "klappt das nicht so gut."
                ],
                kurz: [
                    "An den Füßen sind Haare.",
                    "Sie sind winzig klein.",
                    "Damit hält er sich fest."
                ]
            },
            {
                ueberschrift: "Schwanz ab!",
                bild: "Geckoschwanz",
                bildtext: "Der Schwanz wächst wieder nach.",
                text: [
                    "Packt ein Feind",
                    "den Gecko am Schwanz,",
                    "lässt der Gecko",
                    "den Schwanz einfach los.",
                    "Der Schwanz zappelt weiter.",
                    "Der Feind schaut hin",
                    "und der Gecko läuft weg.",
                    "",
                    "Später wächst",
                    "ein neuer Schwanz nach."
                ],
                kurz: [
                    "Ein Feind packt den Schwanz.",
                    "Der Gecko lässt ihn los.",
                    "Später wächst ein neuer Schwanz."
                ],
                sprechblase: { wer: "Kiko", text: "Meine Federn behalte ich!" }
            },
            {
                ueberschrift: "Augen für die Nacht",
                bild: "Gecko in der Nacht",
                bildtext: "In der Nacht sehen Geckos sehr gut.",
                text: [
                    "Viele Geckos sind nachts wach.",
                    "Im Dunkeln sehen sie",
                    "viel besser als du.",
                    "Sie fressen Insekten,",
                    "zum Beispiel Fliegen",
                    "und Motten.",
                    "",
                    "Die meisten Geckos",
                    "können nicht blinzeln.",
                    "Darum putzen sie ihre Augen",
                    "mit der Zunge."
                ],
                kurz: [
                    "In der Nacht sieht er gut.",
                    "Er frisst Fliegen und Motten.",
                    "Die Augen putzt seine Zunge."
                ],
                sprechblase: { wer: "Ben", text: "Igitt! Mit der Zunge?" }
            },
            {
                ueberschrift: "Wer ruft denn da?",
                bild: "Tokeh ruft",
                bildtext: "Der Tokeh ruft laut in der Nacht.",
                foto: "gecko",
                hastDuGewusst: [
                    "… dass ein Gecko",
                    "seinen Namen ruft?",
                    "Der Tokeh ruft laut:",
                    "Tokeh! Tokeh!",
                    "So hat er",
                    "seinen Namen bekommen.",
                    "Andere Geckos",
                    "klicken oder zwitschern."
                ],
                kurzGewusst: [
                    "… dass ein Gecko laut ruft?",
                    "Er ruft: Tokeh! Tokeh!",
                    "So bekam er seinen Namen."
                ],
                sprechblase: { wer: "Kiko", text: "Kiko! Kiko! Das kann ich auch!" }
            }
        ],
        lesequiz: [
            { seite: 3, frage: "Womit hält sich der Gecko fest?", antworten: ["mit winzigen Haaren","mit scharfen Zähnen","mit Kaugummi"], satz: "Unter seinen Zehen sitzen Millionen winzige Haare." },
            { art: "satz", seite: 2, frage: "Der Gecko läuft sogar an der …", antworten: ["Decke.","Sonne.","Suppe."], satz: "Er läuft sogar kopfüber an der Decke." },
            { art: "stimmt", seite: 4, frage: "Der Schwanz wächst wieder nach.", stimmt: true, satz: "Später wächst ein neuer Schwanz nach." },
            { seite: 5, frage: "Womit putzt er seine Augen?", antworten: ["mit der Zunge","mit dem Fuß","mit einem Taschentuch"], satz: "Darum putzen sie ihre Augen mit der Zunge." },
            { art: "reihenfolge", seite: 4, frage: "Wie rettet sich der Gecko?", antworten: ["Ein Feind packt den Schwanz.","Der Gecko lässt ihn los.","Ein neuer Schwanz wächst nach."], satz: "Später wächst ein neuer Schwanz nach." },
            { seite: 6, frage: "Woher hat der Tokeh seinen Namen?", antworten: ["von seinem Ruf","von seiner Farbe","von seiner Tante"], satz: "Der Tokeh ruft laut: Tokeh! Tokeh!" },
            { seite: 1, frage: "Wie lang wird der Tokeh?", antworten: ["bis zu 35 Zentimeter","nur zwei Zentimeter","so lang wie ein Zug"], satz: "Er lebt in Asien und wird bis zu 35 Zentimeter lang.", nurGanz: true },
            { art: "wer", seite: 2, frage: ["Ich laufe an der Wand hoch.","Ich bin eine Echse.","Wer bin ich?"], antworten: ["der Gecko","das Krokodil","der Maler"], satz: "Ein Gecko kann an der Wand laufen." }
        ]
    }

    // ---- Neue Kapitel hier einfügen (davor ein Komma nach der letzten Klammer } setzen) ----

];
