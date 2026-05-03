import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../services/apiClient';
import StatCard from '../components/StatCard';

export default function ApiKeysPage() {
  const queryClient = useQueryClient();
  const [label, setLabel] = useState('My API Key');

  const { data: keys = [] } = useQuery(['keys'], async () => {
    const response = await apiClient.get('/api/keys');
    return response.data;
  });

  const createKey = async () => {
    await apiClient.post('/api/keys', { label });
    await queryClient.invalidateQueries(['keys']);
    setLabel('My API Key');
  };

  const deleteKey = async (id) => {
    await apiClient.delete(`/api/keys/${id}`);
    await queryClient.invalidateQueries(['keys']);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">API keys</h1>
            <p className="mt-2 text-slate-600">Create and revoke keys for your gateway integration.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-slate-700"
              placeholder="Key label"
            />
            <button onClick={createKey} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">
              Create key
            </button>
          </div>
        </div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Your API keys</h2>
        <div className="mt-5 space-y-4">
          {keys.length === 0 ? (
            <p className="text-slate-600">No API keys yet. Create one to begin tracking usage.</p>
          ) : (
            keys.map((key) => (
              <div key={key._id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-sm text-slate-500">{key.label}</div>
                    <div className="mt-1 font-mono text-slate-800">{key.key}</div>
                  </div>
                  <div className="flex gap-3">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">Active</span>
                    <button onClick={() => deleteKey(key._id)} className="rounded-2xl bg-red-100 px-4 py-2 text-red-700 hover:bg-red-200">
                      Revoke
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
