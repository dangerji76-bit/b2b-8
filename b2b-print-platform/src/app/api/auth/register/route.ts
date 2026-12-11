import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { registerSchema, sanitizeText } from '@/lib/validators';
import { getSession } from '@/lib/session';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid registration data' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const normalizedEmail = data.email.toLowerCase().trim();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this corporate email already exists.' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const orgTypeMap = {
      BUSINESS: 'CORPORATE_BUYER',
      PROVIDER: 'SERVICE_PROVIDER',
      SUPPLIER: 'WHOLESALE_SUPPLIER',
    } as const;

    const newUser = await prisma.user.create({
      data: {
        email: normalizedEmail,
        fullName: sanitizeText(data.fullName),
        passwordHash,
        role: data.accountRole,
        marketingOptIn: data.marketingOptIn,
        organization: {
          create: {
            companyName: sanitizeText(data.companyName),
            gstin: data.gstin ? sanitizeText(data.gstin.toUpperCase()) : null,
            orgType: orgTypeMap[data.accountRole],
            contactPhone: sanitizeText(data.contactPhone),
            city: sanitizeText(data.city),
            state: sanitizeText(data.state),
            address: sanitizeText(data.address),
            description: data.description ? sanitizeText(data.description) : null,
            isVerified: false,
          },
        },
      },
      include: { organization: true },
    });

    const session = await getSession();
    session.isLoggedIn = true;
    session.userId = newUser.id;
    session.email = newUser.email;
    session.fullName = newUser.fullName;
    session.role = newUser.role;
    session.orgId = newUser.organization?.id;
    session.companyName = newUser.organization?.companyName;
    await session.save();

    return NextResponse.json({
      message: 'Account registered successfully',
      role: newUser.role,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Unable to complete registration at this time.' },
      { status: 500 }
    );
  }
}
