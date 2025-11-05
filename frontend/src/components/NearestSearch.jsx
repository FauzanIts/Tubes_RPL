import React, { useEffect, useState } from "react";
import { gql, useLazyQuery } from "@apollo/client";

const Q_NEAR = gql`
  query Nearest($lat: Float!, $lng: Float!, $radiusKm: Float) {
    nearestAtms(lat: $lat, lng: $lng, radiusKm: $radiusKm) {
      id
      name
      bank
      address
      latitude
      longitude
      status
    }
  }
`;

const FAV_KEY = "favorite_atm_ids";

// hitung jarak dalam km (Haversine)
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function NearestSearch() {
  const [pos, setPos] = useState(null);
  const [radius, setRadius] = useState(2);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const [loadNearest, { data, loading, error }] = useLazyQuery(Q_NEAR);

  // load favorites dari localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setFavoriteIds(parsed);
      }
    } catch {
      // cuek aja
    }
  }, []);

  const saveFavorites = (ids) => {
    setFavoriteIds(ids);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  };

  const toggleFavorite = (id) => {
    saveFavorites(
      favoriteIds.includes(id)
        ? favoriteIds.filter((x) => x !== id)
        : [...favoriteIds, id]
    );
  };

  const handleGetLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const coords = {
          lat: p.coords.latitude,
          lng: p.coords.longitude
        };
        setPos(coords);

        loadNearest({
          variables: {
            lat: coords.lat,
            lng: coords.lng,
            radiusKm: Number(radius) || 2
          }
        });
      },
      () =>
        alert(
          "Gagal ambil lokasi. Pastikan izin lokasi di browser sudah diizinkan."
        ),
      { enableHighAccuracy: true }
    );
  };

  const results = data?.nearestAtms ?? [];

  return (
    <div className="mt-4 grid lg:grid-cols-[1.3fr,2fr] gap-6">
      {/* KARTU KIRI – FORM */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col h-[420px] lg:h-[460px] shadow-xl">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-emerald-400/90 text-slate-900 flex items-center justify-center text-sm font-bold">
            G
          </div>
          <div>
            <h3 className="font-semibold text-sm">
              Pencarian ATM Terdekat Otomatis
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Sistem akan membaca lokasi kamu sekarang, lalu mencari ATM di
              sekitar dalam radius tertentu.
            </p>
          </div>
        </div>

        <div className="mt-2 space-y-2 text-[11px] text-slate-400">
          <p className="font-semibold text-slate-300">Cara kerja:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Pilih radius pencarian (dalam kilometer).</li>
            <li>Klik tombol <span className="font-semibold">“Cari ATM Terdekat”</span>.</li>
            <li>
              Izinkan akses lokasi di browser kalau diminta, hasil akan muncul
              di sisi kanan.
            </li>
          </ol>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex items-center gap-3">
            <label className="text-slate-300 text-[11px]">
              Radius pencarian (km)
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="w-16 px-2 py-1 rounded-md bg-slate-950 border border-slate-700 text-xs"
            />
          </div>

          {/* Slider radius opsional */}
          <input
            type="range"
            min={1}
            max={20}
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="w-full accent-emerald-400"
          />

          <button
            onClick={handleGetLocation}
            className="btn-green mt-2"
          >
            {loading ? "Mencari..." : "Cari ATM Terdekat"}
          </button>

          {pos && (
            <p className="text-[11px] text-slate-500 mt-2">
              Lokasi kamu:{" "}
              <span className="font-mono">
                {pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}
              </span>
            </p>
          )}

          {error && (
            <p className="text-[11px] text-rose-400 mt-2">
              Terjadi error saat mengambil data ATM terdekat.
            </p>
          )}

          <div className="mt-3 text-[11px] text-slate-500">
            <p className="font-semibold text-slate-300 mb-1">Tips:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Radius kecil (&lt; 3 km) lebih akurat untuk jalan kaki / motor.
              </li>
              <li>
                Kalau tidak ada hasil, coba perbesar radius atau pindahkan
                posisi kamu.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* KARTU KANAN – HASIL */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col h-[420px] lg:h-[460px] shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Hasil Pencarian</h3>
          <span className="text-[11px] text-slate-400">
            {results.length
              ? `Ditemukan ${results.length} ATM di sekitar kamu`
              : "Belum ada hasil"}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-2">
          {results.length ? (
            results.map((a) => {
              const isFav = favoriteIds.includes(a.id);
              let distText = "";
              if (pos) {
                const d = distanceKm(
                  pos.lat,
                  pos.lng,
                  a.latitude,
                  a.longitude
                );
                distText = `± ${d.toFixed(1)} km dari posisi kamu`;
              }

              return (
                <div
                  key={a.id}
                  className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs flex justify-between gap-3 hover:border-emerald-400/60 transition"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{a.name}</p>
                      {isFav && (
                        <span className="text-[11px] text-yellow-300">
                          ★ Favorit
                        </span>
                      )}
                    </div>
                    <p className="text-slate-300">{a.address}</p>
                    <p className="text-slate-400 mt-1">
                      Bank: <span className="font-semibold">{a.bank}</span>
                    </p>
                    {distText && (
                      <p className="text-[11px] text-slate-400 mt-1">
                        {distText}
                      </p>
                    )}
                    <p className="text-slate-500 text-[11px] mt-1 font-mono">
                      {a.latitude.toFixed(5)}, {a.longitude.toFixed(5)}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <span
                      className={
                        a.status === "AKTIF"
                          ? "text-[11px] text-emerald-400"
                          : "text-[11px] text-amber-400"
                      }
                    >
                      {a.status}
                    </span>
                    <div className="flex flex-col gap-1 items-end mt-2">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${a.latitude},${a.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2 py-1 text-[11px] rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200"
                      >
                        Arah
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(a.id)}
                        className={`px-2 py-1 text-[11px] rounded-full border transition ${
                          isFav
                            ? "bg-yellow-400 text-slate-900 border-yellow-300"
                            : "bg-slate-900 text-slate-100 border-slate-600 hover:bg-slate-800"
                        }`}
                      >
                        {isFav ? "★ Favorit" : "☆ Jadikan Favorit"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex items-center justify-center">
              <p className="text-xs text-slate-400 text-center max-w-sm">
                Belum ada hasil pencarian. Klik tombol{" "}
                <span className="font-semibold">“Cari ATM Terdekat”</span> di
                panel kiri, lalu izinkan akses lokasi untuk melihat ATM di
                sekitar kamu.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
