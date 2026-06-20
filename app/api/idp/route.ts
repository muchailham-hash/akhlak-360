import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }

    const idp = await prisma.iDP.findFirst({
      where: { user_id: parseInt(userId) },
      orderBy: { created_at: 'desc' }
    });
    return NextResponse.json(idp || {});
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const period = await prisma.period.findFirst({ where: { is_active: true } });
    if (!period) {
      return NextResponse.json({ error: 'No active period' }, { status: 400 });
    }

    const idp = await prisma.iDP.create({
      data: {
        user_id: data.user_id,
        period_id: period.id,
        strengths: data.strengths,
        weaknesses: data.weaknesses,
        goals: data.goals,
        status: 'SUBMITTED'
      }
    });
    return NextResponse.json({ message: 'IDP Saved', idp });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
