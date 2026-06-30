import Link from 'next/link';

const cards = [
  { title: 'Ledger Management', description: 'Customers, suppliers, and stock ledgers with balances and history.', href: '/ledgers' },
  { title: 'Voucher Workflows', description: 'Create sales and purchase vouchers with posting logic.', href: '/vouchers' },
  { title: 'Reports & Analytics', description: 'Track revenue, payables, and inventory performance.', href: '/reports' },
];

export default function HomePage() {
  return (
    <main className="grid gap-10 pb-16 pt-6">
      <section className="overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900/85 p-8 shadow-2xl shadow-slate-950/40 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
              Live ERP preview
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">A modern ERP layout built for fast accounting and finance workflows.</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                SmartERP brings ledgers, vouchers, and reports into one polished workspace with clear navigation, responsive cards, and a calm dark interface.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/login" className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90">
                Open workspace
              </Link>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-300">
                View dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] bg-slate-950/70 p-6 shadow-lg shadow-slate-950/30 ring-1 ring-white/10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Platform highlights</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Focused navigation with header links, quick actions, and consistent page structure.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Responsive dashboard cards and an elevated workspace feel for daily accounting tasks.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Login flow, secure content pages, and a cohesive dark theme.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.title} href={card.href} className="group rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-800">
            <h2 className="text-xl font-semibold text-white group-hover:text-cyan-300">{card.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
            <span className="mt-4 inline-flex text-sm font-semibold text-cyan-300">Explore →</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
