import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '@/lib/legal-content';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return LEGAL_DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCUMENTS.find((item) => item.slug === slug);
  if (!doc) return { title: 'Policy Not Found' };
  return { title: `${doc.title} | PrintGrid B2B`, description: doc.summary };
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params;
  const doc = LEGAL_DOCUMENTS.find((item) => item.slug === slug);
  if (!doc) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/legal" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
        <ArrowLeft className="h-4 w-4" /> Back to Legal & Compliance Center
      </Link>
      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-6">
          <section>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-4 w-4" /> Policy {doc.number}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{doc.title}</h1>
          </section>
          <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            Last Updated: {doc.lastUpdated}
          </span>
        </header>
        <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm font-medium text-slate-700">{doc.summary}</p>
        <section className="mt-8 space-y-8">
          {doc.sections.map((section) => (
            <article key={section.heading}>
              <h2 className="text-lg font-semibold text-slate-900">{section.heading}</h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
                {section.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </article>
    </main>
  );
}
