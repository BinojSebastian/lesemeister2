#!/usr/bin/env python3
"""Lese-Meister Tiere: Vorlesestimme mit ElevenLabs aufnehmen.

Braucht nur Python 3.8 oder neuer, keine Zusatzpakete. Im selben Ordner müssen liegen: texte.json und stimmen.csv
Unter Windows einfach START.bat doppelklicken. Das Skript führt durch drei Schritte:
  1. Hörprobe mit der Stimme aus stimmen.csv (oder mit mehreren zum Vergleichen)
  2. Ton auswählen
  3. alle Seiten und Wörter aufnehmen und für Claude in ZIP-Dateien packen

Steht in texte.json ein Abschnitt "nachaufnahme" (Stimme und Ton), fallen Schritt 1 und 2 weg: Es werden nur die
Sätze darin aufgenommen, um einzelne Wörter zu verbessern.

Der API-Schlüssel wird beim Start abgefragt und nirgends gespeichert.
Fertige Aufnahmen bleiben liegen: Nach einem Abbruch geht es an derselben Stelle weiter.
"""
import base64, csv, getpass, hashlib, html, http.client, json, os, re, sys, threading, time, urllib.error, urllib.request, webbrowser, zipfile
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
SERVER = os.environ.get("ELEVENLABS_SERVER", "https://api.elevenlabs.io").rstrip("/")
MODELL = "eleven_v4"
TOENE = {"1": ("normal", ""), "2": ("ruhig", "[calm, slow and clear] ")}
FORMAT_SEITE, FORMAT_WORT = "mp3_44100_128", "mp3_44100_64"
PROBE_SEITE = "chamaeleon-3"
PROBE_WOERTER = ["Tiger", "Chamäleon", "Schuppentier"]
ID = r"[A-Za-z0-9]{15,40}"                     # so sieht eine Voice-ID aus
TEIL_MB = 24                                  # so groß wird eine ZIP-Datei höchstens
TEMPO = float(os.environ.get("ELEVENLABS_WARTEN", "1"))   # nur für Tests: Wartezeiten verkürzen

STOPP = threading.Event()
SPERRE = threading.Lock()
STAND = {"marken": True, "wortformat": FORMAT_WORT, "credits": 0, "zeichen": 0, "gleichzeitig": 2}
SCHLUESSEL = ""


class Abbruch(Exception):
    """Es geht nicht weiter. Der Text erklärt, was zu tun ist."""


class SchluesselFalsch(Exception):
    pass


class StimmeFehlt(Exception):
    """Diese Stimme gibt es nicht oder sie ist noch nicht unter „My Voices“."""


class GehtNicht(Exception):
    """Der Server kennt eine Einstellung nicht (Zeitmarken oder Tonformat)."""


# ---------------------------------------------------------------- Verbindung zu ElevenLabs
def fehler_lesen(roh):
    """Holt Kennung und Erklärung aus einer Fehlerantwort."""
    try:
        d = json.loads(roh).get("detail", roh)
    except (ValueError, AttributeError):
        return "", roh[:300]
    if isinstance(d, dict):
        return " ".join(str(d.get(k) or "") for k in ("status", "code", "type")).strip().lower(), str(d.get("message") or d)[:400]
    if isinstance(d, list):
        return "", "; ".join(f"{'.'.join(map(str, x.get('loc', [])))}: {x.get('msg', '')}" if isinstance(x, dict) else str(x) for x in d)[:400]
    return "", str(d)[:400]


