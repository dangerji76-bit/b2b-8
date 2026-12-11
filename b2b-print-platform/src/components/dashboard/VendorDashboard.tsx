'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Send, LogOut, CheckCircle2, ShieldCheck } from 'lucide-react';

interface Enquiry {
  id: string;
  title: string;
  enquiryType: string;
  deviceCount: number;
  locationCity: string;
  description: string;
  status: string;
  buyerOrg: { companyName: string; isVerified: boolean };
  category: { name: string };
}

export default function VendorDashboard({ expectedRole }: { expectedRole: 'PROVIDER' | 'SUPPLIER' }) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [companyName, setCompanyName] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [amountInr, setAmountInr] = useState('');
  const [turnaroundDays, setTurnaroundDays] = useState('3');
  const [scopeNotes, setScopeNotes] = useState('');
  const [message, setMessage] = useState('');

  const loadData = useCallback(async () => {
    const [meRes, enqRes] = await Promise.all([fetch('/api/auth/me'), fetch('/api/enquiries')]);
    const me = await meRes.json();
    if (!me.isLoggedIn || me.role !== expectedRole) {
      router.push('/login');
      return;
    }
    setCompanyName(me.companyName || expectedRole);
    const enqData = await enqRes.json();
    setEnquiries(enqData.enquiries || []);
  }, [expectedRole, router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/quotations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enquiryId: selectedId, amountInr, turnaroundDays, scopeNotes }),
    });
    if (res.ok) {
      setMessage('Commercial quotation submitted successfully.');
      setSelectedId('');
      setAmountInr('');
      setScopeNotes('');
      loadData();
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <article>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {expectedRole === 'PROVIDER' ? 'Independent Service Provider Portal' : 'Wholesale Supplier Portal'}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">{companyName}</h1>
        </article>
        <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100">
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </header>

      {message && (
        <p className="mt-6 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" /> {message}
        </p>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">Open Corporate RFQs & Bulk Enquiries ({enquiries.length})</h2>
        <section className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          {enquiries.map((enq) => (
            <article key={enq.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <header>
                <p className="flex items-center justify-between text-xs">
                  <span className="rounded bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">{enq.category.name}</span>
                  <span className="font-semibold text-slate-600">{enq.deviceCount} Units • {enq.locationCity}</span>
                </p>
                <h3 className="mt-3 text-base font-bold text-slate-900">{enq.title}</h3>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                  Buyer: {enq.buyerOrg.companyName} {enq.buyerOrg.isVerified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />}
                </p>
                <p className="mt-3 text-sm text-slate-600">{enq.description}</p>
              </header>
              <footer className="mt-5 border-t border-slate-100 pt-4">
                <button type="button" onClick={() => setSelectedId(enq.id)} className="w-full rounded-lg bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                  Submit Quotation for This Request
                </button>
              </footer>
            </article>
          ))}
        </section>
      </section>

      {selectedId && (
        <section className="mt-10 rounded-2xl border border-slate-300 bg-white p-6 shadow-md">
          <h2 className="text-lg font-bold text-slate-900">Prepare Commercial Quotation</h2>
          <form onSubmit={handleSubmitQuote} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <p>
              <label className="block text-xs font-semibold text-slate-700">Total Quote Amount (INR) *</label>
              <input type="number" min={100} required value={amountInr} onChange={(e) => setAmountInr(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-xs font-semibold text-slate-700">Turnaround / Delivery Days *</label>
              <input type="number" min={1} required value={turnaroundDays} onChange={(e) => setTurnaroundDays(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </p>
            <p className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">Written Scope & SLA Deliverables (Policy #4) *</label>
              <textarea rows={3} required value={scopeNotes} onChange={(e) => setScopeNotes(e.target.value)} placeholder="Include parts/labor coverage, SLA response hours, and warranty terms..." className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </p>
            <nav className="flex gap-3 sm:col-span-2">
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800">
                <Send className="h-3.5 w-3.5" /> Send Quotation
              </button>
              <button type="button" onClick={() => setSelectedId('')} className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700">
                Cancel
              </button>
            </nav>
          </form>
        </section>
      )}
    </main>
  );
}
