import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import logoMapan from "../assets/logo-mapan.png";

export default function Layout({
  current,
  setCurrent,
  isAdmin,
  onLogout,
  children
}) {
  const navItem = (id, label) => {
    const active = current === id;
    return (
      <button
        onClick={() => setCurrent(id)}
        className={`px-4 py-1.5 rounded-full text-sm transition ${
          active
            ? "bg-emerald-500 text-slate-900 shadow-lg"
            : "text-slate-300 hover:bg-slate-800/80"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="flex-none bg-slate-900/95 shadow-[0_10px_40px_rgba(15,23,42,0.9)] border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-emerald-500/60 flex items-center justify-center overflow-hidden">
              <img
                src={logoMapan}
                alt ="Logo MAPAN ATM Palu"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <div className="font-semibold text-sm">
                MAPAN <span className="text-emerald-400">ATM Palu</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Pemetaan ATM • Tarik tunai nggak nyasar lagi
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-3 text-sm">
            {navItem("home", "Beranda")}
            {navItem("map", "Peta ATM")}
            {navItem("near", "ATM Terdekat")}

            <span className="h-5 w-px bg-slate-700 mx-1 hidden md:inline-block" />

            {navItem("admin-login", "Login Admin")}
            {navItem("admin-dashboard", "Dashboard Admin")}

            {isAdmin && (
              <button
                onClick={onLogout}
                className="ml-1 px-3 py-1.5 rounded-full text-xs bg-slate-800/80 text-slate-300 hover:bg-slate-700 transition"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Main dengan animasi halaman */}
      <main className="flex-1 w-full">
        <div className="max-w-6xl mx-auto w-full px-4 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 text-[11px] text-center text-slate-500">
        © 2025 MAPAN ATM PALU – Pemetaan ATM Kota Palu
      </footer>
    </div>
  );
}
