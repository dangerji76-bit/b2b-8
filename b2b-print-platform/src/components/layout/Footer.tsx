import Link from 'next/link';
import { Printer } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '@/lib/legal-content';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <article className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <section>
            <p className="flex items-center gap-2.5 text-white">
              <Printer className="h-6 w-6 text-emerald-400" />
              <span className="text-lg font-bold">PrintGrid B2B</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Independent corporate marketplace connecting organizations with multi-vendor printing
              technicians, AMC specialists, and wholesale consumables suppliers.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Notice: Strictly manufacturer-independent. Not affiliated with any hardware or printer
              brand.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Marketplace & Procurement
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white">Business Services</Link></li>
              <li><Link href="/providers" className="hover:text-white">Service Providers</Link></li>
              <li><Link href="/suppliers" className="hover:text-white">Supplier Directory</Link></li>
              <li><Link href="/categories" className="hover:text-white">Product & Consumables Categories</Link></li>
              <li><Link href="/request-quote" className="hover:text-white">Request a Quote</Link></li>
              <li><Link href="/bulk-enquiry" className="hover:text-white">Bulk Service Enquiry</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Core Legal & Governance
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              {LEGAL_DOCUMENTS.slice(0, 8).map((doc) => (
                <li key={doc.slug}>
                  <Link href={`/legal/${doc.slug}`} className="hover:text-white">
                    {doc.number}. {doc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Security, Compliance & Rights
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              {LEGAL_DOCUMENTS.slice(8).map((doc) => (
                <li key={doc.slug}>
                  <Link href={`/legal/${doc.slug}`} className="hover:text-white">
                    {doc.number}. {doc.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/legal" className="font-semibold text-emerald-400 hover:text-emerald-300">
                  View Full Compliance Center →
                </Link>
              </li>
            </ul>
          </section>
        </article>

        <footer className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PrintGrid B2B Platform. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Generic Device Taxonomy • Brand-Neutral Procurement • Verified Governance</p>
        </footer>
      </section>
    </footer>
  );
}
