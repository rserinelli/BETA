// Prepara la cartella che va su Firebase Hosting (BETA). Uso: node firebase/prepara.mjs
// 1) copia le pagine; 2) TOGLIE l'indirizzo dello script vero; 3) mette sw.js della BETA; 4) controlla tutto e, se qualcosa non torna, si ferma: non si pubblica.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), FUORI = path.join(RADICE, 'dist');
const TEST = 'AKfycbzt6QFqc0h60vhrbD1vay_4-0pCyFjX1RAwmtg1QcTqnU7LbpZlvsJEhf-ZgGRcbhlGeg';
const PAGINE = ['index.html', 'presepe.html', 'sala.html', 'manifest.webmanifest', 'installatore.html', 'installatore-privacy.html',
  'badge-4a.png', 'icona-180.png', 'icona-192.png', 'icona-512.png'], CARTELLE = ['img', 'giochi', 'video', 'libri', 'scuola'];
const fermo = m => { console.error('✗ NON SI PUBBLICA: ' + m); process.exit(1); };

fs.rmSync(FUORI, { recursive: true, force: true }); fs.mkdirSync(FUORI);
for (const f of PAGINE) fs.copyFileSync(path.join(RADICE, f), path.join(FUORI, f));
for (const c of CARTELLE) fs.cpSync(path.join(RADICE, c), path.join(FUORI, c), { recursive: true });

const indice = path.join(FUORI, 'index.html');
let h = fs.readFileSync(indice, 'utf8');
const riga = /var URL_SCRIPT = '[^']*';/g;
if ((h.match(riga) || []).length !== 1) fermo('non trovo la riga URL_SCRIPT');
h = h.replace(riga, "var URL_SCRIPT = '';   // BETA: l'indirizzo dello script vero qui non c'è");
fs.writeFileSync(indice, h);
const numero = (h.match(/VERSIONE_PAGINA = '([\d.]+)'/) || [])[1] || fermo('non trovo la versione della pagina');
fs.writeFileSync(path.join(FUORI, 'sw.js'), fs.readFileSync(path.join(RADICE, 'firebase/sw.js'), 'utf8').replace("'beta4a-vNUMERO'", "'beta4a-v" + numero + "'"));

if (!h.includes('var IN_PROVA = !CASE_VERE.some(')) fermo('index.html non riconosce la prova dall\'indirizzo (versione vecchia?)');
const file = fs.readdirSync(FUORI, { recursive: true }).map(f => path.join(FUORI, f)).filter(f => fs.statSync(f).isFile());
let test = 0;
for (const f of file.filter(f => /\.(html|js|webmanifest|txt|json)$/.test(f))) {
  for (const id of fs.readFileSync(f, 'utf8').match(/AKfycb[A-Za-z0-9_-]+/g) || []) { if (id !== TEST) fermo(path.basename(f) + ' contiene uno script che non è TEST'); test++; }
}
if (test !== 1) fermo('lo script TEST doveva esserci una volta sola, trovato ' + test);
if (!/const CACHE = 'beta4a-v[\d.]+'/.test(fs.readFileSync(path.join(FUORI, 'sw.js'), 'utf8'))) fermo('sw.js non è quello della BETA');
console.log('✓ pronta: ' + file.length + ' file, solo script TEST, sw.js della BETA');
