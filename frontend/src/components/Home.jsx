import React, { useMemo } from "react";

export default function Home({ atms = [] }) {
  const totalAtm = atms.length;

  const banks = useMemo(
    () => [...new Set(atms.map((a) => a.bank))].filter(Boolean),
    [atms]
  );

  const aktifCount = useMemo(
    () => atms.filter((a) => a.status === "AKTIF").length,
    [atms]
  );

  const atm24h = useMemo(
    () => atms.filter((a) => a.is24h).length,
    [atms]
  );

  return (
    <div className="space-y-10">
      {/* HERO SECTION */}
      <section className="grid lg:grid-cols-[1.4fr,1.1fr] gap-8 items-center mt-2">
        {/* KIRI: TEKS */}
        <div className="space-y-5">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Cari ATM di{" "}
              <span className="text-emerald-400">Kota Palu</span> cukup dari
              satu halaman.
            </h1>
            <p className="mt-3 text-sm text-slate-300 max-w-xl">
              MAPAN ATM Palu membantu kamu menemukan ATM terdekat, melihat
              status mesin, dan mengecek layanan yang tersedia. Buka web,
              pilih titik ATM, langsung dapat arah tanpa harus keliling keliling ndak jelas.
            </p>
          </div>

          {/* CHIPS STATISTIK */}
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-200">
              Baru <span className="font-semibold">29</span> titik ATM yang terdata
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/60 text-emerald-200">
              Bank: BRI, BNI, BSI, BCA, BTN, MANDIRI
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-emerald-300 font-semibold">
              Beta test
            </span>
          </div>

          {/* Penjelasan fitur untuk USER */}
          <div className="mt-2 text-[11px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300">
              Apa yang bisa kamu lakukan di MAPAN ATM Palu?
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Melihat peta persebaran ATM di Kota Palu secara interaktif
                (Mapbox).
              </li>
              <li>
                Memfilter ATM berdasarkan{" "}
                <span className="font-semibold">bank</span> dan{" "}
                <span className="font-semibold">layanan</span> (tarik tunai,
                setor tunai, cardless, 24 jam).
              </li>
              <li>
                Mencari <span className="font-semibold">ATM terdekat</span>{" "}
                dari posisi kamu dan membuka petunjuk arah lewat Google Maps.
              </li>
              <li>
                Mengirim laporan gangguan ketika ATM bermasalah, agar bisa
                segera ditindaklanjuti.
              </li>
            </ul>
          </div>

          {/* Info RPL / Kelompok 7 */}
          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-[11px] text-slate-300">
            <p className="font-semibold text-emerald-300 mb-1">
              Tentang proyek ini
            </p>
            <p>
              Web <span className="font-semibold">MAPAN ATM Palu</span> dibangun
              oleh <span className="font-semibold">Kelompok 7</span> sebagai{" "}
              <span className="font-semibold">
                tugas besar mata kuliah Rekayasa Perangkat Lunak
              </span>
              . Aplikasi ini dirancang sebagai contoh sistem pemetaan ATM yang
              bisa dikembangkan lebih lanjut untuk kebutuhan nyata di lapangan.
            </p>
          </div>
        </div>

        {/* KANAN: CARD PREVIEW */}
        <div className="relative">
          <div className="absolute -inset-1 bg-emerald-500/20 blur-3xl opacity-60 pointer-events-none" />
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/40 shadow-[0_0_80px_rgba(16,185,129,0.15)] px-6 py-5 flex flex-col h-[260px] sm:h-[280px] justify-between">
            <div className="text-center space-y-2">
              <p className="tracking-[0.25em] text-[11px] text-emerald-300/80 uppercase">
                Live Map Preview
              </p>
              <p className="text-lg font-semibold text-slate-50">
                Pemetaan ATM Palu
              </p>
              <p className="text-[11px] text-slate-300 max-w-xs mx-auto">
                Klik tab <span className="font-semibold">Peta ATM</span> untuk
                menjelajahi titik ATM yang tersedia, lalu gunakan menu{" "}
                <span className="font-semibold">ATM Terdekat</span> untuk
                mencari ATM di sekitar posisi kamu saat ini.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px] mt-3">
              <div className="rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-left">
                <p className="text-slate-400 mb-1">Fokus ke pengguna</p>
                <ul className="space-y-1 text-slate-300">
                  <li>• Lihat peta & status ATM</li>
                  <li>• Filter & cari ATM terdekat</li>
                  <li>• Dapatkan petunjuk arah cepat</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-left">
                <p className="text-slate-400 mb-1">Kenapa dibuat?</p>
                <ul className="space-y-1 text-slate-300">
                  <li>• Contoh nyata aplikasi RPL</li>
                  <li>• Simulasi sistem pemetaan ATM</li>
                  <li>• Bisa dikembangkan untuk instansi</li>
                </ul>
              </div>
            </div>

            <p className="text-[10px] text-center text-slate-500 mt-2">
              Dibuat dengan Node.js, GraphQL, React, Tailwind CSS, dan Mapbox —
              supaya pengalaman mencari ATM terasa modern dan responsif.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION FITUR */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-200">
          Ringkasan fitur utama
        </h2>
        <div className="grid md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-col gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-400/90 text-slate-900 flex items-center justify-center text-sm font-bold">
              1
            </div>
            <p className="font-semibold text-slate-100">
              Peta ATM Interaktif
            </p>
            <p className="text-slate-400">
              Semua titik ATM di Kota Palu ditampilkan di peta. Klik satu titik
              untuk melihat nama bank, alamat, status, layanan, dan petunjuk
              arah ke lokasi.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-col gap-2">
            <div className="w-7 h-7 rounded-full bg-sky-400/90 text-slate-900 flex items-center justify-center text-sm font-bold">
              2
            </div>
            <p className="font-semibold text-slate-100">
              Pencarian ATM Terdekat
            </p>
            <p className="text-slate-400">
              Menggunakan lokasi kamu saat ini untuk mencari ATM dalam radius
              tertentu, lengkap dengan jarak perkiraan dan tombol arah cepat ke
              Google Maps.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-col gap-2">
            <div className="w-7 h-7 rounded-full bg-violet-400/90 text-slate-900 flex items-center justify-center text-sm font-bold">
              3
            </div>
            <p className="font-semibold text-slate-100">
              Laporan & Informasi ATM
            </p>
            <p className="text-slate-400">
              Pengguna bisa melihat status ATM (aktif, gangguan, uang habis)
              dan mengirim laporan ketika terjadi masalah. Informasi ini
              membantu pihak pengelola untuk melakukan perbaikan lebih cepat.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
