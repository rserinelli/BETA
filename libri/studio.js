/* STUDIARE SUL LIBRO (14.02 BETA, 26 dicembre 2026: è l'unica vista del libro, con segni, strumenti, pagine e stampa insieme). Un foglio trasparente sopra la pagina: evidenziatore, penna, scritte, due gomme.
 * L'immagine del libro non si tocca mai. Si carica solo quando serve (index.html, «studioCarica»).
 * SEGNI: linee e testo in unità di pagina (larghezza = 1000). Ogni segno ha il suo numero «i» e non cambia mai: modificarlo = toglierlo e metterne uno nuovo.
 *   { i, k:'e'|'p' (evidenziatore, penna), c: colore, p:[x,y,x,y,…] } oppure { i, k:'t', c, x, y, s: testo, z: corpo, h: distanza fra le righe }; le linee hanno w = spessore. Senza z, h, w = note della 14.01
 * SALVATAGGIO: subito nel telefono (IndexedDB), poi allo script, che scrive su Firestore. Al server vanno solo le differenze (messi / tolti):
 *   due dispositivi dello stesso bambino si uniscono da soli e una richiesta ripetuta non fa danni.
 * CHI VEDE: solo i genitori di quel bambino. Lo decide lo script (libroSegni_, libroSegniSalva_), non la pagina. */
