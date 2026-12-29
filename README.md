# Lese-Meister Tiere (Version 3)

Lesetrainer für die 2. Klasse im Dschungel-Layout. Papagei Kiko begleitet durch vier Spiele:

- **Sichtwörter** – häufige Wörter auf einen Blick lesen
- **Silben** – Wörter in Sprechsilben lesen (blau und rot wie in der Silbenfibel)
- **Tiere** – 20 Sachtexte über Tiere aus aller Welt, je etwa 200–250 Wörter, mit Lesequiz
- **Tier-Quiz** – zehn Fragen aus allen Kapiteln, ohne Zeitdruck, wahlweise nur zu einem Tier

## So läuft ein Kapitel

1. **Schwere Wörter**: bis zu sechs lange Wörter in Silben vorher lesen (überspringbar).
2. **Lesen**: Ein angetipptes Wort wird vorgelesen und als Lese-Knackwort gemerkt. Der Knopf 👂 liest die ganze Seite
   vor, die Zeile, die gerade dran ist, leuchtet gelb; 🐢 macht es langsamer. Auf der letzten Seite liegt ein echtes
   Foto – antippen zeigt es groß.
3. **Lesequiz**: vier von acht Fragen. Nach einem Fehlversuch öffnet „Im Text nachschauen“ die Seite mit der Antwort.
4. **Knackwörter**: bis zu drei gemerkte Wörter noch einmal lesen. Nach drei richtigen Malen in Folge verschwindet ein Wort.
5. **Belohnung**: Feuer für den Ballon und eine Pfote 🐾 (höchstens eine am Tag je Kapitel, Goldrand ab drei).

| Feuer 🔥 | wofür |
|---|---|
| 3 | Kapitel gelesen (alle Seiten offen) |
| 2 / 1 | Lesequiz: alle vier / mindestens zwei Fragen beim ersten Versuch richtig |
| 1 | eine Runde Sichtwörter oder Silben |
| 1 | ein Tier-Quiz |

Wurde mehr als die Hälfte der Seiten vorgelesen, fragt die App am Ende, ob das Kind das Kapitel auch selbst gelesen hat.
Nur dann gibt es Feuer und Pfote fürs Lesen.

Alle vier Feuer landet der Heißluftballon in einem neuen Land, 60 Feuer sind eine Weltreise. Pro Runde geht es
höchstens ein Land weiter, übriges Feuer wird gespart. Es gibt drei Weltreisen mit je 15 Ländern und jedes Mal
anderen Tieren – mit echtem Foto und Fakten im Reisepass. Danach beginnt es mit neuen Fakten von vorn.

Die App ist eine einzelne Seite (`index.html`) ohne Server, ohne Anmeldung und ohne Werbung.
Alle Fortschritte bleiben auf dem Gerät.

## Hochladen in ein neues GitHub-Repo

1. Auf github.com ein neues, leeres Repo anlegen (z. B. `lesemeister-tiere`, öffentlich).
2. Die ZIP-Datei entpacken.
3. Im Repo **Add file › Upload files** wählen und den **Inhalt** des entpackten Ordners hineinziehen
   (also `index.html`, `icon-180.png`, die Ordner `daten`, `bilder` und `werkzeug` und die übrigen Dateien –
   nicht den Ordner selbst). **Commit changes**.
4. **Settings › Pages**: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, **Save**.
5. Nach ein bis zwei Minuten läuft die App unter `https://<benutzer>.github.io/<repo-name>/`.

