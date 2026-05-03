import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import apiClient from '../services/apiClient';
import StatCard from '../components/StatCard';

export default function BillingPage() {
  const [statement, setStatement] = useState(null);

  const { data: invoice } = useQuery(['billing', statement], async () => {
    const response = await apiClient.get('/api/billing/invoices');
    return response.data;
  });

  const refreshInvoice = async () => {
    const response = await apiClient.get('/api/billing/invoices');
    setStatement(response.data);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Billing</h1>
            <p className="mt-2 text-slate-600">Review invoices, costs, and usage billing history.</p>
          </div>
          <button onClick={refreshInvoice} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">
            Refresh
          </button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <StatCard label="Current invoice" value={`$${invoice?.[0]?.amountDue ?? 0}`} />
        <StatCard label="Invoice status" value={invoice?.[0]?.status ?? 'pending'} />
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Recent invoices</h2>
        <div className="mt-5 space-y-4">
          {(statement ?? invoice)?.map((item) => (
            <div key={item._id} className="rounded-3xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-500">Status</div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">{item.status}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500">Amount due</div>
                  <div className="mt-1 text-xl font-semibold text-slate-900">${item.amountDue.toFixed(2)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
