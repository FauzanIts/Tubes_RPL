import React, { useState } from "react";

const emptyAtm = {
  id: null,
  name: "",
  bank: "",
  address: "",
  latitude: "",
  longitude: "",
  services: "",
  is24h: false,
  status: "AKTIF",
  cashStatus: "NORMAL"
};

export default function AtmForm({ atm, onChange, onCancel, onSave }) {
  const [error, setError] = useState("");

  if (!atm) return null;

  const handleField = (field, value) => {
    onChange({ ...atm, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validasi koordinat
    const lat = parseFloat(atm.latitude);
    const lng = parseFloat(atm.longitude);

    if (isNaN(lat) || isNaN(lng)) {
      setError(
        "Koordinat harus berupa angka desimal, contoh: -0.836041 (latitude) dan 119.890432 (longitude)."
      );
      return;
    }

    setError("");

    // kirim ke parent (AdminDashboard)
    onSave({
      ...atm,
      latitude: lat,
      longitude: lng
    });
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 p-5 shadow-2xl text-xs">
        <h3 className="font-semibold text-sm mb-3">
          {atm.id ? "Edit Data ATM" : "Tambah ATM Baru"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
          <div>
            <label className="block text-[11px] text-slate-300 mb-1">
              Nama ATM
            </label>
            <input
              className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700"
              value={atm.name}
              onChange={(e) => handleField("name", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">
                Bank
              </label>
              <input
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700"
                value={atm.bank}
                onChange={(e) => handleField("bank", e.target.value)}
                placeholder="BRI / BNI / BSI / BCA / BTN / MANDIRI"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">
                Status
              </label>
              <select
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700"
                value={atm.status}
                onChange={(e) => handleField("status", e.target.value)}
              >
                <option value="AKTIF">AKTIF</option>
                <option value="GANGGUAN">GANGGUAN</option>
                <option value="UANG_HABIS">UANG_HABIS</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-slate-300 mb-1">
              Alamat / Lokasi
            </label>
            <textarea
              className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700 resize-none"
              rows={2}
              value={atm.address}
              onChange={(e) => handleField("address", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">
                Latitude
              </label>
              <input
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700 font-mono"
                value={atm.latitude}
                onChange={(e) => handleField("latitude", e.target.value)}
                placeholder="-0.836041"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">
                Longitude
              </label>
              <input
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700 font-mono"
                value={atm.longitude}
                onChange={(e) => handleField("longitude", e.target.value)}
                placeholder="119.890432"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-slate-300 mb-1">
              Layanan (pisahkan dengan koma)
            </label>
            <input
              className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700"
              value={atm.services}
              onChange={(e) => handleField("services", e.target.value)}
              placeholder="TARIK_TUNAI, SETOR_TUNAI, CARDLESS"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 mt-1">
              <input
                id="is24h"
                type="checkbox"
                checked={atm.is24h}
                onChange={(e) => handleField("is24h", e.target.checked)}
                className="rounded border-slate-600 bg-slate-950"
              />
              <label
                htmlFor="is24h"
                className="text-[11px] text-slate-300"
              >
                Buka 24 jam
              </label>
            </div>
            <div>
              <label className="block text-[11px] text-slate-300 mb-1">
                Status kas / isi uang
              </label>
              <select
                className="w-full px-3 py-2 rounded-md bg-slate-950 border border-slate-700"
                value={atm.cashStatus}
                onChange={(e) => handleField("cashStatus", e.target.value)}
              >
                <option value="NORMAL">NORMAL</option>
                <option value="MENIPIS">MENIPIS</option>
                <option value="HABIS">HABIS</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-[11px] text-rose-400 mt-1">{error}</p>
          )}

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 rounded-full bg-slate-800 text-slate-200 text-[11px] hover:bg-slate-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-green text-[11px]"
            >
              Simpan Data ATM
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
