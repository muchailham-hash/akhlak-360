import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const period = await prisma.period.findFirst({ where: { is_active: true } });
    if (!period) return NextResponse.json({ error: 'No active period' }, { status: 400 });

    const users = await prisma.user.findMany({
      where: { role: { not: 'admin' } },
      include: {
        supervisor: true,
        subordinates: true,
        assessmentsGiven: {
          where: { period_id: period.id }
        },
        nominationsMade: { // Peer Nominations where they are the nominee (meaning they have to evaluate the nominator)
          // Wait, 'nominationsMade' is where nominator_id = user.id. 
          // PeerNomination: nominee_id is the one doing the evaluation of nominator_id.
          // So user doing evaluation means user is nominee_id.
        }
      }
    });

    // We need to fetch nominations separately because relation names might be tricky.
    const allApprovedNominations = await prisma.peerNomination.findMany({
      where: { period_id: period.id, status: 'APPROVED' }
    });

    let completedCount = 0;
    let inProgressCount = 0;
    let notStartedCount = 0;

    const deptProgress: Record<string, { total: number; completed: number }> = {};
    const uncompletedUsers: any[] = [];

    users.forEach(u => {
      // Calculate expected tasks
      let expected = 0;
      if (u.supervisor_id) expected += 1;
      expected += u.subordinates.length;
      
      const peerTasks = allApprovedNominations.filter(n => n.nominee_id === u.id).length;
      expected += peerTasks;

      // if a user has 0 expected tasks, we consider them completed for simplicity
      const done = u.assessmentsGiven.length;

      if (!deptProgress[u.department]) {
        deptProgress[u.department] = { total: 0, completed: 0 };
      }
      deptProgress[u.department].total += 1;

      if (expected === 0 || done >= expected) {
        completedCount++;
        deptProgress[u.department].completed += 1;
      } else if (done > 0) {
        inProgressCount++;
        uncompletedUsers.push({
          id: u.id,
          name: u.name,
          nik: u.nik,
          department: u.department,
          role: u.role,
          status: `Proses (${done}/${expected})`
        });
      } else {
        notStartedCount++;
        uncompletedUsers.push({
          id: u.id,
          name: u.name,
          nik: u.nik,
          department: u.department,
          role: u.role,
          status: 'Belum Mulai'
        });
      }
    });

    const deptArray = Object.keys(deptProgress).map(d => ({
      department: d,
      percentage: Math.round((deptProgress[d].completed / deptProgress[d].total) * 100)
    }));

    return NextResponse.json({
      periodName: period.name,
      totalUsers: users.length,
      completedCount,
      inProgressCount,
      notStartedCount,
      departmentProgress: deptArray,
      uncompletedUsers: uncompletedUsers.slice(0, 10) // Top 10 priority
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
