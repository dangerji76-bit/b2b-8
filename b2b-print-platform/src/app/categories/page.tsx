import Link from 'next/link';
import { prisma } from '@/lib/db';
import { Layers, ArrowRight } from 'lucide-react';

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">Product & Consumables Categories</h1>
        <p className="mt-2 text-sm text-slate-600">Standardized, manufacturer-independent equipment and consumables taxonomy for corporate procurement.</p>
      </header>
      <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <article key={cat.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <header>
              <p className="flex items-center justify-between">
                <span className="rounded bg-slate-900 px-2.5 py-1 text-xs font-bold uppercase text-white">{cat.type}</span>
                <Layers className="h-4 w-4 text-slate-400" />
              </p>
              <h2 className="mt-4 text-lg font-bold text-slate-900">{cat.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{cat.description}</p>
            </header>
            <footer className="mt-6 flex gap-4 border-t border-slate-100 pt-4 text-xs font-semibold">
              <Link href="/request-quote" className="inline-flex items-center gap-1 text-slate-900 hover:underline">Service Quote <ArrowRight className="h-3.5 w-3.5" /></Link>
              <Link href="/bulk-enquiry" className="inline-flex items-center gap-1 text-emerald-700 hover:underline">Bulk Supply <ArrowRight className="h-3.5 w-3.5" /></Link>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}
