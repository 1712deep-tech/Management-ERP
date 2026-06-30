'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth-provider';

const metrics = [
  { label: 'Cash in hand', value: '₹1.24L', tone: 'text-cyan-300' },
  { label: 'Receivables', value: '₹3.8L', tone: 'text-emerald-300' },
  { label: 'Payables', value: '₹1.1L', tone: 'text-amber-300' },
  { label: 'Stock value', value: '₹6.5L', tone: 'text-violet-300' },
];

const activities = [
  'Sales voucher posted successfully',
  'Inventory reorder alert triggered',
  'GST summary prepared for review',
];

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_38%),linear-gradient(135deg,_#020617_0%,_#0f172a_40%,_#111827_100%)] px-6 py-10 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-[0_30px_80px_rgba(2,8,23,0.55)] backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back, {user?.name ?? 'operator'}.</h1>
              <p className="mt-2 text-sm text-slate-400">Your ERP workspace is ready for daily accounting, sales, and inventory decisions.</p>
            </div>
            <button onClick={logout} className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-300">Logout</button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/30">
              <p className="text-sm text-slate-400">{metric.label}</p>
              <p className={`mt-3 text-2xl font-semibold ${metric.tone}`}>{metric.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/30">
            <h2 className="text-xl font-semibold text-white">Today’s workflow</h2>
            <div className="mt-4 space-y-3">
              {activities.map((activity) => (
                <div key={activity} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">{activity}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/30">
            <h2 className="text-xl font-semibold text-white">Quick actions</h2>
            <div className="mt-4 space-y-3">
              <a href="/ledgers" className="block rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm font-medium text-cyan-200">Open ledgers</a>
              <a href="/vouchers" className="block rounded-2xl border border-slate-700 px-4 py-3 text-sm text-slate-300">Create voucher</a>
              <a href="/reports" className="block rounded-2xl border border-slate-700 px-4 py-3 text-sm text-slate-300">Review reports</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
