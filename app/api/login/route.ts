import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // For MVP, just find by email or nik
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: username },
          { nik: username }
        ]
      }
    });

    if (user) {
      return NextResponse.json({
        success: true,
        user: { id: user.id, name: user.name, role: user.role, department: user.department }
      });
    } else {
      return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