window.LIBRO_STUDIO = function (P) {
  'use strict';
  var EV = ['#ffe94d', '#a8f0a0', '#ffb9d6', '#a5e0ff'], PE = ['#1a4fc4', '#d02a2a', '#1e8a45', '#222222'];
  var NOMI = { m: 'Sfoglia', e: 'Evidenzia', p: 'Penna', t: 'Scrivi', g: 'Gomma' };
  var ICO = { m: '<path d="M9 13V6a2 2 0 014 0v6-8a2 2 0 014 0v8-6a2 2 0 014 0v10c0 5-3 8-7 8s-6-2-8-5l-3-5c-1-2 1-3 3-2z"/>', e: '<path d="M9 15L18 4l5 4-9 11H9zM9 15l-2 4h7M4 23h18"/>',
    p: '<path d="M5 21l1.500-6L18 3.500l4.500 4.500L11 19.500zM15.500 6l4.500 4.500"/>', t: '<path d="M5 8V5h16v3M13 5v16M9.500 21h7"/>', g: '<path d="M10 21L4 15 15 4l8 8-9 9zM9 10l8 8M8 23h14"/>' };
  var MANO = '"Patrick Hand","Comic Sans MS",cursive', NS = 'http://www.w3.org/2000/svg';
  var mis = document.createElement('canvas').getContext('2d');
  var dist = function (x, y, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var nuovoId = function () { var s = ''; while (s.length < 12) s += Math.random().toString(36).slice(2); return s.slice(0, 12); };
  var punti = function (s) { var o = []; for (var i = 0; i < s.p.length; i += 2) o.push([s.p[i], s.p[i + 1]]); return o; };
  var piatti = function (l) { var o = []; l.forEach(function (q) { o.push(r1(q[0]), r1(q[1])); }); return o; };
  var via = function (p) {
    if (p.length < 2) return 'M' + p[0] + 'l.1 0'; if (p.length < 3) return 'M' + p[0] + 'L' + p[1];
    var d = 'M' + p[0]; for (var i = 1; i < p.length - 1; i++) d += 'Q' + p[i] + ' ' + (p[i][0] + p[i + 1][0]) / 2 + ',' + (p[i][1] + p[i + 1][1]) / 2;
    return d + 'L' + p[p.length - 1];
  };
  var spesso = function (s) { return s.w || (s.k === 'e' ? 38 : 6); };
  var font = function (z) { mis.font = (z || 40) + 'px ' + MANO; };
  /* distanza dalla cima della riga alla linea di base */
  var sbalzo = function (z, h) { font(100); var m = mis.measureText('Ag'), a = (m.fontBoundingBoxAscent || 101) / 100, b = (m.fontBoundingBoxDescent || 34) / 100; return (h - (a + b) * z) / 2 + a * z; };
  var base = function (s) { return s.y + sbalzo(s.z || 40, s.h || 44); };
  var largo = function (t, z) { font(z); return Math.max((z || 40) * .3, Math.max.apply(null, t.split('\n').map(function (r) { return mis.measureText(r).width; }))); };

  /* ---------- memoria del telefono ---------- */
  var DB = null, NOME_DB = (P.prova ? 'beta_' : '') + 'app4a_segni';
  function apriDb() {
    if (!DB) DB = new Promise(function (ok, no) { var r = indexedDB.open(NOME_DB, 1); r.onupgradeneeded = function () { r.result.createObjectStore('s'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = r.onblocked = function () { no(r.error); }; });
    return DB;
  }
  function tieni(chiave, valore) {
    return apriDb().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction('s', 'readwrite'); t.objectStore('s').put(valore, chiave); t.oncomplete = function () { ok(true); }; t.onerror = t.onabort = function () { no(t.error); }; }); }).catch(function () { return false; });
  }
  function tutti(inizio) {
    return apriDb().then(function (d) { return new Promise(function (ok, no) { var o = {}, r = d.transaction('s').objectStore('s').openCursor(IDBKeyRange.bound(inizio, inizio + '\uffff'));
      r.onsuccess = function () { var c = r.result; if (!c) return ok(o); o[String(c.key).slice(inizio.length)] = c.value; c.continue(); }; r.onerror = function () { no(r.error); }; }); }).catch(function () { return {}; });
  }
  /** Chi esce dall'app non lascia i segni sul dispositivo, tranne quelli non ancora arrivati online. */
  function dimentica() {
    Object.keys(QUADERNI).forEach(function (k) { clearTimeout(QUADERNI[k].timer); }); QUADERNI = {};
    try { localStorage.removeItem(K_BIMBI); } catch (e) {}
    return apriDb().then(function (d) { return new Promise(function (ok) { var t = d.transaction('s', 'readwrite'), r = t.objectStore('s').openCursor(); r.onsuccess = function () { var c = r.result; if (!c) return; var x = differenza(c.value.base, c.value.ora); if (!x.metti.length && !x.togli.length) c.delete(); c.continue(); }; t.oncomplete = ok; t.onerror = ok; }); }).catch(function () {});
  }
  var K_BIMBI = (P.prova ? 'beta_' : '') + 'app4a_segni_bimbi';
  function bimbiNoti() { try { var x = JSON.parse(localStorage.getItem(K_BIMBI) || '{}'); return x.u === P.utente() ? x : null; } catch (e) { return null; } }
  function ricordaBimbi(l, scelto) { try { localStorage.setItem(K_BIMBI, JSON.stringify({ u: P.utente(), l: l, scelto: scelto })); } catch (e) {} }

  /* ---------- quaderno = i segni di un bambino su un libro ---------- */
  var QUADERNI = {};
  function differenza(a, b) {
    var A = {}, B = {}; a.forEach(function (s) { A[s.i] = 1; }); b.forEach(function (s) { B[s.i] = 1; });
    return { metti: b.filter(function (s) { return !A[s.i]; }), togli: a.filter(function (s) { return !B[s.i]; }).map(function (s) { return s.i; }) };
  }
  function applica(l, d) { var T = {}, C = {}; d.togli.forEach(function (i) { T[i] = 1; }); l = l.filter(function (s) { C[s.i] = 1; return !T[s.i]; }); return l.concat(d.metti.filter(function (s) { return !C[s.i]; })); }
  function quaderno(bimbo, libro) {
    var k = bimbo + '|' + libro + '|';
    if (QUADERNI[k]) return QUADERNI[k];
    var Q = QUADERNI[k] = { bimbo: bimbo, libro: libro, pg: {}, st: {}, stato: 'ok', ascolta: null, timer: null, attesa: 0, letto: 0 };
    var dico = function (n) { if (Q.ascolta) Q.ascolta(n); };
    Q.pronto = tutti(k).then(function (o) { Object.keys(o).forEach(function (n) { if (!Q.pg[n]) Q.pg[n] = o[n]; }); });
    Q.pagina = function (n) { return Q.pg[n] || (Q.pg[n] = { v: 0, base: [], ora: [] }); };
    Q.storia = function (n) { return Q.st[n] || (Q.st[n] = { u: [], r: [] }); };
    Q.salvaQui = function (n) { var p = Q.pg[n]; return tieni(k + n, { v: p.v, base: p.base, ora: p.ora }); };
    Q.daMandare = function () { return Object.keys(Q.pg).filter(function (n) { var d = differenza(Q.pg[n].base, Q.pg[n].ora); return d.metti.length || d.togli.length; }); };
    Q.cambia = function (n, l) {
      Q.pagina(n).ora = l; Q.stato = 'salvo'; Q.salvaQui(n); dico(n);
      if (!Q.primo) Q.primo = Date.now();
      clearTimeout(Q.timer); Q.timer = setTimeout(Q.manda, Math.max(200, Math.min(4000, 20000 - (Date.now() - Q.primo))));
    };
    /* arriva la pagina dal server: sotto quella, sopra ciò che qui non è ancora partito */
    Q.arriva = function (n, v, s, partiti) {
      var p = Q.pagina(n), d = differenza(partiti || p.base, p.ora), prima = p.ora;
      p.v = v; p.base = s || partiti || p.base; p.ora = applica(p.base, d);
      var x = differenza(prima, p.ora);
      if (x.metti.length || x.togli.length) { Q.st[n] = null; dico(n); }
      Q.salvaQui(n);
    };
    Q.fermo = function (f) { if (Q.occupato && Q.occupato()) Q.coda.push(f); else f(); };          // mai cambiare i segni sotto le dita
    Q.coda = [];
    Q.sfoga = function () { var c = Q.coda; Q.coda = []; c.forEach(function (f) { f(); }); };
    Q.manda = function () {
      clearTimeout(Q.timer);
      if (Q.inVolo) { Q.ancora = true; return Q.inVolo; }
      var peso = 0, corpo = [], partiti = {};
      Q.daMandare().some(function (n) {
        var p = Q.pg[n], d = differenza(p.base, p.ora); peso += JSON.stringify(d).length;
        if (corpo.length && (peso > 400000 || corpo.length >= 8)) { Q.ancora = true; return true; }
        partiti[n] = p.ora; corpo.push({ n: +n, v: p.v, metti: d.metti, togli: d.togli }); return false;
      });
      if (!corpo.length) { Q.primo = 0; Q.stato = 'ok'; dico(); return Promise.resolve(true); }
      Q.stato = 'salvo'; Q.primo = 0; dico();
      Q.inVolo = P.chiama('libroSegniSalva', { libro: libro, bimbo: bimbo, pagine: corpo }).then(function (r) {
        return new Promise(function (ok) { Q.fermo(function () {
          Object.keys(r.pagine || {}).forEach(function (n) { Q.arriva(n, r.pagine[n].v, r.pagine[n].s, partiti[n]); });
          ok(true); }); });
      }).then(function () { Q.attesa = 0; return true; }, function (e) {
        Q.stato = e && (e.codice === 'DATI' || e.codice === 'NEGATO') ? 'no' : 'qui';
        if (e && e.codice === 'DATI') P.toast(e.message);
        Q.attesa = Math.min(60000, (Q.attesa || 7500) * 2); return false;
      }).then(function (bene) {
        Q.inVolo = null; var resta = Q.daMandare().length;
        if (bene && !resta) Q.stato = 'ok';
        if (bene ? resta : Q.stato === 'qui') Q.timer = setTimeout(Q.manda, bene ? (Q.ancora ? 50 : 3000) : Q.attesa);
        Q.ancora = false; dico(); return bene;
      });
      return Q.inVolo;
    };
    Q.leggi = function () {
      if (Q.leggo) return Q.leggo;
      var giro = function (volte) {
        var ho = {}; Object.keys(Q.pg).forEach(function (n) { if (Q.pg[n].v) ho[n] = Q.pg[n].v; });
        return P.chiama('libroSegni', { libro: libro, bimbo: bimbo, ho: ho }).then(function (r) {
          return new Promise(function (ok) { Q.fermo(function () {
            Object.keys(r.pagine || {}).forEach(function (n) { if (r.pagine[n].v > Q.pagina(n).v) Q.arriva(n, r.pagine[n].v, r.pagine[n].s); }); ok(); }); })
            .then(function () { return r.altre && volte < 12 ? giro(volte + 1) : r; });
        });
      };
      Q.leggo = Q.pronto.then(function () { return giro(0); }).then(function (r) { Q.leggo = null; Q.letto = Date.now(); if (Q.stato === 'qui') Q.manda(); return r; }, function (e) { Q.leggo = null; throw e; });
      return Q.leggo;
    };
    return Q;
  }
  function bimbi(libro) {                          // l'elenco dei propri bambini, dallo script; senza rete quello ricordato
    return P.chiama('libroSegni', { libro: libro, soloBimbi: true }).then(function (r) { var x = bimbiNoti(), s = x && r.bimbi.some(function (b) { return b.id === x.scelto; }) ? x.scelto : (r.bimbi[0] || {}).id; ricordaBimbi(r.bimbi, s); return { l: r.bimbi, scelto: s }; });
  }

  /* ---------- la finestra ---------- */
  /* colore personalizzato, uno per strumento, ricordato sul dispositivo. Per l'evidenziatore si schiarisce da solo: sotto si deve sempre leggere */
  var K_COLORI = (P.prova ? 'beta_' : '') + 'app4a_colori', MIO = {};
  try { var mc = JSON.parse(localStorage.getItem(K_COLORI) || '{}'); ['e', 'p', 't'].forEach(function (k) { if (/^#[0-9a-f]{6}$/.test(mc[k])) MIO[k] = mc[k]; }); } catch (e) {}
  var chiaro = function (h) {
    var v = [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }), l = (v[0] * .3 + v[1] * .59 + v[2] * .11), k = l < 185 ? (185 - l) / (255 - l) : 0;
    return '#' + v.map(function (x) { return ('0' + Math.round(x + (255 - x) * k).toString(16)).slice(-2); }).join('');
  };
  var ULTIMO = { col: { e: 0, p: 0, t: 0 }, dr: { e: true, p: false }, grossa: false };
  var APERTA = null;
  function apri(l, n, quandoChiude) {
    if (APERTA) { APERTA.vai(l, n); return; }
    var att = 'm', col = ULTIMO.col, dr = ULTIMO.dr, penna = false, nasc = false, Q = null, elenco = null, chiuso = false, H = 1400, larga = 0;
    var svg = function (d) { return '<svg class="i" viewBox="0 0 26 26" aria-hidden="true">' + d + '</svg>'; };
    var box = P.el('div', { classe: 'st-studio' + (P.prova ? ' st-prova' : ''), role: 'dialog', 'aria-label': 'Studia sul libro ' + l.nome });
    box.innerHTML = '<header><button type="button" class="st-x" aria-label="Chiudi">' + svg('<path d="M6 6l14 14M20 6L6 20"/>') + '</button><h2><span class="st-tit"></span><small><span class="st-chi"></span><span class="st-stato"></span></small></h2>' +
      '<div class="st-giro"><button type="button" class="st-prima" aria-label="Pagina prima">' + svg('<path d="M16 5l-7 8 7 8"/>') + '</button><button type="button" class="st-num"></button><button type="button" class="st-dopo" aria-label="Pagina dopo">' + svg('<path d="M10 5l7 8-7 8"/>') + '</button></div>' +
      '<button type="button" class="st-stampa" aria-label="Stampa la pagina">' + svg('<path d="M7 10V4h12v6M7 19H4v-8a1.500 1.500 0 011.500-1.500h15A1.500 1.500 0 0122 11v8h-3M7 16h12v7H7z"/>') + '</button><button type="button" class="st-cambia" hidden aria-haspopup="true"></button><div class="st-menu" hidden></div></header>' +
      '<div class="st-campo"><div class="st-lato"><button type="button" class="st-occhio" aria-pressed="false" aria-label="Nascondi le mie annotazioni">' + svg('<path d="M2 13s4-7 11-7 11 7 11 7-4 7-11 7S2 13 2 13z"/><circle cx="13" cy="13" r="3.2"/><path class="st-barra" d="M4 23L22 3" visibility="hidden"/>') + '</button>' +
      '<button type="button" class="st-zoom st-piu" aria-label="Ingrandisci">' + svg('<path d="M13 5v16M5 13h16"/>') + '</button><button type="button" class="st-zoom st-meno" aria-label="Rimpicciolisci">' + svg('<path d="M5 13h16"/>') + '</button>' +
      '<button type="button" class="st-intera" aria-label="Pagina intera">' + svg('<path d="M4 9V4h5M17 4h5v5M22 17v5h-5M9 22H4v-5"/>') + '</button></div><div class="st-avviso" hidden></div><div class="st-misura" hidden><button type="button" data-m=".9" aria-label="Più piccolo">A</button><button type="button" data-m="1.11" aria-label="Più grande">A</button></div>' +
      '<div class="st-foglio"><img alt="" draggable="false"><svg class="st-evid"></svg><svg class="st-penne"></svg><div class="st-scritte"></div><div class="st-cerchio" hidden></div></div></div>' +
      '<footer><div class="st-opz"><div class="st-colori"></div><button type="button" class="st-dritta" aria-label="Riga dritta">' + svg('<path d="M3 18L18 3l5 5L8 23zM7 14l3 3M11 10l2 2M15 6l3 3"/>') + '</button><div class="st-libro"><button type="button" class="gom st-vaia">Vai a pagina</button><button type="button" class="gom st-wa">Manda su WhatsApp</button></div><span class="st-sp"></span>' +
      '<button type="button" class="st-ann" aria-label="Annulla">' + svg('<path d="M9 5L4 10l5 5M4 10h11a6 6 0 010 12h-4"/>') + '</button><button type="button" class="st-rif" aria-label="Rifai">' + svg('<path d="M17 5l5 5-5 5M22 10H11a6 6 0 000 12h4"/>') + '</button>' +
      '<button type="button" class="st-capo" aria-label="Ricomincia la pagina">' + svg('<path d="M4 7h18M10 7V4h6v3M6 7l1.500 15h11L20 7M11 12v6M15 12v6"/>') + '</button></div><div class="st-att"></div></footer>';
    var $ = function (c) { return box.querySelector('.st-' + c); }, F = $('campo'), foglio = $('foglio'), img = foglio.querySelector('img');
    try { img.referrerPolicy = 'no-referrer'; } catch (e) {}
    $('tit').textContent = l.nome;
    var tinta = function (k) { return col[k] === 4 && MIO[k] ? (k === 'e' ? chiaro(MIO[k]) : MIO[k]) : (k === 'e' ? EV : PE)[col[k] === 4 ? 0 : col[k]]; };
    var pronta = function () { return !!Q && !chiuso; };
    var segni = function () { return Q ? Q.pagina(n).ora : []; }, storia = function () { return Q ? Q.storia(n) : { u: [], r: [] }; };
    var metti = function (nl) { if (!Q) return; var s = storia(); s.u.push(segni()); if (s.u.length > 80) s.u.shift(); s.r = []; Q.cambia(n, nl); disegna(); };
    /* disegno */
    var linea = function (s, pp) { var e = document.createElementNS(NS, 'path'); e.setAttribute('d', via(pp || punti(s))); e.setAttribute('stroke', s.c); e.setAttribute('stroke-width', spesso(s)); return e; };
    var ed = null, g = null, dita = new Map(), mangia = false, daAprire = null, tocco = 0, legge = false;
    var riempi = function (nodo, l) { nodo.textContent = ''; l.forEach(function (x) { nodo.appendChild(x); }); };
    var disegna = function (l) {
      l = l || segni();
      riempi($('evid'), l.filter(function (s) { return s.k === 'e'; }).map(function (s) { return linea(s); }));
      riempi($('penne'), l.filter(function (s) { return s.k === 'p'; }).map(function (s) { return linea(s); }));
      riempi($('scritte'), l.filter(function (s) { return s.k === 't' && !(ed && ed.v && ed.v.i === s.i); }).map(function (s) {
        var e = document.createElement('div');
        if (s.via) Array.from(s.s).forEach(function (h, i) { var b = document.createElement('span'); b.textContent = h; if (s.via.has(i)) b.style.opacity = 0; e.appendChild(b); }); else e.textContent = s.s;
        e.style.left = s.x + 'px'; e.style.top = s.y + 'px'; e.style.color = s.c; e.style.fontSize = (s.z || 40) + 'px'; e.style.lineHeight = (s.h || 44) + 'px'; return e; }));
      comandi();
    };
    var STATI = { ok: '✓ Salvato', salvo: 'Salvo…', qui: '✓ Salvato qui, aspetto internet', no: 'Non salvato' };
    var comandi = function () {
      var s = storia(), i = l.pagine.indexOf(n);
      $('ann').disabled = !s.u.length; $('rif').disabled = !s.r.length; $('capo').disabled = !segni().length;
      $('prima').disabled = i <= 0; $('dopo').disabled = i >= l.pagine.length - 1; $('num').textContent = P.etPag(n);
      $('stato').textContent = Q ? STATI[Q.stato] : legge ? (P.guarda && P.guarda() ? 'Le annotazioni sono private' : '') : 'Un attimo…';
      var b = Q && (elenco || []).filter(function (x) { return x.id === Q.bimbo; })[0];
      $('chi').textContent = b ? b.nome + ' · ' : '';
      $('cambia').hidden = !(elenco && elenco.length > 1); if (b) $('cambia').textContent = b.nome.charAt(0);
      $('att').classList.toggle('st-spento', !Q);
    };
    /* un gommino vero, visto di sbieco: punta rosa, fascia chiara, corpo azzurro; cambia solo lo spessore */
    var gommino = function (w) { var x = 22 - w / 2; return '<svg viewBox="0 0 44 44" aria-hidden="true"><g transform="rotate(38 22 22)" stroke="#22324a" stroke-width="1.6" stroke-linejoin="round"><rect x="' + x + '" y="6" width="' + w + '" height="32" rx="' + Math.min(4, w / 2.6) + '" fill="#5aa9e6"/><path d="M' + x + ' 25h' + w + 'v9.500a' + Math.min(4, w / 2.6) + ' 3.500 0 01-' + Math.min(4, w / 2.6) + ' 3.500h-' + (w - 2 * Math.min(4, w / 2.6)) + 'a' + Math.min(4, w / 2.6) + ' 3.500 0 01-' + Math.min(4, w / 2.6) + '-3.500z" fill="#f58ea8"/><path d="M' + x + ' 21.500h' + w + 'v4h-' + w + 'z" fill="#fff"/></g></svg>'; };
    var strumenti = function () {
      $('att').innerHTML = Object.keys(NOMI).map(function (k) { return '<button type="button" data-a="' + k + '" class="' + (k === att ? 'si' : '') + '" aria-pressed="' + (k === att) + '">' + svg(ICO[k]) + NOMI[k] + '</button>'; }).join('');
      var L = att === 'e' ? EV : att === 'p' || att === 't' ? PE : [], N = att === 'e' ? ['Giallo', 'Verde', 'Rosa', 'Azzurro'] : ['Blu', 'Rosso', 'Verde', 'Nero'];
      $('colori').innerHTML = att === 'g' ? [['sottile', 7], ['grossa', 17]].map(function (t, i) { var si = ULTIMO.grossa === !!i; return '<button type="button" class="st-gommino' + (si ? ' si' : '') + '" data-g="' + i + '" aria-label="Gomma ' + t[0] + '" aria-pressed="' + si + '">' + gommino(t[1]) + '</button>'; }).join('')
        : L.map(function (c, i) { return '<button type="button" data-c="' + i + '" class="' + (i === col[att] ? 'si' : '') + '" aria-label="' + N[i] + '" aria-pressed="' + (i === col[att]) + '"><i style="background:' + c + '"></i></button>'; }).join('') +
          (L.length ? '<label class="st-mio' + (col[att] === 4 ? ' si' : '') + '"><i><b' + (MIO[att] ? ' style="background:' + (att === 'e' ? chiaro(MIO[att]) : MIO[att]) + '"' : '') + '>' + (MIO[att] ? '' : '+') + '</b></i><input type="color" aria-label="Scegli un altro colore" value="' + (MIO[att] || (att === 'e' ? '#ffb86b' : '#8a3ffc')) + '"></label>' : '');
      $('libro').hidden = att !== 'm'; ['ann', 'rif', 'capo'].forEach(function (k) { $(k).hidden = att === 'm'; });
      $('dritta').hidden = !(att in dr); $('dritta').setAttribute('aria-pressed', !!dr[att]);
      F.style.cursor = { m: 'grab', t: 'text' }[att] || 'crosshair';
    };
    var mostra = function (x) { nasc = x; foglio.classList.toggle('nasc', x); $('occhio').setAttribute('aria-pressed', x); box.querySelector('.st-barra').setAttribute('visibility', x ? 'visible' : 'hidden'); };
    /* zoom e spostamento */
    var z = 1, ox = 0, oy = 0, zmin = 1, tNitida = null;
    var lim = function () {
      var w = F.clientWidth, h = F.clientHeight, W = 1000 * z, A = H * z, m = 12;
      ox = W + 2 * m <= w ? (w - W) / 2 : Math.min(m, Math.max(w - W - m, ox)); oy = A + 2 * m <= h ? (h - A) / 2 : Math.min(m, Math.max(h - A - m, oy)); posa();
    };
    var posa = function () { foglio.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + z + ')'; clearTimeout(tNitida); tNitida = setTimeout(nitida, 350); };
    var zoom = function (k, x, y) { if (x === undefined) { x = F.clientWidth / 2; y = F.clientHeight / 2; } k = Math.min(4, Math.max(zmin, k)); ox = x - (x - ox) * k / z; oy = y - (y - oy) * k / z; z = k; lim(); };
    var adatta = function (tutta) { var w = F.clientWidth - 24, h = F.clientHeight - 24; if (w < 50 || h < 50) return; zmin = Math.min(w / 1000, h / H); z = tutta === true ? zmin : Math.max(zmin, Math.min(w, 760) / 1000); ox = (F.clientWidth - 1000 * z) / 2; oy = 12; lim(); };
    /* immagine: prima quella da sfogliare, ingrandendo quella nitida */
    var misura = function () { if (!img.naturalWidth) return; var a = Math.round(1000 * img.naturalHeight / img.naturalWidth); if (a !== H) { H = a; foglio.style.height = H + 'px'; ['evid', 'penne'].forEach(function (k) { $(k).setAttribute('viewBox', '0 0 1000 ' + H); $(k).style.height = H + 'px'; }); adatta(); } };
    img.addEventListener('load', misura);
    var figura = function () {
      var chiesta = n; larga = 0; img.removeAttribute('src'); $('avviso').hidden = false; $('avviso').textContent = 'Arriva la pagina…';
      P.immagine(l.id, n, 0).then(function (x) { if (chiuso || chiesta !== n) return; if (larga < 2400) img.src = x.url; larga = Math.max(larga, x.w || 800); $('avviso').hidden = true; nitida(); setTimeout(function () { if (!chiuso && chiesta === n) leggiPagina(); }, 300); }, function () { if (!chiuso && chiesta === n) $('avviso').textContent = 'Pagina non arrivata: controlla internet e riaprila.'; });
      var i = l.pagine.indexOf(n); [l.pagine[i + 1], l.pagine[i - 1], l.pagine[i + 2], l.pagine[i + 3]].forEach(function (p) { if (p !== undefined) P.immagine(l.id, p, 0).catch(function () {}); });
    };
    var nitida = function () {
      if (chiuso || !larga || larga >= 2400 || 1000 * z * Math.min(window.devicePixelRatio || 1, 3) < larga * 1.15) return;
      var chiesta = n; larga = 2400; P.immagine(l.id, n, 2400).then(function (x) { if (!chiuso && chiesta === n) img.src = x.url; }).catch(function () {});
    };
    /* scritte: la grandezza la sceglie lo spazio che c'è (spazio.js); A− e A+ la correggono */
    var occhi = null, occhiDi = null;               // la pagina «letta» e il suo numero
    var leggiPagina = function () {
      if (occhiDi === n) return; occhiDi = n; occhi = null; var chiesta = n;
      P.leggibile(l.id, n).then(function (c) { if (!chiuso && chiesta === n) { occhi = window.LIBRO_SPAZIO(c); if (ed && !ed.v && !ed.el.value) { ed.campo = campoIn(ed.tx, ed.ty); componi(); } } }).catch(function () { if (chiesta === n) occhiDi = null; });
    };
    var corpoBase = function () { return occhi ? occhi.corpo : 22; };
    var campoIn = function (x, y) {
      var d = occhi ? occhi.dove(x, y) : { tipo: 'libero', x0: x, x1: 990, max: 990, base: y + 8, corpo: 24, passo: 29, centro: false };
      if (d.tipo === 'libero') return d;
      segni().forEach(function (s) {                 // sulla stessa riga c'è già qualcosa: si scrive dopo
        if (s.k !== 't' || (ed && ed.v && ed.v.i === s.i)) return; var b = base(s), fine = s.x + largo(s.s, s.z);
        if (Math.abs(b - d.base) < 6 && fine > d.x0 && s.x < d.max) { d.centro = false; if (x > s.x) d.x0 = Math.max(d.x0, fine - 4); else d.max = Math.min(d.max, s.x - 3); }
      });
      if (d.max - d.x0 < 8) d.max = d.x0 + 60;
      return d;
    };
    var componi = function () {                      // grandezza e posto mentre si scrive: più si scrive, più si stringe, ma resta leggibile
      if (!ed) return; var d = ed.campo, corpo = ed.mano ? ed.z : d.corpo, spazio = d.max - d.x0 - 2;
      if (d.righe > 1) {                             // riga piena e ce n'è un'altra sotto: a capo all'ultimo spazio (lo spazio diventa «a capo», il cursore non si sposta)
        var rr = ed.el.value.split('\n'), cambiato = false;
        for (var i = 0; i < rr.length && rr.length < d.righe; i++) if (largo(rr[i], corpo) > spazio) { var k = rr[i].length; while ((k = rr[i].lastIndexOf(' ', k - 1)) > 0 && largo(rr[i].slice(0, k), corpo) > spazio); if (k > 0) { rr.splice(i, 1, rr[i].slice(0, k), rr[i].slice(k + 1)); cambiato = true; } }
        if (cambiato) { var c0 = ed.el.selectionStart; ed.el.value = rr.join('\n'); ed.el.setSelectionRange(c0, c0); }
      }
      var t = ed.el.value, w1 = largo(t || '0', 100) / 100, posto = d.max - d.x0 - (d.centro ? 0 : 2);
      if (!ed.mano) ed.z = Math.max(Math.min(d.corpo, 9), d.corpo * .62, Math.min(d.corpo, posto / w1));
      ed.z = r1(ed.z); ed.h = r1(Math.max(d.passo, ed.z * 1.1)); var w = w1 * ed.z;
      ed.x = d.centro ? (d.x0 + d.x1) / 2 - w / 2 : d.x0 + (d.tipo === 'libero' ? 0 : 2); ed.x = r1(Math.max(2, Math.min(ed.x, 998 - Math.min(w, 990)))); ed.y = r1(d.base - sbalzo(ed.z, ed.h));
      var e = ed.el.style; e.left = ed.x + 'px'; e.top = ed.y + 'px'; e.fontSize = ed.z * 2 + 'px'; e.lineHeight = ed.h * 2 + 'px'; e.width = (w + ed.z * .5) * 2 + 'px'; e.height = ed.h * 2 * t.split('\n').length + 'px';
      var pp = t.slice(0, ed.el.selectionStart || 0).split('\n').pop(), sx = ox + (ed.x + (pp ? largo(pp, ed.z) : 0)) * z, fw = F.clientWidth;      // il cursore resta sempre in vista
      if (document.activeElement === ed.el && (sx < 16 || sx > fw - 24)) { ox += sx < 16 ? 60 - sx : fw * .6 - sx; posa(); }
      misure();
    };
    var misure = function () { var m = $('misura'); m.hidden = !ed; if (!ed) return; var y = oy + ed.y * z - 54, x = ox + ed.x * z; if (y < 6) y = oy + (ed.y + ed.h * ed.el.value.split('\n').length) * z + 10; m.style.left = Math.max(6, Math.min(F.clientWidth - 106, x)) + 'px'; m.style.top = y + 'px'; };
    var chiudiT = function () {
      if (!ed) return; var e = ed, s = e.el.value.replace(/\s+$/, ''); ed = null; e.el.remove(); misure();
      var nl = e.v ? segni().filter(function (q) { return q.i !== e.v.i; }) : segni();
      if (s.trim() && !(e.v && e.v.s === s && e.v.c === e.c && (e.v.z || 40) === e.z)) metti(nl.concat([{ i: nuovoId(), k: 't', c: e.c, x: e.x, y: e.y, s: s.slice(0, 600), z: e.z, h: e.h }])); else if (!s.trim() && e.v) metti(nl); else disegna();
      try { window.scrollTo(0, 0); } catch (_) {} lim();
    };
    var inVista = function () { if (!ed) return; var h = window.visualViewport ? window.visualViewport.height - F.getBoundingClientRect().top : F.clientHeight, y = oy + (ed.y + ed.h) * z; if (h > 60 && y > h - 20) { oy -= y - h * .45; posa(); } misure(); };
    var apriT = function (x, y, v) {
      var c = v ? v.c : tinta('t'), e = document.createElement('textarea'); e.className = 'st-scrivo'; e.setAttribute('aria-label', 'Scrivi qui'); e.setAttribute('autocapitalize', 'off'); e.setAttribute('autocorrect', 'off'); e.setAttribute('autocomplete', 'off'); e.spellcheck = false; e.maxLength = 600;
      e.value = v ? v.s : ''; ed = { el: e, v: v, c: c, tx: x, ty: y };
      if (v) {                                       // si riapre dov'era, grande com'era
        var w = largo(v.s, v.z), d = campoIn(v.x + w / 2, base(v) - 3), stessa = Math.abs(d.base - base(v)) < 4;
        ed.z = v.z || 40; ed.mano = true;
        ed.campo = stessa && d.tipo !== 'libero' && Math.abs((d.centro ? (d.x0 + d.x1) / 2 : d.x0 + 2 + w / 2) - v.x - w / 2) < 3 ? d : { tipo: 'libero', x0: v.x, x1: 990, max: 990, base: base(v), corpo: ed.z, passo: v.h || 44, centro: false };
      } else ed.campo = campoIn(x, y);
      e.style.color = c; componi(); e.oninput = componi; e.onblur = function () { if (ed && ed.el === e) chiudiT(); };
      e.onkeydown = function (k) { if (k.key === 'Escape') chiudiT(); k.stopPropagation(); };
      foglio.appendChild(e); disegna(); e.focus({ preventScroll: true }); setTimeout(inVista, 400);
    };
    var piu = function (k) { if (!ed) return; ed.z = Math.max(8, Math.min(80, ed.z * k)); ed.mano = true; componi(); };
    var riquadro = function (s) { var m = Math.max(3, Math.min(5.5, 9 / z)); return [s.x - m, s.y - 2, s.x + largo(s.s, s.z) + m, s.y + (s.h || 44) * s.s.split('\n').length + 2]; };
    var dentro = function (s, x, y) { var r = riquadro(s); return x > r[0] && x < r[2] && y > r[1] && y < r[3]; };
    var toccaT = function (x, y) { return segni().filter(function (s) { return s.k === 't' && dentro(s, x, y); }).pop(); };
    /* due gommini, sottile e grosso: tolgono solo i punti toccati (la linea si divide) e le lettere toccate */
    var RG = function () { return ULTIMO.grossa ? Math.max(15, 17 / z) : Math.max(4, 5 / z); };
    var fitti = function (p) {
      var o = [p[0]], L = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }, seg = function (f, len) { var k = Math.max(1, Math.ceil(len / 5)); for (var i = 1; i <= k; i++) o.push(f(i / k)); };
      var retta = function (a, b) { seg(function (t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }, L(a, b)); };
      if (p.length === 2) retta(p[0], p[1]);
      else if (p.length > 2) {
        var a = p[0];
        for (var i = 1; i < p.length - 1; i++) (function (a0, q, b) { seg(function (t) { return [0, 1].map(function (k) { return (1 - t) * (1 - t) * a0[k] + 2 * t * (1 - t) * q[k] + t * t * b[k]; }); }, L(a0, q) + L(q, b)); a = b; })(a, p[i], [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]);
        retta(a, p[p.length - 1]);
      }
      return o;
    };
    var taglia = function (s, a, b) {
      var R = RG() + spesso(s) / 2, p = punti(s), f = p.length < 2 ? p : fitti(p), toc = false, run = [], out = [];
      var fine = function () { if (run.length > 1) out.push({ i: nuovoId(), k: s.k, c: s.c, w: spesso(s), p: piatti(p.length === 2 ? [run[0], run[run.length - 1]] : run) }); run = []; };
      if (s.k === 'e' && !f.some(function (q) { return dist(q[0], q[1], a, b) < Math.max(spesso(s) * .4, Math.min(RG(), spesso(s) * .65)); })) return null;   // la riga evidenziata accanto non si tocca
      f.forEach(function (q) { if (dist(q[0], q[1], a, b) < R) { toc = true; fine(); } else run.push(q); });
      if (!toc) return null; fine(); return out;
    };
    var lettere = function (s, a, b) {
      var R = RG(), t = new Set(s.via || []), prima = t.size, i = 0, H1 = s.h || 44, z1 = s.z || 40, b0 = base(s); font(z1);
      s.s.split('\n').forEach(function (r, k) { var x = s.x; Array.from(r).forEach(function (h) { var w = mis.measureText(h).width, cy = b0 - z1 * .3 + H1 * k;
        for (var q = 0; q <= 8; q++) { var ex = a[0] + (b[0] - a[0]) * q / 8, ey = a[1] + (b[1] - a[1]) * q / 8; if (ex > x - R * .4 && ex < x + w + R * .4 && Math.abs(ey - cy) < z1 * .45 + Math.min(R, z1) * .4) { t.add(i); break; } }
        x += w; i++; }); i++; });
      return t.size > prima ? { i: s.i, k: 't', c: s.c, x: s.x, y: s.y, s: s.s, z: s.z, h: s.h, via: t } : null;
    };
    var pulisci = function (nl) { var o = []; nl.forEach(function (s) { if (!s.via) return o.push(s); var t = Array.from(s.s).filter(function (_, i) { return !s.via.has(i); }).join(''); if (t.trim()) o.push({ i: nuovoId(), k: 't', c: s.c, x: s.x, y: s.y, s: t, z: s.z || 40, h: s.h || 44 }); }); return o; };
    var gomma = function (x, y) {
      var nl;
      var b = [x, y], a = g.da || b, c = false; g.da = b; nl = [];
      g.n.forEach(function (s) { var q = s.k === 't' ? lettere(s, a, b) : taglia(s, a, b); if (!q) nl.push(s); else { c = true; nl = nl.concat(q); } });
      var e = $('cerchio'); e.hidden = false; e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = e.style.height = 2 * RG() + 'px';
      if (c) { g.n = nl; g.c = true; disegna(nl); }
    };
    /* dita, pennino, mouse */
    var pos = function (e) { var r = F.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    var sul = function (p) { return [r1((p[0] - ox) / z), r1((p[1] - oy) / z)]; };
    var finito = function () { g = null; if (Q) Q.sfoga(); };
    var butta = function () { $('cerchio').hidden = true; if (g) { if (g.el) g.el.remove(); disegna(); } finito(); };
    var pizzico = function () { var v = Array.from(dita.values()), a = v[0], b = v[1]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
    F.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.st-lato, .st-misura') || e.target.className === 'st-scrivo') return;
      if (!$('menu').hidden) { $('menu').hidden = true; return; }
      if (ed) { chiudiT(); mangia = true; return; }
      mangia = false; if (e.button > 0) return;
      var p = pos(e);
      if (e.pointerType === 'pen') penna = true;
      if (e.pointerType === 'touch' && g && g.pen) return;            // il palmo mentre si scrive con il pennino
      if (e.pointerType !== 'touch') { dita.clear(); butta(); }
      dita.set(e.pointerId, p); try { F.setPointerCapture(e.pointerId); } catch (_) {}
      if (dita.size === 2) { butta(); g = Object.assign({ f: 'z' }, pizzico()); return; }
      if (dita.size > 2) return;
      var q = sul(p), sposta = att === 'm' || !pronta() || (penna && e.pointerType === 'touch' && att !== 't');
      if (!sposta && nasc) mostra(false);
      if (sposta) g = { f: 'm', p: p, da: p };
      else if (att === 't') g = { f: 't', p: p, v: toccaT(q[0], q[1]), x: q[0], y: q[1] };
      else if (att === 'g') { g = { f: 'g', n: segni() }; gomma(q[0], q[1]); }
      else { var s = { k: att, c: tinta(att), w: att === 'e' ? r1(corpoBase() * 1.1) : 3.4 }; g = { f: 'd', s: s, pp: [q], pen: e.pointerType === 'pen' }; g.el = linea(s, g.pp); $(att === 'e' ? 'evid' : 'penne').appendChild(g.el); }
    });
    F.addEventListener('pointermove', function (e) {
      if (!dita.has(e.pointerId) || !g) return; var p = pos(e), q; dita.set(e.pointerId, p);
      if (g.f === 'z') { if (dita.size < 2) return; q = pizzico(); ox += q.x - g.x; oy += q.y - g.y; zoom(z * q.d / g.d, q.x, q.y); Object.assign(g, q); return; }
      if (g.f === 'm') { ox += p[0] - g.p[0]; oy += p[1] - g.p[1]; g.p = p; lim(); return; }
      if (g.f === 't') {
        if (!g.mosso && Math.hypot(p[0] - g.p[0], p[1] - g.p[1]) <= 8) return; g.mosso = true;
        if (g.v) { q = sul(p); g.nv = { i: g.id || (g.id = nuovoId()), k: 't', c: g.v.c, s: g.v.s, z: g.v.z || 40, h: g.v.h || 44, x: r1(g.v.x + q[0] - g.x), y: r1(g.v.y + q[1] - g.y) }; disegna(segni().map(function (s) { return s.i === g.v.i ? g.nv : s; })); }
        return;
      }
      var tutti_ = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!tutti_.length) tutti_ = [e];
      tutti_.forEach(function (c) { q = sul(pos(c)); if (g.f === 'g') return gomma(q[0], q[1]);
        var a = g.pp[0], u = g.pp[g.pp.length - 1];
        if (dr[g.s.k]) g.pp[1] = [q[0], Math.abs(q[1] - a[1]) < Math.abs(q[0] - a[0]) * .18 ? a[1] : q[1]]; else if (Math.hypot(q[0] - u[0], q[1] - u[1]) >= 2 && g.pp.length < 1900) g.pp.push(q); });
      if (g.f === 'd') g.el.setAttribute('d', via(g.pp));
    });
    var su = function (e) {
      if (!dita.delete(e.pointerId) || !g) return;
      if (g.f === 'z') { if (!dita.size) finito(); return; }
      if (e.type === 'pointercancel') { butta(); return; }
      var q = g; $('cerchio').hidden = true;
      if (q.f === 'm' && att === 'm') {                               // Sfoglia: striscia per cambiare pagina, due tocchi per ingrandire
        var dx = q.p[0] - q.da[0], dy = q.p[1] - q.da[1], ora = Date.now();
        if (1000 * z <= F.clientWidth + 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { finito(); passo(dx < 0 ? 1 : -1); return; }
        if (Math.hypot(dx, dy) < 12) { if (ora - tocco < 320) { tocco = 0; if (1000 * z > F.clientWidth + 1 || z > zmin * 1.6) adatta(); else zoom(z * 2.1, q.p[0], q.p[1]); } else tocco = ora; }
      }
      if (q.f === 'd') { if (q.s.k === 'e' && q.pp.length < 2) disegna(); else metti(segni().concat([{ i: nuovoId(), k: q.s.k, c: q.s.c, w: q.s.w, p: piatti(q.pp) }])); }
      else if (q.f === 'g') { if (q.c) metti(pulisci(q.n)); }
      else if (q.f === 't') { if (q.nv) metti(segni().map(function (s) { return s.i === q.v.i ? q.nv : s; })); else if (!q.mosso) daAprire = q; }
      finito();
    };
    F.addEventListener('pointerup', su); F.addEventListener('pointercancel', su);
    F.addEventListener('click', function () { var q = daAprire; daAprire = null; if (mangia) { mangia = false; return; } if (!q) return; apriT(q.x, q.y, q.v); if (z * ed.z < 15) { zoom(Math.min(1.6, 17 / ed.z), q.p[0], q.p[1]); misure(); } });
    F.addEventListener('touchmove', function (e) { if (e.target.className !== 'st-scrivo') e.preventDefault(); }, { passive: false });
    ['gesturestart', 'contextmenu', 'dragstart'].forEach(function (t) { F.addEventListener(t, function (e) { if (e.target.className !== 'st-scrivo') e.preventDefault(); }); });
    F.addEventListener('scroll', function () { var a = F.scrollLeft, b = F.scrollTop; if (!a && !b) return; F.scrollLeft = F.scrollTop = 0; ox -= a; oy -= b; posa(); misure(); });   // il browser insegue il cursore: si sposta la pagina, non il riquadro
    F.addEventListener('wheel', function (e) { e.preventDefault(); if (e.ctrlKey || e.metaKey) { var p = pos(e); zoom(z * Math.exp(-e.deltaY * .01), p[0], p[1]); } else { ox -= e.deltaX; oy -= e.deltaY; lim(); } }, { passive: false });
    /* pulsanti */
    var indietro = function (verso) { chiudiT(); var s = storia(), a = verso ? s.r : s.u, b = verso ? s.u : s.r; if (!Q || !a.length) return; b.push(segni()); Q.cambia(n, a.pop()); disegna(); };
    var vai = function (k) { chiudiT(); if (Q && Q.stato !== 'ok') Q.manda(); n = k; P.ricorda(l.id, n); mostra(false); figura(); disegna(); adatta(); if (Q && Date.now() - Q.letto > 60000) Q.leggi().catch(function () {}); };
    var passo = function (d) { var k = l.pagine[l.pagine.indexOf(n) + d]; if (k !== undefined) { if (window.SCUOLA && window.SCUOLA.foglio) window.SCUOLA.foglio(); vai(k); } };   // 14.15: il fruscio del foglio
    $('prima').onclick = function () { passo(-1); }; $('dopo').onclick = function () { passo(1); }; $('num').onclick = function () { chiudiT(); P.chiediPagina(l, vai); };
    $('stampa').onclick = function () { chiudiT(); P.stampa(l, n); }; $('vaia').onclick = $('num').onclick; $('wa').onclick = function () { P.condividi(l, n); };
    ['pointerdown', 'mousedown', 'touchend'].forEach(function (t) { $('misura').addEventListener(t, function (e) { e.preventDefault(); if (t === 'pointerdown') { var b = e.target.closest('button'); if (b) piu(+b.dataset.m); } }); });   // senza togliere il cursore dal testo
    $('occhio').onclick = function () { chiudiT(); mostra(!nasc); }; $('piu').onclick = function () { zoom(z * 1.3); }; $('meno').onclick = function () { zoom(z / 1.3); }; $('intera').onclick = function () { adatta(true); };
    $('ann').onclick = function () { indietro(false); }; $('rif').onclick = function () { indietro(true); };
    $('dritta').onclick = function () { dr[att] = !dr[att]; strumenti(); };
    $('att').onclick = function (e) { var b = e.target.closest('[data-a]'); if (b) { chiudiT(); att = b.dataset.a; strumenti(); } };
    $('colori').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.g) ULTIMO.grossa = b.dataset.g === '1'; else { col[att] = +b.dataset.c; ricolora(); } strumenti(); };
    /* se si sta scrivendo, il colore cambia anche alla scritta aperta, senza chiuderla */
    var ricolora = function () { if (ed) { ed.c = tinta('t'); ed.el.style.color = ed.c; } };
    $('colori').addEventListener('mousedown', function (e) { if (ed && e.target.closest('[data-c]')) e.preventDefault(); });
    var daTingere = null;                            // la scritta aperta quando si tocca il tondino: la tavolozza del telefono toglie il cursore, il colore le arriva lo stesso
    $('colori').addEventListener('pointerdown', function (e) { if (!e.target.closest('.st-mio')) return; daTingere = null; if (ed && ed.el.value.trim()) { chiudiT(); var u = segni()[segni().length - 1]; if (u && u.k === 't') daTingere = u.i; } });
    $('colori').addEventListener('input', function (e) {
      if (e.target.type !== 'color') return; var v = e.target.value.toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(v)) return;
      MIO[att] = v; col[att] = 4; var m = e.target.parentNode, b = m.querySelector('b'); b.style.background = tinta(att); b.textContent = '';
      Array.prototype.forEach.call($('colori').querySelectorAll('.si'), function (x) { x.classList.remove('si'); }); m.classList.add('si');       // senza ridisegnare: la tavolozza si chiuderebbe
      ricolora();
    });
    $('colori').addEventListener('change', function (e) {
      if (e.target.type !== 'color') return; try { localStorage.setItem(K_COLORI, JSON.stringify(MIO)); } catch (_) {}
      var i = daTingere; daTingere = null; if (i && segni().some(function (s) { return s.i === i; })) metti(segni().map(function (s) { return s.i === i ? Object.assign({}, s, { i: nuovoId(), c: tinta('t') }) : s; }));
      strumenti();
    });
    $('capo').onclick = function () {
      chiudiT(); var v = P.el('div', { classe: 'velo-doc lb-sopra' }), giu = function () { v.remove(); };
      v.appendChild(P.el('div', { classe: 'pannello', role: 'alertdialog' }, [P.el('h3', { classe: 'lb-pannello-tit', testo: 'Cancello tutte le tue annotazioni a pagina ' + P.etPag(n) + '?' }),
        P.el('div', { classe: 'azioni-riga' }, [P.el('button', { type: 'button', classe: 'btn btn-sec', testo: 'No', onclick: giu }), P.el('button', { type: 'button', classe: 'btn btn-primario', testo: 'Cancella', onclick: function () { giu(); metti([]); } })])]));
      v.addEventListener('click', function (e) { if (e.target === v) giu(); }); document.body.appendChild(v);
    };
    $('cambia').onclick = function () { chiudiT(); var m = $('menu'); m.hidden = !m.hidden; riempi(m, elenco.map(function (b) { return P.el('button', { type: 'button', classe: b.id === Q.bimbo ? 'si' : '', testo: b.nome, onclick: function () { m.hidden = true; scegli(b.id); } }); })); };
    $('x').onclick = function () { chiudiT(); try { if (history.state && history.state.studio) return history.back(); } catch (e) {} chiudi(); };
    /* apertura e chiusura */
    var scegli = function (id) {
      if (Q) { Q.ascolta = null; Q.occupato = null; Q.manda(); }
      var q = quaderno(id, l.id); ricordaBimbi(elenco, id);
      q.pronto.then(function () {
        if (chiuso) return; Q = q; Q.occupato = function () { return !!g; }; Q.ascolta = function (k) { if (chiuso) return; if (k !== undefined && String(k) === String(n) && !g) disegna(); else comandi(); };
        disegna(); if (Q.daMandare().length) Q.manda(); Q.leggi().catch(function () { if (Q.stato === 'ok' && navigator.onLine === false) { Q.stato = 'qui'; comandi(); } });
      });
    };
    var tasti = function (e) {
      if (document.querySelector('.velo-doc.lb-sopra') || ed) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); indietro(e.shiftKey); }
      else if (e.key === 'ArrowRight') passo(1); else if (e.key === 'ArrowLeft') passo(-1); else if (e.key === 'Escape') $('x').onclick();
    };
    var visto = function () { if (!Q) return; if (document.visibilityState === 'hidden') { chiudiT(); if (Q.daMandare().length) Q.manda(); } else Q.leggi().catch(function () {}); };
    var torna = function () { if (Q && Q.stato === 'qui') Q.manda(); };
    var larg = 0, ro = new ResizeObserver(function () { var w = F.clientWidth; if (w !== larg) { larg = w; adatta(); } else if (!ed) lim(); });
    var chiudi = function () {
      if (chiuso) return; chiudiT(); chiuso = true; APERTA = null;
      if (Q) { Q.sfoga(); Q.ascolta = null; Q.occupato = null; if (Q.daMandare().length) Q.manda(); }
      document.removeEventListener('keydown', tasti); window.removeEventListener('popstate', chiudi); document.removeEventListener('visibilitychange', visto); window.removeEventListener('pagehide', visto); window.removeEventListener('online', torna);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', inVista); ro.disconnect(); clearTimeout(tNitida); Array.prototype.forEach.call(document.querySelectorAll('.velo-doc.lb-sopra'), function (v) { v.remove(); }); box.remove(); quandoChiude(n);
    };
    document.addEventListener('keydown', tasti); document.addEventListener('visibilitychange', visto); window.addEventListener('pagehide', visto); window.addEventListener('online', torna);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', inVista);
    APERTA = { vai: function (l2, k) { if (l2.id === l.id) return vai(k); chiudi(); apri(l2, k, quandoChiude); } }; P.ricorda(l.id, n);
    try { history.pushState({ lettore: 1, studio: 1 }, ''); } catch (e) {} window.addEventListener('popstate', chiudi);
    document.body.appendChild(box); foglio.style.height = H + 'px'; ['evid', 'penne'].forEach(function (k) { $(k).setAttribute('viewBox', '0 0 1000 ' + H); $(k).style.height = H + 'px'; });
    strumenti(); comandi(); ro.observe(F); figura();
    var solo = function () { legge = true; $('att').hidden = true; $('occhio').hidden = true; $('stato').textContent = ''; };       // si legge soltanto
    if (P.guarda && P.guarda()) {                    // 28/12: «Visualizza come»: stesso libro, strumenti in vista ma spenti; le annotazioni di un altro non si vedono mai
      legge = true; box.classList.add('st-guarda'); $('occhio').hidden = true; comandi(); $('stato').textContent = 'Le annotazioni sono private';
      return;
    }
    var noti = bimbiNoti(); if (noti && noti.l.length) { elenco = noti.l; scegli(noti.scelto); }
    bimbi(l.id).then(function (x) { if (chiuso) return; elenco = x.l; if (!elenco.length) { solo(); return; } if (!Q && !(noti && noti.scelto === x.scelto)) scegli(x.scelto); else comandi(); },
      function (e) { if (chiuso || Q) return; if (e && e.codice === 'NEGATO') solo(); else if (!noti) { P.toast('Per scrivere, la prima volta serve internet'); $('stato').textContent = 'Senza internet'; } });
    if (document.fonts && document.fonts.load) document.fonts.load('40px "Patrick Hand"').then(function () { if (!chiuso && !g && !ed) disegna(); }, function () {});
  }

  /* ---------- stampa ---------- */
  /** I segni del bambino scelto sulle pagine chieste: { n: [segni] }, solo quelle che ne hanno. */
  function perStampa(libro, nn) {
    var noti = bimbiNoti();
    return (noti && noti.scelto ? Promise.resolve(noti) : bimbi(libro)).then(function (x) {
      if (!x.scelto) return {};
      var Q = quaderno(x.scelto, libro);
      return Q.leggi().catch(function () {}).then(function () { var o = {}; nn.forEach(function (n) { if (Q.pg[n] && Q.pg[n].ora.length) o[n] = Q.pg[n].ora; }); return o; });
    });
  }
  /** Il JPEG della pagina ({dati,w,h}) con sopra i segni: una copia per il PDF, l'originale resta com'è. */
  function sopra(j, segni) {
    var f = document.fonts && document.fonts.load ? document.fonts.load('40px "Patrick Hand"').catch(function () {}) : Promise.resolve();
    return f.then(function () { return new Promise(function (ok, no) {
      var u = URL.createObjectURL(new Blob([j.dati], { type: 'image/jpeg' })), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error('Segni non disegnati')); };
      im.onload = function () {
        var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; var x = c.getContext('2d'); x.drawImage(im, 0, 0); URL.revokeObjectURL(u); x.scale(c.width / 1000, c.width / 1000); x.lineCap = x.lineJoin = 'round';
        ['e', 'p'].forEach(function (k) { x.globalCompositeOperation = k === 'e' ? 'multiply' : 'source-over'; segni.forEach(function (s) { if (s.k !== k) return; x.strokeStyle = s.c; x.lineWidth = spesso(s); x.stroke(new Path2D(via(punti(s)))); }); });
        x.textBaseline = 'alphabetic';
        segni.forEach(function (s) { if (s.k !== 't') return; x.fillStyle = s.c; x.font = (s.z || 40) + 'px ' + MANO; s.s.split('\n').forEach(function (r, i) { x.fillText(r, s.x, base(s) + (s.h || 44) * i); }); });
        c.toBlob(function (bl) { if (!bl) return no(new Error('Segni non disegnati')); var fr = new FileReader(); fr.onload = function () { ok({ dati: new Uint8Array(fr.result), w: c.width, h: c.height }); }; fr.onerror = no; fr.readAsArrayBuffer(bl); }, 'image/jpeg', .9);
      };
      im.src = u;
    }); });
  }
  return { apri: apri, perStampa: perStampa, sopra: sopra, dimentica: dimentica };
};
