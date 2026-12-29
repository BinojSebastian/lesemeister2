"""Baut die Aufnahmen der Vorlesestimme in den Lese-Meister ein.

Eingabe: die Dateien lese-meister-aufnahmen-1.zip, -2.zip … aus dem Aufnahmepaket (werkzeug/aufnahme-paket).
Ergebnis im Ordner daten/ der App:
  stimme-<id>.bin              alle einzelnen Wörter hintereinander (MP3), zum Antippen
  stimme-<id>-<kapitel>.bin    die Leseseiten eines Kapitels hintereinander (MP3)
  stimmen.json                 Eintrag der Stimme und unter "vorlesen" zu jeder Seite: Position, Länge und die
                               Zeiten, zu denen jede Zeile gesprochen wird (für die gelb leuchtende Zeile)

Aufruf (Python 3 mit numpy, dazu ffmpeg):
  python3 werkzeug/stimme-einbauen.py --id bastian --name Bastian AUFNAHMEN.zip [weitere.zip …] [--app .] [--nur-pruefen]
      [--erkennung <Ordner sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8>]   hört jede Aufnahme mit Spracherkennung ab
                                                       (braucht sherpa-onnx; Modell: GitHub k2-fsa/sherpa-onnx, asr-models)
      [--ohne w0012,wolf-3]                            lässt schlechte Aufnahmen weg (dann liest die bisherige Stimme)
      [--aus-seite w0260=krokodil-1@19.86-20.32]       nimmt ein Wort stattdessen aus einer Seite (Sekunden in deren Aufnahme)

Die Spracherkennung springt auch ein, wenn der Anbieter keine Zeitmarken mitgeschickt hat.
Was mit jeder Aufnahme passiert: Stille am Anfang und Ende kürzen, alle gleich laut machen, als MP3 speichern.
Seiten, deren Text sich seit der Aufnahme geändert hat, erkennt die App an der Prüfsumme und bietet sie nicht an.
"""
import argparse, difflib, hashlib, json, os, re, subprocess, sys, tempfile, zipfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np

SR = 44100
ZIEL_LAUT = -19.0          # mittlere Lautheit der Sprache in dB (RMS der lauten Stellen)
SEITE_KBIT, WORT_KBIT = 64, 64
VORLAUF, NACHLAUF = 0.10, 0.30


def lies_ton(pfad):
    roh = subprocess.run(["ffmpeg", "-v", "error", "-i", pfad, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(roh, np.float32).copy()


def als_mp3(x, kbit):
    # -write_xing 0: ohne Kopfrahmen, damit die Zeiten beim Abspielen genau stimmen
    roh = np.clip(x, -1, 1).astype(np.float32).tobytes()
    return subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", f"{kbit}k", "-write_xing", "0",
                           "-id3v2_version", "0", "-f", "mp3", "-"], input=roh, capture_output=True, check=True).stdout


def pegel(x, ms=20):
    n = int(SR * ms / 1000)
    m = max(1, len(x) // n)
    x = np.pad(x, (0, max(0, n - len(x))))
    return 20 * np.log10(np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)) + 1e-7), ms / 1000


def zuschneiden(x):
    """Gleich laut machen und Stille an den Rändern kürzen. Gibt Ton und die Verschiebung der Zeiten zurück."""
    h, s = pegel(x)
    spitze = np.percentile(h, 95)
    laut = np.where(h > spitze - 38)[0]
    a = max(0, laut[0] * s - VORLAUF) if len(laut) else 0
    e = min(len(x) / SR, (laut[-1] + 1) * s + NACHLAUF) if len(laut) else len(x) / SR
    y = x[int(a * SR):int(e * SR)].copy()
    sprache = h[h > spitze - 20]
    y *= 10 ** ((ZIEL_LAUT - (20 * np.log10(np.sqrt(np.mean(10 ** (sprache / 10)))))) / 20)
    gipfel = np.abs(y).max()
    if gipfel > 0.89:                                     # nie übersteuern
        y = np.tanh(y / 0.89 * 0.9) / np.tanh(0.9 * gipfel / 0.89) * 0.89 if gipfel < 1.6 else y * 0.89 / gipfel
    n = int(0.008 * SR)                                   # weiche Kanten, damit nichts knackt
    y[:n] *= np.linspace(0, 1, n)
    y[-n:] *= np.linspace(1, 0, n)
    return y, a


