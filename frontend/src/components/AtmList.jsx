import React from "react";

export default function AtmList({ atms, onEdit, onDelete, onDetail }) {
  return (
    <div className="max-h-72 overflow-auto space-y-2 pr-1">
      {atms.map((a) => (
        <div
          key={a.id}
          className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 flex justify-between gap-2 text-xs"
        >
          <div>
            <p className="font-semibold">{a.name}</p>
            <p className="text-slate-300">{a.address}</p>
            <p className="text-slate-400">
              {a.bank} • {a.status}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            {onDetail && (
              <button
                className="px-2 py-0.5 text-[11px] rounded-full bg-sky-500/80 text-slate-900"
                onClick={() => onDetail(a)}
              >
                Detail
              </button>
            )}
            <button
              className="px-2 py-0.5 text-[11px] rounded-full bg-slate-700"
              onClick={() => onEdit(a)}
            >
              Edit
            </button>
            <button
              className="px-2 py-0.5 text-[11px] rounded-full bg-rose-500/80 text-slate-100"
              onClick={() => onDelete(a.id)}
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
      {!atms.length && (
        <p className="text-xs text-slate-400">Belum ada data ATM.</p>
      )}
    </div>
  );
}
