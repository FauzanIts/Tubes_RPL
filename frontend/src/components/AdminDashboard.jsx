import React, { useState, useMemo } from "react";
import { gql, useMutation, useQuery } from "@apollo/client";
import AtmForm from "./AtmForm.jsx";
import AtmList from "./AtmList.jsx";
import AtmDetailModal from "./AtmDetailModal.jsx";
import Toast from "./Toast.jsx";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const Q_DASHBOARD = gql`
  query {
    dashboardStats {
      totalAtm
      aktif
      gangguan
      uangHabis
      totalReport
      perBank {
        bank
        count
      }
    }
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
    atms {
      id
      name
      bank
      address
      latitude
      longitude
      services
      is24h
      status
      cashStatus
    }
  }
`;

const M_UPDATE_REPORT = gql`
  mutation UpdateReport($id: ID!, $status: String!) {
    updateReportStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

const M_CREATE_ATM = gql`
  mutation Create($data: ATMInput!) {
    createAtm(data: $data) {
      id
    }
  }
`;

const M_UPDATE_ATM = gql`
  mutation Update($id: ID!, $data: ATMInput!) {
    updateAtm(id: $id, data: $data) {
      id
    }
  }
`;

const M_DELETE_ATM = gql`
  mutation Del($id: ID!) {
    deleteAtm(id: $id)
  }
