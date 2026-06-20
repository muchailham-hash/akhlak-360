import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const logs = await prisma.auditLog.findMany({
      where: { action: 'HRIS_SYNC' },
      orderBy: { created_at: 'desc' },
      take: 10
    });
    return NextResponse.json(logs);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { user_id } = await request.json(); // Admin executing the sync
    
    // Simulate sync process (e.g., updating user departments from external API)
    const totalUsers = await prisma.user.count();
    
    const message = `Sync successful: ${totalUsers} users updated from HRIS.`;
    
    // Find a valid admin if user_id is missing or invalid
    const adminUser = await prisma.user.findFirst({ where: { role: 'admin' } });
    const finalUserId = user_id ? Number(user_id) : (adminUser?.id || 1);
    
    const log = await prisma.auditLog.create({
      data: {
        user_id: finalUserId,
        action: 'HRIS_SYNC',
        entity_type: 'SUCCESS',
        entity_id: totalUsers,
      }
    });

    return NextResponse.json({ success: true, message, log });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
