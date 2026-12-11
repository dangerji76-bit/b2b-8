import Link from 'next/link';
import { FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '@/lib/legal-content';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal & Compliance Center | PrintGrid B2B',
  description: 'Complete governance library including Privacy Policy, Terms & Conditions, Remote Access Authorisation, DPA, and Independent Provider Disclaimer.',
};

export default function LegalIndexPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
          <ShieldCheck className="h-4 w-4 text-emerald-700" /> Enterprise Governance & Transparency
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Legal, Privacy & Compliance Documentation
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Review our 15 foundational governance policies covering data protection, remote session authorization, manufacturer independence, and procurement terms.
        </p>
      </header>
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LEGAL_DOCUMENTS.map((doc) => (
          <Link key={doc.slug} href={`/legal/${doc.slug}`} className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-400">
            <article>
              <p className="flex items-center justify-between">
                <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">Policy {doc.number}</span>
                <FileText className="h-4 w-4 text-slate-400 group-hover:text-slate-900" />
              </p>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{doc.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{doc.summary}</p>
            </article>
            <span className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              Read Policy <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
