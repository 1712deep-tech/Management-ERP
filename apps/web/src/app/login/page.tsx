'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/components/auth-provider';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@smarterp.dev');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!login(email, password)) {
      setError('Please enter both your email and password.');
      return;
    }
    router.push('/dashboard');
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] px-6 py-16">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-[0_30px_80px_rgba(2,8,23,0.65)] backdrop-blur-xl">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(34,211,238,0.16),transparent_28%,rgba(129,140,248,0.16))]" />
        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 sm:p-10 lg:p-12">
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              SmartERP
            </div>
            <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Modern finance operations, simplified.</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
              Access your ERP workspace for invoices, ledgers, inventory, and reporting with a calm and powerful workspace experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">Realtime overview</div>
              <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">Secure workspace</div>
              <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">Keyboard-first flows</div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-slate-950/70 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-400">Sign in to continue your day.</p>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="password">Password</label>
                <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" />
              </div>

              {error ? <p className="text-sm text-rose-400">{error}</p> : null}

              <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90" type="submit">Sign in</button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Need a workspace?{' '}
              <Link href="/" className="font-medium text-cyan-400 hover:text-cyan-300">Return home</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
