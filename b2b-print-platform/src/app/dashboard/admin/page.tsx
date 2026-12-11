'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, LogOut, CheckCircle, XCircle } from 'lucide-react';

interface Org {
  id: string;
  companyName: string;
  orgType: string;
  gstin: string | null;
  city: string;
  isVerified: boolean;
  user: { email: string; fullName: string };
}

interface PrivacyReq {
  id: string;
  requestType: string;
  details: string;
  status: string;
  user: { email: string };
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [orgs, setOrgs] = useState<Org[]>([]);
  const [enquiriesCount, setEnquiriesCount] = useState(0);
  const [privacyReqs, setPrivacyReqs] = useState<PrivacyReq[]>([]);

  const loadAdmin = useCallback(async () => {
    const [meRes, adminRes] = await Promise.all([fetch('/api/auth/me'), fetch('/api/admin')]);
    const me = await meRes.json();
    if (!me.isLoggedIn || me.role !== 'ADMIN') {
      router.push('/login');
      return;
    }
    const data = await adminRes.json();
    setOrgs(data.organizations || []);
    setEnquiriesCount((data.enquiries || []).length);
    setPrivacyReqs(data.privacyRequests || []);
  }, [router]);

  useEffect(() => {
    loadAdmin();
  }, [loadAdmin]);

  const toggleVerify = async (orgId: string, isVerified: boolean) => {
    await fetch('/api/admin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orgId, isVerified }),
    });
    loadAdmin();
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
            Platform Governance & Administration
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Administrator Control Panel</h1>
        </article>
        <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100">
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Registered Organizations</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{orgs.length}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total B2B Enquiries</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{enquiriesCount}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Privacy Rights Requests</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{privacyReqs.length}</p>
        </article>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <ShieldCheck className="h-5 w-5 text-emerald-700" /> Manage & Verify Business Accounts
        </h2>
        <section className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <tr>
                <th className="p-3">Organization</th>
                <th className="p-3">Role Type</th>
                <th className="p-3">City / GSTIN</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orgs.map((org) => (
                <tr key={org.id}>
                  <td className="p-3 font-semibold text-slate-900">
                    {org.companyName}
                    <span className="block font-normal text-slate-500">{org.user.email}</span>
                  </td>
                  <td className="p-3">{org.orgType}</td>
                  <td className="p-3">{org.city} {org.gstin ? `• ${org.gstin}` : ''}</td>
                  <td className="p-3">
                    {org.isVerified ? (
                      <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">Verified</span>
                    ) : (
                      <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">Pending</span>
                    )}
                  </td>
                  <td className="p-3">
                    {org.isVerified ? (
                      <button type="button" onClick={() => toggleVerify(org.id, false)} className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100">
                        <XCircle className="h-3.5 w-3.5" /> Revoke
                      </button>
                    ) : (
                      <button type="button" onClick={() => toggleVerify(org.id, true)} className="inline-flex items-center gap-1 rounded bg-emerald-700 px-2.5 py-1 font-semibold text-white hover:bg-emerald-800">
                        <CheckCircle className="h-3.5 w-3.5" /> Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </section>
    </main>
  );
}
