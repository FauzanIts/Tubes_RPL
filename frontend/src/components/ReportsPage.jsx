import React from "react";
import { gql, useQuery } from "@apollo/client";

const Q_REPORTS = gql`
  query {
    reports {
      id
      description
      status
      createdAt
      atm {
        id
        name
      }
    }
  }
`;

export default function ReportsPage() {
  const { data } = useQuery(Q_REPORTS);
  const reports = data?.reports ?? [];

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 text-xs">
      <h3 className="font-semibold text-sm mb-2">Daftar Laporan</h3>
      <div className="space-y-2 max-h-80 overflow-auto pr-1">
        {reports.map((r) => (
          <div
            key={r.id}
            className="p-2 rounded-xl bg-slate-800/80 border border-slate-700"
          >
            <p className="font-semibold">{r.atm.name}</p>
            <p className="text-slate-300">{r.description}</p>
            <p className="text-[11px] text-slate-500 mt-1">
              {new Date(r.createdAt).toLocaleString("id-ID")} • {r.status}
            </p>
          </div>
        ))}
        {!reports.length && (
          <p className="text-xs text-slate-400">Belum ada laporan.</p>
        )}
      </div>
    </div>
  );
}
