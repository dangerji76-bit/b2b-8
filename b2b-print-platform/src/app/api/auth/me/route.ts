import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn) return NextResponse.json({ isLoggedIn: false }, { status: 200 });
  return NextResponse.json({
    isLoggedIn: true,
    userId: session.userId,
    email: session.email,
    fullName: session.fullName,
    role: session.role,
    orgId: session.orgId,
    companyName: session.companyName,
  });
}
