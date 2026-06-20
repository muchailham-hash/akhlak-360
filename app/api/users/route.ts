import { NextResponse } from 'next/server';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    let whereClause: Prisma.UserWhereInput = {};
    if (role) {
      whereClause.role = role;
    }

    const users = await prisma.user.findMany({
      where: whereClause,
      select: {
        id: true, nik: true, name: true, email: true, role: true, department: true,
      }
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newUser = await prisma.user.create({
      data: {
        nik: data.nik,
        name: data.name,
        email: data.email,
        role: data.role,
        department: data.department,
        hashed_password: 'default_hashed_password_123',
      }
    });
    return NextResponse.json({ message: 'User created', user: newUser });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(data.id) },
      data: {
        nik: data.nik, name: data.name, email: data.email, role: data.role, department: data.department,
      }
    });
    return NextResponse.json({ message: 'User updated', user: updatedUser });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
