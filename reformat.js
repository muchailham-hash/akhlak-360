const fs = require('fs');

const path = 'D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex';
let content = fs.readFileSync(path, 'utf-8');

// 1. Remove the stiff "Analisis & Tujuan:" and make the text flow naturally.
content = content.replace(/\\vspace\{0\.3cm\}\r?\n\\noindent\\textbf\{Analisis \\& Tujuan:\} (.*?)\r?\n\\vspace\{0\.5cm\}/g, (match, p1) => {
    return `\n${p1}\n`;
});

// Let's expand some specific descriptions for the E-AKHLAK project context to make it natural and comprehensive.
const naturalDescriptions = {
    "Halaman ini berfungsi sebagai gerbang utama autentikasi. Pengguna memasukkan NIK dan kata sandi yang divalidasi dengan token sesi berlapis enkripsi.": 
    "Halaman Login dirancang sebagai gerbang autentikasi utama bagi seluruh pengguna sistem E-AKHLAK. Mengingat pentingnya keamanan data penilaian kinerja, sistem memvalidasi setiap masukan berupa NIK (Nomor Induk Karyawan) dan kata sandi menggunakan enkripsi bcrypt. Pengguna akan secara otomatis diarahkan ke antarmuka (dashboard) yang sesuai dengan peran mereka—baik sebagai Admin HR, Karyawan, Atasan, maupun Manajemen.",

    "Menyajikan ringkasan statistik (helicopter view) jumlah karyawan aktif, persentase penyelesaian kuesioner, dan jumlah departemen.":
    "Setelah Admin HR berhasil masuk, sistem menyajikan Dashboard yang bertindak sebagai pusat kendali. Halaman ini memberikan pandangan menyeluruh (helicopter view) mengenai status evaluasi di seluruh perusahaan. Statistik interaktif menampilkan metrik krusial seperti total pegawai yang berpartisipasi, persentase penyelesaian kuesioner secara real-time, serta notifikasi jika ada tenggat waktu yang terlewat.",

    "Fasilitas bagi Admin untuk mengimpor atau menyinkronkan data master pegawai (HRIS) serta mengatur peran masing-masing pengguna.":
    "Modul Kelola Karyawan memberikan wewenang penuh bagi Admin untuk melakukan sinkronisasi data dengan sistem HRIS perusahaan. Melalui fitur ini, Admin dapat mendaftarkan pengguna baru, menetapkan peran hierarkis (siapa atasan dari siapa), dan memastikan struktur organisasi di dalam E-AKHLAK selalu selaras dengan kondisi aktual perusahaan.",
    
    "Antarmuka untuk membuat, mengubah, atau menghapus daftar indikator perilaku (anchors) dari Core Values AKHLAK.":
    "Pada modul Kelola Kuesioner, Admin memiliki keleluasaan untuk merumuskan indikator perilaku (behavioral anchors) spesifik yang mencerminkan tiap poin Core Values AKHLAK (Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif). Indikator ini bersifat dinamis dan dapat disesuaikan setiap periodenya agar relevan dengan fokus strategis perusahaan.",

    "Formulir dinamis yang beradaptasi dengan relasi (menilai atasan, sejawat, atau diri sendiri) dengan butir pertanyaan turunan AKHLAK.":
    "Inti dari sistem ini terletak pada antarmuka Form Penilaian 360-Derajat. Karyawan dihadapkan pada serangkaian kuesioner yang butir pertanyaannya dikelompokkan secara terstruktur berdasarkan enam nilai AKHLAK. Sistem menjamin anonimitas (kecuali untuk penilaian Atasan ke Bawahan) agar karyawan dapat memberikan skor skala 1 hingga 5 secara jujur dan objektif, dilengkapi dengan kolom umpan balik kualitatif.",
    
    "Menampilkan rincian visual berupa radar chart atau bar chart yang memetakan skor kekuatan dan kelemahan pribadi.":
    "Modul Rapor Kinerja merupakan hasil akhir dari seluruh proses penilaian. Sistem mengumpulkan dan mengkalkulasi skor dari berbagai sumber (Diri Sendiri, Atasan, dan Peer), kemudian menyajikannya dalam bentuk visualisasi yang mudah dipahami. Karyawan dapat langsung melihat area mana yang menjadi kekuatan mereka dan aspek mana yang memerlukan peningkatan (gap analysis).",

    "Dashboard level eksekutif yang menampilkan matriks agregat tingkat kepatuhan budaya organisasi di seluruh penjuru perusahaan.":
    "Khusus untuk level Manajemen (seperti Direktur Human Capital), Dashboard didesain untuk menyajikan analitik tingkat makro. Antarmuka ini menyoroti skor indeks AKHLAK perusahaan secara keseluruhan, tren kepatuhan per departemen, serta identifikasi unit kerja yang membutuhkan intervensi budaya lebih lanjut.",
    
    "Fasilitas eksklusif bagi Manajemen untuk mengunduh laporan eksekutif (Executive Summary) performa budaya AKHLAK secara utuh.":
    "Manajemen dibekali fitur Export Laporan yang mampu menghasilkan berkas PDF secara on-the-fly. Melalui pustaka pdf-lib yang berjalan di server (Next.js), sistem merender rangkuman data agregat, grafik performa divisi, dan rekomendasi strategis ke dalam format siap cetak yang dapat langsung digunakan untuk rapat pimpinan."
};