def zeiten_je_zeichen(text, marken):
    """Ordnet jedem Zeichen des Sprechtextes Anfang und Ende in Sekunden zu."""
    paare = [(c, p, q) for t, p, q in zip(marken["characters"], marken["character_start_times_seconds"], marken["character_end_times_seconds"]) for c in t]
    z = "".join(p[0] for p in paare)
    start = z.find(text)
    if start >= 0:
        return [p[1] for p in paare[start:start + len(text)]], [p[2] for p in paare[start:start + len(text)]]
    # Der Wortlaut weicht etwas ab (Zahlen, Satzzeichen): gleiche Buchstaben zuordnen, Lücken gleichmäßig füllen
    A, E = [np.nan] * len(text), [np.nan] * len(text)
    for b in difflib.SequenceMatcher(None, text.lower(), z.lower(), autojunk=False).get_matching_blocks():
        for i in range(b.size):
            if text[b.a + i].isalpha():
                A[b.a + i], E[b.a + i] = paare[b.b + i][1:]
    ok = [i for i in range(len(text)) if not np.isnan(A[i])]
    if len(ok) < 0.6 * sum(c.isalpha() for c in text):
        raise ValueError(f"Aufnahme passt nicht zum Text „{text[:40]} …“")
    return list(np.interp(range(len(text)), ok, [A[i] for i in ok])), list(np.interp(range(len(text)), ok, [E[i] for i in ok]))


def zeilenzeiten(seite, marken):
    A, E = zeiten_je_zeichen(seite["text"], marken)
    raus = []
    for teil in seite["teile"]:
        for von, bis in teil["zeilen"]:
            idx = [i for i in range(von, bis) if seite["text"][i].isalpha()]
            raus.append([float(A[idx[0]]), float(E[idx[-1]])])
    for i in range(1, len(raus)):
        if raus[i][0] < raus[i - 1][0]:
            raise ValueError(f"{seite['id']}: Zeiten laufen rückwärts")
    return raus


# ---------------------------------------------------------------- Prüfung mit Spracherkennung
EINER = ("null ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn").split()
ZEHNER = "- - zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split()


