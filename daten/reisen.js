/* =====================================================================
   LESE-MEISTER TIERE – WELTREISEN UND REISEPASS
   =====================================================================
   Der Ballon hält auf jeder Weltreise in denselben 15 Ländern, aber jedes
   Mal wartet dort ein anderes Tier: tiere[0] auf der 1. Reise, tiere[1] auf
   der 2. und tiere[2] auf der 3. Reise. Danach beginnt es wieder vorn – dann
   zeigt die App andere Fakten aus der Liste.

   Alle Fakten sind belegt. Die Quellen stehen in LERNINHALTE.md.

   Aufbau:
   { land: "Kenia", tiere: [
       { name: "Elefant",             ← kurzer Name unter dem Stempel
         tier: "der Elefant",         ← steht im Satz „Hier lebt …“
         emoji: "🐘", foto: "elefant", ← Foto-Kennung aus daten/fotos.js
         kapitel: "elefant",          ← Kapitel in tier-texte.js (darf fehlen)
         fakten: [ "…", "…", "…" ] }, ← mindestens drei; bei der Ankunft sieht man drei
       … noch zwei Tiere …
   ] }

   Wichtig: Reihenfolge und Anzahl der Länder nicht ändern, sonst passen die
   gespeicherten Stempel nicht mehr. Die Reihenfolge ist auch der Weg auf der Karte.
   ===================================================================== */
window.LESE_MEISTER = window.LESE_MEISTER || {};   // diese Zeile nicht ändern

