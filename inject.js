const fs = require('fs');

const descriptions = {
    "Login": "Halaman ini berfungsi sebagai gerbang utama autentikasi. Pengguna memasukkan NIK dan kata sandi yang divalidasi dengan token sesi berlapis enkripsi.",
    "Admin - Dashboard": "Menyajikan ringkasan statistik (helicopter view) jumlah karyawan aktif, persentase penyelesaian kuesioner, dan jumlah departemen.",
    "Admin - Kelola Karyawan": "Fasilitas bagi Admin untuk mengimpor atau menyinkronkan data master pegawai (HRIS) serta mengatur peran masing-masing pengguna.",
    "Admin - Kelola Kuesioner": "Antarmuka untuk membuat, mengubah, atau menghapus daftar indikator perilaku (anchors) dari Core Values AKHLAK.",
    "Admin - Nominasi Peer": "Memungkinkan Admin memantau proses penunjukan rekan sejawat (peer) untuk melakukan penilaian secara silang.",
    "Admin - Kelola Periode": "Modul untuk mengaktifkan atau menutup siklus penilaian semester atau tahunan agar pengisian data lebih tertib waktu.",
    "Admin - Profil": "Menampilkan detail data pribadi Admin serta opsi untuk mengubah preferensi akun dan kata sandi.",
    "Admin - Rekapitulasi": "Menampilkan tabel komprehensif seluruh nilai akhir karyawan untuk diunduh dalam format spreadsheet atau PDF.",
    
    "Atasan - Dashboard": "Berisi informasi ringkas terkait status tugas penilaian (todo list) dan perkembangan pengisian form oleh bawahan langsung.",
    "Atasan - Approval": "Halaman khusus tempat Atasan menyetujui atau menolak usulan penilai sejawat (peer) yang diajukan oleh bawahannya.",
    "Atasan - Form Penilaian": "Formulir interaktif berskala 1-5 bagi Atasan untuk mengevaluasi kompetensi teknis dan perilaku dari para bawahannya.",
    "Atasan - Rekapitulasi Bawahan": "Rekap nilai spesifik yang hanya menampilkan skor agregat dari tim atau departemen yang dipimpin langsung oleh Atasan tersebut.",
    "Atasan - Export Laporan": "Fasilitas untuk mencetak hasil evaluasi performa seluruh tim ke dalam arsip PDF untuk kebutuhan rapat evaluasi.",
    
    "Karyawan - Dashboard": "Menyajikan progres keterisian kuesioner pribadi (Self) dan daftar antrean (Todo) untuk menilai atasan maupun rekan sejawat.",
    "Karyawan - Form Penilaian (360 Degree)": "Formulir dinamis yang beradaptasi dengan relasi (menilai atasan, sejawat, atau diri sendiri) dengan butir pertanyaan turunan AKHLAK.",
    "Karyawan - Rapor Hasil Kinerja": "Menampilkan rincian visual berupa radar chart atau bar chart yang memetakan skor kekuatan dan kelemahan pribadi.",
    "Karyawan - IDP": "Halaman Individual Development Plan tempat karyawan mengusulkan target pengembangan skill berdasarkan hasil evaluasi.",
    "Karyawan - Riwayat Penilaian": "Menyimpan arsip rapor penilaian dari siklus-siklus sebelumnya untuk memantau trajektori perkembangan secara historis.",
    
    "Manajemen - Dashboard": "Dashboard level eksekutif yang menampilkan matriks agregat tingkat kepatuhan budaya organisasi di seluruh penjuru perusahaan.",
    "Manajemen - Monitoring": "Alat pantau real-time (live tracking) persentase partisipasi karyawan dalam mengisi asesmen per departemen.",
    "Manajemen - Rekapitulasi Perusahaan": "Agregasi data skor 360-derajat tertinggi dan terendah untuk memudahkan pemetaan talent mapping di masa depan.",
    "Manajemen - Export Laporan": "Fitur eksklusif bagi Manajemen untuk mengunduh laporan eksekutif (Executive Summary) performa budaya AKHLAK secara utuh."
};

let content = fs.readFileSync('D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex', 'utf-8');

const lines = content.split('\n');
const newLines = [];

let currentCaption = "";

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    newLines.push(line);
    
    if (line.includes('\\caption{')) {
        // extract caption text, e.g., \caption{Lo-Fi: Admin - Dashboard}
        const match = line.match(/\\caption\{([^:]+):\s*(.+)\}/);
        if (match && match[2]) {
            currentCaption = match[2].trim();
            // clean up (IDP) if present
            if(currentCaption.includes("Individual Development Plan")) {
                currentCaption = "Karyawan - IDP";
            }
        }
    }
    
    if (line.trim() === '\\end{figure}') {
        if (currentCaption) {
            let desc = descriptions[currentCaption];
            if (desc) {
                newLines.push(`\\vspace{0.3cm}`);
                newLines.push(`\\noindent\\textbf{Analisis \& Tujuan:} ${desc}`);
                newLines.push(`\\vspace{0.5cm}`);
            }
            currentCaption = "";
        }
    }
}

fs.writeFileSync('D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex', newLines.join('\n'));
console.log("Injected descriptions successfully.");