def zahlwort(z):
    """Wie in aufnahme-texte.js: Die Erkennung schreibt Ziffern, aufgenommen wurden Wörter."""
    n = int(z.replace(".", ""))
    bis99 = lambda k: EINER[k] if k < 20 else (EINER[k % 10] + "und" if k % 10 else "") + ZEHNER[k // 10]
    bis999 = lambda k: (("" if k // 100 == 1 else EINER[k // 100]) + "hundert" if k > 99 else "") + (bis99(k % 100) if k % 100 else "")
    if n > 999999 or n == 0:
        return z
    if n == 1:
        return "eins"
    if n < 1000:
        return bis999(n)
    if 1100 <= n < 2000 and "." not in z:
        return EINER[n // 100] + "hundert" + (bis99(n % 100) if n % 100 else "")
    return ("ein" if n // 1000 == 1 else bis999(n // 1000)) + "tausend" + (bis999(n % 1000) if n % 1000 else "")


def woerter_von(t):
    t = re.sub(r"\[[^\]]*\]", " ", t)
    t = re.sub(r"[0-9]+(?:\.[0-9]{3})*", lambda m: zahlwort(m.group(0)), t)
    return re.findall(r"[a-zäöü]+", t.lower().replace("ß", "ss"))


def baue_erkennung(ordner):
    import sherpa_onnx
    d = lambda n: os.path.join(ordner, n)
    return sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d("encoder.int8.onnx"), decoder=d("decoder.int8.onnx"), joiner=d("joiner.int8.onnx"),
                                                         tokens=d("tokens.txt"), num_threads=os.cpu_count() or 2, model_type="nemo_transducer")


def hoere(erkenner, x):
    """Gibt den verstandenen Text und Zeitmarken je Zeichen zurück."""
    y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype(np.float32)
    s = erkenner.create_stream()
    s.accept_waveform(16000, y)
    erkenner.decode_stream(s)
    q, z, a, e = s.result, [], [], []
    zeiten = list(q.timestamps) + [len(x) / SR]
    for i, t in enumerate(q.tokens):
        dauer = min(0.4, zeiten[i + 1] - zeiten[i])
        for k, c in enumerate(t):
            z.append(c)
            a.append(zeiten[i] + dauer * k / len(t))
            e.append(zeiten[i] + dauer * (k + 1) / len(t))
    return q.text, dict(characters=z, character_start_times_seconds=a, character_end_times_seconds=e)


def unterschiede(soll, ist):
    """Abweichende Stellen; zusammen oder getrennt geschrieben ist egal."""
    a, b = woerter_von(soll), woerter_von(ist)
    return [(" ".join(a[i1:i2]), " ".join(b[j1:j2])) for art, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes()
            if art != "equal" and "".join(a[i1:i2]) != "".join(b[j1:j2])]


def pruefe_woerter(erkenner, W):
    """Hört die Wörter in Zehnergruppen ab. Was dabei auffällt, wird noch einmal einzeln gehört."""
    pause = np.zeros(int(0.7 * SR), np.float32)
    verdacht = []
    for g in range(0, len(W), 10):
        gruppe = W[g:g + 10]
        ist = woerter_von(hoere(erkenner, np.concatenate([pause] + [t for _, y in gruppe for t in (y, pause)]))[0])
        soll = [woerter_von(w["text"]) for w, _ in gruppe]
        flach = [(k, i) for i, teile in enumerate(soll) for k in teile]
        gut = set(range(len(gruppe)))
        for art, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [f[0] for f in flach], ist, autojunk=False).get_opcodes():
            if art != "equal" and "".join(f[0] for f in flach[i1:i2]) != "".join(ist[j1:j2]):
                gut -= {f[1] for f in flach[i1:i2]}
        verdacht += [gruppe[i] for i in range(len(gruppe)) if i not in gut]
    raus = []
    for w, y in verdacht:
        ist = hoere(erkenner, np.concatenate([pause, y, pause]))[0]
        if "".join(woerter_von(ist)) != "".join(woerter_von(w["text"])):
            raus.append((w, ist))
    return raus


# ---------------------------------------------------------------- Ablauf
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("zip", nargs="+")
    p.add_argument("--id", required=True)
    p.add_argument("--name", required=True)
    p.add_argument("--app", default=".")
    p.add_argument("--erkennung")
    p.add_argument("--ohne", default="")
    p.add_argument("--aus-seite", default="")
    p.add_argument("--nur-pruefen", action="store_true")
    a = p.parse_args()
    if not re.fullmatch(r"[a-z0-9]+", a.id):
        sys.exit("--id darf nur kleine Buchstaben und Ziffern haben.")
    tmp = tempfile.mkdtemp(prefix="stimme-")
    for z in a.zip:
        with zipfile.ZipFile(z) as q:
            for n in q.namelist():
                if not re.fullmatch(r"(seiten|woerter)/[a-z0-9-]+\.(mp3|json)|angaben\.json|texte\.json", n):
                    sys.exit(f"Unerwartete Datei in {z}: {n}")
            q.extractall(tmp)
    angaben, texte = (json.load(open(os.path.join(tmp, n), encoding="utf-8")) for n in ("angaben.json", "texte.json"))
    ohne = {x.strip() for x in a.ohne.split(",") if x.strip()}
    print(f"Aufgenommen mit {angaben['name']} ({angaben['stimme']}), Ton {angaben['ton']}, Modell {angaben['modell']}, {angaben['datum']}")
    da = lambda unter, kennung: kennung not in ohne and os.path.exists(os.path.join(tmp, unter, kennung + ".mp3"))
    seiten = [s for s in texte["seiten"] if da("seiten", s["id"])]
    woerter = [w for w in texte["woerter"] if da("woerter", w["id"])]
    print(f"{len(seiten)} von {len(texte['seiten'])} Seiten, {len(woerter)} von {len(texte['woerter'])} Wörtern")

    ohr = baue_erkennung(a.erkennung) if a.erkennung else None

    def eine_seite(s):
        x = lies_ton(os.path.join(tmp, "seiten", s["id"] + ".mp3"))
        info = json.load(open(os.path.join(tmp, "seiten", s["id"] + ".json"), encoding="utf-8"))
        y, weg = zuschneiden(x)
        ende = len(y) / SR
        rund = lambda zeiten, ab: [[round(min(ende, max(0, t - ab)), 2) for t in z] for z in zeiten]
        return s, y, rund(zeilenzeiten(s, info["marken"]), weg) if info.get("marken") else None

    schnitte = {k: re.fullmatch(r"([a-z]+-\d+)@([\d.]+)-([\d.]+)", v).groups() for k, v in (x.split("=") for x in a.aus_seite.split(",") if x)}

    def ein_wort(w):
        if w["id"] in schnitte:
            seite, von, bis = schnitte[w["id"]]
            return w, zuschneiden(lies_ton(os.path.join(tmp, "seiten", seite + ".mp3"))[int(float(von) * SR):int(float(bis) * SR)])[0]
        return w, zuschneiden(lies_ton(os.path.join(tmp, "woerter", w["id"] + ".mp3")))[0]

    with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
        S = list(pool.map(eine_seite, seiten))
        W = list(pool.map(ein_wort, woerter))
    if ohr:
        print("\nSpracherkennung, Seiten:")
        neu, treffer, versatz = [], 0, []
        for s, y, zeiten in S:
            gehoert, marken = hoere(ohr, y)
            anders = unterschiede(s["text"], gehoert)
            treffer += not anders
            if anders:
                print(f"  {s['id']}: " + " | ".join(f"„{x}“ → „{z}“" for x, z in anders))
            try:
                eigene = [[round(t, 2) for t in z] for z in zeilenzeiten(s, marken)]
            except ValueError as e:
                print(f"  {s['id']}: {e}")
                eigene = None
            if zeiten and eigene:
                versatz += [z[0] - q[0] for z, q in zip(zeiten, eigene)]
            neu.append((s, y, zeiten or eigene))
        S = neu
        print(f"  {treffer} von {len(S)} Seiten Wort für Wort verstanden")
        if versatz:
            print(f"  Zeilenanfänge, Unterschied Zeitmarken zu Erkennung: im Mittel {np.median(versatz):+.2f} s, bei 95 % höchstens {np.percentile(np.abs(versatz), 95):.2f} s")
        print("\nSpracherkennung, Wörter:")
        schlecht = pruefe_woerter(ohr, W)
        for w, ist in schlecht:
            print(f"  {w['id']} „{w['wort']}“ → „{ist}“")
        print(f"  {len(W) - len(schlecht)} von {len(W)} Wörtern verstanden")
    ohne_zeit = [s["id"] for s, _, z in S if z is None]
    if ohne_zeit:
        print("OHNE ZEITMARKEN (nicht eingebaut):", len(ohne_zeit), "Seiten, z. B.", ohne_zeit[:5])
    dauer = [len(y) / SR for _, y, _ in S]
    print(f"\nSeiten: {sum(dauer) / 60:.1f} Minuten, je Seite {min(dauer):.0f}–{max(dauer):.0f} s; Wörter: {sum(len(y) for _, y in W) / SR / 60:.1f} Minuten")
    if a.nur_pruefen:
        return

    # Pakete schreiben
    ziel = os.path.join(a.app, "daten")
    pfad = os.path.join(ziel, "stimmen.json")
    m = json.load(open(pfad, encoding="utf-8"))
    alt = {s["datei"] for s in m["stimmen"] if s["id"] == a.id} | {k["datei"] for k in m.get("vorlesen", {}).get("kapitel", {}).values()}

    def paket(datei, stuecke):
        with open(os.path.join(ziel, datei), "wb") as f:
            f.write(b"".join(stuecke))
        return hashlib.sha1(b"".join(stuecke)).hexdigest()[:10]

    with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
        wm = list(pool.map(lambda x: als_mp3(x[1], WORT_KBIT), W))
        sm = list(pool.map(lambda x: als_mp3(x[1], SEITE_KBIT), S))
    eintraege, pos = {}, 0
    for (w, _), b in sorted(zip(W, wm), key=lambda t: t[0][0]["wort"]):
        eintraege[w["wort"]] = [pos, len(b)]
        pos += len(b)
    datei = f"stimme-{a.id}.bin"
    version = paket(datei, [b for (w, _), b in sorted(zip(W, wm), key=lambda t: t[0][0]["wort"])])
    m["standard"] = a.id                                  # die App nimmt diese Stimme einmal als neue Vorgabe
    m["stimmen"] = [dict(id=a.id, name=a.name, datei=datei, version=version, eintraege=eintraege)] + [s for s in m["stimmen"] if s["id"] != a.id]
    kapitel, neu = {}, {datei}
    for (s, y, zeiten), b in zip(S, sm):
        if zeiten is None:
            continue
        kap, nr = s["id"].rsplit("-", 1)
        k = kapitel.setdefault(kap, dict(stuecke=[], seiten={}))
        k["seiten"][nr] = [sum(map(len, k["stuecke"])), len(b), s["pruef"], [t for z in zeiten for t in z]]
        k["stuecke"].append(b)
    m["vorlesen"] = dict(stimme=a.id, name=a.name, kapitel={})
    for kap, k in kapitel.items():
        d = f"stimme-{a.id}-{kap}.bin"
        neu.add(d)
        m["vorlesen"]["kapitel"][kap] = dict(datei=d, version=paket(d, k["stuecke"]), seiten=k["seiten"])
    json.dump(m, open(pfad, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for d in alt - neu:
        if os.path.exists(os.path.join(ziel, d)):
            os.remove(os.path.join(ziel, d))
    groesse = sum(os.path.getsize(os.path.join(ziel, d)) for d in neu)
    print(f"Geschrieben: {len(neu)} Dateien, {groesse / 1e6:.1f} MB (Wörter {os.path.getsize(os.path.join(ziel, datei)) / 1e6:.1f} MB), stimmen.json {os.path.getsize(pfad) / 1e3:.0f} KB")


if __name__ == "__main__":
    main()
