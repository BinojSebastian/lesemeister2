/* =====================================================================
   LESE-MEISTER TIERE – BILDER (Version 3)
   =====================================================================
   Eigene Zeichnungen (SVG). Die Tiere selbst stehen als Formen in
   daten/zeichnungen.js, hier wird daraus eine Szene: Himmel, Landschaft und
   wo welches Tier steht. In daten/tier-texte.js wird ein Bild über seinen
   Namen eingesetzt, z. B. bild: "Tukan". Groß-/Kleinschreibung ist egal.

   Vorhandene Bilder:
   Wolf, Rudel, Heulen, Wolfsnase, Welpen, Wolf und Hund, Elefant, Elefant trinkt,
   Elefant am Wasserloch, Schlammbad, Herde, Elefantenkind, Chamäleon, Farben, Augen, Zunge,
   Schlange, Winzling, Tiger, Streifen, Tigerjagd, Tiger schwimmt, Tigerkinder, Tiger im Wald,
   Panda, Panda frisst, Pandapfote, Panda klettert, Panda allein, Pandababy,
   Panda im Schutzwald, Schneeaffe, Heiße Quelle, Affengruppe, Dickes Fell, Baumrinde,
   Affe fischt, Känguru, Sprung, Känguru steht, Beutel, Schatten, Känguru schnell, Kiwi am Tag,
   Kiwifedern, Kiwi sucht, Kiwi, Kiwi-Ei, Kiwi im Gras, Tukan, Schnabel, Früchte, Hüpfen,
   Baumhöhle, Wärme, Faultier, Faultier klettert, Faultier frisst, Grünes Fell,
   Faultier schwimmt, Faultier dreht den Kopf, Biber, Biberzähne, Damm, Biberburg,
   Biber schwimmt, Biberfamilie, Eisbär, Eisbärfell, Eisloch, Eisbär schwimmt, Schneehöhle,
   Schmelzendes Eis, Pinguin, Pinguin taucht, Pinguine im Sturm, Pinguin-Ei, Pinguinküken,
   Pinguin rutscht, Schuppentier, Schuppen, Schuppentier frisst, Schuppenkugel,
   Schuppentierkind, Schuppentier im Wald, Hai, Haizähne, Hai im Dunkeln, Hai springt,
   Hai und Taucher, Fischernetz, Krokodil, Krokodil lauert, Krokodilmaul, Krokodil in der Sonne,
   Krokodilbaby, Krokodil und Huhn, Gecko, Gecko an der Decke, Geckofuß, Geckoschwanz,
   Gecko in der Nacht, Tokeh ruft, Ameisenbär, Ameisenbär frisst, Termitenhügel,
   Ameisenbär schläft, Ameisenbärkind, Ameisenbär steht, Kugelfisch im Riff, Kugelfisch,
   Kugelfischmaul, Kugelfisch und Barsch, Sandkreis, Taucher am Sandkreis, Glühwürmchen,
   Leuchten, Weibchen im Gras, Larve und Schnecke, Sommernacht, Garten in der Nacht

   Wer ein neues Bild braucht, kann statt eines Namens auch ein Emoji
   eintragen, z. B. bild: "🐘".

   Eine Szene ist 320 breit und 180 hoch. T('wolf-name', x, y, breite) stellt
   ein Tier hin: x = Mitte, y = Unterkante. S['Name'] = Szene, R['Name'] =
   Ausschnitt für das kleine runde Bild [x, y, Kantenlänge].
   ===================================================================== */
window.LESE_MEISTER = window.LESE_MEISTER || {};   // diese Zeile nicht ändern