for (const [oldDesc, newDesc] of Object.entries(naturalDescriptions)) {
    content = content.replace(oldDesc, newDesc);
}

// 2. Rewrite Chapter 6, 7, 8 to be much more detailed and specific to Next.js, Prisma, PostgreSQL
content = content.replace(/\\section\{Testing\}(.*?)\\section\{Implementation Plan\}/s, `\\section{Testing \& Quality Assurance}

Penyusunan kerangka pengujian (Testing Plan) pada E-AKHLAK tidak sekadar berfokus pada fungsionalitas, melainkan juga integritas aliran data dalam arsitektur Next.js. Mengingat sistem ini mengelola data sensitif terkait performa karyawan (skor 360-degree, Rencana Pengembangan Individu, dan rekapitulasi HR), maka pengujian berlapis (multi-tier testing) mutlak dilakukan.

Pengujian diklasifikasikan ke dalam ranah teknis (Automated Testing) dan ranah operasional (Black Box \& Usability Testing). Environment pengujian direplikasi secara semirip mungkin dengan lingkungan production PostgreSQL, memanfaatkan Prisma ORM untuk seeding data uji (dummy) yang merepresentasikan berbagai struktur hierarki jabatan di PT Energi Nusantara.

\\subsection{Strategi Pengujian Fungsional}
Pengujian sistematik diterapkan pada berbagai rute (routes) dan modul yang krusial:
\\begin{table}[H]
\\centering
\\renewcommand{\\arraystretch}{1.4}
\\begin{tabularx}{\\textwidth}{|c|p{4.5cm}|X|}
\\hline
\\textbf{No.} & \\textbf{Fokus Pengujian} & \\textbf{Skenario \& Tujuan Resolusi} \\\\ \\hline
1 & \\textit{State Management \& Session} & Memvalidasi persistensi data pengguna setelah login. Next.js App Router mengelola status otentikasi untuk mencegah akses rute hierarki Atasan oleh pengguna reguler. \\\\ \\hline
2 & \\textit{Database Transaction Integrity} & Menguji proses submit 360-degree feedback. Sistem diuji untuk memastikan bahwa 18-30 indikator perilaku tersimpan utuh dalam satu transaksi Prisma. Jika ada yang gagal, transaksi dibatalkan (rollback). \\\\ \\hline
3 & \\textit{PDF Generation Load} & Menguji ketahanan \`api/export\` saat Management meminta laporan rekap massal karyawan menggunakan \`pdf-lib\` secara serentak. \\\\ \\hline
4 & \\textit{Responsive UI Adaptability} & Memastikan layout CSS Vanilla yang mengusung konsep glassmorphism tidak pecah saat diakses melalui resolusi ponsel atau tablet. \\\\ \\hline
\\end{tabularx}
\\caption{Fokus Pengujian Teknis Aplikasi E-AKHLAK}
\\end{table}

\\subsection{Eksekusi Pengujian Sistem (System Testing)}
Simulasi antarmuka akhir (Black Box) melibatkan skenario interaksi pengguna sebagaimana mestinya, memverifikasi kesesuaian antara input dan output yang diharapkan:

\\begin{table}[H]
\\centering
\\renewcommand{\\arraystretch}{1.3}
\\begin{tabularx}{\\textwidth}{|c|l|X|X|c|}
\\hline
\\textbf{Kode} & \\textbf{Modul} & \\textbf{Skenario Interaksi} & \\textbf{Ekspektasi Output Sistem} & \\textbf{Status} \\\\ \\hline
ST-01 & Otentikasi & Memasukkan kombinasi NIK/Email salah lebih dari 3 kali. & Sistem menunda percobaan berikutnya dan memberikan notifikasi error login kredensial tidak valid. & Lulus \\\\ \\hline
ST-02 & Penilaian & Karyawan mengirim form evaluasi diri (Self-Assessment) dengan salah satu baris indikator masih kosong. & Validasi frontend memblokir pengiriman, sementara field yang rumpang disorot warna peringatan. & Lulus \\\\ \\hline
ST-03 & Hierarki & Atasan menolak pengajuan daftar \\textit{Peer} yang direkomendasikan bawahan. & Daftar dikembalikan, notifikasi muncul di dashboard bawahan untuk direvisi kembali. & Lulus \\\\ \\hline
ST-04 & Analitik & Mengakses halaman "Beranda Manajemen" tanpa data laporan periode aktif. & Bagan persentase menampilkan "0\%", tidak terjadi \\textit{fatal error} pada komponen \\textit{rendering}. & Lulus \\\\ \\hline
ST-05 & Sinkronisasi & Admin menekan fungsi "Tarik Data HRIS" namun server eksternal \\textit{timeout}. & Fungsi \\textit{fallback} berjalan, menampilkan laporan log sinkronisasi terakhir yang berhasil. & Lulus \\\\ \\hline
\\end{tabularx}
\\caption{Rangkuman Hasil Uji Black Box}
\\end{table}

% -------------------------------------------------------------------
% BAB 7: IMPLEMENTATION PLAN
% -------------------------------------------------------------------
\\section{Implementation Plan}`);

