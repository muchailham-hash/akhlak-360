import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request, { params }: { params: Promise<{ userId: string }> }) {
  try {
    const { userId: userIdStr } = await params;
    const userId = parseInt(userIdStr);
    
    // Find active period
    const period = await prisma.period.findFirst({ where: { is_active: true } });
    if (!period) {
      return NextResponse.json([]);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        supervisor: true,
        subordinates: true
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get all assessments already done by this user in this period
    const doneAssessments = await prisma.assessment.findMany({
      where: { evaluator_id: userId, period_id: period.id }
    });
    const doneEvaluateeIds = doneAssessments.map(a => a.evaluatee_id);

    const todos = [];

    // 1. Evaluate Supervisor (Atasan)
    if (user.supervisor && !doneEvaluateeIds.includes(user.supervisor.id)) {
      todos.push({
        evaluatee_id: user.supervisor.id,
        name: user.supervisor.name,
        role: user.supervisor.role,
        department: user.supervisor.department,
        type: 'atasan',
        description: 'Lembar Evaluasi Kinerja Atasan'
      });
    }

    // 2. Evaluate Subordinates (Bawahan)
    if (user.subordinates && user.subordinates.length > 0) {
      for (const sub of user.subordinates) {
        if (!doneEvaluateeIds.includes(sub.id)) {
          todos.push({
            evaluatee_id: sub.id,
            name: sub.name,
            role: sub.role,
            department: sub.department,
            type: 'bawahan',
            description: 'Lembar Evaluasi Kinerja Bawahan'
          });
        }
      }
    }

    // 3. Evaluate Peers (dari Nominasi yang disetujui)
    const peerNominations = await prisma.peerNomination.findMany({
      where: {
        nominee_id: userId,
        period_id: period.id,
        status: 'APPROVED'
      },
      include: { nominator: true }
    });

    for (const nom of peerNominations) {
      // The nominee evaluates the nominator
      if (!doneEvaluateeIds.includes(nom.nominator_id)) {
        todos.push({
          evaluatee_id: nom.nominator_id,
          name: nom.nominator.name,
          role: nom.nominator.role,
          department: nom.nominator.department,
          type: 'peer',
          description: 'Evaluasi Rekan Kerja (Peer)'
        });
      }
    }

    return NextResponse.json(todos);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
