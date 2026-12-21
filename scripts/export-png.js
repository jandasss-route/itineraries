/**
 * export-png.js — Flexible Modern Explorer
 * Esporta ogni slide dell'HTML come PNG 1080x1350
 *
 * SETUP (prima volta, se node_modules non è presente):
 *   cd scripts && npm install
 *
 * USO:
 *   node export-png.js <html-file> <images-dir> <output-dir>
 *
 *   <html-file>   file HTML con le slide (es. "../Georgia - April/slides.html")
 *   <images-dir>  cartella da cui prendere le immagini referenziate nell'HTML
 *   <output-dir>  cartella dove salvare i PNG creati
 *
 *   Tutti e 3 obbligatori. Opzionale:
 *   --slide N     esporta solo la slide N (1-based)
 *
 * ESEMPI:
 *   node export-png.js "../Georgia - April/slides.html" "../Georgia - April/img" "../Georgia - April/slides"
 *   node export-png.js ../Azerbaigian\ -\ February/index.html ../Azerbaigian\ -\ February/img ../Azerbaigian\ -\ February/slides --slide 3
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const os = require('os');

const SLIDE_W = 1080;
const SLIDE_H = 1350;

const USAGE = `Uso: node export-png.js <html-file> <images-dir> <output-dir> [--slide N]

  <html-file>    file HTML con le slide (obbligatorio)
  <images-dir>  cartella da cui prendere le immagini (obbligatoria)
  <output-dir>  cartella dove salvare le slide PNG (obbligatoria)
  --slide N     (opzionale) esporta solo la slide N, 1-based`;

// ── ARGOMENTI ───────────────────────────────────────────
const positional = process.argv.slice(2).filter(a => a !== '--slide' && !(a.match(/^-?\d+$/) && process.argv[process.argv.indexOf(a) - 1] === '--slide'));
const slideIdx = process.argv.indexOf('--slide');
const ONLY_SLIDE = slideIdx !== -1 ? parseInt(process.argv[slideIdx + 1]) : null;

const [htmlArg, imagesArg, outputArg] = positional;

const missing = [];
if (!htmlArg) missing.push('<html-file>  (file HTML con le slide)');
if (!imagesArg) missing.push('<images-dir>  (cartella delle immagini)');
if (!outputArg) missing.push('<output-dir>  (cartella dove salvare le slide)');

if (missing.length > 0) {
  console.error('❌  Argomenti mancanti:');
  missing.forEach(m => console.error(`    - ${m}`));
  console.error(`\n${USAGE}`);
  process.exit(1);
}

// ── VALIDAZIONE ─────────────────────────────────────────
const htmlPath = path.resolve(htmlArg);
const imagesDir = path.resolve(imagesArg);
const outputDir = path.resolve(outputArg);

if (!fs.existsSync(htmlPath) || !fs.statSync(htmlPath).isFile()) {
  console.error(`❌  File HTML non trovato: ${htmlPath}`);
  console.error('\n' + USAGE);
  process.exit(1);
}

if (!fs.existsSync(imagesDir) || !fs.statSync(imagesDir).isDirectory()) {
  console.error(`❌  Cartella immagini non trovata: ${imagesDir}`);
  console.error('\n' + USAGE);
  process.exit(1);
}

if (ONLY_SLIDE !== null && isNaN(ONLY_SLIDE)) {
  console.error(`❌  --slide richiede un numero: --slide ${process.argv[slideIdx + 1]}`);
  console.error('\n' + USAGE);
  process.exit(1);
}

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

// ── TEMP: HTML +-immagini risolti ───────────────────────
// L'HTML referencia le immagini con path relativi (es. img/foto1.jpg).
// Si copia l'HTML in una temp dir e, per ogni Referenced path, si cerca
// il file in images-dir e si ripone al path referenziato.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'export-png-'));
const tmpHtml = path.join(tmpDir, path.basename(htmlPath));

const htmlContent = fs.readFileSync(htmlPath, 'utf8');
fs.copyFileSync(htmlPath, tmpHtml);

const refs = new Set();
const refRe = /(?:url\(\s*['"]?|src=['"]?)([^'")]+\.(?:png|jpe?g|webp|gif))/gi;
let m;
while ((m = refRe.exec(htmlContent)) !== null) refs.add(m[1]);

const imagesFlat = new Map();
for (const entry of fs.readdirSync(imagesDir)) {
  const stat = fs.statSync(path.join(imagesDir, entry));
  if (stat.isFile()) imagesFlat.set(entry.toLowerCase(), path.join(imagesDir, entry));
}

let resolved = 0;
let unresolved = 0;
for (const ref of refs) {
  const base = path.basename(ref).toLowerCase();
  const src = imagesFlat.get(base);
  if (!src) { unresolved++; continue; }
  const dest = path.join(tmpDir, ref);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  resolved++;
}

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Viewport largo quanto una slide; altezza grande per contenere tutte le slide
  await page.setViewport({ width: SLIDE_W, height: SLIDE_H * 10, deviceScaleFactor: 1 });

  await page.goto(`file://${tmpHtml}`, { waitUntil: 'networkidle0' });

  // Aspetta che i font Google siano caricati
  await page.evaluateHandle('document.fonts.ready');

  // Raccogli tutti i .slide presenti
  const slides = await page.$$('.slide');

  if (slides.length === 0) {
    console.error('❌  Nessun elemento .slide trovato nell\'HTML.');
    await browser.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
    process.exit(1);
  }

  console.log(`\n📂  Output → ${outputDir}/`);
  console.log(`🖼   Immagini: ${resolved} referenziate risolte` + (unresolved ? `, ${unresolved} non trovate in ${imagesDir}` : ''));
  console.log(`🎞   ${slides.length} slide trovate in ${path.basename(htmlPath)}\n`);

  for (let i = 0; i < slides.length; i++) {
    const num = i + 1;
    if (ONLY_SLIDE && ONLY_SLIDE !== num) continue;

    const filename = `slide-${String(num).padStart(2, '0')}.png`;
    const outPath = path.join(outputDir, filename);

    // Bounding box della slide
    const box = await slides[i].boundingBox();

    await page.screenshot({
      path: outPath,
      clip: {
        x: box.x,
        y: box.y,
        width:  SLIDE_W,
        height: SLIDE_H,
      },
    });

    console.log(`  ✓  ${filename}`);
  }

  await browser.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log('\n✅  Export completato.\n');
})();
