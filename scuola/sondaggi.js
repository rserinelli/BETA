/* Sondaggi a finestra (v13.61 BETA). Cambia solo la presentazione: domande, conti, permessi e testi sono le funzioni dell'app, passate dal ponte A. */
window.SCUOLA_SONDAGGI = function (A) {
  'use strict';
  var el = A.el, STATO = A.STATO, VISTA = A.VISTA, SD_TXT = A.SD_TXT, sdAllElenco = A.sdAllElenco, sdBloccoScelta = A.sdBloccoScelta, sdCnData = A.sdCnData, sdCnDataCard = A.sdCnDataCard, sdCnSomma = A.sdCnSomma, sdConParte = A.sdConParte, sdConQD = A.sdConQD, sdContinuaDa = A.sdContinuaDa, sdContinuaRiquadro = A.sdContinuaRiquadro, sdDaConfermare = A.sdDaConfermare, sdDataParti = A.sdDataParti, sdDateRisposte = A.sdDateRisposte, sdDomande = A.sdDomande, sdHaSi = A.sdHaSi, sdIdeeNuove = A.sdIdeeNuove, sdInTesta = A.sdInTesta, sdLivPill = A.sdLivPill, sdMancaBox = A.sdMancaBox, sdMie = A.sdMie, sdModMia = A.sdModMia, sdModSotto = A.sdModSotto, sdModTitolo = A.sdModTitolo, sdModello = A.sdModello, sdNumeriChiusi = A.sdNumeriChiusi, sdOrdinePunti = A.sdOrdinePunti, sdPartecipaCaso = A.sdPartecipaCaso, sdParti = A.sdParti, sdPillProp = A.sdPillProp, sdPillTempo = A.sdPillTempo, sdPrincipale = A.sdPrincipale, sdPulisci = A.sdPulisci, sdPuntiRiga = A.sdPuntiRiga, sdQuandoVoto = A.sdQuandoVoto, sdQuantiTesta = A.sdQuantiTesta, sdRisScelta = A.sdRisScelta, sdRisposto = A.sdRisposto, sdRisultati = A.sdRisultati, sdStrato = A.sdStrato, sdSvg = A.sdSvg, sdTiUna = A.sdTiUna, sdTuttiInsieme = A.sdTuttiInsieme, sdUguali = A.sdUguali, sdAzione = A.sdAzione, sdTocca = A.sdTocca, sdElenco = A.sdElenco, toast = A.toast, vaiA = A.vaiA;
  var FIN = null, CHIUDI = null;                                        // la finestra aperta: { velo, corpo, id, daHome }
  function spY() { return FIN && FIN.usa ? FIN.corpo.scrollTop : window.pageYOffset; }
  function spVai(y) { if (FIN && FIN.usa) FIN.corpo.scrollTop = y; else window.scrollTo(0, y); }
  function spSu() { if (FIN && FIN.usa) FIN.corpo.scrollTop = 0; }
  // ===== SONDAGGI A FINESTRA (Rossana, 23/12 20:40): una domanda alla volta, «Mostra i risultati», il quadro con tutti alla fine.
  // Cambia solo la presentazione: domande, scelte, conti, permessi e testi sono le funzioni dell'app (sdDomande, sdBloccoScelta, sdConti, sdTuttiInsieme…).
  var SP = {}; spAzzera();
  function spAzzera() { SP = { vista: '', passo: 0, ris: 0, vieni: false }; }
  function spB(t, cl, fai, az) { return el('button', { type: 'button', classe: 'sp-b ' + (cl || ''), 'data-sp': az || null, onclick: fai }, [t]); }
  function spLk(t, fai, cl, az) { return el('button', { type: 'button', classe: 'sp-lk ' + (cl || ''), 'data-sp': az || null, testo: t, onclick: fai }); }
  /** «2 adulti · 1 bambino»: sempre distinti, mai solo il totale. */
  function spQuanti(voci, n) { var l = voci.filter(function (v) { return n && n[v.id]; }).map(function (v) { return n[v.id] + ' ' + sdTiUna(v.nome, n[v.id]); }); return l.join(' · '); }
  function spAB(voci, n) { return el('div', { classe: 'sp-ab' }, voci.map(function (v) { return el('div', { 'data-ab': v.nome }, [el('b', { testo: String((n && n[v.id]) || 0) }), el('small', { testo: v.nome })]); })); }
  function spVoci(s) { return (sdStrato(s, 'quanti') || {}).voci || []; }
  function spTesta(s, box) {
    box.appendChild(el('h2', { testo: s.titolo }));
    box.appendChild(el('div', { classe: 'sd-pills' }, [sdPillTempo(s), sdLivPill(s, true)]));
  }
  /** «Mostra i risultati» quando si possono vedere (SUBITO, DAL 50%, ALLA CHIUSURA), se no il lucchetto con quanti mancano. */
  function spMostra(s, vai) {
    if (s.conti) return spB(s.stato === 'chiuso' ? 'Mostra i risultati' : 'Mostra i risultati fin qui', 'oro', function () { SP.vista = 'ris'; SP.ris = 0; vai(); }, 'mostra');
    return el('div', { classe: 'sd-soglia' }, [sdSvg('lucchetto'), el('b', { testo: s.risultati === 'chiusura' ? 'Risultati alla chiusura' : 'Risultati da ' + Math.ceil(s.totale / 2) + ' voti' }), el('span', { testo: s.votati + ' su ' + s.totale })]);
  }
  function spDisegna(corpo, s, ctx, chiudi) {
    var vai = function () { spDisegna(corpo, s, ctx, chiudi); spSu(); };
    var box = el('div', { classe: 'sp' }), copia = !!s.continua, bloc = !!(ctx.bloccato && ctx.bloccato());
    corpo.innerHTML = ''; corpo.appendChild(box);
    SP.nonVota = s.stato !== 'chiuso' && (!s.io || (!s.mio && !s.puoVotare && !VISTA.attiva));   // docente non invitato, preside: solo guardare
    var vista = s.stato === 'chiuso' || SP.nonVota || SP.vista === 'ris' ? 'ris' : 'voto';
    box.setAttribute('data-vista', vista);
    if (vista === 'ris') { spRisultati(s, box, vai, chiudi); return; }
    if (copia) { spNumeri(s, box, ctx, vai, bloc); return; }
    if (bloc) { spRiepilogo(s, box, ctx, vai); return; }
    spVoto(s, box, ctx, vai);
  }
  // ---------- il voto, una domanda alla volta ----------
  function spVoto(s, box, ctx, vai) {
    var dom = sdDomande(s), princ = sdPrincipale(dom), n = dom.length, i = Math.min(SP.passo, n - 1), q = dom[i], sel = sdPulisci(s, ctx.sel() || []);
    ctx.setSel(sel); ctx.fermoLock = false;
    var ridisegna = function () { var y = spY(); spDisegna(box.parentNode, s, ctx, CHIUDI); spVai(y); };
    spTesta(s, box);
    if (!s.mio && (typeof ctx.fatto === 'function' ? ctx.fatto() : ctx.fatto) === 'ritirato') box.appendChild(el('div', { classe: 'sd-inviato', 'data-fatto': 'ritirato' }, [sdSvg('spunta'), 'Voto ritirato']));
    else if (!s.mio && s.mioModifica && s.mioModifica.tipo === 'ritirato') box.appendChild(sdModMia(s));
    if (n > 1) box.appendChild(el('div', { classe: 'sp-fatti', role: 'img', 'aria-label': 'Domanda ' + (i + 1) + ' di ' + n }, dom.map(function (x, j) { return el('i', { classe: j <= i ? 'si' : '' }); })));
    var p = sdParti(sel), blocco = el('div', { classe: 'sp-card sd-blocco', 'data-domanda': q.tipo }), testa = el('h3', {}, [el('span', { testo: q.titolo })]);
    blocco.appendChild(testa);
    if (q.tipo === 'uno') {
      sdBloccoScelta(s, q.m, blocco, testa, sel, null, ctx, ridisegna);
      if (!testa.parentNode) blocco.insertBefore(testa, blocco.firstChild);
    } else if (q.tipo === 'quanti') spConta(s, blocco, p.n, function (id, x) { ctx.setSel(sdConParte(sel, 'n:' + id + ':', x ? 'n:' + id + ':' + x : '')); ridisegna(); });
    else if (q.tipo === 'stelle') {
      var st = el('div', { classe: 'sd-stelle' });
      [1, 2, 3, 4, 5].forEach(function (v) { st.appendChild(el('button', { type: 'button', classe: p.s >= v ? 'on' : '', 'data-stella': String(v), 'aria-label': v + (v === 1 ? ' stella' : ' stelle'), 'aria-pressed': p.s === v ? 'true' : 'false',
        onclick: function () { ctx.setSel(sdConParte(sel, 's:', p.s === v ? '' : 's:' + v)); ridisegna(); } }, [sdSvg(p.s >= v ? 'stellaPiena' : 'stella')])); });
      blocco.appendChild(st);
    } else {
      var ta = el('textarea', { rows: '3', maxlength: '300', classe: 'sd-ta', 'aria-label': q.titolo, placeholder: q === princ ? 'Scrivi qui' : 'Scrivi qui (se vuoi)' });
      ta.value = p.t; ta.disabled = !!ctx.spento; ta.addEventListener('input', function () { ctx.setSel(sdConParte(ctx.sel(), 't:', ta.value.trim() ? 't:' + ta.value : '')); giu(); });
      blocco.appendChild(ta);
    }
    box.appendChild(blocco);
    var piede = el('div', { classe: 'sp-giu' }); box.appendChild(piede);
    function giu() {
      var sl = sdPulisci(s, ctx.sel() || []), ok = sdRisposto(princ, sl), mio = s.mio && s.mio.voto, uguale = mio && sdUguali(sl, mio), ultimo = i === n - 1, ritira = !!s.mio && !sl.length;
      piede.innerHTML = '';
      if (ctx.spento) piede.appendChild(el('p', { classe: 'sp-nota', testo: 'In Visualizza come non si cambia niente.' }));
      else if ((q === princ || ultimo) && !ok && !ritira) piede.appendChild(el('p', { classe: 'sp-nota', testo: !s.mio ? 'Per votare scegli una risposta.' : 'Per ritirare il voto togli tutte le risposte, se no scegline una.' }));
      var qd = q === princ && ok && q.tipo === 'uno' ? sdDateRisposte(q.m, sl) : null;
      if (qd && q.m.righe.length > 1) piede.appendChild(el('p', { classe: 'sp-nota', testo: 'Hai risposto a ' + qd + '.' }));
      var ind = i > 0 ? spB('Indietro', 'chiaro ind', function () { SP.passo = i - 1; vai(); }, 'indietro') : s.mio ? spB('Annulla', 'chiaro ind', function () { ctx.annulla(); SP.passo = 0; vai(); }, 'annulla') : null, av;
      var manda = function (e) { ctx.invia(sl.slice(), e.currentTarget); };
      if (ritira) av = spB('Ritira il voto', 'rosso', manda, 'invia');
      else if (!ultimo) av = spB('Avanti', '', function () { SP.passo = i + 1; vai(); }, 'avanti');
      else av = spB(!s.mio ? 'Invia il voto' : uguale ? 'Nessuna modifica' : 'Salva il nuovo voto', '', manda, 'invia');
      if (!ctx.spento && !ritira && ((q === princ && !ok && !s.mio) || (ultimo && (!ok || uguale)))) av.disabled = true;
      piede.appendChild(el('div', { classe: 'sp-due' }, [ind, av]));
      if (s.mio && !ritira && !ultimo && ok && !uguale) piede.appendChild(spLk('Salva subito il nuovo voto', manda, '', 'salva-subito'));
      if (!s.mio) piede.appendChild(s.conti ? spLk('Mostra i risultati fin qui', function () { SP.vista = 'ris'; SP.ris = 0; vai(); }, '', 'mostra') : el('p', { classe: 'sp-nota', testo: s.risultati === 'chiusura' ? 'I risultati si vedono alla chiusura.' : 'I risultati si vedono da ' + Math.ceil(s.totale / 2) + ' voti: ora sono ' + s.votati + '.' }));
    }
    giu();
  }
  function spConta(s, blocco, n, cambia) {
    spVoci(s).forEach(function (v) { var x = n[v.id] || 0;
      blocco.appendChild(el('div', { classe: 'sd-quanti', 'data-voce': v.id }, [el('b', { testo: v.nome }),
        el('button', { type: 'button', classe: 'sd-tondo-btn', 'aria-label': v.nome + ': uno in meno', testo: '−', onclick: function () { cambia(v.id, Math.max(0, x - 1)); } }), el('b', { classe: 'sd-qn', testo: String(x) }),
        el('button', { type: 'button', classe: 'sd-tondo-btn', 'aria-label': v.nome + ': uno in più', testo: '+', onclick: function () { cambia(v.id, Math.min(20, x + 1)); } })])); });
  }
  // ---------- chi ha già votato: le sue risposte, ferme ----------
  function spTitGia(s, ctx) {
    var mm = s.mioModifica && s.mioModifica.tipo !== 'ritirato' ? s.mioModifica : null, f = typeof ctx.fatto === 'function' ? ctx.fatto() : ctx.fatto;
    var F = { inviato: 'Voto inviato. Grazie!', cambiato: 'Voto cambiato. Grazie!', confermato: 'Voto confermato. Grazie!' };
    return { t: F[f] || (mm ? sdModTitolo(s, mm) : s.mio.mano ? 'La rappresentante ha segnato il voto per ' + (s.io ? s.io.nome : '') : s.mio.io ? 'Hai già votato' : (s.mio.da || 'La tua famiglia') + ' ha già votato per ' + (s.io ? s.io.nome : '')),
      s: mm ? sdModSotto(s, mm) : sdQuandoVoto(s.mio.quando), nota: mm && mm.nota };
  }
  function spGia(s, ctx, righe) {
    var g = spTitGia(s, ctx);
    return el('div', { classe: 'sp-gia', 'data-gia': '1' }, [el('div', { classe: 'cap' }, [el('span', { classe: 'ok' }, [sdSvg('spunta')]), el('span', {}, [el('b', { testo: g.t }), el('small', { testo: g.s })])]),
      g.nota ? el('p', { classe: 'sd-mia-nota', testo: '«' + g.nota + '»' }) : null].concat(righe));
  }
  function spRiga(a, b, cl) { return el('div', { classe: 'sp-r' }, [el('span', { testo: a }), el('b', { classe: cl || '', testo: b })]); }
  function spRiepilogo(s, box, ctx, vai) {
    var voto = s.mio.voto || [], p = sdParti(voto), righe = [];
    sdDomande(s).forEach(function (q) {
      if (q.tipo === 'uno') {
        var m = q.m;
        if (m.modo === 'perData') m.righe.forEach(function (r) { var v = r.voci.filter(function (x) { return voto.indexOf(x.k) >= 0; })[0]; righe.push(spRiga(r.nome, v ? SD_TXT[v.v] : 'nessuna risposta', v ? v.v : '')); });
        else if (m.modo === 'bottoni') { var b = m.voci.filter(function (x) { return voto.indexOf(x.k) >= 0; })[0]; righe.push(spRiga(m.domanda, b ? b.t : '–', b ? b.v : '')); }
        else if (m.modo === 'punti') m.voci.forEach(function (v) { righe.push(spRiga(v.nome || 'Foto', sdMie(voto, v.k) + ' ★')); });
        else m.voci.filter(function (v) { return voto.indexOf(v.k) >= 0; }).forEach(function (v, i) { righe.push(spRiga(i ? '' : m.multi ? 'Hai scelto' : 'La tua scelta', v.nome || 'Foto')); });
      } else if (q.tipo === 'quanti') { var t = spQuanti(q.st.voci || [], p.n); if (t) righe.push(spRiga('Siete', t)); }
      else if (q.tipo === 'stelle') { if (p.s) righe.push(spRiga(q.titolo, p.s + ' ★')); }
      else if (p.t) righe.push(spRiga('Hai scritto', '«' + p.t + '»'));
    });
    spTesta(s, box); box.appendChild(spGia(s, ctx, righe));
    var tst = spInTesta(s); if (tst) box.appendChild(tst);
    var idee = sdIdeeNuove(s, voto.slice()), giu = el('div', { classe: 'sp-giu' }, [spMostra(s, vai)]);
    if (s.cambia) giu.appendChild(spB(idee.length ? 'Vota anche le idee nuove' : 'Modifica il voto', 'chiaro', function () { ctx.modifica(); SP.passo = 0; vai(); }, 'modifica'));
    else giu.appendChild(el('p', { classe: 'sp-nota', testo: 'In questo sondaggio il voto non si cambia.' }));
    box.appendChild(giu);
  }
  /** Una riga sola: come sta andando. */
  function spInTesta(s) {
    var m = sdModello(s), c = s.conti; if (!c || !m) return null;
    if (m.modo === 'bottoni') return el('div', { classe: 'sp-testa' }, [el('small', { testo: 'FIN QUI · ' + s.votati + ' SU ' + s.totale }), el('span', { testo: m.voci.map(function (v) { return v.t + ' ' + (c[v.k] || 0); }).join(' · ') })]);
    var t = m.date ? sdInTesta(m, c) : null, nome = t && t.nome, x = '';
    if (t) x = m.modo === 'perData' ? t.si + ' Sì' + (m.tipo === 'sino' ? '' : ' e ' + (t.pt - t.si) + ' Mi adeguo') : t.pt + (t.pt === 1 ? ' voto' : ' voti');
    else if (m.modo === 'punti') { var l = sdOrdinePunti(s, m); if (l[0] && l[0].p.tot) { nome = l[0].v.nome; x = l[0].p.tot + ' stelle'; } }
    else if (!m.date) { var b = m.voci.slice().sort(function (a, d) { return (c[d.k] || 0) - (c[a.k] || 0); }); if (b[0] && c[b[0].k]) { var pari = b[1] && c[b[1].k] === c[b[0].k]; nome = pari ? 'Pari tra ' + b[0].nome + ' e ' + b[1].nome : b[0].nome; x = c[b[0].k] + (c[b[0].k] === 1 ? ' voto' : ' voti'); } }
    if (t && t.pari) { var l2 = m.modo === 'perData' ? m.righe.filter(function (r) { var z = sdPuntiRiga(m, c, r); return z.pt === t.pt && z.si === t.si; }) : m.voci.filter(function (v) { return (c[v.k] || 0) === t.pt; }); nome = l2.map(function (r) { return r.nome; }).join(' e '); }
    if (!nome) return null;
    return el('div', { classe: 'sp-testa' }, [el('small', { testo: (t && t.pari ? 'PARI' : 'IN TESTA') + ' · ' + s.votati + ' SU ' + s.totale }), el('b', { testo: nome }), ' · ' + x]);
  }
  // ---------- il secondo sondaggio, «· quanti siamo»: la data è fissata, si cambia SOLO quanti siete ----------
  function spNumeri(s, box, ctx, vai, bloc) {
    var id = s.continua.data, voci = spVoci(s), n = sdParti((s.mio && s.mio.voto) || []).n, ha = sdHaSi(s), caso = SP.vieni ? null : sdPartecipaCaso(s), cambio = !bloc && (s.mio || SP.vieni), giu = el('div', { classe: 'sp-giu' });
    var via = function (e) { ctx.invia([id + ':no'], e.currentTarget); };
    var vieni = function () { ctx.modifica(); SP.vieni = true; ctx.setSel([id + ':si']); vai(); };
    spTesta(s, box); if (s.continua.da || s.continua.titolo) box.appendChild(sdContinuaDa(s)); box.appendChild(sdCnDataCard(sdCnData(s)));
    if (caso && bloc || caso === 'mai') {
      if (caso === 'confermato') {
        box.appendChild(spGia(s, ctx, [spRiga('Venite?', 'No', 'no')]));
        giu.appendChild(spB('Abbiamo cambiato idea: veniamo', 'vd', vieni, 'veniamo'));
      } else {
        box.appendChild(el('div', { classe: 'sp-card', 'data-partecipa': caso }, [el('h3', { testo: 'Vuoi partecipare?' }), el('p', { classe: 'sp-nota', style: 'text-align:left', testo: caso === 'no' ? 'Nel sondaggio di prima avevi detto No. Se adesso potete venire, dillo qui.' : 'Nel sondaggio di prima non avevate risposto. Venite?' })]));
        giu.appendChild(spB(caso === 'no' ? '✓ Sì, veniamo anche noi' : '✓ Sì, veniamo', 'vd', vieni, 'veniamo'));
        giu.appendChild(spB(caso === 'no' ? 'No, confermo che non veniamo' : 'No, non veniamo', 'chiaro', via, 'non-veniamo'));
      }
      giu.appendChild(spMostra(s, vai)); box.appendChild(giu); return;
    }
    if (cambio) {                                                        // solo i numeri: adulti e bambini
      var sel = (ctx.sel() || []).filter(function (k) { return k.indexOf('n:') === 0; }).concat([id + ':si']); ctx.setSel(sel);
      var ora = sdParti(sel).n, blocco = el('div', { classe: 'sp-card sd-blocco', 'data-domanda': 'quanti' }, [el('h3', { testo: 'Quanti siete?' })]);
      spConta(s, blocco, ora, function (v, x) { ctx.setSel(sdConParte(sel, 'n:' + v + ':', x ? 'n:' + v + ':' + x : '')); var y = spY(); vai(); spVai(y); });
      if (ha && spQuanti(voci, n)) blocco.appendChild(el('p', { classe: 'sp-nota', style: 'text-align:left;margin-top:8px', testo: 'Prima avevi detto: ' + spQuanti(voci, n) + '.' }));
      box.appendChild(blocco);
      var zero = !sdCnSomma(ora), uguale = ha && sdUguali(sel, s.mio.voto), sal = spB(uguale ? 'Nessuna modifica' : ha ? 'Salva quanti siete' : 'Confermo, veniamo', '', function (e) { ctx.invia(sel.slice(), e.currentTarget); }, 'invia');
      if (uguale) sal.disabled = true;
      if (zero) giu.appendChild(el('p', { classe: 'sp-nota', testo: 'Non hai ancora detto quanti siete.' }));
      giu.appendChild(el('div', { classe: 'sp-due' }, [spB('Annulla', 'chiaro ind', function () { SP.vieni = false; ctx.annulla(); vai(); }, 'annulla'), sal]));
      if (ha) giu.appendChild(spLk('Non veniamo più', via, 'no', 'non-veniamo'));
      box.appendChild(giu); return;
    }
    if (sdDaConfermare(s)) {
      box.appendChild(el('div', { classe: 'sp-card', 'data-conferma': '1' }, [el('h3', { testo: 'Siete ancora così?' }), spAB(voci, n)]));
      giu.appendChild(spB('✓ Sì, confermo', 'vd', function (e) { ctx.invia(s.mio.voto.slice(), e.currentTarget); }, 'conferma'));
    } else box.appendChild(spGia(s, ctx, [spAB(voci, n)]));
    if (s.cambia || sdDaConfermare(s)) giu.appendChild(spB('Cambia quanti siete', 'chiaro', function () { ctx.modifica(); vai(); }, 'modifica'));
    else giu.appendChild(el('p', { classe: 'sp-nota', testo: 'In questo sondaggio il voto non si cambia.' }));
    giu.appendChild(spMostra(s, vai)); box.appendChild(giu);
  }
  // ---------- i risultati: una pagina per domanda, alla fine il quadro con tutti ----------
  function spRisultati(s, box, vai, chiudi) {
    var chiuso = s.stato === 'chiuso', c = s.conti, dom = sdDomande(s), princ = sdPrincipale(dom), m = princ && princ.tipo === 'uno' ? princ.m : null, qd = m && sdConQD(s, m), mio = (s.mio && s.mio.voto) || [], P = [], pag;
    var copia = !!s.continua, solo = function (q) { var x = Object.assign({}, s, { strati: [q.st], distinta: null }); return sdRisultati(x, { chiuso: chiuso }); };
    if (copia && chiuso) P.push({ t: 'Oggi', f: function () { return sdNumeriChiusi(s); } });
    if (c) dom.forEach(function (q) {
      if (q.tipo === 'uno') { if (!copia) P.push({ t: q.m.date ? 'Date' : 'Voti', h: q.titolo, f: function () {
        if (q.m.modo === 'perData' || q.m.modo === 'bottoni') return spBarre(s, q.m, c, mio, chiuso);
        var d = el('div', { classe: 'sd-ris' }); sdRisScelta(d, s, q.m, { chiuso: chiuso }, mio); return d; } }); }
      else if (q.tipo === 'quanti') { if (!(copia && chiuso)) P.push({ t: 'Quanti', f: function () { return copia ? spNumeriTot(s) : qd ? sdQuantiTesta(s, m, s.quantiDate, c, chiuso, false) : el('div', {}, [el('h3', { testo: q.titolo }), solo(q)]); } }); }
      else P.push({ t: q.tipo === 'stelle' ? 'Stelle' : 'Commenti', h: q.st.titolo || (q.tipo === 'testo' ? 'I commenti' : q.titolo), f: function () { return solo(q); } });
    });
    P.push({ t: 'Chi manca', f: function () { return sdMancaBox(s, 0); } });
    if (SP.tiPrima === undefined) SP.tiPrima = !!STATO.sdTiAperto[s.id];
    STATO.sdTiAperto[s.id] = true;
    var ti = m && c ? sdTuttiInsieme(s, m, { nomi: s.nomi, chiuso: chiuso, anteprima: true }) : null;
    if (ti) P.push({ t: 'Tutti', f: function () { return ti; } });
    var i = Math.min(SP.ris, P.length - 1), qui = P[i].t === 'Tutti';
    if (!qui) { STATO.sdTiAperto[s.id] = SP.tiPrima; SP.contato = false; }
    else if (!SP.contato) { SP.contato = true; A.chiama('tuttiInsieme', { sondaggio: s.id }).catch(function () {}); }   // la statistica di sempre (chi apre il quadro)
    spTesta(s, box);
    if (!c && !chiuso) box.appendChild(el('div', { classe: 'sd-soglia' }, [sdSvg('lucchetto'), el('b', { testo: s.risultati === 'chiusura' ? 'Risultati alla chiusura' : 'Risultati da ' + Math.ceil(s.totale / 2) + ' voti' }), el('span', { testo: s.votati + ' su ' + s.totale })]));
    var cq = chiuso ? sdContinuaRiquadro(s) : null; if (cq) box.appendChild(cq);
    if (chiuso && !copia) { var mmC = sdModMia(s); if (mmC) box.appendChild(mmC); }
    box.appendChild(el('div', { classe: 'sp-tab', role: 'group', 'aria-label': 'Risultati' }, P.map(function (x, j) { return el('button', { type: 'button', 'aria-pressed': j === i ? 'true' : 'false', 'data-ris': x.t, testo: x.t, onclick: function () { SP.ris = j; vai(); } }); })));
    pag = P[i]; var dentro = pag.f();
    box.appendChild(copia && chiuso && !i ? dentro : el('div', { classe: 'sp-card', 'data-pagina': pag.t }, [pag.h ? el('h3', { testo: pag.h }) : null, dentro]));
    var ind = i > 0 ? spB('Indietro', 'chiaro ind', function () { SP.ris = i - 1; vai(); }, 'indietro') : chiuso || SP.nonVota ? null : spB(s.mio ? 'Il tuo voto' : 'Vota', 'chiaro ind', function () { SP.vista = ''; vai(); }, 'al-voto');
    box.appendChild(el('div', { classe: 'sp-giu' }, [el('div', { classe: 'sp-due' }, [ind, i < P.length - 1 ? spB('Avanti', '', function () { SP.ris = i + 1; vai(); }, 'avanti') : spB('Chiudi', '', chiudi || sdAllElenco, 'fine')])]));
    var on = box.querySelector('.sp-tab [aria-pressed=true]'); if (on) on.parentNode.scrollLeft = Math.max(0, on.offsetLeft - 60);
  }
  function spNumeriTot(s) {
    var id = s.continua.data, q = (s.quantiDate && s.quantiDate[id] && s.quantiDate[id].si) || {}, fam = (s.conti && s.conti[id + ':si']) || 0;
    return el('div', {}, [el('h3', { testo: 'Quanti siamo fin qui' }), spAB(spVoci(s), q), el('p', { classe: 'sp-nota', testo: fam + (fam === 1 ? ' famiglia viene' : ' famiglie vengono') + ' · in tutto ' + sdCnSomma(q) })]);
  }
  function spBarre(s, m, c, mio, chiuso) {
    var testa = m.modo === 'perData' ? sdInTesta(m, c) : null, righe = m.modo === 'perData' ? m.righe : [{ id: '', voci: m.voci }];
    return el('div', {}, righe.map(function (r) {
      var pr = testa ? sdPuntiRiga(m, c, r) : null, lead = testa && (testa.id === r.id || (testa.pari && pr.pt === testa.pt && pr.si === testa.si)), tot = r.voci.reduce(function (t, v) { return t + (c[v.k] || 0); }, 0) || 1, d = r.d ? sdDataParti(r.d) : null;
      return el('div', { classe: 'sp-d' + (lead ? ' lead' : ''), 'data-riga': r.id || 'una' }, [
        d ? el('span', { classe: 'fg' }, [el('small', { testo: d.g.toUpperCase() }), el('b', { testo: d.n }), el('i', { testo: d.m + (d.o ? ' ' + d.o : '') })]) : null,
        el('div', { classe: 'dx' }, [lead ? el('span', { classe: 'top', testo: testa.pari ? 'PARI' : chiuso ? 'VINCE' : 'IN TESTA' }) : null,
          el('div', { classe: 'n' }, r.voci.map(function (v) { return el('span', { classe: mio.indexOf(v.k) >= 0 ? 'tu' : '', 'aria-label': SD_TXT[v.v] + ' ' + (c[v.k] || 0) + (mio.indexOf(v.k) >= 0 ? ', il tuo voto' : ''), testo: SD_TXT[v.v] + ' ' + (c[v.k] || 0) }); })),
          el('div', { classe: 'bar', 'aria-hidden': 'true' }, r.voci.map(function (v) { return el('i', { classe: v.v, style: 'width:' + (c[v.k] || 0) / tot * 100 + '%' }); })), r.prop ? sdPillProp(r.prop) : null])]);
    }).concat(mio.length ? [el('p', { classe: 'sp-nota', style: 'margin-top:8px', testo: 'Sottolineato in giallo: il tuo voto.' })] : []));
  }

  // ---------- quello che serve al voto: le stesse regole di sdDettaglio ----------
  function ctxDi(s) {
    STATO.sdSel = STATO.sdSel || {};
    var mio = function () { return (s.mio && s.mio.voto) ? s.mio.voto.slice() : []; };
    var bloccato = function () { return s.stato === 'aperto' && !!s.mio && STATO.sdCambia !== s.id; };
    if (STATO.sdSel[s.id] === undefined || bloccato()) STATO.sdSel[s.id] = mio();
    return {
      sel: function () { return STATO.sdSel[s.id]; }, setSel: function (x) { if (!VISTA.attiva) STATO.sdSel[s.id] = x; }, spento: !!VISTA.attiva, bloccato: bloccato,
      fatto: function () { return STATO.sdFatto && STATO.sdFatto.id === s.id ? STATO.sdFatto.tipo : null; },
      modifica: function () { STATO.sdCambia = s.id; STATO.sdFatto = null; STATO.sdSel[s.id] = mio(); },
      annulla: function () { STATO.sdCambia = null; STATO.sdFumetto = null; STATO.sdSel[s.id] = mio(); },
      proponi: function (x, bottone) {
        var url = x.fotoUrl; delete x.fotoUrl;
        return sdAzione('sondaggioProponi', Object.assign({ id: s.id }, x), bottone, function (r) {
          if (r.foto && url) STATO.sdFotoLocali[r.foto] = url;
          var m = sdModello(s);
          if (r.proposta && m && m.modo !== 'perData' && m.modo !== 'punti') STATO.sdSel[s.id] = sdTocca(m, STATO.sdSel[s.id] || [], r.proposta);
          toast(r.approvata ? '✓ Proposta aggiunta' : '✓ Proposta mandata: la vedono tutti dopo che la approva la rappresentante');
        });
      },
      togliProposta: function (pid, bottone) {
        sdAzione('sondaggioTogliProposta', { id: s.id, proposta: pid }, bottone, function () {
          STATO.sdSel[s.id] = (STATO.sdSel[s.id] || []).filter(function (k) { return k !== pid && k.indexOf(pid + ':') !== 0; }); toast('Proposta tolta'); }).catch(function () {});
      },
      invia: function (voto, bottone) {
        var tipo = !s.mio ? 'inviato' : !voto.length ? 'ritirato' : sdUguali(voto, s.mio.voto || []) ? 'confermato' : 'cambiato';
        var p = sdAzione('sondaggioVota', { id: s.id, voto: voto }, bottone, function () {
          var nonViene = s.continua && voto.some(function (k) { return /^[^:]+:no$/.test(k); });   // come prima: chi non viene trova «Abbiamo cambiato idea»
          STATO.sdFatto = nonViene ? null : { id: s.id, tipo: tipo }; if (nonViene) toast('Grazie: non venite'); STATO.sdCambia = null; delete STATO.sdSel[s.id]; spAzzera(); SP.id = s.id; spSu(); });
        if (!VISTA.attiva) bottone.textContent = 'Invio…';
        p.catch(function () {});
      }
    };
  }
  function perQuesto(s) { if (SP.id !== s.id) { spAzzera(); SP.id = s.id; } }
  // ---------- la finestra ----------
  function togli() { if (!FIN) return; var f = FIN; FIN = null; f.velo.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', f.tasto); spAzzera(); }
  function chiudi() {
    var casa = FIN && FIN.daHome; togli();
    if (casa) { STATO.sdPer = null; STATO.sdAperto = null; STATO.sdFatto = null; STATO.sdCambia = null; vaiA('home'); } else sdAllElenco();
  }
  function finestra(s) {
    if (!FIN) {
      var x = el('button', { type: 'button', classe: 'sp-chiudi', 'aria-label': 'Chiudi', testo: '✕', onclick: chiudi }), corpo = el('div', { classe: 'sp-app' });
      var foglio = el('div', { classe: 'sp-foglio', tabindex: '-1', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Sondaggio' }, [x, corpo]);
      var velo = el('div', { classe: 'sp-velo', onclick: function (e) { if (e.target === velo) chiudi(); } }, [foglio]);
      FIN = { velo: velo, corpo: corpo, daHome: A.daHome(), tasto: function (e) { if (e.key === 'Escape' && !document.querySelector('.velo-doc')) chiudi(); } };
      document.addEventListener('keydown', FIN.tasto); document.body.appendChild(velo); document.body.style.overflow = 'hidden';
      setTimeout(function () { try { foglio.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
    var y = FIN.id === s.id ? FIN.corpo.scrollTop : 0;
    FIN.id = s.id; FIN.usa = true; CHIUDI = chiudi; spDisegna(FIN.corpo, s, ctxDi(s), chiudi); FIN.corpo.scrollTop = y;
  }
  return {
    /** Al posto di sdDettaglio: la famiglia trova l'elenco con la finestra sopra; Rossana e le rappresentanti lo stesso voto dentro la pillola «Vota». */
    dettaglio: function (s, lista, dentro) {
      perQuesto(s);
      if (!dentro) { finestra(s); return sdElenco(lista); }
      togli(); perQuesto(s);
      var box = el('div', { classe: 'sp-app sp-dentro' });
      CHIUDI = function () { STATO.sdTab = 'ris'; vaiA('sondaggi', true); };
      spDisegna(box, s, ctxDi(s), CHIUDI);
      return box;
    },
    pagina: function (id) { if (id !== 'sondaggi' || !STATO.sdAperto) togli(); }
  };
};
