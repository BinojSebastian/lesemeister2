// Stellt die Sprechtexte für die Vorlesestimme zusammen.
//   seiten:  jede Leseseite als EIN Sprechtext (Überschrift, Bildtext, Text, Kasten, Sprechblase), damit sie natürlich klingt.
//            Zu jeder Zeile auf dem Bildschirm steht dabei, wo sie im Sprechtext beginnt und endet. Mit den Zeitmarken
//            der Aufnahme weiß die App dann, welche Zeile gerade gelb leuchten muss.
//   woerter: alle Wörter, die man in der App antippen kann, jedes nur ein Mal ("Und" und "und" klingen gleich).
// Zahlen werden ausgeschrieben, damit die Stimme sie sicher richtig spricht: 100.000 → hunderttausend.
// Aufruf: node werkzeug/aufnahme-texte.js [App-Ordner]   → JSON auf der Standardausgabe
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const app = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(app, 'daten', 'tier-texte.js'), 'utf8'), sandbox, { filename: 'tier-texte.js' });
const KAPITEL = sandbox.LESE_MEISTER.tierTexte;

// ---------- Zahlen als Wörter ----------
const EINER = ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn',
    'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZEHNER = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function bis99(n) { return n < 20 ? EINER[n] : (n % 10 ? EINER[n % 10] + 'und' : '') + ZEHNER[Math.floor(n / 10)]; }
function bis999(n) {
    const h = Math.floor(n / 100);
    return (h ? (h === 1 ? '' : EINER[h]) + 'hundert' : '') + (n % 100 ? bis99(n % 100) : '');
}
function zahlwort(zeichen) {
    const n = Number(String(zeichen).replace(/\./g, ''));
    if (!Number.isInteger(n) || n < 0 || n > 999999 || /,/.test(zeichen)) throw new Error('Diese Zahl kann ich nicht ausschreiben: ' + zeichen);
    if (n === 1) return 'eins';
    if (n < 1000) return n === 0 ? 'null' : bis999(n);
    if (n >= 1100 && n < 2000 && !/\./.test(zeichen)) return EINER[Math.floor(n / 100)] + 'hundert' + (n % 100 ? bis99(n % 100) : '');   // Jahreszahl
    const t = Math.floor(n / 1000);
    return (t === 1 ? 'ein' : bis999(t)) + 'tausend' + (n % 1000 ? bis999(n % 1000) : '');
}
const ZAHL = /[0-9]+(?:\.[0-9]{3})*/g;
const sprechbar = zeile => {
    const s = String(zeile).replace(ZAHL, zahlwort).replace(/\s+/g, ' ').trim();
    return /^[0-9].*[.!?]$/.test(zeile) ? s[0].toUpperCase() + s.slice(1) : s;     // „30.000?“ am Satzanfang groß
};

const liste = x => (Array.isArray(x) ? x : x ? [x] : []);
// Prüfsumme über alles, was auf der Seite steht. Die App rechnet genauso (pageChecksum in index.html): Wird ein Text später
// geändert, passt die alte Aufnahme nicht mehr und die App bietet sie nicht an.
const zeilen = wert => {
    const raus = [];
    liste(wert).forEach(z => { const t = String(z).trim(); if (t) raus.push(t); else if (raus.length && raus[raus.length - 1] !== '') raus.push(''); });
    while (raus.length && raus[raus.length - 1] === '') raus.pop();
    return raus;
};
function pruefsumme(p) {
    const alles = [p.ueberschrift || '', p.bildtext || ''].concat(zeilen(p.text), '|', zeilen(p.hastDuGewusst), (p.sprechblase && p.sprechblase.text) || '').join('\n');
    let h = 0x811c9dc5;
    for (let i = 0; i < alles.length; i++) h = Math.imul(h ^ alles.charCodeAt(i), 0x01000193);
    return (h >>> 0).toString(36);
}

// ---------- Seiten ----------
const mitPunkt = s => (/[.!?…]$/.test(s) ? s : s + '.');
const seiten = [];
KAPITEL.forEach(k => k.seiten.forEach((p, i) => {
    let text = '';
    const teile = [];
    const absatz = () => { if (text) text += '\n\n'; };
    // Hängt Zeilen an. Eine leere Zeile ist ein neuer Absatz. Merkt sich zu jeder Zeile [Anfang, Ende] im Sprechtext.
    const teil = (art, zeilen, extra) => {
        const stellen = [];
        absatz();
        let neu = true;
        zeilen.forEach(z => {
            if (z === '') { absatz(); neu = true; return; }
            if (!neu) text += ' ';
            neu = false;
            const von = text.length;
            text += z;
            stellen.push([von, text.length]);
        });
        teile.push(Object.assign({ art, zeilen: stellen }, extra));
    };
    if (p.ueberschrift) teil('ueberschrift', [mitPunkt(sprechbar(p.ueberschrift))]);
    if (p.bildtext) teil('bildtext', [mitPunkt(sprechbar(p.bildtext))]);
    if (liste(p.text).length) teil('text', liste(p.text).map(sprechbar));
    if (liste(p.hastDuGewusst).length) {
        // Auf dem Bildschirm: Schild „Hast du gewusst …“, dann „… dass alle Hunde“. Gesprochen: „Hast du gewusst, dass alle Hunde …“
        const kasten = liste(p.hastDuGewusst).map(sprechbar);
        if (!/^… ?\S/.test(kasten[0])) throw new Error(`${k.id}, Seite ${i + 1}: Der Kasten muss mit „…“ beginnen.`);
        kasten[0] = kasten[0].replace(/^… ?/, '');
        teil('kasten', ['Hast du gewusst,'].concat(kasten));
    }
    if (p.sprechblase && p.sprechblase.text) teil('blase', [mitPunkt(sprechbar(p.sprechblase.text))], { wer: p.sprechblase.wer });
    seiten.push({ id: `${k.id}-${i + 1}`, pruef: pruefsumme(p), text, teile });
}));

// ---------- Einzelne Wörter ----------
const alle = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'woerter-sammeln.js'), app], { encoding: 'utf8', maxBuffer: 1 << 24 }));
// Gleich geschrieben, anders gesprochen: beide Fassungen aufnehmen
const VERSCHIEDEN = new Set(['weg']);
const vorhanden = new Set(alle.woerter);
let eva = {};
try { eva = JSON.parse(fs.readFileSync(path.join(app, 'daten', 'stimmen.json'), 'utf8')).stimmen.find(s => s.id === 'eva').eintraege; } catch (e) {}
const woerter = alle.woerter.filter(w => {
    const klein = w.toLowerCase();
    return w === klein || !vorhanden.has(klein) || VERSCHIEDEN.has(klein);     // „Und“ entfällt, wenn es „und“ gibt
}).map(w => ({ wort: w, text: sprechbar(w), neu: !(w in eva || w.toLowerCase() in eva) }));
// Zuerst die Wörter, für die es noch gar keine Aufnahme gibt: Reicht das Guthaben nicht, fehlen nur die unwichtigeren
woerter.sort((a, b) => (b.neu ? 1 : 0) - (a.neu ? 1 : 0));
woerter.push(...alle.saetze.map(t => ({ wort: t, text: t, neu: false })));      // Hörprobe in den Einstellungen
woerter.forEach((w, i) => { w.id = 'w' + String(i + 1).padStart(4, '0'); });

const zeichen = l => l.reduce((n, x) => n + x.text.length, 0);
process.stdout.write(JSON.stringify({
    app: 'Lese-Meister Tiere',
    zeichen: { seiten: zeichen(seiten), woerter: zeichen(woerter) },
    seiten,
    woerter
}, null, 1));
