import React, { useState } from "react";
import { gql, useQuery } from "@apollo/client";

import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import MapPage from "./components/MapPage.jsx";
import NearestSearch from "./components/NearestSearch.jsx";
import AdminLogin from "./components/AdminLogin.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";

const Q_ATMS = gql`
  query {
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

export default function App() {
  const [current, setCurrent] = useState("home");
  const [isAdmin, setIsAdmin] = useState(
    Boolean(localStorage.getItem("atm_admin_token"))
  );

  const { data } = useQuery(Q_ATMS);
  const atms = data?.atms ?? [];

  const handleLogout = () => {
    localStorage.removeItem("atm_admin_token");
    setIsAdmin(false);
    setCurrent("home");
  };

  let content = null;

  if (current === "map") {
  content = <MapPage atms={atms} />;
  } else if (current === "near") {
    content = (
      <>
        <h2 className="text-lg font-semibold mb-3">
          Pencarian Lokasi ATM Terdekat
        </h2>
        <NearestSearch />
      </>
    );
  } else if (current === "admin-login") {
    content = (
      <AdminLogin
        onLoggedIn={() => {
          setIsAdmin(true);
          setCurrent("admin-dashboard");
        }}
      />
    );
  } else if (current === "admin-dashboard") {
    content = isAdmin ? (
      <>
        <h2 className="text-lg font-semibold mb-3">Dashboard Admin</h2>
        <AdminDashboard />
      </>
    ) : (
      <p className="text-sm text-slate-300 mt-6">
        Kamu belum login sebagai admin. Silakan buka tab{" "}
        <span className="font-semibold">Login Admin</span> dulu.
      </p>
    );
  } else {
    content = <Home atms={atms} />;
  }

  return (
    <Layout
      current={current}
      setCurrent={setCurrent}
      isAdmin={isAdmin}
      onLogout={handleLogout}
    >
      {content}
    </Layout>
  );
}
