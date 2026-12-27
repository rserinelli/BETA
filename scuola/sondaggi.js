/* Sondaggi a finestra (v13.61 BETA). Cambia solo la presentazione: domande, conti, permessi e testi sono le funzioni dell'app, passate dal ponte A.
   v13.81 (Rossana, 24/12): UNA SCHERMATA SOLA per le famiglie. Niente passi, linguette, Indietro / Avanti, «Chi manca». Solo blu, azzurro e oro.
   v13.83 (Rossana, 24/12, 20:14): lo stesso per Rossana e le rappresentanti: prima chi manca (si tocca il nome), poi i risultati; le azioni in «Gestisci». */
window.SCUOLA_SONDAGGI = function (A) {
  'use strict';
  var el = A.el, STATO = A.STATO, VISTA = A.VISTA, SD_TXT = A.SD_TXT, sdAllElenco = A.sdAllElenco, sdBloccoScelta = A.sdBloccoScelta, sdCnData = A.sdCnData, sdCnDataCard = A.sdCnDataCard, sdCnSomma = A.sdCnSomma, sdConParte = A.sdConParte, sdConQD = A.sdConQD, sdContinuaDa = A.sdContinuaDa, sdContinuaRiquadro = A.sdContinuaRiquadro, sdDaConfermare = A.sdDaConfermare, sdDataParti = A.sdDataParti, sdDateRisposte = A.sdDateRisposte, sdDomande = A.sdDomande, sdHaSi = A.sdHaSi, sdIdeeNuove = A.sdIdeeNuove, sdInTesta = A.sdInTesta, sdLivPill = A.sdLivPill, sdMancaBox = A.sdMancaBox, sdMie = A.sdMie, sdModMia = A.sdModMia, sdModSotto = A.sdModSotto, sdModTitolo = A.sdModTitolo, sdModello = A.sdModello, sdNumeriChiusi = A.sdNumeriChiusi, sdOrdinePunti = A.sdOrdinePunti, sdPartecipaCaso = A.sdPartecipaCaso, sdParti = A.sdParti, sdPillProp = A.sdPillProp, sdPillTempo = A.sdPillTempo, sdPrincipale = A.sdPrincipale, sdPulisci = A.sdPulisci, sdPuntiRiga = A.sdPuntiRiga, sdQuandoVoto = A.sdQuandoVoto, sdQuantiTesta = A.sdQuantiTesta, sdRisScelta = A.sdRisScelta, sdRisposto = A.sdRisposto, sdRisultati = A.sdRisultati, sdStrato = A.sdStrato, sdSvg = A.sdSvg, sdTiUna = A.sdTiUna, sdTuttiInsieme = A.sdTuttiInsieme, sdUguali = A.sdUguali, sdAzione = A.sdAzione, sdTocca = A.sdTocca, sdElenco = A.sdElenco, sdMettiFoto = A.sdMettiFoto, sdTiColonne = A.sdTiColonne, sdMedia = A.sdMedia, sdCommentiBox = A.sdCommentiBox, sdModifiche = A.sdModifiche, sdTabIco = A.sdTabIco, sdDaVotare = A.sdDaVotare, sdGiorni = A.sdGiorni, sdPunti = A.sdPunti, toast = A.toast, vaiA = A.vaiA;
  var SOPRA = null, foglioFile = A.foglioFile;                          // 13.83: il foglio del voto sopra la finestra (il proprio o quello di una famiglia)
  var FIN = null, CHIUDI = null;                                        // la finestra aperta: { velo, corpo, id, daHome }
  function spCorpo() { return SOPRA ? SOPRA.corpo : FIN && FIN.usa ? FIN.corpo : null; }
  function spY() { var c = spCorpo(); return c ? c.scrollTop : window.pageYOffset; }
  function spVai(y) { var c = spCorpo(); if (c) c.scrollTop = y; else window.scrollTo(0, y); }
  function spSu() { var c = spCorpo(); if (c) c.scrollTop = 0; }
  // ===== UNA SCHERMATA SOLA (Rossana, 24/12, 17:47–18:01): si risponde; dopo il voto e a sondaggio chiuso la stessa forma: chi è in testa in grande,
  // la propria risposta con «Modifica», le altre date o scelte, e per ultimo, chiuso, «Chi ha risposto». Le regole non cambiano.
  var SP = {}; spAzzera();
  var GL = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'], ML = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], NB = '\u00a0';
  function spAzzera() { SP = { vista: '', vieni: false, ord: null, aperto: false }; }
  function spB(t, cl, fai, az) { return el('button', { type: 'button', classe: 'sp-b ' + (cl || ''), 'data-sp': az || null, onclick: fai }, [t]); }
  function spLk(t, fai, cl, az) { return el('button', { type: 'button', classe: 'sp-lk ' + (cl || ''), 'data-sp': az || null, testo: t, onclick: fai }); }
  function spNota(t) { return el('p', { classe: 'sp-nota', testo: t }); }
  function Maiu(t) { return String(t || '').replace(/^./, function (x) { return x.toUpperCase(); }); }
  /** «2 adulti · 1 bambino»: sempre distinti, mai solo il totale. */
  function spQuanti(voci, n) { return voci.filter(function (v) { return n && n[v.id]; }).map(function (v) { return n[v.id] + NB + sdTiUna(v.nome, n[v.id]); }).join(' · '); }
  function spAB(voci, n) { return el('div', { classe: 'sp-ab' }, voci.map(function (v) { var x = (n && n[v.id]) || 0; return el('div', { 'data-ab': v.nome }, [el('b', { testo: String(x) }), el('small', { testo: sdTiUna(v.nome, x) })]); })); }
  function spVoci(s) { return (sdStrato(s, 'quanti') || {}).voci || []; }
  /** «venerdì 15 gennaio, ore 20». */
  function spData(d) { var g = d && sdGiorni(d.data); return g ? GL[g.getDay()] + ' ' + g.getDate() + ' ' + ML[g.getMonth()] + (d.dalle ? ', ore' + NB + d.dalle.replace(/^0(\d)/, '$1').replace(/:00$/, '') : '') : (d && d.data) || ''; }
  function spNome(m, x, i) { return x.d ? Maiu(spData(x.d)) : x.nome || 'Foto ' + ((i === undefined ? m.voci.indexOf(x) : i) + 1); }
  function spFoglietto(d) { var p = sdDataParti(d); return el('span', { classe: 'fg', role: 'img', 'aria-label': spData(d) }, [el('small', { testo: p.g.toUpperCase() }), el('b', { testo: p.n }), el('i', { testo: p.m + (p.o ? ' ' + p.o : '') })]); }
  function spTesta(s, box) {
    var m = sdModello(s), g = s.stato === 'chiuso' ? sdGiorni(s.chiusoIl || s.chiude) : null, altro = [];
    if (s.livello === 'riservato') altro.push('riservato'); else if (s.livello === 'anonimo') altro.push('anonimo');
    if (m && m.multi && m.max && s.stato !== 'chiuso') altro.push('massimo' + NB + m.max + NB + 'scelte');
    box.appendChild(el('div', { classe: 'sp-cima' }, [el('h2', { testo: s.titolo }), el('p', { classe: 'sp-me' }, [g ? el('span', { testo: 'Chiuso ' + GL[g.getDay()] + ' ' + g.getDate() + ' ' + ML[g.getMonth()] }) : sdPillTempo(s), altro.length ? el('span', { testo: ' · ' + altro.join(' · ') }) : null])]));
  }
  /** Quando non si possono ancora vedere i risultati (ALLA CHIUSURA, DAL 50%). */
  function spQuando(s) { return s.risultati === 'chiusura' ? 'I risultati si vedono alla chiusura' : 'I risultati si vedono da ' + Math.ceil(s.totale / 2) + ' voti'; }
  function spDisegna(corpo, s, ctx, chiudi) {
    var vai = function (resta) { var y = spY(); spDisegna(corpo, s, ctx, chiudi); if (resta === true) spVai(y); else spSu(); };
    var box = el('div', { classe: 'sp' }), bloc = !!(ctx.bloccato && ctx.bloccato());
    corpo.innerHTML = ''; corpo.appendChild(box);
    SP.nonVota = s.stato !== 'chiuso' && (!s.io || (!s.mio && !s.puoVotare && !VISTA.attiva));   // docente non invitato, preside: solo guardare
    var esito = s.stato === 'chiuso' || SP.nonVota || SP.vista === 'ris' || (bloc && !s.continua);
    box.setAttribute('data-vista', esito ? 'ris' : 'voto');
    if (esito) spEsito(s, box, ctx, vai); else if (s.continua) spNumeri(s, box, ctx, vai, bloc); else spVoto(s, box, ctx, vai);
    var cima = box.querySelector('.sp-cima'); if (cima) box.style.setProperty('--cima', cima.offsetHeight + 'px');
  }
  // ---------- il voto: tutte le domande nella stessa schermata ----------
  /** «In quanti siete?» serve solo a chi ha detto almeno un Sì o un Mi adeguo (o ha scelto una data). */
  function spServeQuanti(princ, sel) {
    if (!princ || princ.tipo !== 'uno') return true;
    var m = princ.m, sc = sdParti(sel).scelte;
    if (m.modo === 'perData' || m.modo === 'bottoni') return sc.some(function (k) { return /(^|:)(si|forse)$/.test(k); });
    return !m.date || sc.length > 0;
  }
  function spVoto(s, box, ctx, vai) {
    var dom = sdDomande(s), princ = sdPrincipale(dom), sel = sdPulisci(s, ctx.sel() || []);
    ctx.setSel(sel); ctx.fermoLock = false; STATO.sdFumettoVisto[s.id] = true;   // «Mi adeguo» è spiegato dalla riga fissa, niente fumetto
    var ridisegna = function () { vai(true); };
    var p = sdParti(sel), vive = dom.filter(function (q) { return q.tipo !== 'quanti' || q === princ || spServeQuanti(princ, sel); });
    if (ctx.per) box.appendChild(ctx.per.testa); else spTesta(s, box);
    if (!s.mio && s.mioModifica && s.mioModifica.tipo === 'ritirato') box.appendChild(sdModMia(s));
    vive.forEach(function (q) {
      var tit = q.tipo === 'uno' ? (q.m.modo === 'bottoni' ? (q.m.domanda !== s.titolo ? q.m.domanda : '') : spTitolo(s, q.titolo, dom.length)) : q.titolo;
      var blocco = el('div', { classe: 'sp-card sd-blocco', 'data-domanda': q.tipo }), testa = el('h3', {}, [el('span', { testo: tit })]);
      blocco.appendChild(testa);
      if (q.tipo === 'uno') {
        blocco.classList.add('sp-scelta');
        sdBloccoScelta(s, q.m, blocco, testa, sel, null, ctx, ridisegna);
        if (q.m.tipo === 'sisenon') blocco.insertBefore(el('p', { classe: 'sp-le' }, [el('b', { testo: 'Mi adeguo:' }), q.m.date ? ' se vince questa data, ci siete.' : ' ti va bene quello che sceglie la maggioranza.']), blocco.firstChild);
        if (tit && !testa.parentNode) blocco.insertBefore(testa, blocco.firstChild);
        else if (!tit && testa.parentNode && testa.childNodes.length < 2) testa.remove();
      } else if (q.tipo === 'quanti') spConta(s, blocco, p.n, function (id, x) { ctx.setSel(sdConParte(sel, 'n:' + id + ':', x ? 'n:' + id + ':' + x : '')); ridisegna(); });
      else if (q.tipo === 'stelle') {
        var st = el('div', { classe: 'sd-stelle' });
        [1, 2, 3, 4, 5].forEach(function (v) { st.appendChild(el('button', { type: 'button', classe: p.s >= v ? 'on' : '', 'data-stella': String(v), 'aria-label': v + (v === 1 ? ' stella' : ' stelle'), 'aria-pressed': p.s === v ? 'true' : 'false',
          onclick: function () { if (ctx.spento) return; ctx.setSel(sdConParte(ctx.sel(), 's:', p.s === v ? '' : 's:' + v)); ridisegna(); } }, [sdSvg(p.s >= v ? 'stellaPiena' : 'stella')])); });
        blocco.appendChild(st);
      } else {
        var ta = el('textarea', { rows: '3', maxlength: '300', classe: 'sd-ta', 'aria-label': q.titolo, placeholder: q === princ ? 'Scrivi qui' : 'Scrivi qui (se vuoi)' });
        ta.value = p.t; ta.disabled = !!ctx.spento; ta.addEventListener('input', function () { ctx.setSel(sdConParte(ctx.sel(), 't:', ta.value.trim() ? 't:' + ta.value : '')); giu(); });
        blocco.appendChild(ta);
        if (s.livello === 'anonimo') blocco.appendChild(el('p', { classe: 'sp-le', testo: 'Anonimo: nessuno vede chi ha scritto.' }));
      }
      box.appendChild(blocco);
    });
    if (ctx.per) box.appendChild(ctx.per.nota);
    var piede = el('div', { classe: 'sp-giu' }); box.appendChild(piede);
    /** Quello che si manda: senza «quanti siete» se non c'è nessun Sì. */
    function daMandare() { var x = sdPulisci(s, ctx.sel() || []); return princ && princ.tipo !== 'quanti' && !spServeQuanti(princ, x) ? x.filter(function (k) { return !/^n:/.test(k); }) : x; }
    function giu() {
      var sl = daMandare(), ok = sdRisposto(princ, sl), mio = s.mio && s.mio.voto, uguale = mio && sdUguali(sl, mio), ritira = !!s.mio && !sl.length;
      piede.innerHTML = '';
      if (ctx.per) { ctx.per.piede(piede, sl, ok); return; }
      if (ctx.spento) piede.appendChild(spNota('In Visualizza come non si cambia niente.'));
      else if (s.mio && !ok && !ritira) piede.appendChild(spNota('Per ritirare il voto togli tutte le risposte, se no scegline una.'));
      var b = spB(ritira ? 'Ritira il voto' : !s.mio ? 'Invia il voto' : uguale ? 'Nessuna modifica' : 'Salva il nuovo voto', ritira ? 'rosso' : '', function (e) { ctx.invia(sl.slice(), e.currentTarget); }, 'invia');
      if (!ctx.spento && !ritira && (!ok || uguale)) b.disabled = true;
      piede.appendChild(b);
      if (s.mio) piede.appendChild(spLk('Annulla', function () { ctx.annulla(); vai(); }, '', 'annulla'));
      else if (SOPRA) return;
      else if (s.conti) piede.appendChild(spLk('Guarda come sta andando', function () { SP.vista = 'ris'; vai(); }, '', 'mostra'));
      else piede.appendChild(spNota(spQuando(s) + (s.risultati === 'chiusura' ? '.' : ': ora sono ' + s.votati + '.')));
    }
    giu();
  }
  /** Il titolo della domanda solo se dice qualcosa in più del titolo del sondaggio. */
  function spTitolo(s, t, quante) {
    var suo = (s.strati || []).some(function (x) { return x.titolo && x.titolo === t; });
    return t !== s.titolo && (suo || quante > 2) ? t : '';
  }
  function spConta(s, blocco, n, cambia) {
    spVoci(s).forEach(function (v) { var x = n[v.id] || 0;
      blocco.appendChild(el('div', { classe: 'sd-quanti', 'data-voce': v.id }, [el('b', { testo: v.nome }),
        el('button', { type: 'button', classe: 'sd-tondo-btn', 'aria-label': v.nome + ': uno in meno', testo: '−', onclick: function () { cambia(v.id, Math.max(0, x - 1)); } }), el('b', { classe: 'sd-qn', testo: String(x) }),
        el('button', { type: 'button', classe: 'sd-tondo-btn', 'aria-label': v.nome + ': uno in più', testo: '+', onclick: function () { cambia(v.id, Math.min(20, x + 1)); } })])); });
  }
  // ---------- la propria risposta ----------
  function spChi(s) {
    var mm = s.mioModifica && s.mioModifica.tipo !== 'ritirato' ? s.mioModifica : null;
    return { t: mm ? sdModTitolo(s, mm) : s.mio.mano ? 'Segnato dalla rappresentante' : s.mio.io ? '' : 'Ha votato ' + (s.mio.da || 'la tua famiglia'), s: mm ? sdModSotto(s, mm) : sdQuandoVoto(s.mio.quando), nota: mm && mm.nota };
  }
  function spTu(s, ctx, vai, m, capo) {
    if (!s.io) return null;
    if (!s.mio || !s.mio.voto) return s.stato === 'chiuso' ? el('div', { classe: 'sp-tu', 'data-tu': 'no' }, [el('span', { testo: 'Non avete votato.' })]) : null;
    var v = s.mio.voto, p = sdParti(v), voci = spVoci(s), qn = spQuanti(voci, p.n), f = [], piu = function (a, b) { f.push(el('span', {}, [el('b', { testo: a }), b ? ' ' + b : ''])); };
    if (m && (m.modo === 'perData' || (m.date && m.modo === 'lista'))) {
      var ci = capo.length === 1 && (m.modo === 'perData' ? v.indexOf(capo[0].id + ':si') >= 0 || v.indexOf(capo[0].id + ':forse') >= 0 : v.indexOf(capo[0].k) >= 0);
      if (capo.length === 1) piu(ci ? (qn ? 'Voi ci siete:' : 'Voi ci siete') : 'Voi non ci siete', ci ? qn : ''); else if (qn) piu('Siete:', qn);
    } else if (m && m.modo === 'bottoni') { var b = m.voci.filter(function (x) { return v.indexOf(x.k) >= 0; })[0]; if (b) piu('Hai risposto:', b.t); if (qn) piu('Siete:', qn); }
    else if (m && m.modo === 'punti') { var dat = m.voci.filter(function (x) { return sdMie(v, x.k); }).length; piu('Hai dato le stelle', 'a ' + dat + (dat === 1 ? ' risposta' : ' risposte')); }
    else if (m) { var mie = m.voci.filter(function (x) { return v.indexOf(x.k) >= 0; }); piu(capo.length === 1 && mie.length === 1 && mie[0] === capo[0] ? 'È anche la tua scelta' : 'Hai scelto:', capo.length === 1 && mie.length === 1 && mie[0] === capo[0] ? '' : mie.map(function (x) { return spNome(m, x); }).join(', ')); if (qn) piu('Siete:', qn); }
    else if (qn) piu('Siete:', qn);
    if (p.s) f.push(el('span', {}, [el('b', { testo: 'Il tuo voto:' }), ' ', spStelle(p.s)]));
    if (p.t) piu('Hai scritto:', '«' + p.t + '»');
    var g = spChi(s), chi = [g.t, g.s].filter(Boolean).join(' · '), idee = s.stato === 'aperto' ? sdIdeeNuove(s, v.slice()) : [];
    if (idee.length) f.push(el('span', { classe: 'idee', testo: idee.length === 1 ? 'C’è un’idea nuova da votare' : 'Ci sono ' + idee.length + ' idee nuove da votare' }));
    f.push(el('small', { testo: chi + (s.stato === 'aperto' && !s.cambia ? ' · il voto non si cambia' : '') }));
    if (g.nota) f.push(el('small', { testo: '«' + g.nota + '»' }));
    return el('div', { classe: 'sp-tu', 'data-gia': '1' }, [el('div', { classe: 'tx' }, f), s.stato === 'aperto' && s.cambia ? spB(idee.length ? 'Vota' : 'Modifica', 'chiaro', ctx.apri || function () { ctx.modifica(); SP.vista = ''; vai(); }, 'modifica') : null]);
  }
  function spStelle(n) { var x = el('span', { classe: 'sp-ss', role: 'img', 'aria-label': n + (n === 1 ? ' stella' : ' stelle') + ' su 5' }); for (var i = 1; i <= 5; i++) x.appendChild(el('i', { classe: i <= n ? 'si' : '', testo: '★' })); return x; }
  // ---------- chi è in testa ----------
  /** Le risposte in testa (più d'una = pari) e tutte le altre in ordine di voto: { capo, resto, pari }. */
  function spOrdine(s, m) {
    var c = s.conti, l = (m.modo === 'perData' ? m.righe : m.modo === 'punti' ? sdOrdinePunti(s, m).map(function (x) { return x.v; }) : m.voci).filter(function (x) { return !x.prop || x.prop.ok !== false; });
    var pt = function (x) { if (m.modo === 'perData') { var a = sdPuntiRiga(m, c, x); return [a.pt, a.si]; } if (m.modo === 'punti') { var b = sdPunti(c, x.k); return [b.tot, b.cinque]; } return [c[x.k] || 0, 0]; };
    l = l.map(function (x, i) { return { x: x, i: i, p: pt(x) }; }).sort(function (a, b) { return b.p[0] - a.p[0] || b.p[1] - a.p[1] || a.i - b.i; });
    var su = l[0] && l[0].p[0] ? l.filter(function (z) { return z.p[0] === l[0].p[0] && z.p[1] === l[0].p[1]; }) : [];
    return { capo: su.map(function (z) { return z.x; }), resto: l.slice(su.length).map(function (z) { return z.x; }), pari: su.length > 1 };
  }
  function spConteggio(s, m, x) {
    var c = s.conti;
    if (m.modo === 'perData') { var si = c[x.id + ':si'] || 0, f = c[x.id + ':forse'] || 0; return si + ' Sì' + (m.tipo !== 'sino' && f ? ' · ' + f + ' Mi' + NB + 'adeguo' : ''); }
    if (m.modo === 'punti') { var t = sdPunti(c, x.k).tot; return t + (t === 1 ? ' stella' : ' stelle'); }
    var n = c[x.k] || 0; return n + (n === 1 ? ' voto' : ' voti') + ' su ' + s.votati;
  }
  function spOro(et, dentro, cl) { return el('div', { classe: 'sp-te' + (cl ? ' ' + cl : ''), 'data-te': et }, [el('small', { classe: 'et', testo: et })].concat(dentro)); }
  function spCapo(s, princ, o) {
    var c = s.conti, chiuso = s.stato === 'chiuso', voci = spVoci(s), m = princ && princ.tipo === 'uno' ? princ.m : null;
    if (!c) return spOro(s.mio ? 'Voto inviato' : 'Risultati', [el('h3', { testo: spQuando(s) }), el('p', { testo: 'Finora ' + s.votati + ' su ' + s.totale })]);
    if (!s.votati) return spOro(chiuso ? 'Chiuso' : 'Per ora', [el('h3', { testo: chiuso ? 'Nessun voto' : 'Ancora nessun voto' })]);
    var tot = {}; voci.forEach(function (v) { tot[v.id] = c['n:' + v.id] || 0; });
    if (m && m.modo === 'bottoni') { var si = c.si || 0, a = c.forse || 0, no = c.no || 0;
      return spOro(chiuso ? 'Risultato' : 'Per ora', [el('h3', { testo: si + ' Sì' }), el('p', { testo: (m.tipo === 'sino' ? '' : a + ' Mi adeguo · ') + no + ' No' }), voci.length ? spAB(voci, tot) : null]); }
    if (m) {
      if (!o.capo.length) return spOro('Per ora', [el('h3', { testo: m.date ? 'Nessuna data ha ancora un Sì' : 'Ancora nessuna in testa' })]);
      var uno = o.capo[0], nomi = o.capo.map(function (x) { return spNome(m, x); }), qd = !o.pari && sdConQD(s, m) && s.quantiDate[uno.id || uno.k], foto = null;
      if (!o.pari && uno.foto) { foto = el('span', { classe: 'foto', role: 'img', 'aria-label': 'Foto: ' + nomi[0] }); sdMettiFoto(foto, s.id, uno.foto); }
      return spOro(o.pari ? 'Pari' : chiuso ? (m.date ? 'Si fa' : m.modo === 'punti' ? 'La più amata' : 'Ha vinto') : 'In testa', [el('h3', { testo: o.pari && nomi.length > 3 ? nomi.length + ' risposte alla pari' : nomi.join(' e ') }), el('p', { testo: spConteggio(s, m, uno) }),
        qd ? spAB(voci, qd[m.modo === 'perData' && m.tipo !== 'sino' ? 'sise' : 'si']) : voci.length && !m.date ? spAB(voci, tot) : null, foto], o.pari ? 'pari' : '');
    }
    if (princ && princ.tipo === 'stelle') { var md = sdMedia(c); return spOro(chiuso ? 'Risultato' : 'Per ora', [el('h3', { classe: 'gr', testo: md.txt }), spStelle(Math.round(md.media)), el('p', { testo: md.n + (md.n === 1 ? ' voto' : ' voti') })]); }
    if (princ && princ.tipo === 'quanti') return spOro(chiuso ? 'In tutto' : 'Per ora', [spAB(voci, tot), el('p', { testo: s.votati + ' su ' + s.totale + ' hanno risposto' })]);
    return spOro(chiuso ? 'Chiuso' : 'Per ora', [el('h3', { testo: s.votati + (s.votati === 1 ? ' risposta' : ' risposte') })]);
  }
  function spBarra(pezzi, tot) { return el('div', { classe: 'bar', 'aria-hidden': 'true' }, pezzi.map(function (x) { return el('i', { classe: x[0], style: 'width:' + Math.min(100, x[1] / (tot || 1) * 100) + '%' }); })); }
  function spAltre(s, m, o) {
    var c = s.conti, mio = (s.mio && s.mio.voto) || [], tutte = o.pari ? o.capo.concat(o.resto) : o.resto, mx = 1;
    if (m.modo === 'punti') tutte.concat(o.capo).forEach(function (x) { mx = Math.max(mx, sdPunti(c, x.k).tot); });
    if (!tutte.length) return null;
    return el('div', { classe: 'sp-al' }, tutte.map(function (x) {
      var d = x.d, tu = '', bar, n = c[x.k] || 0;
      if (m.modo === 'perData') { var t = x.voci.filter(function (v) { return mio.indexOf(v.k) >= 0; })[0]; tu = t ? 'Tu: ' + SD_TXT[t.v] : ''; bar = spBarra([['si', c[x.id + ':si'] || 0], ['forse', c[x.id + ':forse'] || 0]], s.votati); }
      else if (m.modo === 'punti') { var q = sdMie(mio, x.k); tu = q ? 'Tu: ' + q + ' ★' : ''; n = sdPunti(c, x.k).tot; bar = spBarra([['si', n]], mx); }
      else { tu = mio.indexOf(x.k) >= 0 ? 'Tu: sì' : ''; bar = spBarra([['si', n]], s.votati); }
      return el('div', { classe: 'sp-d', 'data-riga': x.id || x.k }, [d ? spFoglietto(d) : null, el('div', { classe: 'dx' }, [el('p', { classe: 'n' }, [el('span', { testo: d ? spConteggio(s, m, x).replace(/ su \d+$/, '') : spNome(m, x) }), el('span', { classe: 'v', testo: d ? tu : (m.modo === 'punti' ? n + ' ★' : String(n)) + (tu ? ' · ' + tu : '') })]), bar, x.prop ? sdPillProp(x.prop) : null])]);
    }));
  }
  // ---------- chi ha risposto: l'unico elenco con i nomi, chiuso, per ultimo ----------
  function spPiega(tit, az, dentro, apre) {
    var corpo = el('div', { classe: 'sp-pc', hidden: SP.aperto === az ? null : 'hidden' }, [dentro]);
    var b = el('button', { type: 'button', classe: 'sp-pb', 'data-sp': az, 'aria-expanded': SP.aperto === az ? 'true' : 'false', onclick: function () { var su = corpo.hidden; corpo.hidden = !su; b.setAttribute('aria-expanded', su ? 'true' : 'false'); SP.aperto = su ? az : false; if (su && apre) apre(); } }, [el('span', { testo: tit })]);
    return el('div', { classe: 'sp-pi' }, [b, corpo]);
  }
  /** Il nome nel quadro; per Rossana è un pulsante: cambia o ritira quel voto. */
  function spNomeRiga(nome, sotto, tocca) {
    var d = [nome, sotto ? el('small', { testo: sotto }) : null];
    return tocca ? [el('button', { type: 'button', classe: 'sp-nome', 'aria-label': 'Cambia il voto di ' + nome.replace(/^Tu · /, ''), onclick: tocca }, d)] : d;
  }
  function spQuadro(s, m) {
    var c = s.conti, nomi = s.nomi, cols = sdTiColonne(s, m, c), per = {}, el_ = [], voci = spVoci(s), qn = {}, io = s.io ? s.io.nome : null;
    var tocca = SP.tocca, tante = cols.length && (cols[0].tipo === 'data' || cols[0].tipo === 'dom' || m.modo === 'punti'), posto = {};   // una colonna per data o per idea; con le scelte una sola, «Scelta»
    Object.keys(nomi).forEach(function (k) { (nomi[k] || []).forEach(function (n) { var t = typeof n === 'string' ? n : n && n.t; if (!t) return; if (!per[t]) { per[t] = { nome: t, v: {}, chi: (n && n.s) || '' }; el_.push(per[t]); } per[t].v[k] = 1; }); });
    if (!el_.length || !cols.length) return null;
    (Array.isArray(s.distinta) ? s.distinta : []).forEach(function (x) { qn[x.nome] = spQuanti(voci, x.n); });
    cols.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return b.x.pt - a.x.pt || a.i - b.i; }).forEach(function (z, i) { posto[z.x.id] = i; });
    var RANGO = { si: 0, x: 0, forse: 1, no: 2, '': 3 }, TXT = { si: 'Sì', forse: 'Mi adeguo', no: 'No', x: 'Scelta', '': 'Nessuna risposta' };
    var teste = tante ? cols : [{ id: 'scelta', nome: 'Scelta' }], tab = el('table', { classe: 'sp-q' });
    var rango = function (r) { if (!tante) return Math.min.apply(null, cols.filter(function (x) { return x.cella(r); }).map(function (x) { return posto[x.id]; }).concat(99)); var v = cols.filter(function (x) { return x.id === SP.ord; })[0].cella(r); return m.modo === 'punti' ? 5 - v : RANGO[v]; };
    function riempi() {
      var ord = teste.some(function (x) { return x.id === SP.ord; });
      var l = el_.slice().sort(function (a, b) { var d = ord ? rango(a) - rango(b) : (b.nome === io) - (a.nome === io); return d || String(a.nome).localeCompare(String(b.nome), 'it'); });
      tab.innerHTML = '';
      tab.appendChild(el('thead', {}, [el('tr', {}, [el('th', {})].concat(teste.map(function (x) {
        var on = SP.ord === x.id, dp = x.d ? sdDataParti(x.d) : null, nome = x.d ? spData(x.d) : x.tipo === 'dom' ? 'Risposta' : x.nome;
        return el('th', { 'aria-sort': on ? 'other' : 'none' }, [el('button', { type: 'button', 'data-ord': x.id, 'aria-pressed': on ? 'true' : 'false', 'aria-label': (on ? 'Togli l’ordine per ' : 'Ordina per ') + nome, onclick: function () { SP.ord = on ? null : x.id; riempi(); var b = tab.querySelector('[data-ord="' + x.id + '"]'); if (b) b.focus({ preventScroll: true }); } }, [dp ? el('span', {}, [dp.g.toUpperCase(), el('br'), dp.n]) : el('span', { testo: nome }), el('i', { 'aria-hidden': 'true' })])]);
      })))]));
      tab.appendChild(el('tbody', {}, l.map(function (r) {
        return el('tr', { classe: r.nome === io ? 'io' : '', 'data-chi': r.nome }, [el('td', {}, spNomeRiga(r.nome === io ? 'Tu · ' + r.nome : r.nome, [qn[r.nome], r.chi].filter(Boolean).join(' · '), tocca && tocca(r.nome)))].concat(tante ? cols.map(function (x) {
          var v = x.cella(r), cel;
          if (m.modo === 'punti') cel = el('span', { classe: 'd ' + (v ? 'st' : 'nulla'), testo: v ? v + '★' : '–' });
          else { cel = el('span', { classe: 'd ' + (v || 'nulla'), role: 'img', 'aria-label': TXT[v] }); cel.appendChild(v === 'x' ? sdTabIco('si', 15) : v ? sdTabIco(v, 15) : document.createTextNode('–')); }
          return el('td', { classe: SP.ord === x.id ? 'qui' : '' }, [cel]);
        }) : [el('td', {}, cols.filter(function (x) { return x.cella(r); }).map(function (x) { return el('div', { testo: x.nome === 'Foto' ? 'Foto ' + (cols.indexOf(x) + 1) : x.nome }); }))]));
      })));
    }
    riempi();
    var largo = tante && cols.length > (m.modo === 'punti' || window.innerWidth < 360 ? 3 : 4), md = tocca ? null : sdModifiche(s, false);
    return el('div', {}, [el('div', { classe: largo ? 'sp-scorri' : '' }, [tab]), md]);
  }
  function spChiHaRisposto(s, m) {
    var tit = 'Chi ha risposto · ' + s.votati + ' su ' + s.totale, conta = function () { if (!SP.contato) { SP.contato = true; A.chiama('tuttiInsieme', { sondaggio: s.id }).catch(function () {}); } };   // la statistica di sempre (chi apre il quadro)
    var q = m && s.conti && s.nomi && typeof s.nomi === 'object' ? (s.continua ? spConfronto(s, m) : spQuadro(s, m)) : null;
    return q ? spPiega(tit, 'tutti', q, conta) : s.conti ? el('p', { classe: 'sp-nota sp-quante', testo: 'Hanno risposto ' + s.votati + ' su ' + s.totale }) : null;
  }
  /** Nella copia «· quanti siamo» il confronto con prima è quello dell'app. */
  function spConfronto(s, m) { var era = STATO.sdTiAperto[s.id]; STATO.sdTiAperto[s.id] = true; var t = sdTuttiInsieme(Object.assign({}, s, { manca: null }), m, { nomi: s.nomi, chiuso: s.stato === 'chiuso', anteprima: true }); STATO.sdTiAperto[s.id] = era; return t; }
  function spCommenti(s) { return Array.isArray(s.commenti) && s.commenti.length ? spPiega('Commenti · ' + s.commenti.length, 'commenti', sdCommentiBox(s, false)) : null; }
  // ---------- l'esito: mentre è aperto (dopo il voto, o guardando) e a sondaggio chiuso ----------
  function spEsito(s, box, ctx, vai) {
    var chiuso = s.stato === 'chiuso', dom = sdDomande(s), princ = sdPrincipale(dom), m = princ && princ.tipo === 'uno' ? princ.m : null, c = s.conti, metti = function (x) { if (x) box.appendChild(x); };
    var o = m && c && m.modo !== 'bottoni' ? spOrdine(s, m) : { capo: [], resto: [], pari: false };
    spTesta(s, box);
    if (chiuso) metti(sdContinuaRiquadro(s));
    if (s.continua) {                                                    // la copia «· quanti siamo»: chiusa, o guardata da chi non vota
      metti(sdCnDataCard(sdCnData(s)));
      if (chiuso) metti(sdNumeriChiusi(s)); else if (c) metti(spNumeriTot(s)); else metti(spCapo(s, null, o));
      metti(spChiHaRisposto(s, m));
    } else {
      metti(spCapo(s, princ, o));
      metti(spTu(s, ctx, vai, m, o.capo));
      if (m && c && s.votati && m.modo !== 'bottoni') metti(spAltre(s, m, o));
      if (c) spStelleBox(s, dom, princ, metti);
      metti(spCommenti(s)); metti(spChiHaRisposto(s, m));
    }
    if (!chiuso && !SP.nonVota && !s.mio) box.appendChild(el('div', { classe: 'sp-giu' }, [spB('Vota', '', function () { SP.vista = ''; vai(); }, 'al-voto')]));
  }
  function spStelleBox(s, dom, princ, metti) {
    var c = s.conti;
    if (princ && princ.tipo === 'stelle') metti(el('div', { classe: 'sp-al' }, [5, 4, 3, 2, 1].map(function (n) { var k = c['s:' + n] || 0; return el('div', { classe: 'sp-d' }, [el('div', { classe: 'dx' }, [el('p', { classe: 'n' }, [el('span', { testo: n + ' ★' }), el('span', { classe: 'v', testo: String(k) })]), spBarra([['si', k]], s.votati)])]); })));
    dom.forEach(function (q) { if (q.tipo === 'stelle' && q !== princ) { var md = sdMedia(c); metti(el('div', { classe: 'sp-al' }, [el('div', { classe: 'sp-d' }, [el('div', { classe: 'dx' }, [el('p', { classe: 'n' }, [el('span', { testo: q.titolo }), el('span', { classe: 'v', testo: md.n ? md.txt + ' ★' : '–' })])])])])); } });
  }
  function spNumeriTot(s) {
    var id = s.continua.data, q = (s.quantiDate && s.quantiDate[id] && s.quantiDate[id].si) || {}, fam = (s.conti && s.conti[id + ':si']) || 0;
    return spOro('Quanti siamo', [spAB(spVoci(s), q), el('p', { testo: fam + (fam === 1 ? ' famiglia viene' : ' famiglie vengono') })]);
  }
  function spGia(s, ctx, righe) {
    var g = spChi(s);
    return el('div', { classe: 'sp-tu', 'data-gia': '1' }, [el('div', { classe: 'tx' }, righe.concat([el('small', { testo: [g.t, g.s].filter(Boolean).join(' · ') }), g.nota ? el('small', { testo: '«' + g.nota + '»' }) : null]))]);
  }
  // ---------- il secondo sondaggio, «· quanti siamo»: la data è fissata, si cambia SOLO quanti siete ----------
  function spNumeri(s, box, ctx, vai, bloc) {
    var id = s.continua.data, voci = spVoci(s), n = sdParti((s.mio && s.mio.voto) || []).n, ha = sdHaSi(s), caso = SP.vieni ? null : sdPartecipaCaso(s), cambio = !bloc && (s.mio || SP.vieni), giu = el('div', { classe: 'sp-giu' });
    var via = function (e) { ctx.invia([id + ':no'], e.currentTarget); };
    var vieni = function () { ctx.modifica(); SP.vieni = true; ctx.setSel([id + ':si']); vai(); };
    var sotto = function () { if (SOPRA) return; if (s.conti) { box.appendChild(spNumeriTot(s)); var q = spChiHaRisposto(s, sdModello(s)); if (q) box.appendChild(q); } else giu.appendChild(spNota(spQuando(s) + '.')); };
    spTesta(s, box); if (s.continua.da || s.continua.titolo) box.appendChild(sdContinuaDa(s)); box.appendChild(sdCnDataCard(sdCnData(s)));
    if (caso && bloc || caso === 'mai') {
      if (caso === 'confermato') {
        box.appendChild(spGia(s, ctx, [el('span', {}, [el('b', { testo: 'Avete detto che non venite' })])]));
        giu.appendChild(spB('Abbiamo cambiato idea: veniamo', 'vd', vieni, 'veniamo'));
      } else {
        box.appendChild(el('div', { classe: 'sp-card', 'data-partecipa': caso }, [el('h3', { testo: 'Vuoi partecipare?' }), el('p', { classe: 'sp-nota', style: 'text-align:left', testo: caso === 'no' ? 'Nel sondaggio di prima avevi detto No. Se adesso potete venire, dillo qui.' : 'Nel sondaggio di prima non avevate risposto. Venite?' })]));
        giu.appendChild(spB(caso === 'no' ? '✓ Sì, veniamo anche noi' : '✓ Sì, veniamo', 'vd', vieni, 'veniamo'));
        giu.appendChild(spB(caso === 'no' ? 'No, confermo che non veniamo' : 'No, non veniamo', 'chiaro', via, 'non-veniamo'));
      }
      sotto(); box.appendChild(giu); return;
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
    } else box.appendChild(spGia(s, ctx, [el('span', {}, [el('b', { testo: 'Voi ci siete:' }), ' ' + (spQuanti(voci, n) || 'quanti non l’hai ancora detto')])]));
    if (s.cambia || sdDaConfermare(s)) giu.appendChild(spB('Cambia quanti siete', 'chiaro', function () { ctx.modifica(); vai(); }, 'modifica'));
    else giu.appendChild(el('p', { classe: 'sp-nota', testo: 'In questo sondaggio il voto non si cambia.' }));
    sotto(); box.appendChild(giu);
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
          STATO.sdFatto = nonViene ? null : { id: s.id, tipo: tipo }; if (nonViene) toast('Grazie: non venite'); STATO.sdCambia = null; delete STATO.sdSel[s.id]; if (SOPRA) STATO.sdPer = null; else { spAzzera(); SP.id = s.id; spSu(); }
          if (!nonViene) toast({ inviato: 'Voto inviato. Grazie!', cambiato: 'Voto cambiato. Grazie!', confermato: 'Voto confermato. Grazie!', ritirato: 'Voto ritirato' }[tipo]); });
        if (!VISTA.attiva) bottone.textContent = 'Invio…';
        p.catch(function () {});
      }
    };
  }
  function perQuesto(s) { if (SP.id !== s.id) { spAzzera(); SP.id = s.id; } }
  // ---------- la finestra ----------
  function togliSopra() { if (SOPRA) { SOPRA.velo.remove(); SOPRA = null; } }
  function togli() { togliSopra(); if (!FIN) return; var f = FIN; FIN = null; f.velo.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', f.tasto); spAzzera(); }
  function chiudi() {
    var casa = FIN && FIN.daHome; togli();
    if (casa) { STATO.sdPer = null; STATO.sdAperto = null; STATO.sdFatto = null; STATO.sdCambia = null; vaiA('home'); } else sdAllElenco();
  }
  function finestra(s, gestisce) {
    if (!FIN) {
      var x = el('button', { type: 'button', classe: 'sp-chiudi', 'aria-label': 'Chiudi', testo: '✕', onclick: chiudi }), corpo = el('div', { classe: 'sp-app' });
      var foglio = el('div', { classe: 'sp-foglio', tabindex: '-1', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Sondaggio' }, [x, corpo]);
      var velo = el('div', { classe: 'sp-velo', onclick: function (e) { if (e.target === velo) chiudi(); } }, [foglio]);
      FIN = { velo: velo, corpo: corpo, daHome: A.daHome(), tasto: function (e) { if (e.key !== 'Escape' || document.querySelector('.velo-doc')) return; if (SOPRA) chiudiSopra(); else chiudi(); } };
      document.addEventListener('keydown', FIN.tasto); document.body.appendChild(velo); document.body.style.overflow = 'hidden';
      setTimeout(function () { try { foglio.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
    var y = FIN.id === s.id ? FIN.corpo.scrollTop : 0;
    FIN.id = s.id; FIN.usa = true; CHIUDI = chiudi; if (gestisce) gDisegna(s); else spDisegna(FIN.corpo, s, ctxDi(s), chiudi); FIN.corpo.scrollTop = y;
  }
  // ===== 13.83: LA GESTIONE (Rossana e le rappresentanti), una schermata: idee da approvare · chi manca · chi è in testa · il proprio voto · le altre risposte · chi ha risposto.
  // I permessi, i messaggi e le azioni sono quelli dell'app. STATO.sdPer dice quale foglio del voto sta aperto sopra: { id, k ('io' o la famiglia), sel, nota }.
  function gApri(s, k) {
    STATO.sdPer = { id: s.id, k: k, sel: null, nota: '' };
    if (k === 'io') { STATO.sdSel = STATO.sdSel || {}; delete STATO.sdSel[s.id]; STATO.sdCambia = s.mio && !s.continua ? s.id : null; }
    gSopra(s);
  }
  function chiudiSopra() { STATO.sdPer = null; STATO.sdCambia = null; if (STATO.sdSel && FIN) delete STATO.sdSel[FIN.id]; togliSopra(); }
  function gSopra(s) {
    var per = STATO.sdPer;
    if (!per || per.id !== s.id || (per.k !== 'io' && !A.sdPuoPer(s))) { STATO.sdPer = null; togliSopra(); return; }
    if (!SOPRA) {
      var x = el('button', { type: 'button', classe: 'sp-chiudi', 'aria-label': 'Chiudi', testo: '✕', onclick: chiudiSopra }), corpo = el('div', { classe: 'sp-app' });
      var foglio = el('div', { classe: 'sp-foglio', tabindex: '-1', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Il voto' }, [x, corpo]);
      var velo = el('div', { classe: 'sp-velo sp-sopra', onclick: function (e) { if (e.target === velo) chiudiSopra(); } }, [foglio]);
      SOPRA = { velo: velo, corpo: corpo }; document.body.appendChild(velo);
      setTimeout(function () { try { foglio.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
    var y = SOPRA.corpo.scrollTop;
    if (per.k === 'io') { var c = ctxDi(s); c.annulla = chiudiSopra; SP.vista = ''; spDisegna(SOPRA.corpo, s, c, chiudiSopra); }
    else gVotoDi(s);
    if (SOPRA) SOPRA.corpo.scrollTop = y;
  }
  /** Il voto di una famiglia (13.16): il sondaggio come lo vede lei, la nota facoltativa, la traccia la scrive lo script. */
  function gVotoDi(s) {
    var per = STATO.sdPer, x = s.gestione.tutti.filter(function (e) { return e.k === per.k; })[0], v = (s.gestione.voti || []).filter(function (e) { return e.k === per.k; })[0] || null;
    if (!x) { chiudiSopra(); return; }
    if (per.sel === null) per.sel = v ? v.voto.slice() : [];
    var s2 = Object.assign({}, s, { stato: 'aperto', cambia: true, puoVotare: true, io: { k: x.k, nome: x.nome, docente: x.docente }, mioModifica: null, mio: x.votato ? { voto: v ? v.voto : null, da: v ? v.da : '', quando: v ? v.quando : '', mano: !!(v && v.mano) } : null });
    if (Array.isArray(s.proposte)) s2.proposte = s.proposte.filter(function (p) { return p.ok || (p.da && p.da === x.nome); }).map(function (p) { return Object.assign({}, p, { mia: false, puoTogliere: false }); });
    var conferma = !!s.continua && !!v && !(new Date(v.quando) > new Date(s.pubblicato)), corpo = SOPRA.corpo;
    var adesso = !x.votato ? 'Non ha ancora votato' : !v ? 'Ha già votato' : 'Adesso: ' + [A.sdVotoTesto(s, v.voto), [v.da, sdQuandoVoto(v.quando)].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
    var testa = el('div', { classe: 'sp-cima' }, [el('h2', { testo: (x.votato ? 'Il voto di ' : 'Voto per ') + x.nome }), el('p', { classe: 'sp-me', testo: s.titolo }), el('p', { classe: 'sp-me', testo: adesso + (s.stato === 'chiuso' ? ' · Sondaggio chiuso: cambia anche il risultato.' : '') })]);
    var campo = el('input', { classe: 'sd-in', type: 'text', maxlength: '120', placeholder: 'Scrivi qui (se vuoi)', 'aria-label': 'Nota', 'data-campo': 'perNota' }); campo.value = per.nota || '';
    var pronte = [[x.docente ? 'Richiesta della maestra' : 'Richiesta del genitore', (x.votato ? 'Cambiato' : 'Inserito') + ' su richiesta ' + (x.docente ? 'della maestra' : 'del genitore')], ['Errore di voto', 'Corretto un errore di voto']];
    var scelte = el('div', { classe: 'scelte' }), accendi = function () { pronte.forEach(function (t, i) { var b = scelte.children[i], on = campo.value === t[1]; b.className = on ? 'on' : ''; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); };
    pronte.forEach(function (t) { scelte.appendChild(el('button', { type: 'button', testo: t[0], onclick: function () { campo.value = campo.value === t[1] ? '' : t[1]; per.nota = campo.value; accendi(); } })); });
    campo.addEventListener('input', function () { per.nota = campo.value; accendi(); }); accendi();
    var nota = el('div', { classe: 'sd-card sd-per-nota' }, [el('b', {}, ['Nota ', el('span', { testo: '(se vuoi)' })]), scelte, campo, el('small', { testo: s.livello === 'pubblico' ? 'La vedono tutti (sondaggio pubblico)' : A.sdVice() ? 'La vedono solo le rappresentanti' : 'La vedi solo tu' })]);
    var manda = function (voto, bottone, f) {
      sdAzione('sondaggioSegna', { id: s.id, chi: x.k, voto: voto, nota: per.nota || '' }, bottone, function () {
        if (f) f.chiudi(); STATO.sdPer = null; toast(voto.length ? '✓ Voto di ' + x.nome + ' salvato' : 'Voto di ' + x.nome + ' ritirato'); }).catch(function () {});
    };
    var ctx = {
      sel: function () { return per.sel || []; }, setSel: function (y) { per.sel = y; }, spento: !!VISTA.attiva,
      proponi: s.stato !== 'aperto' ? null : function (y, bottone) {
        var url = y.fotoUrl; delete y.fotoUrl;
        return sdAzione('sondaggioProponi', Object.assign({ id: s.id, chi: x.k }, y), bottone, function (r) {
          if (r.foto && url) STATO.sdFotoLocali[r.foto] = url;
          var m = sdModello(s2); if (r.proposta && m && m.modo !== 'perData' && m.modo !== 'punti') per.sel = sdTocca(m, per.sel || [], r.proposta);
          toast('✓ Proposta aggiunta per ' + x.nome);
        });
      },
      per: { testa: testa, nota: nota, piede: function (piede, sl, ok) {
        var uguale = v && sdUguali(sl, v.voto), b = spB(uguale ? (conferma ? 'Conferma il voto di ' + x.nome : 'Nessuna modifica') : 'Salva il voto di ' + x.nome, '', function (e) { manda(sl.slice(), e.currentTarget); }, 'salva-voto');
        if (ctx.spento) piede.appendChild(spNota('In Visualizza come non si cambia niente.'));
        if (!ok || (uguale && !conferma) || ctx.spento) b.disabled = true;
        piede.appendChild(b);
        if (x.votato && !ctx.spento) piede.appendChild(spLk('Ritira il voto', function () { A.sdChiedi('Ritirare il voto di ' + x.nome + '?', 'Sì, ritira il voto', function (bt, f) { manda([], bt, f); }); }, 'no', 'ritira-voto'));
      } }
    };
    var disegna = function (resta) { var y = SOPRA ? SOPRA.corpo.scrollTop : 0, box = el('div', { classe: 'sp', 'data-vista': 'voto', 'data-perfam': x.k }); corpo.innerHTML = ''; corpo.appendChild(box); spVoto(s2, box, ctx, disegna); if (resta === true) corpo.scrollTop = y; };
    disegna();
  }
  /** Toccando chi non ha votato: ricordaglielo, o metti il voto per lui. */
  function gPersona(s, x) {
    var num = s.stato === 'aperto' && x.genitori.some(function (p) { return p.numero; }), puo = A.sdPuoPer(s), f;
    if (!num && puo) return gApri(s, x.k);
    if (num && !puo) return A.sdGiro(s, [x]);
    if (!num) return toast('Nel foglio non c’è il numero di ' + x.nome);
    f = foglioFile([el('h3', { testo: x.nome + ' non ha ancora votato' }), el('button', { type: 'button', classe: 'sd-btn wa', 'data-sp': 'ricorda-uno', testo: 'Ricorda su WhatsApp', onclick: function () { f.chiudi(); A.sdGiro(s, [x]); } }),
      el('button', { type: 'button', classe: 'sd-btn2', style: 'width:100%;margin-top:8px', 'data-sp': 'metti-voto', testo: 'Metti il voto per ' + x.nome, onclick: function () { f.chiudi(); gApri(s, x.k); } }), el('button', { type: 'button', classe: 'link-piccolo', testo: 'Annulla', onclick: function () { f.chiudi(); } })]);
  }
  function gNomi(s, l) {
    var ric = (STATO.sdRicordati || {})[s.id] || {};
    return el('div', { classe: 'sp-nomi' }, l.map(function (x) {
      var io = s.io && s.io.k === x.k, nome = x.nome + (x.docente ? ' · maestra' : '');
      if (io && s.stato === 'aperto') return el('button', { type: 'button', classe: 'io', 'data-manca': x.k, testo: 'Tu · vota', onclick: function () { gApri(s, 'io'); } });
      if (s.stato !== 'aperto' && !A.sdPuoPer(s)) return el('span', { 'data-manca': x.k, testo: nome });
      return el('button', { type: 'button', classe: ric[x.k] ? 'ric' : '', 'data-manca': x.k, 'aria-label': nome + (ric[x.k] ? ', ricordato oggi' : ''), testo: (ric[x.k] ? '✓ ' : '') + nome, onclick: function () { gPersona(s, x); } });
    }));
  }
  /** 14.22 (Rossana, 27/12, 13:43): «Notifica a chi manca», una volta al giorno; WhatsApp resta sotto per le famiglie che non hanno acceso le notifiche. */
  function gNotifica(s) {
    var n = s.gestione && s.gestione.notif;
    if (!n || s.stato !== 'aperto' || (!n.famiglie && !n.oggi)) return null;
    var b = spB(n.oggi ? '✓ Notifica mandata' : 'Notifica a chi manca', 'nota' + (n.oggi ? ' fatta' : ''), function () {
      A.sdAzione('sondaggioNotifica', { id: s.id }, b, function (r) { toast(A.esitoNotifica(r.notifica)); }).catch(function () {});
    }, 'notifica');
    if (n.oggi) b.disabled = true; else b.appendChild(el('small', { testo: A.famiglieNotif(n.famiglie, s.gestione.manca.length) + A.notifDopo() }));
    return b;
  }
  function gManca(s, l) {
    if (!l.length) return el('div', { classe: 'sp-ma fatto', testo: s.votati ? '✓ Hanno votato tutti' : 'Nessuno da invitare' });
    var altri = l.filter(function (x) { return !(s.io && s.io.k === x.k); }), solo = altri.length === 1;
    var notif = altri.length ? gNotifica(s) : null;
    return el('div', { classe: 'sp-ma', 'data-mancano': String(l.length) }, [el('h3', {}, [l.length === 1 ? 'Manca 1 voto ' : 'Mancano ' + l.length + ' voti ', el('span', { testo: 'su ' + s.totale })]), gNomi(s, l), notif,
      altri.length ? spB('Ricorda ' + (solo ? 'a ' + altri[0].nome : 'a tutti') + ' su WhatsApp', notif ? 'chiaro' : '', function () { A.sdGiro(s, altri); }, 'ricorda') : null,
      altri.length ? spLk('Scrivi nel gruppo', function () { A.sdFoglioWa('Testo per il gruppo', A.sdTestoGruppo(s), 'Apri WhatsApp'); }, '', 'gruppo') : null]);
  }
  function gAvviso(forte, sotto, testo, fai, az) { return el('div', { classe: 'sp-av' }, [el('p', {}, [el('b', { testo: forte }), sotto || null]), spB(testo, '', fai, az)]); }
  function gGestisci(s) {
    var az = A.sdAzioniAdmin(s), f;
    Array.prototype.forEach.call(az.querySelectorAll('[data-azione="Vota per una famiglia"],.sd-cn-az'), function (n) { n.remove(); });   // il voto si apre dai nomi, «Continua» sta sotto il risultato
    f = foglioFile([el('h3', { testo: 'Gestisci' }), az, el('button', { type: 'button', classe: 'link-piccolo', testo: 'Annulla', onclick: function () { f.chiudi(); } })]);
    az.addEventListener('click', function (e) { if (e.target.closest('[data-azione]')) setTimeout(f.chiudi, 0); });
  }
  function gDisegna(s0) {
    var tutti = (s0.gestione && s0.gestione.tutti) || [], puo = A.sdPuoPer(s0), s = Object.assign({}, s0, { nomi: A.sdNomiAdmin(s0) || s0.nomi });   // i nomi: pubblici e riservati; negli anonimi non ci sono
    var corpo = FIN.corpo, box = el('div', { classe: 'sp sp-gest', 'data-vista': 'gestione' }), metti = function (x) { if (x) box.appendChild(x); };
    var chiuso = s.stato === 'chiuso', dom = sdDomande(s), princ = sdPrincipale(dom), m = princ && princ.tipo === 'uno' ? princ.m : null, c = s.conti, manca = ((s.gestione && s.gestione.manca) || []).slice();
    var o = m && c && m.modo !== 'bottoni' ? spOrdine(s, m) : { capo: [], resto: [], pari: false }, mio = s.io ? s.io.k : null, apriIo = function () { gApri(s0, 'io'); };
    manca.sort(function (a, b) { return (b.k === mio) - (a.k === mio); });
    corpo.innerHTML = ''; corpo.appendChild(box); SP.nonVota = false;
    SP.tocca = puo ? function (nome) { var x = tutti.filter(function (e) { return e.nome === nome; })[0]; return !x ? null : x.k === mio && !chiuso && s.cambia ? apriIo : function () { gApri(s0, x.k); }; } : null;
    spTesta(s, box);
    if (A.sdVistaRapp()) metti(spNota('In Visualizza come non si cambia niente.'));
    if (s.livello === 'riservato') metti(el('p', { classe: 'sp-le', testo: A.sdVice() || A.sdVistaRapp() ? 'Chi ha votato cosa lo vedono solo le rappresentanti.' : 'Chi ha votato cosa lo vedi solo tu.' }));
    if (s.continua) metti(sdContinuaDa(s));
    metti(sdContinuaRiquadro(s));
    if (A.sdUscitoDaPoco(s)) metti(gAvviso('Uscito da solo alle ' + String(s.esce).slice(11, 16), 'mandalo nel gruppo', 'Manda', function () { A.sdFoglioPubblicato(s0); }, 'manda-uscito'));
    if (s.nuove && !chiuso) metti(gAvviso(s.nuove === 1 ? '1 proposta nuova' : s.nuove + ' proposte nuove', '', 'Avvisa il gruppo', function () { A.sdFoglioNuovaProposta(s0); }, 'avvisa'));
    if (STATO.sdCondividi === s.id) { STATO.sdCondividi = null; setTimeout(function () { A.sdFoglioPubblicato(s0); }, 50); }
    if (STATO.sdNuovaProp === s.id) { STATO.sdNuovaProp = null; setTimeout(function () { A.sdFoglioNuovaProposta(s0); }, 50); }
    var idee = Array.isArray(s.proposte) ? s.proposte : [], attesa = idee.filter(function (p) { return !p.ok; }), viste = idee.filter(function (p) { return p.ok; });
    if (attesa.length) metti(A.sdProposteAdmin(Object.assign({}, s, { proposte: attesa })));
    if (!chiuso) metti(gManca(s0, manca));
    // il risultato
    if (s.continua) { metti(sdCnDataCard(sdCnData(s))); if (chiuso && A.sdStep16()) metti(A.sdCambiAdmin(s0)); else if (c) metti(spNumeriTot(s)); }
    else metti(spCapo(s, princ, o));
    if (chiuso && s.puoContinuare && A.sdStep16()) metti(el('div', { classe: 'sp-cont' }, [spB('Continua solo per i numeri', '', function () { A.sdFoglioContinua(s0); }, 'continua')]));
    if (s.io && !chiuso && s.continua && (sdDaConfermare(s) || sdPartecipaCaso(s) === 'no')) metti(gAvviso('Tu', sdHaSi(s) ? 'siete ancora così?' : 'venite?', 'Rispondi', apriIo, 'mio-voto'));
    else if (s.io && s.mio && s.mio.voto) metti(spTu(s, { apri: apriIo }, null, m, o.capo));
    if (!s.continua) {
      if (m && c && s.votati && m.modo !== 'bottoni') metti(spAltre(s, m, o));
      if (c) spStelleBox(s, dom, princ, metti);
    }
    if (Array.isArray(s.commenti) && s.commenti.length) metti(spPiega('Commenti · ' + s.commenti.length, 'commenti', sdCommentiBox(s, true)));
    // i nomi: il quadro se si può, se no l'elenco da toccare
    var q = m && c && s.nomi && typeof s.nomi === 'object' && Object.keys(s.nomi).length ? (s.continua ? spConfronto(s, m) : spQuadro(s, m)) : null, tit = 'Chi ha risposto · ' + s.votati + ' su ' + s.totale;
    var elenco = puo && (!q || s.continua) ? tutti.filter(function (x) { return x.votato; }) : [];
    if (q) metti(spPiega(tit, 'tutti', q));
    if (elenco.length) metti(spPiega(q ? 'Cambia un voto' : tit, 'cambia', el('div', { classe: 'sp-nomi' }, elenco.map(function (x) { return el('button', { type: 'button', 'data-votato': x.k, testo: x.nome + (x.docente ? ' · maestra' : ''), onclick: function () { gApri(s0, x.k); } }); }))));
    else if (!q) metti(el('p', { classe: 'sp-nota sp-quante', testo: 'Hanno risposto ' + s.votati + ' su ' + s.totale + (s.livello === 'anonimo' ? '. Chi ha votato cosa non lo vede nessuno.' : '') }));
    if (chiuso && manca.length) metti(spPiega('Non hanno votato · ' + manca.length, 'manca', gNomi(s0, manca)));
    if (viste.length) metti(spPiega('Idee delle famiglie · ' + viste.length, 'idee', A.sdProposteAdmin(Object.assign({}, s, { proposte: viste }))));
    var mod = sdModifiche(s0, true); if (mod) metti(spPiega('Voti cambiati · ' + s.modifiche.length, 'modifiche', mod));
    metti(el('div', { classe: 'sp-giu sp-due' }, [spB('Manda i risultati', '', function () { A.sdFoglioRisultati(s0); }, 'risultati'), spB('Gestisci', 'chiaro', function () { gGestisci(s0); }, 'gestisci')]));
    var cima = box.querySelector('.sp-cima'); if (cima) box.style.setProperty('--cima', cima.offsetHeight + 'px');
    SP.tocca = null;
    gSopra(s0);
  }
  // ---------- l'elenco: prima quelli da votare, poi i votati con chi è in testa, poi i chiusi ----------
  function sottoVoce(s) {
    var dom = sdDomande(s), princ = sdPrincipale(dom), m = princ && princ.tipo === 'uno' ? princ.m : null, c = s.conti, chiuso = s.stato === 'chiuso';
    if (s.continua) { var q = c && s.quantiDate && s.quantiDate[s.continua.data]; return q ? spQuanti(spVoci(s), q.si) || spData(sdCnData(s)) : Maiu(spData(sdCnData(s))); }
    if (!c) return spQuando(s);
    if (!s.votati) return chiuso ? 'Nessun voto' : 'Ancora nessun voto';
    if (m && m.modo === 'bottoni') return (c.si || 0) + ' Sì' + (m.tipo === 'sino' ? '' : ' · ' + (c.forse || 0) + ' Mi adeguo') + ' · ' + (c.no || 0) + ' No';
    if (m) { var o = spOrdine(s, m), n = o.capo.map(function (x) { return x.d ? spData(x.d) : spNome(m, x); }); return !n.length ? s.votati + ' su ' + s.totale : (o.pari ? 'Pari: ' : chiuso ? (m.date ? 'Si fa ' : 'Ha vinto: ') : 'In testa: ') + (n.length > 2 ? n.length + ' risposte' : n.join(' e ')); }
    if (princ && princ.tipo === 'stelle') return sdMedia(c).txt + ' stelle su 5';
    return s.votati + (s.votati === 1 ? ' risposta su ' : ' risposte su ') + s.totale;
  }
  function voce(s, az) {
    var riga = az ? sdPillTempo(s) : el('span', { testo: sottoVoce(s) });
    return el('button', { type: 'button', classe: 'sp-vo sd-voce' + (az ? ' fare' : ''), 'data-sondaggio': s.id, onclick: function () { A.apriSondaggio(s.id); } }, [el('span', { classe: 'tx' }, [el('b', { testo: s.titolo || 'Senza domanda' }), el('small', {}, [riga])]), az ? el('i', { testo: az }) : el('em', { 'aria-hidden': 'true', testo: '›' })]);
  }
  /** 13.83: l'elenco di Rossana e delle rappresentanti: accanto a ogni sondaggio aperto quanti ne mancano; niente linguette. */
  function voceG(s) {
    var n = ((s.gestione && s.gestione.manca) || []).length, att = (s.proposte || []).filter(function (p) { return !p.ok; }).length, ap = s.stato === 'aperto';
    var sotto = s.stato === 'bozza' ? 'Bozza · creata ' + sdQuandoVoto(s.creato) : s.stato === 'programmato' ? 'Esce ' + A.sdQuando(s.esce) + ' · chiude ' + A.sdQuando(s.chiude) : ap && att ? (att === 1 ? '1 idea da approvare' : att + ' idee da approvare') : sottoVoce(s);
    return el('button', { type: 'button', classe: 'sp-vo sd-voce' + (ap && (n || att) ? ' fare' : ''), 'data-sondaggio': s.id, onclick: function () { A.apriSondaggio(s.id); } }, [el('span', { classe: 'tx' }, [el('b', { testo: s.titolo || 'Senza domanda' }), el('small', { testo: sotto })]),
      ap && n ? el('span', { classe: 'sp-man' }, [n === 1 ? 'manca' : 'mancano', el('b', { testo: String(n) })]) : el('em', { 'aria-hidden': 'true', testo: '›' })]);
  }
  function elencoG(lista) {
    var box = el('div', { classe: 'sp-lista sp-app sp' }), di = function (st) { return lista.filter(function (s) { return s.stato === st; }); }, per = function (k, giu) { return function (a, b) { return (String(k(a)) < String(k(b)) ? -1 : 1) * (giu ? -1 : 1); }; };
    var gruppo = function (t, l) { if (!l.length) return; box.appendChild(el('h3', { testo: t })); l.forEach(function (s) { box.appendChild(voceG(s)); }); };
    box.appendChild(spB('+ Nuovo sondaggio', 'nuovo', function () { STATO.sdEdit = A.sdEditNuovo(); STATO.sdAperto = null; STATO.sdTieni = true; vaiA('sondaggi'); }, 'nuovo'));
    var ap = di('aperto').sort(per(function (s) { return s.chiude; })), ch = di('chiuso').sort(per(function (s) { return s.chiusoIl || s.chiude; }, true)), tutti = STATO.spChiusi || ch.length <= 5;
    if (ap.length) gruppo('Aperti', ap); else box.appendChild(el('div', { classe: 'sd-card sd-vuoto', testo: 'Nessun sondaggio aperto' }));
    gruppo('Da pubblicare', di('programmato').sort(per(function (s) { return s.esce; })).concat(di('bozza'))); gruppo('Chiusi', tutti ? ch : ch.slice(0, 4));
    if (!tutti) box.appendChild(spLk('Mostra tutti i chiusi · ' + ch.length, function () { STATO.spChiusi = true; vaiA('sondaggi', true); }, '', 'chiusi'));
    return box;
  }
  function elenco(lista) {
    if (A.sdAdmin()) return elencoG(lista);
    var box = el('div', { classe: 'sp-lista' }), ap = lista.filter(function (s) { return s.stato === 'aperto'; }).sort(function (a, b) { return String(a.chiude) < String(b.chiude) ? -1 : 1; });
    var ch = lista.filter(function (s) { return s.stato === 'chiuso'; }).sort(function (a, b) { return String(b.chiusoIl || b.chiude) < String(a.chiusoIl || a.chiude) ? -1 : 1; });
    var az = function (s) { return sdDaVotare(s) ? 'Vota' : sdDaConfermare(s) ? 'Conferma' : ''; }, gruppo = function (t, l, f) { if (!l.length) return; box.appendChild(el('h3', { testo: t })); l.forEach(function (s) { box.appendChild(voce(s, f ? f(s) : '')); }); };
    gruppo('Manca il tuo voto', ap.filter(az), az); gruppo('Hai votato', ap.filter(function (s) { return !az(s) && s.mio; })); gruppo('Aperti', ap.filter(function (s) { return !az(s) && !s.mio; }));
    if (!ap.length) box.appendChild(el('div', { classe: 'sd-card sd-vuoto', testo: 'Nessun sondaggio aperto' }));
    var tutti = STATO.spChiusi || ch.length <= 5; gruppo('Chiusi', tutti ? ch : ch.slice(0, 4));
    if (!tutti) box.appendChild(spLk('Mostra tutti i chiusi · ' + ch.length, function () { STATO.spChiusi = true; vaiA('sondaggi', true); }, '', 'chiusi'));
    return box;
  }
  return {
    elenco: elenco,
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
    /** 13.83, al posto di sdGestione: l'elenco con la finestra sopra. */
    gestione: function (s, lista) { perQuesto(s); finestra(s, true); return sdElenco(lista); },
    togli: togli,
    pagina: function (id) { if (id !== 'sondaggi' || !STATO.sdAperto) togli(); }
  };
};
