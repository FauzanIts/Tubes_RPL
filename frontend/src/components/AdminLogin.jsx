import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";

const M_LOGIN = gql`
  mutation Login($u: String!, $p: String!) {
    adminLogin(username: $u, password: $p) {
      token
      username
    }
  }
`;

export default function AdminLogin({ onLoggedIn }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [login, { loading, error }] = useMutation(M_LOGIN);

  const handle = async (e) => {
    e.preventDefault();
    const { data } = await login({ variables: { u, p } });
    localStorage.setItem("atm_admin_token", data.adminLogin.token);
    onLoggedIn();
  };

  return (
    <div className="max-w-sm mx-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-5 mt-6">
      <h3 className="font-semibold text-sm mb-3">Login Admin</h3>
      <form onSubmit={handle} className="space-y-3 text-xs">
        <div>
          <label className="block mb-1 text-slate-300">Username</label>
          <input
            value={u}
            onChange={(e) => setU(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
          />
        </div>
        <div>
          <label className="block mb-1 text-slate-300">Password</label>
          <input
            type="password"
            value={p}
            onChange={(e) => setP(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700"
          />
        </div>
        {error && (
          <p className="text-[11px] text-rose-400">
            Login gagal: {error.message}
          </p>
        )}
        <button
          disabled={loading}
          className="w-full mt-1 px-3 py-2 rounded-md bg-emerald-300 text-slate-900 text-xs font-semibold hover:bg-emerald-400 transition"
        >
          {loading ? "Masuk..." : "Masuk sebagai Admin"}
        </button>
      </form>
    </div>
  );
}
