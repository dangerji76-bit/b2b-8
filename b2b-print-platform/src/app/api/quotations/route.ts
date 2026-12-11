import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/session';
import { sanitizeText } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session.isLoggedIn || !session.orgId || (session.role !== 'PROVIDER' && session.role !== 'SUPPLIER')) {
      return NextResponse.json({ error: 'Only verified Providers or Suppliers can submit quotes.' }, { status: 403 });
    }
    const { enquiryId, amountInr, turnaroundDays, scopeNotes } = await request.json();
    const quote = await prisma.quotation.create({
      data: {
        enquiryId: String(enquiryId),
        vendorOrgId: session.orgId,
        amountInr: Number(amountInr),
        turnaroundDays: Number(turnaroundDays),
        scopeNotes: sanitizeText(String(scopeNotes)),
      },
    });
    await prisma.enquiry.update({ where: { id: String(enquiryId) }, data: { status: 'QUOTED' } });
    return NextResponse.json({ message: 'Quotation submitted', quote });
  } catch {
    return NextResponse.json({ error: 'Unable to submit quotation.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getSession();
    if (!session.isLoggedIn || session.role !== 'BUSINESS') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    const { quoteId, status } = await request.json();
    const updated = await prisma.quotation.update({ where: { id: String(quoteId) }, data: { status } });
    if (status === 'ACCEPTED') {
      await prisma.enquiry.update({ where: { id: updated.enquiryId }, data: { status: 'IN_PROGRESS' } });
    }
    return NextResponse.json({ message: 'Quotation updated', updated });
  } catch {
    return NextResponse.json({ error: 'Unable to update quotation.' }, { status: 500 });
  }
}
