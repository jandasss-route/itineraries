const fs = require("fs");
const path = require("path");
const { PDFDocument } = require("pdf-lib");

async function imagesToPdf(inputDir, outputFile) {
  const files = fs.readdirSync(inputDir)
    .filter(file => /\.(jpg|jpeg|png)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (files.length === 0) {
    throw new Error("Nessuna immagine trovata nella cartella.");
  }

  const pdf = await PDFDocument.create();

  for (const file of files) {
    const filePath = path.join(inputDir, file);
    const imageBytes = fs.readFileSync(filePath);

    let image;

    if (/\.png$/i.test(file)) {
      image = await pdf.embedPng(imageBytes);
    } else {
      image = await pdf.embedJpg(imageBytes);
    }

    const { width, height } = image.scale(1);

    // Pagina della stessa dimensione dell'immagine
    const page = pdf.addPage([width, height]);

    page.drawImage(image, {
      x: 0,
      y: 0,
      width,
      height,
    });

    console.log(`Aggiunta: ${file}`);
  }

  const pdfBytes = await pdf.save();
  fs.writeFileSync(outputFile, pdfBytes);

  console.log(`\nPDF creato: ${outputFile}`);
}

// Uso:
// node images-to-pdf.js ./foto output.pdf

const inputDir = process.argv[2];
const outputFile = process.argv[3];

if (!inputDir || !outputFile) {
  console.error("Uso: node images-to-pdf.js <cartella> <output.pdf>");
  process.exit(1);
}

imagesToPdf(inputDir, outputFile)
  .catch(err => {
    console.error("Errore:", err.message);
    process.exit(1);
  });