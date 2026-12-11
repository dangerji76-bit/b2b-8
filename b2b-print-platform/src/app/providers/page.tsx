import Link from 'next/link';
import { prisma } from '@/lib/db';
import { MapPin, ShieldCheck, Phone, Search } from 'lucide-react';

export default async function ProvidersDirectoryPage({ searchParams }: { searchParams: Promise<{ city?: string }> }) {
  const { city = '' } = await searchParams;
  const providers = await prisma.organization.findMany({
    where: { orgType: 'SERVICE_PROVIDER', ...(city ? { city: { contains: city, mode: 'insensitive' } } : {}) },
    orderBy: [{ isVerified: 'desc' }, { companyName: 'asc' }],
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">Independent Service Providers</h1>
      <p className="mt-2 text-sm text-slate-600">Qualified technical teams specializing in laser, ink-based, and multifunction office printing hardware.</p>
      <form method="GET" className="mt-6 flex max-w-md gap-2">
        <label className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input type="text" name="city" defaultValue={city} placeholder="Filter by city (e.g., Mumbai, Delhi)..." className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm" />
        </label>
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Search</button>
      </form>
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {providers.map((p) => (
          <article key={p.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="flex items-center justify-between">
              <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">Service Provider</span>
              {p.isVerified && <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><ShieldCheck className="h-4 w-4" /> Verified</span>}
            </p>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{p.companyName}</h2>
            <p className="mt-2 text-sm text-slate-600">{p.description || 'Multi-vendor printing maintenance specialists.'}</p>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-600"><MapPin className="h-3.5 w-3.5" /> {p.city}, {p.state}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600"><Phone className="h-3.5 w-3.5" /> {p.contactPhone}</p>
            <Link href="/request-quote" className="mt-5 block w-full rounded-lg border border-slate-900 py-2 text-center text-xs font-semibold text-slate-900 hover:bg-slate-900 hover:text-white">Request Service Quote</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
