# Flexible Modern Explorer — Carousel Generator

Script di esportazione: PNG 1080×1350 dalle slide HTML, e PDF da immagini.

## Primo utilizzo (repo appena clonata)

`node_modules/` non è versionato (escluso da `.gitignore`), quindi va installato una volta:

```bash
cd scripts
npm install
```

Instala le dipendenze dal `package.json` (puppeteer, pdf-lib). Richiede Node.js sul PATH.

## Esportare le slide in PNG

```bash
node export-png.js <html-file> <images-dir> <output-dir> [--slide N]
```

| Argomento | Obbligatorio | Descrizione |
|---|---|---|
| `<html-file>` | sì | File HTML con le slide (es. `../Georgia - April/slides.html`) |
| `<images-dir>` | sì | Cartella da cui prendere le immagini referenziate nell'HTML |
| `<output-dir>` | sì | Cartella dove salvare i PNG creati (vi_creata se non esiste) |
| `--slide N` | no | Esporta solo la slide N (1-based), utile per test rapidi |

Tutti e 3 gli argomenti posizionali sono obbligatori: se manca qualcosa lo script
stampa quale e l'usage, ed esce con codice 1.

Le immagini nell'HTML sono referenziate con path relativi (es. `img/foto1.jpg`):
lo script risolve ogni riferimento cercando il file in `<images-dir>` e lo ripone
al path atteso in una temp dir, così il rendering funziona anche se HTML e immagini
stano in cartelle diverse.

```bash
# Georgia: slide + img + output
node export-png.js "../Georgia - April/slides.html" "../Georgia - April/img" "../Georgia - April/slides"

# Azerbaigian, solo la slide 3
node export-png.js "../Azerbaigian - February/index.html" "../Azerbaigian - February/img" "../Azerbaigian - February/slides" --slide 3
```

## Generare un PDF dalle immagini

```bash
node generate-pdf.js <images-dir> <output.pdf>
```

Unisce in un PDF (una pagina per pagina) le immagini `.jpg/.jpeg/.png` della cartella,
in ordine numerico naturale.

## Aggiungere le foto

Nel file HTML, ogni slide con foto ha un commento che indica dove intervenire.
Cerca `--photo-url` e sostituisci `none` con il path della tua immagine:

```css
/* Prima */
style="--photo-url: none"

/* Dopo */
style="--photo-url: url('img/foto1.jpg')"
```

Il path è relativo all'HTML: `img/foto1.jpg` significa `img/foto1.jpg` accanto all'HTML
(per questo in export si passa `<images-dir>` esplicito).

## Cambiare preset / token

Le palette del brand kit stanno nelle variabili CSS di `.slide` (o `:root`) nel file HTML.
Vedi `Docs/BrandKit_V3.md` (preset Travel Book 08/09) e `Docs/brand_kit_reference.html`
(preset legacy 01–07):

| Variabile     | Preset 01 Cold | Preset 04 Arid | Preset 05 East |
|---------------|----------------|----------------|----------------|
| `--bg`        | #111315        | #0F0C08        | #0A0E14        |
| `--text`      | #F4F4F5        | #F4F0E8        | #E8F0F4        |
| `--accent`    | #52B788        | #C8924A        | #3FA8D4        |
| `--accent2`   | #2D6A4F        | #8A4A1C        | #D43F6A        |

## Creare un nuovo carosello

1. Duplica l'HTML di una route esistente (o `carousel.html`) e rinominalo
2. Sostituisci tutti i testi
3. Aggiorna le foto in `img/` e i path `--photo-url`
4. Scegli il preset modificando le variabili CSS (vedi `Docs/BrandKit_V3.md`)
5. Esegui: `node export-png.js <nuovo.html> <img-dir> <slides-dir>`
