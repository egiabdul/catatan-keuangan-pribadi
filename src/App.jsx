// src/App.jsx (Fondasi — kerangka dashboard)
import './App.css';

function App() {
  return (
    <div className="wadah">
      <header className="header-app">
        <div>
          <span className="eyebrow">Dashboard Keuangan</span>
          <h1>Catatan Keuangan Pribadi</h1>
          <p>
            Catat pemasukan dan pengeluaran, kelola kategori, dan pantau saldo Anda dalam satu
            tempat.
          </p>
        </div>
        <span className="header-chip">Tersimpan otomatis di browser</span>
      </header>
      <main className="kartu kartu-kosong">
        <h2>Fondasi Proyek Siap</h2>
        <p>
          Spesifikasi lengkap tersedia di PRD.md dan RULES.md. Fitur CRUD transaksi, kategori
          &amp; filter, serta dashboard keuangan ditambahkan bertahap melalui Pull Request.
        </p>
      </main>
      <footer className="footer-app">Catatan Keuangan Pribadi — React + Vite</footer>
    </div>
  );
}

export default App;
