import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const role = searchParams.get('role');

    if (!userId || !role) {
      return NextResponse.json({ error: 'Missing userId or role' }, { status: 400 });
    }

    const notifications = [];
    const uid = parseInt(userId);

    const activePeriod = await prisma.period.findFirst({ where: { is_active: true } });

    // Karyawan & Atasan: Check pending assessments
    if ((role === 'karyawan' || role === 'atasan') && activePeriod) {
      const pendingAssessments = await prisma.assessment.count({
        where: { evaluator_id: uid, period_id: activePeriod.id, status: { not: 'COMPLETED' } }
      });
      if (pendingAssessments > 0) {
        notifications.push({
          id: `eval-${uid}`,
          title: 'Penilaian Tertunda',
          message: `Anda memiliki ${pendingAssessments} penilaian yang belum diselesaikan.`,
          type: 'warning',
          link: `/${role}/form-penilaian`,
          time: new Date().toISOString()
        });
      }

      // Check IDP
      const idp = await prisma.iDP.findFirst({
        where: { user_id: uid, period_id: activePeriod.id }
      });
      if (!idp || idp.status === 'DRAFT') {
        notifications.push({
          id: `idp-${uid}`,
          title: 'Rencana Pengembangan (IDP)',
          message: `Jangan lupa untuk mengisi dan men-submit IDP Anda.`,
          type: 'primary',
          link: `/${role}/idp`,
          time: new Date().toISOString()
        });
      }
    }

    // Atasan: Check pending peer approvals
    if (role === 'atasan' && activePeriod) {
      const pendingApprovals = await prisma.peerNomination.count({
        where: { approver_id: uid, period_id: activePeriod.id, status: 'PENDING' }
      });
      if (pendingApprovals > 0) {
        notifications.push({
          id: `appr-${uid}`,
          title: 'Persetujuan Peer',
          message: `Ada ${pendingApprovals} pengajuan penilai yang butuh persetujuan Anda.`,
          type: 'danger',
          link: '/atasan/approval',
          time: new Date().toISOString()
        });
      }
    }

    // Manajemen: General status
    if (role === 'manajemen') {
      notifications.push({
        id: `man-1`,
        title: 'Pemantauan Berjalan',
        message: `Masa penilaian periode ini sedang berlangsung.`,
        type: 'success',
        link: '/manajemen/monitoring',
        time: new Date().toISOString()
      });
    }

    // Admin: Sync status
    if (role === 'admin') {
      const lastSync = await prisma.auditLog.findFirst({
        where: { action: 'SYNC_HRIS' },
        orderBy: { created_at: 'desc' }
      });
      if (lastSync) {
        notifications.push({
          id: `sync-${lastSync.id}`,
          title: 'Sistem Terakhir Disinkronisasi',
          message: `Sinkronisasi HR berhasil pada ${lastSync.created_at.toLocaleString('id-ID')}`,
          type: 'success',
          link: '/admin/sinkronisasi',
          time: lastSync.created_at.toISOString()
        });
      }
    }

    return NextResponse.json(notifications);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
