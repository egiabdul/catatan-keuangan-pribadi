// src/App.jsx (Iterasi 1–3 — State transaksi, CRUD, localStorage, dan Dashboard)
import { useEffect, useState } from 'react';
import './App.css';
import DashboardKeuangan from './components/DashboardKeuangan';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { SAMPLE_TRANSACTIONS } from './data/sampleTransactions';

const STORAGE_KEY = 'catatan-keuangan-pribadi-transactions';

function muatTransaksi() {
  const tersimpan = localStorage.getItem(STORAGE_KEY);
  if (!tersimpan) return SAMPLE_TRANSACTIONS;
  try {
    const hasil = JSON.parse(tersimpan);
    return Array.isArray(hasil) ? hasil : SAMPLE_TRANSACTIONS;
  } catch {
    return SAMPLE_TRANSACTIONS;
  }
}

function App() {
  const [transactions, setTransactions] = useState(muatTransaksi);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleSave = (transaksi) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === transaksi.id ? transaksi : item)),
      );
      setEditingTransaction(null);
      return;
    }
    setTransactions((prev) => [transaksi, ...prev]);
  };

  const handleEdit = (transaksi) => {
    setEditingTransaction(transaksi);
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    setEditingTransaction((prev) => (prev && prev.id === id ? null : prev));
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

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

      <DashboardKeuangan transactions={transactions} />

      <main className="grid-utama">
        <section className="kartu kartu-form" aria-labelledby="judul-form">
          <div className="kartu-header">
            <div>
              <h2 id="judul-form">
                {editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
              </h2>
              <p className="keterangan">
                {editingTransaction
                  ? 'Perbarui data transaksi lalu simpan perubahan.'
                  : 'Isi detail transaksi pemasukan atau pengeluaran Anda.'}
              </p>
            </div>
          </div>
          <TransactionForm
            key={editingTransaction ? `edit-${editingTransaction.id}` : 'baru'}
            onSave={handleSave}
            editingTransaction={editingTransaction}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        <section className="kartu kartu-riwayat" aria-labelledby="judul-riwayat">
          <div className="kartu-header">
            <div>
              <h2 id="judul-riwayat">Riwayat Transaksi</h2>
              <p className="keterangan">Seluruh pemasukan dan pengeluaran yang tercatat.</p>
            </div>
          </div>
          <TransactionList
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <footer className="footer-app">
        Data tersimpan otomatis di browser Anda — Catatan Keuangan Pribadi. Dikelola lewat GitHub (remote).
      </footer>
    </div>
  );
}

export default App;
