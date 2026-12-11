'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Building2, Wrench, Package, CheckCircle2, ArrowRight } from 'lucide-react';

const ROLES = [
  {
    id: 'BUYER',
    label: 'Corporate Buyers & Procurement',
    icon: Building2,
    headline: 'Centralize Fleet Maintenance, AMC Contracts & Bulk Consumables',
    points: [
      'Post single-device repair requests or multi-branch Annual Maintenance Contract (AMC) tenders.',
      'Compare itemized vendor quotations side by side with clear SLA turnaround windows.',
      'Control remote diagnostic sessions with mandatory written Remote Access Authorisation (Policy #5).',
    ],
    ctaLabel: 'Register as Corporate Buyer',
    ctaHref: '/register',
  },
  {
    id: 'PROVIDER',
    label: 'Independent Service Providers',
    icon: Wrench,
    headline: 'Win Verified Enterprise Maintenance & On-Site Support Contracts',
    points: [
      'Receive qualified RFQs for laser, ink-based, multifunction, and large-format printing equipment.',
      'Submit transparent commercial proposals with defined SLA response times and written scopes.',
      'Build verifiable organization credibility without manufacturer brand restrictions.',
    ],
    ctaLabel: 'Join as Service Provider',
    ctaHref: '/register',
  },
  {
    id: 'SUPPLIER',
    label: 'Wholesale Consumables Suppliers',
    icon: Package,
    headline: 'Fulfill High-Volume Toner, Drum & Imaging Supply Orders',
    points: [
      'Connect directly with corporate procurement teams ordering 25 to 500+ consumable units.',
      'Quote pallet and recurring quarterly supply schedules across generic device categories.',
      'Maintain verified GSTIN business credentials and streamlined quotation history.',
    ],
    ctaLabel: 'Register as Wholesale Supplier',
    ctaHref: '/register',
  },
];

export function RoleTabs() {
  const [activeId, setActiveId] = useState('BUYER');
  const activeRole = ROLES.find((r) => r.id === activeId) || ROLES[0];
  const Icon = activeRole.icon;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <nav className="flex flex-wrap gap-3 border-b border-slate-200 pb-5">
        {ROLES.map((role) => {
          const TabIcon = role.icon;
          const isSelected = role.id === activeId;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setActiveId(role.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <TabIcon className="h-4 w-4" />
              {role.label}
            </button>
          );
        })}
      </nav>

      <article className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <section className="lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Icon className="h-4 w-4" /> Tailored B2B Workspace
          </span>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{activeRole.headline}</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            {activeRole.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>
        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4">
          <p className="text-xs font-semibold uppercase text-slate-500">Free Onboarding</p>
          <p className="mt-1 text-base font-bold text-slate-900">Ready to access your role dashboard?</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Create your verified organization profile with optional GSTIN in under 2 minutes.
          </p>
          <Link
            href={activeRole.ctaHref}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {activeRole.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>
      </article>
    </section>
  );
}
