'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Building2, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    accountRole: 'BUSINESS' as 'BUSINESS' | 'PROVIDER' | 'SUPPLIER',
    fullName: '',
    email: '',
    password: '',
    companyName: '',
    gstin: '',
    contactPhone: '',
    city: '',
    state: '',
    address: '',
    description: '',
    acceptedTerms: false,
    marketingOptIn: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed.');
        setLoading(false);
        return;
      }
      const map: Record<string, string> = {
        BUSINESS: '/dashboard/business',
        PROVIDER: '/dashboard/provider',
        SUPPLIER: '/dashboard/supplier',
        ADMIN: '/dashboard/admin',
      };
      router.push(map[data.role] || '/dashboard/business');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Building2 className="h-5 w-5" />
          </span>
          <article>
            <h1 className="text-2xl font-bold text-slate-900">B2B Organization Registration</h1>
            <p className="text-sm text-slate-600">Corporate Buyers, Independent Service Providers & Wholesale Suppliers</p>
          </article>
        </header>

        {error && (
          <p className="mt-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <fieldset>
            <legend className="block text-sm font-semibold text-slate-900">Organization Role</legend>
            <section className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'BUSINESS', label: 'Corporate Buyer', desc: 'Request quotes & AMC' },
                { id: 'PROVIDER', label: 'Service Provider', desc: 'Offer repairs & maintenance' },
                { id: 'SUPPLIER', label: 'Wholesale Supplier', desc: 'Supply bulk consumables' },
              ].map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setForm({ ...form, accountRole: role.id as 'BUSINESS' | 'PROVIDER' | 'SUPPLIER' })}
                  className={`rounded-xl border p-3.5 text-left transition ${form.accountRole === role.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'}`}
                >
                  <span className="block text-sm font-semibold">{role.label}</span>
                  <span className={`mt-0.5 block text-xs ${form.accountRole === role.id ? 'text-slate-300' : 'text-slate-500'}`}>{role.desc}</span>
                </button>
              ))}
            </section>
          </fieldset>

          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <p>
              <label className="block text-sm font-medium text-slate-700">Contact Full Name *</label>
              <input type="text" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">Corporate Email *</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">Password (Min 8 chars) *</label>
              <input type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">Contact Phone *</label>
              <input type="tel" required value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">Company / Entity Name *</label>
              <input type="text" required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">GSTIN (Optional)</label>
              <input type="text" maxLength={15} value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm uppercase" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">City *</label>
              <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
            <p>
              <label className="block text-sm font-medium text-slate-700">State *</label>
              <input type="text" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </p>
          </section>

          <p>
            <label className="block text-sm font-medium text-slate-700">Registered Office Address *</label>
            <input type="text" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
          </p>

          <fieldset className="space-y-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-700">
            <label className="flex items-start gap-2.5">
              <input type="checkbox" required checked={form.acceptedTerms} onChange={(e) => setForm({ ...form, acceptedTerms: e.target.checked })} className="mt-0.5 h-4 w-4" />
              <span>
                I agree to the <Link href="/legal/terms-and-conditions" className="underline font-semibold">Terms & Conditions</Link>,{' '}
                <Link href="/legal/privacy-policy" className="underline font-semibold">Privacy Policy</Link>, and{' '}
                <Link href="/legal/independent-provider-disclaimer" className="underline font-semibold">Independent Provider Disclaimer</Link>. *
              </span>
            </label>
            <label className="flex items-start gap-2.5">
              <input type="checkbox" checked={form.marketingOptIn} onChange={(e) => setForm({ ...form, marketingOptIn: e.target.checked })} className="mt-0.5 h-4 w-4" />
              <span>Optional: Receive procurement updates and marketplace notices (opt-out anytime).</span>
            </label>
          </fieldset>

          <button type="submit" disabled={loading} className="w-full rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
            {loading ? 'Creating Account...' : 'Complete Business Registration'}
          </button>
        </form>
      </section>
    </main>
  );
}
