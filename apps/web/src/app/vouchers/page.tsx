const vouchers = [
  { id: 'V-1001', type: 'sales', amount: 124500, status: 'posted' },
  { id: 'V-1002', type: 'purchase', amount: 86530, status: 'draft' },
];

export default function VouchersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Voucher Module</p>
          <h1 className="text-3xl font-semibold text-white">Sales and purchase vouchers</h1>
        </div>
        <button className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200">New Voucher</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {vouchers.map((voucher) => (
          <div key={voucher.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-white">{voucher.id}</p>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase text-slate-300">{voucher.status}</span>
            </div>
            <p className="mt-4 text-sm text-slate-400">Type: {voucher.type}</p>
            <p className="mt-2 text-2xl font-semibold text-cyan-300">₹{voucher.amount.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
