const fs = require('fs');

const path = 'D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex';
let content = fs.readFileSync(path, 'utf-8');

// 1. Fix unescaped &
content = content.replace(/Testing & Quality Assurance/g, 'Testing \\& Quality Assurance');
content = content.replace(/Black Box & Usability/g, 'Black Box \\& Usability');
content = content.replace(/Deployment & Implementation/g, 'Deployment \\& Implementation');
content = content.replace(/Arsitektur & Persiapan/g, 'Arsitektur \\& Persiapan');
content = content.replace(/Frontend & Serverless/g, 'Frontend \\& Serverless');
content = content.replace(/Infrastruktur & Migrasi/g, 'Infrastruktur \\& Migrasi');
content = content.replace(/Menengah & Sosialisasi/g, 'Menengah \\& Sosialisasi');
content = content.replace(/Arsitektur & Bedah/g, 'Arsitektur \\& Bedah');
content = content.replace(/Prisma ORM & PostgreSQL/g, 'Prisma ORM \\& PostgreSQL');
content = content.replace(/Sesi & Otentikasi/g, 'Sesi \\& Otentikasi');

// 2. Fix unescaped %
content = content.replace(/\(40%\)/g, '(40\\%)');
content = content.replace(/\(20%\)/g, '(20\\%)');
content = content.replace(/\(30%\)/g, '(30\\%)');
content = content.replace(/\(10%\)/g, '(10\\%)');
// Also fix 0%
content = content.replace(/"0%"/g, '"0\\%"');

// 3. Enlarge images from 0.7\textwidth to 0.95\textwidth
content = content.replace(/\[width=0\.7\\textwidth\]/g, '[width=0.95\\textwidth]');

fs.writeFileSync(path, content);
console.log('Fixed LaTeX syntax errors and enlarged images.');
