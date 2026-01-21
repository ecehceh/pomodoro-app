import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const body = await req.json();
  const session = await prisma.session.create({
    data: { type: body.type, duration: body.duration },
  });
  return NextResponse.json(session);
}

export async function GET() {
  const sessions = await prisma.session.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });
  return NextResponse.json(sessions);
}