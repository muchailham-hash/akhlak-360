import { NextResponse } from 'next/server';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const supervisorId = searchParams.get('supervisorId');
    
    let whereClause: Prisma.AssessmentReportWhereInput = {};
    if (userId) {
      whereClause.user_id = parseInt(userId);
    }
    if (supervisorId) {
      whereClause.user = {
        supervisor_id: parseInt(supervisorId)
      };
    }

    const reports = await prisma.assessmentReport.findMany({
      where: whereClause,
      include: {
        user: true,
        period: true
      }
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
