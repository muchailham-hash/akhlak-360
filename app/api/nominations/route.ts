import { NextResponse } from 'next/server';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const approverId = searchParams.get('approverId');
    
    let whereClause: Prisma.PeerNominationWhereInput = {};
    if (approverId) {
      whereClause.approver_id = parseInt(approverId);
    }

    const nominations = await prisma.peerNomination.findMany({
      where: whereClause,
      include: {
        nominator: true,
        nominee: true
      }
    });
    return NextResponse.json(nominations);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const { id, status, notes } = data;

    const nomination = await prisma.peerNomination.update({
      where: { id: parseInt(id) },
      data: { status, notes }
    });
    return NextResponse.json({ message: 'Status updated', nomination });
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

    const nomination = await prisma.peerNomination.create({
      data: {
        nominator_id: data.nominator_id,
        nominee_id: data.nominee_id,
        approver_id: data.approver_id,
        period_id: period.id,
        status: 'PENDING'
      }
    });
    return NextResponse.json({ message: 'Nomination created', nomination });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
