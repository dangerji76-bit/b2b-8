import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { loginSchema } from '@/lib/validators';
import { getSession } from '@/lib/session';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid credentials' }, { status: 400 });
    }
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase().trim() },
      include: { organization: true },
    });
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }
    const session = await getSession();
    session.isLoggedIn = true;
    session.userId = user.id;
    session.email = user.email;
    session.fullName = user.fullName;
    session.role = user.role;
    session.orgId = user.organization?.id;
    session.companyName = user.organization?.companyName;
    await session.save();
    return NextResponse.json({ message: 'Login successful', role: user.role });
  } catch {
    return NextResponse.json({ error: 'Authentication service unavailable.' }, { status: 500 });
  }
}