LESE_MEISTER.reisen = [
    { land: "Deutschland", tiere: [
        { name: "Wolf", tier: "der Wolf", emoji: "🐺", foto: "wolf", kapitel: "wolf",
          fakten: [
              "Ein Wolf wiegt im Durchschnitt ungefähr 38 Kilo.",
              "Auf kurzen Strecken rennt ein Wolf bis zu 60 Kilometer in der Stunde.",
              "In Deutschland leben mehr als 1.000 Wölfe.",
              "Wölfe spielen gern, zum Beispiel mit Ästen und Knochen.",
              "Bei gutem Wind riecht der Wolf ein Reh, das zwei Kilometer weit weg ist.",
              "Alle Hunde stammen vom Wolf ab."
          ] },
        { name: "Eisvogel", tier: "der Eisvogel", emoji: "🐦", foto: "eisvogel",
          fakten: [
              "Der Eisvogel ist nur so groß wie ein Spatz.",
              "Er stürzt sich ins Wasser und fängt kleine Fische.",
              "Sein Rücken leuchtet blau, sein Bauch ist orange.",
              "Seine Eier legt er in eine Röhre im steilen Ufer. Die gräbt er selbst."
          ] },
        { name: "Feldhamster", tier: "der Feldhamster", emoji: "🐹", foto: "hamster",
          fakten: [
              "Der Feldhamster trägt sein Futter in den Backentaschen nach Hause.",
              "Für den Winter sammelt er einen großen Vorrat.",
              "Sein Bauch ist schwarz, sein Rücken braun.",
              "Er gehört zu den größten Hamstern der Welt."
          ] }
    ] },
    { land: "Kenia", tiere: [
        { name: "Elefant", tier: "der Elefant", emoji: "🐘", foto: "elefant", kapitel: "elefant",
          fakten: [
              "Die Stoßzähne eines Elefanten können mehr als zwei Meter lang werden.",
              "Ein Elefant kann 60 bis 70 Jahre alt werden.",
              "Ein Elefant kann bis zu 40 Kilometer in der Stunde schnell laufen.",
              "Die Haut eines Elefanten ist ungefähr zwei Zentimeter dick.",
              "Im Rüssel sind keine Knochen, aber starke Muskeln.",
              "Ein Elefantenkind wächst fast zwei Jahre im Bauch der Mutter."
          ] },
        { name: "Nacktmull", tier: "der Nacktmull", emoji: "🐀", foto: "nacktmull",
          fakten: [
              "Nacktmulle leben in langen Gängen unter der Erde.",
              "Viele Tiere bilden zusammen einen Staat – fast wie Ameisen.",
              "Nur die Königin bekommt Junge.",
              "Der Nacktmull ist ein Nagetier, so wie die Maus."
          ] },
        { name: "Toko", tier: "der Von-der-Decken-Toko", emoji: "🐦", foto: "toko",
          fakten: [
              "Das Weibchen mauert sich zum Brüten in einer Baumhöhle ein.",
              "Das Männchen bringt ihm Futter durch einen schmalen Spalt.",
              "Der Vogel heißt nach einem Forscher: Karl Klaus von der Decken.",
              "Er gehört zu den Nashornvögeln."
          ] }
    ] },
    { land: "Tansania", tiere: [
        { name: "Giraffe", tier: "die Giraffe", emoji: "🦒", foto: "giraffe",
          fakten: [
              "Eine Giraffe wird mehr als fünf Meter hoch.",
              "Im Hals hat die Giraffe sieben Wirbel – genauso viele wie du.",
              "Die Zunge einer Giraffe ist bis zu 50 Zentimeter lang.",
              "Die Flecken sind bei jeder Giraffe anders.",
              "Ein Giraffenbaby wiegt bei der Geburt ungefähr 50 Kilo."
          ] },
        { name: "Schuhschnabel", tier: "der Schuhschnabel", emoji: "🐦", foto: "schuhschnabel",
          fakten: [
              "Sein riesiger Schnabel sieht aus wie ein Schuh. So bekam er seinen Namen.",
              "Er lebt in großen Sümpfen in Afrika.",
              "Am liebsten frisst er Lungenfische.",
              "Er sieht aus wie ein Storch. Er ist aber näher mit den Pelikanen verwandt."
          ] },
        { name: "Warzenschwein", tier: "das Warzenschwein", emoji: "🐗", foto: "warzenschwein",
          fakten: [
              "Die Hauer des Warzenschweins werden bis zu 30 Zentimeter lang.",
              "Es hat dicke Warzen im Gesicht. Daher kommt sein Name.",
              "Zum Fressen kniet es sich oft hin.",
              "Es lebt in der Savanne in Afrika."
          ] }
    ] },
    { land: "Madagaskar", tiere: [
        { name: "Chamäleon", tier: "das Chamäleon", emoji: "🦎", foto: "chamaeleon", kapitel: "chamaeleon",
          fakten: [
              "Die Zunge eines Chamäleons wird in einem Augenblick fast 100 Kilometer in der Stunde schnell.",
              "Ein Chamäleon wird in der Natur vier bis acht Jahre alt.",
              "Chamäleons sind eng mit den Leguanen verwandt.",
              "Das kleinste Chamäleon passt auf eine Fingerspitze.",
              "Jedes Auge schaut in eine andere Richtung.",
              "Die Farbe zeigt, wie sich das Chamäleon fühlt."
          ] },
        { name: "Fingertier", tier: "das Fingertier", emoji: "🐒", foto: "fingertier",
          fakten: [
              "Das Fingertier gehört zu den Lemuren. Es lebt nur auf Madagaskar.",
              "Es ist in der Nacht wach.",
              "Es hat einen ganz langen, dünnen Finger. Damit holt es Larven aus dem Holz.",
              "Es heißt auch Aye-Aye."
          ] },
        { name: "Katta", tier: "der Katta", emoji: "🐒", foto: "katta",
          fakten: [
              "Den Katta erkennt man am geringelten Schwanz.",
              "Kattas leben in Gruppen. Ein Weibchen führt die Gruppe an.",
              "Am liebsten fressen Kattas Früchte und Blätter.",
              "Anders als viele Lemuren ist der Katta am Tag wach."
          ] }
    ] },
    { land: "Indien", tiere: [
        { name: "Tiger", tier: "der Tiger", emoji: "🐅", foto: "tiger", kapitel: "tiger",
          fakten: [
              "Der größte Tiger ist der Sibirische Tiger. Er kann bis zu 300 Kilo wiegen.",
              "Weiße Tiger haben blaue Augen.",
              "Bei einer einzigen Mahlzeit kann ein Tiger bis zu 20 Kilo Fleisch fressen.",
              "Jeder Tiger hat ein anderes Streifenmuster.",
              "Tiger sind gute Schwimmer.",
              "Aus dem Stand springt ein Tiger fünf Meter weit."
          ] },
        { name: "Gangesgavial", tier: "der Gangesgavial", emoji: "🐊", foto: "gavial",
          fakten: [
              "Der Gangesgavial ist ein Krokodil mit einer langen, dünnen Schnauze.",
              "Er frisst vor allem Fische.",
              "Er lebt in Flüssen in Indien und Nepal.",
              "Es gibt nur noch wenige. Er ist vom Aussterben bedroht."
          ] },
        { name: "Antilope", tier: "die Hirschziegenantilope", emoji: "🦌", foto: "antilope",
          fakten: [
              "Die Hörner der Böcke sind gedreht wie ein Korkenzieher.",
              "Die starken Böcke sind fast schwarz. Die Weibchen sind hellbraun.",
              "Sie frisst vor allem Gras."
          ] }
    ] },
    { land: "China", tiere: [
        { name: "Großer Panda", tier: "der Große Panda", emoji: "🐼", foto: "panda", kapitel: "panda",
          fakten: [
              "Ein Panda frisst 12 bis 15 Stunden am Tag.",
              "Pandas machen mindestens elf verschiedene Laute.",
              "Ein Pandababy ist bei der Geburt nur ungefähr 15 Zentimeter lang.",
              "Es gibt nur noch ungefähr 1.800 wilde Pandas.",
              "An den Vorderpfoten hat der Panda einen Daumen extra.",
              "Junge Pandas warten oft oben in einem Baum auf die Mutter."
          ] },
        { name: "Roter Panda", tier: "der Rote Panda", emoji: "🐾", foto: "roter-panda",
          fakten: [
              "Der Rote Panda frisst vor allem Bambus.",
              "Mit dem Großen Panda ist er nicht nah verwandt.",
              "Er lebt in den Bergen des Himalaja und in China.",
              "In der Natur leben weniger als 10.000 Rote Pandas."
          ] },
        { name: "Kranich", tier: "der Mandschurenkranich", emoji: "🐦", foto: "kranich",
          fakten: [
              "Der Mandschurenkranich tanzt: Er springt hoch und breitet die Flügel aus.",
              "Auf dem Kopf hat er einen roten Fleck.",
              "Er gehört zu den seltensten Kranichen der Welt.",
              "Viele Menschen glauben: Er bringt Glück und ein langes Leben."
          ] }
    ] },
    { land: "Japan", tiere: [
        { name: "Schneeaffe", tier: "der Schneeaffe", emoji: "🐵", foto: "schneeaffe", kapitel: "schneeaffe",
          fakten: [
              "Im Winter fressen manche Schneeaffen auch Insekten, die im Wasser leben.",
              "Bei den Schneeaffen bleiben die Weibchen in ihrer Gruppe. Die Männchen wechseln die Gruppe.",
              "Schneeaffen fressen vor allem Pflanzen.",
              "Manche Schneeaffen baden im Winter in heißen Quellen.",
              "Kein anderer Affe lebt so weit im Norden.",
              "Ein Schneeaffe wiegt ungefähr zehn Kilo."
          ] },
        { name: "Marderhund", tier: "der Marderhund", emoji: "🐾", foto: "marderhund",
          fakten: [
              "Der Marderhund gehört zu den Hunden.",
              "Er sieht aber aus wie ein Waschbär.",
              "In Japan heißt er Tanuki."
          ] },
        { name: "Riesensalamander", tier: "der Japanische Riesensalamander", emoji: "🦎", foto: "salamander",
          fakten: [
              "Er wird bis zu anderthalb Meter lang.",
              "Dieser Riesensalamander lebt nur in Japan.",
              "Er gehört zu den Amphibien, so wie die Frösche.",
              "Nur in China leben noch größere Salamander."
          ] }
    ] },
    { land: "Thailand", tiere: [
        { name: "Gibbon", tier: "der Gibbon", emoji: "🐒", foto: "gibbon",
          fakten: [
              "Gibbons sind kleine Menschenaffen und haben keinen Schwanz.",
              "Ihre Arme sind viel länger als ihre Beine. So schwingen sie von Ast zu Ast.",
              "Mit einem Schwung schaffen sie über zehn Meter durch die Baumkronen.",
              "Gibbon-Paare singen jeden Morgen hoch im Baum laute Lieder zusammen."
          ] },
        { name: "Schuppentier", tier: "das Schuppentier", emoji: "🐾", foto: "schuppentier", kapitel: "schuppentier",
          fakten: [
              "Seine Schuppen sind aus Horn. Daraus sind auch deine Fingernägel.",
              "Es frisst Ameisen und Termiten mit seiner langen Zunge.",
              "Zähne hat es keine.",
              "Bei Gefahr rollt es sich zu einer Kugel."
          ] },
        { name: "Schlammspringer", tier: "der Schlammspringer", emoji: "🐟", foto: "schlammspringer",
          fakten: [
              "Der Schlammspringer ist ein Fisch, der an Land laufen kann.",
              "Er stützt sich dabei auf seine Flossen wie auf Arme.",
              "Seine Augen sitzen oben auf dem Kopf. So sieht er rundherum.",
              "Mit dem Schwanz stößt er sich ab und springt."
          ] }
    ] },
    { land: "Australien", tiere: [
        { name: "Känguru", tier: "das Känguru", emoji: "🦘", foto: "kaenguru", kapitel: "kaenguru",
          fakten: [
              "Der Schwanz eines Riesenkängurus kann mehr als einen Meter lang werden.",
              "Ein Kängurubaby wiegt bei der Geburt weniger als ein Gramm.",
              "Mit anderthalb Jahren ist ein Känguru erwachsen.",
              "Mit einem Sprung kommt ein Känguru mehr als acht Meter weit.",
              "Rückwärts gehen kann ein Känguru nicht.",
              "Nur die Weibchen haben einen Beutel."
          ] },
        { name: "Schnabeltier", tier: "das Schnabeltier", emoji: "🦆", foto: "schnabeltier",
          fakten: [
              "Das Schnabeltier legt Eier. Seine Jungen trinken aber Milch.",
              "Es hat einen Schnabel wie eine Ente und einen Schwanz wie ein Biber.",
              "Die Männchen haben giftige Sporne an den Hinterfüßen.",
              "Es lebt nur im Osten von Australien."
          ] },
        { name: "Dornteufel", tier: "der Dornteufel", emoji: "🦎", foto: "dornteufel",
          fakten: [
              "Der Dornteufel ist am ganzen Körper voller Stacheln.",
              "Er frisst nur Ameisen – an einem Tag Tausende.",
              "Seine Haut sammelt Wasser. Durch feine Rillen fließt es bis zum Maul.",
              "Er wird nur ungefähr 20 Zentimeter lang."
          ] }
    ] },
    { land: "Neuseeland", tiere: [
        { name: "Kiwi", tier: "der Kiwi", emoji: "🐥", foto: "kiwi", kapitel: "kiwi",
          fakten: [
              "In Neuseeland leben noch ungefähr 68.000 Kiwis.",
              "Der Schnabel eines Kiwis ist 7 bis 20 Zentimeter lang.",
              "Der Kiwi ist schon seit 1921 geschützt.",
              "Seine Flügel sind nur fünf Zentimeter lang.",
              "Ganz vorne am Schnabel sitzen die Nasenlöcher.",
              "Das Ei des Kiwis wiegt so viel wie acht Hühnereier."
          ] },
        { name: "Kakapo", tier: "der Kakapo", emoji: "🦜", foto: "kakapo",
          fakten: [
              "Der Kakapo ist ein Papagei, der nicht fliegen kann.",
              "Er ist in der Nacht wach. Sein Name bedeutet Nacht-Papagei.",
              "Er frisst vor allem Pflanzen.",
              "Im Jahr 2026 gab es nur ungefähr 325 Kakapos auf der ganzen Welt."
          ] },
        { name: "Brückenechse", tier: "die Brückenechse", emoji: "🦎", foto: "brueckenechse",
          fakten: [
              "Die Brückenechse lebt nur in Neuseeland.",
              "Ihre Verwandten lebten schon zur Zeit der Dinosaurier.",
              "Sie sieht aus wie eine Echse. Sie gehört aber zu einer eigenen Tiergruppe.",
              "Auf Maori heißt sie Tuatara. Das bedeutet: Stacheln auf dem Rücken."
          ] }
    ] },
    { land: "Antarktis", tiere: [
        { name: "Kaiserpinguin", tier: "der Kaiserpinguin", emoji: "🐧", foto: "kaiserpinguin", kapitel: "pinguin",
          fakten: [
              "Der Kaiserpinguin ist der größte Pinguin der Welt. Er wird mehr als einen Meter groß.",
              "Beim Kaiserpinguin brütet das Männchen. Es trägt das Ei auf den Füßen.",
              "Ein Kaiserpinguin ist einmal mehr als 500 Meter tief getaucht.",
              "Bei Kälte stehen Kaiserpinguine ganz eng zusammen und wärmen sich.",
              "Auf Eis und Schnee rutschen Pinguine auf dem Bauch."
          ] },
        { name: "Seeleopard", tier: "der Seeleopard", emoji: "🦭", foto: "seeleopard",
          fakten: [
              "Der Seeleopard ist eine Robbe mit Flecken – wie ein Leopard.",
              "Er jagt Pinguine, Fische und sogar junge Robben.",
              "Auch Krill frisst er. Das sind winzige Krebse."
          ] },
        { name: "Blauwal", tier: "der Blauwal", emoji: "🐋", foto: "blauwal",
          fakten: [
              "Der Blauwal ist das größte Tier der Welt. Er wird bis zu 33 Meter lang.",
              "Er frisst winzige Krebse. Sie heißen Krill. An einem Tag schafft er mehrere Tonnen.",
              "Ein Blauwal hat keine Zähne. In seinem Maul hängen Platten aus Horn."
          ] }
    ] },
    { land: "Brasilien", tiere: [
        { name: "Tukan", tier: "der Tukan", emoji: "🐦", foto: "tukan", kapitel: "tukan",
          fakten: [
              "Ein Riesentukan wird ungefähr 60 Zentimeter lang.",
              "Die Zunge des Riesentukans ist etwa 15 Zentimeter lang.",
              "Ein Riesentukan wiegt meistens weniger als ein Kilo.",
              "Tukane fressen Früchte. So verteilen sie die Samen der Pflanzen.",
              "Innen ist der Schnabel fast hohl. Darum ist er ganz leicht.",
              "Der Schnabel kühlt den Tukan, wenn es heiß ist."
          ] },
        { name: "Ameisenbär", tier: "der Große Ameisenbär", emoji: "🐜", foto: "ameisenbaer",
          fakten: [
              "Er ist der größte Ameisenbär der Welt.",
              "Er frisst Ameisen und Termiten.",
              "Das Weibchen bekommt immer nur ein Junges. Es reitet auf dem Rücken der Mutter.",
              "Er lebt am Boden und meistens allein."
          ] },
        { name: "Riesenotter", tier: "der Riesenotter", emoji: "🦦", foto: "riesenotter",
          fakten: [
              "Kein anderer Otter wird so lang wie er.",
              "Riesenotter leben in Familien und jagen zusammen.",
              "Sie sind am Tag wach. Der Fischotter bei uns jagt in der Nacht.",
              "Am liebsten fressen sie Fische."
          ] }
    ] },
    { land: "Peru", tiere: [
        { name: "Faultier", tier: "das Faultier", emoji: "🦥", foto: "faultier", kapitel: "faultier",
          fakten: [
              "Ein Faultierbaby wiegt bei der Geburt 300 bis 500 Gramm.",
              "Beim Faultier sitzt der Scheitel am Bauch. So läuft der Regen besser ab.",
              "Im Fell des Faultiers leben auch Pilze und Insekten.",
              "Ungefähr einmal in der Woche klettert das Faultier nach unten.",
              "Faultiere können gut schwimmen.",
              "Wilde Faultiere schlafen nur acht bis zehn Stunden am Tag."
          ] },
        { name: "Tamarin", tier: "der Kaiserschnurrbart-Tamarin", emoji: "🐒", foto: "tamarin",
          fakten: [
              "Dieser kleine Affe hat einen langen weißen Schnurrbart.",
              "Er ist nach dem deutschen Kaiser Wilhelm benannt. Der hatte auch einen großen Bart.",
              "Er wiegt nicht mehr als 500 Gramm.",
              "Sein Schwanz ist länger als sein Körper."
          ] },
        { name: "Brillenbär", tier: "der Brillenbär", emoji: "🐻", foto: "brillenbaer",
          fakten: [
              "Der Brillenbär hat helle Ringe um die Augen – wie eine Brille.",
              "Er ist der einzige Bär in Südamerika.",
              "Er frisst vor allem Pflanzen.",
              "Er lebt in den Bergen. Sie heißen Anden."
          ] }
    ] },
    { land: "Kanada", tiere: [
        { name: "Biber", tier: "der Biber", emoji: "🦫", foto: "biber", kapitel: "biber",
          fakten: [
              "Ein Biber schwimmt bis zu acht Kilometer in der Stunde schnell.",
              "Biber können nicht klettern.",
              "Ein Biberdamm kann bis zu anderthalb Meter hoch sein.",
              "Unter Wasser hält der Biber bis zu 15 Minuten die Luft an.",
              "Die Zähne des Bibers sind orange. Darin steckt Eisen.",
              "Der längste Biberdamm ist 850 Meter lang. Er steht in Kanada."
          ] },
        { name: "Sternmull", tier: "der Sternmull", emoji: "⭐", foto: "sternmull",
          fakten: [
              "Der Sternmull hat einen Stern aus 22 kleinen Fingern an der Nase.",
              "Damit tastet er nach Würmern und Insekten.",
              "Er ist ein Maulwurf, der gut schwimmen kann.",
              "Kaum ein Säugetier frisst so schnell wie er."
          ] },
        { name: "Baumstachler", tier: "der Baumstachler", emoji: "🦔", foto: "baumstachler",
          fakten: [
              "Der Baumstachler klettert sehr gut auf Bäume.",
              "Sein Rücken ist voller Stacheln. Damit wehrt er sich.",
              "Er ist ein Nagetier, so wie der Biber.",
              "Er frisst Blätter, Nadeln und Rinde."
          ] }
    ] },
    { land: "Grönland", tiere: [
        { name: "Eisbär", tier: "der Eisbär", emoji: "🐻‍❄️", foto: "eisbaer", kapitel: "eisbaer",
          fakten: [
              "Eisbären wälzen sich im Schnee. So machen sie ihr Fell sauber.",
              "Ein Eisbär ist einmal 687 Kilometer weit geschwommen. Dafür brauchte er neun Tage.",
              "Die meisten Eisbären leben im Norden von Kanada.",
              "Die Krallen eines Eisbären sind bis zu fünf Zentimeter lang.",
              "Unter dem weißen Fell ist die Haut des Eisbären schwarz.",
              "Die Tatzen sind bis zu 30 Zentimeter groß."
          ] },
        { name: "Narwal", tier: "der Narwal", emoji: "🦄", foto: "narwal",
          fakten: [
              "Der lange Stab des Narwals ist ein Zahn. Er wird bis zu drei Meter lang.",
              "Er lebt im kalten Meer der Arktis.",
              "Sein nächster Verwandter ist der Weißwal.",
              "Narwale verständigen sich mit Klicken und Pfeifen."
          ] },
        { name: "Grönlandhai", tier: "der Grönlandhai", emoji: "🦈", foto: "groenlandhai",
          fakten: [
              "Kein anderes Wirbeltier wird so alt: mehr als 250 Jahre.",
              "Er wird mehr als sechs Meter lang.",
              "Er lebt tief im eiskalten Meer.",
              "Erst mit mehr als 100 Jahren kann er Junge bekommen."
          ] }
    ] }
];