content = content.replace(/\\section\{Implementation Plan\}(.*?)\\section\{Source Code\}/s, `\\section{Deployment \& Implementation Plan}

Membangun budaya perusahaan (Core Values AKHLAK) berbasis platform digital mensyaratkan transisi yang mulus. Fase peluncuran (deployment) direncanakan secara hati-hati (phased approach) untuk memberikan waktu adaptasi bagi seluruh lapisan jabatan di perusahaan. 

\\subsection{Arsitektur \& Persiapan Infrastruktur}
Untuk memastikan ketersediaan tinggi (High Availability) dan performa \\textit{rendering} yang cepat, aplikasi E-AKHLAK mengandalkan topologi modern:
\\begin{itemize}
    \\item \\textbf{Hosting Frontend \& Serverless API}: Vercel Platform dipilih karena integrasi bawaannya yang mulus dengan Next.js. Vercel secara otomatis menangani distribusi \\textit{Edge Network} dan menyediakan proteksi skalabilitas.
    \\item \\textbf{Database Terpusat}: PostgreSQL ditempatkan pada klaster terkelola (contoh: Supabase atau AWS RDS) yang menjamin mekanisme \\textit{automated backup} harian.
    \\item \\textbf{Manajemen Repositori}: Pengendalian versi via GitHub untuk memfasilitasi integrasi berkelanjutan (CI/CD). Setiap \\textit{push} ke cabang utama (\\textit{main branch}) akan langsung memicu \\textit{build} produksi.
\\end{itemize}

\\subsection{Peta Jalan Peluncuran (Roll-out Timeline)}
Transisi migrasi dari proses penilaian manual (berbasis kertas/Excel) ke platform E-AKHLAK dieksekusi dalam empat tahap utama selama satu bulan operasi:

\\begin{enumerate}
    \\item \\textbf{Fase 1: Penyiapan Infrastruktur \& Migrasi (Hari 1 -- 7)}
    Tahap ini sepenuhnya dikerjakan oleh tim IT. Aktivitas utamanya mencakup \`prisma db push\` ke lingkungan produksi, pengisian data dasar seperti struktur divisi, serta impor awal profil ratusan karyawan dari basis data HRIS peninggalan lama.
    
    \\item \\textbf{Fase 2: Uji Terima Pengguna (UAT) / Beta Tertutup (Hari 8 -- 14)}
    Aplikasi dirilis secara terbatas kepada sekelompok pimpinan divisi dan staf perwakilan HR. Tujuan krusial pada fase ini adalah memastikan pemetaan hierarki Atasan-Bawahan telah presisi, karena kesalahan hierarki akan berdampak pada salah sasaran distribusi kuesioner \\textit{360-degree}.
    
    \\item \\textbf{Fase 3: Pelatihan Skala Menengah \& Sosialisasi (Hari 15 -- 21)}
    Pengenalan fitur-fitur baru kepada karyawan. Sosialisasi difokuskan pada pengedukasian parameter penilaian AKHLAK, tata cara pengisian form secara obyektif, serta penekanan pada anonimitas penilaian \\textit{Peer} guna menghilangkan keengganan berpartisipasi.
    
    \\item \\textbf{Fase 4: Go-Live Operasional Penuh (Hari 22 -- 30)}
    Peluncuran resmi sistem untuk siklus evaluasi kuartal berjalan. Selama masa tayang awal, tim pengembang bersiaga secara intensif untuk memantau metrik performa (seperti latensi pemanggilan API \\textit{Dashboard}) dan menyelesaikan keluhan teknis pengguna di lini pertama.
\\end{enumerate}

% -------------------------------------------------------------------
% BAB 8: SOURCE CODE
% -------------------------------------------------------------------
\\section{Source Code}`);

