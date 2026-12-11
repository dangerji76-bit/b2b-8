import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/session';
import { sanitizeText } from '@/lib/validators';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const requests = await prisma.privacyRequest.findMany({
    where: session.role === 'ADMIN' ? {} : { userId: session.userId },
    include: { user: { select: { email: true, fullName: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ requests });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId) {
    return NextResponse.json({ error: 'Please log in to submit a privacy request.' }, { status: 401 });
  }
  const { requestType, details } = await request.json();
  if (!['ACCESS', 'CORRECTION', 'DELETION', 'RESTRICTION'].includes(requestType) || !details) {
    return NextResponse.json({ error: 'Request type and details are required.' }, { status: 400 });
  }
  const created = await prisma.privacyRequest.create({
    data: {
      userId: session.userId,
      requestType,
      details: sanitizeText(String(details)),
    },
  });
  return NextResponse.json({ message: 'Privacy request logged', created });
}
