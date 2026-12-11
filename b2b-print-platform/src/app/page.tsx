import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ShieldCheck, ArrowRight, CheckCircle2, Building2, Layers } from 'lucide-react';
import { FleetEstimator } from '@/components/home/FleetEstimator';
import { RoleTabs } from '@/components/home/RoleTabs';
import { EnterpriseSchematic } from '@/components/home/EnterpriseSchematic';

export default async function HomePage() {
  const categories = await prisma.category.findMany({ take: 6, orderBy: { name: 'asc' } });
  const providerCount = await prisma.organization.count({ where: { orgType: 'SERVICE_PROVIDER' } });
  const supplierCount = await prisma.organization.count({ where: { orgType: 'WHOLESALE_SUPPLIER' } });

  return (
    <main>
      <section className="border-b border-slate-800 bg-slate-950 py-20 text-white sm:py-24">
        <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <section className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                Manufacturer-Independent B2B Printing Procurement Network
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.15]">
                Enterprise Printing Fleet Maintenance & Wholesale Supply
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                Connect your corporate procurement team with verified independent printer engineers, Annual Maintenance Contract (AMC) providers, and wholesale consumables suppliers across generic office printing equipment.
              </p>
              <nav className="mt-8 flex flex-wrap gap-4">
                <Link href="/request-quote" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg hover:bg-emerald-400">
                  Request a Service Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/bulk-enquiry" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-500 hover:bg-slate-800">
                  Submit Bulk Supply Enquiry
                </Link>
              </nav>
            </section>

            <aside className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl lg:col-span-5">
              <header className="mb-4 flex items-center justify-between">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <Building2 className="h-4 w-4" /> Fleet Procurement Architecture
                </p>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">ISO-Aligned</span>
              </header>
              <EnterpriseSchematic />
              <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> 100% Brand-Neutral Generic Equipment Taxonomy</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> Written Remote Access Authorisation &amp; Instant Revocation</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> 15 Built-In Enterprise Legal, DPA &amp; Compliance Policies</li>
              </ul>
            </aside>
          </header>

          <section className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-800 pt-10 sm:grid-cols-3">
            <article className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 ring-1 ring-white/5">
              <p className="text-2xl font-bold text-white">100% Brand-Neutral</p>
              <p className="mt-1 text-xs text-slate-400">Standardized generic device taxonomy without manufacturer affiliation.</p>
            </article>
            <article className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 ring-1 ring-white/5">
              <p className="text-2xl font-bold text-emerald-400">{providerCount}+ Verified Providers</p>
              <p className="mt-1 text-xs text-slate-400">Independent engineers for laser, ink-based, and multifunction fleets.</p>
            </article>
            <article className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 ring-1 ring-white/5">
              <p className="text-2xl font-bold text-white">{supplierCount}+ Wholesale Suppliers</p>
              <p className="mt-1 text-xs text-slate-400">Bulk toner cartridges, imaging drums, and archival office supplies.</p>
            </article>
          </section>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <FleetEstimator />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <header className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Multi-Role Platform</span>
          <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Built for Every Stakeholder in Office Printing</h2>
        </header>
        <RoleTabs />
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <section>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Standardized Catalog</span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Generic Equipment &amp; Solution Categories</h2>
              <p className="mt-1 text-sm text-slate-600">Select a category to request maintenance quotations or bulk wholesale supply.</p>
            </section>
            <Link href="/categories" className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 hover:bg-slate-100">
              View All Categories →
            </Link>
          </header>

          <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <article key={cat.id} className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                <header>
                  <p className="flex items-center justify-between">
                    <span className="rounded bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {cat.type}
                    </span>
                    <Layers className="h-4 w-4 text-slate-400" />
                  </p>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{cat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                </header>
                <footer className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link href="/request-quote" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-700">
                    Request Quotation <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/bulk-enquiry" className="text-xs font-medium text-slate-500 hover:text-slate-900">
                    Bulk Order
                  </Link>
                </footer>
              </article>
            ))}
          </section>
        </article>
      </section>
    </main>
  );
}
