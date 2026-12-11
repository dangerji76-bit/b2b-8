'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, CheckCircle, XCircle, Lock, LogOut, Plus } from 'lucide-react';

interface Quotation {
  id: string;
  amountInr: number;
  turnaroundDays: number;
  scopeNotes: string;
  status: string;
  vendorOrg: { id: string; companyName: string; isVerified: boolean };
}

interface Enquiry {
  id: string;
  title: string;
  enquiryType: string;
  deviceCount: number;
  locationCity: string;
  status: string;
  category: { name: string };
  quotations: Quotation[];
}

interface RemoteRecord {
  id: string;
  explicitConsent: boolean;
  sessionNotes: string | null;
  authorizedAt: string;
  revokedAt: string | null;
  enquiry: { title: string };
  providerOrg: { companyName: string };
}

export default function BusinessDashboardPage() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [remoteRecords, setRemoteRecords] = useState<RemoteRecord[]>([]);
  const [companyName, setCompanyName] = useState('Corporate Buyer');
  const [privacyType, setPrivacyType] = useState('ACCESS');
  const [privacyDetails, setPrivacyDetails] = useState('');
  const [privacyMsg, setPrivacyMsg] = useState('');

  const loadData = useCallback(async () => {
    const [meRes, enqRes, remRes] = await Promise.all([
      fetch('/api/auth/me'),
      fetch('/api/enquiries'),
      fetch('/api/remote-auth'),
    ]);
    const me = await meRes.json();
    if (!me.isLoggedIn || me.role !== 'BUSINESS') {
      router.push('/login');
      return;
    }
    if (me.companyName) setCompanyName(me.companyName);
    const enqData = await enqRes.json();
    const remData = await remRes.json();
    setEnquiries(enqData.enquiries || []);
    setRemoteRecords(remData.records || []);
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);
  const handleQuoteAction = async (quoteId: string, status: 'ACCEPTED' | 'REJECTED') => {
    await fetch('/api/quotations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quoteId, status }),
    });
    loadData();
  };

  const handleAuthorizeRemote = async (enquiryId: string, providerOrgId: string) => {
    await fetch('/api/remote-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enquiryId,
        providerOrgId,
        sessionNotes: 'Authorized single-session print configuration support',
      }),
    });
    loadData();
  };

  const handleRevokeRemote = async (recordId: string) => {
    await fetch('/api/remote-auth', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recordId }),
    });
    loadData();
  };

  const handlePrivacySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/privacy-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestType: privacyType, details: privacyDetails }),
    });
    if (res.ok) {
      setPrivacyDetails('');
      setPrivacyMsg('Privacy request logged per Policy #15.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const totalQuotes = enquiries.reduce((sum, e) => sum + e.quotations.length, 0);
  const activeCount = enquiries.filter((e) => e.status === 'IN_PROGRESS').length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <article>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Corporate Procurement Portal
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">{companyName}</h1>
        </article>
        <nav className="flex flex-wrap gap-3">
          <Link href="/request-quote" className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
            <Plus className="h-4 w-4" /> New Service Quote
          </Link>
          <Link href="/bulk-enquiry" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">
            <Plus className="h-4 w-4" /> Bulk Supply Enquiry
          </Link>
          <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </nav>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Enquiries</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{enquiries.length}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Pending Requests</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{enquiries.filter((e) => e.status === 'OPEN').length}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Received Quotations</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{totalQuotes}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Active Service Contracts</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{activeCount}</p>
        </article>
      </section>
      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900">Your Service & Bulk Enquiries + Quote Comparison</h2>
        {enquiries.length === 0 ? (
          <p className="mt-4 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            No enquiries submitted yet. Click New Service Quote above to get started.
          </p>
        ) : (
          <section className="mt-4 space-y-5">
            {enquiries.map((enq) => (
              <article key={enq.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {enq.category.name} • {enq.deviceCount} Units • {enq.locationCity}
                  </span>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    Status: {enq.status}
                  </span>
                </header>
                <h3 className="mt-3 text-base font-bold text-slate-900">{enq.title}</h3>
                {enq.quotations.length > 0 && (
                  <section className="mt-4 border-t border-slate-100 pt-4">
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      Received Vendor Quotations ({enq.quotations.length})
                    </h4>
                    <section className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {enq.quotations.map((q) => (
                        <article key={q.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                          <p className="flex items-center justify-between text-sm font-bold text-slate-900">
                            <span>{q.vendorOrg.companyName}</span>
                            <span>INR {q.amountInr.toLocaleString()}</span>
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            Turnaround: {q.turnaroundDays} Days • {q.scopeNotes}
                          </p>
                          <footer className="mt-3 flex flex-wrap items-center gap-2">
                            {q.status === 'PENDING' ? (
                              <>
                                <button type="button" onClick={() => handleQuoteAction(q.id, 'ACCEPTED')} className="inline-flex items-center gap-1 rounded bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800">
                                  <CheckCircle className="h-3.5 w-3.5" /> Accept Quote
                                </button>
                                <button type="button" onClick={() => handleQuoteAction(q.id, 'REJECTED')} className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                                  <XCircle className="h-3.5 w-3.5" /> Reject
                                </button>
                              </>
                            ) : (
                              <span className="rounded bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-800">
                                Quote {q.status}
                              </span>
                            )}
                            {q.status === 'ACCEPTED' && (
                              <button type="button" onClick={() => handleAuthorizeRemote(enq.id, q.vendorOrg.id)} className="inline-flex items-center gap-1 rounded bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800">
                                <Lock className="h-3.5 w-3.5" /> Grant Remote Access (Policy #5)
                              </button>
                            )}
                          </footer>
                        </article>
                      ))}
                    </section>
                  </section>
                )}
              </article>
            ))}
          </section>
        )}
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-emerald-700" /> Remote Access Authorisation Log (Policy #5)
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Technicians cannot access print servers without explicit active consent. Never share permanent passwords.
          </p>
          <ul className="mt-4 space-y-3">
            {remoteRecords.length === 0 ? (
              <li className="text-xs text-slate-500">No remote diagnostic sessions authorized.</li>
            ) : (
              remoteRecords.map((rec) => (
                <li key={rec.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-xs">
                  <span>
                    <strong className="block text-slate-900">{rec.providerOrg.companyName}</strong>
                    <span className="text-slate-600">{rec.enquiry.title}</span>
                  </span>
                  {rec.explicitConsent ? (
                    <button type="button" onClick={() => handleRevokeRemote(rec.id)} className="rounded bg-red-600 px-2.5 py-1 font-semibold text-white hover:bg-red-700">
                      Revoke Access
                    </button>
                  ) : (
                    <span className="font-semibold text-slate-500">Revoked</span>
                  )}
                </li>
              ))
            )}
          </ul>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Data Privacy Rights Portal (Policy #15)</h2>
          <p className="mt-1 text-xs text-slate-600">
            Submit a formal request to access, correct, or delete your organization data.
          </p>
          {privacyMsg && <p className="mt-3 rounded bg-emerald-50 p-2 text-xs font-semibold text-emerald-800">{privacyMsg}</p>}
          <form onSubmit={handlePrivacySubmit} className="mt-4 space-y-3">
            <select value={privacyType} onChange={(e) => setPrivacyType(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs">
              <option value="ACCESS">Request Data Copy (Access)</option>
              <option value="CORRECTION">Request Record Correction</option>
              <option value="DELETION">Request Account & Data Deletion</option>
            </select>
            <input type="text" required value={privacyDetails} onChange={(e) => setPrivacyDetails(e.target.value)} placeholder="Specify details of your privacy request..." className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" />
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
              Submit Privacy Request
            </button>
          </form>
        </article>
      </section>
    </main>
  );
}
