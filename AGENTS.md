# Itineraries

Repository statico JANDASSS.ROUTE per creare e pubblicare itinerari come caroselli social.

## Struttura

- `index.html`: landing page nella root; contiene la card di ogni itinerario e punta al relativo `index.html`.
- `<Paese> - <Mese>/`: una cartella per ogni itinerario, con:
  - `index.html`: viewer dell'itinerario.
  - `slides.html`: slide HTML in formato fisso 1080×1350 per l'esportazione PNG.
  - `Caption.txt`: caption social dell'itinerario.
  - `img/`: foto e altri asset referenziati dall'HTML.
  - `slides/`: PNG delle slide esportate.
- `Docs/`: documentazione di brand e template, inclusi `BrandKit_V3.md` e `TEMPLATE.md`.
- `scripts/`: script Node.js per esportare PNG e PDF; istruzioni in `scripts/README.md`.
- `debug/`: regole di uniformità e verifica del viewer.
- `Seasonal Effects/`: effetti stagionali utilizzati dai viewer.

## Creare un itinerario

1. Studiare i file di riferimento reali, in particolare `Georgia - April/`, `Azerbaigian - February/`, `Docs/BrandKit_V3.md`, `Docs/TEMPLATE.md`, `debug/REGOLE-UNIFORMITA.md` e `scripts/export-png.js`.
2. Creare la cartella `<Paese> - <Mese>/` seguendo la nomenclatura esistente.
3. Aggiungere la card del nuovo itinerario nella root `index.html`.
4. Rispettare palette, font, flag strip e struttura delle slide definite dal Brand Kit.
5. Aggiungere le foto in `img/` ed esportare i PNG con gli script del repository.

## Export PNG

Al primo utilizzo, installare le dipendenze:

```bash
cd scripts
npm install
```

Esportare tutte le slide:

```bash
node export-png.js "../Georgia - April/slides.html" "../Georgia - April/img" "../Georgia - April/slides"
```

Esportare una sola slide:

```bash
node export-png.js "../Georgia - April/slides.html" "../Georgia - April/img" "../Georgia - April/slides" --slide 3
```
