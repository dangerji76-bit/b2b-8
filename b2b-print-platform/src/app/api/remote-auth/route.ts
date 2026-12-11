import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/session';
import { sanitizeText } from '@/lib/validators';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const records = await prisma.remoteAuthorization.findMany({
    where:
      session.role === 'BUSINESS'
        ? { buyerUserId: session.userId }
        : session.role === 'PROVIDER' && session.orgId
        ? { providerOrgId: session.orgId }
        : {},
    include: { enquiry: true, providerOrg: true },
    orderBy: { authorizedAt: 'desc' },
  });
  return NextResponse.json({ records });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId || session.role !== 'BUSINESS') {
    return NextResponse.json({ error: 'Only Business Buyers can grant remote access.' }, { status: 403 });
  }
  const { enquiryId, providerOrgId, sessionNotes } = await request.json();
  if (!enquiryId || !providerOrgId) {
    return NextResponse.json({ error: 'Enquiry and Provider are required.' }, { status: 400 });
  }
  const record = await prisma.remoteAuthorization.create({
    data: {
      enquiryId: String(enquiryId),
      buyerUserId: session.userId,
      providerOrgId: String(providerOrgId),
      explicitConsent: true,
      sessionNotes: sessionNotes ? sanitizeText(String(sessionNotes)) : 'Single-session diagnostic approval',
    },
  });
  await prisma.auditLog.create({
    data: {
      actorId: session.userId,
      action: 'GRANT_REMOTE_ACCESS',
      targetTable: 'RemoteAuthorization',
      targetId: record.id,
    },
  });
  return NextResponse.json({ message: 'Remote access authorized', record });
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId || session.role !== 'BUSINESS') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }
  const { recordId } = await request.json();
  const updated = await prisma.remoteAuthorization.update({
    where: { id: String(recordId) },
    data: { explicitConsent: false, revokedAt: new Date() },
  });
  await prisma.auditLog.create({
    data: {
      actorId: session.userId,
      action: 'REVOKE_REMOTE_ACCESS',
      targetTable: 'RemoteAuthorization',
      targetId: updated.id,
    },
  });
  return NextResponse.json({ message: 'Remote access revoked immediately', updated });
}
