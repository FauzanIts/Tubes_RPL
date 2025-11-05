// backend/prisma/seed.js
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const atms = [
  { name: "ATM Bank BNI Universitas Tadulako, Dalam Untad", bank: "BNI", lat: -0.835722, lng: 119.895470, address: "Universitas Tadulako, Dalam Kampus" },
  { name: "ATM Center Universitas Tadulako, Jl.Universitas Tadulako", bank: "CAMPUS", lat: -0.836041, lng: 119.890432, address: "Jl. Universitas Tadulako" },
  { name: "ATM Bank BCA Jl.Trans Sulawesi", bank: "BCA", lat: -0.839776, lng: 119.883466, address: "Jl. Trans Sulawesi" },
  { name: "ATM Bank BSI Tondo", bank: "BSI", lat: -0.846560, lng: 119.882650, address: "Tondo" },
  { name: "ATM Bank BTN Tondo samping Mouza", bank: "BTN", lat: -0.848792, lng: 119.882480, address: "Tondo, samping Mouza" },
  { name: "ATM Bank BRI Unit Tadulako Tondo", bank: "BRI", lat: -0.855987, lng: 119.884181, address: "Tadulako Tondo" },
  { name: "ATM Bank BNI, BRI Tondo Depan RS Undata", bank: "BNI/BRI", lat: -0.858114, lng: 119.883452, address: "Depan RS Undata, Tondo" },
  { name: "ATM Center Pertamina Tondo", bank: "MULTI", lat: -0.860875, lng: 119.880934, address: "Pertamina Tondo" },
  { name: "ATM Bank BRI Pura, Hutan Kota", bank: "BRI", lat: -0.871238, lng: 119.883545, address: "Pura, Hutan Kota" },
  { name: "ATM Bank BRI Tombolotutu", bank: "BRI", lat: -0.887519, lng: 119.885045, address: "Tombolotutu" },
  { name: "ATM Bank BRI Hotel Paramasu, Jl. Domba", bank: "BRI", lat: -0.878954, lng: 119.876056, address: "Hotel Paramasu, Jl. Domba" },
  { name: "ATM Bank Mandiri, Jl. Samratulangi", bank: "MANDIRI", lat: -0.885663, lng: 119.871255, address: "Jl. Samratulangi" },
  { name: "ATM Bank BRI, Kantor Gubernur, Jl. Sam Ratulangi", bank: "BRI", lat: -0.890014, lng: 119.870886, address: "Kantor Gubernur, Jl. Sam Ratulangi" },
  { name: "ATM Bank BTN KC, Jl. Sudirman", bank: "BTN", lat: -0.892516, lng: 119.869933, address: "KC BTN, Jl. Sudirman" },
  { name: "ATM Bank BRI-KCP Sudirman Palu", bank: "BRI", lat: -0.892926, lng: 119.869717, address: "KCP Sudirman, Palu" },
  { name: "ATM Bank Mandiri, Jl. Sultan Hassanuddin", bank: "MANDIRI", lat: -0.897267, lng: 119.870188, address: "Jl. Sultan Hassanuddin" },
  { name: "ATM Bank BNI KC Palu", bank: "BNI", lat: -0.896359, lng: 119.868836, address: "KC BNI, Palu" },
  { name: "ATM Bank BRI, Jl. KH Ahmad Dahlan", bank: "BRI", lat: -0.896710, lng: 119.870783, address: "Jl. KH Ahmad Dahlan" },
  { name: "ATM Bank BNI Kompleks Telkom, Jl. Juanda", bank: "BNI", lat: -0.896968, lng: 119.880147, address: "Kompleks Telkom, Jl. Juanda" },
  { name: "ATM Bank BCA 4U, Jl. Balai Kota Sel.", bank: "BCA", lat: -0.900793, lng: 119.890438, address: "Jl. Balai Kota Selatan" },
  { name: "ATM Center Wali Kota, Jl. Balai Kota Sel.", bank: "MULTI", lat: -0.900644, lng: 119.890263, address: "Kantor Wali Kota, Jl. Balai Kota Selatan" },
  { name: "ATM Bank BRI, depan Polda, Jl. Soekarno Hatta", bank: "BRI", lat: -0.855365, lng: 119.891650, address: "Depan Polda, Jl. Soekarno Hatta" },
  { name: "ATM Center SPBU Soekarno Hatta", bank: "MULTI", lat: -0.847902, lng: 119.891571, address: "SPBU Soekarno Hatta" },
  { name: "ATM Bank BNI, Jl. Dewi Sartika", bank: "BNI", lat: -0.921309, lng: 119.894099, address: "Jl. Dewi Sartika" },
  { name: "ATM Bank BTN, Jl. Dewi Sartika", bank: "BTN", lat: -0.922270, lng: 119.894032, address: "Jl. Dewi Sartika" },
  { name: "ATM Bank BRI, Jl. Dewi Sartika", bank: "BRI", lat: -0.922947, lng: 119.894730, address: "Jl. Dewi Sartika" },
  { name: "ATM BRI, BTN, MANDIRI, BNI, SPBU Sisingamangaraja", bank: "MULTI", lat: -0.893260, lng: 119.885975, address: "SPBU Sisingamangaraja" },
  { name: "ATM Bank BSI, KCP Paluta", bank: "BSI", lat: -0.905975, lng: 119.888905, address: "KCP Paluta" },
  { name: "ATM Bank BRI - KPP Palu", bank: "BRI", lat: -0.898955, lng: 119.887497, address: "KPP Palu" }
];

async function main() {
  console.log("Seeding ATM...");
  for (const a of atms) {
    await prisma.aTM.create({
      data: {
        name: a.name,
        bank: a.bank,
        address: a.address,
        latitude: a.lat,
        longitude: a.lng,
        services: "TARIK_TUNAI",
        is24h: true,
        status: "AKTIF",
        cashStatus: "UNKNOWN"
      }
    });
  }
  console.log("Done.");
}

main().finally(async () => {
  await prisma.$disconnect();
});
