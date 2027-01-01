/* 14.00 (Rossana, 25/12/2026): le 5 schermate che presentano il calendario nuovo, solo la prima volta dopo l'aggiornamento.
   Decide index.html quando aprirle (novitaCalendario); qui solo il disegno. window.NOVITA(dove, fine, apri) → funzione che le chiude.
   Classi: nv-… e nx-…, tutte dentro .nv. Tocco = avanti (a sinistra indietro), dito tenuto = ferma, alla fine si chiudono da sole. */
(function(){
'use strict';
const R='#d50000',B='#1f5f99',IMG='scuola/img/sv-',STEMMA='icona-180.png',DOCU='img/sezioni/documenti.webp';
const si='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>';
const riga=(g,n,t,c,ck,cl='',i=0)=>`<div class="nx-r ${cl&&'nx-'+cl}" style="--c:${c};--i:${i}">${ck?`<span class="nx-ck">${si}</span>`:'<span></span>'}<span class="nx-d">${g}<b>${n}</b></span><span class="nx-ev">${t}</span></div>`;
const MOD=['lun',11,'Campo Scuola: modulo',B,1],CAP=['mer',20,'Campo Scuola: caparra',R,1],TOR=['gio',7,'Si torna a scuola',B,0];

const mese=()=>{let h='';for(let i=0;i<35;i++){const n=i-3;h+=n<1||n>31?'<span></span>':`<span class="${n<7?'nx-vac':[7,11,20].includes(n)?'nx-on':''}" style="--c:${n==20?R:B}">${n}${n==7?'<em></em>':n==11||n==20?'<i class="nx-c"></i>':''}</span>`}return h};
const sett=()=>['lun','mar','mer','gio','ven','sab','dom'].map((g,i)=>`<div class="nx-w"><b>${11+i}</b><span style="--c:${B}">${i?'':'<i class="nx-c"></i>Campo Scuola: modulo'}</span></div>`).join('');
const PROG=[['12:30','Uscita senza mensa'],['13:00','Uscita con mensa'],['16:00','Rientro già vestiti'],['16:30','Spettacolo']];
const CALENDARIO=[
 {t:6000,h:'Il calendario è nuovo',k:'Il calendario',p:'Con il quadratino: una cosa da fare. Senza quadratino: un appuntamento.',
  v:()=>`<div class="nv-q"><h3>Appuntamento</h3>${riga(...TOR,'',0)}<h3 class="nx-h">Da fare</h3>${riga(...MOD,'',1)+riga(...CAP,'',2)}</div>`},
 {t:7500,h:'Fatto? Tocca il quadratino',ps:'La spunta è solo vostra: ognuno ha le sue. È un promemoria, gli altri non la vedono.',p:'La spunta vale per tutta la famiglia. È solo un promemoria: non firma e non paga al posto vostro.',
  v:()=>`<div class="nv-q"><h3>Da fare</h3>${riga(...CAP,'b')}${riga(...MOD,'a')}<h3 class="nx-h">Fatte oggi</h3><div class="nx-f"><i class="nx-fq">${si}</i>Campo Scuola: modulo</div><i class="nx-dito"></i></div>`},
 {t:8500,h:'Non partecipate? Un tocco solo',p:"«Non aderiamo» spegne tutte le cose da fare di quell'evento. L'appuntamento resta, in grigio. Se cambiate idea, tutto torna.",
  v:()=>`<div class="nv-q">${riga('apr',14,'Campo Scuola',B,0,'gita')}<h3 class="nx-h">Fatte oggi</h3><div class="nx-f"><i class="nx-fq no">–</i>Campo Scuola · non aderiamo</div><div class="nx-g">${riga('gen',11,'Campo Scuola: modulo',B,1)}<div class="nx-no"><b>Non aderiamo</b></div>${riga('gen',20,'Campo Scuola: caparra',R,1)}</div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Tanti orari, un appuntamento solo',p:'Toccate la giornata: dentro trovate tutto il programma, ora per ora.',
  v:()=>`<div class="nv-q"><div class="nx-r" style="--c:${B}"><span class="nx-d">gio<b>17</b></span><div class="nx-ev">Spettacolo di Natale<div class="nx-ap"><div>${PROG.map((x,i)=>`<div class="nx-pg" style="--i:${i}">${x[0]}<i></i><span>${x[1]}</span></div>`).join('')}</div></div></div></div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Quattro modi per guardarlo',p:"Ogni cosa da fare compare una volta sola, nell'ultimo giorno utile.",a:'Apri il calendario',
  v:()=>`<div class="nv-q"><div class="nx-p4"><i></i><span>Prossimi</span><span>Giorno</span><span>Settimana</span><span>Mese</span></div><div class="nx-vs">
<div style="--i:0">${riga(...TOR)+riga(...MOD)+riga(...CAP)}</div>
<div style="--i:1"><h3>Lunedì 11 gennaio</h3>${riga(...MOD)}</div>
<div style="--i:2">${sett()}</div><div class="nx-fine"><h3>Gennaio 2027</h3><div class="nx-m">${mese()}</div></div></div></div>`}];

/* 14.09 (Rossana, 26/12, 12:26): tolta la schermata dei due gommini: ciò che si capisce da solo non si spiega. */
/* 14.07 (Rossana, 26/12, 12:12): titolo e spiegazione SOPRA l'animazione, in tutte le schermate. */
/* 14.06 (Rossana, 26/12/2026): le schermate dei Libri. Pagina e scritte sono inventate, i segni sono quelli dell'app */
const foglio=(d,h=214)=>`<svg class="nx-fo" viewBox="0 0 320 ${h}"><rect x="1" y="1" width="318" height="${h-2}" rx="12" fill="#fff" stroke="#d6e4ef" stroke-width="2"/>${d}</svg>`;
const tx=(x,y,t,c='#15243b',s=15,w=700,l=0)=>`<text ${l?`textLength="${l}" lengthAdjust="spacingAndGlyphs" `:''}x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="${w}">${t}</text>`;
const fogl=si=>{const l=(y,w)=>`<path d="M12 ${y}h${w}" stroke="#9fb0c3" stroke-width="3" stroke-linecap="round"/>`;return `<svg viewBox="0 0 64 74"><path d="M5 3h42l12 12v56H5z" fill="#fff" stroke="#1c4587" stroke-width="2.500" stroke-linejoin="round"/><path d="M47 3v12h12" fill="#d9f1fe" stroke="#1c4587" stroke-width="2.500" stroke-linejoin="round"/>${si?'<path d="M12 24h36" stroke="#ffe135" stroke-width="10" stroke-linecap="round"/>':''}${l(24,36)+l(35,40)+l(46,24)}${si?'<path d="M12 60c4-9 7-9 7-2s4 6 6-1 5-5 5 0 4 5 7-1 5-4 6 0 4 3 7-1" fill="none" stroke="#1a4fc4" stroke-width="3" stroke-linecap="round"/><path d="M41 45l4 4 8-10" fill="none" stroke="#d02a2a" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>':l(57,34)}</svg>`};
const PZ=y=>tx(20,y,'La pizza è divisa in 8 fette uguali.','#15243b',15,700,240);   /* larghezze fisse: i segni cadono giusti con qualunque carattere */
const FRASI=PZ(64)+tx(20,92,'Tommaso ne mangia 3:')+tx(20,120,'ha mangiato','#15243b',15,700,84)+tx(112,120,'tre ottavi','#15243b',15,700,66)+tx(186,120,'della pizza.','#15243b',15,700,80);
const TIT=tx(20,32,'Le frazioni','#1f5f99',19,900);
const mini=`<svg viewBox="0 0 100 124"><rect width="100" height="124" fill="#fff"/><path d="M12 17h40" stroke="#1f5f99" stroke-width="7" stroke-linecap="round"/><path class="nx-l nx-g1" pathLength="1" d="M12 38h62" stroke="#ffe135" stroke-width="13" stroke-linecap="round"/><path d="M12 38h70M12 55h74M12 72h52" stroke="#9fb0c3" stroke-width="4" stroke-linecap="round"/><path class="nx-l nx-g2" pathLength="1" d="M12 102c6-14 11-14 11-3s6 9 9-2 8-8 8 0 6 8 11-2 8-6 9 0 6 5 11-2" fill="none" stroke="#1a4fc4" stroke-width="4" stroke-linecap="round"/></svg>`;
const LIBRI=[
 {t:7500,h:'Si studia sul libro',p:'Evidenziate, sottolineate, cerchiate. La pagina vera sotto resta sempre pulita.',
  v:()=>`<div class="nv-q">${foglio(TIT+'<path class="nx-l nx-g1" pathLength="1" d="M16 59H264" stroke="#ffe135" stroke-width="19"/>'+FRASI+'<path class="nx-l nx-g2" pathLength="1" d="M150 101c-26-2-47 5-47 14s18 15 43 15 41-6 41-15-16-15-44-13" fill="none" stroke="#d02a2a" stroke-width="3" stroke-linecap="round"/>',142)}<div class="nx-col"><i style="background:#ffe135"></i><i style="background:#a8f0a0"></i><i style="background:#ffb8d6"></i><i style="background:#a6e0ff"></i><i class="nx-arco">+</i></div></div>`},
 {t:7500,h:'Toccate e scrivete',p:'La scritta prende la misura dello spazio. Con le due A la fate più piccola o più grande.',
  v:()=>`<div class="nv-q">${foglio(tx(20,34,'Quante fette sono rimaste?')+'<text x="24" y="106" fill="#1a4fc4" font-size="21" font-weight="600">Sono rimaste cinque fette</text><rect class="nx-batti" x="20" y="82" width="292" height="30" fill="#fff"/><path d="M20 112H300" stroke="#7d8ea3" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round"/>'+tx(20,162,'In cifre:')+'<rect x="92" y="142" width="30" height="30" rx="6" fill="#fff" stroke="#1f5f99" stroke-width="2"/><text class="nx-cinque" x="107" y="164" text-anchor="middle" fill="#1a4fc4" font-size="20" font-weight="700">5</text>',188)}<div class="nx-aa"><b>A</b><b>A</b></div><i class="nx-dito"></i></div>`},
 {t:7500,h:'Si salva da solo',p:'Lo ritrovate su telefono e tablet. Le vostre annotazioni le vedete solo voi.',
  v:()=>`<div class="nv-q nx-due"><div class="nx-tel">${mini}</div><svg class="nx-fr" viewBox="0 0 40 24"><path d="M3 12h32M27 4l8 8-8 8" fill="none" stroke="#c99212" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="nx-tab">${mini}</div><span class="nx-salv">${si}Salvato</span></div>`},
 {t:7500,h:'Stampate come volete',p:'Con le annotazioni o con la pagina pulita, una pagina o tante insieme.',a:'Comincia',
  v:()=>`<div class="nv-q nx-st"><div class="nx-sf nx-sa">${fogl(1)}<b>Con annotazioni</b></div><div class="nx-sf nx-sb">${fogl(0)}<b>Pagina pulita</b></div><i class="nx-dito"></i></div>`}];

/* 14.10 (Rossana, 26/12, 12:42): le schermate si aprono dal «?» come un foglio accartocciato che si distende, e chiudendosi ci tornano dentro.
   Il foglio è un poligono di 16 punti (P0 disteso → P2 pallina) con le pieghe disegnate sopra; le pieghe sono sempre le stesse. */
const P0=[[0,0],[25,0],[50,0],[75,0],[100,0],[100,25],[100,50],[100,75],[100,100],[75,100],[50,100],[25,100],[0,100],[0,75],[0,50],[0,25]],
P1=[[5,6],[27,1],[48,5],[77,0],[94,7],[100,27],[95,49],[99,74],[93,95],[73,99],[52,94],[24,100],[7,93],[1,72],[6,51],[0,24]],
P2=[[19,17],[33,5],[51,8],[70,3],[84,18],[97,33],[91,51],[98,69],[82,84],[67,97],[49,91],[31,96],[16,82],[3,67],[9,49],[2,32]],
taglio=q=>'polygon('+q.map(x=>x[0]+'% '+x[1]+'%').join(',')+')';
const PIEGHE=(()=>{const N=5,v=(i,j)=>[i%N?i*20+((i*7+j*13)%9-4)*1.9:i*20,j%N?j*20+((i*11+j*5)%9-4)*1.9:j*20].join(' ');let h='';
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=v(i,j),b=v(i+1,j),c=v(i+1,j+1),d=v(i,j+1),k=(i*5+j*3)%4;
  h+=[k%2?[a,b,c]:[a,b,d],k%2?[a,c,d]:[b,c,d]].map((t,z)=>{const o=(i*3+j*7+z*4)%7;return `<path d="M${t.join('L')}z" fill="${o<3?'#fff':'#12406b'}" opacity="${o<3?.25+o*.2:.04+(o-3)*.07}"/>`}).join('')}
 return `<svg class="nx-pie" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${h}</svg>`})();
/* chiude=false: dalla pallina al foglio. Restituisce la promessa della fine, o null se il punto non si vede (allora si sfuma come prima) */
function foglioVola(box,punto,chiude){
  const e=punto&&punto(chiude),q=e&&e.getBoundingClientRect(),w=innerWidth,h=innerHeight;
  if(!box.animate||!q||!q.width||q.top<0||q.bottom>h||q.left<0||q.right>w)return null;
  const x=q.left+q.width/2-w/2,y=q.top+q.height/2-h/2,k=w/h,t=(m,g,s,sy)=>`translate(${x*m}px,${y*m}px) rotate(${g}deg) scale(${s},${sy})`,fin=q.width/w;
  const F=[{offset:0,transform:t(0,0,1,1),clipPath:taglio(P0),easing:'cubic-bezier(.4,0,.6,1)'},{offset:.36,transform:t(.12,-3,.74,.62),clipPath:taglio(P1),easing:'linear'},
   {offset:.68,transform:t(.5,9,.34,.34*k),clipPath:taglio(P2),easing:'cubic-bezier(.3,0,.7,1)'},{offset:1,transform:t(1,55,fin,fin*k),clipPath:taglio(P2)}];
  box.style.animation='none';box.style.pointerEvents='none';box.insertAdjacentHTML('beforeend',PIEGHE);
  const pie=box.lastElementChild,op={duration:chiude?620:560,direction:chiude?'normal':'reverse',fill:'both'};
  pie.animate([{opacity:0},{opacity:.85,offset:.4},{opacity:1}],op);
  const a=box.animate(F,op);
  return new Promise(ok=>{let gia;const via=()=>{if(gia)return;gia=1;if(!chiude){a.cancel();pie.remove();box.style.pointerEvents=''}ok(e)};a.onfinish=via;setTimeout(via,op.duration+250)});
}
/* 14.21 e 14.22 (Rossana, 27/12/2026, 21:16 e 22:01): la scuola viva e le notifiche, dal «?» delle Impostazioni e dal riquadro «Novità!». Le scene sono quelle vere della Home */
const sce=(n,x='')=>`<img class="nx-sc" src="${IMG}${n}.webp" alt="" ${x}>`;
const quattro=(L,N)=>`<div class="nv-q nx-qu"><div class="nx-p4"><i></i>${N.map(x=>`<span>${x}</span>`).join('')}</div><div class="nx-vs">${L.map((x,i)=>sce(x,i<3?`style="--i:${i}"`:'data-f')).join('')}</div></div>`;
const RICORDI=`<span><svg viewBox="0 0 38 50" aria-hidden="true"><g stroke="#fff" stroke-width="1.300" stroke-linejoin="round"><rect x="13" y="40" width="12" height="9" fill="#e2574c"></rect><text x="19" y="47" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">1</text><rect x="7" y="31" width="12" height="9" fill="#f6c62e"></rect><text x="13" y="38" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">2</text><rect x="19" y="31" width="12" height="9" fill="#4aa3dc"></rect><text x="25" y="38" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">3</text><rect x="13" y="22" width="12" height="9" fill="#7fb95a"></rect><text x="19" y="29" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">4</text><rect x="7" y="13" width="12" height="9" fill="#b56bc0"></rect><text x="13" y="20" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">5</text><rect x="19" y="13" width="12" height="9" fill="#ee7f3a"></rect><text x="25" y="20" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7.500" fill="#fff" stroke="none">6</text><path d="M7 13a12 11 0 0 1 24 0z" fill="#f2c14b"></path></g></svg>Primo giorno</span><span><svg viewBox="-14 -11 28 22" aria-hidden="true"><g stroke="#5b3a1e" stroke-width=".7" stroke-linejoin="round"><path d="M-5-6l2-3.500h6l2 3.500z" fill="#5c6b85"></path><rect x="-12" y="-6" width="24" height="15" rx="2.500" fill="#d33a2f"></rect><path d="M-12-1.500h24v6h-24z" fill="#fff"></path><circle cy="1.500" r="5.600" fill="#34445c"></circle><circle cy="1.500" r="3.400" fill="#7fc4ee"></circle><circle cx="-1.200" cy=".3" r="1" fill="#fff" stroke="none"></circle><rect x="7" y="-4.300" width="3" height="2" rx=".5" fill="#ffd23c"></rect></g></svg>Foto di Natale</span><span><svg viewBox="288 14 34 28" aria-hidden="true"><g stroke="#5b3a1e" stroke-width=".7" stroke-linejoin="round"><path d="M305 28l-7 12M305 28l7 12M305 28v12" stroke-width="1.6"></path><g transform="rotate(-28 305 26)"><rect x="294" y="22" width="20" height="7" rx="1.5" fill="#3f73b8"></rect><rect x="313" y="20.6" width="5" height="9.8" rx="1" fill="#f2c14b"></rect><rect x="290" y="23.4" width="4" height="4.4" fill="#34445c"></rect></g></g></svg>Planetario</span><span><svg viewBox="-14 -14 28 28" aria-hidden="true"><g stroke="#5b3a1e" stroke-width=".7" stroke-linejoin="round" transform="rotate(14)"><path d="M-7.500-11.500h8.200a2.300 2.300 0 0 0 3 2.800a2.300 2.300 0 0 0 3.800 2.700V2h-15z" fill="#7a4423"></path><path d="M-5.800-9.900h4.700v4h-4.700zM.8-7.300h2.200l1 1.400h-3.200zM-5.800-4.200h4.700v4h-4.700zM.8-4.200h5v4H.8z" fill="#9a5b32" stroke-width=".5"></path><path d="M-9 .8l2.600-2 2.500 2.200L-1-1.400 1.800.9l3-2.100L9 .8V4H-9z" fill="#e9eef2"></path><path d="M-8.500 3l17-.2v9.700h-17z" fill="#d33a2f"></path><path d="M-8.500 5.600h17v4h-17z" fill="#f6cf52"></path><path d="M0 9q-2.200-1.300-1.500-2.500.8-.9 1.500.1.700-1 1.500-.1Q2.200 7.700 0 9z" fill="#d33a2f" stroke="none"></path></g></svg>Perugia</span><span><svg viewBox="-14 -12 28 24" aria-hidden="true"><g stroke="#5b3a1e" stroke-width=".7" stroke-linejoin="round"><path d="M-13-10h26v4h-26z" fill="#a5432f"></path><path d="M-13-6q7 5 5 16h-5zM13-6q-7 5-5 16h5z" fill="#c9563c"></path><path d="M-13 10h26v1.500h-26z" fill="#b98a5a"></path><path d="M-5.500-3q5.500 2.500 11 0q1 9-5.500 12q-6.500-3-5.500-12z" fill="#ffd9a8"></path><path d="M-3.600 1.200q1.300-1.500 2.600 0M1 1.200q1.300-1.500 2.600 0" fill="none"></path><path d="M-3 4q3 1 6 0q-.6 3-3 3t-3-3z" fill="#7a2a1e"></path></g></svg>Teatro</span><span><svg viewBox="224 2 22 20" aria-hidden="true"><path d="M235 4l2.4 5.2 5.6.7-4.2 3.8 1.2 5.6-5-2.8-5 2.8 1.2-5.6-4.2-3.8 5.6-.7z" fill="#ffd23c" stroke="#a87410" stroke-width=".8" stroke-linejoin="round"></path></svg>Spettacolo</span>`;
const MS=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">${d}</svg>`;
/* la stessa icona della Home (scuola.js, icona()) */
const METEO=(()=>{const B='stroke="#5b3a1e" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"';return `<svg class="nx-mi" viewBox="0 0 64 64" aria-hidden="true">${[...Array(12)].map((_,i)=>`<path transform="rotate(${i*30} 25 25)" d="M22.600 11.500L25 ${i%2?7:4.5}L27.400 11.500z" fill="${i%2?'#f7c948':'#f2a52e'}" stroke="#5b3a1e" stroke-linejoin="round"/>`).join('')}<circle cx="25" cy="25" r="11.500" fill="#fbd04e" ${B}/><g stroke="#2f7fc1" stroke-width="2.600" stroke-linecap="round"><path d="M25 49l-1.500 4M33 49l-1.500 4"/></g><path d="M22 47.500a7.800 7.800 0 0 1-.6-15.500 10.200 10.200 0 0 1 18.800-4.200 8.200 8.200 0 0 1 10.500 8.200 5.900 5.900 0 0 1-1.200 11.500z" fill="#e3eff8" ${B}/><circle cx="50" cy="50" r="12.500" fill="#f5cf5c" stroke="#c99212" stroke-width="1.500"/><path d="M46.500 44v12L56 50z" fill="#5c3a00"/></svg>`})();
const SCUOLA_VIVA=[
 {t:7500,h:'La scuola è viva',p:"Cambia con l'ora e con il tempo vero: se fuori piove, piove anche lì.",
  v:()=>quattro(['mattina','sera','pioggia','neve'],['Giorno','Sera','Pioggia','Neve'])},
 {t:7500,h:'Segue la giornata',p:"Dall'entrata all'uscita. E poi le gite e le feste, nel loro giorno.",
  v:()=>quattro(['entrata','mensa','gita','festa'],['Entrata','Mensa','Gite','Feste'])},
 /* 14.42 (Rossana, 30/12, 07:47): il pulsante del meteo in Home */
 {t:7500,h:'Che tempo farà?',p:'Toccate il sole in Home: la giornata corre fino a mezzanotte. Dalle 17, anche domani.',
  v:()=>`<div class="nv-q nx-mt"><div class="nx-ms">${sce('mattina')}${sce('pioggia','style="--a:3.300s"')}${sce('sera','style="--a:4.700s"')}${METEO}</div><div class="nx-mb"><div><b class="nx-mo"><i>08:00</i><i style="--a:3.300s">13:00</i><i style="--a:4.700s">20:00</i></b><div class="nx-mp"><span style="flex:4;background:#cfeafb">${MS('<circle cx="12" cy="12" r="5" fill="#f2a900"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2 2M17.800 17.800l2 2M4.200 19.800l2-2M17.800 6.200l2-2" stroke="#f2a900" stroke-width="2.200" stroke-linecap="round"/>')}</span><span style="flex:4;background:#456f9c">${MS('<path d="M7 14a5 5 0 0 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8z" fill="#fff"/><path d="M7.500 17l-2 5M12.500 17l-2 5M17.500 17l-2 5" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>')}</span><span style="flex:4;background:#2b3d78">${MS('<path d="M9 5l1.600 4.400L15 11l-4.400 1.600L9 17l-1.600-4.400L3 11l4.400-1.600zM18 3l.8 2.200L21 6l-2.200.8L18 9l-.8-2.200L15 6l2.200-.8zM18 14l.8 2.200L21 17l-2.200.8L18 20l-.8-2.200L15 17l2.200-.8z" fill="#ffe9a6"/>')}</span><u></u></div></div></div><i class="nx-dito"></i></div>`},
 {t:8500,h:'I ricordi restano',p:'Toccate la scuola in Home, poi una giornata: la rivedete.',a:'Guarda la scuola',
  v:()=>`<div class="nv-q nx-qu nx-qr">${sce('mattina')}<b class="nx-ri">I ricordi</b><div class="nx-po"><h3>La nostra 4a</h3><div>${RICORDI}</div></div>${sce('perugia','data-p')}<i class="nx-dito"></i><i class="nx-dito nx-d2"></i></div>`}];
const cmp='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.300 20a1.900 1.900 0 0 0 3.400 0"/></svg>';
const ntf=(a,b,i=0)=>`<div class="nx-nt" style="--i:${i}"><img src="${STEMMA}" alt=""><span><b>${a}</b>${b}</span></div>`;
const inter=(n,i)=>`<div class="nx-in" style="--i:${i}"><span class="nx-cm">${cmp}</span><span><b>${n}</b><small><i>Spente</i><i>Attive</i></small></span><span class="nx-sw"></span></div>`;
const NOTIFICHE=[
 {t:7500,h:'Si accendono con un tocco',p:"Qui, nelle Impostazioni. Su iPhone aprite l'app dalla sua icona, non da Safari.",
  v:()=>`<div class="nv-q nx-ac"><div class="nx-ho">${'<i></i>'.repeat(5)}<span><img src="${STEMMA}" alt="">4a</span>${'<i></i>'.repeat(2)}</div><div class="nx-im"><h3>Notifiche su questo telefono</h3>${inter('Colloqui',0)}${inter('Dalla rappresentante',1)}</div><i class="nx-dito"></i><i class="nx-dito nx-d2"></i><i class="nx-dito nx-d3"></i></div>`},
 {t:8500,h:'Che cosa arriva',ps:'Le notifiche delle informazioni che la rappresentante sceglie di inviarvi.',p:'<span class="nx-el">Le notifiche dei vostri colloqui</span><span class="nx-el">Le notifiche delle informazioni che la rappresentante sceglie di inviarvi</span>',
  v:()=>`<div class="nv-q nx-bl">${ntf('Colloquio tra 30 minuti','Alle 16:30, a scuola',0)+ntf('Nuovo documento','Orario del campo scuola',1)+ntf('Nuovo appuntamento','Riunione · gio 14 gennaio',2)+ntf('Manca il tuo voto','Quando fare la festa?',3)}</div>`},
 {t:7500,h:'Un tocco e siete lì',p:"L'app si apre sulla pagina giusta: niente da cercare.",a:'Ho capito',
  v:()=>`<div class="nv-q nx-bl nx-ap2">${ntf('Nuovo documento','Orario del campo scuola')}<div class="nx-pa"><h3><img src="${DOCU}" alt="">Documenti</h3><div class="nx-do nx-qi"><b>27<small>dic</small></b>Orario del campo scuola</div><div class="nx-do"><b>17<small>dic</small></b>Vacanze di Natale</div><div class="nx-do"><b>10<small>dic</small></b>Consiglio di classe</div></div><i class="nx-dito"></i></div>`}];
const TEMI={calendario:['s',CALENDARIO],libri:['l',LIBRI,'Come si studia sul libro'],scuola:['v',SCUOLA_VIVA,'La scuola è viva'],notifiche:['n',NOTIFICHE,'Le notifiche']};
/* fine() = chiusa in qualunque modo; apri() = toccato «Apri il calendario» */
function novita(dove,fine,apri,quale,aiuto,punto){                              /* quale: 'libri', 'scuola', 'notifiche' o il calendario; aiuto: riaperte dal «?»; punto(chiude): da dove escono e dove rientrano */
  const [SI,SCHERMATE,NOME]=TEMI[quale]||TEMI.calendario;
  const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,box=document.createElement('div');
  if(quale=='scuola')for(const x of ['mattina','sera','pioggia','neve','entrata','mensa','gita','festa','perugia'])new Image().src=IMG+x+'.webp';
  let n=0,giu=0,lungo=false,timer,finita=false;
  box.className='nv'+(quale=='libri'?' nx-lib':'');box.tabIndex=-1;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',NOME?NOME:aiuto?'Come funziona il calendario':'Novità del calendario');
  const chiudi=(f,subito)=>{if(finita)return;finita=true;removeEventListener('keydown',tasti);document.removeEventListener('visibilitychange',occhio);ferma(true);
    const via=()=>{box.remove();f&&f()},vola=!calmo&&!subito&&foglioVola(box,punto,true);
    if(vola)vola.then(e=>{via();e.isConnected&&e.animate([{transform:'none'},{transform:'scale(1.45)'},{transform:'none'}],{duration:320,easing:'ease-out'})});
    else{box.classList.add('nx-via');setTimeout(via,calmo?0:300)}};
  const vai=k=>{if(finita)return;if(k>=SCHERMATE.length)return chiudi(fine);n=Math.max(0,k);disegna()};
  const ferma=s=>box.classList.toggle('nx-fermo',s);
  function disegna(){
    const s=SCHERMATE[n];ferma(false);
    box.innerHTML=`<div class="nv-b" aria-hidden="true">${SCHERMATE.map((x,i)=>`<span class="${i<n||(calmo&&i==n)?'nx-ok':i==n?'nx-ora':''}" style="--t:${x.t}ms"><i></i></span>`).join('')}</div><button class="nv-x">${aiuto?"Chiudi":"Salta"}</button>
<div class="nv-s nx-legge nx-${SI}${n+1}"><div class="nv-tx" aria-live="polite"><h2>${aiuto&&s.k||s.h}</h2><p>${novita.scuola&&s.ps||s.p}</p></div><div class="nv-v" aria-hidden="true">${s.v()}</div></div>
<button class="nv-a ${s.a||calmo?'':'nx-vuoto'}">${s.a?aiuto?'Ho capito':s.a:'Avanti'}</button>`;
    box.querySelector('.nv-x').onclick=()=>chiudi(fine);
    box.querySelector('.nv-a').onclick=()=>s.a?chiudi(()=>{fine&&fine();apri&&apri()},!!apri):vai(n+1);   /* 14.11: se poi si apre il Calendario, niente volo */
  }
  box.addEventListener('animationend',e=>{if(e.animationName=='nvB')vai(n+1);if(e.animationName=='nvW')box.querySelector('.nv-s').classList.remove('nx-legge')});   /* finito il tempo per leggere, parte la scena */
  box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;giu=1;lungo=false;ferma(true);timer=setTimeout(()=>lungo=true,300)});
  box.addEventListener('pointerup',e=>{if(!giu)return;giu=0;clearTimeout(timer);ferma(false);if(lungo)return;const r=box.getBoundingClientRect();vai(e.clientX-r.left<r.width*.3?n-1:n+1)});
  for(const x of ['pointercancel','pointerleave'])box.addEventListener(x,()=>{if(giu){giu=0;clearTimeout(timer);ferma(false)}});
  box.addEventListener('contextmenu',e=>e.preventDefault());
  function tasti(e){if(e.key=='Escape')chiudi(fine);if(e.key=='ArrowRight')vai(n+1);if(e.key=='ArrowLeft')vai(n-1)}
  function occhio(){ferma(document.hidden)}
  addEventListener('keydown',tasti);document.addEventListener('visibilitychange',occhio);
  if(/\/BETA\//.test(location.pathname))box.style.paddingBottom='44px';                    /* la striscia PROVA */
  dove.appendChild(box);disegna();box.focus({preventScroll:true});
  const esce=!calmo&&foglioVola(box,punto,false);if(esce){ferma(true);esce.then(()=>{if(!finita&&!document.hidden)ferma(false)})}
  return ()=>chiudi(null,true);
}
const stile=document.createElement('style');stile.textContent=`/* righe del calendario, come nell'app */
.nv .nx-r{display:grid;grid-template-columns:34px 38px minmax(0,1fr);gap:8px;align-items:center;height:64px}
.nv .nx-ck{display:grid;place-items:center;width:30px;height:30px;border:2.5px solid var(--c);border-radius:8px;background:#fff;color:#c3ccd6}.nv .nx-fq{flex:none;display:grid;place-items:center;width:26px;height:26px;border:2px solid #1a73e8;border-radius:7px;background:#1a73e8;color:#fff;font-style:normal;font-weight:900}.nv .nx-fq.no{background:#fff;border-color:#9aa6b2;color:#9aa6b2}
.nv .nx-d{text-align:center;font-size:12px;font-weight:800;line-height:1.1;color:var(--muted);text-transform:uppercase}
.nv .nx-d b{display:block;font-size:20px;color:var(--ink)}
.nv .nx-ev{padding:9px 10px 9px 12px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:12px;font-size:15px;font-weight:800;line-height:1.25}
/* ===== NOVITÀ: la parte che va nell'app ===== */
.nv,.nv *{box-sizing:border-box;min-width:0}
.nv{--bg:#edf5fb;--ink:#15243b;--muted:#5a6b80;--line:#d6e4ef;--brand:#1f5f99;position:fixed;inset:0;z-index:900;color:var(--ink);font:600 16px/1.45 Nunito,system-ui,sans-serif;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(20px + env(safe-area-inset-bottom,0px));background:linear-gradient(#cfe8f7,#f4fafe 62%,#fff);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;animation:nvE .3s}
.nv.nx-via{opacity:0;transform:scale(.97);transition:.3s}
.nv:focus{outline:0}
.nv>.nx-pie{position:absolute;inset:0;width:100%;max-width:none;height:100%;pointer-events:none}
.nv>*{width:100%;max-width:440px;margin-left:auto;margin-right:auto}
.nv button{font-family:inherit;cursor:pointer}
.nv button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.nv-b{display:flex;gap:6px}
.nv-b span{flex:1;height:5px;border-radius:9px;background:#fff;overflow:hidden;box-shadow:inset 0 0 0 1px #b5cfe1}
.nv-b i{display:block;height:100%;background:#d9a520;transform-origin:0;transform:scaleX(0)}
.nv-b .nx-ok i{transform:none}
.nv-b .nx-ora i{animation:nvB calc(var(--t) + 1.5s) linear forwards}
.nv>.nv-x{width:auto;margin:4px max(-8px,calc(50% - 228px)) 0 auto;}
.nv-x{min-height:44px;padding:0 8px;border:0;background:none;color:var(--brand);font-weight:800}
.nv-s{flex:1;min-height:0;display:flex;flex-direction:column}
/* scritte e scena in un blocco solo, un po' sopra il centro; prima si legge (1,5 s), poi la scena si muove */
.nv-s::before{content:"";flex:2}.nv-s::after{content:"";flex:3}
.nv-tx{animation:nvTx .3s both ease-out}
.nv-v{min-height:0;margin-top:16px;display:flex;flex-direction:column;animation:nvW 1.5s}
.nv .nx-legge .nv-v *,.nv .nx-legge .nv-v *::before,.nv .nx-legge .nv-v *::after{animation-play-state:paused!important}
@keyframes nvTx{from{opacity:0;transform:translateY(6px)}}
@keyframes nvW{from{outline-color:transparent}}
.nv-v .nv-q{flex:none}
.nv-q{position:relative;background:var(--bg);border:1.5px solid #d9b44a;border-radius:20px;padding:12px;box-shadow:0 10px 26px rgba(20,50,90,.12)}
.nv h2{margin:6px 0 6px;font-size:27px;font-weight:900;line-height:1.12;text-wrap:balance}
.nv p{margin:0;font-size:17px;line-height:1.4;color:#34465c}
.nv-a{width:100%;min-height:52px;margin-top:12px;border:0;border-radius:14px;background:var(--brand);color:#fff;font-size:17px;font-weight:800}
.nv-a.nx-vuoto{visibility:hidden}
.nv h3{margin:0;font-size:18px;font-weight:800;line-height:30px}
/* 1 */
.nv .nx-s1 .nx-ck{animation:nvP .7s calc(.3s + var(--i)*.35s) 2}
.nv .nx-s1 .nx-h{margin-top:10px}
/* 2 */
.nv .nx-s2 .nv-q{height:220px}
.nv .nx-s2 .nx-a{position:absolute;left:12px;right:12px;top:42px;opacity:0;animation:nvA 3.3s}
.nv .nx-s2 .nx-a .nx-ck{animation:nvC .3s 2s both}
.nv .nx-s2 .nx-a .nx-ev{animation:nvG .3s 2.3s both}
.nv .nx-s2 path{stroke-dasharray:24;animation:nvT .4s 2.1s both}
.nv .nx-s2 .nx-b{animation:nvSu .6s 3.2s both cubic-bezier(.45,0,.2,1)}
.nv .nx-s2 .nx-h{margin-top:20px;animation:nvE .4s 3.5s both}
.nv .nx-s2 .nx-f{display:flex;align-items:center;gap:8px;min-height:36px;font-size:15px;font-weight:700;color:#3f4d5c;animation:nvF .7s 3.2s both cubic-bezier(.45,0,.2,1)}
.nv .nx-s2 .nx-dito{position:absolute;left:8px;top:55px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s 1s}
/* 3: non aderiamo */
.nv .nx-s3 .nx-r{height:58px}
.nv .nx-s3 .nv-q{height:226px}
.nv .nx-s3 .nx-g{position:absolute;left:12px;right:12px;top:12px;opacity:0;animation:nvA2 3.4s}
.nv .nx-s3 .nx-no{height:26px;padding-left:88px;font-size:15px;font-weight:800;color:var(--brand)}
.nv .nx-s3 .nx-no b{display:inline-block;border-radius:8px;animation:nvN .5s 2s}
.nv .nx-s3 .nx-gita{animation:nvSg .7s 3.2s backwards cubic-bezier(.45,0,.2,1)}
.nv .nx-s3 .nx-gita .nx-ev{color:#8a96a3;border-left-color:#b8c2cc;background:#f6f8fa;animation:nvGr 2.4s backwards}
.nv .nx-s3 .nx-gita .nx-d b{color:#8193a7}
.nv .nx-s3 .nx-h{margin-top:14px;animation:nvE .4s 3.8s both}
.nv .nx-s3 .nx-f{display:flex;align-items:center;gap:8px;min-height:36px;font-size:15px;font-weight:700;color:#6b7988;animation:nvS .5s 3.9s both}
.nv .nx-s3 .nx-dito{position:absolute;left:120px;top:63px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s 1s}
/* 4: giornata con il programma */
.nv .nx-s4 .nx-r{height:auto;grid-template-columns:38px minmax(0,1fr);align-items:start}
.nv .nx-s4 .nv-q{height:206px}
.nv .nx-s4 .nx-d{padding-top:8px}
.nv .nx-s4 .nx-ev small{display:block;font-size:13px;color:var(--muted)}
.nv .nx-s4 .nx-ap{display:grid;grid-template-rows:1fr;animation:nvAp .6s 1.9s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-s4 .nx-ap>div{overflow:hidden}
.nv .nx-s4 .nx-pg{display:grid;grid-template-columns:42px 10px minmax(0,1fr);gap:7px;position:relative;padding-top:11px;font-size:14.5px;line-height:20px;animation:nvS .45s calc(2.1s + var(--i)*.4s) backwards}
.nv .nx-s4 .nx-pg i{width:10px;height:10px;margin-top:5px;border-radius:50%;background:var(--c)}
.nv .nx-s4 .nx-pg:not(:last-child)::after{content:"";position:absolute;left:53px;top:26px;bottom:-16px;width:2px;background:var(--c)}
.nv .nx-s4 .nx-pg span{font-weight:600}
.nv .nx-s4 .nx-dito{position:absolute;left:55%;top:11px;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s .8s}
/* 5 */
.nv .nx-p4{position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-bottom:10px;background:#fbf3dd;border-radius:99px}
.nv .nx-p4 span{position:relative;text-align:center;font-size:14px;font-weight:800;line-height:40px;color:#5c3a00}
.nv .nx-p4 i{position:absolute;inset:0 75% 0 0;border:1px solid #c99212;border-radius:99px;background:linear-gradient(#fbe08a,#e9b93a);transform:translateX(300%);animation:nvO 6.4s backwards}
.nv .nx-vs{position:relative;height:216px}
.nv .nx-vs>div{position:absolute;inset:0;opacity:0;animation:nvV 1.95s calc(var(--i)*1.6s - .25s) backwards}
.nv .nx-vs>.nx-fine{opacity:1;animation:nvE .3s 4.8s backwards}
.nv .nx-w{display:grid;grid-template-columns:30px 1fr;align-items:center;height:30px;border-top:1px solid var(--line);font-size:14px;font-weight:800}
.nv .nx-w span{display:flex;align-items:center;gap:6px;font-size:13px}
.nv .nx-c{display:inline-block;flex:none;width:12px;height:12px;border:2px solid var(--c);border-radius:3px;background:#fff}
.nv .nx-m{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.nv .nx-m span{height:33px;border-radius:8px;text-align:center;font-size:13px;font-weight:800;line-height:18px;color:#5a6b80}
.nv .nx-m .nx-vac{background:#f3e6f8}.nx-m .nx-on{background:#fff;color:var(--ink);box-shadow:0 0 0 1px #b8cde0}
.nv .nx-m .nx-c{display:block;margin:-1px auto 0;width:11px;height:11px}.nx-m em{display:block;width:70%;height:5px;margin:3px auto;border-radius:3px;background:var(--c)}
/* ===== 14.06: i Libri ===== */
.nv .nx-fo{display:block;width:100%;font-family:Nunito,system-ui,sans-serif}
.nv .nx-l{stroke-dasharray:1 2;animation:nvL .9s both cubic-bezier(.45,0,.3,1);fill:none}
.nv .nx-l1 .nx-g1{animation-delay:.9s}.nv .nx-l1 .nx-g2{animation-delay:2.5s}
.nv .nx-col{display:flex;justify-content:center;gap:12px;margin-top:12px}
.nv .nx-col i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1.5px #b5cfe1;font:900 15px/1 Nunito,sans-serif;color:#1f5f99;animation:nvP .6s 3.8s}
.nv .nx-col i:nth-child(2){animation-delay:3.95s}.nv .nx-col i:nth-child(3){animation-delay:4.1s}.nv .nx-col i:nth-child(4){animation-delay:4.25s}.nv .nx-col i:nth-child(5){animation-delay:4.4s}
.nv .nx-arco{background:radial-gradient(#fff 48%,transparent 50%),conic-gradient(red,#ff0,#0c6,#0cf,#33f,#f0c,red)}
.nv .nx-batti{transform-box:fill-box;transform-origin:100% 50%;transform:scaleX(0);animation:nvBt 1.7s 1.9s backwards steps(25)}   /* 14.09: un velo bianco che si ritira; clip-path su iPhone tagliava «fette» */
.nv .nx-cinque{animation:nvE .3s 5.6s both}
.nv .nx-aa{position:absolute;left:30px;top:54px;display:flex;align-items:center;background:#fff;border:1.5px solid #c99212;border-radius:99px;box-shadow:0 4px 12px rgba(20,50,90,.16);color:#1c4587;animation:nvE .3s 3.8s both}
.nv .nx-aa b{padding:0 14px;font-size:14px;line-height:34px}.nv .nx-aa b+b{border-left:1.5px solid #ecdcb4;font-size:22px}
.nv .nx-l2 .nx-dito,.nv .nx-l4 .nx-dito{position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(21,36,59,.28);opacity:0;animation:nvD 1.5s .5s}
.nv .nx-l2 .nx-dito{left:16%;top:46%}
.nv .nx-due{display:flex;align-items:center;justify-content:center;gap:12px;padding:22px 12px 58px}
.nv .nx-due svg{display:block;width:100%}
.nv .nx-tel,.nv .nx-tab{flex:none;overflow:hidden;border:6px solid #22324a;border-radius:14px;background:#fff}
.nv .nx-tel{width:84px}.nv .nx-tab{width:136px;border-width:8px}
.nv .nx-due .nx-fr{flex:none;width:34px;animation:nvE .4s 3s both}
.nv .nx-tel .nx-g1{animation-delay:.6s}.nv .nx-tel .nx-g2{animation-delay:1.5s}
.nv .nx-tab .nx-l{animation:nvE .5s 3.5s both}
.nv .nx-salv{position:absolute;left:50%;bottom:14px;display:flex;align-items:center;gap:6px;padding:0 14px;border-radius:99px;background:var(--brand);color:#fff;font-size:15px;font-weight:800;line-height:32px;transform:translateX(-50%);animation:nvE .4s 2.4s both}
.nv .nx-st{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:18px 12px}
.nv .nx-sf{padding:16px 6px 12px;border:1.5px solid #ecdcb4;border-radius:16px;background:#fffaf0;text-align:center;font-size:15px;color:#5c3a00}
.nv .nx-sf svg{display:block;width:88px;margin:0 auto 10px}
.nv .nx-sf{position:relative;isolation:isolate;overflow:hidden}
.nv .nx-sf::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#fbe08a,#e9b93a);animation:nvSa 5s both}
.nv .nx-sb::before{animation-name:nvSb}
.nv .nx-l4 .nx-dito{left:70%;top:44%;animation-delay:1.6s}
/* ===== la scuola viva ===== */
.nv .nx-qu{padding:10px}
.nv .nx-sc{display:block;width:100%;height:100%;object-fit:cover;border-radius:13px}
.nv .nx-qu .nx-vs{height:196px}
.nv .nx-vs>.nx-sc{position:absolute;inset:0;opacity:0;animation:nvV2 2.1s calc(var(--i)*1.6s - .25s) both}
.nv .nx-vs>.nx-sc[data-f]{animation:nvE .5s 4.600s both;opacity:1}
.nv .nx-sc[src*=mensa]{object-position:100% 50%}
/* 14.42: il pulsante del meteo */
.nv .nx-mt{padding:10px}
.nv .nx-ms{position:relative;aspect-ratio:860/400;border-radius:13px;overflow:hidden}
.nv .nx-ms .nx-sc{position:absolute;inset:0;border-radius:0}
.nv .nx-ms .nx-sc+.nx-sc{animation:nvE .5s var(--a) both}
.nv .nx-mi{position:absolute;left:8px;bottom:6px;width:52px;height:52px;overflow:visible;filter:drop-shadow(0 1px 1.500px rgba(30,20,5,.55));animation:nvP .7s .3s}
.nv .nx-mb{display:grid;grid-template-rows:1fr;height:98px;align-content:start;animation:nvMb .4s 1.700s backwards ease-out}
.nv .nx-mb>div{overflow:hidden;min-height:0;padding:6px 4px 0}
.nv .nx-mo{position:relative;display:block;height:32px;color:#1c4587;font-size:25px;line-height:32px;font-weight:900;font-variant-numeric:tabular-nums}
.nv .nx-mo i{position:absolute;left:0;top:0;padding-right:8px;background:var(--bg);font-style:normal}
.nv .nx-mo i+i{animation:nvE .15s var(--a) both}
.nv .nx-mp{position:relative;display:flex;gap:2px;height:36px;margin-top:5px}
.nv .nx-mp span{display:grid;place-items:center}
.nv .nx-mp span:first-child{border-radius:10px 0 0 10px}.nv .nx-mp span:nth-child(3){border-radius:0 10px 10px 0}
.nv .nx-mp u{position:absolute;left:97%;top:-4px;width:4px;height:44px;margin-left:-2px;border-radius:4px;background:#1c4587;box-shadow:0 0 0 2px #fff;animation:nvMp 4.200s 2.100s backwards linear}
.nv .nx-mp u::after{content:"";position:absolute;left:-7px;bottom:-7px;width:18px;height:18px;border:3px solid #fff;border-radius:50%;background:#1c4587;box-shadow:0 1px 4px rgba(0,0,0,.35)}
.nv .nx-v3 .nx-dito{position:absolute;left:18px;bottom:122px;width:44px;height:44px;border-radius:50%;background:rgba(21,36,59,.34);box-shadow:0 0 0 2px rgba(255,255,255,.75);opacity:0;animation:nvD 1.500s .700s}
.nv .nx-qr{height:264px;overflow:hidden}
.nv .nx-ri{position:absolute;left:50%;bottom:20px;padding:0 14px;border-radius:99px;background:#fff;color:var(--brand);font-size:15px;line-height:32px;box-shadow:0 3px 10px rgba(20,50,90,.3);transform:translateX(-50%)}
.nv .nx-po{position:absolute;inset:0;padding:8px 12px;border-radius:18px;background:#14397a;color:#fff;animation:nvPo .55s 1.900s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-po h3{text-align:center;color:#f6cd55;font-size:20px;line-height:34px}
.nv .nx-po>div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.nv .nx-po span{display:grid;justify-items:center;align-content:center;gap:6px;height:98px;border-radius:12px;background:#2a4d86;font-size:13px;font-weight:800;line-height:1.15;text-align:center}
.nv .nx-po span svg{height:52px;width:62px}
.nv .nx-po span:nth-child(4){animation:nvN2 .5s 4.200s}
.nv .nx-qr .nx-sc[data-p]{position:absolute;inset:0;border-radius:18px;transform-origin:17% 78%;animation:nvPg .6s 4.600s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-v4 .nx-dito,.nv .nx-n1 .nx-dito,.nv .nx-n3 .nx-dito{position:absolute;width:44px;height:44px;border-radius:50%;background:rgba(21,36,59,.34);box-shadow:0 0 0 2px rgba(255,255,255,.75);opacity:0;animation:nvD 1.500s .700s}
.nv .nx-v4 .nx-dito{left:calc(50% - 22px);bottom:14px}
.nv .nx-v4 .nx-d2{left:calc(17% - 18px);bottom:34px;animation-delay:3.300s}
/* ===== le notifiche ===== */
.nv .nx-ac{height:226px;overflow:hidden}
.nv .nx-ho{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px 0;justify-items:center;align-content:center;border-radius:18px;background:linear-gradient(#8ec5e8,#dcefe6)}
.nv .nx-ho i,.nv .nx-ho img{width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,.55)}
.nv .nx-ho span{font-size:14px;font-weight:800;text-align:center;line-height:20px}
.nv .nx-ho img{display:block;padding:4px;background:#fff;object-fit:contain;box-shadow:0 3px 10px rgba(20,50,90,.25)}
.nv .nx-im{position:absolute;inset:0;padding:14px;border-radius:18px;background:#fff;transform-origin:37% 74%;animation:nvPg .5s 1.800s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-im h3{font-size:17px}
.nv .nx-in{display:grid;grid-template-columns:40px minmax(0,1fr) 52px;gap:12px;align-items:center;height:76px}
.nv .nx-in+.nx-in{border-top:1px solid var(--line)}
.nv .nx-cm{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#e1eff9;color:var(--brand)}
.nv .nx-in b{display:block;font-size:16px;line-height:1.200}
.nv .nx-in small{display:grid;font-size:14px;font-weight:700;color:var(--muted)}
.nv .nx-in small i{grid-area:1/1;font-style:normal;animation:nvE .2s calc(3.800s + var(--i)*1.500s) both}
.nv .nx-in small i:first-child{opacity:0;animation:nvVia .2s calc(3.800s + var(--i)*1.500s) both}
.nv .nx-sw{position:relative;width:52px;height:30px;border-radius:99px;background:var(--brand);animation:nvSw .25s calc(3.800s + var(--i)*1.500s) backwards}
.nv .nx-sw::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transform:translateX(22px);animation:nvB0 .25s calc(3.800s + var(--i)*1.500s) backwards}
.nv .nx-n1 .nx-dito{left:calc(37.500% - 22px);top:126px}
.nv .nx-n1 .nx-d2{left:auto;right:18px;top:60px;animation-delay:2.800s}
.nv .nx-n1 .nx-d3{left:auto;right:18px;top:137px;animation-delay:4.300s}
.nv .nx-bl{padding:14px 10px;background:linear-gradient(#17335c,#3c6f9f 55%,#d99a63)}
.nv .nx-nt{display:grid;grid-template-columns:38px minmax(0,1fr);gap:10px;align-items:center;padding:9px 12px 9px 10px;border-radius:16px;background:rgba(255,255,255,.95);font-size:14.500px;line-height:1.300;color:#34465c;animation:nvCa .5s calc(.4s + var(--i)*.900s) both cubic-bezier(.2,1.200,.4,1)}
.nv .nx-nt:first-child{animation:none}   /* mentre si legge il riquadro non è vuoto */
.nv .nx-el{display:block;position:relative;padding-left:18px}.nv .nx-el+.nx-el{margin-top:4px}.nv .nx-el::before{content:'';position:absolute;left:3px;top:.6em;width:7px;height:7px;border-radius:50%;background:#e9a51c}
.nv .nx-nt+.nx-nt{margin-top:8px}
.nv .nx-nt b{display:block;font-size:15.500px;color:var(--ink)}
.nv .nx-nt img{width:38px;height:38px;object-fit:contain}
.nv .nx-ap2{height:250px;padding-top:60px;overflow:hidden}
.nv .nx-pa{position:absolute;inset:0;padding:12px;border-radius:18px;background:#edf5fb;transform-origin:50% 36%;animation:nvPg .5s 2.400s both cubic-bezier(.3,.8,.3,1)}
.nv .nx-pa h3{display:flex;align-items:center;gap:8px;font-size:20px}.nv .nx-pa h3 img{width:34px}
.nv .nx-do{display:flex;align-items:center;gap:12px;height:54px;margin-top:8px;padding:0 12px;border:1px solid var(--line);border-left:5px solid #d9a520;border-radius:12px;background:#fff;font-size:15px;font-weight:700}
.nv .nx-do b{flex:none;width:28px;text-align:center;font-size:18px;line-height:1}.nv .nx-do small{display:block;font-size:12px;color:var(--muted)}
.nv .nx-qi{box-shadow:0 0 0 3px #e2ab2b;animation:nvQi 1s 3s 3}
.nv .nx-n3 .nx-dito{left:calc(50% - 22px);top:68px;animation-delay:1.200s}
@keyframes nvV2{0%{opacity:0}14%{opacity:1}88%{opacity:1}100%{opacity:0}}
@keyframes nvPo{from{transform:translateY(105%)}}
@keyframes nvPg{from{transform:scale(.12);opacity:0}30%{opacity:1}}
@keyframes nvN2{40%{background:#5d86c4;box-shadow:0 0 0 4px #f6cd55}}
@keyframes nvMb{from{grid-template-rows:0fr;opacity:0}}
@keyframes nvMp{from{left:3%}}
@keyframes nvVia{from{opacity:1}}
@keyframes nvSw{from{background:#aebdcb}}
@keyframes nvB0{from{transform:none}}
@keyframes nvCa{from{opacity:0;transform:translateY(-34px) scale(.94)}}
@keyframes nvQi{50%{box-shadow:0 0 0 8px rgba(240,185,43,.55)}}
@keyframes nvL{from{stroke-dashoffset:1.1;opacity:0}8%{opacity:1}to{stroke-dashoffset:0}}
@keyframes nvBt{from{transform:scaleX(1)}}
@keyframes nvSa{0%,54%{opacity:1}58%,100%{opacity:0}}
@keyframes nvSb{0%,54%{opacity:0}58%,100%{opacity:1}}
@keyframes nvA2{0%,80%{opacity:1;transform:none}100%{opacity:0;transform:scale(.96)}}
@keyframes nvSg{from{transform:translateY(142px)}}
@keyframes nvGr{0%,90%{color:#15243b;border-left-color:#1f5f99;background:#fff}}
@keyframes nvN{40%{background:#cfe3f3;box-shadow:0 0 0 5px #cfe3f3}}
@keyframes nvAp{from{grid-template-rows:0fr}}
@keyframes nvE{from{opacity:0}}
@keyframes nvB{to{transform:none}}
@keyframes nvS{from{opacity:0;transform:translateY(18px)}}
@keyframes nvP{45%{transform:scale(1.25);box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 22%,transparent)}}
@keyframes nvA{0%,96%{opacity:1}100%{opacity:0}}
@keyframes nvC{from{background:#fff}50%{transform:scale(1.18)}to{background:#1a73e8;border-color:#1a73e8;color:#fff}}
@keyframes nvG{to{color:#8a96a3}}
@keyframes nvT{from{stroke-dashoffset:24}}
@keyframes nvSu{from{transform:translateY(64px)}}
@keyframes nvF{from{transform:translate(40px,-125px) scale(1.1);opacity:0}25%{opacity:1}}
@keyframes nvD{0%{opacity:0;transform:translate(70px,60px)}50%{opacity:1;transform:none}68%{opacity:1;transform:scale(.72)}85%{opacity:1;transform:none}100%{opacity:0}}
@keyframes nvO{0%,23%{transform:none}27%,48%{transform:translateX(100%)}52%,73%{transform:translateX(200%)}77%,100%{transform:translateX(300%)}}
@keyframes nvV{0%{opacity:0}12%,90%{opacity:1}100%{opacity:0}}
.nv.nx-fermo *{animation-play-state:paused!important}
@media(max-height:640px){.nv h2{font-size:23px;margin-top:0}.nv p{font-size:15.5px}.nv .nx-s5 p,.nv .nx-s3 p,.nv .nx-s4 p{min-height:0}.nv>.nv-x{margin-top:0}}
@media(max-width:350px){.nx-s4 .nv-q{height:232px}.nx-p4 span{font-size:12.5px}.nv-q{padding:10px}.nx-r{gap:6px}.nv .nx-aa{top:42px}.nv .nx-aa b{line-height:32px}.nv .nx-due{gap:8px}.nv .nx-tel{width:74px}.nv .nx-tab{width:118px}}
@media(prefers-reduced-motion:reduce){.nv,.nv *{animation:none!important;transition:none!important}}
`;document.head.appendChild(stile);
window.NOVITA=novita;
})();
