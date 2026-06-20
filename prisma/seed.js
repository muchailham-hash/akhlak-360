import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    // Reset all data
    await prisma.auditLog.deleteMany({});
    await prisma.assessmentResponse.deleteMany({});
    await prisma.assessmentReport.deleteMany({});
    await prisma.iDP.deleteMany({});
    await prisma.peerNomination.deleteMany({});
    await prisma.assessment.deleteMany({});
    await prisma.behavioralAnchor.deleteMany({});
    await prisma.coreValue.deleteMany({});
    await prisma.period.deleteMany({});
    await prisma.user.deleteMany({});
    console.log('Database cleared.');
    // Create Periods
    const period = await prisma.period.create({
        data: { name: 'Periode 1 2026', is_active: true, start_date: new Date('2026-01-01'), end_date: new Date('2026-06-30') }
    });
    const pastPeriod = await prisma.period.create({
        data: { name: 'Periode 2 2025', is_active: false, start_date: new Date('2025-07-01'), end_date: new Date('2025-12-31') }
    });
    const olderPeriod = await prisma.period.create({
        data: { name: 'Periode 1 2025', is_active: false, start_date: new Date('2025-01-01'), end_date: new Date('2025-06-30') }
    });
    // Create Core Values
    const akhlak = [
        { name: 'Amanah', description: 'Memegang teguh kepercayaan.', indicators: ['Memenuhi janji', 'Bertanggung jawab', 'Berpegang teguh pada moral'] },
        { name: 'Kompeten', description: 'Terus belajar dan berkembang.', indicators: ['Meningkatkan kompetensi', 'Membantu belajar', 'Kualitas terbaik'] },
        { name: 'Harmonis', description: 'Peduli dan menghargai perbedaan.', indicators: ['Menghargai setiap orang', 'Suka menolong', 'Lingkungan kondusif'] },
        { name: 'Loyal', description: 'Berdedikasi untuk Bangsa.', indicators: ['Menjaga nama baik', 'Rela berkorban', 'Mematuhi pimpinan'] },
        { name: 'Adaptif', description: 'Inovatif dan antusias.', indicators: ['Cepat menyesuaikan', 'Terus berinovasi', 'Bertindak proaktif'] },
        { name: 'Kolaboratif', description: 'Sinergis.', indicators: ['Memberi kesempatan', 'Terbuka bekerja sama', 'Pemanfaatan sumber daya'] }
    ];
    for (const cv of akhlak) {
        const createdCV = await prisma.coreValue.create({ data: { name: cv.name, description: cv.description } });
        for (const ind of cv.indicators) {
            await prisma.behavioralAnchor.create({ data: { core_value_id: createdCV.id, indicator: ind } });
        }
    }
    // Create Manajemen
    const dirHc = await prisma.user.create({ data: { nik: 'M001', name: 'Direktur HC', email: 'dir.hc@energi.co.id', role: 'manajemen', department: 'Direksi', hashed_password: 'manajemen123' } });
    const dirOps = await prisma.user.create({ data: { nik: 'M002', name: 'Direktur Operasional', email: 'dir.ops@energi.co.id', role: 'manajemen', department: 'Direksi', hashed_password: 'manajemen123' } });
    const vpOps = await prisma.user.create({ data: { nik: 'M003', name: 'VP Operations', email: 'vp.ops@energi.co.id', role: 'manajemen', department: 'Manajemen', hashed_password: 'manajemen123', supervisor_id: dirOps.id } });
    const vpEng = await prisma.user.create({ data: { nik: 'M004', name: 'VP Engineering', email: 'vp.eng@energi.co.id', role: 'manajemen', department: 'Manajemen', hashed_password: 'manajemen123', supervisor_id: dirOps.id } });
    // Create Atasan
    const budi = await prisma.user.create({ data: { nik: 'B001', name: 'Budi Manajer', email: 'budi.m@energi.co.id', role: 'atasan', department: 'Engineering', hashed_password: 'atasan123', supervisor_id: vpEng.id } });
    const sari = await prisma.user.create({ data: { nik: 'B002', name: 'Sari Supervisor', email: 'sari.s@energi.co.id', role: 'atasan', department: 'Finance', hashed_password: 'atasan123', supervisor_id: dirHc.id } });
    const doni = await prisma.user.create({ data: { nik: 'B003', name: 'Doni Manajer', email: 'doni.m@energi.co.id', role: 'atasan', department: 'Operations', hashed_password: 'atasan123', supervisor_id: vpOps.id } });
    // Create Admins
    await prisma.user.create({ data: { nik: 'A001', name: 'Admin HR Satu', email: 'admin@energi.co.id', role: 'admin', department: 'HR', hashed_password: 'admin123', supervisor_id: dirHc.id } });
    // Create Karyawan
    const karyawanData = [
        { nik: 'K001', name: 'Fadhil Ahmad', email: 'fadhil.a@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K002', name: 'Bima Satria', email: 'bima.s@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K003', name: 'Dimas Anggara', email: 'dimas.a@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K004', name: 'Lia Kusuma', email: 'lia.k@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K005', name: 'Raka Pratama', email: 'raka.p@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K006', name: 'Sinta Wati', email: 'sinta.w@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K007', name: 'Joko Widodo', email: 'joko.w@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K008', name: 'Eka Saputra', email: 'eka.s@energi.co.id', dept: 'Engineering', sup: budi.id },
        { nik: 'K009', name: 'Dewi Lestari', email: 'dewi.l@energi.co.id', dept: 'Finance', sup: sari.id },
        { nik: 'K010', name: 'Rina Nose', email: 'rina.n@energi.co.id', dept: 'Finance', sup: sari.id },
        { nik: 'K011', name: 'Agus Salim', email: 'agus.s@energi.co.id', dept: 'Finance', sup: sari.id },
        { nik: 'K012', name: 'Cici Paramida', email: 'cici.p@energi.co.id', dept: 'Finance', sup: sari.id },
        { nik: 'K013', name: 'Bayu Skak', email: 'bayu.s@energi.co.id', dept: 'Finance', sup: sari.id },
        { nik: 'K014', name: 'Rizky Billar', email: 'rizky.b@energi.co.id', dept: 'Operations', sup: doni.id },
        { nik: 'K015', name: 'Tukul Arwana', email: 'tukul.a@energi.co.id', dept: 'Operations', sup: doni.id },
        { nik: 'K016', name: 'Andi Mallarangeng', email: 'andi.m@energi.co.id', dept: 'Operations', sup: doni.id },
        { nik: 'K017', name: 'Sule Sutisna', email: 'sule.s@energi.co.id', dept: 'Operations', sup: doni.id },
        { nik: 'K018', name: 'Ariel Noah', email: 'ariel.n@energi.co.id', dept: 'Operations', sup: doni.id },
    ];
    const karyawanIds = [];
    for (const k of karyawanData) {
        const user = await prisma.user.create({ data: { nik: k.nik, name: k.name, email: k.email, role: 'karyawan', department: k.dept, hashed_password: 'karyawan123', supervisor_id: k.sup } });
        karyawanIds.push({ id: user.id, sup: k.sup });
        // Create random reports for everyone
        const randomScore = () => (Math.random() * (5 - 3) + 3);
        const scoreAmanah = randomScore();
        const scoreKompeten = randomScore();
        const scoreHarmonis = randomScore();
        const scoreLoyal = randomScore();
        const scoreAdaptif = randomScore();
        const scoreKolaboratif = randomScore();
        const finalScore = (scoreAmanah + scoreKompeten + scoreHarmonis + scoreLoyal + scoreAdaptif + scoreKolaboratif) / 6;
        await prisma.assessmentReport.create({
            data: {
                user_id: user.id, period_id: period.id, final_score: finalScore,
                scores_breakdown: { "Amanah": scoreAmanah, "Kompeten": scoreKompeten, "Harmonis": scoreHarmonis, "Loyal": scoreLoyal, "Adaptif": scoreAdaptif, "Kolaboratif": scoreKolaboratif },
                category_scores: { "self": randomScore(), "peer": randomScore(), "atasan": randomScore(), "bawahan": randomScore() }
            }
        });
        if (Math.random() > 0.5) {
            await prisma.assessmentReport.create({
                data: {
                    user_id: user.id, period_id: pastPeriod.id, final_score: finalScore - 0.2,
                    scores_breakdown: { "Amanah": scoreAmanah, "Kompeten": scoreKompeten, "Harmonis": scoreHarmonis, "Loyal": scoreLoyal, "Adaptif": scoreAdaptif, "Kolaboratif": scoreKolaboratif },
                    category_scores: { "self": randomScore(), "peer": randomScore(), "atasan": randomScore(), "bawahan": randomScore() }
                }
            });
        }
    }
    // Seed IDP for specific Karyawan (Fadhil, who is K001 -> index 0)
    const fadhilId = karyawanIds[0].id;
    const bimaId = karyawanIds[1].id;
    const dewiId = karyawanIds[8].id;
    await prisma.iDP.create({
        data: {
            user_id: fadhilId,
            period_id: period.id,
            status: 'SUBMITTED',
            strengths: 'Kemampuan analisis teknikal yang baik, teliti.',
            weaknesses: 'Kurang proaktif dalam rapat lintas divisi.',
            goals: [
                { action: 'Pelatihan Komunikasi Efektif', timeline: 'Q3 2026' },
                { action: 'Sertifikasi Analis', timeline: 'Q4 2026' }
            ]
        }
    });
    // Seed AssessmentReport for Atasan Budi, Sari, Doni
    const atasans = [budi, sari, doni];
    for (const a of atasans) {
        const score = (Math.random() * (5 - 4) + 4);
        await prisma.assessmentReport.create({
            data: {
                user_id: a.id, period_id: period.id, final_score: score,
                scores_breakdown: { "Amanah": score, "Kompeten": score, "Harmonis": score, "Loyal": score, "Adaptif": score, "Kolaboratif": score },
                category_scores: { "self": score, "peer": score, "atasan": score, "bawahan": score }
            }
        });
    }
    // Create Peer Nominations
    await prisma.peerNomination.create({
        data: { nominator_id: bimaId, nominee_id: fadhilId, approver_id: budi.id, period_id: period.id, status: 'PENDING', notes: 'Bekerja bersama di proyek A' }
    });
    await prisma.peerNomination.create({
        data: { nominator_id: dewiId, nominee_id: fadhilId, approver_id: sari.id, period_id: period.id, status: 'APPROVED', notes: 'Sinergi antar departemen.' }
    });
    await prisma.peerNomination.create({
        data: { nominator_id: karyawanIds[3].id, nominee_id: karyawanIds[4].id, approver_id: budi.id, period_id: period.id, status: 'PENDING' }
    });
    await prisma.peerNomination.create({
        data: { nominator_id: karyawanIds[5].id, nominee_id: karyawanIds[6].id, approver_id: budi.id, period_id: period.id, status: 'PENDING' }
    });
    // Assign some pending assessments
    // Evaluator: fadhil evaluates budi (atasan)
    await prisma.assessment.create({
        data: { evaluator_id: fadhilId, evaluatee_id: budi.id, period_id: period.id, type: 'atasan', status: 'PENDING' }
    });
    // Evaluator: budi evaluates fadhil (bawahan)
    await prisma.assessment.create({
        data: { evaluator_id: budi.id, evaluatee_id: fadhilId, period_id: period.id, type: 'bawahan', status: 'PENDING' }
    });
    // Evaluator: bima evaluates fadhil (peer)
    await prisma.assessment.create({
        data: { evaluator_id: bimaId, evaluatee_id: fadhilId, period_id: period.id, type: 'peer', status: 'PENDING' }
    });
    console.log(`Seeded complete hierarchy, core values, peer nominations, and reports with LOTS of dummy data successfully!`);
}
main()
    .catch(e => {
    console.error(e);
})
    .finally(async () => {
    await prisma.$disconnect();
});
