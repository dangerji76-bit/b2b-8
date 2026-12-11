'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Printer, Menu, X, Shield } from 'lucide-react';

const NAV_LINKS = [
  { href: '/services', label: 'Business Services' },
  { href: '/providers', label: 'Service Providers' },
  { href: '/suppliers', label: 'Supplier Directory' },
  { href: '/categories', label: 'Categories' },
  { href: '/request-quote', label: 'Request a Quote' },
  { href: '/bulk-enquiry', label: 'Bulk Enquiry' },
  { href: '/legal', label: 'Legal & Terms' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <p className="bg-slate-900 px-4 py-1.5 text-center text-xs text-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-emerald-400" />
          Manufacturer-Independent B2B Printing & Office Equipment Marketplace
        </span>
      </p>

      <section className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Printer className="h-5 w-5" />
          </span>
          <article>
            <span className="block text-base font-bold tracking-tight text-slate-900">PrintGrid B2B</span>
            <span className="block text-[11px] font-medium text-slate-500">Enterprise Fleet & Supply Network</span>
          </article>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">
            Log In
          </Link>
          <Link href="/register" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            Business Registration
          </Link>
        </nav>

        <button type="button" aria-label="Toggle Menu" onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </section>

      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <ul className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 hover:text-slate-950">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/login" onClick={() => setMobileOpen(false)} className="block rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-800">
                Log In
              </Link>
            </li>
            <li>
              <Link href="/register" onClick={() => setMobileOpen(false)} className="block rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white">
                Business Registration
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
