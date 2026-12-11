import Link from 'next/link';
import { prisma } from '@/lib/db';
import { MapPin, ShieldCheck, Package } from 'lucide-react';

export default async function SuppliersDirectoryPage() {
  const suppliers = await prisma.organization.findMany({
    where: { orgType: 'WHOLESALE_SUPPLIER' },
    orderBy: [{ isVerified: 'desc' }, { companyName: 'asc' }],
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <article>
          <h1 className="text-3xl font-bold text-slate-900">Wholesale Supplier Directory</h1>
          <p className="mt-2 text-sm text-slate-600">Bulk distributors of generic printing consumables, imaging drums, and maintenance kits.</p>
        </article>
        <Link href="/bulk-enquiry" className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Submit Bulk Supply Enquiry</Link>
      </header>
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {suppliers.map((sup) => (
          <article key={sup.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"><Package className="h-3.5 w-3.5" /> Wholesale Supplier</span>
              {sup.isVerified && <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><ShieldCheck className="h-4 w-4" /> Verified</span>}
            </p>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{sup.companyName}</h2>
            <p className="mt-2 text-sm text-slate-600">{sup.description || 'Enterprise bulk printing consumables distributor.'}</p>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-600"><MapPin className="h-3.5 w-3.5" /> {sup.city}, {sup.state}</p>
            <Link href="/bulk-enquiry" className="mt-5 block w-full rounded-lg bg-slate-900 py-2 text-center text-xs font-semibold text-white hover:bg-slate-800">Request Wholesale Quote</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
