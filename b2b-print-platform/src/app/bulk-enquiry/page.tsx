'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Package, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Category {
  id: string;
  name: string;
}

export default function BulkEnquiryPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    categoryId: '',
    enquiryType: 'BULK_SUPPLY',
    title: '',
    deviceCount: 50,
    locationCity: '',
    description: '',
  });

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (data.categories?.length) {
          setCategories(data.categories);
          setForm((prev) => ({ ...prev, categoryId: data.categories[0].id }));
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || 'Please log in with a Business account to submit a bulk enquiry.');
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push('/dashboard/business'), 1500);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="flex items-center gap-3">
          <Package className="h-7 w-7 text-slate-900" />
          <article>
            <h1 className="text-2xl font-bold text-slate-900">Bulk Supply & Enterprise Fleet Enquiry</h1>
            <p className="text-sm text-slate-600">
              Request wholesale pricing for high-volume printing consumables, toner modules, or multi-branch deployments.
            </p>
          </article>
        </header>

        {error && (
          <p className="mt-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>
              {error}{' '}
              <Link href="/login" className="font-bold underline">
                Log in here
              </Link>
            </span>
          </p>
        )}

        {success ? (
          <section className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
            <CheckCircle2 className="h-7 w-7 text-emerald-700" />
            <h2 className="mt-2 text-lg font-bold">Bulk Enquiry Submitted</h2>
            <p className="mt-1 text-sm">Redirecting to your Business Dashboard...</p>
          </section>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <p>
              <label className="block text-sm font-medium text-slate-700">Category *</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </p>

            <p>
              <label className="block text-sm font-medium text-slate-700">Bulk Requirement Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Quarterly Bulk Order: 120 High-Yield Monochrome Toner Units"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </p>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <p>
                <label className="block text-sm font-medium text-slate-700">Total Unit Quantity *</label>
                <input
                  type="number"
                  min={5}
                  required
                  value={form.deviceCount}
                  onChange={(e) => setForm({ ...form, deviceCount: Number(e.target.value) })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                />
              </p>
              <p>
                <label className="block text-sm font-medium text-slate-700">Delivery City / Hub *</label>
                <input
                  type="text"
                  required
                  value={form.locationCity}
                  onChange={(e) => setForm({ ...form, locationCity: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                />
              </p>
            </section>

            <p>
              <label className="block text-sm font-medium text-slate-700">Specifications & Delivery Schedule *</label>
              <textarea
                rows={4}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe generic consumable specifications, yield requirements, and delivery timeline..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? 'Submitting Bulk Enquiry...' : 'Submit Bulk Enquiry'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
