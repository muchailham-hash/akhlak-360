const fs = require('fs');

const path = 'D:/Telkom University/Semester 6/APSI/Gacor/latex/main.tex';
let content = fs.readFileSync(path, 'utf-8');

const additionalBackendSections = `\\subsubsection{Manajemen Sesi \& Otentikasi (\\texttt{/api/login})}
Rute ini bertanggung jawab atas verifikasi masukan (login) dari pengguna, membedakan otorisasi (\`role\`) apakah entitas yang masuk adalah seorang Admin, Karyawan, Atasan, atau Manajemen.
\\begin{verbatim}
export async function POST(request: Request) {
  const { username, password } = await request.json();
  const user = await prisma.user.findFirst({
    where: { OR: [{ email: username }, { nik: username }] }
  });

  if (user) {
    return NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, role: user.role, department: user.department }
    });
  } else {
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  }
}
\\end{verbatim}

\\subsubsection{Sistem Persetujuan Nominasi Peer (\\texttt{/api/nominations})}
Sistem penilaian 360-degree mengharuskan Karyawan dinilai oleh rekannya. Rute ini memfasilitasi pembuatan nominasi (\`POST\`) dan persetujuan oleh Atasan (\`PUT\`).
\\begin{verbatim}
export async function PUT(request: Request) {
  const { id, status, notes } = await request.json();
  
  // Memperbarui status nominasi dari PENDING ke APPROVED atau REJECTED
  const nomination = await prisma.peerNomination.update({
    where: { id: parseInt(id) },
    data: { status, notes }
  });
  return NextResponse.json({ message: 'Status updated', nomination });
}
\\end{verbatim}

\\subsubsection{Agregasi Data Monitoring (\\texttt{/api/monitoring})}
API ini menangani kalkulasi analitik skala makro untuk digunakan pada Dashboard Manajemen, merangkum metrik penyelesaian evaluasi seluruh divisi.
\\begin{verbatim}
export async function GET(request: Request) {
  const period = await prisma.period.findFirst({ where: { is_active: true } });
  
  // Mengambil populasi karyawan beserta relasi tugas evaluasi mereka
  const users = await prisma.user.findMany({
    where: { role: { not: 'admin' } },
    include: { supervisor: true, subordinates: true, assessmentsGiven: { where: { period_id: period.id } } }
  });

  // Melakukan iterasi kalkulasi progress penyelesaian (Selesai, Proses, Belum Mulai)
  // serta melakukan pemeringkatan prioritas departemen.
  
  return NextResponse.json({
    periodName: period.name,
    totalUsers: users.length,
    completedCount: completedCount,
    departmentProgress: deptArray, // Persentase keterisian per departemen
    uncompletedUsers: uncompletedUsers.slice(0, 10) // 10 Karyawan dengan prioritas terendah
  });
}
\\end{verbatim}

\\subsubsection{Rencana Pengembangan Individu / IDP (\\texttt{/api/idp})}
Menyimpan penjabaran kekuatan, kelemahan, dan rencana aksi (Action Plan) pasca-evaluasi sebagai format JSON ke dalam PostgreSQL.
\\begin{verbatim}
export async function POST(request: Request) {
  const data = await request.json();
  const period = await prisma.period.findFirst({ where: { is_active: true } });

  const idp = await prisma.iDP.create({
    data: {
      user_id: data.user_id,
      period_id: period.id,
      strengths: data.strengths,
      weaknesses: data.weaknesses,
      goals: data.goals, // Disimpan secara serialisasi JSON Array
      status: 'SUBMITTED'
    }
  });
  return NextResponse.json({ message: 'IDP Saved', idp });
}
\\end{verbatim}

\\subsection{Tautan Repositori GitHub}`;

content = content.replace(/\\subsection\{Tautan Repositori GitHub\}/g, additionalBackendSections);

fs.writeFileSync(path, content);
console.log('Added more backend sections.');
