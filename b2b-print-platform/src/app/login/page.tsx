'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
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
      setError('Unable to reach server.');
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Lock className="h-5 w-5" />
          </span>
          <article>
            <h1 className="text-xl font-bold text-slate-900">B2B Portal Sign In</h1>
            <p className="text-xs text-slate-600">Access your procurement or vendor dashboard</p>
          </article>
        </header>
        {error && (
          <p className="mt-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        )}
        <form onSubmit={handleLogin} className="mt-6 space-y-5">
          <p>
            <label className="block text-sm font-medium text-slate-700">Corporate Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
          </p>
          <p>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
          </p>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
        <aside className="mt-6 rounded-lg bg-slate-50 p-3.5 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">Fictional Demo Accounts (Password: DemoPass@2026!)</p>
          <ul className="mt-1.5 space-y-1">
            <li>• Buyer: procurement@northstar-logistics.example</li>
            <li>• Provider: ops@metroprint-care.example</li>
            <li>• Supplier: sales@apex-consumables.example</li>
            <li>• Admin: admin@printgrid-b2b.example</li>
          </ul>
        </aside>
        <p className="mt-5 text-center text-sm text-slate-600">
          New organization? <Link href="/register" className="font-semibold text-slate-900 underline">Register here</Link>
        </p>
      </section>
    </main>
  );
}
