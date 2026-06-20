const fs = require('fs');

const path = 'D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex';
let content = fs.readFileSync(path, 'utf-8');

// Replace the literal string
content = content.replace(/\\noindent\\textbf\{Analisis & Tujuan:\}/g, '\\noindent\\textbf{Deskripsi:}');
content = content.replace(/\\noindent\\textbf\{Analisis \\& Tujuan:\}/g, '\\noindent\\textbf{Deskripsi:}');

fs.writeFileSync(path, content);
console.log('Replaced successfully.');
