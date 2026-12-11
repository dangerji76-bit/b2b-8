import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/session';
import { sanitizeText } from '@/lib/validators';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || !session.orgId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const where =
    session.role === 'BUSINESS'
      ? { buyerOrgId: session.orgId }
      : session.role === 'ADMIN'
      ? {}
      : { status: { in: ['OPEN', 'QUOTED'] as ('OPEN' | 'QUOTED')[] } };

  const enquiries = await prisma.enquiry.findMany({
    where,
    include: { category: true, buyerOrg: true, quotations: { include: { vendorOrg: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ enquiries });
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session.isLoggedIn || !session.orgId) {
      return NextResponse.json({ error: 'Please log in with a Business account to submit an enquiry.' }, { status: 401 });
    }
    const { categoryId, enquiryType, title, deviceCount, description, locationCity } = await request.json();
    if (!categoryId || !title || !description || !locationCity) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 });
    }
    const enquiry = await prisma.enquiry.create({
      data: {
        buyerOrgId: session.orgId,
        categoryId: String(categoryId),
        enquiryType: enquiryType || 'SINGLE_SERVICE',
        title: sanitizeText(String(title)),
        deviceCount: Math.max(1, Number(deviceCount) || 1),
        description: sanitizeText(String(description)),
        locationCity: sanitizeText(String(locationCity)),
      },
    });
    return NextResponse.json({ message: 'Enquiry submitted successfully', enquiry });
  } catch {
    return NextResponse.json({ error: 'Failed to submit enquiry.' }, { status: 500 });
  }
}
