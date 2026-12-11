import Link from 'next/link';
import { prisma } from '@/lib/db';
import { Clock, MapPin, ShieldCheck, Search } from 'lucide-react';

export default async function BusinessServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = '', category = '' } = await searchParams;
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  const offerings = await prisma.serviceOffering.findMany({
    where: {
      AND: [
        q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }, { coverageArea: { contains: q, mode: 'insensitive' } }] } : {},
        category ? { category: { slug: category } } : {},
      ],
    },
    include: { organization: true, category: true },
    orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <article>
          <h1 className="text-3xl font-bold text-slate-900">Business Printing Services</h1>
          <p className="mt-2 text-sm text-slate-600">Search and compare SLA-backed maintenance, installation, and bulk supply offerings.</p>
        </article>
        <Link href="/request-quote" className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Post Custom Service RFQ</Link>
      </header>

      <form method="GET" className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3">
        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input type="text" name="q" defaultValue={q} placeholder="Search AMC, laser repair, city..." className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm" />
        </label>
        <select name="category" defaultValue={category} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">All Generic Categories</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <nav className="flex gap-2">
          <button type="submit" className="flex-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Filter Services</button>
          {(q || category) && <Link href="/services" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700">Reset</Link>}
        </nav>
      </form>

      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {offerings.map((item) => (
          <article key={item.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <header>
              <p className="flex items-center justify-between gap-2">
                <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800">{item.category.name}</span>
                {item.organization.isVerified && <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><ShieldCheck className="h-3.5 w-3.5" /> Verified Entity</span>}
              </p>
              <h2 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="mt-1 text-xs text-slate-500">Offered by {item.organization.companyName}</p>
              <p className="mt-3 text-sm text-slate-600">{item.description}</p>
            </header>
            <footer className="mt-5 border-t border-slate-100 pt-4">
              <p className="flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {item.slaHours}h SLA Response</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {item.coverageArea}</span>
              </p>
              <Link href="/request-quote" className="mt-4 block w-full rounded-lg bg-slate-900 py-2 text-center text-xs font-semibold text-white hover:bg-slate-800">Request Quotation</Link>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}
