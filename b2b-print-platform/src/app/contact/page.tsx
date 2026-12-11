'use client';
import { useState } from 'react';
import { Mail, MapPin, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-2">
        <article>
          <h1 className="text-2xl font-bold text-slate-900">Contact Enterprise Desk</h1>
          <p className="mt-2 text-sm text-slate-600">Reach out for onboarding, verification checks, or accessibility assistance.</p>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-700"><Mail className="h-4 w-4" /> desk@printgrid-b2b.example</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-700"><MapPin className="h-4 w-4" /> New Delhi, India</p>
        </article>
        <article>
          {sent ? (
            <p className="rounded-xl bg-emerald-50 p-6 text-sm font-semibold text-emerald-900"><CheckCircle2 className="mb-2 h-6 w-6 text-emerald-700" />Inquiry received. Our B2B desk will reply within 1 business day.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <input type="text" required placeholder="Your Name *" className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              <input type="email" required placeholder="Work Email *" className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              <textarea rows={4} required placeholder="Your Message *" className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              <button type="submit" className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white">Send Message</button>
            </form>
          )}
        </article>
      </section>
    </main>
  );
}
