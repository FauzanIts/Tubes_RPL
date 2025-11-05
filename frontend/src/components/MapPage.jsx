import React, { useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import ReportForm from "./ReportForm.jsx";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const SERVICE_OPTIONS = [
  { key: "TARIK_TUNAI", label: "Tarik Tunai" },
  { key: "SETOR_TUNAI", label: "Setor Tunai" },
  { key: "CARDLESS", label: "Cardless" },
  { key: "24_JAM", label: "24 Jam" } // pakai field is24h
];

const FAV_KEY = "favorite_atm_ids";

export default function MapPage({ atms }) {
  const [selected, setSelected] = useState(null);
  const [filterBank, setFilterBank] = useState("");
  const [serviceFilters, setServiceFilters] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  // ambil favorites dari localStorage saat pertama kali load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setFavoriteIds(parsed);
        }
      }
    } catch {
      // cuek aja kalau gagal parse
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

  // daftar bank untuk dropdown
  const banks = useMemo(
    () => [...new Set(atms.map((a) => a.bank))].filter(Boolean),
    [atms]
  );

  // toggle filter layanan
  const toggleService = (svc) => {
    setServiceFilters((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  // filter ATM berdasarkan bank & layanan
  const filteredAtms = useMemo(() => {
    let result = atms;

    if (filterBank) {
      result = result.filter((a) => a.bank === filterBank);
    }

    if (serviceFilters.length) {
      result = result.filter((a) => {
        const serv = a.services || [];
        return serviceFilters.every((s) => {
          if (s === "24_JAM") return a.is24h;
          return serv.includes(s);
        });
      });
    }

    return result;
  }, [atms, filterBank, serviceFilters]);

  // init map sekali
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [119.88, -0.89],
      zoom: 12.5
    });

    mapRef.current = map;

    return () => map.remove();
  }, []);

  // render marker setiap filteredAtms / favoriteIds berubah
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // hapus marker lama
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    filteredAtms.forEach((atm) => {
      const el = document.createElement("div");

      // warna marker sesuai status
      const colorClass =
        atm.status === "AKTIF"
          ? "bg-emerald-500"
          : atm.status === "GANGGUAN"
          ? "bg-amber-400"
          : "bg-rose-500";

      const isFav = favoriteIds.includes(atm.id);
      const favClass = isFav ? "ring-2 ring-sky-400" : "";

      el.className = `w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition ${colorClass} ${favClass}`;

      const marker = new mapboxgl.Marker(el)
        .setLngLat([atm.longitude, atm.latitude])
        .addTo(map);

      el.addEventListener("click", () => setSelected(atm));
      markersRef.current.push(marker);
    });
  }, [filteredAtms, favoriteIds]);

  const handleCopyLink = () => {
    if (!selected) return;
    const link = `https://maps.google.com/?q=${selected.latitude},${selected.longitude}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(link).then(
        () => alert("Link lokasi ATM sudah disalin ke clipboard 👍"),
        () => alert("Gagal menyalin link. Bisa copy manual dari address bar.")
      );
    } else {
      alert("Browser tidak mendukung clipboard API. Copy manual ya 😅");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Peta ATM</h2>
          <p className="text-[11px] text-slate-400">
            Lihat persebaran ATM, filter berdasarkan bank & layanan, lalu klik
            titik untuk detail.
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 text-xs">
          {/* Legend status */}
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-emerald-500" /> Aktif
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-amber-400" /> Gangguan
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-rose-500" /> Uang habis /
              offline
            </span>
          </div>
        </div>
      </div>

      {/* Bar filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-3">
        <div className="flex items-center gap-3 text-xs flex-wrap">
          {/* Filter bank */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Bank</span>
            <select
              className="px-3 py-1 rounded-full bg-slate-950 border border-slate-700"
              value={filterBank}
              onChange={(e) => setFilterBank(e.target.value)}
            >
              <option value="">Semua</option>
              {banks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Filter layanan (chips) */}
          <div className="flex flex-wrap items-center gap-1">
            {SERVICE_OPTIONS.map((opt) => {
              const active = serviceFilters.includes(opt.key);
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => toggleService(opt.key)}
                  className={`px-3 py-1 rounded-full border text-[11px] transition ${
                    active
                      ? "bg-emerald-400 text-slate-900 border-emerald-300"
                      : "bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Info jumlah ATM yang lagi tampil */}
        <p className="text-[11px] text-slate-400">
          Menampilkan{" "}
          <span className="font-semibold text-slate-100">
            {filteredAtms.length}
          </span>{" "}
          ATM
        </p>
      </div>

      {/* Peta + detail */}
      <div className="grid lg:grid-cols-[3fr,2fr] gap-6">
        {/* MAP */}
        <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/60 shadow-xl h-[520px] lg:h-[580px]">
          <div ref={mapContainerRef} className="map-container" />
        </div>

        {/* DETAIL PANEL */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 flex flex-col h-[520px] lg:h-[580px]">
          <h3 className="font-semibold text-sm mb-2">Detail ATM</h3>

          {selected ? (
            <div className="space-y-1 text-xs flex-1 overflow-y-auto pr-1">
              <p className="font-semibold text-sm">{selected.name}</p>
              <p className="text-slate-300">{selected.address}</p>
              <p className="text-slate-400">
                Bank: <span className="font-semibold">{selected.bank}</span>
              </p>
              <p className="text-slate-400">
                Status:{" "}
                <span
                  className={
                    selected.status === "AKTIF"
                      ? "text-emerald-400"
                      : selected.status === "GANGGUAN"
                      ? "text-amber-400"
                      : "text-rose-400"
                  }
                >
                  {selected.status}
                </span>
              </p>
              <p className="text-slate-400">
                Layanan: {(selected.services || []).join(", ") || "-"}
              </p>
              <p className="text-slate-500">
                Koordinat: {selected.latitude.toFixed(6)},{" "}
                {selected.longitude.toFixed(6)}
              </p>
              {selected.is24h && (
                <p className="text-[11px] text-emerald-300">Buka 24 Jam ✅</p>
              )}

              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selected.latitude},${selected.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-green"
                >
                  Petunjuk Arah
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 rounded-full bg-slate-100 text-xs text-slate-900 hover:bg-slate-200 transition"
                >
                  Salin Link
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(selected.id)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition ${
                    favoriteIds.includes(selected.id)
                      ? "bg-yellow-400 text-slate-900 border-yellow-300"
                      : "bg-slate-900 text-slate-200 border-slate-600 hover:bg-slate-800"
                  }`}
                >
                  {favoriteIds.includes(selected.id)
                    ? "★ ATM Favorit"
                    : "☆ Jadikan Favorit"}
                </button>
              </div>

              <ReportForm atm={selected} />
            </div>
          ) : (
            <p className="text-xs text-slate-400 flex-1">
              Klik salah satu titik ATM di peta untuk melihat detail lokasi,
              status, layanan, menandai favorit, atau kirim laporan gangguan.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