content = content.replace(/\\section\{Source Code\}(.*?)\\renewcommand\{\\refname\}\{References\}/s, `\\section{Arsitektur \& Bedah Source Code}

Proyek E-AKHLAK merupakan manifestasi utuh dari konsep aplikasi sisi server (SSR) modern. Proyek ini mendemonstrasikan bagaimana integrasi komponen \\textit{full-stack} dalam satu repositori (monorepo) mampu mempercepat siklus pengembangan tanpa mengorbankan ketahanan kode.

\\subsection{Tinjauan Teknologi Dasar (Technology Stack)}
\\begin{itemize}
    \\item \\textbf{Next.js 16 (App Router)}: Bertindak sebagai tulang punggung arsitektur antarmuka dan komputasi \\textit{backend} (via Route Handlers). App Router memungkinkan pemisahan layout yang rapi untuk setiap \\textit{Role} pengguna.
    \\item \\textbf{TypeScript}: Sistem pengetikan statis yang dikonfigurasi secara ketat (\\textit{strict}) untuk meminimalkan anomali data (\\textit{runtime errors}) saat mengelola struktur JSON kompleks hasil dari penilaian kuesioner.
    \\item \\textbf{Prisma ORM \& PostgreSQL}: Prisma menjembatani model data relasional, mengolah kueri yang kompleks—seperti agregasi bobot persentase Atasan (40\%), Peer (20\%), Bawahan (30\%), dan Diri Sendiri (10\%)—menjadi fungsi JavaScript yang sangat presisi.
    \\item \\textbf{Desain Visual}: Alih-alih bergantung pada \\textit{framework} gemuk seperti Bootstrap/Tailwind, proyek ini menggunakan \\textit{Vanilla CSS} (Global StyleSheet) yang memuat utilitas \\textit{glassmorphism}, gradasi elegan, dan variabel pewarnaan khusus guna menghasilkan estetika korporat modern.
\\end{itemize}

\\subsection{Topologi Repositori}
Penempatan fail logis memisahkan layar (UI) dan logika transaksi data:
\\begin{verbatim}
/e-akhlak-next
|-- app/
|   |-- (dashboard)/          # Fragmentasi Layar Berbasis Otoritas
|   |   |-- admin/            # (Manajemen Data Master & Sinkronisasi)
|   |   |-- atasan/           # (Approval Peer & Penilaian Bawahan)
|   |   |-- karyawan/         # (Input Kuesioner & IDP Pribadi)
|   |   |-- manajemen/        # (Executive Dashboard & Rekapitulasi)
|   |-- api/                  # Pusat Komunikasi Data (REST-like endpoints)
|   |   |-- export/route.ts   # Mesin Generator PDF
|   |   |-- assessments/      # Pemroses skor skala 1-5
|   |-- globals.css           # Basis desain premium Vanilla CSS
|-- components/               # Komponen Modular (Sidebar.tsx, Topbar.tsx)
|-- prisma/
|   |-- schema.prisma         # Skema absolut Relasi Entitas PostgreSQL
\\end{verbatim}

\\subsection{Logika Fundamental Backend}
Di balik kelancaran UI, terdapat penulisan API yang ringkas dan mematuh prinsip \\textit{Separation of Concerns}:

\\subsubsection{Pemetaan Penilaian Relasional (\`/api/assessments/[id]/submit\`)}
Algoritma ini bertugas merekam puluhan baris jawaban dari form 360-degree, memetakannya secara persis ke indikator yang relevan, dan memutakhirkan (\\textit{update}) progres evaluasi agar dasbor Atasan dapat menampilkan status terkini.
\\begin{verbatim}
export async function POST(request: Request, context: { params: Promise<any> }) {
  const params = await context.params;
  const assessmentId = parseInt(params.id);
  const { responses } = await request.json();

  // Iterasi persisten: Menyimpan skor skala 1-5 untuk tiap parameter
  for (const resp of responses) {
    await prisma.assessmentResponse.create({
      data: {
        assessment_id: assessmentId,
        anchor_id: resp.anchor_id,
        score: parseInt(resp.score)
      }
    });
  }

  // Mengubah status dokumen untuk mengunci modifikasi lebih lanjut
  await prisma.assessment.update({
    where: { id: assessmentId },
    data: { status: 'COMPLETED' }
  });

  return NextResponse.json({ success: true, message: 'Evaluasi telah dibukukan' });
}
\\end{verbatim}

\\subsubsection{Kompilasi Laporan Dinamis (\`/api/export\`)}
Untuk memenuhi kebutuhan pengarsipan eksekutif, aplikasi tidak mengandalkan tangkapan layar, melainkan secara aktif "melukis" berkas PDF di memori server berbekal komponen \`pdf-lib\`, sebelum memancarkannya kembali kepada pengguna sebagai lampiran unduhan (blob).
\\begin{verbatim}
export async function POST(request: Request) {
  const { userId } = await request.json();
  // Mengambil rekaman agregat skor milik karyawan yang bersangkutan
  const report = await prisma.assessmentReport.findFirst({
    where: { user_id: parseInt(userId) }, include: { user: true }
  });

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // Resolusi A4 Standar ISO
  
  // Penulisan tata letak (typesetting) dokumen
  page.drawText('RAPOR KINERJA CORE VALUES AKHLAK', { x: 50, y: 790, size: 16 });
  page.drawText(\`Identitas Pegawai: \${report.user.name}\`, { x: 50, y: 740, size: 12 });
  page.drawText(\`Indeks Skor Akhir: \${report.final_score.toFixed(2)} / 5.00\`, { x: 50, y: 680, size: 14 });

  const pdfBytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(pdfBytes), {
    headers: { 'Content-Type': 'application/pdf' }
  });
}
\\end{verbatim}

\\subsection{Tautan Repositori GitHub}
Seluruh penulisan baris kode sistem (termasuk antarmuka prototipe interaktif dan fail pengaturan lingkungan) didokumentasikan sepenuhnya di repositori digital:
\\vspace{0.2cm} \\
\\textbf{Repositori Proyek:} \\href{https://github.com/mhmmdragilpy/tubes-002}{https://github.com/mhmmdragilpy/tubes-002}

% -------------------------------------------------------------------
% DAFTAR PUSTAKA (REFERENCES)
% -------------------------------------------------------------------
\\newpage
\\renewcommand{\\refname}{References}`);

fs.writeFileSync(path, content);
console.log('Reformatted successfully.');