def anfrage(pfad, daten):
    """Schickt eine Anfrage. Wartet bei Überlastung und Netzfehlern und versucht es erneut."""
    koerper = json.dumps(daten, ensure_ascii=False).encode("utf-8")
    letzter = ""
    for versuch in range(8):
        if STOPP.is_set():
            raise Abbruch("")
        req = urllib.request.Request(SERVER + pfad, data=koerper, method="POST",
                                     headers={"xi-api-key": SCHLUESSEL, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                antwort, kopf = r.read(), r.headers
            with SPERRE:
                STAND["zeichen"] += len(daten["text"])
                for name in ("character-cost", "x-character-count"):
                    if (kopf.get(name) or "").isdigit():
                        STAND["credits"] += int(kopf[name])
                        break
                if (kopf.get("maximum-concurrent-requests") or "").isdigit():
                    STAND["gleichzeitig"] = max(1, min(4, int(kopf["maximum-concurrent-requests"]) - 1))
            return antwort
        except urllib.error.HTTPError as e:
            art, info = fehler_lesen(e.read().decode("utf-8", "replace"))
            alles = (art + " " + info).lower()
            if "permission" in alles:
                raise Abbruch("Dem Schlüssel fehlt eine Erlaubnis. Leg in ElevenLabs einen neuen Schlüssel an und erlaube „Text to Speech“.\n"
                              f"Meldung: {info}")
            if "quota" in alles or "insufficient" in alles or e.code == 402:
                raise Abbruch("Das Guthaben bei ElevenLabs reicht nicht mehr.\n"
                              "Alles bisher Aufgenommene ist gespeichert. Starte START.bat wieder, sobald neues Guthaben da ist\n"
                              f"(nächster Monat oder nachgekauft), dann geht es an derselben Stelle weiter.\nMeldung: {info}")
            if "unusual_activity" in alles:
                raise Abbruch(f"ElevenLabs blockiert diese Verbindung (oft wegen VPN oder Firmennetz).\nMeldung: {info}")
            if "voice" in art or "voice_id" in alles or (e.code in (400, 403, 404) and "voice" in alles):
                raise StimmeFehlt(info)
            if "api_key" in alles or "api key" in alles or e.code == 401:
                raise SchluesselFalsch(info)
            if e.code == 429 or e.code >= 500:
                letzter = f"{e.code}: {info}"
                time.sleep(min(30, 2 ** versuch) * TEMPO)
                continue
            if e.code in (400, 404, 405, 422) and ("timestamp" in alles or "alignment" in alles or "output_format" in alles or "with-timestamps" in pfad):
                raise GehtNicht(info)
            raise Abbruch(f"ElevenLabs meldet einen Fehler ({e.code}): {info}")
        except (urllib.error.URLError, http.client.HTTPException, OSError) as e:
            letzter = str(getattr(e, "reason", e))
            time.sleep(min(30, 2 ** versuch) * TEMPO)
    raise Abbruch(f"ElevenLabs antwortet nicht. Bitte später noch einmal starten, fertige Aufnahmen bleiben.\nLetzte Meldung: {letzter}")


def saat(kennung, versuch):
    return int(hashlib.sha1(f"{kennung}/{versuch}".encode()).hexdigest()[:8], 16)


def schreibe(ziel, inhalt):
    ziel.parent.mkdir(parents=True, exist_ok=True)
    teil = ziel.with_name(ziel.name + ".teil")
    teil.write_bytes(inhalt)
    teil.replace(ziel)


# ---------------------------------------------------------------- Aufnehmen
def silben(text):
    t = re.sub(r"[^a-zäöüß ]", " ", text.lower())
    return len(re.findall(r"aa|ee|oo|ie|au|äu|eu|ei|ai|[aeiouyäöü]", t))


def sprechzeit(marken, dauer):
    """Zeit vom ersten bis zum letzten Laut in Sekunden."""
    try:
        z, a, e = marken["characters"], marken["character_start_times_seconds"], marken["character_end_times_seconds"]
        ab = z.index("]") + 1 if z[:1] == ["["] and "]" in z else 0          # Ton-Anweisung am Anfang zählt nicht mit
        laut = [i for i, c in enumerate(z) if i >= ab and c.isalpha()]
        return max(0.1, e[laut[-1]] - a[laut[0]])
    except (TypeError, KeyError, IndexError, ValueError):
        return max(0.1, dauer)


def seite_gut(text, marken, dauer):
    """Grobe Prüfung: Ist die Aufnahme so lang wie der Text, und gibt es keine merkwürdig langen Lücken?"""
    n = silben(text)
    if not n / 9 <= dauer <= n / 1.6 + 6:
        return False
    if marken:
        try:
            a, e = marken["character_start_times_seconds"], marken["character_end_times_seconds"]
            if max((a[i + 1] - e[i] for i in range(len(a) - 1)), default=0) > 3.5 or e[-1] > dauer + 1:
                return False
        except (TypeError, KeyError, IndexError):
            return False
    return True


def nimm_seite(stimme, vorsatz, seite, ziel):
    """Eine Leseseite: Tondatei (.mp3) und Zeitmarken (.json)."""
    bestes = None
    for versuch in range(3):
        daten = {"text": vorsatz + seite["text"], "model_id": MODELL, "language_code": "de", "seed": saat(seite["id"], versuch)}
        marken = None
        if STAND["marken"]:
            try:
                a = json.loads(anfrage(f"/v1/text-to-speech/{stimme}/with-timestamps?output_format={FORMAT_SEITE}", daten))
                ton, marken = base64.b64decode(a["audio_base64"]), a.get("alignment") or a.get("normalized_alignment")
            except GehtNicht:
                STAND["marken"] = False
            except (ValueError, KeyError, TypeError):
                continue                        # unvollständige Antwort
        if not STAND["marken"]:
            ton = anfrage(f"/v1/text-to-speech/{stimme}?output_format={FORMAT_SEITE}", daten)
        dauer = len(ton) * 8 / 128000
        gut = len(ton) > 2000 and seite_gut(seite["text"], marken, dauer)
        if gut or bestes is None:
            bestes = (ton, marken, dauer, versuch, gut)
        if gut:
            break
    if bestes is None:
        raise Abbruch(f"Die Antworten von ElevenLabs für die Seite {seite['id']} waren unvollständig. Bitte später noch einmal starten.")
    ton, marken, dauer, versuch, gut = bestes
    schreibe(ziel.with_suffix(".json"), json.dumps({"id": seite["id"], "text": vorsatz + seite["text"], "dauer": round(dauer, 2),
                                                    "versuch": versuch, "geprueft": gut, "marken": marken}, ensure_ascii=False).encode("utf-8"))
    schreibe(ziel, ton)


def nimm_wort(stimme, wort, ziel):
    """Ein einzelnes Wort zum Antippen."""
    lang = 1.6 + 0.35 * silben(wort["text"])
    bestes = None
    for versuch in range(3):
        daten = {"text": wort["text"], "model_id": MODELL, "language_code": "de", "seed": saat(wort["id"], versuch)}
        try:
            ton = anfrage(f"/v1/text-to-speech/{stimme}?output_format={STAND['wortformat']}", daten)
        except GehtNicht:
            STAND["wortformat"] = FORMAT_SEITE
            ton = anfrage(f"/v1/text-to-speech/{stimme}?output_format={STAND['wortformat']}", daten)
        dauer = len(ton) * 8 / (int(STAND["wortformat"].rsplit("_", 1)[1]) * 1000)
        ab = 0 if 0.3 <= dauer <= lang else abs(dauer - 1)
        if bestes is None or ab < bestes[0]:
            bestes = (ab, ton)
        if ab == 0:
            break
    schreibe(ziel, bestes[1])


# ---------------------------------------------------------------- Schritt 1: Hörprobe
SEITE_KOPF = """<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Hörprobe Lese-Meister Tiere</title><style>
body{font:17px/1.5 system-ui,Segoe UI,sans-serif;margin:0;background:#0f3d2e;color:#23402f}main{max-width:820px;margin:auto;padding:24px 16px 60px}
h1{color:#fff;margin:0 0 4px}header p{color:#d9ead9;margin:0 0 20px}.k{background:#fffdf6;border-radius:18px;padding:16px 20px;margin:0 0 16px}
.k h2{margin:0;font-size:22px;color:#14513a}.nr{display:inline-block;background:#f7941d;color:#fff;border-radius:50%;width:1.6em;height:1.6em;line-height:1.6em;text-align:center;margin-right:.4em}
.k p{margin:4px 0 10px;color:#4c6353}.z{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 0;border-top:1px solid #e3eaf1}
.z b{min-width:8.5em}.z small{color:#5c7263}.z button{font:inherit;border:0;border-radius:12px;background:#e9efe4;color:#23402f;padding:8px 14px;cursor:pointer}audio{width:300px;height:36px}.text{background:#e8f5e3;border-radius:14px;padding:12px 18px;margin:0 0 18px;white-space:pre-line}
</style><main><header><h1>Hörprobe Lese-Meister Tiere</h1>
<p>%HINWEIS%</p></header>
"""


def tempo_text(wert):
    return f"{wert:.1f}".replace(".", ",") + " Silben je Sekunde, " + (
        "sehr langsam" if wert < 2.8 else "gut zum Mitlesen" if wert <= 4.3 else "etwas schnell zum Mitlesen" if wert <= 5 else "zu schnell zum Mitlesen")


def hoerprobe(texte, stimmen):
    """Nimmt für jede Stimme eine Seite in zwei Tönen und drei Wörter auf. Gibt die Nummern der verfügbaren Stimmen zurück."""
    aus = ORDNER / "hoerprobe"
    seite = next(s for s in texte["seiten"] if s["id"] == PROBE_SEITE)
    woerter = [w for w in texte["woerter"] if w["wort"] in PROBE_WOERTER]
    hinweis = (f"{html.escape(stimmen[0]['Name'])} liest dieselbe Seite einmal normal und einmal ruhig. Such dir den Ton aus und geh dann zurück ins schwarze Fenster."
               if len(stimmen) == 1 else
               "Jede Stimme liest dieselbe Seite, einmal normal und einmal ruhig. Merke dir Nummer und Ton und geh dann zurück ins schwarze Fenster.")
    teile, gut = [SEITE_KOPF.replace("%HINWEIS%", hinweis), f'<div class="text">{html.escape(seite["text"])}</div>'], []
    for nr, s in enumerate(stimmen, 1):
        print(f"  {nr} = {s['Name']} ", end="", flush=True)
        try:
            zeilen = []
            for ton, vorsatz in TOENE.values():
                ziel = aus / f"{s['Voice-ID']}-{ton}.mp3"
                if not (ziel.exists() and ziel.with_suffix(".json").exists()):
                    nimm_seite(s["Voice-ID"], vorsatz, seite, ziel)
                print(".", end="", flush=True)
                a = json.loads(ziel.with_suffix(".json").read_text(encoding="utf-8"))
                wert = silben(seite["text"]) / sprechzeit(a["marken"], a["dauer"])
                zeilen.append(f'<div class="z"><b>Ton: {ton}</b><audio controls preload="none" src="{ziel.name}"></audio><small>{tempo_text(wert)}</small></div>')
            spieler = []
            for w in woerter:
                ziel = aus / f"{s['Voice-ID']}-{w['id']}.mp3"
                if not ziel.exists():
                    nimm_wort(s["Voice-ID"], w, ziel)
                print(".", end="", flush=True)
                spieler.append(f'<button onclick="this.nextSibling.play()">▶ {html.escape(w["wort"])}</button><audio src="{ziel.name}"></audio>')
            zeilen.append('<div class="z"><b>Einzelne Wörter</b>' + " ".join(x.replace("<audio ", '<audio style="display:none" ') for x in spieler) + "</div>")
        except StimmeFehlt as e:
            print(f" nicht verfügbar\n      In ElevenLabs unter „Voices“ in der Voice Library die ID {s['Voice-ID']} suchen und mit + hinzufügen.\n      ({e})")
            continue
        print(" fertig")
        gut.append(str(nr))
        teile.append(f'<section class="k"><h2><span class="nr">{nr}</span>{html.escape(s["Name"])}</h2><p>{html.escape(s.get("Beschreibung") or "")}</p>{"".join(zeilen)}</section>')
    if gut:
        schreibe(aus / "hoerprobe.html", ("\n".join(teile) + "</main></html>").encode("utf-8"))
    return gut


# ---------------------------------------------------------------- Schritt 3: alles aufnehmen
def ordner_fuer(wahl):
    return ORDNER / "aufnahmen" / f"{wahl['id']}-{wahl['ton']}"


def plan(texte, wahl):
    aus = ordner_fuer(wahl)
    vorsatz = dict(TOENE.values())[wahl["ton"]]
    liste = [("seite", aus / "seiten" / (s["id"] + ".mp3"), lambda z, s=s: nimm_seite(wahl["id"], vorsatz, s, z), len(vorsatz + s["text"])) for s in texte["seiten"]]
    return liste + [("wort", aus / "woerter" / (w["id"] + ".mp3"), lambda z, w=w: nimm_wort(wahl["id"], w, z), len(w["text"])) for w in texte["woerter"]]


def fertig(art, ziel):
    return ziel.exists() and (art == "wort" or ziel.with_suffix(".json").exists())


def alles(texte, wahl):
    offen = [p for p in plan(texte, wahl) if not fertig(p[0], p[1])]
    if not offen:
        return
    summe, erledigt, problem, beginn = len(offen), [0], [], time.time()
    reihe = iter(offen)

    def arbeite():
        while not STOPP.is_set():
            with SPERRE:
                p = next(reihe, None)
            if p is None:
                return
            try:
                p[2](p[1])
            except BaseException as e:          # erster Fehler hält alle an, gemeldet wird er im Hauptfenster
                with SPERRE:
                    if not problem:
                        problem.append(e)
                STOPP.set()
                return
            with SPERRE:
                erledigt[0] += 1

    faeden = [threading.Thread(target=arbeite, daemon=True) for _ in range(STAND["gleichzeitig"])]
    for f in faeden:
        f.start()
    try:
        while any(f.is_alive() for f in faeden):
            time.sleep(0.3 * TEMPO)
            n, zeit = erledigt[0], time.time() - beginn
            rest = f", noch etwa {max(1, round(zeit / n * (summe - n) / 60))} Minuten" if n >= 8 else ""
            print(f"\r  {n} von {summe} Aufnahmen fertig{rest}      ", end="", flush=True)
    except KeyboardInterrupt:
        STOPP.set()
        raise
    print()
    if problem:
        raise problem[0]


def packen(texte, wahl):
    """Packt alles Fertige in ZIP-Dateien, jede höchstens 24 MB groß."""
    kopf = "lese-meister-nachaufnahme" if texte.get("nachaufnahme") else "lese-meister-aufnahmen"
    for alt in ORDNER.glob(kopf + "-*.zip"):
        alt.unlink()
    da, fehlt = [], []
    for art, ziel, _, _ in plan(texte, wahl):
        if not fertig(art, ziel):
            fehlt.append(ziel.stem)
            continue
        da.append((ziel, "seiten/" if art == "seite" else "woerter/"))
        if art == "seite":
            da.append((ziel.with_suffix(".json"), "seiten/"))
    angaben = json.dumps({"app": texte["app"], "stimme": wahl["id"], "name": wahl["name"], "ton": wahl["ton"], "modell": MODELL,
                          "zeitmarken": STAND["marken"], "wortformat": STAND["wortformat"], "fehlt": fehlt,
                          "datum": time.strftime("%Y-%m-%d")}, ensure_ascii=False)
    pakete, groesse, z = [], 0, None
    for pfad, unter in da:
        if z is None or groesse > TEIL_MB * 1e6:
            if z:
                z.close()
            name = ORDNER / f"{kopf}-{len(pakete) + 1}.zip"
            z, groesse = zipfile.ZipFile(name, "w", zipfile.ZIP_DEFLATED), 0
            pakete.append(name)
            z.writestr("angaben.json", angaben)
            if len(pakete) == 1:
                z.write(ORDNER / "texte.json", "texte.json")
        z.write(pfad, unter + pfad.name)
        groesse += pfad.stat().st_size
    if z:
        z.close()
    return pakete, fehlt


# ---------------------------------------------------------------- Ablauf
def lies_stimmen():
    roh = (ORDNER / "stimmen.csv").read_text(encoding="utf-8-sig")
    liste = [{k.strip(): (v or "").strip() for k, v in z.items() if k} for z in csv.DictReader(roh.splitlines(), delimiter=";")]
    return [s for s in liste if re.fullmatch(ID, s.get("Voice-ID", ""))]


def frage(text, erlaubt):
    while True:
        a = input(text).strip().lower()
        if a in erlaubt:
            return a
        print("  Bitte eine von diesen Antworten eingeben:", ", ".join(erlaubt))


def frage_schluessel():
    k = re.sub(r"\s", "", os.environ.get("ELEVENLABS_API_KEY") or "")
    while not re.fullmatch(r"sk_[A-Za-z0-9_\-]{16,200}", k):
        k = re.sub(r"\s", "", getpass.getpass("ElevenLabs-Schlüssel (mit der rechten Maustaste einfügen, er bleibt unsichtbar, dann Enter): "))
        if not re.fullmatch(r"sk_[A-Za-z0-9_\-]{16,200}", k):
            print("  Das war kein Schlüssel. Er beginnt mit sk_ und ist lang. Bitte neu kopieren und mit der rechten Maustaste einfügen.")
    return k


def zahl(n):
    return f"{n:,}".replace(",", ".")


def ablauf():
    global SCHLUESSEL
    texte = json.loads((ORDNER / "texte.json").read_text(encoding="utf-8"))
    if texte.get("nachaufnahme"):
        wahl = texte["nachaufnahme"]
        offen = [p for p in plan(texte, wahl) if not fertig(p[0], p[1])]
        print("=" * 62 + f"\n  LESE-MEISTER TIERE: {wahl['name']} spricht {len(wahl['woerter'])} Wörter noch einmal\n" + "=" * 62)
        print(f"\n  {', '.join(wahl['woerter'])}\n")
        if offen:
            print(f"  {zahl(len(offen))} kurze Aufnahmen, zusammen {zahl(sum(p[3] for p in offen))} Zeichen. Das dauert etwa zwei Minuten.\n")
            SCHLUESSEL = frage_schluessel()
            alles(texte, wahl)
        return wahl, texte
    stimmen = lies_stimmen()
    if not stimmen:
        raise Abbruch("In stimmen.csv steht keine gültige Voice-ID.")
    print("=" * 62 + "\n  LESE-MEISTER TIERE: Vorlesestimme aufnehmen\n" + (f"  Stimme: {stimmen[0]['Name']}\n" if len(stimmen) == 1 else "") + "=" * 62 + "\n")
    merk = ORDNER / "auswahl.json"
    wahl = json.loads(merk.read_text(encoding="utf-8")) if merk.exists() else None
    if wahl:
        offen = sum(not fertig(p[0], p[1]) for p in plan(texte, wahl))
        if not offen:
            print(f"Alle Aufnahmen mit {wahl['name']} ({wahl['ton']}) sind fertig.")
            if frage("Neu verpacken (j) oder eine andere Stimme aufnehmen (n)? ", ["j", "n"]) == "j":
                return wahl, texte
            wahl = None
        elif frage(f"Weiter mit {wahl['name']}, Ton {wahl['ton']}? Es fehlen noch {zahl(offen)} Aufnahmen. (j = ja, n = neu auswählen) ", ["j", "n"]) == "n":
            wahl = None
    SCHLUESSEL = frage_schluessel()
    while not wahl:
        print("\nSchritt 1 von 3: Hörprobe wird aufgenommen (dauert etwa eine Minute)")
        try:
            gut = hoerprobe(texte, stimmen)
        except SchluesselFalsch as e:
            print(f"\n\n  ElevenLabs kennt diesen Schlüssel nicht. ({e})")
            os.environ.pop("ELEVENLABS_API_KEY", None)
            SCHLUESSEL = frage_schluessel()
            continue
        if not gut:
            raise Abbruch(f"{stimmen[0]['Name'] if len(stimmen) == 1 else 'Keine der Stimmen'} ist {'noch nicht ' if len(stimmen) == 1 else ''}verfügbar. Bitte in ElevenLabs zu „My Voices“ hinzufügen und neu starten.")
        webbrowser.open((ORDNER / "hoerprobe" / "hoerprobe.html").as_uri())
        print("\nSchritt 2 von 3: Anhören und auswählen\n  Die Hörprobe ist jetzt im Browser offen. Falls nicht: Ordner hoerprobe, Datei hoerprobe.html")
        a, t = "", ""
        if len(stimmen) == 1:                   # die Stimme steht schon fest, nur der Ton fehlt noch
            t = frage(f"\n  Welcher Ton gefällt dir bei {stimmen[0]['Name']} besser? 1 = normal, 2 = ruhig (0 = doch eine andere Stimme): ", list(TOENE) + ["0"])
            a = "" if t == "0" else "1"
            text = "\n  Voice-ID der anderen Stimme einfügen (0 = abbrechen): "
        else:
            for nr in gut:
                print(f"  {nr} = {stimmen[int(nr) - 1]['Name']}")
            text = "\n  Welche Stimme ist die beste? Nummer eingeben (0 = keine passt).\n  Du willst noch eine andere hören? Dann ihre Voice-ID einfügen: "
        while a not in ["0"] + gut and not re.fullmatch(ID, a):
            a = input(text).strip()
        if re.fullmatch(ID, a) and a not in gut:
            if a not in [s["Voice-ID"] for s in stimmen]:
                stimmen.append({"Name": f"Stimme {len(stimmen) + 1}", "Voice-ID": a, "Beschreibung": "Dein eigener Vorschlag."})
            continue                            # Hörprobe neu, die fertigen Proben bleiben
        if a == "0":
            raise Abbruch("In Ordnung, es wird nichts weiter aufgenommen. Schreib Claude, was an den Stimmen stört.\n"
                          "Eigene Vorschläge kannst du in stimmen.csv als neue Zeile eintragen: Name;Voice-ID;Beschreibung")
        if t not in TOENE:
            t = frage("  Welcher Ton? 1 = normal, 2 = ruhig: ", list(TOENE))
        s = stimmen[int(a) - 1]
        wahl = {"id": s["Voice-ID"], "name": s["Name"], "ton": TOENE[t][0]}
    offen = [p for p in plan(texte, wahl) if not fertig(p[0], p[1])]
    print(f"\nSchritt 3 von 3: Alles aufnehmen mit {wahl['name']}, Ton {wahl['ton']}\n  {zahl(len(offen))} Aufnahmen, zusammen {zahl(sum(p[3] for p in offen))} Zeichen.\n"
          "  Das dauert ungefähr eine halbe Stunde. Du kannst das Fenster jederzeit schließen und später weitermachen.")
    if STAND["credits"] and STAND["zeichen"]:
        print(f"  Die Hörprobe hat {zahl(STAND['credits'])} Credits gekostet, alles zusammen braucht hochgerechnet {zahl(round(sum(p[3] for p in offen) * STAND['credits'] / STAND['zeichen']))}.")
    if frage("  Jetzt starten? (j/n) ", ["j", "n"]) == "n":
        raise Abbruch("Noch nichts aufgenommen. Beim nächsten Start kannst du neu auswählen.")
    schreibe(merk, json.dumps(wahl, ensure_ascii=False).encode("utf-8"))
    try:
        alles(texte, wahl)
    except Abbruch as e:
        # Sind alle Seiten fertig und nur Wörter offen, lohnt sich das Verpacken schon
        if any(p[0] == "seite" and not fertig(p[0], p[1]) for p in plan(texte, wahl)):
            raise
        print(f"\n\n{e}\n\nAlle Leseseiten sind schon fertig, nur einzelne Wörter fehlen. Du kannst die Dateien trotzdem schon schicken.")
    return wahl, texte


def start():
    for strom in (sys.stdout, sys.stderr):
        try:
            strom.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass
    try:
        wahl, texte = ablauf()
    except (KeyboardInterrupt, EOFError):
        print("\n\nAbgebrochen. Fertige Aufnahmen bleiben. Beim nächsten Start geht es weiter.")
        return 1
    except SchluesselFalsch as e:
        print(f"\nElevenLabs kennt diesen Schlüssel nicht. Bitte START.bat neu starten und den Schlüssel noch einmal einfügen.\n({e})")
        return 1
    except StimmeFehlt as e:
        print(f"\nDie Stimme ist nicht mehr verfügbar. Bitte in ElevenLabs zu „My Voices“ hinzufügen und neu starten.\n({e})")
        return 1
    except (Abbruch, GehtNicht) as e:
        print(f"\n\n{e}")
        return 1
    print("\nWird verpackt …")
    pakete, fehlt = packen(texte, wahl)
    print(f"\nFERTIG. Lade diese {'Datei' if len(pakete) == 1 else str(len(pakete)) + ' Dateien'} in den Chat mit Claude:")
    for p in pakete:
        print(f"  {p.name}  ({p.stat().st_size / 1e6:.0f} MB)")
    if fehlt:
        print(f"Es fehlen noch {len(fehlt)} Aufnahmen. Starte START.bat dafür noch einmal.")
    if hasattr(os, "startfile"):
        os.startfile(str(ORDNER))                   # öffnet den Ordner im Explorer
    return 0


if __name__ == "__main__":
    sys.exit(start())
