import Link from 'next/link';
import { Building2, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
          <Building2 className="h-4 w-4 text-emerald-700" /> Corporate Overview
        </span>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">Transparent, Brand-Neutral B2B Printing Procurement</h1>
        <p className="mt-4 text-base text-slate-600">PrintGrid B2B connects corporate offices, institutions, and procurement teams with independent printing maintenance professionals and wholesale consumables suppliers.</p>
        <ul className="mt-6 space-y-3 text-sm text-slate-700">
          <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-700" /> 100% Manufacturer-Independent Marketplace</li>
          <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-700" /> Verified Independent Technicians & Wholesale Distributors</li>
          <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-700" /> Complete 15-Policy Enterprise Governance Library</li>
        </ul>
        <nav className="mt-8 flex gap-4">
          <Link href="/register" className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Register Organization</Link>
          <Link href="/legal" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900">View Legal & Terms</Link>
        </nav>
      </section>
    </main>
  );
}
