import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";
import Toast from "./Toast.jsx";

const M_REPORT = gql`
  mutation Report($atmId: ID!, $desc: String!) {
    createReport(atmId: $atmId, description: $desc) {
      id
    }
  }
`;

export default function ReportForm({ atm }) {
  const [desc, setDesc] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [sendReport, { loading }] = useMutation(M_REPORT, {
    onCompleted: () => {
      setErrorMsg("");
      setDesc("");
      setToastMsg(
        "Laporan gangguan ATM berhasil dikirim. Terima kasih sudah membantu 🙌"
      );
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 2500);
    },
    onError: () => {
      setErrorMsg("Gagal mengirim laporan. Coba lagi sebentar lagi.");
    }
  });

  if (!atm) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc.trim()) return;
    sendReport({
      variables: { atmId: atm.id, desc }
    });
  };

  return (
    <>
      <div className="mt-4 border-t border-slate-800 pt-3">
        <p className="text-[11px] text-slate-400 mb-1">
          Ada masalah di ATM ini? Laporkan ke admin.
        </p>
        <form onSubmit={handleSubmit} className="space-y-2 text-[11px]">
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={3}
            placeholder="Contoh: Mesin tidak bisa tarik tunai, kartu tertelan, ATM offline, dsb. Sertakan nama/nomor yang bisa dihubungi (opsional)."
            className="w-full px-2 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-[11px] resize-none"
          />
          <button
            type="submit"
            disabled={loading || !desc.trim()}
            className="px-3 py-1.5 rounded-full bg-rose-400/90 text-slate-900 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-rose-300 transition"
          >
            {loading ? "Mengirim..." : "Lapor Gangguan ATM"}
          </button>
        </form>
        {errorMsg && (
          <p className="mt-1 text-[11px] text-rose-400">{errorMsg}</p>
        )}
      </div>

      <Toast
        message={toastMsg}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}
