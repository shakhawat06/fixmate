type Booking = { _id: string; title: string; price: number; status: string; userName: string; userEmail: string; technicianEmail: string; createdAt?: string };

export default async function AdminBookingsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch bookings");
  const bookings: Booking[] = await res.json();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Bookings <span className="text-sm font-normal text-zinc-400">({bookings.length})</span></h1>
      {bookings.length === 0 ? (
        <p className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-sm text-zinc-400">No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/70">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 text-zinc-400"><tr>{["Service", "Customer", "Technician", "Price", "Status"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-b border-zinc-800/60 last:border-0">
                  <td className="px-4 py-3 font-medium text-zinc-100">{b.title}</td>
                  <td className="px-4 py-3"><p>{b.userName}</p><p className="text-xs text-zinc-500">{b.userEmail}</p></td>
                  <td className="px-4 py-3 text-zinc-400">{b.technicianEmail}</td>
                  <td className="px-4 py-3 text-blue-400">${Number(b.price).toLocaleString()}</td>
                  <td className="px-4 py-3 capitalize">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
