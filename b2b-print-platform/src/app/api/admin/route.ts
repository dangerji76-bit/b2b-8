import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/session';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }
  const [organizations, enquiries, privacyRequests, auditLogs] = await Promise.all([
    prisma.organization.findMany({ include: { user: true }, orderBy: { createdAt: 'desc' } }),
    prisma.enquiry.findMany({ include: { buyerOrg: true, category: true, quotations: true }, orderBy: { createdAt: 'desc' } }),
    prisma.privacyRequest.findMany({ include: { user: true }, orderBy: { createdAt: 'desc' } }),
    prisma.auditLog.findMany({ include: { actor: true }, orderBy: { createdAt: 'desc' }, take: 20 }),
  ]);
  return NextResponse.json({ organizations, enquiries, privacyRequests, auditLogs });
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId || session.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }
  const { orgId, isVerified } = await request.json();
  const updated = await prisma.organization.update({
    where: { id: String(orgId) },
    data: { isVerified: Boolean(isVerified) },
  });
  await prisma.auditLog.create({
    data: {
      actorId: session.userId,
      action: isVerified ? 'VERIFY_ORGANIZATION' : 'REVOKE_VERIFICATION',
      targetTable: 'Organization',
      targetId: updated.id,
    },
  });
  return NextResponse.json({ message: 'Organization status updated', updated });
}
