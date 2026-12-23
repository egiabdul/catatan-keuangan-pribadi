# Catatan Keuangan Pribadi

Aplikasi dashboard keuangan pribadi berbasis **React + Vite (JavaScript/JSX)** yang dibangun dari nol dengan alur *Spec-Driven Vibe Coding*: `PRD.md` dan `RULES.md` ditulis lebih dulu, lalu fitur diimplementasikan melalui tiga Pull Request dari feature branch berbeda.

## Fitur
- CRUD transaksi pemasukan dan pengeluaran (tambah, edit, hapus).
- Kategori transaksi yang menyesuaikan jenis pemasukan/pengeluaran.
- Tanggal transaksi dan catatan singkat.
- Riwayat transaksi terurut dari yang terbaru.
- Filter riwayat berdasarkan jenis dan kategori (bekerja bersamaan) serta reset filter.
- Ringkasan dashboard: total pemasukan, total pengeluaran, saldo bersih, dan rasio pengeluaran.
- Penyimpanan otomatis di `localStorage` dengan kunci `catatan-keuangan-pribadi-transactions`.
- Desain dashboard modern dan responsif untuk desktop maupun ponsel.

## Menjalankan Proyek
```bash
npm install
npm run dev      # server pengembangan
npm test         # pengujian Vitest + React Testing Library
npm run lint     # oxlint
npm run build    # build produksi ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur Proyek
```
catatan-keuangan-pribadi/
├── PRD.md                     # Product Requirements Document (kontrak lengkap)
├── RULES.md                   # Pagar pembatas teknis
├── index.html
├── public/favicon.svg
├── src/
│   ├── App.jsx                # State transaksi, editing, localStorage
│   ├── App.css                # Seluruh gaya dashboard (tanpa library eksternal)
│   ├── main.jsx
│   ├── index.css              # Dikosongkan
│   ├── components/
│   │   ├── DashboardKeuangan.jsx
│   │   ├── TransactionForm.jsx
│   │   └── TransactionList.jsx
│   ├── data/
│   │   ├── categories.js
│   │   └── sampleTransactions.js
│   ├── utils/format.js
│   └── test/setup.js
└── vite.config.js
```

## Kontrak Data
```json
{
  "id": 1734230000000,
  "type": "pengeluaran",
  "amount": 25000,
  "category": "Makanan",
  "date": "2026-12-23",
  "note": "Makan siang"
}
```

## Alur Pull Request
1. `fitur/crud-transaksi` — formulir, riwayat, CRUD, dan penyimpanan localStorage.
2. `fitur/kategori-filter` — kategori dinamis dan filter transaksi.
3. `fitur/dashboard-keuangan` — ringkasan pemasukan, pengeluaran, saldo, dan rasio.

## Tautan
- Repository: https://github.com/egiabdul/catatan-keuangan-pribadi
- Production: _diisi setelah deployment Vercel_
