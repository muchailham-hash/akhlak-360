const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('D:/Telkom University/Semester 6/APSI/Gacor/Contoh laporan.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('D:/Telkom University/Semester 6/APSI/Gacor/laporan_text.txt', data.text);
    console.log("Extracted text to laporan_text.txt");
}).catch(err => {
    console.error("Error:", err);
});
