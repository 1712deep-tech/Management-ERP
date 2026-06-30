export default function ReportsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Reports</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Financial and inventory intelligence</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          The reporting layer is designed to support PDF and Excel exports for sales, stock, ledger, GST, P&L, and balance sheet reporting.
        </p>
      </div>
    </main>
  );
}
