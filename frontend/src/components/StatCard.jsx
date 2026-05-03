export default function StatCard({ label, value }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{label}</div>
      <div className="mt-4 text-4xl font-semibold text-slate-900">{value}</div>
    </div>
  );
}
