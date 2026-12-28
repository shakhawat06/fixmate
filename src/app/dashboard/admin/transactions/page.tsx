type Payment = { _id: string; title: string; amount: number; status: string; method: string; customerEmail: string; technicianEmail: string; paidAt: string; stripePaymentIntentId?: string };

export default async function AdminTransactionsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch transactions");
  const payments: Payment[] = await res.json();
  const total = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Transactions <span className="text-sm font-normal text-zinc-400">({payments.length})</span></h1>
        <p className="text-sm text-zinc-400">Total revenue: <span className="font-semibold text-blue-400">${total.toLocaleString()}</span></p>
      </div>
      {payments.length === 0 ? (
        <p className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-sm text-zinc-400">No transactions yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/70">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 text-zinc-400"><tr>{["Service", "Customer", "Technician", "Amount", "Status", "Date", "Transaction"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-b border-zinc-800/60 last:border-0">
                  <td className="px-4 py-3 font-medium text-zinc-100">{p.title}</td>
                  <td className="px-4 py-3 text-zinc-400">{p.customerEmail}</td>
                  <td className="px-4 py-3 text-zinc-400">{p.technicianEmail}</td>
                  <td className="px-4 py-3 text-blue-400">${Number(p.amount).toLocaleString()}</td>
                  <td className="px-4 py-3 capitalize text-green-400">{p.status}</td>
                  <td className="px-4 py-3 text-zinc-400">{p.paidAt ? new Date(p.paidAt).toLocaleDateString() : "-"}</td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{p.stripePaymentIntentId?.slice(-8).toUpperCase() || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