Am iPad: Adresse in Safari öffnen, **Teilen › Zum Home-Bildschirm**. Das Symbol ist Kiko.
Die alte Weltall-App bleibt unberührt; beide Apps speichern ihre Daten getrennt.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | die App (Layout, Spiele, Weltreise, Einstellungen) |
| `sw.js` | Service Worker: hält App, Symbol, alle Daten (auch die Stimme) und die Fotos für den Offline-Start auf dem Gerät |
| `daten/sichtwoerter.js` | Wortlisten für das Sichtwörter-Spiel |
| `daten/silben.js` | Wortlisten für das Silben-Spiel |
| `daten/tier-texte.js` | die 20 Kapitel mit je acht Quizfragen |
| `daten/silben-texte.js` | geprüfte Silben für jedes Wort der Kapitel |
| `daten/reisen.js` | Länder, Tiere und Fakten der drei Weltreisen |
| `daten/bilder.js` | die 121 Szenen zu den Seiten (Himmel, Landschaft, wo welches Tier steht) |
| `daten/zeichnungen.js` | die gezeichneten Tiere als Formen (nicht von Hand ändern) |
| `daten/fotos.js`, `bilder/` | 50 Naturfotos mit Bildnachweisen; `bilder/klein/` = Stempelbilder |
| `daten/stimmen.json` | Verzeichnis der Aufnahmen: wo welches Wort liegt, wann welche Zeile gesprochen wird |
| `daten/stimme-bastian.bin` | Stimme „Bastian“: alle einzelnen Wörter |
| `daten/stimme-bastian-<kapitel>.bin` | Stimme „Bastian“: die sechs oder sieben Seiten eines Kapitels |
| `daten/stimme-eva.bin` | bisherige Stimme „Eva“, wählbar unter ⚙️ und Ersatz für fehlende Wörter |
| `LERNINHALTE.md` | Regeln, Schwierigkeit und alle Quellen der Fakten |
| `werkzeug/` | Hilfsskripte (Silben prüfen, Texte für die Aufnahme sammeln, Stimmen einbauen); `aufnahme-paket/` nimmt unter Windows mit ElevenLabs auf |

## Inhalte ändern

- **Wörter**: in `daten/sichtwoerter.js` und `daten/silben.js` einfach in die Listen schreiben.
- **Texte**: in `daten/tier-texte.js`. Der Aufbau ist oben in der Datei erklärt.
  Jedes neue Wort braucht einen Eintrag in `daten/silben-texte.js`. Fehlende Wörter zeigt die App
  unter ⚙️ › Bibliothek › Texte an; `node werkzeug/silben-pruefen.js` listet sie ebenfalls.
- **Quiz**: Jede Frage braucht die Seite mit der Antwort (`seite`) und den Satz, der sie belegt (`satz`).
- **Weltreise**: Tiere und Fakten in `daten/reisen.js`. Reihenfolge und Anzahl der Länder nicht ändern.
- **Fotos**: nur gemeinfreie, CC0- oder CC-BY-Fotos. JPG im Format 3:2 (bis 1280 Punkte breit) in `bilder/` legen, dazu ein
  quadratisches mit 170 Punkten und gleichem Namen in `bilder/klein/`, und in `daten/fotos.js` mit Fotograf und Lizenz eintragen.
- **Fakten**: nur Belegtes aufnehmen und die Quellen in `LERNINHALTE.md` eintragen.
- **Vorlesestimme „Bastian“** (ElevenLabs): Wird der Text einer Seite geändert, passt ihre Aufnahme nicht mehr. Die App
  merkt das an einer Prüfsumme und zeigt dort den Knopf 👂 nicht, bis die Seite neu aufgenommen ist. `node
  werkzeug/aufnahme-texte.js > werkzeug/aufnahme-paket/texte.json` sammelt alle Texte, `START.bat` im selben Ordner nimmt
  sie auf, `werkzeug/stimme-einbauen.py` baut die Aufnahmen ein (Anleitung oben in den Dateien).
- **Einzelne Wörter abhören**: ElevenLabs liest Wörter, die es auch auf Englisch gibt, allein stehend manchmal englisch
  (Tiger, Wind, Rose). In ganzen Sätzen passiert das nicht. Solche Wörter besser in einem deutschen Satz aufnehmen und
  herausschneiden.
- **Stimme „Eva“**: `werkzeug/stimmen-aufnehmen.py` (Anleitung oben in der Datei). Wörter ohne Bastian-Aufnahme liest
  Eva, Wörter ohne jede Aufnahme die Stimme des Geräts.
  Schon vorhandene Aufnahmen bleiben erhalten. `--pruefen` hört alle Aufnahmen ab und listet
  undeutliche, `--neu unsicher` (oder `--neu Wort1,Wort2`) nimmt genau diese neu auf.

## Silben

Die Silben folgen der Schulfibel „ABC der Tiere – Die Silbenfibel“ (E-sel, O-ma, hi-nein, Rü-cken,
Fens-ter). Unter ⚙️ › Spiel gibt es den Schalter **Einzelne Selbstlaute abtrennen**:
an = wie in der Fibel (E-sel, a-ber), aus = Esel, aber in einer Farbe.

## Lizenzen

Stimme: siehe `STIMMEN-LIZENZ.txt`. Fotos und Vorlagen der Zeichnungen: siehe `daten/fotos.js` und in der App
⚙️ › Bildnachweise.