`;

const BANK_COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f97316",
  "#eab308",
  "#a855f7",
  "#f43f5e"
];

export default function AdminDashboard() {
  const { data, refetch } = useQuery(Q_DASHBOARD);
  const [updateReport] = useMutation(M_UPDATE_REPORT, {
    onCompleted: () => refetch()
  });
  const [createAtm] = useMutation(M_CREATE_ATM, { onCompleted: () => refetch() });
  const [updateAtm] = useMutation(M_UPDATE_ATM, { onCompleted: () => refetch() });
  const [deleteAtm] = useMutation(M_DELETE_ATM, { onCompleted: () => refetch() });

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");


  const [editing, setEditing] = useState(null);
  const [detailAtmData, setDetailAtmData] = useState(null);

  const stats = data?.dashboardStats;
  const reports = data?.reports ?? [];
  const atms = data?.atms ?? [];

  const handleReportStatus = (id, status) =>
    updateReport({ variables: { id, status } });

  const handleEditAtm = (atm) => {
    setEditing({
      ...atm,
      services: (atm.services || []).join(",")
    });
  };

  const handleCreateAtm = () => {
    setEditing({
      id: null,
      name: "",
      bank: "",
      address: "",
      latitude: -0.89,
      longitude: 119.88,
      services: "TARIK_TUNAI",
      is24h: true,
      status: "AKTIF",
      cashStatus: "UNKNOWN"
    });
  };

  const handleDeleteAtm = (id) => {
    if (confirm("Yakin hapus ATM ini?")) {
      deleteAtm({ variables: { id } });
    }
  };

  const handleSaveAtm = async (atm) => {
  const payload = {
    name: atm.name,
    bank: atm.bank,
    address: atm.address,
    latitude: Number(atm.latitude),
    longitude: Number(atm.longitude),
    services: atm.services.split(",").map((s) => s.trim()),
    is24h: atm.is24h,
    status: atm.status,
    cashStatus: atm.cashStatus
  };

  try {
    if (atm.id) {
      await updateAtm({ variables: { id: atm.id, data: payload } });
      setToastMsg("Data ATM berhasil diperbarui.");
    } else {
      await createAtm({ variables: { data: payload } });
      setToastMsg("ATM baru berhasil ditambahkan.");
    }
    setEditing(null);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  } catch (err) {
    alert("Gagal menyimpan data ATM: " + err.message);
  }
};

  // ==== DATA UNTUK GRAFIK ====

  // Pie: jumlah ATM per bank
  const bankChartData = useMemo(
    () =>
      stats?.perBank?.map((b) => ({
        name: b.bank,
        value: b.count
      })) ?? [],
    [stats]
  );

  // Bar: jumlah laporan per bulan
  const monthlySummary = useMemo(() => {
    const map = new Map(); // key: "YYYY-M" => total
    reports.forEach((r) => {
      const d = new Date(r.createdAt);
      const y = d.getFullYear();
      const m = d.getMonth() + 1;
      const key = `${y}-${m}`;
      map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([key, total]) => {
        const [y, m] = key.split("-").map(Number);
        return {
          year: y,
          month: m,
          label: `${m.toString().padStart(2, "0")}/${y}`,
          total
        };
      })
      .sort((a, b) =>
        a.year === b.year ? a.month - b.month : a.year - b.year
      );
  }, [reports]);

  // Export CSV rekap bulanan
  const handleExportCSV = () => {
    if (!monthlySummary.length) {
      alert("Belum ada data laporan untuk diexport.");
      return;
    }
    const header = "tahun,bulan,jumlah_laporan\n";
    const rows = monthlySummary
      .map((r) => `${r.year},${r.month},${r.total}`)
      .join("\n");
    const csv = header + rows;

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rekap_gangguan_bulanan.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  // Detail ATM + histori laporan
  const handleDetailAtm = (atm) => {
    const relatedReports = reports
      .filter((r) => r.atm.id === atm.id)
      .sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 5);

    setDetailAtmData({ atm, reports: relatedReports });
  };

  return (
    <div className="space-y-5 text-xs">
      {/* Kartu statistik */}
      {stats && (
        <div className="grid md:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-slate-400 mb-1">Total ATM</p>
            <p className="text-2xl font-semibold">{stats.totalAtm}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-slate-400 mb-1">Aktif</p>
            <p className="text-xl text-emerald-400">{stats.aktif}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-slate-400 mb-1">Gangguan / Uang habis</p>
            <p className="text-xl text-amber-400">
              {stats.gangguan + stats.uangHabis}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-slate-400 mb-1">Total Laporan</p>
            <p className="text-xl text-sky-400">{stats.totalReport}</p>
          </div>
        </div>
      )}

      {/* Grafik */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
          <h3 className="font-semibold text-sm mb-2">Jumlah ATM per Bank</h3>
          {bankChartData.length ? (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bankChartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={70}
                    label={({ name, percent }) =>
                      `${name} (${(percent * 100).toFixed(0)}%)`
                    }
                  >
                    {bankChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={BANK_COLORS[index % BANK_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Belum ada data ATM untuk ditampilkan.
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-sm">
              Rekap Laporan Gangguan per Bulan
            </h3>
            <button
              onClick={handleExportCSV}
              className="px-3 py-1 rounded-full bg-slate-100 text-[11px] text-slate-900 hover:bg-slate-200"
            >
              Export CSV
            </button>
          </div>
          {monthlySummary.length ? (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySummary}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="label" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Belum ada laporan untuk direkap.
            </p>
          )}
        </div>
      </div>

      {/* Manajemen ATM + Laporan */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Manajemen ATM */}
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-sm">Manajemen ATM</h3>
            <button
              className="px-2 py-1 rounded-full bg-emerald-300 text-slate-900 text-[11px]"
              onClick={handleCreateAtm}
            >
              + Tambah ATM
            </button>
          </div>
          <AtmList
            atms={atms}
            onEdit={handleEditAtm}
            onDelete={handleDeleteAtm}
            onDetail={handleDetailAtm}
          />
        </div>

        {/* Laporan */}
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
          <h3 className="font-semibold text-sm mb-2">Laporan Gangguan</h3>
          <div className="max-h-72 overflow-auto space-y-2 pr-1">
            {reports.map((r) => (
              <div
                key={r.id}
                className="p-2 rounded-xl bg-slate-800/80 border border-slate-700"
              >
                <p className="font-semibold">{r.atm.name}</p>
                <p className="text-slate-300">{r.description}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {new Date(r.createdAt).toLocaleString("id-ID")} • Status:{" "}
                  <span className="font-semibold">{r.status}</span>
                </p>
                <div className="flex gap-2 mt-2">
                  {["DILAPORKAN", "DIPROSES", "SELESAI"].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleReportStatus(r.id, s)}
                      className={`px-2 py-0.5 rounded-full text-[11px] ${
                        r.status === s
                          ? "bg-emerald-300 text-slate-900"
                          : "bg-slate-700 text-slate-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {!reports.length && (
              <p className="text-xs text-slate-400">Belum ada laporan.</p>
            )}
          </div>
        </div>
      </div>

      {/* Modal edit / tambah ATM */}
      <AtmForm
        atm={editing}
        onChange={setEditing}
        onCancel={() => setEditing(null)}
        onSave={handleSaveAtm}
      />

      {/* Modal detail ATM + histori laporan */}
      <AtmDetailModal
        data={detailAtmData}
        onClose={() => setDetailAtmData(null)}
      />

      <Toast
        message={toastMsg}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
