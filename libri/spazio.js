/* QUANTO SPAZIO C'È (14.02 BETA). Guarda i pixel della pagina attorno al punto toccato e dice dove e quanto grande scrivere.
 * Tutto in unità di pagina (larghezza = 1000). Non cambia l'immagine e non manda niente a nessuno: il conto si fa sul dispositivo.
 *   crea(canvas)          → pagina letta: { corpo } = grandezza del testo stampato
 *   .dove(x, y)           → { tipo:'riga'|'casella'|'libero', x0, x1, base, corpo, passo, centro }
 * RIGA = puntini, trattini o linea su cui scrivere; CASELLA = riquadro chiuso; LIBERO = spazio bianco. */
window.LIBRO_SPAZIO = function (tela) {
  'use strict';
  var W = tela.width, H = tela.height, K = W / 1000, px = tela.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data;
  var CIFRA = .70;                                 // altezza di una cifra rispetto al corpo del carattere a mano
  function luce(i) { return px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11; }
  /* grandezza del testo della pagina: altezza più comune delle lettere (macchie scure isolate) */
  function corpoPagina() {
    var visto = new Uint8Array(W * H), alti = {}, pila = [], tot = 0;
    for (var p = 0; p < W * H; p++) {
      if (visto[p] || luce(p * 4) > 120) continue;
      var x0 = W, x1 = 0, y0 = H, y1 = 0, n = 0; pila.push(p); visto[p] = 1;
      while (pila.length) { var q = pila.pop(), x = q % W, y = (q - x) / W; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x && !visto[q - 1] && luce((q - 1) * 4) <= 120) { visto[q - 1] = 1; pila.push(q - 1); } if (x < W - 1 && !visto[q + 1] && luce((q + 1) * 4) <= 120) { visto[q + 1] = 1; pila.push(q + 1); }
        if (y && !visto[q - W] && luce((q - W) * 4) <= 120) { visto[q - W] = 1; pila.push(q - W); } if (y < H - 1 && !visto[q + W] && luce((q + W) * 4) <= 120) { visto[q + W] = 1; pila.push(q + W); } }
      var a = (y1 - y0 + 1) / K, l = (x1 - x0 + 1) / K;
      if (a >= 6 && a <= 30 && l >= 2 && l <= 32 && n > 12) { var k = Math.round(a * 2) / 2; alti[k] = (alti[k] || 0) + 1; tot++; }
    }
    if (tot < 25) return 0;
    var m = 0, best = 0; Object.keys(alti).forEach(function (k) { k = +k; var s = (alti[k] || 0) + (alti[k - .5] || 0) + (alti[k + .5] || 0); if (s > best) { best = s; m = k; } });
    return m <= 11.5 ? m * 2.2 : m * 1.65;         // altezza della «x» → corpo; nelle pagine piene di numeri l'altezza più comune è quella delle cifre
  }
  var C = Math.max(16, Math.min(40, corpoPagina() || 22));
  function sfondo(X, Y) {                          // il colore più comune attorno al punto
    var c = {}, m = 0, k0 = null, r = Math.round(12 * K);
    for (var y = Math.max(0, Y - r); y < Math.min(H, Y + r); y += 2) for (var x = Math.max(0, X - r * 2); x < Math.min(W, X + r * 2); x += 2) { var i = (y * W + x) * 4, k = (px[i] >> 4) + ',' + (px[i + 1] >> 4) + ',' + (px[i + 2] >> 4); c[k] = c[k] || [0, 0, 0, 0]; var v = c[k]; v[0]++; v[1] += px[i]; v[2] += px[i + 1]; v[3] += px[i + 2]; if (v[0] > m) { m = v[0]; k0 = k; } }
    var b = c[k0] || [1, 255, 255, 255]; return [b[1] / b[0], b[2] / b[0], b[3] / b[0]];
  }
  function dove(ux, uy) {
    var X = Math.max(2, Math.min(W - 3, Math.round(ux * K))), Y = Math.max(2, Math.min(H - 3, Math.round(uy * K))), B = sfondo(X, Y);
    var inch = function (x, y, s) { if (x < 0 || y < 0 || x >= W || y >= H) return true; var i = (y * W + x) * 4; return Math.max(Math.abs(px[i] - B[0]), Math.abs(px[i + 1] - B[1]), Math.abs(px[i + 2] - B[2])) > (s || 34); };
    var pieno = function (x0, x1, y) { var n = 0; for (var x = x0; x <= x1; x++) if (inch(x, y)) n++; return n / (x1 - x0 + 1); };
    /* una riga su cui scrivere alla quota y: tratti e puntini vicini fra loro, sottile (sopra e sotto è vuoto) */
    var salto = Math.round(3.2 * K);
    var riga = function (y) {
      var s = -1, d, lim = Math.round(10 * K); for (d = 0; d <= lim; d++) { if (inch(X + d, y)) { s = X + d; break; } if (inch(X - d, y)) { s = X - d; break; } }
      if (s < 0) return null;
      var a = s, b = s, v = 0; for (var x = s - 1; x >= 0 && v <= salto; x--) { if (inch(x, y)) { a = x; v = 0; } else v++; } v = 0; for (x = s + 1; x < W && v <= salto; x++) { if (inch(x, y)) { b = x; v = 0; } else v++; }
      if (b - a < 11 * K) return null;
      /* spessore: quante righe di pixel attorno sono «piene» come questa */
      var su = y, giu = y, q = pieno(a, b, y); while (y - su < 5 * K && pieno(a, b, su - 1) > q * .45) su--; while (giu - y < 5 * K && pieno(a, b, giu + 1) > q * .45) giu++;
      if (giu - su + 1 > 3.2 * K) return null;
      var t = Math.max(2, Math.round(1.6 * K)), sopra = 0, sotto = 0, z; for (z = 0; z < 3; z++) { sopra = Math.max(sopra, pieno(a, b, su - t - z)); sotto = Math.max(sotto, pieno(a, b, giu + t + z)); }
      if (sopra > .16 || sotto > .16) return null;
      var cambi = 0; for (x = a + 1; x <= b; x++) if (inch(x, y) !== inch(x - 1, y)) cambi++;
      return { a: a, b: b, su: su, giu: giu, punti: cambi / ((b - a) / K) > .16 };
    };
    var cerca = function (da, fino, passo, soloPunti) { for (var y = da; passo > 0 ? y <= fino : y >= fino; y += passo) { if (y < 2 || y > H - 3) return null; var r = riga(y); if (r && (r.punti || !soloPunti)) { var m = r; for (var k = 1; k <= 3; k++) { var o = riga(y + k); if (o && o.punti === r.punti && o.b - o.a > m.b - m.a) m = o; } return m; } } return null; };
    var altezza = function (a, b, y, verso, max) { var n = 0; a += Math.round(K); b -= Math.round(K); while (n < max && y + verso * n > 0 && y + verso * n < H && pieno(a, b, y + verso * n) < .04) n++; return n; };
    var C1 = C * 1.12, stretto = function (c, h) { return Math.max(9, Math.min(c, h)); };
    /* 1. casella chiusa: dal dito si cammina finché si trova un muro sui quattro lati. Se dentro ci sono i puntini, vince la riga (2) */
    var muro = function (vx, vy, max) { var m = Math.round(4 * K); for (var d = 1; d < max; d++) { var x = X + vx * d, y = Y + vy * d, n = 0; for (var k = -m; k <= m; k++) if (inch(vx ? x : x + k, vx ? y + k : y)) n++; if (n > m * 1.5) return d; } return 0; };
    var s = muro(-1, 0, 420 * K), d = muro(1, 0, 420 * K), a = muro(0, -1, 75 * K), b = muro(0, 1, 75 * K);
    if (s && d && a && b) {
      var X0 = X - s, X1 = X + d, Y0 = Y - a, Y1 = Y + b, l = (X1 - X0) / K, h = (Y1 - Y0) / K, bordo = function (vert, p, da, al) { var n = 0; for (var t = da; t <= al; t++) { var ok = false; for (var e = -2; e <= 2; e++) if (vert ? inch(p + e, t) : inch(t, p + e)) ok = true; if (ok) n++; } return n / (al - da + 1); };
      var g = Math.round(3 * K), tolto = l < 40 ? .55 : .8;                     // le caselle piccole possono avere la cima tonda
      if (l >= 11 && h >= 11 && h <= 75 && bordo(true, X0, Y0 + g, Y1 - g) > tolto && bordo(true, X1, Y0 + g, Y1 - g) > tolto && bordo(false, Y0, X0 + g, X1 - g) > tolto && bordo(false, Y1, X0 + g, X1 - g) > .8) {
        var cc = stretto(C1, (h - 3) / .82), sin = X0; for (var xx = X0 + g; xx < X1 - g; xx++) if (pieno2(xx, Y0 + g, Y1 - g) > .05) sin = xx;      // se dentro c'è già qualcosa di stampato
        var vuota = sin === X0;
        for (var yy = Y0 + g; vuota && yy < Y1 - g; yy++) { var rr = riga(yy); if (rr && rr.punti && rr.a > X0 && rr.b < X1) vuota = false; }
        if (vuota) return { tipo: 'casella', x0: X0 / K + 2, x1: X1 / K - 2, max: X1 / K - 2, base: (Y0 + Y1) / 2 / K + cc * CIFRA / 2, corpo: cc, passo: C * 1.3, centro: l < C * 8 };
      }
    }
    function pieno2(x, y0, y1) { var n = 0; for (var y = y0; y <= y1; y++) if (inch(x, y)) n++; return n / (y1 - y0 + 1); }
    /* 2. puntini: quelli sotto il dito, oppure appena sopra se il tocco è un po' basso */
    var giu = cerca(Y, Y + Math.round(C * 1.35 * K), 1, true), su = cerca(Y, Y - Math.round(C * .5 * K), -1, true), r = !giu ? su : !su ? giu : (Y - su.su) * 1.6 < giu.su - Y ? su : giu;
    if (r) {
      var libera = altezza(r.a, r.b, r.su - Math.round(1.5 * K), -1, Math.round(C * 2.2 * K)) / K;
      var dx = r.b; while (dx < W - 1 && dx - r.b < 60 * K) { var c = false; for (var y = r.su - Math.round(C * .55 * K); y < r.su - 2; y += 2) if (inch(dx + 1, y)) { c = true; break; } if (c) break; dx++; }   // fin dove si può arrivare a destra senza toccare niente
      /* righe uguali sotto: quante e quanto distanti, per andare a capo */
      var righe = 1, passo = 0, q = r, sotto;
      while (righe < 12 && (sotto = cerca(q.giu + Math.round(C * .7 * K), q.giu + Math.round(C * 2.4 * K), 1, true)) && Math.abs(sotto.a - r.a) < 12 * K && Math.abs(sotto.b - r.b) < 30 * K && (!passo || Math.abs((sotto.su - q.su) / K - passo) < 2.5)) { if (!passo) passo = (sotto.su - q.su) / K; righe++; q = sotto; }
      var corto = (r.b - r.a) / K < C * 7.5;
      return { tipo: 'riga', x0: r.a / K, x1: r.b / K, max: Math.min(dx / K - 2, r.b / K + (corto ? 6 : 0)), base: r.su / K - .9, corpo: stretto(C1, (libera - .5) / CIFRA), passo: passo || C * 1.3, righe: corto ? 1 : righe, centro: corto };
    }
    /* 3. linea continua appena sotto il dito, senza muri: si scrive appoggiati lì */
    r = cerca(Y, Y + Math.round(C * 1.1 * K), 1, false);
    /* se ai capi della linea sale un muro è il bordo di una tabella, non una riga per scrivere */
    var sale = function (x) { for (var e = -Math.round(2 * K); e <= Math.round(2 * K); e++) { var n = 0, t = Math.round(9 * K); for (var k = 2; k <= t; k++) if (inch(x + e, r.su - k)) n++; if (n > t * .85) return true; } return false; };
    if (r && (r.b - r.a) / K > 45 && !sale(r.a) && !sale(r.b)) { var lb = altezza(r.a, r.b, r.su - Math.round(1.5 * K), -1, Math.round(C * 2 * K)) / K; if (lb > C * .7) return { tipo: 'riga', x0: r.a / K, x1: r.b / K, max: r.b / K, base: r.su / K - .9, corpo: stretto(C1, (lb - .5) / CIFRA), passo: C * 1.3, centro: false }; }
    /* 4. spazio libero: grande come il testo del libro, meno se sopra e sotto è stretto */
    var m = Math.round(5 * K), qa = altezza(X - m, X + m, Y, -1, Math.round(60 * K)) / K, qb = altezza(X - m, X + m, Y, 1, Math.round(60 * K)) / K, hh = qa + qb, co = hh > 8 ? stretto(C1, (hh - 2) / CIFRA) : C1;
    var base = uy + co * CIFRA / 2; if (hh > 8) base = Math.min(Math.max(base, uy - qa + co * CIFRA + 1), Math.max(uy + qb - 1, uy - qa + co * CIFRA + 1));
    return { tipo: 'libero', x0: ux, x1: 990, max: 990, base: base, corpo: co, passo: C * 1.3, centro: false };
  }
  return { corpo: C, dove: dove };
};
