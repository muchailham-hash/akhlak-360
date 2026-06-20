import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Find active period
    const period = await prisma.period.findFirst({
      where: { is_active: true }
    });

    if (!period) {
      return NextResponse.json({ error: 'Tidak ada periode aktif' }, { status: 400 });
    }

    // Ambil data Core Values beserta anchors-nya
    const coreValues = await prisma.coreValue.findMany({ include: { anchors: true } });
    
    const responsesData: any[] = [];
    if (data.scores) {
      for (const [key, score] of Object.entries(data.scores)) {
        const cv = coreValues.find(c => c.name.toLowerCase() === key.toLowerCase());
        if (cv && cv.anchors.length > 0) {
          // Petakan skor ke setiap indikator (anchor) di dalam Core Value ini
          for (const anchor of cv.anchors) {
            responsesData.push({
              anchor_id: anchor.id,
              score: Number(score)
            });
          }
        }
      }
    }

    const assessment = await prisma.assessment.create({
      data: {
        evaluator_id: parseInt(data.evaluator_id),
        evaluatee_id: parseInt(data.evaluatee_id),
        period_id: period.id,
        type: data.type,
        notes: data.notes || '',
        status: 'COMPLETED',
        responses: {
          create: responsesData
        }
      }
    });

    return NextResponse.json({ success: true, assessment });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
