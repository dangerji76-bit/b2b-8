'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('b2b_cookie_consent');
    if (!saved) setVisible(true);
  }, []);

  const handleChoice = (level: 'essential' | 'all') => {
    window.localStorage.setItem('b2b_cookie_consent', JSON.stringify({ level, updatedAt: new Date().toISOString() }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside role="region" aria-label="Cookie consent preferences" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-5xl rounded-xl border border-slate-300 bg-white p-5 shadow-xl">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <article className="flex items-start gap-3 text-sm text-slate-700">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-slate-800" />
          <p>
            <strong className="block text-slate-900">Enterprise Privacy & Cookie Preferences</strong>
            We use strictly necessary session cookies for B2B authentication. Optional analytics remain disabled unless you consent. See our{' '}
            <Link href="/legal/cookie-policy" className="font-medium text-slate-900 underline">Cookie Policy</Link> and{' '}
            <Link href="/legal/privacy-policy" className="font-medium text-slate-900 underline">Privacy Policy</Link>.
          </p>
        </article>
        <nav className="flex shrink-0 items-center gap-3">
          <button type="button" onClick={() => handleChoice('essential')} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100">
            Essential Only
          </button>
          <button type="button" onClick={() => handleChoice('all')} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            Accept All
          </button>
        </nav>
      </section>
    </aside>
  );
}
