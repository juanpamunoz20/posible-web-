'use client';

import { useMemo, useState } from 'react';
import { demoRequests, statusLabels } from '../../../lib/demo-requests';
import type { ProjectRequest } from '../../../lib/types';

const statusStyles: Record<ProjectRequest['status'], string> = {
  nueva: 'bg-blue-100 text-blue-700',
  en_revision: 'bg-amber-100 text-amber-700',
  aprobada: 'bg-green-100 text-green-700',
  en_produccion: 'bg-purple-100 text-purple-700',
  completada: 'bg-gray-200 text-gray-700',
  archivada: 'bg-gray-100 text-gray-500',
};

export default function RequestsTable() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'todas' | ProjectRequest['status']>('todas');

  const filtered = useMemo(
    () =>
      demoRequests.filter((r) => {
        const matchQ =
          !query ||
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.email.toLowerCase().includes(query.toLowerCase()) ||
          r.id.toLowerCase().includes(query.toLowerCase());
        const matchS = status === 'todas' || r.status === status;
        return matchQ && matchS;
      }),
    [query, status]
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre, email o código…"
          className="flex-1 rounded-xl border border-ink/15 bg-paper px-4 py-2 text-sm outline-none focus:border-green"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          className="rounded-xl border border-ink/15 bg-paper px-4 py-2 text-sm outline-none focus:border-green"
        >
          <option value="todas">Todas</option>
          {Object.entries(statusLabels).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-ink/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink/[0.03] text-ink/60">
            <tr>
              <th className="px-4 py-3 font-medium">Código</th>
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Servicio</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3 font-medium">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-ink/[0.02]">
                <td className="px-4 py-3 font-mono text-xs text-ink/60">{r.id}</td>
                <td className="px-4 py-3">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-ink/50">{r.email}</div>
                </td>
                <td className="px-4 py-3">{r.service}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs ${statusStyles[r.status]}`}>
                    {statusLabels[r.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-ink/50">
                  {new Date(r.createdAt).toLocaleDateString('es-ES')}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-ink/40">Sin resultados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
