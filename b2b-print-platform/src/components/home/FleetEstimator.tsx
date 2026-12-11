'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calculator, Building2, Wrench, Package, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export function FleetEstimator() {
  const [devices, setDevices] = useState(35);
  const [tier, setTier] = useState<'STANDARD' | 'ENTERPRISE'>('ENTERPRISE');

  const ratePerDevice = tier === 'ENTERPRISE' ? 4200 : 2800;
  const estimatedAnnual = devices * ratePerDevice;
  const estimatedSavings = Math.round(estimatedAnnual * 0.22);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
      <header className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-emerald-400">
          <Calculator className="h-5 w-5" />
        </span>
        <article>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Interactive Procurement Tool</span>
          <h3 className="text-lg font-bold text-slate-900">Annual Fleet Maintenance & AMC Estimator</h3>
        </article>
      </header>

      <section className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="space-y-6 lg:col-span-7">
          <p>
            <label className="flex justify-between text-sm font-semibold text-slate-800">
              <span>Office Printing & Scanning Devices</span>
              <span className="rounded bg-slate-900 px-2.5 py-0.5 text-xs text-white">{devices} Units</span>
            </label>
            <input
              type="range"
              min={5}
              max={250}
              step={5}
              value={devices}
              onChange={(e) => setDevices(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-900"
            />
          </p>

          <nav className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTier('STANDARD')}
              className={`rounded-xl border p-3.5 text-left transition ${tier === 'STANDARD' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 text-slate-800'}`}
            >
              <span className="block text-xs font-bold">Standard Preventive AMC</span>
              <span className={`mt-1 block text-[11px] ${tier === 'STANDARD' ? 'text-slate-300' : 'text-slate-500'}`}>Quarterly servicing • 24h SLA</span>
            </button>
            <button
              type="button"
              onClick={() => setTier('ENTERPRISE')}
              className={`rounded-xl border p-3.5 text-left transition ${tier === 'ENTERPRISE' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 text-slate-800'}`}
            >
              <span className="block text-xs font-bold">Comprehensive Fleet + Parts</span>
              <span className={`mt-1 block text-[11px] ${tier === 'ENTERPRISE' ? 'text-slate-300' : 'text-slate-500'}`}>Fuser & drum coverage • 4h SLA</span>
            </button>
          </nav>
        </article>

        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
          <article>
            <p className="text-xs font-semibold uppercase text-slate-500">Estimated Benchmark Budget</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">INR {estimatedAnnual.toLocaleString()}<span className="text-xs font-normal text-slate-500"> / yr</span></p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-900">
              <ShieldCheck className="h-3.5 w-3.5" /> Est. {estimatedSavings.toLocaleString()} INR saved vs. single-vendor lock-in
            </p>
          </article>
          <Link href="/request-quote" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-xs font-semibold text-white hover:bg-slate-800">
            Lock In Competitive Vendor Quotes <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>
      </section>
    </section>
  );
}
