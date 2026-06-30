import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthProvider } from '@/components/auth-provider';

export const metadata: Metadata = {
  title: 'SmartERP',
  description: 'Enterprise ERP for modern business operations',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <AuthProvider>
          <div className="relative isolate min-h-screen overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-cyan-500/20 to-transparent blur-3xl" />
            <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">SmartERP</p>
                <p className="text-xs text-slate-400">Accounting, inventory, and reporting in one workspace.</p>
              </div>
              <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <Link href="/" className="transition hover:text-cyan-200">Home</Link>
                <Link href="/dashboard" className="transition hover:text-cyan-200">Dashboard</Link>
                <Link href="/ledgers" className="transition hover:text-cyan-200">Ledgers</Link>
                <Link href="/vouchers" className="transition hover:text-cyan-200">Vouchers</Link>
                <Link href="/reports" className="transition hover:text-cyan-200">Reports</Link>
                <Link href="/login" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-cyan-200 transition hover:border-cyan-400/30 hover:bg-cyan-500/10">Login</Link>
              </nav>
            </header>

            <div className="mx-auto max-w-7xl px-6 sm:px-8">
              {children}
            </div>

            <footer className="border-t border-white/10 bg-slate-950/90 px-6 py-6 text-center text-sm text-slate-500 sm:px-8">
              Built for small business finance teams — live accounting, vouchers, and analytics in one modern interface.
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
