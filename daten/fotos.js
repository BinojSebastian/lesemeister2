/* =====================================================================
   LESE-MEISTER TIERE – NATURFOTOS UND BILDNACHWEISE
   =====================================================================
   Jedes Foto liegt als JPG im Ordner bilder/ (höchstens 800 Punkte breit).
   Es dürfen nur Fotos hinein, die jeder benutzen darf: gemeinfrei, CC0 oder
   CC BY. Bei CC BY müssen Fotograf, Quelle und Lizenz genannt werden – das
   macht die App unter ⚙️ › Bibliothek › Bildnachweise.
   Alle Fotos wurden zugeschnitten und verkleinert.

   So kommt ein neues Foto dazu:
   1. JPG in den Ordner bilder/ legen, Name klein und ohne Umlaute.
   2. Hier eine Zeile ergänzen: Kennung, Tier, Fotograf, Quelle, Lizenz.
   3. In tier-texte.js oder reisen.js mit foto: "kennung" benutzen.
   hinweis (darf fehlen) steht im Reisepass klein unter dem Foto.
   ===================================================================== */
window.LESE_MEISTER = window.LESE_MEISTER || {};   // diese Zeile nicht ändern

LESE_MEISTER.fotos = {
    "wolf": { datei: "bilder/wolf.jpg", tier: "Wolf", von: "Andrew Simon", quelle: "https://www.inaturalist.org/observations/98095443", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "elefant": { datei: "bilder/elefant.jpg", tier: "Afrikanischer Elefant", von: "dhfischer", quelle: "https://www.inaturalist.org/observations/58665742", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "giraffe": { datei: "bilder/giraffe.jpg", tier: "Giraffe", von: "Manuel Schwarz", quelle: "https://www.inaturalist.org/observations/50387811", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "chamaeleon": { datei: "bilder/chamaeleon.jpg", tier: "Pantherchamäleon", von: "Piotr Lukasik", quelle: "https://www.inaturalist.org/observations/146254339", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "tiger": { datei: "bilder/tiger.jpg", tier: "Tiger", von: "Morten Ross", quelle: "https://www.inaturalist.org/observations/130812220", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "panda": { datei: "bilder/panda.jpg", tier: "Großer Panda", von: "Jonathan Maitrot", quelle: "https://www.inaturalist.org/observations/256212558", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "schneeaffe": { datei: "bilder/schneeaffe.jpg", tier: "Schneeaffe", von: "Michael Berardozzi", quelle: "https://www.inaturalist.org/observations/142592127", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "gibbon": { datei: "bilder/gibbon.jpg", tier: "Gibbon", von: "Ian Dugdale", quelle: "https://www.inaturalist.org/observations/302041671", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "kaenguru": { datei: "bilder/kaenguru.jpg", tier: "Rotes Riesenkänguru", von: "avocat", quelle: "https://www.inaturalist.org/observations/250230032", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "kiwi": { datei: "bilder/kiwi.jpg", tier: "Kiwi", von: "Genevieve Early", quelle: "https://www.inaturalist.org/observations/263737931", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "kaiserpinguin": { datei: "bilder/kaiserpinguin.jpg", tier: "Kaiserpinguine", von: "John Barkla", quelle: "https://www.inaturalist.org/observations/2606935", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "tukan": { datei: "bilder/tukan.jpg", tier: "Riesentukane", von: "Diogo Luiz", quelle: "https://www.inaturalist.org/observations/59738495", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "faultier": { datei: "bilder/faultier.jpg", tier: "Faultier mit Jungtier", von: "Thomaz de Carvalho Callado", quelle: "https://www.inaturalist.org/observations/173122648", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "biber": { datei: "bilder/biber.jpg", tier: "Biber", von: "Agustin Aga", quelle: "https://www.inaturalist.org/observations/337321454", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "eisbaer": { datei: "bilder/eisbaer.jpg", tier: "Eisbär", von: "steve b", quelle: "https://www.inaturalist.org/observations/179552115", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "eisvogel": { datei: "bilder/eisvogel.jpg", tier: "Eisvogel", von: "Alexis Lours", quelle: "https://www.inaturalist.org/observations/98375354", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "nacktmull": { datei: "bilder/nacktmull.jpg", tier: "Nacktmull", von: "Matthew Inabinett", quelle: "https://www.inaturalist.org/observations/296656839", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "schuhschnabel": { datei: "bilder/schuhschnabel.jpg", tier: "Schuhschnabel", von: "Annika Lindqvist", quelle: "https://www.inaturalist.org/observations/31013216", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "fingertier": { datei: "bilder/fingertier.jpg", tier: "Fingertier", von: "novvictan", quelle: "https://www.inaturalist.org/observations/103390543", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "gavial": { datei: "bilder/gavial.jpg", tier: "Gangesgavial", von: "Fábio Olmos", quelle: "https://www.inaturalist.org/observations/46537910", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "roter-panda": { datei: "bilder/roter-panda.jpg", tier: "Roter Panda", von: "steve b", quelle: "https://www.inaturalist.org/observations/290949501", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "marderhund": { datei: "bilder/marderhund.jpg", tier: "Marderhund", von: "WATANABE Hitoshi", quelle: "https://www.inaturalist.org/observations/143996182", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "schuppentier": { datei: "bilder/schuppentier.jpg", tier: "Schuppentier", von: "flowcomm", quelle: "https://www.flickr.com/photos/flowcomm/51841686965/", lizenz: "CC BY 2.0", lizenzUrl: "https://creativecommons.org/licenses/by/2.0/", hinweis: "Das Schuppentier auf dem Foto lebt in Afrika." },
    "schnabeltier": { datei: "bilder/schnabeltier.jpg", tier: "Schnabeltier", von: "garywwilson", quelle: "https://www.inaturalist.org/observations/67233845", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "kakapo": { datei: "bilder/kakapo.jpg", tier: "Kakapo", von: "M Rutherford", quelle: "https://www.inaturalist.org/observations/92977963", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "seeleopard": { datei: "bilder/seeleopard.jpg", tier: "Seeleopard", von: "Sebastián Saiter V.", quelle: "https://www.inaturalist.org/observations/211960154", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "ameisenbaer": { datei: "bilder/ameisenbaer.jpg", tier: "Großer Ameisenbär mit Jungtier", von: "djcooker", quelle: "https://www.inaturalist.org/observations/196473595", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "tamarin": { datei: "bilder/tamarin.jpg", tier: "Kaiserschnurrbart-Tamarin", von: "NINA WENÓLI", quelle: "https://www.inaturalist.org/observations/317412935", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "sternmull": { datei: "bilder/sternmull.jpg", tier: "Sternmull", von: "US National Park Service", quelle: "https://www.pbs.org/wnet/nature/star-nosed-mole-fact-sheet/466/", lizenz: "gemeinfrei", lizenzUrl: "" },
    "narwal": { datei: "bilder/narwal.jpg", tier: "Narwal", von: "steve b", quelle: "https://www.inaturalist.org/observations/313224281", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "hamster": { datei: "bilder/hamster.jpg", tier: "Feldhamster", von: "Christoph Moning", quelle: "https://www.inaturalist.org/observations/56936750", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "toko": { datei: "bilder/toko.jpg", tier: "Von-der-Decken-Toko", von: "Henggang Cui", quelle: "https://www.inaturalist.org/observations/177748319", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "warzenschwein": { datei: "bilder/warzenschwein.jpg", tier: "Warzenschwein", von: "Pirataber", quelle: "https://www.inaturalist.org/observations/58413133", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "katta": { datei: "bilder/katta.jpg", tier: "Katta", von: "Dan Vickers", quelle: "https://www.inaturalist.org/observations/244512080", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "antilope": { datei: "bilder/antilope.jpg", tier: "Hirschziegenantilope", von: "Ramesh Shenai", quelle: "https://www.inaturalist.org/observations/331937618", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "salamander": { datei: "bilder/salamander.jpg", tier: "Japanischer Riesensalamander", von: "Ken-ichi Ueda", quelle: "https://www.inaturalist.org/observations/295734850", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "kranich": { datei: "bilder/kranich.jpg", tier: "Mandschurenkraniche", von: "Austin 0201", quelle: "https://www.inaturalist.org/observations/9600943", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "schlammspringer": { datei: "bilder/schlammspringer.jpg", tier: "Schlammspringer", von: "Jared Shorma", quelle: "https://www.inaturalist.org/observations/406956913", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/", hinweis: "Das Foto zeigt einen Schlammspringer aus Hongkong." },
    "dornteufel": { datei: "bilder/dornteufel.jpg", tier: "Dornteufel", von: "dhfischer", quelle: "https://www.inaturalist.org/observations/91186315", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "brueckenechse": { datei: "bilder/brueckenechse.jpg", tier: "Brückenechse", von: "wild_wind", quelle: "https://www.inaturalist.org/observations/71977734", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "blauwal": { datei: "bilder/blauwal.jpg", tier: "Blauwal", von: "steve b", quelle: "https://www.inaturalist.org/observations/150778745", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "riesenotter": { datei: "bilder/riesenotter.jpg", tier: "Riesenotter", von: "avocat", quelle: "https://www.inaturalist.org/observations/8049516", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "brillenbaer": { datei: "bilder/brillenbaer.jpg", tier: "Brillenbär", von: "Naturalist Tours", quelle: "https://www.inaturalist.org/observations/133361772", lizenz: "CC0 1.0", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    "baumstachler": { datei: "bilder/baumstachler.jpg", tier: "Baumstachler", von: "Douglas Godard", quelle: "https://www.inaturalist.org/observations/89164413", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "groenlandhai": { datei: "bilder/groenlandhai.jpg", tier: "Grönlandhai", von: "NOAA Okeanos Explorer Program, 2013", quelle: "https://www.noaa.gov/digital-library", lizenz: "gemeinfrei", lizenzUrl: "" },
    "hai": { datei: "bilder/hai.jpg", tier: "Weißer Hai", von: "Michel Frisch", quelle: "https://www.inaturalist.org/observations/66241741", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "krokodil": { datei: "bilder/krokodil.jpg", tier: "Nilkrokodil", von: "Tony King", quelle: "https://www.inaturalist.org/observations/341574883", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    "gecko": { datei: "bilder/gecko.jpg", tier: "Tokehs", von: "Kseniia Marianna Prondzynska", quelle: "https://www.inaturalist.org/observations/246462327", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" }
};
