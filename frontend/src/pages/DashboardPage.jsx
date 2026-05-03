import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/apiClient';
import StatCard from '../components/StatCard';

export default function DashboardPage() {
  const { data: keysData } = useQuery(['keys'], async () => {
    const response = await apiClient.get('/api/keys');
    return response.data;
  });

  return (
    <div className="space-y-8">
      <header className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">MeterFlow Dashboard</h1>
        <p className="mt-2 text-slate-600">Track API key usage, billing estimates, and gateway activity.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        <StatCard label="Active API Keys" value={keysData?.length ?? 0} />
        <StatCard label="Rate Limit" value="100 req/min" />
        <StatCard label="Billing Plan" value="Standard" />
      </div>
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Quick start</h2>
        <p className="mt-3 text-slate-600">Create an API key, then call the backend gateway from your app using your key. Usage is tracked per request and billing updates automatically.</p>
      </section>
    </div>
  );
}
