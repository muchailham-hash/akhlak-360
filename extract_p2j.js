const fs = require('fs');
const PDFParser = require("pdf2json");

const pdfParser = new PDFParser(this, 1);

pdfParser.on("pdfParser_dataError", errData => console.error(errData.parserError));
pdfParser.on("pdfParser_dataReady", pdfData => {
    fs.writeFileSync("laporan_text.txt", pdfParser.getRawTextContent());
    console.log("Extracted text successfully.");
});

pdfParser.loadPDF("D:/Telkom University/Semester 6/APSI/Gacor/Contoh laporan.pdf");
