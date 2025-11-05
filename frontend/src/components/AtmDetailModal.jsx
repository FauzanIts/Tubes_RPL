import React from "react";

export default function AtmDetailModal({ data, onClose }) {
  if (!data) return null;

  const { atm, reports } = data;

  return (
    <div className="fixed inset-0 z-40 bg-black/60 flex items-center justify-center">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-4 text-xs">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-sm">
            Detail ATM & Histori Laporan
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-sm"
          >
            ✕
          </button>
        </div>

        <div className="space-y-1 mb-3">
          <p className="font-semibold text-sm">{atm.name}</p>
          <p className="text-slate-300">{atm.address}</p>
          <p className="text-slate-400">
            Bank: <span className="font-semibold">{atm.bank}</span>
          </p>
          <p className="text-slate-400">
            Status:{" "}
            <span
              className={
                atm.status === "AKTIF"
                  ? "text-emerald-400"
                  : atm.status === "GANGGUAN"
                  ? "text-amber-400"
                  : "text-rose-400"
              }
            >
              {atm.status}
            </span>
          </p>
          <p className="text-slate-400">
            Layanan: {(atm.services || []).join(", ") || "-"}
          </p>
          <p className="text-slate-500">
            Koordinat: {atm.latitude.toFixed(6)}, {atm.longitude.toFixed(6)}
          </p>
          {atm.is24h && (
            <p className="text-[11px] text-emerald-300">Buka 24 Jam ✅</p>
          )}
        </div>

        <div>
          <h4 className="font-semibold text-xs mb-1">
            5 Laporan Gangguan Terakhir
          </h4>
          {reports.length ? (
            <div className="space-y-1 max-h-44 overflow-auto pr-1">
              {reports.map((r) => (
                <div
                  key={r.id}
                  className="p-2 rounded-xl bg-slate-800/80 border border-slate-700"
                >
                  <p className="text-slate-200">{r.description}</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {new Date(r.createdAt).toLocaleString("id-ID")} •{" "}
                    <span className="font-semibold">{r.status}</span>
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-slate-400">
              Belum ada laporan untuk ATM ini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