(function () {
    'use strict';
    var W = 320, H = 180, S = {}, R = {}, lauf = 0;

    // ---------- Hilfen ----------
    function neu() { return 'lm' + (++lauf); }                       // eindeutige Kennung für Farbverläufe
    function zufall(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }   // immer gleiche „Zufallszahlen“
    function r1(n) { return Math.round(n * 10) / 10; }
    function svg(box, body) {
        return '<svg viewBox="' + box + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' + body + '</svg>';
    }
    function pfad(d, farbe, extra) { return '<path d="' + d + '" fill="' + (farbe || 'none') + '"' + (extra ? ' ' + extra : '') + '/>'; }
    function strich(d, farbe, dick, extra) { return '<path d="' + d + '" fill="none" stroke="' + farbe + '" stroke-width="' + dick + '" stroke-linecap="round" stroke-linejoin="round"' + (extra ? ' ' + extra : '') + '/>'; }
    function oval(x, y, rx, ry, farbe, dreh, o) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + farbe + '"' + (dreh ? ' transform="rotate(' + dreh + ' ' + r1(x) + ' ' + r1(y) + ')"' : '') + (o !== undefined ? ' opacity="' + o + '"' : '') + '/>'; }
    function kreis(x, y, r, farbe, o) { return oval(x, y, r, r, farbe, 0, o); }
    function gruppe(x, y, s, body, dreh) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (dreh ? ' rotate(' + dreh + ')' : '') + ' scale(' + s + (Array.isArray(s) ? '' : ' ' + Math.abs(s)) + ')">' + body + '</g>'; }
    // Farbverlauf von oben nach unten; liefert [Definition, Füllung]
    function verlauf(farben, quer) {
        var k = neu();
        return ['<defs><linearGradient id="' + k + '" x1="0" y1="0" x2="' + (quer ? 1 : 0) + '" y2="' + (quer ? 0 : 1) + '">' + farben.map(function (f, i) {
            var a = Array.isArray(f) ? f : [f, i / (farben.length - 1)];
            return '<stop offset="' + a[1] + '" stop-color="' + a[0] + '"' + (a[2] !== undefined ? ' stop-opacity="' + a[2] + '"' : '') + '/>';
        }).join('') + '</linearGradient></defs>', 'url(#' + k + ')'];
    }
    function glanz(farbe, x, y, r, o) {                               // weicher runder Lichtschein
        var k = neu();
        return '<defs><radialGradient id="' + k + '"><stop offset="0" stop-color="' + farbe + '" stop-opacity="' + (o || 0.8) + '"/><stop offset="1" stop-color="' + farbe + '" stop-opacity="0"/></radialGradient></defs><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + k + ')"/>';
    }

    // ---------- Ein Tier aus daten/zeichnungen.js ----------
    // o: flip (spiegeln), dreh (Grad), boden (Schatten am Boden), nacht (0–1 dunkler), farben (andere Farben),
    //    z (zusätzliche Zeichnung in Tier-Koordinaten), haut (wie z, aber nur auf dem Körper), bis (nur bis zu dieser Höhe zeigen, z. B. im Wasser),
    //    feld (nur diesen Ausschnitt zeigen: links, oben, rechts, unten als Anteil), form (nur innerhalb dieser Form)
    function T(name, x, y, breite, o) {
        var d = (window.LESE_MEISTER.zeichnungen || {})[name];
        if (!d) return '';
        o = o || {};
        var s = breite / d.w, hoch = d.h * s, k = neu();
        var innen = d.t.map(function (t, i) { return '<path fill="' + ((o.farben && o.farben[i]) || t[0]) + '" d="' + t[1] + '"/>'; }).join('');
        innen += '<defs><clipPath id="' + k + 'c"><path d="' + d.t[0][1] + '"/></clipPath><linearGradient id="' + k + 'l" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#fff" stop-opacity="0.2"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="0.6" stop-color="#2c1a0c" stop-opacity="0"/><stop offset="1" stop-color="#2c1a0c" stop-opacity="0.24"/></linearGradient></defs>' +
            '<g clip-path="url(#' + k + 'c)"><rect width="' + d.w + '" height="' + d.h + '" fill="url(#' + k + 'l)"/>' + (o.haut || '') + '</g>' + d.z + (o.z || '');
        if (o.nacht) innen += '<path d="' + d.t[0][1] + '" fill="#0b1a3a" opacity="' + o.nacht + '"/>';
        if (o.form) innen = '<defs><clipPath id="' + k + 'r"><path d="' + o.form + '"/></clipPath></defs><g clip-path="url(#' + k + 'r)">' + innen + '</g>';
        if (o.feld) innen = '<defs><clipPath id="' + k + 'f"><rect x="' + d.w * o.feld[0] + '" y="' + d.h * o.feld[1] + '" width="' + d.w * (o.feld[2] - o.feld[0]) + '" height="' + d.h * (o.feld[3] - o.feld[1]) + '"/></clipPath></defs><g clip-path="url(#' + k + 'f)">' + innen + '</g>';
        if (o.bis) innen = '<defs><clipPath id="' + k + 'b"><rect x="-200" y="-200" width="' + (d.w + 400) + '" height="' + (d.h * o.bis + 200) + '"/></clipPath></defs><g clip-path="url(#' + k + 'b)">' + innen + '</g>';
        var ort = 'translate(' + r1(o.flip ? x + breite / 2 : x - breite / 2) + ' ' + r1(y - hoch) + ') scale(' + (o.flip ? -s : s).toFixed(4) + ' ' + s.toFixed(4) + ')';
        if (o.dreh) ort = 'rotate(' + o.dreh + ' ' + r1(x) + ' ' + r1(y - hoch / 2) + ') ' + ort;
        return (o.boden ? oval(x + (o.boden.x || 0), y - 1, breite * (o.boden.w || 0.46), Math.max(3, breite * 0.045), '#1c2a14', 0, 0.22) : '') + '<g transform="' + ort + '">' + innen + '</g>';
    }

    // ---------- Himmel und Landschaft ----------
    function himmel(farben) { var v = verlauf(farben); return v[0] + '<rect width="320" height="180" fill="' + v[1] + '"/>'; }
    function sonne(x, y, r, farbe) { return glanz(farbe || '#fff3c4', x, y, r * 3, 0.75) + kreis(x, y, r, farbe || '#ffe08a'); }
    function mond(x, y, r) { return glanz('#dfe9ff', x, y, r * 3.4, 0.5) + kreis(x, y, r, '#fbf4d8') + kreis(x - r * 0.3, y - r * 0.2, r * 0.2, '#e9ddb4') + kreis(x + r * 0.35, y + r * 0.3, r * 0.14, '#e9ddb4') + kreis(x + r * 0.2, y - r * 0.45, r * 0.1, '#e9ddb4'); }
    function sterne(n, s, unten) { var z = zufall(s || 7), out = ''; for (var i = 0; i < n; i++) out += kreis(z() * W, z() * (unten || 90), 0.5 + z() * 0.9, '#fff', r1(0.4 + z() * 0.6)); return out; }
    function wolke(x, y, s, o) { return '<g fill="#fff" opacity="' + (o || 0.85) + '">' + oval(x, y, 26 * s, 7 * s, '#fff') + oval(x - 10 * s, y - 5 * s, 11 * s, 8 * s, '#fff') + oval(x + 6 * s, y - 7 * s, 13 * s, 10 * s, '#fff') + '</g>'; }
    // sanfte Hügelkette: y = mittlere Höhe, a = wie wellig
    function huegel(y, a, farbe, s, n) {
        var z = zufall(s || 5), d = 'M-10 190 L-10 ' + y, px = -10, py = y; n = n || 5;
        for (var i = 1; i <= n; i++) { var x = -10 + i * 340 / n, ny = y + (z() - 0.5) * 2 * a, m = (px + x) / 2; d += ' C' + r1(m) + ' ' + r1(py) + ' ' + r1(m) + ' ' + r1(ny) + ' ' + r1(x) + ' ' + r1(ny); px = x; py = ny; }
        return pfad(d + ' L330 190 Z', farbe);
    }
    function berge(y, h, farbe, schnee, s, n) {
        var z = zufall(s || 3), out = ''; n = n || 5;
        for (var i = 0; i < n; i++) {
            var x = -20 + (i + 0.5) * 360 / n + (z() - 0.5) * 24, hh = h * (0.65 + z() * 0.45), b = hh * (0.9 + z() * 0.4);
            out += pfad('M' + r1(x - b) + ' ' + y + ' L' + r1(x) + ' ' + r1(y - hh) + ' L' + r1(x + b) + ' ' + y + ' Z', farbe) + pfad('M' + r1(x) + ' ' + r1(y - hh) + ' L' + r1(x + b) + ' ' + y + ' L' + r1(x + b * 0.2) + ' ' + y + ' Z', 'rgba(20,40,60,0.12)');
            if (schnee) out += pfad('M' + r1(x - b * 0.3) + ' ' + r1(y - hh * 0.7) + ' L' + r1(x) + ' ' + r1(y - hh) + ' L' + r1(x + b * 0.3) + ' ' + r1(y - hh * 0.7) + ' L' + r1(x + b * 0.14) + ' ' + r1(y - hh * 0.76) + ' L' + r1(x) + ' ' + r1(y - hh * 0.66) + ' L' + r1(x - b * 0.12) + ' ' + r1(y - hh * 0.77) + ' Z', schnee);
        }
        return out;
    }
    function tanne(x, y, h, farbe, schnee) {
        var d = 'M' + r1(x) + ' ' + r1(y - h), l = '', re = '', st = 4;
        for (var i = 1; i <= st; i++) { var yy = y - h + h * 0.92 * i / st, b = h * 0.24 * (0.35 + 0.65 * i / st); re += ' L' + r1(x + b) + ' ' + r1(yy) + ' L' + r1(x + b * 0.45) + ' ' + r1(yy - h * 0.02); l = ' L' + r1(x - b * 0.45) + ' ' + r1(yy - h * 0.02) + ' L' + r1(x - b) + ' ' + r1(yy) + l; }
        var out = '<rect x="' + r1(x - h * 0.025) + '" y="' + r1(y - h * 0.12) + '" width="' + r1(h * 0.05) + '" height="' + r1(h * 0.13) + '" fill="#5b4030"/>' + pfad(d + re + l + ' Z', farbe);
        if (schnee) out += pfad('M' + r1(x) + ' ' + r1(y - h) + ' L' + r1(x + h * 0.075) + ' ' + r1(y - h * 0.79) + ' L' + r1(x) + ' ' + r1(y - h * 0.83) + ' L' + r1(x - h * 0.07) + ' ' + r1(y - h * 0.8) + ' Z', '#fff', 'opacity="0.9"');
        return out;
    }
    function tannen(y, n, h, farbe, s, schnee) { var z = zufall(s || 11), out = ''; for (var i = 0; i < n; i++) out += tanne((i + 0.2 + z() * 0.6) * W / n, y + z() * 5, h * (0.7 + z() * 0.5), farbe, schnee); return out; }
    function laubbaum(x, y, h, krone, dunkel) {
        var k = h * 0.34;
        return pfad('M' + r1(x - h * 0.05) + ' ' + y + ' C' + r1(x - h * 0.02) + ' ' + r1(y - h * 0.3) + ' ' + r1(x - h * 0.03) + ' ' + r1(y - h * 0.4) + ' ' + r1(x - h * 0.03) + ' ' + r1(y - h * 0.55) + ' L' + r1(x + h * 0.03) + ' ' + r1(y - h * 0.55) + ' C' + r1(x + h * 0.03) + ' ' + r1(y - h * 0.3) + ' ' + r1(x + h * 0.03) + ' ' + r1(y - h * 0.2) + ' ' + r1(x + h * 0.06) + ' ' + y + ' Z', '#6b4a32') +
            kreis(x - k * 0.7, y - h * 0.55, k * 0.68, dunkel) + kreis(x + k * 0.72, y - h * 0.57, k * 0.7, dunkel) + kreis(x, y - h * 0.7, k * 0.95, krone) + kreis(x - k * 0.5, y - h * 0.66, k * 0.6, krone) + kreis(x + k * 0.55, y - h * 0.68, k * 0.58, krone) + kreis(x - k * 0.2, y - h * 0.82, k * 0.45, 'rgba(255,255,255,0.14)');
    }
    function akazie(x, y, h, farbe) {
        return strich('M' + x + ' ' + y + ' C' + r1(x + h * 0.04) + ' ' + r1(y - h * 0.3) + ' ' + r1(x - h * 0.05) + ' ' + r1(y - h * 0.45) + ' ' + r1(x + h * 0.02) + ' ' + r1(y - h * 0.62) + ' M' + r1(x - h * 0.01) + ' ' + r1(y - h * 0.4) + ' L' + r1(x - h * 0.3) + ' ' + r1(y - h * 0.74) + ' M' + r1(x) + ' ' + r1(y - h * 0.46) + ' L' + r1(x + h * 0.32) + ' ' + r1(y - h * 0.76), '#5f4430', r1(h * 0.05)) +
            oval(x, y - h * 0.8, h * 0.58, h * 0.11, farbe || '#6f8f3a') + oval(x - h * 0.2, y - h * 0.87, h * 0.32, h * 0.09, farbe || '#6f8f3a') + oval(x + h * 0.24, y - h * 0.88, h * 0.3, h * 0.08, farbe || '#6f8f3a') + oval(x + h * 0.02, y - h * 0.92, h * 0.3, h * 0.05, 'rgba(255,255,255,0.16)');
    }
    // Grasbüschel zwischen x0 und x1
    function gras(x0, x1, y, n, h, farben, s) {
        var z = zufall(s || 21), out = '';
        for (var i = 0; i < n; i++) { var x = x0 + z() * (x1 - x0), hh = h * (0.5 + z() * 0.7), n2 = (z() - 0.5) * hh * 0.7, b = 0.7 + hh * 0.045; out += pfad('M' + r1(x - b) + ' ' + y + ' Q' + r1(x + n2 * 0.2) + ' ' + r1(y - hh * 0.6) + ' ' + r1(x + n2) + ' ' + r1(y - hh) + ' Q' + r1(x + n2 * 0.4 + b) + ' ' + r1(y - hh * 0.5) + ' ' + r1(x + b) + ' ' + y + ' Z', farben[i % farben.length]); }
        return out;
    }
    function blatt(x, y, len, dreh, farbe, schmal) {
        var w = len * (schmal || 0.28);
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + dreh + ')">' + pfad('M0 0 C' + r1(len * 0.3) + ' ' + r1(-w) + ' ' + r1(len * 0.8) + ' ' + r1(-w) + ' ' + len + ' 0 C' + r1(len * 0.8) + ' ' + r1(w) + ' ' + r1(len * 0.3) + ' ' + r1(w) + ' 0 0 Z', farbe) + pfad('M0 0 C' + r1(len * 0.3) + ' ' + r1(w) + ' ' + r1(len * 0.8) + ' ' + r1(w) + ' ' + len + ' 0 Z', 'rgba(0,0,0,0.12)') + strich('M0 0 L' + r1(len * 0.9) + ' 0', 'rgba(255,255,255,0.28)', 0.9) + '</g>';
    }
    function blaetter(l) { return l.map(function (b) { return blatt(b[0], b[1], b[2], b[3], b[4], b[5]); }).join(''); }
    // Farnwedel
    function farn(x, y, len, dreh, farbe) {
        var out = strich('M0 0 Q' + r1(len * 0.5) + ' ' + r1(-len * 0.12) + ' ' + len + ' 0', farbe, 1.3);
        for (var i = 1; i < 9; i++) { var t = i / 9, l = len * 0.3 * (1 - t * 0.75), px = len * t, py = -len * 0.24 * t * (1 - t) * 1; out += blatt(r1(px), r1(py), r1(l), 62, farbe, 0.2) + blatt(r1(px), r1(py), r1(l), -62, farbe, 0.2); }
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + dreh + ')">' + out + '</g>';
    }
    // Blätter in den Ecken für Dschungel-Bilder
    function ecken(nacht) {
        var a = nacht ? '#14463a' : '#2e8b57', b = nacht ? '#0f352d' : '#1f6b45', c = nacht ? '#1c5a48' : '#49a86b';
        return blaetter([[0, 4, 66, 28, b], [-2, 0, 74, 8, a], [10, -2, 54, 52, c], [320, 6, 64, 152, b], [322, 0, 76, 172, a], [308, -2, 52, 128, c]]);
    }
    function ast(x1, y1, x2, y2, dick, farbe) {
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.03, d = 'M' + x1 + ' ' + y1 + ' Q' + r1(mx) + ' ' + r1(my) + ' ' + x2 + ' ' + y2;
        return strich(d, farbe || '#6f4a2c', dick) + '<g transform="translate(0 ' + r1(-dick * 0.2) + ')">' + strich(d, 'rgba(255,220,170,0.28)', r1(dick * 0.34)) + '</g>' + '<g transform="translate(0 ' + r1(dick * 0.26) + ')">' + strich(d, 'rgba(40,20,5,0.25)', r1(dick * 0.3)) + '</g>';
    }
    function stamm(x, b, y0, y1, farbe) {                              // dicker Baumstamm mit Rinde
        var v = verlauf(['rgba(0,0,0,0.28)', ['rgba(255,240,210,0.14)', 0.3], ['rgba(0,0,0,0)', 0.55], 'rgba(0,0,0,0.32)'], true), z = zufall(Math.round(x * 7 + b)), out = '<rect x="' + r1(x - b / 2) + '" y="' + y0 + '" width="' + b + '" height="' + (y1 - y0) + '" fill="' + (farbe || '#7a5638') + '"/>';
        for (var i = 0; i < 9; i++) { var xx = x - b / 2 + z() * b, yy = y0 + z() * (y1 - y0); out += strich('M' + r1(xx) + ' ' + r1(yy) + ' q' + r1((z() - 0.5) * 3) + ' ' + r1(6 + z() * 8) + ' 0 ' + r1(12 + z() * 14), 'rgba(40,20,5,0.28)', 1.2); }
        return out + v[0] + '<rect x="' + r1(x - b / 2) + '" y="' + y0 + '" width="' + b + '" height="' + (y1 - y0) + '" fill="' + v[1] + '"/>';
    }
    function bambus(x, b, farbe, s) {
        var z = zufall(s || Math.round(x) + 3), v = verlauf(['rgba(0,0,0,0.18)', ['rgba(255,255,255,0.35)', 0.32], 'rgba(0,0,0,0.22)'], true), out = '<rect x="' + r1(x - b / 2) + '" y="-5" width="' + b + '" height="190" fill="' + farbe + '"/>' + v[0] + '<rect x="' + r1(x - b / 2) + '" y="-5" width="' + b + '" height="190" fill="' + v[1] + '"/>';
        for (var y = 10 + z() * 20; y < 180; y += 26 + z() * 8) { out += '<rect x="' + r1(x - b / 2 - 0.8) + '" y="' + r1(y) + '" width="' + r1(b + 1.6) + '" height="2.4" rx="1.2" fill="rgba(30,60,10,0.4)"/>'; if (z() > 0.45) { var re = z() > 0.5; out += blatt(r1(x + (re ? b / 2 : -b / 2)), r1(y), r1(18 + z() * 14), re ? 20 + z() * 30 : 130 + z() * 30, farbe, 0.16) + blatt(r1(x + (re ? b / 2 : -b / 2)), r1(y), r1(14 + z() * 12), re ? -25 : 200, farbe, 0.16); } }
        return out;
    }
    function stein(x, y, b, farbe) { return pfad('M' + r1(x - b / 2) + ' ' + y + ' C' + r1(x - b * 0.5) + ' ' + r1(y - b * 0.3) + ' ' + r1(x - b * 0.25) + ' ' + r1(y - b * 0.46) + ' ' + r1(x) + ' ' + r1(y - b * 0.45) + ' C' + r1(x + b * 0.3) + ' ' + r1(y - b * 0.44) + ' ' + r1(x + b * 0.5) + ' ' + r1(y - b * 0.25) + ' ' + r1(x + b / 2) + ' ' + y + ' Z', farbe) + pfad('M' + r1(x - b * 0.36) + ' ' + r1(y - b * 0.26) + ' C' + r1(x - b * 0.2) + ' ' + r1(y - b * 0.42) + ' ' + r1(x + b * 0.1) + ' ' + r1(y - b * 0.42) + ' ' + r1(x + b * 0.2) + ' ' + r1(y - b * 0.34) + ' C' + r1(x) + ' ' + r1(y - b * 0.34) + ' ' + r1(x - b * 0.2) + ' ' + r1(y - b * 0.3) + ' ' + r1(x - b * 0.36) + ' ' + r1(y - b * 0.26) + ' Z', 'rgba(255,255,255,0.22)'); }
    // Wasser vor dem Tier: ab y nach unten, o = wie undurchsichtig
    function wasser(y, farben, o, s) {
        var v = verlauf([[farben[0], 0, o === undefined ? 1 : o], [farben[1], 1, 1]]), z = zufall(s || 9), out = v[0] + '<rect x="0" y="' + y + '" width="320" height="' + (H - y) + '" fill="' + v[1] + '"/>' + strich('M0 ' + y + ' q20 -2.4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0', 'rgba(255,255,255,0.65)', 1.3);
        for (var i = 0; i < 12; i++) { var x = z() * 300, yy = y + 5 + z() * (H - y - 6), l = 8 + z() * 22; out += strich('M' + r1(x) + ' ' + r1(yy) + ' q' + r1(l / 4) + ' -1.6 ' + r1(l / 2) + ' 0 t' + r1(l / 2) + ' 0', 'rgba(255,255,255,0.4)', 1); }
        return out;
    }
    function flocken(n, s, schraeg) { var z = zufall(s || 31), out = ''; for (var i = 0; i < n; i++) { var x = z() * W, y = z() * H, r = 0.8 + z() * 1.7; out += schraeg ? strich('M' + r1(x) + ' ' + r1(y) + ' l' + r1(-5 - z() * 7) + ' ' + r1(1.5 + z() * 2), '#fff', r1(r), 'opacity="0.8"') : kreis(x, y, r, '#fff', 0.9); } return out; }
    // Unterwasser: Licht von oben, Strahlen, Luftblasen
    function meer(farben, s) {
        var out = himmel(farben);
        [[40, 26], [110, 18], [190, 34], [262, 20]].forEach(function (l) { out += pfad('M' + l[0] + ' -5 L' + (l[0] + l[1]) + ' -5 L' + (l[0] + l[1] * 0.4 - 50) + ' 185 L' + (l[0] - l[1] * 1.6 - 50) + ' 185 Z', '#fff', 'opacity="0.09"'); });
        return out;
    }
    function blasen(l) { return l.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.75)" stroke-width="0.8"/>'; }).join(''); }
    function fisch(x, y, l, farbe, flip, dreh) {
        return '<g transform="translate(' + x + ' ' + y + ')' + (dreh ? ' rotate(' + dreh + ')' : '') + ' scale(' + (flip ? -l / 40 : l / 40) + ' ' + l / 40 + ')">' + pfad('M-16 0 L-27 -8 L-24 0 L-27 8 Z', farbe) + pfad('M-18 0 C-10 -10 8 -11 18 -1 C20 0 20 1 18 2 C8 11 -10 10 -18 0 Z', farbe) + pfad('M-18 0 C-10 10 8 11 18 2 C6 5 -8 4 -18 0 Z', 'rgba(255,255,255,0.45)') + pfad('M-4 -7 C0 -13 6 -11 8 -7 Z', farbe) + kreis(12, -1.5, 1.8, '#fff') + kreis(12.4, -1.4, 1, '#111') + strich('M6 -4 q-2.4 4 0 7', 'rgba(0,0,0,0.25)', 0.8) + '</g>';
    }
    function seegras(x, y, h, farbe) { return strich('M' + x + ' ' + y + ' q' + r1(-h * 0.12) + ' ' + r1(-h * 0.3) + ' 0 ' + r1(-h * 0.5) + ' t0 ' + r1(-h * 0.5), farbe, 3) + strich('M' + (x + 5) + ' ' + y + ' q' + r1(h * 0.12) + ' ' + r1(-h * 0.24) + ' 0 ' + r1(-h * 0.4) + ' t0 ' + r1(-h * 0.36), farbe, 2.6); }

    // Etwas nur innerhalb eines ovalen Lochs zeigen (Baumhöhle, Schneehöhle)
    function loch(x, y, rx, ry, body) { var k = neu(); return '<defs><clipPath id="' + k + '"><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/></clipPath></defs><g clip-path="url(#' + k + ')">' + body + '</g>'; }

    // Fertige Landschaften
    function savanne(abend) {
        return himmel(abend ? ['#f7b267', '#fbd79a', '#fdeec4'] : ['#a9dcef', '#dff1e4', '#fdf0c8']) + sonne(262, 34, 13, abend ? '#fff0b8' : '#ffe48f') + huegel(116, 5, '#cfc98a', 4) + akazie(46, 124, 60, '#83994a') + akazie(292, 122, 44, '#93a65a') + huegel(128, 4, '#dcc173', 8) + huegel(142, 3, '#cfa956', 14);
    }
    function wald(s, frueh) {
        return himmel(frueh || ['#cfe9ee', '#e9f3dc', '#f4f2d8']) + tannen(122, 13, 62, '#a9ccae', s || 3) + tannen(130, 10, 82, '#7fb18a', (s || 3) + 5) + huegel(130, 4, '#8fbf72', (s || 3) + 2) + tanne(18, 148, 118, '#3f7d56') + tanne(306, 146, 108, '#478a5e') + huegel(146, 3, '#74aa58', (s || 3) + 7);
    }
    function dschungel(nacht) {
        return nacht ? himmel(['#12213f', '#1f3f5a', '#2c5a5a']) + sterne(26, 5, 60) + huegel(108, 14, '#1f4a48', 7, 6) + huegel(128, 10, '#1a3f3b', 9, 5) + huegel(150, 5, '#15332d', 12)
            : himmel(['#bfe8ee', '#dcf3dc', '#eef6cf']) + huegel(92, 16, '#a7d9a2', 7, 6) + huegel(112, 12, '#7fc383', 9, 5) + huegel(140, 6, '#5fae68', 12) + huegel(158, 4, '#4a9a55', 17);
    }
    function schneeland(nacht) {
        return himmel(nacht ? ['#22345f', '#4a6592', '#9db6d3'] : ['#a8cdea', '#d6e8f3', '#f1f6f8']) + berge(118, 66, nacht ? '#5b789f' : '#a7c1d6', '#fff', 6, 5) + huegel(120, 6, nacht ? '#b9cbe0' : '#e4eef5', 5) + tannen(126, 9, 40, nacht ? '#3a5570' : '#7f9fae', 8, true) + huegel(138, 5, nacht ? '#d3dfec' : '#f3f8fb', 11);
    }
    function eisland() {
        return himmel(['#9fcdea', '#cfe7f3', '#eef7fa']) + pfad('M-5 96 L24 74 L46 84 L70 62 L104 90 L132 78 L160 96 Z', '#dcecf5') + pfad('M170 96 L206 70 L232 82 L262 60 L296 84 L325 76 L325 96 Z', '#d3e6f1') + pfad('M70 62 L104 90 L132 78 L160 96 L84 96 Z M262 60 L296 84 L325 76 L325 96 L270 96 Z', 'rgba(90,140,175,0.18)') + '<rect y="95" width="320" height="30" fill="#5fa6cc"/>' + strich('M10 103 h34 M80 100 h22 M150 106 h40 M230 101 h30 M286 108 h26', 'rgba(255,255,255,0.6)', 1.2) + pfad('M-5 118 C40 108 90 116 140 112 C200 107 260 116 325 110 L325 185 L-5 185 Z', '#eaf4f9') + pfad('M-5 140 C60 130 130 142 200 134 C250 129 290 138 325 133 L325 185 L-5 185 Z', '#fbfdfe');
    }
    function wueste() {
        return himmel(['#8fd0ee', '#e3f1ea', '#fbe7c4']) + sonne(44, 30, 10) + pfad('M150 118 L160 84 L172 80 L214 78 L224 86 L236 118 Z', '#cf6f43') + pfad('M196 78 L214 78 L224 86 L236 118 L206 118 Z', 'rgba(90,30,10,0.18)') + pfad('M262 118 L270 98 L300 96 L312 118 Z', '#d98557') + huegel(118, 3, '#e3a063', 4) + huegel(134, 3, '#d5884c', 9) + huegel(154, 2, '#c4703b', 15) + gras(8, 60, 136, 14, 13, ['#b9a35a', '#9c8b45'], 5) + gras(250, 312, 150, 16, 15, ['#b9a35a', '#8f8040'], 9);
    }
    function bambuswald() {
        return himmel(['#d3efdd', '#e6f5d6', '#f3f7d9']) + [18, 52, 96, 142, 188, 232, 274, 304].map(function (x, i) { return '<g opacity="0.45">' + bambus(x, 6 + i % 3, '#9fce88', i + 2) + '</g>'; }).join('') + huegel(146, 4, '#9ccf7f', 6) + huegel(160, 3, '#7dbb66', 13);
    }
    function regenwald() { return dschungel(false) + '<g opacity="0.6">' + stamm(34, 16, -2, 150, '#8b7a5a') + stamm(286, 20, -2, 152, '#8b7a5a') + '</g>'; }

    // =================================================================
    // Kapitel 1: Wolf
    // =================================================================
    var GRUEN = ['#5f9a48', '#7bb35a', '#4b8540'];
    // schlafender Welpe, von Hand gezeichnet
    function welpe(x, y, s, flip, farbe) {
        var f = farbe || '#8f8172', h = '#cbbda9';
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + pfad('M-30 0 C-34 -16 -22 -27 -4 -27 C16 -27 28 -16 28 -2 C28 2 22 4 0 4 C-18 4 -28 4 -30 0 Z', f) + pfad('M-30 0 C-32 -8 -28 -16 -20 -21 C-24 -10 -10 -2 28 -2 C28 2 22 4 0 4 C-18 4 -28 4 -30 0 Z', 'rgba(40,25,15,0.18)') +
            pfad('M-27 0 C-40 2 -44 -6 -34 -8 C-26 -9 -20 -4 -14 0 Z', f) + pfad('M8 -6 C8 -18 18 -24 28 -21 C38 -19 44 -10 47 -4 C48 0 44 4 36 4 C22 5 9 4 8 -6 Z', f) + pfad('M24 -4 C32 -9 42 -8 47 -4 C48 0 44 4 36 4 C28 4 22 1 24 -4 Z', h) +
            pfad('M12 -17 C10 -26 14 -29 18 -27 C22 -25 23 -21 21 -18 Z', '#5f5348') + strich('M26 -10 q4 2.4 8 0', '#2d241d', 1.5) + oval(47, -3, 2.6, 2, '#221a16') + '</g>';
    }
    // heulender Wolf als Umriss, Schnauze nach rechts oben
    function heuler(x, y, s, flip, farbe) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + pfad('M-34 0 C-44 -2 -50 -10 -46 -20 C-42 -14 -36 -12 -31 -14 C-32 -30 -22 -44 -8 -56 C-3 -62 -1 -70 0 -78 C-6 -82 -12 -84 -15 -90 C-9 -91 -3 -90 2 -88 C6 -96 14 -101 24 -107 L31 -112 C34 -112 35 -109 33 -107 L27 -99 C31 -99 32 -97 30 -95 C25 -91 21 -87 20 -81 C19 -73 21 -64 21 -55 C21 -46 17 -40 16 -30 C15 -19 16 -8 18 -4 L24 -2 C26 -1 25 1 23 1 L9 1 C8 -9 7 -20 3 -26 C1 -16 0 -8 1 -3 L6 -1 C8 0 7 1 5 1 Z', farbe) + '</g>';
    }
    function pfoten(l, farbe, s) { return l.map(function (q) { return '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + (q[2] || 0) + ') scale(' + (q[3] || s || 1) + ' ' + (q[3] || s || 1) * 0.6 + ')">' + oval(0, 2, 4, 3.4, farbe) + oval(-4.6, -2.6, 1.7, 2.3, farbe, -18) + oval(-1.7, -5, 1.7, 2.5, farbe) + oval(1.7, -5, 1.7, 2.5, farbe) + oval(4.6, -2.6, 1.7, 2.3, farbe, 18) + '</g>'; }).join(''); }

    S['Wolf'] = function () { return wald(3) + laubbaum(296, 146, 92, '#6fae5c', '#4f8f49') + T('n-wolf', 146, 170, 196, { boden: {} }) + gras(0, 320, 187, 60, 17, GRUEN, 5); };
    R['Wolf'] = [176, 14, 92];
    S['Rudel'] = function () { return wald(8) + T('w-laeuft', 152, 126, 40, { boden: {} }) + T('n-wolf-s', 62, 156, 100, { boden: {} }) + T('n-wolf', 236, 164, 154, { boden: {}, flip: true }) + T('n-wolf2', 116, 176, 60, { boden: {} }) + T('w-laeuft', 164, 176, 32, { boden: {} }) + gras(0, 320, 187, 60, 15, GRUEN, 6); };
    S['Heulen'] = function () { return himmel(['#152246', '#2c4672', '#7d8fb4']) + sterne(46, 3, 96) + mond(52, 38, 17) + tannen(128, 13, 58, '#23395f', 4) + huegel(126, 6, '#1d3154', 3) + heuler(276, 128, 0.32, true, '#0f1c36') + heuler(48, 132, 0.36, false, '#0f1c36') + tanne(20, 156, 104, '#12213d') + tanne(300, 158, 96, '#12213d') + pfad('M84 186 C92 160 116 150 148 148 C188 146 216 156 230 186 Z', '#0d1830') + heuler(158, 152, 1.08, false, '#0a1428') + strich('M204 36 q9 6 9 16 M212 28 q14 9 14 25 M221 20 q19 12 19 34', 'rgba(255,255,255,0.5)', 1.8); };
    R['Heulen'] = [94, 24, 140];
    S['Wolfsnase'] = function () { return himmel(['#cfe6ee', '#e9f1e2', '#e3ead0']) + tannen(96, 14, 60, '#9fc4a8', 9) + huegel(98, 5, '#8dbb74', 4) + huegel(118, 3, '#7aa960', 9) + pfoten([[28, 116, 60, 0.7], [58, 122, 62, 0.8], [92, 131, 64, 0.95], [120, 144, 66, 1.15], [156, 158, 68, 1.4]], '#5b4a35') + T('w-kopf', 226, 186, 204, {}) + gras(0, 130, 184, 26, 22, GRUEN, 14) + '<g opacity="0.75">' + strich('M134 134 q-12 -8 -24 -2 t-24 -3 M130 146 q-14 -4 -26 3 t-26 0', '#ffffff', 2) + '</g>'; };
    S['Welpen'] = function () { return himmel(['#cfe9ee', '#e9f3dc', '#f4f2d8']) + huegel(60, 6, '#8fbf72', 3) + pfad('M-5 185 L-5 70 C30 40 90 26 160 26 C236 26 292 44 325 74 L325 185 Z', '#8d6b48') + pfad('M40 185 C34 128 62 74 160 72 C258 74 288 128 280 185 Z', '#3a2a1f') + pfad('M58 185 C54 136 82 90 160 88 C240 90 266 136 262 185 Z', '#2a1d16') + strich('M70 54 q8 14 2 30 M120 40 q4 12 -2 26 M214 42 q-6 14 2 24 M262 58 q-8 12 -4 24', '#6b4c30', 3) + T('w-jung', 104, 178, 92, {}) +
            // vorn ein Erdwall: Die Mutter legt die Vorderpfoten darauf
            pfad('M52 186 C54 170 74 162 104 162 C140 162 176 168 214 166 C244 165 262 172 268 186 Z', '#5a432e') + pfad('M52 186 C54 170 74 162 104 162 C140 162 176 168 214 166 C244 165 262 172 268 186 Z', 'rgba(255,220,170,0.08)') + [[88, 165], [112, 164]].map(function (q) { return oval(q[0], q[1], 9.5, 6, '#cbbba3') + oval(q[0], q[1] + 2, 9, 4, '#a39079', 0, 0.5) + strich('M' + (q[0] - 4) + ' ' + (q[1] + 1) + ' v4 M' + q[0] + ' ' + (q[1] + 1.4) + ' v4.4 M' + (q[0] + 4) + ' ' + (q[1] + 1) + ' v4', '#50463e', 1.3); }).join('') +
            welpe(174, 172, 0.92) + welpe(218, 166, 0.78, true, '#a08f7c') + welpe(226, 179, 0.86, false, '#7f7164') + gras(0, 60, 184, 18, 26, GRUEN, 4) + gras(268, 320, 184, 18, 26, GRUEN, 9); };
    R['Welpen'] = [126, 88, 96];
    S['Wolf und Hund'] = function () { return himmel(['#bfe2f2', '#e2f2ea', '#f3f4da']) + wolke(226, 28, 1) + huegel(104, 10, '#a9d08d', 5) + huegel(126, 6, '#8cc072', 9) + T('n-wolf', 90, 168, 158, { boden: {} }) + T('hund', 248, 168, 120, { flip: true, boden: {} }) + gras(0, 320, 187, 60, 15, GRUEN, 12); };

    // =================================================================
    // Kapitel 2: Elefant
    // =================================================================
    var SAVGRAS = ['#c7a852', '#a98d3e', '#d8bd6a'];
    S['Elefant'] = function () { return savanne() + T('e-seite', 160, 168, 214, { flip: true, boden: {} }) + gras(0, 320, 184, 60, 22, SAVGRAS, 3); };
    R['Elefant'] = [160, 28, 112];
    S['Elefant trinkt'] = function () { return savanne() + T('e-ruessel', 132, 172, 124, {}) + wasser(150, ['#7fc0d8', '#3f8fb4'], 0.72, 4) + strich('M206 84 q10 6 12 20 M198 90 q4 8 2 18', '#bfe6f5', 2.4) + [[214, 116, 2.4], [221, 108, 1.8], [205, 118, 2], [226, 122, 1.6]].map(function (t) { return kreis(t[0], t[1], t[2], '#9bd6ee'); }).join('') + gras(262, 318, 158, 18, 34, ['#7fa04a', '#93b25a'], 5) + gras(0, 40, 160, 12, 30, ['#7fa04a', '#93b25a'], 8); };
    S['Elefant am Wasserloch'] = function () { return savanne(true) + T('e-seite', 118, 140, 172, {}) + T('e-kind', 238, 144, 92, { flip: true }) + wasser(136, ['#e7b777', '#8c7a78'], 0.9, 6) + '<g opacity="0.28" transform="translate(0 276) scale(1 -1)">' + T('e-seite', 118, 140, 172, { nacht: 0.4 }) + T('e-kind', 238, 144, 92, { flip: true, nacht: 0.4 }) + '</g>' + gras(0, 34, 150, 12, 30, SAVGRAS, 5) + gras(288, 320, 152, 12, 30, SAVGRAS, 7); };
    S['Schlammbad'] = function () { return savanne() + '<rect y="130" width="320" height="50" fill="#b98f5c"/>' + pfad('M14 160 C40 132 120 124 176 128 C244 124 300 138 312 160 C316 178 260 186 160 186 C60 186 8 178 14 160 Z', '#7a5636') + T('e-kind', 158, 168, 176, { haut: pfad('M-10 440 C120 470 260 420 360 470 C470 500 560 440 660 480 C700 500 760 470 790 440 L800 730 L-10 730 Z', '#7a5636', 'opacity="0.86"') + pfad('M300 80 C330 60 380 70 400 100 C420 140 370 160 330 150 C300 140 280 100 300 80 Z M480 170 C510 160 540 180 530 210 C510 240 470 220 480 170 Z M180 190 C210 180 230 200 220 230 C200 250 170 230 180 190 Z', '#7a5636', 'opacity="0.8"') }) + pfad('M30 164 C70 150 120 158 160 154 C210 150 260 162 300 160 C300 178 240 186 160 186 C80 186 34 178 30 164 Z', '#8c6541') + strich('M60 168 q20 -5 40 0 M190 172 q26 -6 52 0', 'rgba(255,230,190,0.35)', 2) + [[246, 70, 4], [262, 58, 3], [256, 86, 2.6], [236, 52, 2.6], [274, 78, 2.2]].map(function (t) { return kreis(t[0], t[1], t[2], '#7a5636'); }).join(''); };
    S['Herde'] = function () { return savanne(true) + T('e-seite', 232, 138, 98, { flip: true, boden: {} }) + T('e-seite', 86, 156, 154, { flip: true, boden: {} }) + T('e-kind', 198, 163, 74, { boden: {} }) + T('e-seite', 273, 158, 86, { flip: true, boden: {} }) + gras(0, 320, 184, 64, 22, SAVGRAS, 9); };
    S['Elefantenkind'] = function () { return himmel(['#bfe3ef', '#e9f3de', '#f7ecc2']) + akazie(286, 108, 54, '#93a65a') + huegel(112, 4, '#cfc37f', 4) + huegel(138, 3, '#c9ab58', 9) + T('e-mutter', 118, 176, 244, {}) + gras(0, 320, 184, 56, 18, SAVGRAS, 5); };
    R['Elefantenkind'] = [44, 74, 106];

    // =================================================================
    // Kapitel 3: Chamäleon
    // =================================================================
    // Farben von dunkel nach hell: wütend = dunkel, will gefallen = bunt
    var BUNT = { wuetend: ['#1d1512', '#2b1c17', '#46302a', '#553a2b', '#6d4734', '#8a5a3a', '#c9853f', '#e0b06a'], froh: ['#123f52', '#14556a', '#1f8f96', '#23a08f', '#37b98f', '#f0a23a', '#f6cf4e', '#fff0a8'] };
    function dickast(d, dick, farbe) { return strich(d, farbe || '#7a5232', dick) + '<g transform="translate(0 ' + r1(-dick * 0.22) + ')">' + strich(d, 'rgba(255,220,170,0.26)', r1(dick * 0.34)) + '</g><g transform="translate(0 ' + r1(dick * 0.28) + ')">' + strich(d, 'rgba(40,20,5,0.26)', r1(dick * 0.32)) + '</g>'; }
    function fliege(x, y, s) { return gruppe(x, y, s, oval(-4, -5, 6, 3, 'rgba(210,230,240,0.85)', 30) + oval(4, -5, 6, 3, 'rgba(210,230,240,0.85)', -30) + oval(0, 0, 5.4, 3.8, '#26313a') + kreis(5, -0.6, 2.8, '#1a2026') + kreis(6, -1.4, 1, '#c0392b')); }
    S['Chamäleon'] = function () { return dschungel() + dickast('M-14 100 C60 92 150 96 210 95 C260 94 300 90 336 92', 25) + strich('M34 104 q18 3 34 -1 M120 88 q20 -3 38 0 M232 103 q24 2 44 -3', 'rgba(50,25,8,0.4)', 1.6) + T('n-c-ast', 162, 151, 268, {}) + ecken() + blaetter([[300, 104, 34, 70, '#3f9d63'], [96, 112, 36, 100, '#3f9d63'], [214, 110, 26, 84, '#57b377']]); };
    R['Chamäleon'] = [204, 18, 92];
    S['Farben'] = function () { return dschungel() + dickast('M-14 48 C50 44 110 48 196 44', 11) + dickast('M124 100 C190 96 250 100 336 96', 11) + dickast('M-14 154 C60 150 130 154 206 150', 11) + T('n-c-ast', 92, 75, 146, {}) + T('n-c-ast', 230, 127, 146, { flip: true, farben: BUNT.froh }) + T('n-c-ast', 92, 181, 146, { farben: BUNT.wuetend }) + blaetter([[188, 46, 26, 40, '#3f9d63'], [312, 100, 28, 100, '#3f9d63'], [198, 152, 30, 30, '#3f9d63']]); };
    S['Augen'] = function () { return himmel(['#1c4a3c', '#2c6b4c', '#4b8f5c']) + blaetter([[-6, 20, 110, 30, '#2a6a47'], [330, 10, 120, 160, '#23593d'], [330, 170, 130, 205, '#2f7450'], [150, -14, 90, 70, '#23593d']]) + T('c-kopf', 146, 188, 300, {}); };
    S['Zunge'] = function () { return dschungel() + dickast('M-14 128 C50 122 110 126 150 124 C180 122 196 124 214 120', 18) + T('n-c-ast', 98, 165, 186, {}) + strich('M184 103 C214 98 250 88 286 76', '#c9566b', 5) + strich('M184 101.6 C214 96.6 250 86.6 286 74.6', 'rgba(255,255,255,0.35)', 1.6) + oval(287, 75, 8, 6, '#b8405a', -18) + fliege(295, 70, 1.25) + ecken() + strich('M305 58 q6 -4 5 -10 M311 68 q8 0 11 -5', 'rgba(40,60,50,0.5)', 1.6); };
    S['Schlange'] = function () { return dschungel() + ast(-8, 128, 330, 112, 13) + T('s-ring', 98, 142, 186, {}) + T('c-klein', 262, 128, 84, { dreh: 4, farben: ['#2f6b3a', '#4a8f4c', '#6fae5f', '#9ccb7c', '#cfe6a4'] }) + ecken() + blaetter([[292, 122, 34, 70, '#3f9d63'], [204, 128, 26, 100, '#57b377']]); };
    S['Winzling'] = function () { return himmel(['#cfe8d8', '#a9d3a6', '#7fb985']) + [[50, 40, 26], [260, 30, 34], [300, 120, 22], [120, 24, 18], [210, 66, 14]].map(function (k) { return kreis(k[0], k[1], k[2], '#fff', 0.16); }).join('') + pfad('M330 186 L330 108 C260 104 170 106 112 112 C84 115 66 126 66 144 C66 162 84 174 114 176 C180 180 260 182 330 186 Z', '#e9b491') + pfad('M330 186 L330 160 C250 158 170 160 110 160 C88 160 72 154 66 146 C67 163 84 174 114 176 C180 180 260 182 330 186 Z', 'rgba(150,80,50,0.22)') + pfad('M70 138 C74 124 92 119 110 121 C116 128 116 142 108 150 C92 153 76 150 70 138 Z', '#f8dcc9') + strich('M214 116 q-4 10 0 22 M222 116 q-4 10 0 20', 'rgba(150,80,50,0.4)', 1.6) + T('c-finger', 176, 121, 112, {}); };

    // =================================================================
    // Kapitel 4: Tiger
    // =================================================================
    var HALM = ['#c9a94e', '#a98a3a', '#dcc274', '#8f9a48'];
    function hirsch(x, y, s, farbe, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + pfad('M-20 0 L-18 -18 C-24 -22 -24 -30 -16 -32 C-4 -35 8 -34 14 -36 L20 -50 C18 -54 20 -58 26 -58 L34 -53 C35 -50 32 -48 28 -48 L22 -30 C22 -24 18 -20 15 -18 L16 0 L13 0 L10 -17 L-12 -17 L-15 0 Z', farbe) + strich('M22 -57 C16 -66 18 -74 14 -80 M18 -68 L11 -70 M26 -58 C28 -68 34 -72 34 -80 M30 -69 L37 -70', farbe, 1.8) + '</g>'; }
    S['Tiger'] = function () { return dschungel() + bambus(12, 9, '#7fb35a', 4) + bambus(26, 7, '#93c46c', 9) + bambus(308, 10, '#7fb35a', 7) + T('n-tiger', 164, 168, 262, { boden: {} }) + gras(0, 320, 187, 66, 18, HALM, 4); };
    R['Tiger'] = [22, 38, 82];
    S['Streifen'] = function () { return himmel(['#e9dfa8', '#d8c878', '#b9a955']) + gras(0, 320, 186, 50, 150, ['#cdb864', '#bda551', '#dccb82'], 3) + T('t-kopf', 166, 186, 126, {}) + gras(0, 320, 186, 40, 40, HALM, 8); };
    R['Streifen'] = [92, 6, 148];
    S['Tigerjagd'] = function () { return himmel(['#f3c987', '#f7e0ae', '#f3ecc4']) + huegel(84, 6, '#b7c07a', 5) + huegel(98, 4, '#c9b562', 9) + hirsch(30, 104, 0.42, '#8a6238') + hirsch(62, 101, 0.34, '#9a7146', true) + gras(0, 320, 124, 64, 24, HALM, 12) + huegel(121, 2, '#bda551', 7) + T('n-tiger', 208, 170, 212, { boden: {} }) + gras(0, 320, 187, 80, 30, HALM, 5) + gras(180, 320, 178, 14, 28, HALM, 16); };
    R['Tigerjagd'] = [92, 66, 80];
    S['Tiger schwimmt'] = function () { return himmel(['#bfe3ef', '#dff2ea', '#cfe6c4']) + huegel(62, 6, '#79b06c', 4) + huegel(74, 3, '#5f9a58', 9) + '<rect y="78" width="320" height="102" fill="#4f9fc0"/>' + strich('M20 92 h40 M96 88 h26 M190 94 h50 M270 88 h30', 'rgba(255,255,255,0.45)', 1.3) + T('n-tiger', 172, 180, 252, { flip: true, dreh: -4 }) + wasser(118, ['#5fb0cd', '#2f7fa6'], 0.84, 3) + strich('M240 122 q22 -10 46 -3 M246 131 q24 -9 52 -1 M74 122 q30 -7 58 0 M50 130 q20 -6 40 0', '#ffffff', 2.2, 'opacity="0.85"') + blaetter([[-10, 30, 70, 20, '#3f8f55'], [-6, 14, 80, 8, '#2f7a48'], [-10, 52, 54, 30, '#57a869']]); };
    S['Tigerkinder'] = function () { return himmel(['#cfe8ea', '#ecf2d2', '#efe3a8']) + tannen(94, 12, 46, '#a8c89a', 6) + huegel(96, 4, '#c6bb6a', 5) + pfad('M60 186 C90 150 140 122 176 97 L212 97 C214 126 250 156 290 186 Z', '#dcc48c') + T('n-tiger-mutter', 216, 170, 60, { boden: { w: 0.62 } }) + T('n-tiger-kind', 132, 174, 62, { boden: { w: 0.6 } }) + T('n-tiger-kind', 64, 162, 48, { flip: true, boden: { w: 0.6 } }) + gras(0, 70, 187, 24, 20, HALM, 7) + gras(260, 320, 187, 22, 22, HALM, 3); };
    R['Tigerkinder'] = [88, 62, 88];
    S['Tiger im Wald'] = function () { return dschungel() + stamm(36, 26, -2, 158, '#7d6244') + stamm(268, 32, -2, 160, '#7d6244') + '<g opacity="0.75">' + stamm(110, 12, -2, 140, '#8f7a5a') + stamm(200, 14, -2, 142, '#8f7a5a') + '</g>' + farn(4, 158, 60, -50, '#3f9d63') + farn(310, 160, 62, -128, '#3f9d63') + T('n-tiger-vorn', 156, 172, 64, { boden: { w: 0.62 } }) + gras(0, 124, 184, 24, 18, ['#3f8f4f', '#57a75f', '#2f7a42'], 4) + gras(190, 320, 184, 26, 18, ['#3f8f4f', '#57a75f', '#2f7a42'], 9) + ecken(); };

    // =================================================================
    // Kapitel 5: Großer Panda
    // =================================================================
    S['Panda'] = function () { return bambuswald() + bambus(34, 11, '#6fae4e', 5) + bambus(62, 8, '#84bf5f', 8) + bambus(290, 12, '#6fae4e', 3) + T('n-panda-sitzt', 166, 172, 156, { boden: {}, z: strich('M470 372 C560 330 650 300 742 232', '#5f9a3f', 11) + blaetter([[600, 318, 130, 18, '#6fb457', 0.18], [660, 288, 130, -8, '#5aa348', 0.18], [708, 258, 120, 26, '#84c46a', 0.18], [742, 232, 130, -38, '#6fb457', 0.18], [640, 300, 110, -74, '#84c46a', 0.18]]) }) + gras(0, 320, 187, 56, 15, GRUEN, 7) + blaetter([[320, 40, 60, 160, '#5aa348', 0.16], [320, 56, 54, 175, '#6fb457', 0.16]]); };
    R['Panda'] = [96, 20, 88];
    S['Panda frisst'] = function () { return bambuswald() + bambus(20, 12, '#6fae4e', 5) + bambus(300, 12, '#6fae4e', 7) + pfad('M36 146 C27 155 18 163 12 172 C9 177 7 181 6 187 L36 187 Z', '#38373f') + pfad('M36 154 C27 161 20 168 16 177 L13 187 L36 187 Z', '#1f1d20') + T('p-kaut', 160, 184, 268, {}) + blaetter([[284, 158, 34, -20, '#6fb457', 0.18], [288, 160, 38, 18, '#5aa348', 0.18], [280, 160, 30, 50, '#84c46a', 0.18]]); };
    R['Panda frisst'] = [44, 20, 140];
    S['Pandapfote'] = function () {
        var stiel = ast(-40, 80, 370, 124, 16, '#79b356') + strich('M62 82 l-2 16 M258 104 l-2 16', 'rgba(40,80,20,0.55)', 3);
        var kralle = function (x, y, l, d) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + d + ')">' + pfad('M-4 0 C-5 ' + l * 0.5 + ' -2 ' + l * 0.85 + ' 3 ' + l + ' C5 ' + l * 0.7 + ' 5 ' + l * 0.3 + ' 4 0 Z', '#ead9bb') + pfad('M0 0 C1 ' + l * 0.5 + ' 2 ' + l * 0.8 + ' 3 ' + l + ' C5 ' + l * 0.7 + ' 5 ' + l * 0.3 + ' 4 0 Z', 'rgba(120,80,40,0.3)') + '</g>'; };
        return himmel(['#d3efdd', '#cfe8b8', '#a9d28e']) + bambus(26, 9, '#9fce88', 5) + bambus(296, 9, '#9fce88', 4) + '<g transform="translate(22 -4) scale(0.86)">' + stiel +
            pfad('M84 190 C88 160 92 140 90 122 C74 112 72 84 88 64 C100 46 128 36 156 36 C186 35 212 48 222 70 C234 90 236 116 238 140 C240 160 244 186 250 230 L78 230 C80 210 82 200 84 190 Z', '#1d1e24') +
            pfad('M88 70 C100 48 128 38 156 38 C186 37 210 50 220 70 C200 58 176 54 156 56 C130 57 106 62 88 70 Z', '#3a3b45') + strich('M112 62 q-6 18 -2 34 M138 56 q-6 20 -2 40 M166 56 q-4 20 0 42 M194 62 q0 18 4 34', 'rgba(110,112,128,0.35)', 2) +
            kralle(92, 96, 26, 10) + kralle(114, 102, 26, 4) + kralle(140, 106, 27, 0) + kralle(168, 108, 26, -4) + kralle(195, 106, 24, -10) +
            pfad('M224 186 C196 180 184 160 190 142 C195 128 212 122 224 128 C238 135 244 154 244 168 Z', '#34353f') + pfad('M203 158 C199 146 206 134 216 134 C227 135 232 148 230 158 C227 168 208 170 203 158 Z', '#77727a') +
            strich('M292 176 C284 160 268 148 250 146', '#d35400', 3.4) + pfad('M243 145 L255 138 L254 153 Z', '#d35400') + '</g>';
    };
    S['Panda klettert'] = function () { return bambuswald() + blaetter([[330, 10, 110, 165, '#6fb457'], [330, 40, 90, 185, '#57a04a'], [-8, 10, 80, 20, '#6fb457']]) + pfad('M150 80 L200 72 L240 80 L244 112 L176 146 Z', '#1d1e24') + T('p-klettert', 118, 184, 250, { form: 'M-40 -40 L720 -40 L806 262 L806 720 L-40 720 Z' }) + ast(104, 194, 336, 66, 17, '#8a6440') + pfad('M203 88 C205 77 212 71.5 221 71 C234 70 244 74 248 82 C255 92 252 105 240 110 C226 116 208 112 203 102 C200 96 201 92 203 88 Z', '#1d1e24') + strich('M212 82 q10 -6 22 -3', 'rgba(110,112,128,0.5)', 2) + [[212, 106, 14], [223, 110, 6], [234, 109, -4], [243, 103, -14]].map(function (k) { return '<g transform="translate(' + k[0] + ' ' + k[1] + ') rotate(' + k[2] + ')">' + pfad('M-2.4 0 C-3 5 -1 9 1.6 12 C3 8 3 4 2.4 0 Z', '#ead9bb') + '</g>'; }).join(''); };
    R['Panda klettert'] = [46, 4, 132];
    S['Panda allein'] = function () { return himmel(['#cfe3e6', '#dcebe0', '#e4efd2']) + [22, 58, 100, 150, 196, 240, 300].map(function (x, i) { return '<g opacity="0.3">' + bambus(x, 6, '#8dbf83', i + 2) + '</g>'; }).join('') + huegel(138, 5, '#a9cf90', 5) + stamm(272, 44, -2, 160, '#8f6a48') + strich('M258 58 l8 34 M267 54 l8 34 M276 56 l7 32 M285 60 l6 28', '#e8cfa6', 3.4) + huegel(156, 3, '#83b96a', 9) + T('n-panda-geht', 128, 176, 124, { boden: { w: 0.5 } }) + gras(0, 104, 187, 24, 14, GRUEN, 7) + gras(170, 320, 187, 34, 14, GRUEN, 3); };
    S['Pandababy'] = function () {
        return himmel(['#5a4636', '#3f3026', '#2b201a']) + pfad('M-5 185 L-5 132 C60 120 120 128 170 126 C230 124 280 130 325 122 L325 185 Z', '#8c6a45') + gras(0, 320, 186, 40, 26, ['#b9995f', '#9c7d49', '#cbb07a'], 4) + pfad('M96 172 C94 146 104 128 128 122 C158 114 192 118 204 130 C216 142 220 158 218 172 Z', '#6f5a45') + pfad('M104 142 C112 128 134 122 160 122 C180 122 196 126 204 134 C184 130 140 132 104 142 Z', 'rgba(255,225,180,0.16)') + T('n-panda-liegt', 104, 166, 190, {}) +
            gruppe(258, 162, 0.86, strich('M30 -4 C44 -8 50 2 60 0', '#f0b3a6', 6) + pfad('M-26 2 C-34 -12 -20 -25 0 -25 C22 -25 36 -16 36 -4 C36 5 24 8 4 8 C-14 8 -22 8 -26 2 Z', '#f2b9ad') + pfad('M-26 2 C-30 -6 -24 -14 -16 -18 C-14 -6 6 2 36 -4 C36 5 24 8 4 8 C-14 8 -22 8 -26 2 Z', 'rgba(190,90,80,0.16)') + kreis(-32, -8, 17, '#f5c4b8') + oval(-45, -3, 7, 5.6, '#f7d0c6') + oval(-51, -4, 2.4, 1.8, '#a8564f') + strich('M-42 -11 q3.4 2.6 7 0.6', '#8c4a44', 1.6) + strich('M-48 1 q4 2.4 7 0', '#a85a54', 1.3) + oval(-22, -20, 4.4, 3.6, '#e9a398') + pfad('M-14 4 C-20 12 -16 16 -10 14 C-4 12 -4 6 -4 4 Z M16 4 C12 12 16 15 22 13 C28 11 26 4 24 2 Z', '#ecaa9e') + strich('M-12 -22 q3 -3 1 -6 M-4 -25 q3 -3 1 -6 M5 -25 q3 -3 2 -6 M14 -23 q3 -2 3 -5 M22 -19 q4 -2 4 -5 M-36 -24 q1 -3 -1 -5 M-28 -24 q3 -2 3 -5', '#ffffff', 1.2));
    };
    S['Panda im Schutzwald'] = function () { return bambuswald() + stamm(150, 40, -4, 186, '#8a6440') + ast(150, 96, 262, 60, 12, '#8a6440') + T('p-baum', 172, 150, 108, {}) + bambus(30, 12, '#6fae4e', 5) + bambus(292, 12, '#6fae4e', 3) + blaetter([[60, 0, 70, 80, '#6fb457'], [90, -4, 60, 60, '#57a04a'], [248, -6, 58, 84, '#6fb457'], [262, 60, 30, 30, '#6fb457'], [256, 62, 26, -40, '#57a04a']]) + gras(0, 320, 184, 56, 18, GRUEN, 9); };

    // =================================================================
    // Kapitel 6: Schneeaffe
    // =================================================================
    function dampf(l) { return l.map(function (d) { return strich('M' + d[0] + ' ' + d[1] + ' q-7 -9 0 -18 t0 -18', '#ffffff', d[2], 'opacity="0.55"'); }).join(''); }
    S['Schneeaffe'] = function () { return schneeland() + stein(60, 160, 84, '#8d97a3') + stein(262, 164, 96, '#7f8a97') + pfad('M22 140 C30 126 88 124 98 140 C80 134 40 134 22 140 Z M218 136 C230 120 296 118 308 138 C286 130 240 130 218 136 Z', '#fff') + T('a-sitzt', 162, 170, 112, { boden: {} }) + flocken(46, 7); };
    R['Schneeaffe'] = [118, 18, 92];
    S['Heiße Quelle'] = function () { return schneeland() + stein(34, 132, 80, '#7f8a97') + stein(284, 130, 92, '#8d97a3') + pfad('M-4 112 C10 92 62 92 74 114 C50 104 20 104 -4 112 Z M240 104 C254 82 318 84 330 106 C306 96 266 96 240 104 Z', '#fff') + T('a-kopf', 236, 152, 82, {}) + T('a-bad', 120, 160, 170, {}) + wasser(134, ['#9fd3d8', '#4f9fae'], 0.82, 5) + dampf([[40, 128, 6], [86, 112, 5], [190, 118, 7], [222, 100, 5], [286, 128, 6]]) + flocken(36, 4); };
    R['Heiße Quelle'] = [50, 28, 116];
    S['Affengruppe'] = function () { return schneeland() + T('a-fluss', 66, 162, 82, { boden: {} }) + T('a-jung', 246, 164, 112, { boden: {} }) + T('a-sitzt', 152, 170, 98, { boden: {} }) + flocken(40, 12); };
    S['Dickes Fell'] = function () { return himmel(['#8fb4d3', '#c3dbe9', '#e8f1f6']) + tannen(130, 9, 80, '#7f9fae', 8, true) + T('a-kopf', 224, 186, 194, {}) + flocken(64, 5) + kreis(116, 30, 3, '#fff') + kreis(170, 20, 3.4, '#fff') + kreis(208, 36, 2.8, '#fff'); };
    R['Dickes Fell'] = [140, 14, 160];
    S['Baumrinde'] = function () { return schneeland() + stamm(258, 46, -4, 170, '#8a6846') + pfad('M238 66 C250 60 262 62 270 70 L268 124 C258 130 244 128 238 120 Z', '#e3c79a') + strich('M246 74 v44 M256 72 v50', 'rgba(140,95,50,0.5)', 1.4) + T('a-frisst', 158, 172, 118, { boden: {} }) + pfad('M92 122 C100 108 118 96 128 92 L134 100 C124 108 112 120 104 130 Z', '#a9805a') + pfad('M92 122 C100 108 118 96 128 92 L130 95 C119 101 104 112 96 126 Z', '#e3c79a') + pfad('M212 176 C240 164 290 164 320 172 L320 186 L212 186 Z', '#fff') + flocken(38, 9); };
    S['Affe fischt'] = function () { return schneeland() + pfad('M-5 120 C60 116 120 128 180 126 C240 124 290 132 325 128 L325 185 L-5 185 Z', '#5fa6c4') + strich('M150 144 h40 M210 156 h50 M130 168 h44 M250 138 h34', 'rgba(255,255,255,0.55)', 1.5) + pfad('M-5 118 C40 112 100 122 128 138 C138 150 120 168 96 186 L-5 186 Z', '#f3f8fb') + stein(292, 134, 46, '#8d97a3') + T('a-bad', 104, 166, 178, {}) + fisch(206, 146, 38, '#8fa6b4', false, -38) + strich('M186 164 q12 -8 24 -2 M180 172 q18 -8 38 0', '#ffffff', 2) + kreis(214, 128, 2, '#d7eef8') + kreis(196, 122, 1.6, '#d7eef8') + kreis(222, 138, 1.5, '#d7eef8') + flocken(30, 14); };

    // =================================================================
    // Kapitel 7: Känguru
    // =================================================================
    var STEPPE = ['#b9a35a', '#9c8b45', '#cdb870'];
    // Der große Sprung ist ganz von Hand gezeichnet (1600 × 900 Punkte, @ = eindeutige Kennung)
    var SPRUNG = '<defs><linearGradient id="@sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ee"/><stop offset=".62" stop-color="#e3f1ea"/><stop offset="1" stop-color="#fbe7c4"/></linearGradient><linearGradient id="@fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a94f1f"/><stop offset=".45" stop-color="#c96a2c"/><stop offset="1" stop-color="#e09a5b"/></linearGradient><linearGradient id="@tail" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b85c25"/><stop offset=".45" stop-color="#dba36b"/><stop offset="1" stop-color="#ecca9a"/></linearGradient><linearGradient id="@thigh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cd7434"/><stop offset=".6" stop-color="#e2a468"/><stop offset="1" stop-color="#f1d3a8"/></linearGradient><linearGradient id="@leg" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efcfa3"/><stop offset="1" stop-color="#f7e3c4"/></linearGradient><linearGradient id="@mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9774a"/><stop offset="1" stop-color="#b85635"/></linearGradient><linearGradient id="@sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e39a5c"/><stop offset="1" stop-color="#c4683a"/></linearGradient></defs><rect width="1600" height="900" fill="url(#@sky)"/><circle cx="215" cy="150" r="66" fill="#fff3c4" opacity=".7"/><circle cx="215" cy="150" r="48" fill="#ffd964"/><path d="M1010 120 q30-40 75-22 q28-40 78-12 q52-6 50 34 z" fill="#fff" opacity=".85"/><path d="M480 90 q22-28 54-15 q22-28 56-8 q38-4 36 23 z" fill="#fff" opacity=".7"/><path d="M0 610 L90 600 L150 505 L200 480 L520 476 L560 500 L625 598 L1600 610 V700 H0Z" fill="#d9a184" opacity=".65"/><path d="M930 640 L985 545 L1030 500 L1085 486 L1440 482 L1492 500 L1530 552 L1600 575 V700 H930Z" fill="url(#@mesa)"/><path d="M1085 486 L1070 640 M1190 484 L1180 640 M1310 483 L1318 640 M1440 482 L1455 640" stroke="#a34a2d" stroke-width="7" opacity=".35" fill="none"/><path d="M0 640 Q400 600 800 632 T1600 620 V900 H0Z" fill="url(#@sand)"/><path d="M0 770 Q420 720 820 765 T1600 745 V900 H0Z" fill="#b95d33" opacity=".55"/><ellipse cx="800" cy="838" rx="430" ry="24" fill="#7d3517" opacity=".38"/><g fill="none" stroke-linecap="round" stroke-width="8"><g stroke="#8b9a45"><path d="M150 800 q-12-46-34-62 M156 800 q0-56 6-78 M164 800 q12-46 38-58"/><path d="M1405 830 q-14-54-42-74 M1414 830 q0-66 8-90 M1424 830 q14-54 46-68"/></g><g stroke="#a9a552"><path d="M330 700 q-6-26-18-34 M336 700 q0-30 4-42 M342 700 q6-26 20-32"/><path d="M1130 706 q-6-26-18-34 M1136 706 q0-30 4-42 M1142 706 q6-26 20-32"/></g></g><g transform="translate(110 25)"><!-- hinteres Bein --><path d="M742 470 C680 500 560 540 505 566 C488 580 494 606 500 628 C506 672 518 716 548 752 C560 766 576 764 574 744 C566 706 556 670 560 640 C640 612 740 566 800 530Z" fill="#c58a56"/><!-- Schwanz --><path d="M660 280 C590 318 528 362 480 416 C420 492 384 568 326 624 C262 680 150 706 48 650 C40 648 40 658 48 668 C92 726 176 752 256 734 C352 712 412 640 462 560 C500 502 560 456 640 440Z" fill="url(#@tail)"/><path d="M48 668 C92 726 176 752 256 734 C352 712 412 640 462 560 C500 502 560 456 640 440 L630 418 C552 438 486 482 446 540 C396 618 340 684 250 706 C176 724 104 706 48 668Z" fill="#f3dcb6" opacity=".75"/><!-- hinterer Arm --><path d="M1088 400 C1092 440 1104 462 1118 484 C1104 488 1092 494 1090 508 C1092 528 1120 534 1136 520 L1146 470 L1130 410Z" fill="#b98253"/><!-- Koerper --><path d="M606 420 C590 370 604 318 652 284 C716 240 800 222 886 232 C966 242 1040 262 1110 252 C1150 246 1178 214 1206 160 C1222 142 1256 150 1262 176 C1262 218 1250 256 1230 290 C1222 318 1214 342 1200 362 C1172 396 1130 428 1088 452 C1040 486 960 512 872 516 C780 520 640 500 606 420Z" fill="url(#@fur)"/><!-- heller Bauch und Kehle --><path d="M1262 200 C1262 230 1250 258 1230 290 C1222 318 1214 342 1200 362 C1180 386 1156 402 1132 420 C1160 380 1190 340 1200 300 C1212 262 1234 226 1262 200Z" fill="#f4dcb8"/><path d="M872 516 C960 512 1040 486 1088 452 C1040 462 960 480 896 484Z" fill="#f0cfa2"/><!-- Fellstriche --><g fill="none" stroke="#a44d1f" stroke-width="5" stroke-linecap="round" opacity=".42"><path d="M930 392 q14 34 4 70 M970 384 q14 38 4 76 M1010 374 q12 38 2 74 M1046 364 q10 34 2 66"/><path d="M760 252 q40-12 84-8 M880 256 q44 2 82 12"/></g><!-- Oberschenkel --><path d="M618 412 C606 352 676 318 752 330 C832 342 908 384 920 428 C924 470 896 508 852 524 C816 540 772 548 744 556 C700 520 636 480 618 412Z" fill="url(#@thigh)"/><!-- vorderes Bein: Unterschenkel und Fuss --><path d="M734 476 C680 506 600 534 540 556 C516 566 514 592 520 616 C530 668 546 716 582 756 C596 772 616 768 612 746 C598 712 582 676 582 646 C640 626 730 584 800 546 C840 530 838 478 800 470 C776 464 754 466 734 476Z" fill="url(#@leg)"/><path d="M520 616 C530 668 546 716 582 756 C596 772 616 768 612 746 C602 720 590 696 585 672" fill="none" stroke="#c79a68" stroke-width="5" opacity=".6"/><path d="M582 756 C596 772 616 768 612 746 L600 730Z" fill="#5b3a26"/><!-- vorderer Arm --><path d="M1098 330 C1130 298 1196 304 1206 344 C1200 378 1168 392 1144 410 C1150 440 1160 470 1168 498 C1170 522 1150 534 1126 530 C1110 530 1096 520 1094 506 C1104 502 1118 500 1124 492 C1116 462 1098 436 1088 402 C1082 374 1086 346 1098 330Z" fill="#d27f42"/><path d="M1088 402 C1098 436 1116 462 1124 492 C1118 500 1104 502 1094 506 C1096 520 1110 530 1126 530 C1150 534 1170 522 1168 498 C1160 470 1150 440 1144 410 C1128 420 1100 420 1088 402Z" fill="#f1d3a8"/><path d="M1094 506 C1084 510 1082 522 1090 528 C1104 538 1136 538 1146 526 C1136 510 1112 500 1094 506Z" fill="#4a2f20"/><!-- hinteres Ohr --><path d="M1226 150 C1214 108 1216 70 1236 48 C1256 62 1264 104 1258 150Z" fill="#a85a2c"/><!-- Kopf --><path d="M1206 166 C1220 138 1262 134 1292 160 C1316 184 1330 220 1350 248 C1362 268 1350 288 1326 294 C1300 300 1268 288 1244 268 C1218 246 1196 204 1206 166Z" fill="#c9814c"/><path d="M1262 228 C1290 226 1320 236 1350 252 C1360 270 1348 288 1326 294 C1300 300 1268 288 1244 268 C1246 250 1252 236 1262 228Z" fill="#f3dfc2"/><path d="M1336 240 C1350 240 1362 254 1358 268 C1350 274 1338 268 1334 258Z" fill="#33211a"/><path d="M1348 280 C1330 284 1312 282 1300 276" fill="none" stroke="#5b3a26" stroke-width="4" stroke-linecap="round"/><ellipse cx="1294" cy="204" rx="11" ry="12" fill="#22150f"/><circle cx="1298" cy="200" r="4" fill="#fff"/><path d="M1280 190 q12-10 26 0" fill="none" stroke="#7a3f1c" stroke-width="5" stroke-linecap="round"/><!-- vorderes Ohr --><path d="M1238 164 C1220 116 1232 66 1266 42 C1296 66 1302 122 1276 170 C1264 180 1248 178 1238 164Z" fill="#c9773c"/><path d="M1250 156 C1238 118 1246 84 1266 64 C1284 86 1286 122 1270 158Z" fill="#f0c9a8"/></g>';
    S['Känguru'] = function () { return wueste() + T('n-k-seite', 154, 170, 232, { boden: { x: 10 } }) + gras(0, 320, 187, 44, 15, STEPPE, 4); };
    R['Känguru'] = [200, 8, 88];
    S['Sprung'] = function () { return '<g transform="scale(0.2)">' + SPRUNG.replace(/@/g, neu()) + '</g>'; };
    S['Känguru steht'] = function () { return wueste() + T('n-k-fuenf', 168, 168, 246, { boden: {} }) + gras(0, 320, 187, 44, 14, STEPPE, 9) + strich('M26 100 C26 118 32 130 44 138', '#d35400', 3) + pfad('M51 144 L37 142 L45 131 Z', '#d35400'); };
    S['Beutel'] = function () {
        return wueste() + oval(162, 173, 46, 5, 'rgba(90,40,15,0.28)') + '<g transform="translate(160 176) scale(0.867) translate(-160 -208)">' + T('k-aufrecht', 160, 208, 120, {}) +
            // Das Junge schaut aus dem Beutel: Kopf vom großen Känguru, klein, davor der Beutelrand
            T('k-aufrecht', 166, 218, 76, { feld: [0, 0, 1, 0.33] }) +
            pfad('M130 128 C138 119 150 129 161 129 C172 129 182 118 188 125 C194 140 186 168 168 176 C150 179 132 162 130 128 Z', '#d99a5e') + pfad('M130 128 C138 119 150 129 161 129 C172 129 182 118 188 125 C189 129 189 132 188 136 C180 130 172 137 161 137 C151 137 140 130 131 137 C130 134 130 131 130 128 Z', '#f3d2a2') + '</g>' + gras(0, 320, 187, 44, 14, STEPPE, 14);
    };
    R['Beutel'] = [106, 39, 108];
    S['Schatten'] = function () { return wueste() + laubbaum(66, 158, 176, '#7f9a4c', '#647d3a') + oval(150, 166, 140, 15, 'rgba(70,35,15,0.35)') + T('k-liegt', 176, 172, 178, {}) + gras(0, 320, 184, 40, 16, STEPPE, 11); };
    R['Schatten'] = [118, 40, 122];
    S['Känguru schnell'] = function () { return wueste() + T('k-sprung', 84, 116, 104, {}) + T('k-sprung', 208, 142, 196, {}) + oval(190, 168, 74, 5, 'rgba(90,40,15,0.28)') + strich('M20 84 h34 M8 96 h40 M24 108 h26 M92 142 h-40 M84 152 h-26', 'rgba(255,255,255,0.75)', 2.4) + [[96, 164, 9], [82, 168, 7], [110, 170, 6], [66, 166, 5]].map(function (q) { return oval(q[0], q[1], q[2], q[2] * 0.6, '#e9bd8c', 0, 0.75); }).join('') + gras(0, 320, 184, 40, 14, STEPPE, 6); };

    // =================================================================
    // Kapitel 8: Kiwi
    // =================================================================
    var FARN = ['#3f8f4f', '#57a75f', '#2f7a42'];
    function wurm(x, y, s) { return gruppe(x, y, s, strich('M0 0 C4 -8 10 -8 12 0 S20 8 24 0', '#d98a83', 4.4) + strich('M0 -1 C4 -9 10 -9 12 -1 S20 7 24 -1', 'rgba(255,255,255,0.35)', 1.3)); }
    function farnwald(nacht) {
        var g = nacht ? ['#16382f', '#1d4a3a', '#122e28'] : ['#3f8f55', '#58a866', '#2f7a48'];
        return (nacht ? himmel(['#14224a', '#24416a', '#2f5a63']) + sterne(30, 9, 70) + mond(258, 32, 13) + tannen(118, 11, 70, '#1b3b46', 5) + huegel(120, 6, '#18403a', 4) + huegel(142, 4, '#143530', 9)
            : himmel(['#cfe9ee', '#e3f1d8', '#eef3cf']) + tannen(116, 11, 70, '#a9ccae', 5) + huegel(118, 6, '#8cbf79', 4) + huegel(140, 4, '#74ac60', 9)) +
            farn(6, 150, 74, -62, g[0]) + farn(4, 156, 66, -28, g[1]) + farn(316, 150, 74, -118, g[0]) + farn(318, 158, 66, -152, g[1]);
    }
    S['Kiwi am Tag'] = function () { return farnwald() + T('ki-seite', 146, 158, 168, { boden: {} }) + gras(0, 320, 184, 56, 16, FARN, 4); };
    R['Kiwi am Tag'] = [128, 46, 116];
    S['Kiwifedern'] = function () { return himmel(['#d8ecd6', '#c2e0bd', '#a6cfa0']) + huegel(150, 6, '#8cc68d', 5) + T('ki-seite', 116, 210, 268, {}) + (function () { var z = zufall(5), o = ''; for (var i = 0; i < 74; i++) { var x = 14 + z() * 168, y = 74 + z() * 96; if (Math.pow((x - 98) / 92, 2) + Math.pow((y - 126) / 62, 2) < 1) o += strich('M' + r1(x) + ' ' + r1(y) + ' q' + r1(-6 - z() * 5) + ' ' + r1(5 + z() * 5) + ' ' + r1(-9 - z() * 6) + ' ' + r1(13 + z() * 7), z() > 0.5 ? 'rgba(235,210,170,0.5)' : 'rgba(50,30,15,0.38)', 1.4); } return o; })() + kreis(276, 128, 37, '#fffdf6', 0.85) + gruppe(273, 133, 0.72, strich('M0 40 C-6 10 -2 -20 10 -48', '#5f4634', 2) + (function () { var o = ''; for (var i = 0; i < 17; i++) { var t = i / 17, y = 30 - t * 74, x = -4 + t * 13; o += strich('M' + r1(x) + ' ' + r1(y) + ' q-8 -3 -15 -12 M' + r1(x) + ' ' + r1(y) + ' q8 -5 13 -15', i % 2 ? '#a07f5c' : '#7f6147', 1.5); } return o; })()); };
    S['Kiwi sucht'] = function () { return farnwald() + '<rect y="150" width="320" height="40" fill="#7a5638"/>' + pfad('M-5 150 C60 144 120 154 180 148 C240 144 290 152 325 148 L325 160 C250 166 90 164 -5 162 Z', '#74ac60') + T('ki-seite', 122, 158, 160, { dreh: 14, boden: {} }) + pfad('M206 146 C214 140 232 140 240 147 C236 152 212 152 206 146 Z', '#5b3e28') + wurm(214, 170, 1) + wurm(262, 174, 0.8) + wurm(70, 172, 0.8) + gras(0, 190, 160, 24, 14, FARN, 7) + gras(250, 320, 160, 14, 14, FARN, 8) + strich('M196 118 q6 -4 5 -10 M206 124 q8 -2 10 -9', 'rgba(255,255,255,0.7)', 1.8); };
    S['Kiwi'] = function () { return farnwald(true) + T('ki-seite', 146, 160, 164, { boden: {}, nacht: 0.34 }) + gras(0, 320, 184, 56, 16, ['#16382f', '#1d4a3a', '#205241'], 4); };
    R['Kiwi'] = [128, 48, 116];
    S['Kiwi-Ei'] = function () { return farnwald() + pfad('M-5 158 C60 150 260 150 325 158 L325 186 L-5 186 Z', '#8a6a48') + gras(120, 318, 182, 40, 12, ['#b9995f', '#9c7d49', '#cbb07a'], 6) + T('ki-seite', 98, 166, 146, { boden: {} }) + oval(236, 172, 36, 6, 'rgba(50,30,15,0.35)') + pfad('M202 142 C202 112 218 92 236 92 C254 92 270 112 270 142 C270 160 256 172 236 172 C216 172 202 160 202 142 Z', '#f2ead6') + pfad('M202 142 C202 160 216 172 236 172 C256 172 270 160 270 142 C262 156 210 156 202 142 Z', 'rgba(150,120,80,0.2)') + oval(224, 116, 7, 13, '#fff', 18, 0.7) + pfad('M284 162 C284 150 290 143 296 143 C302 143 308 150 308 162 C308 169 303 173 296 173 C289 173 284 169 284 162 Z', '#e3b98f') + oval(292, 153, 2.2, 4, '#fff', 18, 0.6) + gras(150, 200, 184, 10, 12, ['#b9995f', '#cbb07a'], 9); };
    S['Kiwi im Gras'] = function () { return himmel(['#bfe3ef', '#e3f1d8', '#f3f0cc']) + huegel(96, 10, '#a3cf8b', 5) + huegel(120, 5, '#7fb86a', 8) + [18, 74, 246, 302].map(function (x) { return '<rect x="' + x + '" y="84" width="7" height="58" rx="2" fill="#a3815c"/>'; }).join('') + strich('M-5 98 H330 M-5 114 H330 M-5 130 H330', '#8d6d4a', 3) + T('ki-seite', 168, 168, 150, { flip: true, boden: {} }) + gras(0, 320, 186, 80, 38, GRUEN, 3); };

    // =================================================================
    // Kapitel 9: Tukan
    // =================================================================
    function tropen() { return regenwald() + ecken(); }
    S['Tukan'] = function () { return tropen() + dickast('M-14 184 C40 168 84 153 111 140 C138 127 150 121 159 117 C200 100 260 98 336 84', 12) + T('tu-ast', 150, 156, 196, {}) + blaetter([[34, 172, 40, 40, '#3f9d63'], [286, 92, 40, 50, '#57b377'], [232, 104, 30, 90, '#3f9d63']]); };
    R['Tukan'] = [130, 10, 122];
    S['Schnabel'] = function () {
        var k = neu(), fenster = 'M196 24 C222 26 252 44 272 70 C266 77 248 74 232 65 C214 55 200 42 196 30 Z', wabe = '';
        for (var i = 0; i < 10; i++) for (var j = 0; j < 6; j++) wabe += '<circle cx="' + (192 + i * 9 + (j % 2) * 4.5) + '" cy="' + (14 + j * 7.6 + i * 4) + '" r="3.8" fill="#fff6dc" stroke="#d9a24a" stroke-width="1.2"/>';
        return tropen() + dickast('M30 236 C84 204 118 184 139 173 C168 158 240 160 336 142', 20) + T('tu-ast', 124, 236, 330, {}) + '<defs><clipPath id="' + k + '"><path d="' + fenster + '"/></clipPath></defs>' + pfad(fenster, '#f0c56a') + '<g clip-path="url(#' + k + ')">' + wabe + '</g>' + strich(fenster, '#a8521a', 2);
    };
    R['Schnabel'] = [140, 0, 170];
    S['Früchte'] = function () { return tropen() + ast(-8, 156, 210, 146, 11) + ast(330, 40, 214, 78, 5) + T('tu-boden', 116, 160, 192, {}) + [[228, 74, 8], [242, 82, 9], [258, 66, 8], [274, 72, 9], [292, 58, 8], [300, 74, 7]].map(function (f) { return strich('M' + f[0] + ' ' + (f[1] - f[2]) + ' v-6', '#5f7a35', 1.6) + kreis(f[0], f[1], f[2], '#d6453d') + kreis(f[0] - f[2] * 0.3, f[1] - f[2] * 0.3, f[2] * 0.28, 'rgba(255,255,255,0.65)'); }).join('') + kreis(216, 66, 7, '#d6453d') + kreis(214, 64, 2, 'rgba(255,255,255,0.65)') + blaetter([[268, 60, 34, -30, '#3f9d63'], [246, 68, 30, 200, '#57b377'], [300, 50, 30, 30, '#3f9d63']]); };
    R['Früchte'] = [96, 34, 130];
    S['Hüpfen'] = function () { return tropen() + ast(-8, 160, 150, 152, 10) + dickast('M146 122 C180 114 206 105 224 97 C240 90 246 88 251 86 C276 78 300 80 336 70', 9) + dickast('M-14 82 C6 77 18 71 27 66 C38 61 42 60 45 58 C64 50 88 54 110 48', 7) + T('tu-boden', 70, 164, 116, {}) + T('tu-ast', 246, 106, 108, {}) + T('tu-ast', 42, 72, 74, {}) + '<path d="M116 106 C130 76 158 58 186 66" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>' + pfad('M195 72 L181 71 L188 59 Z', '#fff') + blaetter([[140, 150, 30, 30, '#3f9d63'], [310, 78, 34, 60, '#57b377']]); };
    S['Baumhöhle'] = function () { return tropen() + stamm(170, 148, -4, 190, '#7d5d40') + oval(170, 92, 58, 62, '#4e3725') + oval(170, 94, 50, 54, '#2a1c13') + loch(170, 94, 50, 54, T('tu-ast', 142, 168, 140, {}) + pfad('M108 144 C136 128 204 128 232 144 L232 160 L108 160 Z', '#3b2919')) + strich('M116 66 C122 46 142 32 170 31 C198 32 218 46 224 66', '#94724f', 5) + blaetter([[250, 20, 60, 60, '#3f9d63'], [92, 24, 50, 120, '#57b377']]); };
    R['Baumhöhle'] = [104, 28, 132];
    S['Wärme'] = function () { return himmel(['#fbd38d', '#fde7b4', '#e6efb8']) + sonne(46, 38, 17, '#fff0a8') + huegel(118, 10, '#a9cf86', 6) + huegel(142, 5, '#83b96a', 9) + ast(-8, 166, 330, 158, 11) + glanz('#ff5a2a', 226, 48, 62, 0.75) + T('tu-boden', 152, 168, 200, {}) + ['M206 18 q-7 -8 0 -14 t0 -13', 'M228 14 q-7 -8 0 -14 t0 -13', 'M250 22 q-7 -8 0 -14 t0 -13', 'M268 40 q9 -4 13 -12 t12 -10', 'M270 60 q9 1 15 -5 t14 -6'].map(function (d) { return strich(d, '#e8483b', 3.2, 'opacity="0.8"'); }).join('') + blaetter([[20, 168, 40, 40, '#3f9d63'], [288, 160, 34, 70, '#57b377']]); };

    // =================================================================
    // Kapitel 10: Faultier
    // =================================================================
    // Arm oder Bein eines Faultiers: Fell mit Licht, am Ende drei lange Krallen (letzter Punkt = am Ast)
    function glied(d, b, farbe, hell) { var e = d.trim().split(/[ ,]+/), x = +e[e.length - 2], y = +e[e.length - 1]; return strich(d, farbe || '#7d634c', b) + '<g transform="translate(' + r1(-b * 0.18) + ' 0)">' + strich(d, hell || '#bfa280', r1(b * 0.42)) + '</g>' + strich('M' + (x - 5) + ' ' + y + ' q-3 -11 5 -16 M' + x + ' ' + y + ' q-3 -11 5 -16 M' + (x + 5) + ' ' + y + ' q-3 -11 5 -16', '#ead9bb', 2.8); }
    S['Faultier'] = function () { return tropen() + ast(-8, 34, 330, 24, 13, '#7a5a3a') + glied('M112 112 C92 92 84 62 92 34', 17) + glied('M140 118 C122 96 114 66 118 34', 16) + T('f-boden', 170, 152, 186, { dreh: 156, feld: [0, 0, 0.77, 1] }) + strich('M233 40 q-3 -13 5 -19 M239 39 q-3 -13 5 -19 M245 37 q-2 -13 5 -18 M170 26 q-3 -10 4 -15 M176 25 q-3 -10 4 -15', '#ead9bb', 2.6) + pfad('M96 118 C100 100 122 90 146 96 C150 112 140 132 122 136 C106 136 96 130 96 118 Z', '#96795c') + pfad('M96 118 C98 108 106 100 118 97 C108 106 106 122 116 135 C104 135 96 129 96 118 Z', '#bfa280') + blaetter([[110, 30, 34, 100, '#3f9d63'], [260, 26, 36, 70, '#57b377'], [30, 34, 30, 80, '#57b377']]); };
    R['Faultier'] = [100, 36, 118];
    // Faultier am Stamm (der Stamm steht bei x = 98)
    function amStamm(farben, arm) { return T('f-gruen', 156, 174, 92, { farben: farben }) + pfad('M128 60 C116 50 104 40 92 34 C84 32 80 38 86 44 C98 54 112 68 126 82 Z', arm) + strich('M88 36 q-9 -2 -12 6 M88 40 q-8 1 -10 8 M92 44 q-7 3 -7 9', '#ead9bb', 3) + pfad('M132 160 C118 160 104 152 94 146 C86 146 86 154 94 158 C106 168 122 174 136 172 Z', arm) + strich('M94 148 q-9 -2 -12 5 M92 153 q-8 1 -9 7', '#ead9bb', 3); }
    S['Faultier klettert'] = function () { return tropen() + stamm(98, 46, -4, 186, '#a8926e') + amStamm(['#3d3128', '#6b5643', '#96795c', '#bfa280', '#e6d5b8'], '#8d7257') + '<path d="M246 154 v-72" stroke="#d35400" stroke-width="3.6" stroke-dasharray="1 8" stroke-linecap="round"/>' + pfad('M246 68 L238 82 L254 82 Z', '#d35400') + blaetter([[74, 30, 50, 160, '#3f9d63'], [78, 126, 40, 170, '#57b377']]); };
    R['Faultier klettert'] = [96, 16, 130];
    S['Faultier frisst'] = function () { return himmel(['#bfe8ee', '#cdebc6', '#9fd08f']) + blaetter([[-10, 30, 120, 20, '#6fbb72'], [330, 20, 120, 160, '#6fbb72'], [330, 90, 100, 185, '#4fa864'], [-10, 120, 90, -10, '#4fa864']]) + T('f-kopf', 158, 186, 232, {}) + strich('M112 128 C150 118 210 126 262 104', '#5f7a35', 3) + blaetter([[118, 126, 42, 130, '#3f9d63'], [150, 122, 40, 60, '#57b377'], [196, 122, 46, 40, '#3f9d63'], [222, 118, 44, -40, '#57b377'], [256, 106, 40, 10, '#3f9d63']]); };
    R['Faultier frisst'] = [64, 28, 146];
    S['Grünes Fell'] = function () { return himmel(['#bfe8ee', '#cdebc6', '#9fd08f']) + blaetter([[-10, 30, 120, 20, '#6fbb72'], [330, 20, 120, 160, '#6fbb72'], [330, 110, 100, 190, '#4fa864'], [-10, 130, 90, -10, '#4fa864'], [120, -6, 80, 100, '#4fa864']]) + T('f-kopf', 150, 186, 214, { farben: ['#33361f', '#5c6a34', '#8a9a4c', '#b9bd78', '#e4e0b4'] }) + [[238, 62, 0], [258, 104, 40], [70, 40, 160], [222, 128, 80]].map(function (m) { return '<g transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ') scale(1.5)">' + oval(-4, 0, 5, 3, '#efe4c8', 30) + oval(4, 0, 5, 3, '#dccda9', -30) + oval(0, 1, 1.4, 4, '#8a7350') + '</g>'; }).join(''); };
    R['Grünes Fell'] = [66, 30, 140];
    S['Faultier schwimmt'] = function () { return dschungel() + '<rect y="96" width="320" height="90" fill="#6fae9a"/>' + strich('M20 106 h40 M96 102 h26 M190 108 h50 M270 102 h30', 'rgba(255,255,255,0.4)', 1.3) + T('f-boden', 160, 184, 212, { bis: 0.75 }) + wasser(118, ['#6fb3a4', '#33796f'], 0.78, 4) + strich('M126 124 q22 -10 46 -2 M118 132 q34 -10 66 0 M50 150 q16 -6 32 0 M232 146 q18 -6 36 0', '#fff', 2.2, 'opacity="0.85"') + ecken(); };
    R['Faultier schwimmt'] = [94, 48, 120];
    S['Faultier dreht den Kopf'] = function () { return tropen() + T('f-kopf', 160, 186, 206, {}) + strich('M72 74 C70 20 238 8 258 62', '#d35400', 4) + pfad('M262 76 L250 60 L268 58 Z', '#d35400'); };
    R['Faultier dreht den Kopf'] = [72, 34, 142];

    // =================================================================
    // Kapitel 11: Biber
    // =================================================================
    // Biber mit flachem Schwanz (schaut nach links); b = Breite des Körpers
    function biberTier(x, y, b, flip) {
        var s = b / 100, schwanz = pfad('M34 -14 C52 -22 84 -20 96 -8 C102 0 96 10 82 12 C62 15 44 8 34 4 Z', '#5a4637') + strich('M46 -14 l14 20 M58 -17 l14 24 M70 -18 l13 24 M82 -16 l10 18 M50 6 l14 -22 M62 9 l14 -26 M74 11 l14 -24', 'rgba(20,10,5,0.3)', 1.1) + pfad('M34 -14 C52 -22 84 -20 96 -8 C80 -14 52 -14 36 -6 Z', 'rgba(255,255,255,0.14)');
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + schwanz + T('b-kopf', 0, 2, 100, { form: 'M-40 -40 L480 -40 C720 10 880 220 880 470 C880 640 800 720 640 740 L-40 760 Z' }) + oval(24, 0, 17, 5.5, '#4a3626') + strich('M12 3 l-6 2 M18 5 l-5 2.6 M25 5.4 l-3 3', '#2f2016', 2) + '</g>';
    }
    function schilf(x, y, h, s) { var z = zufall(s || 3), o = ''; for (var i = 0; i < 6; i++) { var xx = x + z() * 26, hh = h * (0.7 + z() * 0.5); o += strich('M' + r1(xx) + ' ' + y + ' q' + r1((z() - 0.5) * 8) + ' ' + r1(-hh * 0.6) + ' ' + r1((z() - 0.5) * 12) + ' ' + r1(-hh), '#6f9a4a', 2.2); if (i % 2) o += oval(xx + (z() - 0.5) * 4, y - hh * 0.95, 2.6, 8, '#7a4f2a'); } return o; }
    function seeland() { return himmel(['#bfe2f0', '#dff0ea', '#eef4d8']) + berge(92, 44, '#a9c4cf', '#fff', 4, 5) + tannen(100, 15, 40, '#7fb18a', 6) + huegel(100, 3, '#8fbf72', 4); }
    S['Biber'] = function () { return seeland() + '<rect y="102" width="320" height="80" fill="#6fb0c8"/>' + strich('M20 112 h40 M120 108 h26 M200 114 h44 M276 108 h30', 'rgba(255,255,255,0.5)', 1.3) + pfad('M-5 150 C40 134 120 130 190 134 C250 136 300 142 325 150 L325 186 L-5 186 Z', '#8bb566') + pfad('M-5 164 C60 152 240 150 325 162 L325 186 L-5 186 Z', '#74a352') + biberTier(146, 168, 142) + schilf(284, 156, 54, 4) + schilf(4, 150, 48, 9) + gras(0, 320, 184, 50, 14, GRUEN, 3); };
    R['Biber'] = [70, 60, 110];
    S['Biberzähne'] = function () { return himmel(['#cfe6ee', '#dcecd2', '#b9d6a0']) + tannen(150, 9, 90, '#9fc4a8', 6) + huegel(158, 4, '#8bb566', 5) + stamm(94, 56, -4, 118, '#8a6846') + stamm(94, 56, 172, 190, '#8a6846') + pfad('M66 118 L122 118 L103 139 L103 150 L122 172 L66 172 L85 150 L85 139 Z', '#ecd3a4') + strich('M73 124 l12 13 M85 122 l5 14 M99 122 l-3 14 M114 124 l-10 12 M73 166 l12 -13 M87 169 l4 -16 M101 168 l-4 -14 M114 166 l-11 -13', 'rgba(150,100,45,0.55)', 1.6) + T('b-kopf', 218, 178, 206, { form: 'M-40 -40 L480 -40 C720 10 1000 120 1000 470 L1000 800 L-40 800 Z' }) + pfad('M146 158 C146 168 147 174 149 178 L157 178 C158 172 158 164 157 158 Z M158 158 C159 166 160 174 162 178 L169 176 C169 170 169 164 168 157 Z', '#e8862c') + strich('M157.6 159 v18', '#a8521a', 1.2) + pfad('M138 152 C148 160 168 161 178 152 L178 158 C168 166 148 166 140 159 Z', '#a86b42') + [[126, 160], [132, 172], [120, 178], [138, 182]].map(function (q) { return pfad('M' + q[0] + ' ' + q[1] + ' l8 -3 l2 4 l-8 4 Z', '#ecd3a4'); }).join(''); };
    R['Biberzähne'] = [86, 40, 140];
    S['Damm'] = function () {
        var z = zufall(12), o = ''; for (var i = 0; i < 120; i++) { var x = 70 + z() * 190, h = 56 * Math.pow(Math.sin(Math.PI * (x - 60) / 210), 0.5), y = 146 - z() * h, l = 16 + z() * 26, a = (z() - 0.5) * 1.1; o += strich('M' + r1(x - l / 2 * Math.cos(a)) + ' ' + r1(y - l / 2 * Math.sin(a)) + ' L' + r1(x + l / 2 * Math.cos(a)) + ' ' + r1(y + l / 2 * Math.sin(a)), ['#7a5638', '#96704a', '#634329', '#ab8a62'][i % 4], r1(2.4 + z() * 2.6)); }
        return seeland() + '<rect y="102" width="320" height="46" fill="#6fb0c8"/>' + strich('M20 112 h50 M120 106 h26 M224 112 h64 M30 124 h30', 'rgba(255,255,255,0.55)', 1.3) + pfad('M54 150 C70 104 120 92 166 92 C214 92 256 106 272 150 Z', '#5c4028') + o + '<rect y="146" width="320" height="40" fill="#8bb566"/>' + pfad('M150 146 C156 156 140 168 152 186 L206 186 C196 170 202 158 196 146 Z', '#7fbdd2') + strich('M160 152 q4 14 0 30 M176 150 q4 16 2 34 M188 152 q4 14 4 30', 'rgba(255,255,255,0.6)', 1.6) + biberTier(238, 104, 50) + schilf(4, 150, 50, 5) + schilf(288, 152, 46, 8) + fisch(38, 134, 20, '#e8913c') + stein(120, 164, 30, '#9aa3a0') + stein(232, 172, 36, '#8d9795') + gras(0, 140, 184, 24, 14, GRUEN, 4) + gras(214, 320, 184, 20, 14, GRUEN, 6);
    };
    S['Biberburg'] = function () {
        var z = zufall(17), o = ''; for (var i = 0; i < 150; i++) { var w = Math.PI * z(), r = 0.72 + z() * 0.28, x = 162 - Math.cos(w) * 96 * r, y = 122 - Math.sin(w) * 88 * r, l = 18 + z() * 22, a = w - Math.PI / 2 + (z() - 0.5) * 1; o += strich('M' + r1(x - l / 2 * Math.cos(a)) + ' ' + r1(y - l / 2 * Math.sin(a)) + ' L' + r1(x + l / 2 * Math.cos(a)) + ' ' + r1(y + l / 2 * Math.sin(a)), ['#7a5638', '#96704a', '#634329', '#ab8a62'][i % 4], r1(2.4 + z() * 2.4)); }
        return seeland() + '<rect y="100" width="320" height="86" fill="#5da3bf"/>' + pfad('M64 124 C64 62 108 32 162 32 C216 32 262 62 262 124 L262 168 L64 168 Z', '#5c4028') + o + pfad('M96 122 C98 82 126 66 162 66 C198 66 226 82 228 122 Z', '#caa878') + pfad('M96 122 C98 82 126 66 162 66 C198 66 226 82 228 122 C222 92 196 78 162 78 C128 78 102 92 96 122 Z', 'rgba(70,40,15,0.35)') + '<rect x="96" y="118" width="132" height="8" fill="#a58050"/>' + biberTier(142, 120, 50) + biberTier(196, 120, 34, true) + pfad('M206 124 C222 132 236 146 268 148 L268 168 C226 168 204 150 190 126 Z', '#5da3bf') + wasser(124, ['#5da3bf', '#2c6f8f'], 0.42, 7) + '<rect x="96" y="112" width="96" height="12" fill="#a58050"/>' + strich('M300 158 C280 160 258 160 240 150 C226 142 218 134 212 126', '#ffffff', 3, 'stroke-dasharray="1 7"') + pfad('M208 118 L206 131 L218 126 Z', '#fff') + pfad('M-5 172 C80 164 240 168 325 172 L325 186 L-5 186 Z', '#8c7450') + seegras(30, 176, 34, '#3f8f6a') + seegras(296, 178, 28, '#3f8f6a') + fisch(34, 146, 20, '#e8913c', true);
    };
    R['Biberburg'] = [88, 46, 110];
    S['Biber schwimmt'] = function () { return seeland() + '<rect y="96" width="320" height="90" fill="#5da3bf"/>' + strich('M20 106 h50 M120 102 h26 M224 106 h64', 'rgba(255,255,255,0.5)', 1.3) + pfad('M250 128 C262 116 292 112 308 122 C314 130 306 142 292 142 C274 142 258 136 250 134 Z', '#5a4637') + strich('M264 122 l10 14 M276 118 l10 20 M288 117 l9 18 M268 138 l12 -18 M282 141 l12 -20', 'rgba(20,10,5,0.3)', 1.2) + T('b-wasser', 152, 156, 206, {}) + wasser(126, ['#6bb2cc', '#2f7a9b'], 0.72, 5) + strich('M22 132 C40 122 60 122 78 128 M18 142 C44 130 74 130 96 138 M20 152 C52 142 90 144 114 150', '#fff', 2.2, 'opacity="0.8"') + schilf(290, 100, 40, 5) + fisch(230, 168, 22, '#e8913c', true); };
    R['Biber schwimmt'] = [34, 62, 100];
    S['Biberfamilie'] = function () { return seeland() + '<rect y="102" width="320" height="40" fill="#6fb0c8"/>' + pfad('M-5 136 C40 126 120 122 190 126 C250 128 300 132 325 138 L325 186 L-5 186 Z', '#8bb566') + pfad('M-5 158 C60 148 240 146 325 156 L325 186 L-5 186 Z', '#74a352') + biberTier(232, 158, 112, true) + biberTier(92, 160, 104) + biberTier(166, 172, 54) + biberTier(40, 176, 46, true) + strich('M150 178 l44 -4', '#8a6846', 5) + strich('M168 175 l8 -8 M180 174 l9 -6', '#8a6846', 2.4) + schilf(292, 146, 50, 4) + gras(0, 320, 185, 50, 12, GRUEN, 3); };

    // =================================================================
    // Kapitel 12: Eisbär
    // =================================================================
    // Kopf einer Robbe, die aus dem Wasser schaut
    function robbenkopf(x, y, s) { return gruppe(x, y, s, pfad('M-20 14 C-24 -8 -14 -24 0 -24 C14 -24 24 -8 20 14 Z', '#6b747c') + pfad('M-20 14 C-22 2 -20 -8 -15 -15 C-14 0 -4 8 20 6 L20 14 Z', 'rgba(20,25,30,0.2)') + oval(0, 0, 11, 8, '#aab2b8') + oval(0, -4, 4, 2.8, '#22282d') + kreis(-9, -10, 3.4, '#14181b') + kreis(9, -10, 3.4, '#14181b') + kreis(-10, -11.2, 1.1, '#fff') + kreis(8, -11.2, 1.1, '#fff') + strich('M0 -1 v4 M0 3 q-4 3 -7 1 M0 3 q4 3 7 1 M-8 0 l-14 -3 M-8 3 l-14 1 M8 0 l14 -3 M8 3 l14 1', '#3a4248', 1)); }
    S['Eisbär'] = function () { return eisland() + T('eb-laeuft', 158, 172, 158, { boden: {} }) + flocken(20, 6); };
    R['Eisbär'] = [150, 40, 92];
    S['Eisbärfell'] = function () { return eisland() + T('eb-kopf', 128, 184, 236, {}) + kreis(258, 92, 47, '#b98a5a') + kreis(258, 92, 42, '#fbf7ec') + loch(258, 92, 42, 42, '<rect x="210" y="112" width="96" height="30" fill="#2b2a2e"/><rect x="210" y="126" width="96" height="14" fill="#f3dfae"/>' + [222, 236, 250, 264, 278, 292].map(function (x) { return '<rect x="' + (x - 3) + '" y="44" width="6" height="74" rx="3" fill="#dfeaf2" stroke="#9db3c4" stroke-width="1"/><rect x="' + (x - 1) + '" y="46" width="2" height="68" fill="#fff"/>'; }).join('')) + strich('M290 126 L314 156', '#8a5f38', 8) + strich('M236 66 q8 -8 18 -10', '#fff', 3, 'opacity="0.8"'); };
    R['Eisbärfell'] = [22, 10, 170];
    S['Eisloch'] = function () { return eisland() + T('eb-eis', 108, 160, 188, { boden: {} }) + oval(252, 154, 52, 15, '#c3dbe8') + oval(252, 155, 46, 12, '#2f6f92') + oval(252, 158, 38, 7, '#4d92b3', 0, 0.6) + loch(252, 118, 46, 40, robbenkopf(256, 146, 0.92)) + strich('M222 160 q16 5 30 1 M260 163 q14 2 26 -3', 'rgba(255,255,255,0.7)', 1.5) + flocken(24, 9); };
    R['Eisloch'] = [104, 60, 110];
    S['Eisbär schwimmt'] = function () { return himmel(['#9fcdea', '#cfe7f3', '#eef7fa']) + '<rect y="72" width="320" height="110" fill="#4f9cc4"/>' + pfad('M-5 80 L10 58 L46 54 L76 66 L104 80 Z M214 78 L236 60 L276 56 L325 70 L325 82 Z', '#f3f9fc') + pfad('M-5 80 L104 80 L92 90 L4 90 Z M214 78 L325 82 L325 90 L226 88 Z', '#b9d6e6') + strich('M30 98 h40 M120 94 h26 M200 100 h50 M270 98 h36', 'rgba(255,255,255,0.5)', 1.3) + T('eb-eis', 148, 190, 232, { bis: 0.62 }) + wasser(132, ['#5aa9cf', '#1f6b97'], 0.84, 4) + strich('M186 136 q26 -10 54 -2 M196 144 q26 -8 50 0 M60 138 q30 -8 58 0', '#fff', 2.4, 'opacity="0.9"') + blasen([[226, 166, 3], [234, 156, 2], [92, 168, 2.6], [164, 172, 2]]); };
    R['Eisbär schwimmt'] = [128, 36, 120];
    S['Schneehöhle'] = function () { return himmel(['#22345f', '#4a6592', '#7f9cc4']) + sterne(20, 4, 50) + pfad('M-5 186 L-5 62 C50 34 110 24 170 26 C236 28 290 44 325 64 L325 186 Z', '#dfeaf4') + pfad('M-5 186 L-5 62 C50 34 110 24 170 26 C236 28 290 44 325 64 L325 80 C280 58 230 44 170 42 C110 40 50 52 -5 80 Z', '#f8fbfd') + pfad('M22 186 C16 118 60 66 160 64 C262 66 304 118 298 186 Z', '#8fb0d0') + pfad('M40 186 C36 126 76 82 160 80 C246 82 284 126 280 186 Z', '#5f84ad') + T('eb-kinder', 160, 176, 214, {}) + pfad('M30 186 C60 168 260 168 292 186 Z', '#e8f0f7') + flocken(16, 5); };
    R['Schneehöhle'] = [58, 68, 108];
    S['Schmelzendes Eis'] = function () { return himmel(['#bcdced', '#e3f0f2', '#fbeecb']) + sonne(268, 34, 14) + '<rect y="96" width="320" height="90" fill="#4f9cc4"/>' + strich('M20 108 h50 M120 104 h26 M224 110 h64 M30 172 h40 M250 168 h44', 'rgba(255,255,255,0.5)', 1.4) + pfad('M18 112 L34 104 L74 104 L88 112 L74 118 L30 118 Z M250 124 L264 118 L304 118 L316 126 L300 132 L262 132 Z', '#f3f9fc') + pfad('M18 112 L30 118 L74 118 L88 112 L78 124 L30 124 Z M250 124 L262 132 L300 132 L316 126 L304 138 L262 138 Z', '#a8cbdd') + pfad('M66 150 L92 138 L226 138 L250 150 L232 162 L88 162 Z', '#f6fbfd') + pfad('M66 150 L88 162 L232 162 L250 150 L238 172 L170 178 L92 174 Z', '#a8cbdd') + T('eb-laeuft', 158, 154, 118, { boden: {} }) + [[96, 176], [138, 181], [206, 178], [226, 170]].map(function (t) { return pfad('M' + t[0] + ' ' + t[1] + ' q-3 5 0 7 q3 -2 0 -7 Z', '#e6f4fb'); }).join(''); };

    // =================================================================
    // Kapitel 13: Pinguin
    // =================================================================
    // Küken des Kaiserpinguins: graues Daunenfell, schwarzer Kopf mit weißem Gesicht
    function kueken(x, y, s, flip) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + oval(-7, 0, 6, 2.6, '#3a4048') + oval(8, 0, 6, 2.6, '#3a4048') + pfad('M-18 -14 C-20 -34 -10 -46 0 -46 C12 -46 20 -34 19 -14 C18 -3 10 0 0 0 C-10 0 -17 -3 -18 -14 Z', '#aeb7bf') + pfad('M-18 -14 C-19 -26 -14 -36 -8 -42 C-10 -24 -4 -8 14 -3 C10 0 5 0 0 0 C-10 0 -17 -3 -18 -14 Z', 'rgba(60,75,90,0.2)') + pfad('M-16 -32 C-24 -26 -26 -16 -22 -9 C-18 -12 -15 -20 -14 -26 Z M17 -32 C25 -26 27 -16 23 -9 C19 -12 16 -20 15 -26 Z', '#97a1aa') +
            kreis(0, -51, 14, '#1d2228') + pfad('M-11 -50 C-11 -59 -3 -61 1 -57 C5 -61 12 -58 11 -50 C11 -43 5 -40 1 -42 C-3 -40 -11 -43 -11 -50 Z', '#f4f6f6') + kreis(-4.6, -51, 2.2, '#14181c') + kreis(6, -51, 2.2, '#14181c') + kreis(-5.2, -51.8, 0.7, '#fff') + kreis(5.4, -51.8, 0.7, '#fff') + pfad('M-1.6 -49 L3.4 -49 L1 -43.6 Z', '#2a2f36') + '</g>';
    }
    S['Pinguin'] = function () { return eisland() + T('pi-paar', 158, 172, 132, { boden: {} }) + T('pi-laeuft', 48, 146, 27, { boden: {} }) + T('pi-laeuft', 280, 142, 23, { flip: true, boden: {} }) + flocken(18, 5); };
    R['Pinguin'] = [86, 12, 96];
    S['Pinguin taucht'] = function () { return meer(['#8fd4ea', '#3f9cc6', '#1c5f8f', '#123f68']) + pfad('M-5 -5 L325 -5 L325 10 C280 16 250 6 210 12 C160 18 120 4 80 12 C40 18 20 8 -5 12 Z', '#e9f6fb', 'opacity="0.9"') + T('pi-laeuft', 150, 196, 84, { dreh: 72 }) + strich('M62 92 q-18 4 -34 -4 M66 104 q-20 6 -44 2 M70 118 q-16 8 -34 8', 'rgba(255,255,255,0.55)', 2.4) + blasen([[78, 74, 4], [60, 60, 3], [52, 84, 2.4], [94, 56, 2.6], [38, 70, 3.4], [84, 134, 2.4]]) + fisch(276, 70, 30, '#c9dbe4', false, -8) + fisch(296, 96, 24, '#b9cfdb', false, 6) + fisch(262, 126, 26, '#c9dbe4', false, 10) + fisch(294, 142, 20, '#b9cfdb', false, 4); };
    R['Pinguin taucht'] = [82, 26, 140];
    S['Pinguine im Sturm'] = function () { return himmel(['#7f97b3', '#aebfd1', '#d3dde6']) + huegel(106, 8, '#c3d1de', 5) + '<g opacity="0.5">' + T('pi-gruppe', 60, 128, 74, {}) + T('pi-gruppe', 256, 128, 78, { flip: true }) + '</g>' + huegel(128, 4, '#dfe8ef', 9) + T('pi-gruppe', 98, 166, 126, {}) + T('pi-gruppe', 212, 168, 132, { flip: true }) + huegel(166, 3, '#f1f5f8', 13) + flocken(120, 5, true) + strich('M-5 40 C60 30 120 52 200 38 S300 36 330 44 M-5 84 C80 74 140 96 220 82 S300 80 330 88', 'rgba(255,255,255,0.35)', 3); };
    R['Pinguine im Sturm'] = [40, 44, 124];
    S['Pinguin-Ei'] = function () { return eisland() + T('pi-beugt', 176, 170, 132, { boden: {} }) + oval(190, 170, 11, 3.6, '#14181f', -6) + oval(214, 170, 11, 3.6, '#14181f', 6) + '<g transform="translate(202 157) rotate(-6)">' + pfad('M-13 2 C-13 -9 -7 -17 0 -17 C7 -17 13 -9 13 2 C13 9 7 13 0 13 C-7 13 -13 9 -13 2 Z', '#e9e6d2') + pfad('M-13 2 C-13 9 -7 13 0 13 C7 13 13 9 13 2 C8 8 -8 8 -13 2 Z', 'rgba(120,110,80,0.25)') + oval(-5, -3, 2.2, 5, '#fff', 18) + '</g>' + pfad('M183 128 C192 132 212 132 222 126 L224 146 C216 154 208 147 202 147 C196 147 188 154 181 147 Z', '#fdfefe') + strich('M181 147 C188 154 196 147 202 147 C208 147 216 154 224 146', 'rgba(90,110,130,0.55)', 1.6) + strich('M258 122 C246 132 234 142 224 150', '#d35400', 3.4) + pfad('M217 156 L222 143 L231 153 Z', '#d35400') + flocken(16, 9); };
    R['Pinguin-Ei'] = [104, 40, 134];
    S['Pinguinküken'] = function () { return eisland() + T('pi-laeuft', 58, 162, 48, { boden: {} }) + kueken(136, 150, 0.8) + kueken(176, 146, 0.76, true) + kueken(216, 150, 0.8) + kueken(256, 148, 0.76, true) + kueken(116, 172, 1.06) + kueken(162, 174, 1.12, true) + kueken(208, 173, 1.06) + kueken(252, 172, 1.08, true) + flocken(18, 6); };
    R['Pinguinküken'] = [104, 88, 92];
    S['Pinguin rutscht'] = function () { return himmel(['#9fcdea', '#cfe7f3', '#eef7fa']) + '<rect y="88" width="320" height="30" fill="#5fa6cc"/>' + strich('M210 98 h34 M270 104 h28 M190 108 h20', 'rgba(255,255,255,0.6)', 1.2) + pfad('M-5 84 C60 96 150 112 220 140 C260 154 290 158 325 158 L325 186 L-5 186 Z', '#eaf4f9') + pfad('M-5 106 C70 116 150 134 220 158 C260 170 300 172 325 172 L325 186 L-5 186 Z', '#fbfdfe') + strich('M10 100 C60 108 100 118 128 128 M4 112 C50 118 86 126 112 136', '#b9d6e6', 3) + T('pi-bauch', 184, 164, 158, { dreh: 14 }) + [[112, 132, 5], [100, 126, 4], [104, 140, 3.4], [90, 134, 3], [262, 152, 5], [272, 146, 3.4], [276, 156, 3]].map(function (q) { return kreis(q[0], q[1], q[2], '#fff', 0.95); }).join('') + T('pi-laeuft', 34, 96, 19, {}) + strich('M88 98 h-26 M96 110 h-34', 'rgba(120,160,190,0.7)', 2.2); };
    R['Pinguin rutscht'] = [130, 62, 118];

    // =================================================================
    // Kapitel 14: Schuppentier (Schuppen Reihe für Reihe gezeichnet)
    // =================================================================
    var SCHUPPE = ['#6e4f33', '#84603e', '#9a744b', '#b38b5c', '#c9a474'];
    function schuppe(x, y, l, b, dreh, farbe) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(dreh) + ')">' + pfad('M' + r1(l * 0.42) + ' 0 C' + r1(l * 0.4) + ' ' + r1(-b * 0.75) + ' ' + r1(-l * 0.2) + ' ' + r1(-b * 0.62) + ' ' + r1(-l * 0.58) + ' 0 C' + r1(-l * 0.2) + ' ' + r1(b * 0.62) + ' ' + r1(l * 0.4) + ' ' + r1(b * 0.75) + ' ' + r1(l * 0.42) + ' 0 Z', farbe, 'stroke="rgba(45,28,14,0.55)" stroke-width="0.7"') + strich('M' + r1(l * 0.2) + ' 0 L' + r1(-l * 0.4) + ' 0', 'rgba(255,240,205,0.35)', 0.8) + '</g>'; }
    // Mittellinie des Körpers: x, y und halbe Dicke, von der Schwanzspitze bis zum Hals (Blick nach rechts)
    var LEIB = [[-128, 24, 1.5], [-108, 21, 6], [-86, 15, 10], [-62, 6, 15], [-36, -4, 21], [-8, -9, 25], [20, -9, 25], [46, -4, 20], [68, 4, 14], [82, 9, 11]];
    function leib(t) { var f = t * (LEIB.length - 1), i = Math.min(LEIB.length - 2, Math.floor(f)), u = f - i, a = LEIB[i], b = LEIB[i + 1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; }
    function pangolin(x, y, s, o) {
        o = o || {};
        var z = zufall(o.saat || 8), oben = [], unten = [], out = '', i, j;
        for (i = 0; i <= 30; i++) { var q = leib(i / 30); oben.push(r1(q[0] - Math.sin(q[3]) * -q[2] * -1) + ' ' + r1(q[1] - q[2])); unten.unshift(r1(q[0]) + ' ' + r1(q[1] + q[2] * 0.96)); }
        var bein = function (bx, by, h, d) { return '<g transform="translate(' + bx + ' ' + by + ') rotate(' + d + ')">' + pfad('M-9 -6 C-11 4 -9 ' + (h - 6) + ' -7 ' + h + ' L9 ' + h + ' C10 ' + (h - 8) + ' 11 2 9 -6 Z', '#7a5a3c') + schuppe(0, 4, -16, 14, 90, SCHUPPE[1]) + schuppe(-1, h * 0.55, -14, 12, 90, SCHUPPE[2]) + strich('M-4 ' + h + ' l-1 6 M1 ' + h + ' l0 7 M6 ' + h + ' l1 6', '#e6d3b0', 2.6) + '</g>'; };
        out += bein(-22, 14, 22, 6) + bein(48, 12, 24, -4);
        out += pfad('M76 -3 C90 -4 104 4 118 16 C122 20 120 24 115 24 C100 25 86 24 76 20 Z', '#b48f6d') + pfad('M76 14 C92 22 106 22 118 20 C119 23 118 24 115 24 C100 25 86 24 76 20 Z', 'rgba(80,45,20,0.2)') + kreis(95, 8, 2.8, '#1a110a') + kreis(94.2, 7.2, 0.9, '#fff') + oval(118, 19.6, 2.2, 1.8, '#4a3220') + strich('M106 23 q6 1 9 0', '#6b4a30', 1.1) + oval(80, 6, 4, 5.4, '#a07c5b', -20);
        if (o.zunge) out += strich('M116 22 ' + o.zunge, '#d06a78', 2.2);
        out += pfad('M' + oben.join(' L') + ' L' + unten.join(' L') + ' Z', '#6b4b30');
        for (i = 0; i < 25; i++) {
            var t = 0.015 + i / 25 * 0.985, p = leib(t), reihen = Math.max(2, Math.round(p[2] / 3.6)), l = 9 + p[2] * 0.62;
            for (j = 0; j < reihen; j++) { var v = reihen === 1 ? 0 : -0.92 + 1.84 * (j + (i % 2 ? 0.5 : 0)) / (reihen - 0.5); if (v > 0.96) continue; var f = Math.min(4, Math.max(0, Math.round((1 - (v + 1) / 2) * 3 + z() * 1.3))); out += schuppe(p[0], p[1] + v * p[2], l, 4.2 + p[2] * 0.22, p[3] * 180 / Math.PI + v * 14, SCHUPPE[f]); }
        }
        out += pfad('M70 -10 C80 -9 90 -2 96 4 C88 6 78 2 70 2 Z', SCHUPPE[2], 'stroke="rgba(45,28,14,0.5)" stroke-width="0.7"');
        return '<g transform="translate(' + x + ' ' + y + ')' + (o.dreh ? ' rotate(' + o.dreh + ')' : '') + ' scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + (o.boden === false ? '' : oval(-10, 41, 100, 5, '#1c2a14', 0, 0.25)) + out + '</g>';
    }
    function ameisen(l) { return l.map(function (a) { return '<g transform="translate(' + a[0] + ' ' + a[1] + ') rotate(' + (a[2] || 0) + ') scale(' + (a[3] || 1) + ')">' + oval(-3, 0, 2.3, 1.7, '#2b1a12') + kreis(0, 0, 1.2, '#2b1a12') + kreis(2.6, 0, 1.5, '#2b1a12') + strich('M-1 0 l-2 3 M0 0 l0 3.4 M1 0 l2 3 M-1 0 l-2 -3 M0 0 l0 -3.4 M1 0 l2 -3', '#2b1a12', 0.6) + '</g>'; }).join(''); }
    function urwaldNacht() { return dschungel(true) + mond(52, 34, 13) + '<g opacity="0.7">' + stamm(284, 26, -2, 150, '#3c3f45') + stamm(110, 14, -2, 140, '#343c46') + '</g>' + ecken(true); }
    S['Schuppentier'] = function () { return urwaldNacht() + huegel(140, 3, '#24483c', 6) + pangolin(156, 124, 1.06) + gras(0, 320, 184, 46, 16, ['#1c5a48', '#246a50', '#174a3d'], 4) + blaetter([[20, 172, 34, -20, '#246a50'], [286, 176, 36, 200, '#1c5a48']]); };
    R['Schuppentier'] = [164, 66, 112];
    S['Schuppen'] = function () { var z = zufall(4), out = himmel(['#8a6543', '#6b4b30']); for (var j = 0; j < 8; j++) for (var i = 10; i >= -1; i--) out += schuppe(i * 40 + (j % 2 ? 20 : 0), j * 27 - 8, 58, 25, 8, SCHUPPE[Math.min(4, Math.max(0, Math.round(3.6 - j * 0.42 + z() * 1.4)))]); return out + glanz('#fff3d6', 90, 20, 170, 0.35); };
    S['Schuppentier frisst'] = function () { return dschungel() + huegel(142, 3, '#8fae5c', 6) + '<rect y="152" width="320" height="34" fill="#a88455"/>' + pfad('M224 156 C232 118 246 78 262 62 C270 54 280 58 286 70 C300 96 312 128 318 156 Z', '#b0774a') + pfad('M262 62 C270 54 280 58 286 70 C300 96 312 128 318 156 L286 156 C284 122 276 90 262 62 Z', 'rgba(80,40,15,0.22)') + oval(247, 138, 8, 6, '#5a3a22') + oval(276, 104, 5, 4, '#5a3a22') + oval(292, 134, 5, 4, '#5a3a22') + pangolin(118, 122, 0.98, { zunge: 'C124 26 130 20 138 17' }) + ameisen([[238, 134, 20], [256, 134, -30], [250, 128, 60], [262, 118, 80], [270, 126, 40], [280, 96, -60], [222, 160, 10], [208, 164, 180], [190, 162, 10], [286, 126, 70], [296, 142, 30], [174, 168, 190]]) + ecken(); };
    R['Schuppentier frisst'] = [150, 74, 104];
    S['Schuppenkugel'] = function () { return dschungel() + huegel(140, 4, '#8fae5c', 6) + '<rect y="154" width="320" height="32" fill="#93b05c"/>' + T('sc-kugel2', 158, 168, 142, { boden: {} }) + gras(0, 320, 184, 56, 18, FARN, 4) + farn(4, 160, 70, -40, '#3f9d63') + farn(316, 160, 70, -140, '#3f9d63') + strich('M56 74 q8 -10 18 -8 M52 92 q-8 2 -12 10 M262 72 q-8 -10 -18 -8', 'rgba(255,255,255,0.8)', 2.4); };
    R['Schuppenkugel'] = [90, 50, 128];
    S['Schuppentierkind'] = function () { return urwaldNacht() + huegel(142, 3, '#24483c', 6) + pangolin(168, 126, 1.1) + pangolin(72, 118, 0.44, { boden: false, dreh: -14, saat: 5 }) + gras(0, 320, 184, 46, 14, ['#1c5a48', '#246a50', '#174a3d'], 9); };
    R['Schuppentierkind'] = [26, 74, 104];
    S['Schuppentier im Wald'] = function () { return dschungel() + '<g opacity="0.8">' + stamm(24, 20, -2, 150, '#7d6a4a') + stamm(74, 14, -2, 146, '#8b7a5a') + stamm(296, 22, -2, 152, '#7d6a4a') + '</g>' + ast(-8, 152, 330, 118, 19, '#7a5a3a') + pangolin(166, 88, 0.92, { boden: false, dreh: -6 }) + ecken() + blaetter([[40, 146, 40, 60, '#3f9d63'], [280, 122, 44, 40, '#57b377'], [120, 140, 34, 110, '#3f9d63'], [230, 130, 34, 80, '#57b377']]); };
    R['Schuppentier im Wald'] = [168, 30, 118];

    // =================================================================
    // Kapitel 15: Weißer Hai (von Hand gezeichnet)
    // =================================================================
    function hai(x, y, s, o) {
        o = o || {};
        var v = verlauf(['#4f6472', '#6f8796', '#8da3b0']), k = neu(), koerper = 'M104 3 C86 -12 58 -23 22 -25 C-18 -26 -56 -13 -92 -4 L-124 -42 C-120 -24 -114 -10 -106 -1 C-112 8 -116 20 -116 32 C-106 24 -98 12 -90 6 C-56 14 -26 22 14 22 C54 22 88 15 104 3 Z';
        var zaehne = ''; for (var i = 0; i < 9; i++) zaehne += 'M' + r1(66 + i * 3.4) + ' ' + r1(12.4 - i * 0.28) + ' l1.5 3.6 l1.5 -3.8 Z ';
        return '<g transform="translate(' + x + ' ' + y + ')' + (o.dreh ? ' rotate(' + o.dreh + ')' : '') + ' scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + v[0] + '<defs><clipPath id="' + k + '"><path d="' + koerper + '"/></clipPath></defs>' +
            pfad('M-6 10 C-22 22 -30 36 -34 50 C-18 44 2 28 14 14 Z', '#5a7080') + pfad('M26 -23 C18 -36 4 -50 -12 -57 C-11 -44 -12 -32 -18 -21 Z', v[1]) + pfad('M-60 -13 L-74 -22 L-72 -9 Z M-46 14 L-62 25 L-62 10 Z', '#5a7080') +
            pfad(koerper, v[1]) + '<g clip-path="url(#' + k + ')">' + pfad('M112 4 C90 10 74 6 58 8 C40 11 20 6 -6 9 C-40 13 -70 6 -96 2 L-96 40 L112 40 Z', '#eef3f3') + pfad('M112 4 C90 10 74 6 58 8 C40 11 20 6 -6 9 C-40 13 -70 6 -96 2 L-96 6 C-70 11 -40 18 -6 14 C20 11 40 16 58 13 C74 11 90 15 112 8 Z', 'rgba(110,135,150,0.35)') + pfad('M112 40 L112 14 C80 26 -20 28 -96 10 L-96 40 Z', 'rgba(70,95,110,0.18)') + '</g>' +
            (o.maul ? pfad('M100 6 C90 8 76 10 62 12 C68 24 86 24 98 12 Z', '#7a2430') + pfad(zaehne, '#fff') + pfad(zaehne, '#fff', 'transform="translate(0 32.5) scale(1 -1)"') : strich('M98 7 C88 10 76 11 62 13 C60 14 58 16 57 18', '#38474f', 1.8) + pfad(zaehne, '#fff')) +
            strich('M42 -8 q-5 9 -1 18 M35 -9 q-5 10 -1 20 M28 -9.6 q-5 11 -1 21 M21 -10 q-5 11 -1 21', '#465a67', 1.6) + pfad('M30 13 C22 28 8 44 -10 54 C-8 38 -2 24 8 13 Z', '#657c8b') + pfad('M30 13 C22 28 8 44 -10 54 C0 40 10 26 16 13 Z', 'rgba(255,255,255,0.16)') +
            kreis(78, -5, 3.4, '#0f1518') + kreis(77, -6.2, 1.1, '#fff') + oval(97, 0.4, 1.6, 1, '#38474f') + '</g>';
    }
    var TIEF = ['#7fd0e6', '#3a9cc6', '#1d6a9c', '#134a78'];
    function meeresboden() { return pfad('M-5 170 C60 160 120 172 180 164 C240 158 290 168 325 162 L325 186 L-5 186 Z', '#c9b98a') + seegras(30, 174, 34, '#3f9f7a') + seegras(56, 178, 24, '#57b38a') + seegras(286, 172, 38, '#3f9f7a') + stein(250, 178, 34, '#7d8c94'); }
    S['Hai'] = function () { return meer(TIEF) + hai(156, 92, 1.12) + fisch(50, 144, 20, '#f0c04a', false) + fisch(76, 154, 16, '#f0c04a', false) + fisch(34, 158, 15, '#f0c04a', false) + fisch(282, 150, 16, '#e8913c', true) + blasen([[286, 66, 3], [294, 54, 2.2], [280, 48, 1.8]]) + meeresboden(); };
    R['Hai'] = [174, 34, 110];
    S['Haizähne'] = function () {
        var zahn = function (x, y, g, farbe, um) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + g + ' ' + (um ? -g : g) + ')">' + pfad('M-13 0 C-10 -4 10 -4 13 0 L1 34 C0 36 0 36 -1 34 Z', farbe) + pfad('M2 -3 C6 -3 11 -2 13 0 L1 34 C2 20 3 8 2 -3 Z', 'rgba(80,100,115,0.22)') + strich('M-11 6 l2 1 M-9.4 11 l2 1 M-7.6 16 l2 1 M-6 21 l2 1 M11 6 l-2 1 M9.4 11 l-2 1 M7.6 16 l-2 1 M6 21 l-2 1', 'rgba(80,100,115,0.5)', 0.9) + '</g>'; };
        var o = meer(['#5fb6d6', '#2f86b4', '#1b5f8e']) + pfad('M-5 -5 L325 -5 L325 52 C260 34 60 34 -5 52 Z', '#6f8796') + pfad('M-5 46 C60 28 260 28 325 46 L325 60 C260 42 60 42 -5 60 Z', '#c9808a') + pfad('M-5 58 C60 40 260 40 325 58 L325 128 C260 112 60 112 -5 128 Z', '#8a2d3a') + pfad('M-5 128 C60 112 260 112 325 128 L325 144 C260 128 60 128 -5 144 Z', '#c9808a') + pfad('M-5 142 C60 126 260 126 325 142 L325 190 L-5 190 Z', '#e3eaeb'), i, bogen = function (x) { return 17 * Math.pow((x - 160) / 165, 2); };
        for (i = 0; i < 12; i++) o += zahn(12 + i * 27, 46 + bogen(12 + i * 27), 0.62, '#dfe5e4');
        for (i = 0; i < 12; i++) if (i !== 7) o += zahn(-2 + i * 27, 39 + bogen(-2 + i * 27), 1.05, '#fbfcfa');
        for (i = 0; i < 13; i++) o += zahn(-2 + i * 27, 131 + bogen(-2 + i * 27), 0.86, '#fbfcfa', true);
        return o + '<g transform="rotate(24 206 104)">' + zahn(206, 84, 1.05, '#fbfcfa') + '</g>' + strich('M190 72 q-3 10 2 18', '#fff', 2, 'stroke-dasharray="1 5"') + strich('M246 96 C240 84 222 72 208 66', '#ffc93c', 3) + pfad('M199 62 L213 60 L208 73 Z', '#ffc93c');
    };
    R['Haizähne'] = [120, 14, 140];
    S['Hai im Dunkeln'] = function () { return meer(['#1f4f7c', '#153a63', '#0d2747', '#081a33']) + hai(126, 88, 1.0) + ['M236 74 q12 14 0 30', 'M248 66 q18 22 0 46', 'M260 58 q24 30 0 62'].map(function (d) { return strich(d, '#ffd75e', 2.4, 'opacity="0.75"'); }).join('') + fisch(288, 90, 26, '#d8a03c', false, 4) + '<g transform="translate(288 90)">' + strich('M-6 -16 l3 5 l-5 3 l4 6 M10 -14 l2 5 l-5 2 l4 6', '#ffe99a', 1.6) + '</g>' + sterne(0) + blasen([[60, 40, 2.4], [70, 30, 1.8], [200, 150, 2.4], [210, 142, 1.6]]) + pfad('M-5 172 C80 160 220 172 325 162 L325 186 L-5 186 Z', '#0b2038'); };
    R['Hai im Dunkeln'] = [140, 34, 104];
    S['Hai springt'] = function () { return himmel(['#8fcfe8', '#c9e8ee', '#fbeccb']) + sonne(44, 40, 13) + wolke(258, 30, 0.8) + '<rect y="116" width="320" height="70" fill="#2f86b4"/>' + strich('M10 126 h44 M250 126 h50 M284 136 h30', 'rgba(255,255,255,0.5)', 1.4) + hai(168, 86, 0.98, { dreh: -52, maul: true }) + wasser(132, ['#3a94c0', '#1a5a88'], 0.96, 6) + pfad('M78 144 C84 120 96 116 100 130 C104 108 118 106 120 126 C128 104 144 108 142 128 C152 110 166 114 164 130 C176 116 188 122 186 134 C196 126 206 132 204 144 C170 156 110 156 78 144 Z', '#f2fafc') + [[86, 104, 3.4], [102, 92, 2.6], [76, 118, 2.4], [186, 104, 3], [200, 116, 2.6], [206, 98, 2], [120, 82, 2], [94, 80, 1.8]].map(function (t) { return kreis(t[0], t[1], t[2], '#f2fafc'); }).join(''); };
    R['Hai springt'] = [110, 10, 124];
    // Taucher mit Flasche und Flossen (schwimmt nach links)
    function taucher(x, y, s) { return gruppe(x, y, s, pfad('M36 4 L62 -4 L66 6 L40 10 Z M34 12 L58 18 L56 28 L32 18 Z', '#f0a23a') + pfad('M-6 -8 C8 -12 24 -8 38 2 L40 12 C26 10 14 12 -2 10 Z', '#24323c') + pfad('M-4 4 C-14 12 -20 20 -30 22 L-31 16 C-24 13 -18 4 -10 -2 Z', '#2f404c') + '<rect x="-2" y="-19" width="26" height="9" rx="4.5" fill="#f2c230"/>' + kreis(-14, -7, 9, '#24323c') + pfad('M-24 -10 C-24 -14 -14 -15 -12 -11 L-13 -4 C-16 -2 -23 -3 -24 -10 Z', '#bfe6f2', 'stroke="#111" stroke-width="1.4"') + kreis(-19, -8, 1.4, '#222') + kreis(-32, 19, 2.8, '#e8b48f') + strich('M-8 -14 C-4 -20 0 -18 0 -15', '#111', 1.8)) + blasen([[x - 14 * s, y - 24 * s, 2.6], [x - 10 * s, y - 36 * s, 2], [x - 16 * s, y - 44 * s, 1.6]]); }
    S['Hai und Taucher'] = function () { return meer(TIEF) + hai(112, 78, 0.94) + taucher(262, 116, 0.92) + fisch(190, 146, 16, '#f0c04a', true) + fisch(208, 154, 14, '#f0c04a', true) + fisch(176, 158, 13, '#f0c04a', true) + meeresboden(); };
    R['Hai und Taucher'] = [178, 40, 124];
    S['Fischernetz'] = function () {
        var o = '', i; for (i = -2; i < 14; i++) o += 'M' + (170 + i * 13) + ' 44 L' + (120 + i * 13 + 40) + ' 176 M' + (150 + i * 13) + ' 44 L' + (190 + i * 13) + ' 176 ';
        var k = neu();
        return himmel(['#9fd3e8', '#d3ecf0']) + '<rect y="32" width="320" height="150" fill="#2f86b4"/>' + pfad('M196 34 L204 14 L292 14 L306 34 Z', '#c0533a') + '<rect x="232" y="-4" width="34" height="18" fill="#f2ead6"/><rect x="238" y="2" width="8" height="7" fill="#7fb6cc"/><rect x="251" y="2" width="8" height="7" fill="#7fb6cc"/>' + (function () { var v = verlauf([['#3a94c0', 0, 1], ['#123f68', 1, 1]]); return v[0] + '<rect y="34" width="320" height="150" fill="' + v[1] + '"/>'; })() + strich('M-5 34 q20 -3 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0', '#fff', 1.6, 'opacity="0.7"') + hai(118, 108, 0.94, {}) + '<defs><clipPath id="' + k + '"><path d="M176 42 L316 42 C318 90 306 140 268 166 C230 174 196 150 184 118 Z"/></clipPath></defs><g clip-path="url(#' + k + ')">' + fisch(246, 116, 22, '#c9dbe4', false, 20) + fisch(270, 96, 20, '#e8913c', true, -14) + fisch(262, 136, 20, '#c9dbe4', true, 10) + fisch(232, 134, 16, '#f0c04a', false, -20) + strich(o, 'rgba(240,235,215,0.75)', 1.1) + '</g>' + strich('M176 42 L184 118 C196 150 230 174 268 166 C306 140 318 90 316 42 M176 42 L236 32 M316 42 L276 32', '#efe6cc', 2.2) + [184, 208, 232, 256, 280, 304].map(function (x) { return kreis(x, 42, 3.4, '#f2743a'); }).join('');
    };
    R['Fischernetz'] = [150, 28, 140];

    // =================================================================
    // Kapitel 16: Krokodil
    // =================================================================
    function flussland(tief) { return himmel(['#a9dcef', '#dff1e4', '#fdf0c8']) + sonne(262, 30, 12) + huegel(76, 5, '#b9c57a', 4) + akazie(54, 84, 44, '#83994a') + akazie(286, 82, 34, '#93a65a') + huegel(88, 3, '#c9b562', 8) + (tief ? '<rect y="92" width="320" height="92" fill="#7fae9a"/>' + strich('M20 102 h40 M96 98 h26 M190 104 h50 M270 98 h30', 'rgba(255,255,255,0.45)', 1.3) : ''); }
    // junges Krokodil: großer Kopf, helle Streifen
    function krokobaby(x, y, s, flip, dreh) { return '<g transform="translate(' + x + ' ' + y + ')' + (dreh ? ' rotate(' + dreh + ')' : '') + ' scale(' + (flip ? -s : s) + ' ' + s + ')">' + pfad('M-34 4 C-24 -2 -14 -6 -4 -6 C4 -12 12 -12 17 -7 C24 -6 31 -3 35 0 C37 3 33 5 28 5 C16 7 2 8 -8 7 C-16 8 -26 7 -34 4 Z', '#86a04c') + pfad('M-34 4 C-22 4 0 3 35 0 C37 3 33 5 28 5 C16 7 2 8 -8 7 C-16 8 -26 7 -34 4 Z', '#d3dba0') + strich('M-24 -1 v5 M-17 -4 v7 M-10 -5.4 v8 M-3 -5.8 v8', '#4f6430', 2) + kreis(11, -7.4, 4, '#c8d58a') + kreis(12, -7.6, 2.6, '#e6c83c') + oval(12.4, -7.6, 0.9, 2.3, '#111') + strich('M33 1 C26 3 20 3 15 2', '#4f6430', 1) + strich('M2 6 l-3 5 M-12 6 l-3 5', '#6f8a3c', 2.6) + '</g>'; }
    // ganzes Krokodil, von Hand gezeichnet (Blick nach rechts)
    function krokodil(x, y, s, flip) {
        var v = verlauf(['#5d6f3c', '#7d8f4d', '#b3bd82']), k = neu(), z = zufall(15), o = '', i,
            leibform = 'M176 -2 C160 -9 140 -9 124 -13 C120 -22 108 -23 102 -16 C84 -19 56 -30 16 -31 C-30 -32 -66 -22 -100 -13 C-140 -4 -170 6 -200 20 C-164 20 -132 17 -104 12 C-72 17 -40 20 -4 20 C32 20 66 14 92 7 C118 10 150 8 176 3 C179 1 179 -1 176 -2 Z';
        var bein = function (bx, by, hinten, f) { return '<g transform="translate(' + bx + ' ' + by + ')">' + pfad(hinten ? 'M-18 -14 C-28 -2 -20 10 -4 12 L-10 26 L18 27 C20 22 12 21 6 20 C12 10 20 0 14 -12 Z' : 'M-14 -12 C-18 0 -14 8 -8 14 L-10 26 L16 27 C18 22 10 21 5 20 C10 10 14 -2 10 -12 Z', f) + strich('M4 27 l8 0 M10 26.6 l7 0', '#e6dcb4', 2) + '</g>'; };
        o += bein(74, 8, false, '#4b5a30') + bein(-44, 10, true, '#4b5a30');
        var kamm = ''; for (i = 0; i < 34; i++) { var t = i / 33, px = 92 - t * 278, py = px > 16 ? -20 - (92 - px) * 0.15 : (px > -100 ? -31.5 + Math.pow((16 - px) / 116, 1.6) * 18.5 : -13 + Math.pow((-100 - px) / 100, 1.15) * 32), h = px < -60 ? 6.5 : 4; kamm += 'M' + r1(px - 4.4) + ' ' + r1(py + 2.6) + ' L' + r1(px - 1.4) + ' ' + r1(py - h) + ' L' + r1(px + 3.6) + ' ' + r1(py + 1.4) + ' Z '; }
        o += pfad(kamm, '#4f6034') + v[0] + '<defs><clipPath id="' + k + '"><path d="' + leibform + '"/></clipPath></defs>' + pfad(leibform, v[1]) + '<g clip-path="url(#' + k + ')">';
        for (i = 0; i < 12; i++) { var bx = 84 - i * 24; o += pfad('M' + bx + ' -40 C' + (bx - 8) + ' -20 ' + (bx + 5) + ' -6 ' + (bx - 5) + ' 5 L' + (bx - 13) + ' 3 C' + (bx - 7) + ' -10 ' + (bx - 15) + ' -22 ' + (bx - 11) + ' -40 Z', 'rgba(45,58,25,0.42)'); }
        for (i = 0; i < 120; i++) { var qx = 90 - z() * 270, qy = -28 + z() * 40; o += oval(qx, qy, 2.6, 1.7, z() > 0.5 ? 'rgba(235,240,190,0.28)' : 'rgba(40,52,22,0.25)'); }
        o += pfad('M180 0 C150 5 120 4 92 1 C60 10 30 13 -4 13 C-40 13 -72 10 -104 7 C-140 11 -170 14 -204 18 L-204 40 L180 40 Z', 'rgba(228,226,176,0.6)') + strich('M80 12 q-2 -4 0 -7 M60 16 q-2 -4 0 -7 M40 19 q-2 -4 0 -7 M20 20 q-2 -4 0 -7 M0 21 q-2 -4 0 -7 M-20 21 q-2 -4 0 -7 M-40 20 q-2 -4 0 -7 M-60 18 q-2 -4 0 -7', 'rgba(120,120,60,0.4)', 1.2) + '</g>';
        o += strich('M174 1 C158 2 150 -2 138 0 C126 2 118 4 104 1', '#3a4722', 1.6); var zz = ''; for (i = 0; i < 10; i++) zz += 'M' + (112 + i * 6) + ' ' + (i % 2 ? 0.4 : 1.4) + ' l1.6 4.4 l1.6 -4.4 Z '; o += pfad(zz, '#fdfaf0');
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + oval(-10, 36, 170, 6, '#3a2a14', 0, 0.28) + o + kreis(111, -16.5, 5, '#e6c83c') + oval(111.6, -16.6, 1.4, 4.4, '#111') + strich('M104 -21 q7 -4 14 1', '#3a4722', 2) + oval(168, -4.6, 2.6, 1.5, '#2f3a1c') + bein(94, 6, false, '#6b7d40') + bein(-66, 8, true, '#6b7d40') + '</g>';
    }
    S['Krokodil'] = function () { return flussland() + '<rect y="100" width="320" height="84" fill="#d9b878"/>' + huegel(104, 2, '#e3c588', 6) + pfad('M-5 150 C70 138 200 142 325 156 L325 186 L-5 186 Z', '#6fa8a0') + krokodil(168, 123.5, 0.8) + strich('M20 160 h44 M120 166 h40 M230 168 h50', 'rgba(255,255,255,0.5)', 1.4) + gras(0, 46, 112, 16, 22, GRUEN, 4) + gras(280, 320, 112, 14, 24, GRUEN, 6) + stein(262, 150, 26, '#a89878'); };
    R['Krokodil'] = [196, 62, 96];
    S['Krokodil lauert'] = function () { return flussland(true) + '<g opacity="0.35">' + T('kr-wasser', 158, 178, 226, { flip: true, nacht: 0.35 }) + '</g>' + pfad('M52 122 C58 108 74 104 88 110 C98 108 104 114 112 120 L112 126 L52 126 Z', '#72834a') + pfad('M150 124 C160 112 170 110 176 114 C182 104 196 104 202 114 C212 112 226 116 236 124 Z', '#72834a') + pfad('M176 114 C182 104 196 104 202 114 C196 112 184 112 176 114 Z', '#9cab6c') + kreis(189, 113, 6, '#e6c83c') + oval(189, 113, 1.6, 5.2, '#111') + oval(70, 112, 3.4, 2, '#2f3a22', -10) + oval(82, 111, 3.4, 2, '#2f3a22', 10) + strich('M116 121 q6 -5 12 0 M130 120 q6 -5 12 1', '#72834a', 4) + wasser(122, ['#7fae9a', '#2f6f66'], 0.72, 5) + strich('M40 128 q36 -9 76 -1 M140 129 q50 -11 104 -1', '#fff', 2, 'opacity="0.75"') + schilf(4, 124, 50, 5) + schilf(290, 122, 44, 8); };
    R['Krokodil lauert'] = [134, 64, 104];
    S['Krokodilmaul'] = function () { return flussland(true) + T('kr-maul', 122, 196, 246, {}) + wasser(158, ['#7fae9a', '#2f6f66'], 0.9, 5) + strich('M40 160 q50 -10 120 -2', '#fff', 2.2, 'opacity="0.8"'); };
    R['Krokodilmaul'] = [78, 0, 150];
    S['Krokodil in der Sonne'] = function () { return himmel(['#fbd38d', '#fde7b4', '#fdf3cf']) + sonne(60, 40, 20, '#fff0a8') + huegel(84, 5, '#d3c07a', 4) + akazie(274, 92, 56, '#93a65a') + huegel(98, 3, '#dcb978', 8) + '<rect y="106" width="320" height="80" fill="#e3bd82"/>' + pfad('M-5 158 C70 148 200 150 325 162 L325 186 L-5 186 Z', '#7fb6ac') + T('kr-land', 116, 156, 180, { boden: { x: 34, w: 0.68 } }) + strich('M36 78 l-6 14 M60 82 v15 M84 78 l7 13', '#fff0a8', 3) + strich('M20 168 h44 M130 172 h40 M240 174 h50', 'rgba(255,255,255,0.6)', 1.4) + gras(284, 320, 118, 12, 22, HALM, 4); };
    R['Krokodil in der Sonne'] = [52, 66, 96];
    S['Krokodilbaby'] = function () { return flussland(true) + T('kr-wasser', 150, 150, 292, {}) + krokobaby(252, 112, 0.5, false, -6) + krokobaby(228, 116, 0.46, false, 4) + krokobaby(208, 117, 0.42, true, -4) + wasser(144, ['#7fae9a', '#2f6f66'], 0.86, 5) + krokobaby(286, 160, 0.62, true) + strich('M262 168 q20 -6 44 0 M40 148 q40 -8 84 -1', '#fff', 2, 'opacity="0.75"') + schilf(2, 140, 44, 5); };
    R['Krokodilbaby'] = [172, 62, 110];
    S['Krokodil und Huhn'] = function () { return himmel(['#bfe3ef', '#e6f3dc', '#fbf0c8']) + sonne(270, 34, 12) + huegel(104, 8, '#b7d08a', 5) + huegel(128, 4, '#9cc074', 9) + T('kr-land', 150, 166, 156, { flip: true, boden: { x: -32, w: 0.68 } }) + T('huhn', 278, 162, 54, { boden: {}, farben: ['#cdbb9f', '#dfd0b6', '#ede3cf', '#f8f3e7', '#ffffff'] }) + gras(0, 320, 184, 56, 16, GRUEN, 6) + '<g transform="translate(236 62)">' + pfad('M0 14 C-14 2 -14 -10 -5 -11 C-1 -11 0 -7 0 -6 C0 -7 1 -11 5 -11 C14 -10 14 2 0 14 Z', '#e0503f') + '</g>'; };
    R['Krokodil und Huhn'] = [176, 60, 118];

    // =================================================================
    // Kapitel 17: Gecko
    // =================================================================
    var TOKEH = ['#e2661c', '#e58a3e', '#c9a27a', '#8fa9b2', '#aac5cc', '#cfe2e4'], TOKEH2 = ['#5c5f63', '#c9611f', '#e2701f', '#8b9da3', '#9fb8bf', '#bdd3d6'];
    var HAUSWAND = ['#f0dcb4', '#e6cb98', '#d9b97e'];
    function motte(x, y, s, dreh) { return gruppe(x, y, s, pfad('M0 -2 C-12 -14 -24 -8 -20 2 C-16 10 -4 8 0 2 C4 8 16 10 20 2 C24 -8 12 -14 0 -2 Z', '#d8c39a') + kreis(-12, -2, 2.6, '#a5834f') + kreis(12, -2, 2.6, '#a5834f') + oval(0, 1, 2.2, 7, '#7a5c36') + strich('M-1 -6 l-4 -6 M1 -6 l4 -6', '#7a5c36', 0.9), dreh); }
    function lampe(x, y) { return strich('M' + x + ' -4 V' + (y - 14), '#4a3a2c', 2.4) + glanz('#fff0b0', x, y + 4, 84, 0.8) + pfad('M' + (x - 18) + ' ' + y + ' L' + (x - 8) + ' ' + (y - 14) + ' L' + (x + 8) + ' ' + (y - 14) + ' L' + (x + 18) + ' ' + y + ' Z', '#c0533a') + oval(x, y + 2, 8, 6, '#fff6cf'); }
    function wand() { var o = himmel(HAUSWAND), z = zufall(6), i; for (i = 0; i < 26; i++) { var x = z() * 320, y = z() * 180; o += strich('M' + r1(x) + ' ' + r1(y) + ' q8 -2 ' + r1(10 + z() * 18) + ' 0', 'rgba(140,100,50,0.13)', 2); } return o; }
    function fenster(x, y) { return '<rect x="' + x + '" y="' + y + '" width="72" height="84" rx="4" fill="#8a5f3c"/><rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="60" height="72" fill="#9fd3e3"/>' + pfad('M' + (x + 6) + ' ' + (y + 60) + ' C' + (x + 24) + ' ' + (y + 48) + ' ' + (x + 44) + ' ' + (y + 58) + ' ' + (x + 66) + ' ' + (y + 50) + ' L' + (x + 66) + ' ' + (y + 78) + ' L' + (x + 6) + ' ' + (y + 78) + ' Z', '#6fae72') + '<rect x="' + (x + 33) + '" y="' + (y + 4) + '" width="6" height="76" fill="#8a5f3c"/><rect x="' + (x + 4) + '" y="' + (y + 38) + '" width="64" height="6" fill="#8a5f3c"/>'; }
    S['Gecko'] = function () { return wand() + fenster(236, 26) + T('g-oben', 126, 150, 212, { farben: TOKEH }) + blaetter([[-6, 176, 80, -30, '#4aa86a'], [-8, 186, 90, -8, '#3f9d63'], [330, 180, 80, 205, '#4aa86a']]); };
    R['Gecko'] = [14, 58, 104];
    S['Gecko an der Decke'] = function () { return himmel(['#e9d3a6', '#f3e2bd']) + pfad('M-5 -5 L325 -5 L276 78 L44 78 Z', '#f7ead0') + pfad('M-5 -5 L44 78 L44 186 L-5 186 Z', '#dcc190') + pfad('M325 -5 L276 78 L276 186 L325 186 Z', '#dcc190') + strich('M44 78 H276 M44 78 L-5 -5 M276 78 L325 -5 M44 78 V186 M276 78 V186', 'rgba(140,100,50,0.35)', 1.6) + '<g transform="translate(160 40) scale(1 -0.62)">' + T('g-oben', 4, 52, 178, { farben: TOKEH }) + '</g>' + lampe(246, 60) + motte(214, 92, 0.6, 20) + fenster(84, 98) + '<rect x="190" y="146" width="70" height="8" rx="3" fill="#a06e42"/><rect x="198" y="154" width="6" height="32" fill="#8a5f3c"/><rect x="246" y="154" width="6" height="32" fill="#8a5f3c"/>' + pfad('M214 146 C212 134 216 128 226 128 C236 128 240 134 238 146 Z', '#5aa3bf') + blaetter([[226, 130, 26, -100, '#4aa86a'], [226, 130, 24, -60, '#3f9d63'], [226, 130, 22, -135, '#57b377']]); };
    R['Gecko an der Decke'] = [70, 0, 110];
    S['Geckofuß'] = function () {
        var zeh = function (d, l) { var o = pfad('M-7 0 C-8 ' + -l * 0.5 + ' -13 ' + -l * 0.7 + ' -13 ' + -l * 0.86 + ' C-13 ' + -l * 1.02 + ' 13 ' + -l * 1.02 + ' 13 ' + -l * 0.86 + ' C13 ' + -l * 0.7 + ' 8 ' + -l * 0.5 + ' 7 0 Z', '#e9c79c'), i; for (i = 0; i < 9; i++) o += strich('M' + r1(-10.6 + Math.max(0, i - 5) * 1.1) + ' ' + r1(-l * 0.9 + i * l * 0.062) + ' q' + r1(10.6 - Math.max(0, i - 5) * 1.1) + ' 3.4 ' + r1(21.2 - Math.max(0, i - 5) * 2.2) + ' 0', '#b07f4c', 1.5); return '<g transform="translate(118 122) rotate(' + d + ')">' + o + pfad('M-2.4 ' + -l * 0.98 + ' L0 ' + -l * 1.1 + ' L2.4 ' + -l * 0.98 + ' Z', '#5a3a22') + '</g>'; };
        return himmel(['#cfe6ea', '#b7d6dc', '#9cc3cb']) + pfad('M-5 -5 L90 -5 L20 186 L-5 186 Z M150 -5 L176 -5 L106 186 L80 186 Z', 'rgba(255,255,255,0.25)') + pfad('M104 118 C100 146 92 166 84 190 L152 190 C146 166 138 144 134 118 Z', '#dca873') + pfad('M118 112 C140 112 146 126 138 136 C130 144 106 144 98 136 C90 126 96 112 118 112 Z', '#e9c79c') + zeh(-88, 78) + zeh(-44, 88) + zeh(0, 92) + zeh(44, 88) + zeh(88, 78) + oval(118, 126, 17, 12, '#e3bb8c') + [[110, 160], [126, 168], [104, 176], [134, 150]].map(function (q) { return oval(q[0], q[1], 5, 3.6, '#d9692f'); }).join('') +
            kreis(256, 92, 47, '#b98a5a') + kreis(256, 92, 42, '#fbf7ec') + loch(256, 92, 42, 42, '<rect x="210" y="46" width="96" height="30" fill="#e9c79c"/>' + (function () { var o = '', i; for (i = 0; i < 22; i++) { var x = 212 + i * 4.2; o += strich('M' + r1(x) + ' 74 q' + (i % 2 ? 3 : -2) + ' 18 ' + (i % 3 - 1) + ' 40', '#b07f4c', 1.8) + strich('M' + r1(x + i % 3 - 1) + ' 114 l-2.4 6 M' + r1(x + i % 3 - 1) + ' 114 l0 7 M' + r1(x + i % 3 - 1) + ' 114 l2.4 6', '#8a5f34', 0.9); } return o; })() + '<rect x="210" y="122" width="96" height="16" fill="#9cc3cb"/>') + strich('M226 128 L206 158', '#8a5f38', 8) + strich('M234 66 q8 -8 18 -10', '#fff', 3, 'opacity="0.8"');
    };
    R['Geckofuß'] = [30, 18, 162];
    S['Geckoschwanz'] = function () { return wand() + T('g-oben', 110, 130, 206, { farben: TOKEH, form: 'M-20 -20 L690 -20 L690 158 L632 166 L624 268 L690 300 L690 700 L-20 700 Z' }) + '<g transform="translate(62 34)">' + T('g-oben', 110, 130, 206, { farben: TOKEH, form: 'M652 150 L930 150 L930 700 L700 700 L700 300 L646 276 Z' }) + '</g>' + strich('M206 60 q8 -6 6 -14 M252 86 q10 -2 14 -10 M254 134 q10 4 16 0 M196 130 q-8 6 -8 14', 'rgba(110,70,30,0.6)', 2.4) + gruppe(286, 60, 1, pfad('M0 0 C14 -20 40 -26 60 -18 L60 44 C36 40 14 22 0 0 Z', '#7a5a42') + pfad('M0 0 L-22 7 L2 11 Z', '#e0a83c') + kreis(16, -4, 4.6, '#f2c230') + kreis(15, -4, 2.3, '#111')) + blaetter([[-6, 176, 80, -30, '#4aa86a'], [-8, 186, 90, -8, '#3f9d63']]); };
    R['Geckoschwanz'] = [120, 40, 134];
    S['Gecko in der Nacht'] = function () { return himmel(['#141f3d', '#24365c', '#33466b']) + sterne(34, 8, 120) + mond(276, 34, 14) + '<rect y="150" width="320" height="36" fill="#3b2a20"/>' + strich('M0 158 h320 M0 170 h320', 'rgba(0,0,0,0.3)', 1.4) + T('g-kopf', 90, 178, 180, {}) + motte(246, 92, 1.1, -14) + motte(284, 118, 0.7, 24) + glanz('#fff0b0', 246, 92, 40, 0.3); };
    R['Gecko in der Nacht'] = [24, 30, 130];
    S['Tokeh ruft'] = function () { return himmel(['#141f3d', '#24365c', '#33466b']) + sterne(34, 5, 90) + mond(270, 32, 13) + '<rect y="112" width="320" height="74" fill="#4a3324"/>' + strich('M0 128 h320 M0 148 h320 M0 168 h320 M70 112 v16 M210 128 v20 M120 148 v20 M280 148 v20', 'rgba(0,0,0,0.3)', 1.6) + T('g-schraeg', 116, 146, 226, { farben: TOKEH2 }) + ['M232 122 q12 10 2 26', 'M244 114 q20 18 4 42', 'M256 106 q28 26 6 58'].map(function (d) { return strich(d, '#ffd75e', 3, 'opacity="0.85"'); }).join('') + '<g font-family="Verdana, Arial, sans-serif" font-weight="bold" fill="#fff"><text x="206" y="84" font-size="19">Tokeh!</text><text x="252" y="62" font-size="13" opacity="0.8">Tokeh!</text></g>'; };
    R['Tokeh ruft'] = [120, 60, 116];

    // ================================================================ Kapitel 18–20 (Version 3.2)

    // ---------- Der Ameisenbär (Brasilien) ----------
    // Savanne in Brasilien: gelbes Gras, kleine Bäume, rote Erde
    function cerrado(abend) {
        return himmel(abend ? ['#f3a96b', '#f9d29a', '#fdeccb'] : ['#9fd4ec', '#d8eee6', '#fbf0cf']) + (abend ? sonne(64, 60, 16, '#fff0b8') : sonne(276, 30, 11)) + wolke(96, 30, 0.8, 0.7) +
            huegel(100, 7, abend ? '#b9a06a' : '#b7cd9a', 6) + laubbaum(36, 112, 46, '#7fa35a', '#648a48') + laubbaum(292, 110, 40, '#8bad62', '#6d924e') + laubbaum(250, 108, 26, '#93b56c', '#789a57') +
            huegel(112, 5, abend ? '#cfa962' : '#d3c67c', 9) + huegel(126, 4, abend ? '#c78f4c' : '#dcb864', 13);
    }
    // Termitenhügel: x = Mitte, y = unten, h = Höhe
    function termiten(x, y, h, loch) {
        var z = zufall(Math.round(x * 3 + h)), b = h * 0.42, i, out = pfad('M' + r1(x - b) + ' ' + y + ' C' + r1(x - b * 0.92) + ' ' + r1(y - h * 0.34) + ' ' + r1(x - b * 0.66) + ' ' + r1(y - h * 0.52) + ' ' + r1(x - b * 0.5) + ' ' + r1(y - h * 0.8) + ' C' + r1(x - b * 0.4) + ' ' + r1(y - h * 0.98) + ' ' + r1(x - b * 0.1) + ' ' + r1(y - h * 1.04) + ' ' + r1(x + b * 0.08) + ' ' + r1(y - h * 0.96) + ' C' + r1(x + b * 0.3) + ' ' + r1(y - h * 0.88) + ' ' + r1(x + b * 0.34) + ' ' + r1(y - h * 0.7) + ' ' + r1(x + b * 0.56) + ' ' + r1(y - h * 0.56) + ' C' + r1(x + b * 0.84) + ' ' + r1(y - h * 0.38) + ' ' + r1(x + b * 0.94) + ' ' + r1(y - h * 0.2) + ' ' + r1(x + b * 1.02) + ' ' + y + ' Z', '#b5673a');
        out += pfad('M' + r1(x + b * 0.08) + ' ' + r1(y - h * 0.96) + ' C' + r1(x + b * 0.3) + ' ' + r1(y - h * 0.88) + ' ' + r1(x + b * 0.34) + ' ' + r1(y - h * 0.7) + ' ' + r1(x + b * 0.56) + ' ' + r1(y - h * 0.56) + ' C' + r1(x + b * 0.84) + ' ' + r1(y - h * 0.38) + ' ' + r1(x + b * 0.94) + ' ' + r1(y - h * 0.2) + ' ' + r1(x + b * 1.02) + ' ' + y + ' L' + r1(x + b * 0.3) + ' ' + y + ' C' + r1(x + b * 0.3) + ' ' + r1(y - h * 0.4) + ' ' + r1(x + b * 0.1) + ' ' + r1(y - h * 0.6) + ' ' + r1(x + b * 0.08) + ' ' + r1(y - h * 0.96) + ' Z', 'rgba(80,30,10,0.22)');
        for (i = 0; i < 9; i++) { var yy = y - h * (0.1 + z() * 0.7), xx = x - h * 0.06 + (z() - 0.5) * b * 1.5 * (1 - 0.72 * (y - yy) / h); out += strich('M' + r1(xx) + ' ' + r1(yy) + ' q' + r1(h * 0.03) + ' ' + r1(-h * 0.03) + ' ' + r1(h * 0.07) + ' 0', 'rgba(90,40,16,0.4)', 1.1); }
        return out + (loch || '');
    }
    function termite(x, y, s, dreh) { return gruppe(x, y, s, strich('M-1 -2 l-2 -2.4 M-1 2 l-2 2.4 M0.6 -2 l0 -2.6 M0.6 2 l0 2.6 M2 -1.8 l1.8 -2.2 M2 1.8 l1.8 2.2', '#a9703a', 0.6) + oval(-2.4, 0, 2.8, 1.9, '#f2dfb4') + kreis(1, 0, 1.4, '#ecd19a') + kreis(3.4, 0, 1.6, '#d9923f'), dreh || 0); }
    function ameise(x, y, s, dreh) { return gruppe(x, y, s, strich('M-1 -1.6 l-2 -2.4 M-1 1.6 l-2 2.4 M0.6 -1.6 l0 -2.6 M0.6 1.6 l0 2.6 M2 -1.4 l1.8 -2.2 M2 1.4 l1.8 2.2', '#2a1712', 0.6) + oval(-2.6, 0, 2.4, 1.7, '#3a1f18') + kreis(0.8, 0, 1.1, '#4a2a20') + kreis(3, 0, 1.5, '#3a1f18'), dreh || 0); }
    var BGRAS = ['#c9a64f', '#b8923f', '#d8bb68', '#a98a3c'];

    S['Ameisenbär'] = function () { return cerrado() + termiten(286, 132, 44) + termiten(30, 128, 30) + T('n-ab-geht', 156, 168, 268, { boden: { w: 0.44 } }) + gras(0, 60, 184, 12, 20, BGRAS, 4) + gras(262, 322, 184, 12, 22, BGRAS, 8); };
    R['Ameisenbär'] = [176, 62, 116];
    // Zunge mit klebenden Termiten
    S['Ameisenbär frisst'] = function () {
        var o = cerrado() + termiten(24, 128, 34) + T('n-ab-rechts', 122, 168, 226, { boden: { w: 0.44 } }) + termiten(292, 172, 96);
        o += pfad('M262 158 C258 144 262 130 274 126 C286 122 300 128 304 140 C306 152 298 162 284 164 C274 166 264 164 262 158 Z', '#4a2413') + pfad('M268 158 C266 146 270 136 280 133 C290 132 298 138 299 146 C298 156 290 161 280 161 C274 161 270 160 268 158 Z', '#2f150a');
        o += strich('M230 148 C246 156 262 158 286 150', '#c9556a', 3.4) + strich('M232 147.4 C248 154.6 262 156.6 284 149', '#ef93a2', 1.2);
        o += termite(250, 153, 1.2, 14) + termite(262, 156, 1.15, 2) + termite(274, 153.6, 1.2, -14) + termite(290, 142, 1.1, 40) + termite(281, 139, 1.0, -30) + termite(256, 169, 1.1, 200) + termite(238, 173, 1.05, 170) + termite(312, 120, 1, 60) + termite(276, 112, 1, -60);
        return o + gras(0, 40, 184, 9, 18, BGRAS, 4);
    };
    R['Ameisenbär frisst'] = [184, 74, 104];

    // Mit den Krallen am Termitenhügel
    S['Termitenhügel'] = function () {
        var o = cerrado() + termiten(26, 126, 30) + pfad('M140 178 C158 156 176 142 198 130 C220 116 226 74 246 54 C258 42 274 44 282 60 C294 84 298 112 312 128 C318 136 324 140 330 142 L330 190 L140 190 Z', '#b5673a') + pfad('M262 47 C272 46 278 52 282 60 C294 84 298 112 312 128 C318 136 324 140 330 142 L330 190 L286 190 C292 150 280 90 262 47 Z', 'rgba(80,30,10,0.22)');
        o += strich('M244 78 q4 -4 9 0 M256 96 q4 -4 9 0 M232 108 q4 -4 9 0 M272 118 q4 -4 9 0 M288 140 q4 -4 9 0 M262 66 q4 -4 9 0', 'rgba(90,40,16,0.4)', 1.3);
        o += pfad('M200 160 C198 144 212 132 232 130 C252 129 268 138 268 154 C268 168 250 174 232 174 C214 174 202 170 200 160 Z', '#4a2413') + pfad('M208 159 C208 147 218 138 233 137 C249 136 260 143 260 154 C259 165 247 169 233 169 C218 169 209 167 208 159 Z', '#2f150a');
        o += termite(252, 146, 1.1, 30) + termite(222, 144, 1, -40) + termite(250, 160, 1, 170) + termite(274, 132, 1.1, -50) + termite(282, 150, 1, 60) + termite(240, 120, 1, -100);
        o += T('n-ab-geht', 122, 172, 240, { boden: { w: 0.32, x: -40 } });
        o += pfad('M192 176 C200 166 214 170 222 168 C234 164 250 170 262 167 C276 164 290 172 300 178 L300 190 L186 190 Z', '#a35a31');
        return o + [[134, 166, 3], [127, 171, 2.4], [121, 163, 2], [140, 172, 2.2], [114, 170, 1.8], [146, 162, 1.7]].map(function (c) { return pfad('M' + (c[0] - c[2]) + ' ' + c[1] + ' l' + c[2] + ' ' + (-c[2]) + ' l' + r1(c[2] * 1.1) + ' ' + r1(c[2] * 0.7) + ' l' + r1(-c[2] * 0.5) + ' ' + r1(c[2] * 1.1) + ' Z', '#b5673a'); }).join('');
    };
    R['Termitenhügel'] = [168, 44, 132];

    // Schlafender Ameisenbär: der Schwanz liegt wie eine Decke über dem Körper
    S['Ameisenbär schläft'] = function () {
        var z = zufall(12), i, t, x, y, l, f = ['#3b312b', '#4a3c33', '#5e4c3f', '#6f5a4a', '#867059'];
        var o = himmel(['#5f5a8f', '#c98a9a', '#f3bf95', '#fbe2b8']) + sonne(48, 74, 12, '#ffe0a0') + huegel(100, 7, '#8d7a78', 6) + laubbaum(286, 114, 62, '#5d7353', '#4a5f45') + laubbaum(18, 112, 34, '#6b8059', '#566b49') + huegel(112, 4, '#b08f5e', 9) + huegel(126, 4, '#c39a55', 13) + gras(20, 110, 136, 26, 26, ['#b8924a', '#a17d3c', '#cba75c'], 4) + gras(210, 310, 138, 26, 28, ['#b8924a', '#a17d3c', '#cba75c'], 7);
        o += '<g transform="translate(0 -8)">' + oval(162, 158, 134, 22, '#9a7440') + oval(162, 160, 122, 17, '#7d5c32');
        // Körper, Kopf und Vorderpfote
        o += pfad('M70 154 C64 122 96 92 144 88 C196 84 246 100 262 132 C270 148 262 160 246 164 C196 172 104 172 82 166 C74 164 71 160 70 154 Z', '#3b312b');
        o += pfad('M104 132 C92 120 78 122 66 132 C50 144 34 152 22 160 C18 164 21 168 27 167 C42 165 58 164 74 164 C90 164 106 158 110 146 Z', '#867059') + pfad('M104 146 C88 152 62 156 40 160 C32 162 24 164 21 164 C22 167 24 167 27 167 C42 165 58 164 74 164 C90 164 106 158 110 146 Z', '#5e4c3f') + oval(25, 163, 2.4, 1.9, '#120e0c') + strich('M70 143 q4.5 4 9 0.6', '#1f1a17', 1.8) + strich('M70 138 q5 -3 10 0', '#b59c7d', 1.2) + oval(93, 129, 3.6, 5.6, '#a48b6e', 30) + oval(93.6, 130, 2, 3.6, '#3b312b', 30);
        o += pfad('M96 160 C84 158 68 162 58 168 C54 172 58 176 66 176 C80 176 96 174 106 170 Z', '#cdb897') + pfad('M76 161 L84 160 L86 175 L77 176 Z', '#2a211c') + pfad('M60 168 C52 166 44 169 40 174 C48 172 54 174 58 175 Z M62 172 C54 172 47 175 45 179 C52 177 58 178 62 177 Z', '#f3e8cd', 'stroke="#7a6553" stroke-width="0.6"');
        // Schwanzhaare: von hinten oben über den Körper
        o += pfad('M112 122 C132 94 176 78 212 86 C244 92 268 112 282 128 C272 130 262 140 260 158 C230 166 150 170 118 162 C106 152 106 134 112 122 Z', '#4a3c33');
        for (i = 0; i < 300; i++) {
            t = z(); x = 276 - 166 * t; y = 131 - 47 * Math.sin(Math.PI * (0.06 + 0.76 * t)) + z() * 16; l = 34 + 22 * Math.sin(Math.PI * t) + z() * 18;
            o += strich('M' + r1(x + 12) + ' ' + r1(y) + ' C' + r1(x) + ' ' + r1(y - 5) + ' ' + r1(x - 11 - z() * 6) + ' ' + r1(y + l * 0.35) + ' ' + r1(x - 9 - z() * 12) + ' ' + r1(Math.min(171 + z() * 3, y + l)), f[Math.floor(z() * 5)], r1(1 + z() * 1.5));
        }
        for (i = 0; i < 60; i++) { t = z(); x = 272 - 158 * t; y = 129 - 47 * Math.sin(Math.PI * (0.06 + 0.76 * t)) + z() * 8; o += strich('M' + r1(x + 10) + ' ' + r1(y + 1) + ' C' + r1(x) + ' ' + r1(y - 3) + ' ' + r1(x - 10) + ' ' + r1(y + 12) + ' ' + r1(x - 11) + ' ' + r1(y + 22 + z() * 16), '#a48b6e', 0.9, 'opacity="0.8"'); }
        return o + '</g>' + gras(60, 320, 186, 34, 20, ['#a17d3c', '#8f6d33', '#b8924a'], 15) + '<g fill="#fff" opacity="0.9" font-family="Verdana, sans-serif" font-weight="bold">' + '<text x="42" y="120" font-size="13">Z</text><text x="54" y="104" font-size="16">Z</text><text x="68" y="84" font-size="20">Z</text></g>';
    };
    R['Ameisenbär schläft'] = [30, 60, 120];

    // Mutter mit Jungem auf dem Rücken
    S['Ameisenbärkind'] = function () {
        var o = cerrado() + termiten(30, 128, 40) + termiten(298, 130, 30) + T('n-ab-geht', 160, 170, 268, { flip: true, boden: { w: 0.42 } });
        // das Junge: gleiche Zeichnung, nur Oberkörper, Kopf, Schwanz und ein Vorderbein
        o += T('n-ab-geht', 170, 107, 132, { flip: true, dreh: 9, farben: ['#2c2420', '#4c3f36', '#74604f', '#9c846a', '#c8b08e', '#efe3c9'], form: 'M-20 -20 L1220 -20 L1220 440 L1130 440 L900 262 L872 300 L866 430 L720 430 L730 300 L700 262 L560 250 L420 280 L330 350 L200 430 L-20 430 Z' });
        return o + gras(0, 70, 184, 12, 20, BGRAS, 4) + gras(256, 322, 184, 12, 22, BGRAS, 8);
    };
    R['Ameisenbärkind'] = [66, 56, 120];

    // Aufrecht auf den Hinterbeinen (ganz von Hand)
    function stehbaer(x, y, s) {
        var z = zufall(5), i, a, h = '';
        var kr = function (px, py, w) { return '<g transform="translate(' + px + ' ' + py + ') rotate(' + w + ') scale(0.86)">' + pfad('M0 -4 C10 -9 20 -6 25 2 C17 -2 9 -1 1 1 Z M1 0 C12 -3 21 1 25 10 C17 5 9 4 1 5 Z M0 4 C10 4 17 9 19 17 C12 11 6 9 -1 8 Z', '#f3e8cd', 'stroke="#7a6553" stroke-width="0.7"') + '</g>'; };
        // Schwanz als Stütze
        h += pfad('M-8 -46 C-40 -48 -78 -28 -96 -6 C-102 2 -96 7 -84 5 C-56 6 -26 4 -4 -6 Z', '#3b312b');
        for (i = 0; i < 40; i++) { a = z(); h += strich('M' + r1(-10 - a * 60) + ' ' + r1(-42 + a * 22 + z() * 14) + ' q' + r1(-14 - z() * 8) + ' ' + r1(8 + z() * 6) + ' ' + r1(-20 - z() * 8) + ' ' + r1(20 + z() * 8), ['#5e4c3f', '#6f5a4a', '#867059', '#4a3c33'][i % 4], r1(1.2 + z())); }
        // Hinterbeine und Füße
        h += pfad('M-24 -46 C-32 -30 -32 -12 -28 -2 L-6 -2 C-4 -14 0 -26 2 -38 Z M4 -40 C6 -26 8 -14 8 -2 L30 -2 C34 -14 34 -32 26 -46 Z', '#2a211c') + pfad('M-30 -10 C-20 -14 -8 -12 -6 -4 C-6 2 -14 3 -24 3 C-34 3 -38 0 -36 -4 Z M8 -10 C16 -14 28 -12 32 -6 C36 0 32 3 22 3 C12 3 6 2 6 -3 Z', '#867059') + strich('M-35 1 l-4 1.4 M-30 2.6 l-3.4 1.8 M-24 3 l-2.4 2 M24 3 l2.4 2 M30 2 l3.4 1.6 M33 0 l4 1', '#f3e8cd', 1.8);
        // Körper
        h += pfad('M-27 -36 C-34 -62 -28 -94 -10 -108 C4 -116 20 -110 26 -94 C33 -72 32 -48 24 -34 C10 -26 -14 -26 -27 -36 Z', '#2a211c') + pfad('M-27 -36 C-34 -62 -28 -94 -10 -108 C-14 -86 -18 -60 -14 -33 C-19 -33 -24 -34 -27 -36 Z', '#867059') + pfad('M-22 -36 C-28 -60 -23 -90 -10 -104 C-14 -84 -17 -58 -14 -34 Z', '#6f5a4a');
        for (i = 0; i < 46; i++) { a = z(); h += strich('M' + r1(-12 + z() * 34) + ' ' + r1(-96 + a * 56) + ' q' + r1(-2 + z() * 2) + ' 6 ' + r1(-1 + z() * 2) + ' ' + r1(9 + z() * 5), ['#3b312b', '#43372f', '#1f1a17'][i % 3], r1(0.9 + z() * 0.7)); }
        h += strich('M-6 -104 C-12 -84 -8 -64 6 -50', '#efe3c9', 2.6) + strich('M14 -100 C10 -84 14 -68 24 -58', '#cdb897', 2, 'opacity="0.7"');
        // Arme mit Krallen
        var arm = function (d, d2, bd, px, py, w) { return strich(d, '#a48b6e', 17) + '<g transform="translate(0 -2.6)">' + strich(d, '#cdb897', 11) + '</g>' + strich(d2, '#e3d4b6', 2, 'opacity="0.8"') + strich(bd, '#2a211c', 14, 'style="stroke-linecap:butt"') + kr(px, py, w) + '<g transform="rotate(' + w + ' ' + px + ' ' + py + ')">' + oval(px - 5, py, 9, 7.2, '#867059') + oval(px - 5, py - 2, 6.5, 3.8, '#a48b6e', 0, 0.6) + '</g>'; };
        h += arm('M-12 -86 C-28 -92 -44 -96 -58 -92 C-66 -92 -70 -98 -73 -105', 'M-22 -94 C-34 -98 -46 -100 -56 -98', 'M-68 -96 L-74 -106', -78, -114, 242);
        h += arm('M16 -82 C28 -76 40 -66 52 -63 C58 -62 64 -64 69 -67', 'M24 -82 C32 -78 40 -72 48 -69', 'M61 -63 L71 -68', 79, -72, -24);
        // Kopf
        h += pfad('M-13 -104 C-14 -120 0 -130 14 -128 C36 -124 60 -112 78 -98 C82 -94 78 -90 73 -92 C54 -100 34 -102 18 -98 C6 -94 -10 -94 -13 -104 Z', '#867059') + pfad('M-13 -104 C-4 -106 8 -108 22 -108 C42 -108 62 -102 78 -98 C82 -94 78 -90 73 -92 C54 -100 34 -102 18 -98 C6 -94 -10 -94 -13 -104 Z', '#5e4c3f') + oval(4, -125, 4.4, 6.6, '#a48b6e', -24) + oval(4.6, -124, 2.4, 4.2, '#3b312b', -24) + kreis(24, -114, 3, '#120d0a') + kreis(23.2, -115, 1, '#fff') + strich('M19 -118 q4 -3 9 0', '#cdb897', 1.4) + oval(76, -95.4, 2, 1.6, '#120e0c');
        return gruppe(x, y, s, h);
    }
    S['Ameisenbär steht'] = function () { return cerrado(true) + termiten(22, 128, 36) + oval(108, 170, 78, 6, '#1c2a14', 0, 0.22) + stehbaer(116, 169, 1.12) + T('n-puma', 270, 170, 96, { flip: true, boden: {} }) + gras(0, 40, 184, 9, 18, BGRAS, 4) + gras(180, 216, 184, 8, 16, BGRAS, 8); };
    R['Ameisenbär steht'] = [28, 12, 150];

    // ---------- Der Kugelfisch (Japan) ----------
    var LAGUNE = ['#a5e3e6', '#58bcd2', '#2b8fb8', '#1d6c9a'];
    function kpunkte(l, f) { return l.map(function (p) { return oval(p[0], p[1], p[2], p[2] * 0.86, f || '#2a2018', p[3] || 0); }).join(''); }
    function flosse(d, farbe, rand, strahlen) { return pfad(d, farbe, 'stroke="' + rand + '" stroke-width="1" stroke-linejoin="round"') + strich(strahlen, rand, 0.9, 'opacity="0.75"'); }
    // schwimmender Kugelfisch, schaut nach links (nach einem Foto des Schwarzfleck-Kugelfischs)
    function kfisch(x, y, s, dreh, ruhig) {
        var k = neu(), v = verlauf(['#d9b469', ['#f0d999', 0.4], ['#fbf2d6', 0.68], '#ffffff']), d = 'M-80 -7 C-74 -13 -70 -21 -60 -27 C-34 -42 8 -41 38 -26 C54 -18 64 -12 78 -9 L78 9 C64 13 54 19 42 25 C16 39 -28 38 -54 23 C-64 17 -74 10 -80 5 C-83 2 -83 -4 -80 -7 Z';
        var h = flosse('M74 -10 C88 -20 100 -26 112 -26 C120 -10 120 12 111 28 C99 27 86 20 74 10 Z', '#f3c64f', '#b98426', 'M80 -6 L108 -18 M81 -2 L113 -7 M81 2 L113 6 M80 6 L108 19') + pfad('M112 -26 C120 -10 120 12 111 28 L107 27 C115 12 115 -9 108 -25 Z', '#fffbe8');
        h += flosse('M36 -26 C40 -44 54 -54 68 -49 C70 -38 64 -24 54 -18 Z', '#7a4a22', '#4d2c12', 'M42 -27 L58 -47 M47 -24 L64 -42 M51 -21 L66 -34') + flosse('M40 24 C42 40 54 50 66 45 C68 34 62 22 54 18 Z', '#e9b444', '#a8741f', 'M45 26 L56 43 M49 24 L62 38 M52 21 L65 31');
        h += v[0] + '<defs><clipPath id="' + k + '"><path d="' + d + '"/></clipPath></defs>' + pfad(d, v[1]) + '<g clip-path="url(#' + k + ')">' + oval(-52, -14, 17, 14, '#8a5a28', -14, 0.75) + oval(-84, -2, 13, 12, '#7a4a20') + pfad('M-72 -30 C-66 -16 -66 -2 -72 14 L-66 16 C-59 0 -59 -18 -64 -32 Z', '#fffdf2') + oval(-14, 0, 15, 13, '#a4763a', 0, 0.45) + pfad('M-90 8 C-40 44 20 44 80 8 L80 50 L-90 50 Z', 'rgba(120,80,30,0.08)') + '</g>';
        h += kpunkte([[-30, -28, 2.6], [-6, -20, 3.6], [8, -8, 2.8], [22, -20, 2.2], [32, 2, 3.2], [48, -8, 2.2], [2, 16, 2.4], [-30, 18, 2], [20, 14, 1.8], [-46, 10, 1.6], [60, 2, 1.7]]);
        h += flosse('M-20 -8 C-8 -18 6 -18 10 -8 C12 4 2 16 -10 18 C-18 12 -22 2 -20 -8 Z', '#f3cf6b', '#b98426', 'M-16 -4 L6 -12 M-16 0 L9 -4 M-15 5 L6 6 M-13 10 L-1 14');
        h += kreis(-52, -13, 9, '#5a3614') + kreis(-52, -13, 7.4, '#f6e3b4') + kreis(-53, -13, 4.8, '#17100a') + kreis(-54.8, -15, 1.7, '#fff');
        h += pfad('M-83 -4 L-77 -5 L-77 0 L-83 0 Z M-83 0.8 L-77 0.8 L-77 4.6 L-82 4.4 Z', '#fffef6', 'stroke="#8d8068" stroke-width="0.5"') + strich('M-77 0.4 C-72 1.6 -69 0 -67 -3', '#4d2c12', 1.4);
        return gruppe(x, y, s, h, dreh || 0);
    }
    // aufgeblasen: rund wie ein Ball, Stacheln stehen ab
    function kball(x, y, s, dreh) {
        var k = neu(), i, j, a, r, z = zufall(6), v = verlauf(['#cfa355', ['#ecd08a', 0.3], ['#fbf0cf', 0.55], ['#ffffff', 0.8], '#eef3f4']), h = '', d = 'M-50 -26 C-44 -52 -14 -66 14 -60 C44 -54 62 -30 62 0 C62 36 32 62 -4 62 C-40 62 -66 36 -64 4 C-63 -8 -58 -18 -50 -26 Z';
        h += flosse('M56 -16 C70 -30 84 -36 96 -33 C104 -18 103 4 94 18 C82 16 68 8 58 2 Z', '#f3c64f', '#b98426', 'M64 -14 L91 -27 M66 -9 L98 -14 M66 -4 L98 0 M64 0 L92 12') + pfad('M96 -33 C104 -18 103 4 94 18 L90 17 C98 4 99 -17 92 -33 Z', '#fffbe8') + flosse('M26 -56 C28 -72 40 -80 52 -76 C54 -64 50 -52 42 -44 Z', '#7a4a22', '#4d2c12', 'M31 -57 L43 -74 M36 -53 L50 -68') + flosse('M36 48 C40 62 52 68 62 62 C62 52 56 42 48 36 Z', '#e9b444', '#a8741f', 'M41 48 L52 63 M46 43 L60 55');
        for (i = 0; i < 46; i++) { a = i / 46 * Math.PI * 2 + 0.05; if (a > 2.95 && a < 3.95) continue; var ex = Math.cos(a), ey = Math.sin(a), R0 = a > 3.9 && a < 4.5 ? 55 + (a - 3.9) * 9 : 60 + (ey > 0.2 ? 1 : 0), l = 7.5 + z() * 3; h += pfad('M' + r1(ex * R0 - ey * 1.7 - 1) + ' ' + r1(ey * R0 + ex * 1.7) + ' L' + r1(ex * (R0 + l) - 1) + ' ' + r1(ey * (R0 + l)) + ' L' + r1(ex * R0 + ey * 1.7 - 1) + ' ' + r1(ey * R0 - ex * 1.7) + ' Z', ey < -0.3 ? '#e8cf95' : '#fffdf4', 'stroke="#b99b5c" stroke-width="0.5"'); }
        h += v[0] + '<defs><clipPath id="' + k + '"><path d="' + d + '"/></clipPath></defs>' + pfad(d, v[1]) + '<g clip-path="url(#' + k + ')">' + oval(-24, -26, 20, 16, '#8a5a28', -12, 0.7) + oval(-58, -14, 18, 15, '#7a4a20') + pfad('M-50 -44 C-40 -30 -38 -14 -42 2 L-34 2 C-28 -14 -30 -32 -40 -48 Z', '#fffdf2') + oval(14, -12, 18, 15, '#a4763a', 0, 0.4) + '</g>';
        for (j = 0; j < 7; j++) for (i = 0; i < 12; i++) { a = i / 12 * 6.283 + j * 0.31; r = 14 + j * 6.8; var px = Math.cos(a) * r * 1.02 + 2, py = Math.sin(a) * r + 2; if ((px < -8 && py < 8 && py > -44) || (px > -4 && px < 34 && py > -28 && py < 8)) continue; h += strich('M' + r1(px) + ' ' + r1(py) + ' l' + r1(Math.cos(a) * 3.4) + ' ' + r1(Math.sin(a) * 3.4), py < 6 ? '#9a7434' : '#b7b3a4', 1.1); }
        h += kpunkte([[2, -46, 3], [26, -40, 3.6], [44, -20, 3], [-6, 30, 2.6], [20, 40, 2.4], [46, 16, 2.6], [-32, 34, 2.2]]);
        h += flosse('M2 -20 C14 -30 28 -28 31 -18 C32 -6 22 6 10 7 C2 0 -1 -10 2 -20 Z', '#f3cf6b', '#b98426', 'M6 -15 L27 -23 M6 -11 L30 -15 M7 -6 L28 -6 M9 -1 L20 3');
        h += kreis(-24, -26, 11, '#5a3614') + kreis(-24, -26, 9, '#f6e3b4') + kreis(-25, -26, 5.8, '#17100a') + kreis(-27.4, -28.6, 2.1, '#fff');
        h += oval(-61, -11, 5.4, 6.4, '#4d2c12') + pfad('M-66 -15 L-58 -15.6 L-58 -11.6 L-66 -11.6 Z M-66 -10.6 L-58 -10.6 L-58 -6.6 L-65 -7 Z', '#fffef6', 'stroke="#8d8068" stroke-width="0.5"') + strich('M-62 -15.4 L-62 -7', '#8d8068', 0.6);
        return gruppe(x, y, s, h, dreh || 0);
    }
    // Korallenriff am Meeresboden
    function koralle(x, y, h, farbe, dunkel, s) {
        var z = zufall(s || Math.round(x)), out = '';
        (function zweig(px, py, w, l, dick) { var nx = px + Math.cos(w) * l, ny = py + Math.sin(w) * l; out += strich('M' + r1(px) + ' ' + r1(py) + ' L' + r1(nx) + ' ' + r1(ny), farbe, r1(dick)); if (l > h * 0.16) { zweig(nx, ny, w - 0.34 - z() * 0.24, l * 0.72, dick * 0.76); zweig(nx, ny, w + 0.34 + z() * 0.24, l * 0.72, dick * 0.76); } else out += kreis(nx, ny, dick * 0.62, 'rgba(255,255,255,0.45)'); })(x, y, -1.57, h * 0.36, h * 0.13);
        return oval(x, y, h * 0.22, h * 0.07, dunkel) + out;
    }
    function hirnkoralle(x, y, b, farbe) { var out = pfad('M' + r1(x - b / 2) + ' ' + y + ' C' + r1(x - b * 0.52) + ' ' + r1(y - b * 0.46) + ' ' + r1(x + b * 0.52) + ' ' + r1(y - b * 0.46) + ' ' + r1(x + b / 2) + ' ' + y + ' Z', farbe), i; for (i = -2; i <= 2; i++) out += strich('M' + r1(x + i * b * 0.17) + ' ' + r1(y - 2) + ' q' + r1(b * 0.05) + ' ' + r1(-b * 0.06) + ' 0 ' + r1(-b * 0.12) + ' t0 ' + r1(-b * 0.1), 'rgba(80,20,40,0.28)', 1.4); return out; }
    function riff() { return pfad('M-5 158 C40 146 80 160 130 154 C190 146 240 160 325 148 L325 186 L-5 186 Z', '#d9c596') + pfad('M-5 168 C60 160 120 172 190 166 C250 160 290 170 325 164 L325 186 L-5 186 Z', '#e8d9b0'); }

    S['Kugelfisch im Riff'] = function () {
        return meer(LAGUNE) + '<g opacity="0.45">' + pfad('M-5 140 C30 110 60 122 90 136 C130 120 170 138 210 126 C250 104 290 126 325 112 L325 186 L-5 186 Z', '#3f8fae') + '</g>' + riff() + koralle(34, 160, 62, '#ef7d86', '#c9606c', 3) + koralle(294, 158, 70, '#f2a45c', '#cf8040', 9) + hirnkoralle(86, 168, 46, '#d98ab0') + hirnkoralle(246, 172, 54, '#8fbf8a') + seegras(128, 170, 34, '#3f8f6a') + seegras(200, 172, 28, '#4a9c74') + koralle(268, 172, 30, '#c77fd0', '#9d5aa8', 4) +
            fisch(268, 44, 16, '#f0c04a', true) + fisch(288, 56, 14, '#f0c04a', true) + fisch(252, 58, 13, '#f0c04a', true) + fisch(44, 36, 15, '#ef7f4a', false) + kfisch(164, 92, 1.06, -3) + blasen([[62, 74, 3], [56, 62, 2.2], [64, 52, 1.7]]);
    };
    R['Kugelfisch im Riff'] = [66, 34, 116];
    S['Kugelfisch'] = function () {
        return meer(LAGUNE) + riff() + koralle(28, 162, 50, '#ef7d86', '#c9606c', 3) + hirnkoralle(284, 170, 60, '#d98ab0') + koralle(300, 160, 44, '#f2a45c', '#cf8040', 9) + seegras(58, 172, 30, '#3f8f6a') + kball(166, 88, 1.16, 4) + blasen([[70, 62, 3.2], [62, 48, 2.4], [70, 36, 1.8], [54, 76, 2]]);
    };
    R['Kugelfisch'] = [82, 6, 164];
    // Gesicht von vorn: vier Zahnplatten wie ein Schnabel, davor eine geknackte Muschel
    function muschel(x, y, s, dreh, f) { var i, o = pfad('M-20 6 C-22 -8 -8 -20 4 -19 C16 -18 24 -6 21 6 C10 11 -10 11 -20 6 Z', f || '#3f4a78'); for (i = 0; i < 4; i++) o += strich('M' + (-16 + i * 2.4) + ' ' + (5 - i * 0.4) + ' C' + (-15 + i * 4) + ' ' + (-5 - i * 2.4) + ' ' + (-3 + i * 3) + ' ' + (-14 + i * 1.8) + ' ' + (5 + i * 3) + ' ' + (-14 + i * 3), 'rgba(255,255,255,0.35)', 0.9); return gruppe(x, y, s, o, dreh); }
    S['Kugelfischmaul'] = function () {
        var k = neu(), v = verlauf(['#cfa355', ['#ecd08a', 0.35], ['#fbf0cf', 0.62], '#ffffff']), o = meer(LAGUNE) + riff() + koralle(26, 164, 56, '#ef7d86', '#c9606c', 3) + seegras(292, 172, 36, '#3f8f6a') + hirnkoralle(296, 178, 60, '#d98ab0');
        o += flosse('M150 -2 C146 -20 166 -26 178 -14 C182 -4 180 8 176 18 L146 18 Z', '#7a4a22', '#4d2c12', 'M156 14 L158 -14 M166 14 L170 -14') + flosse('M76 92 C56 68 34 66 24 78 C20 98 32 124 54 136 C68 134 78 116 76 92 Z', '#f3cf6b', '#b98426', 'M68 94 L32 80 M66 102 L28 96 M66 110 L36 114 M68 118 L48 130') + flosse('M244 92 C264 68 286 66 296 78 C300 98 288 124 266 136 C252 134 242 116 244 92 Z', '#f3cf6b', '#b98426', 'M252 94 L288 80 M254 102 L292 96 M254 110 L284 114 M252 118 L272 130');
        o += v[0] + '<defs><clipPath id="' + k + '"><ellipse cx="160" cy="92" rx="92" ry="82"/></clipPath></defs>' + oval(160, 92, 92, 82, v[1]) + '<g clip-path="url(#' + k + ')">' + oval(110, 62, 33, 28, '#8a5a28', -14, 0.7) + oval(210, 62, 33, 28, '#8a5a28', 14, 0.7) + pfad('M104 84 C130 66 190 66 216 84 C196 92 124 92 104 84 Z', '#fffdf2') + oval(160, 116, 58, 42, '#7a4a20') + '</g>';
        o += kpunkte([[160, 26, 5], [132, 24, 3.4], [190, 30, 4], [84, 100, 4], [238, 96, 4.4], [92, 134, 3.4], [230, 132, 3.6], [150, 44, 2.6]]);
        [[112, 60, 1], [208, 60, -1]].forEach(function (a) { o += kreis(a[0], a[1], 19, '#5a3614') + kreis(a[0], a[1], 16, '#f6e3b4') + kreis(a[0] + a[2] * 3, a[1] + 4, 10, '#17100a') + kreis(a[0] + a[2] * 3 - 4, a[1] - 1, 3.6, '#fff'); });
        // Maul mit vier Zähnen
        o += pfad('M118 112 C120 92 200 92 202 112 C204 140 184 152 160 152 C136 152 116 140 118 112 Z', '#a8663a') + pfad('M125 113 C128 98 192 98 195 113 C196 134 180 145 160 145 C140 145 124 134 125 113 Z', '#3a1a14') + oval(160, 138, 20, 6, '#c9606c');
        o += pfad('M122 110 C126 95 146 92 159.4 92 L159.4 130 C148 128 134 124 127 119 C123 116 121 114 122 110 Z M160.6 92 C174 92 194 95 198 110 C199 114 197 116 193 119 C186 124 172 128 160.6 130 Z', '#fffef6', 'stroke="#b9ab8c" stroke-width="1.1" stroke-linejoin="round"') + pfad('M130 136 C138 128 150 131 159.4 133 L159.4 149 C147 149 136 146 130 136 Z M160.6 133 C170 131 182 128 190 136 C184 146 173 149 160.6 149 Z', '#fffef6', 'stroke="#b9ab8c" stroke-width="1.1" stroke-linejoin="round"') + pfad('M122 110 C126 95 146 92 159.4 92 L159.4 98 C146 98 130 101 127 119 C123 116 121 114 122 110 Z M160.6 92 C174 92 194 95 198 110 L197 114 C190 101 174 98 160.6 98 Z', 'rgba(150,120,70,0.18)');
        o += muschel(232, 148, 1.05, 24) + muschel(268, 156, 0.8, -150, '#4d5a8c') + [[212, 137, 3], [204, 150, 2.2], [252, 136, 2.4], [220, 162, 2]].map(function (c) { return pfad('M' + (c[0] - c[2]) + ' ' + c[1] + ' l' + c[2] + ' ' + (-c[2]) + ' l' + c[2] * 1.2 + ' ' + c[2] * 0.8 + ' l' + (-c[2] * 0.6) + ' ' + c[2] + ' Z', '#3f4a78'); }).join('');
        return o + blasen([[92, 156, 3], [84, 146, 2.2], [300, 40, 2.6], [308, 28, 1.8]]);
    };
    R['Kugelfischmaul'] = [82, 6, 156];
    S['Kugelfisch und Barsch'] = function () {
        return meer(['#7fd0dc', '#3fa3c4', '#1f749f', '#154f7a']) + riff() + koralle(300, 162, 54, '#ef7d86', '#c9606c', 3) + hirnkoralle(40, 174, 60, '#8fbf8a') + koralle(164, 166, 34, '#c77fd0', '#9d5aa8', 6) + seegras(118, 172, 30, '#3f8f6a') + T('n-barsch', 90, 134, 168, {}) + kfisch(243, 70, 0.63, -2) + blasen([[186, 58, 2.6], [180, 48, 2], [186, 38, 1.5]]) + fisch(200, 150, 13, '#f0c04a', false) + fisch(218, 158, 12, '#f0c04a', false);
    };
    R['Kugelfisch und Barsch'] = [184, 8, 130];

    // Kreis im Sand (Weißpunkt-Kugelfisch vor Japan): zwei Ringe aus Wällen und Tälern, innen feiner Sand
    function sandkreis(x, y, rx, ry, n) {
        var i, a, z = zufall(8), out = oval(x, y, rx * 1.05, ry * 1.06, '#c9ad72') + oval(x, y, rx, ry, '#b9985c'), P = function (r, w) { return r1(x + Math.cos(w) * rx * r) + ' ' + r1(y + Math.sin(w) * ry * r); };
        [[0.36, 0.7, n, 0], [0.7, 1.03, n, 0]].forEach(function (g) {
            for (i = 0; i < g[2]; i++) {
                a = (i + 0.5) / g[2] * 6.2832; var w = 3.1416 / g[2] * 0.86, m = (g[0] + g[1]) / 2;
                out += pfad('M' + P(g[0], a) + ' Q' + P(m, a + w * 1.25) + ' ' + P(g[1], a + w * 0.5) + ' Q' + P(g[1] + 0.035, a) + ' ' + P(g[1], a - w * 0.5) + ' Q' + P(m, a - w * 1.25) + ' ' + P(g[0], a) + ' Z', '#efdcab');
                out += pfad('M' + P(g[0], a) + ' Q' + P(m, a + w * 1.25) + ' ' + P(g[1], a + w * 0.5) + ' Q' + P(g[1] + 0.02, a + w * 0.2) + ' ' + P(g[1] - 0.02, a) + ' Z', Math.cos(a - 0.9) > 0 ? 'rgba(255,255,255,0.4)' : 'rgba(110,75,30,0.24)');
                if (g[0] > 0.6 && i % 2) out += oval(x + Math.cos(a) * rx * 0.97, y + Math.sin(a) * ry * 0.97, 1.5, 1.1, '#fffdf4');
            }
        });
        out += oval(x, y, rx * 0.37, ry * 0.37, '#e8d3a0') + oval(x, y, rx * 0.33, ry * 0.33, '#f3e4bd');
        for (i = 0; i < 26; i++) { a = z() * 6.283; var r = Math.sqrt(z()) * 0.27; out += strich('M' + P(r, a) + ' q' + r1(3 - z() * 6) + ' ' + r1(1.6 - z() * 3.2) + ' ' + r1(5 - z() * 10) + ' ' + r1(1 - z() * 2), '#cdb27a', 0.9); }
        return out;
    }
    // der kleine Baumeister: sandfarben mit weißen Punkten
    function sandfisch(x, y, s, flip, dreh) {
        var h = pfad('M22 -2.6 C27 -8 32 -9 36 -8 C38 -2 38 4 35.6 9 C31 9 26 6 22 2.6 Z', '#d9b97c', 'stroke="#5e4420" stroke-width="1"') + pfad('M8 -9 C10 -16 15 -18 20 -15 C20 -10 16 -7 13 -6 Z', '#b8935a', 'stroke="#5e4420" stroke-width="1"') + pfad('M9 8 C10 14 15 17 20 14 C20 9 16 6 13 5 Z', '#d9b97c', 'stroke="#5e4420" stroke-width="1"') + pfad('M-25 -1.6 C-21 -8 -12 -12 0 -11 C10 -10 17 -5 23 -3 L23 3 C16 6 8 10 -2 10.6 C-14 11 -22 6 -25 1.6 Z', '#96703c', 'stroke="#5e4420" stroke-width="1.6"') + pfad('M-25 1 C-16 5 6 5 23 1 L23 3 C16 6 8 10 -2 10.6 C-14 11 -22 6 -25 1.6 Z', '#fdf6e0');
        h += [[-10, -7], [-4, -8.4], [2, -7.6], [8, -5.8], [-6, -4], [0, -3.6], [6, -2], [13, -3], [-1, 0.4], [12, 0.6], [18, -1]].map(function (p) { return kreis(p[0], p[1], 1.3, '#fffef6'); }).join('') + pfad('M-6 -1 C-1 -5 5 -5 7 -1 C7 4 2 8 -2 8 C-5 6 -6 3 -6 -1 Z', '#d9b97c', 'stroke="#5e4420" stroke-width="0.8"') + kreis(-15.6, -4, 3.9, '#fff') + kreis(-16, -4, 2.5, '#17100a') + kreis(-17, -5, 0.9, '#fff') + strich('M-24.6 1 q3 1.6 5.4 0', '#5e4420', 1.1);
        return '<g transform="translate(' + x + ' ' + y + ')' + (dreh ? ' rotate(' + dreh + ')' : '') + ' scale(' + (flip ? -s : s) + ' ' + s + ')">' + h + '</g>';
    }
    function sandwolke(l) { return l.map(function (c) { return kreis(c[0], c[1], c[2], '#f3e4bd', 0.6); }).join(''); }
    S['Sandkreis'] = function () {
        var i, o = meer(['#5fc0d6', '#2f93ba', '#1f74a0']) + pfad('M-5 34 C60 22 120 32 190 26 C250 20 290 30 325 24 L325 186 L-5 186 Z', '#dcc48e');
        for (i = 0; i < 16; i++) o += strich('M' + (-10 + (i % 4) * 88) + ' ' + (40 + i * 9) + ' q22 -5 44 0 t44 0', 'rgba(150,115,60,0.22)', 1.6);
        o += sandkreis(168, 106, 134, 62, 28);
        return o + sandwolke([[70, 130, 6], [63, 126, 4.4], [76, 135, 4.4], [58, 132, 3.4], [66, 138, 3.4]]) + '<ellipse cx="94" cy="136" rx="20" ry="3.4" fill="rgba(70,45,15,0.25)"/>' + sandfisch(94, 124, 0.86, true, -14);
    };
    R['Sandkreis'] = [28, 26, 150];
    S['Taucher am Sandkreis'] = function () {
        var i, o = meer(['#6ccadb', '#2f93ba', '#17608f', '#0f4672']) + pfad('M-5 112 C60 102 120 110 190 105 C250 100 290 108 325 103 L325 186 L-5 186 Z', '#c9b27c');
        for (i = 0; i < 9; i++) o += strich('M' + (-10 + (i % 3) * 110) + ' ' + (114 + i * 8) + ' q28 -4 56 0 t56 0', 'rgba(130,100,50,0.22)', 1.5);
        return o + sandkreis(150, 142, 112, 29, 26) + sandfisch(150, 137, 0.5, false, 0) + taucher(222, 62, 1.12) + fisch(40, 46, 17, '#f0c04a', false) + fisch(62, 56, 15, '#f0c04a', false) + fisch(44, 64, 14, '#f0c04a', false);
    };
    R['Taucher am Sandkreis'] = [140, 14, 150];

    // ---------- Das Glühwürmchen (Deutschland) ----------
    var LICHT = '#d9ff6a';
    function kopfschild() {
        return pfad('M-44 0 C-54 3 -56 14 -47 18 C-38 20 -26 15 -23 4 Z', '#2b1d14') + kreis(-42, 9.4, 7, '#f0dcae') + kreis(-42.6, 9.6, 5.6, '#120d0a') + kreis(-44.8, 7.4, 2, '#fff') + pfad('M-52 13 C-55 16 -53 20 -50 19 Z', '#54361e') + strich('M-51 6 C-60 6 -66 0 -70 -10', '#54402f', 1.8) + strich('M-49 3 C-57 -1 -61 -10 -61 -20', '#54402f', 1.8) + kreis(-70, -10, 1.6, '#54402f') + kreis(-61, -20, 1.6, '#54402f') +
            pfad('M-49 1 C-52 -11 -37 -23 -18 -19 C-13 -14 -12 -4 -15 4 C-26 5 -39 5 -49 1 Z', '#d9b57c') + pfad('M-34 -17 C-28 -20 -22 -20 -18 -19 C-13 -14 -12 -4 -15 4 C-22 4.6 -28 5 -33 4 C-27 -2 -28 -10 -34 -17 Z', '#4a3626') + strich('M-47 -1 C-49 -10 -36 -20.6 -21 -17.8', '#f6e6bd', 1.3);
    }
    function kaeferleib(an) {
        var i, o = pfad('M-16 -2 C-10 14 20 20 44 15 C54 12 58 6 56 -1 Z', '#8f6038') + pfad('M-16 3 C-6 16 22 20 44 15 C50 13 54 10 56 6 C40 11 4 12 -16 3 Z', '#c08a54');
        for (i = 0; i < 6; i++) o += strich('M' + (-4 + i * 9) + ' 2 q2 7 ' + (0.4 - i * 0.2) + ' ' + (13.6 - Math.abs(i - 3) * 0.6), '#6b4426', 1);
        return o + (an === 0 ? '' : pfad('M37 1 C40 7 40 12 38 16.6 C46 15.6 58 10 57 0 Z', LICHT) + strich('M47 1 q2 6 -0.4 13', '#a9d63c', 1));
    }
    // sitzender Leuchtkäfer (Männchen), schaut nach links; y = Boden unter den Füßen
    function kaefer(x, y, s, o) {
        o = o || {};
        var h = (o.aus ? '' : glanz(LICHT, 48, 8, o.schein || 42, 0.85)) + strich('M-18 8 L-26 17 L-33 25 L-39 25 M6 12 L4 21 L-2 27 L-7 27 M26 13 L36 20 L36 27 L41 27', '#54361e', 2.6) + kaeferleib(o.aus ? 0 : 1) +
            pfad('M-18 -3 C-12 -23 24 -29 50 -13 C60 -6 63 0 59 4 C40 6 4 6 -16 4 Z', '#3a2a1f') + pfad('M-14 -8 C-4 -21 24 -25 46 -13 C30 -16 6 -15 -14 -8 Z', 'rgba(255,235,200,0.22)') + strich('M-16 3.4 C4 5.4 40 5.4 59 3.4', '#7a5c3c', 1.6) + strich('M-12 -2 C10 -8 36 -8 56 -2', 'rgba(255,235,200,0.16)', 1.2) + kopfschild() + strich('M-24 8 L-34 16 L-42 26 L-48 26 M-2 12 L-8 21 L-14 28 L-20 28 M18 14 L26 21 L24 28 L30 28', '#8f6038', 2.8);
        return '<g transform="translate(' + r1(x) + ' ' + r1(y - 27 * s) + ')' + (o.dreh ? ' rotate(' + o.dreh + ')' : '') + ' scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + h + '</g>';
    }
    // fliegendes Männchen
    function flieger(x, y, s, o) {
        o = o || {};
        var h = glanz(LICHT, 46, 10, o.schein || 40, 0.9) + pfad('M-6 -6 C4 -34 40 -52 66 -44 C64 -26 34 -6 6 0 Z', '#dff0f4', 'opacity="0.55"') + strich('M-2 -6 C14 -22 40 -36 62 -42 M2 -4 C20 -16 40 -24 58 -30', 'rgba(120,150,160,0.6)', 0.9) + pfad('M-14 -8 C-20 -30 -10 -50 6 -60 C16 -44 12 -20 0 -4 Z', '#54402f') + strich('M-22 6 L-30 14 L-26 20 M0 12 L-6 20 L-1 25 M20 14 L18 22 L24 25', '#54361e', 2.4) + kaeferleib(1) + pfad('M-16 -2 C0 -8 40 -8 56 -1 C40 4 4 4 -16 -2 Z', '#5e4630') + pfad('M-16 -6 C-12 -32 6 -48 26 -52 C30 -36 18 -14 0 -2 Z', '#3a2a1f') + strich('M-10 -10 C-4 -28 8 -42 22 -47', 'rgba(255,235,200,0.25)', 1.6) + kopfschild() + pfad('M-4 -4 C12 -30 50 -40 74 -28 C68 -12 36 0 8 2 Z', '#eaf6f8', 'opacity="0.6"') + strich('M2 -4 C22 -16 48 -24 70 -26 M6 -2 C26 -10 46 -14 62 -16', 'rgba(120,150,160,0.6)', 0.9);
        return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (o.dreh ? ' rotate(' + o.dreh + ')' : '') + ' scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + h + '</g>';
    }
    // Weibchen: sieht aus wie ein kleiner Wurm, keine Flügel, das Hinterteil leuchtet; Kopf links
    function weibchen(x, y, s, dreh, flip) {
        var i, h = glanz(LICHT, 50, -6, 50, 0.95) + strich('M-30 8 l-5 8 l-5 1 M-20 10 l-2 9 l-5 1.6 M-10 11 l2 9 l-4 2', '#cbb489', 2.4), kx, ky, w;
        for (i = 9; i >= 0; i--) {
            kx = -28 + i * 8.6; ky = i > 5 ? -(i - 5) * (i - 5) * 0.75 : 0; w = -(i > 5 ? (i - 5) * 9 : 0); var b = 8.4 + Math.sin(i / 9 * 3.1) * 3.2 - (i > 7 ? (i - 7) * 1.6 : 0), hell = i > 6;
            h += oval(kx, ky, 7.2, b, hell ? LICHT : (i < 3 ? '#cf8f82' : '#c3ab84'), w) + oval(kx - 1.1, ky - (hell ? 0 : 0.8), hell ? 5 : 5.7, b - 1.7, hell ? '#efffa8' : (i < 3 ? '#5a4238' : '#54463b'), w) + (hell ? '' : oval(kx - 2, ky - b * 0.42, 3, b * 0.26, 'rgba(255,240,210,0.2)', w));
        }
        h += oval(-44, 8, 7.4, 6, '#2b1d14') + kreis(-46, 9, 4.2, '#f0dcae') + kreis(-46.4, 9.1, 3.3, '#120d0a') + kreis(-47.6, 7.9, 1.2, '#fff') + strich('M-50 7 q-6 -1 -9 -7 M-51 9 q-7 1 -11 -3', '#54402f', 1.3) + pfad('M-52 3 C-55 -9 -44 -15 -34 -11 C-29 -8 -28 4 -31 8 C-38 7 -46 6 -52 3 Z', '#4a3a30') + strich('M-52 3 C-55 -9 -44 -15 -34 -11', '#c3ab84', 1.8);
        return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (dreh ? ' rotate(' + dreh + ')' : '') + ' scale(' + (flip ? -s : s) + ' ' + s + ')">' + h + '</g>';
    }
    function funken(l) { return l.map(function (p) { return glanz(LICHT, p[0], p[1], p[2] * 5, 0.75) + kreis(p[0], p[1], p[2], '#f4ffc0'); }).join(''); }
    var NACHT = ['#17213f', '#223a5a', '#2f5a63', '#3f7466'], NGRAS = ['#1c4a3c', '#235a46', '#173f35', '#2c6a50'];
    function nachtwiese() { return himmel(NACHT) + sterne(34, 9, 70) + mond(272, 32, 13) + tannen(116, 14, 54, '#1f4450', 5) + huegel(114, 5, '#1f4f48', 6) + huegel(130, 4, '#1a443d', 9); }

    S['Glühwürmchen'] = function () {
        return nachtwiese() + gras(0, 320, 186, 60, 62, NGRAS, 6) + funken([[36, 70, 1.8], [70, 96, 1.4], [296, 88, 1.6]]) + pfad('M-10 158 C40 128 150 120 236 134 C280 142 304 156 332 176 C250 176 90 184 -10 158 Z', '#3f8f5c') + pfad('M-10 158 C60 152 200 150 332 176 C250 176 90 184 -10 158 Z', '#2f7349') + strich('M-10 158 C60 150 210 146 330 175', '#6fbf7f', 1.8) + strich('M60 153 L74 136 M104 150 L122 129 M150 149 L170 128 M196 150 L214 132 M240 154 L254 140 M84 153 L92 166 M130 151 L140 170 M180 150 L190 171', 'rgba(150,220,150,0.45)', 1.1) + kaefer(166, 146, 1.7, { schein: 46 });
    };
    R['Glühwürmchen'] = [68, 0, 180];
    // Glühwürmchen und Kerze: kaltes und heißes Licht
    S['Leuchten'] = function () {
        var o = himmel(['#1b2140', '#262c52', '#33365f']) + sterne(18, 4, 60) + '<rect x="0" y="126" width="320" height="60" fill="#6b4a34"/>' + '<rect x="0" y="126" width="320" height="5" fill="#8a6246"/>' + strich('M0 146 h320 M0 164 h320 M70 131 v15 M210 146 v18 M130 164 v18', 'rgba(40,22,10,0.35)', 1.3);
        // Kerze
        o += glanz('#ffb347', 252, 48, 92, 0.75) + oval(252, 150, 38, 8, '#8f8a94') + oval(252, 147, 34, 6.4, '#c9c5cf') + pfad('M236 82 L268 82 L268 146 C262 149 242 149 236 146 Z', '#f6efdc') + pfad('M258 82 L268 82 L268 146 C265 147.6 262 148 258 148 Z', 'rgba(120,90,60,0.18)') + oval(252, 82, 16, 4.4, '#fffaf0') + pfad('M236 84 C236 96 242 98 242 90 C242 86 246 86 246 92 C247 104 252 104 252 90 Z', '#fffaf0') + strich('M252 82 L252 72', '#3a2a1f', 2) + pfad('M252 34 C264 50 266 62 260 70 C256 75 248 75 244 70 C238 62 242 50 252 34 Z', '#ff9d2e') + pfad('M252 48 C259 58 260 64 257 69 C254 72 250 72 247 69 C244 64 246 58 252 48 Z', '#ffe27a') + strich('M230 30 q-5 -7 0 -14 q5 -7 0 -13 M252 22 q-5 -7 0 -14 M274 30 q-5 -7 0 -14 q5 -7 0 -13', '#ffb870', 2, 'opacity="0.7"');
        // Blatt mit Käfer
        o += pfad('M4 156 C30 132 98 126 184 148 C150 170 50 176 4 156 Z', '#3f8f5c') + pfad('M4 156 C50 148 130 142 184 148 C150 170 50 176 4 156 Z', '#2f7349') + strich('M4 156 C60 146 130 142 184 148', '#6fbf7f', 1.6);
        return o + kaefer(92, 148, 1.12, { schein: 38 });
    };
    R['Leuchten'] = [30, 62, 116];
    S['Weibchen im Gras'] = function () {
        return nachtwiese() + gras(0, 320, 186, 70, 76, NGRAS, 12) + strich('M112 190 C100 156 92 132 104 122 C122 110 176 108 214 92 C232 84 246 74 256 62', '#4fa35f', 7) + strich('M110 190 C98 156 90 131 103 120 C121 108 175 106 213 90 C231 82 245 72 255 61', 'rgba(200,255,190,0.35)', 1.6) + strich('M40 190 C40 160 30 130 12 112', '#3f8f55', 5) + strich('M286 190 C284 168 292 146 308 132', '#3f8f55', 5) +
            weibchen(150, 96, 1.62, -16) + flieger(276, 118, 0.52, { schein: 28, dreh: 14 }) + flieger(62, 44, 0.5, { flip: true, schein: 30, dreh: 8 }) + gras(0, 320, 186, 26, 38, ['#123229', '#163b30'], 3);
    };
    R['Weibchen im Gras'] = [80, 28, 132];
    S['Larve und Schnecke'] = function () {
        return dschungel(true) + huegel(120, 6, '#2c5a3c', 6) + huegel(134, 4, '#3a6a40', 9) + '<rect y="146" width="320" height="40" fill="#4a5a34"/>' + huegel(146, 3, '#55683a', 12) + gras(0, 320, 150, 40, 40, ['#3f7a4a', '#356a40', '#4a8a54'], 5) + '<g opacity="0.8">' + farn(8, 150, 70, -62, '#2f6a44') + farn(312, 150, 76, -118, '#2f6a44') + '</g>' + oval(150, 171, 128, 3.2, 'rgba(230,245,240,0.35)') +
            T('n-schnecke', 222, 172, 172, { boden: {} }) + T('n-larve', 66, 172, 104, { flip: true, boden: {} }) + gras(0, 320, 186, 34, 13, ['#2f5c38', '#3a6a40'], 19) + blaetter([[118, 182, 34, -12, '#a0622e'], [250, 184, 30, 188, '#8a5226']]);
    };
    R['Larve und Schnecke'] = [18, 62, 116];
    // Waldrand mit Bach an einem warmen Abend im Juni
    S['Sommernacht'] = function () {
        var i, z = zufall(3), o = himmel(['#1a2446', '#2b4468', '#4a6f7f', '#7f9f8c']) + sterne(40, 12, 80) + mond(60, 34, 14) + tannen(110, 16, 58, '#27505c', 5) + huegel(108, 5, '#2a5a52', 6) + tannen(122, 7, 92, '#17383c', 17) + huegel(122, 4, '#22504a', 9);
        o += pfad('M214 118 C196 126 226 134 196 144 C164 156 214 164 180 186 L262 186 C284 166 236 156 250 146 C268 134 226 128 232 118 Z', '#4f86a6') + strich('M214 130 q8 2 14 0 M214 146 q12 3 24 0 M206 164 q14 4 30 0 M222 176 q12 3 24 0', 'rgba(255,255,255,0.55)', 1.2);
        // Mutter und Kind schauen zu
        var F = '#0f2429';
        o += pfad('M97 163 C96 148 99 138 107 136 C115 138 119 149 118 163 Z', F) + strich('M103 160 L102 173 L98 174 M112 160 L113 173 L117 174', F, 4) + kreis(107.5, 129, 6.4, F) + pfad('M101 130 C98 119 117 119 114 132 L116 141 L110 137 Z', F) + pfad('M123 164 C122 156 125 151 130 150 C136 151 138 156 137 164 Z', F) + strich('M127 162 L126 173 L123 174 M133 162 L134 173 L137 174', F, 3.4) + kreis(130, 144.6, 5, F) + strich('M115 146 L124 157', F, 3.4) + strich('M135 154 L145 146', F, 2.8);
        o += gras(0, 170, 186, 44, 30, ['#17383a', '#1c4440', '#214f48'], 6) + gras(256, 322, 186, 22, 34, ['#17383a', '#1c4440'], 8);
        var l = [[26, 118, 1.6], [48, 98, 1.3], [74, 112, 1.9], [92, 92, 1.3], [138, 108, 2.1], [152, 134, 1.7], [160, 88, 1.4], [184, 106, 1.7], [172, 152, 1.9], [206, 90, 1.3], [244, 104, 2], [266, 126, 1.7], [284, 92, 1.4], [300, 114, 2.1], [292, 146, 1.6], [40, 146, 1.9], [70, 156, 1.6], [226, 74, 1.1]];
        return o + funken(l);
    };
    R['Sommernacht'] = [84, 40, 140];
    S['Garten in der Nacht'] = function () {
        var i, o = himmel(['#17213f', '#243a5c', '#34586c']) + sterne(36, 6, 76) + mond(150, 28, 12) + tannen(106, 13, 40, '#1f4450', 8);
        // Haus mit dunklen Fenstern
        o += pfad('M196 122 L196 70 L306 70 L306 122 Z', '#6d7486') + pfad('M186 72 L250 34 L318 72 Z', '#4a3a48') + '<rect x="282" y="36" width="12" height="22" fill="#5a4a58"/>' + [[208, 82], [240, 82], [282, 82]].map(function (f) { return '<rect x="' + f[0] + '" y="' + f[1] + '" width="16" height="18" rx="1" fill="#1d2740" stroke="#a9afbd" stroke-width="1.6"/>' + strich('M' + (f[0] + 8) + ' ' + f[1] + ' v18 M' + f[0] + ' ' + (f[1] + 9) + ' h16', '#a9afbd', 1); }).join('') + '<rect x="262" y="88" width="14" height="34" fill="#3a2d3a"/>' + kreis(273, 106, 1, '#d9c9a0');
        o += huegel(118, 3, '#21524a', 4);
        for (i = 0; i < 12; i++) o += pfad('M' + (4 + i * 15) + ' 134 L' + (4 + i * 15) + ' 112 L' + (8.5 + i * 15) + ' 107 L' + (13 + i * 15) + ' 112 L' + (13 + i * 15) + ' 134 Z', '#8a8f98');
        o += '<rect x="0" y="117" width="184" height="3.6" fill="#767b86"/><rect x="0" y="127" width="184" height="3.6" fill="#767b86"/>' + huegel(134, 3, '#1f4f42', 9) + gras(0, 214, 186, 66, 66, NGRAS, 12);
        // Haufen aus Laub und Ästen
        o += pfad('M212 178 C216 152 238 138 262 138 C288 138 308 154 314 178 Z', '#5a3a22') + strich('M218 172 L252 140 M306 170 L268 138 M232 176 L282 146', '#3f2917', 3);
        var z = zufall(14); for (i = 0; i < 46; i++) { var a = z() * 3.14, r = Math.sqrt(z()), x = 263 + Math.cos(a) * 46 * r, y = 176 - Math.sin(a) * 36 * r; o += blatt(r1(x), r1(y), r1(9 + z() * 6), Math.round(z() * 360), ['#a0622e', '#b87a38', '#8a5226', '#c08d45', '#7a6a34'][i % 5], 0.34); }
        o += weibchen(58, 128, 0.62, -58) + weibchen(150, 138, 0.6, -40) + funken([[24, 112, 1.6], [104, 118, 1.8], [186, 128, 1.5], [122, 92, 1.2]]) + flieger(104, 82, 0.4, { schein: 30 });
        return o + gras(0, 322, 186, 34, 24, ['#123229', '#163b30'], 3);
    };
    R['Garten in der Nacht'] = [10, 46, 134];

    // ---------- Zugriff für die App ----------
    var NAMEN = Object.keys(S), klein = {};
    NAMEN.forEach(function (n) { klein[n.toLowerCase()] = n; });
    var STATT = { 'Kiwi': 'Kiwi am Tag' };      // kleines Bild aus einer anderen Szene (Nachtbilder sind klein zu dunkel)
    function finde(name) { return klein[String(name || '').trim().toLowerCase()]; }
    LESE_MEISTER.bilder = {
        namen: NAMEN,
        // breites Bild für die Seiten
        szene: function (name) { var n = finde(name); return n ? svg('0 0 ' + W + ' ' + H, S[n]()) : ''; },
        // quadratischer Ausschnitt für Listen (wird rund oder mit Ecken gezeigt)
        rund: function (name) { var n = finde(name); if (!n) return ''; n = STATT[n] || n; var a = R[n] || [70, 0, 180]; return svg(a[0] + ' ' + a[1] + ' ' + a[2] + ' ' + a[2], S[n]()); }
    };
})();
