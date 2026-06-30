const ledgers = [
  { id: '1', name: 'Northwind Traders', type: 'customer', outstanding: 125000, status: 'active' },
  { id: '2', name: 'Apex Suppliers', type: 'supplier', outstanding: 74000, status: 'active' },
  { id: '3', name: 'Steel Rods', type: 'item', outstanding: 0, status: 'stocked' },
];

export default function LedgersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Ledger Module</p>
          <h1 className="text-3xl font-semibold text-white">Ledgers and balances</h1>
        </div>
        <button className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200">New Ledger</button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-800/70 text-slate-300">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Outstanding</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {ledgers.map((ledger) => (
              <tr key={ledger.id} className="border-t border-slate-800 text-slate-200">
                <td className="px-4 py-3">{ledger.name}</td>
                <td className="px-4 py-3 capitalize">{ledger.type}</td>
                <td className="px-4 py-3">₹{ledger.outstanding.toLocaleString()}</td>
                <td className="px-4 py-3">{ledger.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
