// src/components/TransactionList.jsx (Iterasi 1 — Riwayat + Iterasi 2 — Kategori & Filter)
import { useState } from 'react';
import { formatRupiah, formatTanggal } from '../utils/format';

const FILTER_JENIS = [
  { label: 'Semua', nilai: 'Semua' },
  { label: 'Pemasukan', nilai: 'pemasukan' },
  { label: 'Pengeluaran', nilai: 'pengeluaran' },
];
const SEMUA_KATEGORI = 'Semua Kategori';

function TransactionList({ transactions, onEdit, onDelete }) {
  const [filterJenis, setFilterJenis] = useState('Semua');
  const [filterKategori, setFilterKategori] = useState(SEMUA_KATEGORI);

  const terurut = [...transactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id,
  );
  const kategoriUnik = [...new Set(transactions.map((item) => item.category))].sort((a, b) =>
    a.localeCompare(b, 'id'),
  );

  const terfilter = terurut.filter((transaksi) => {
    const cocokJenis = filterJenis === 'Semua' || transaksi.type === filterJenis;
    const cocokKategori =
      filterKategori === SEMUA_KATEGORI || transaksi.category === filterKategori;
    return cocokJenis && cocokKategori;
  });

  const filterAktif = filterJenis !== 'Semua' || filterKategori !== SEMUA_KATEGORI;
  const resetFilter = () => {
    setFilterJenis('Semua');
    setFilterKategori(SEMUA_KATEGORI);
  };

  return (
    <div>
      <div className="filter-transaksi">
        <div className="baris-filter-jenis" role="group" aria-label="Filter jenis transaksi">
          {FILTER_JENIS.map((opsi) => (
            <button
              key={opsi.nilai}
              type="button"
              className={`tombol tombol-filter ${filterJenis === opsi.nilai ? 'aktif' : ''}`}
              aria-pressed={filterJenis === opsi.nilai}
              onClick={() => setFilterJenis(opsi.nilai)}
            >
              {opsi.label}
            </button>
          ))}
        </div>
        <div className="baris-filter-kategori">
          <select
            className="select filter-kategori"
            aria-label="Filter kategori"
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
          >
            <option value={SEMUA_KATEGORI}>{SEMUA_KATEGORI}</option>
            {kategoriUnik.map((kategori) => (
              <option key={kategori} value={kategori}>
                {kategori}
              </option>
            ))}
          </select>
          {filterAktif && (
            <button
              type="button"
              className="tombol tombol-filter tombol-reset-filter"
              onClick={resetFilter}
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      <div className="daftar-info">
        <span>
          Menampilkan {terfilter.length} dari {transactions.length} transaksi
        </span>
      </div>

      {terfilter.length === 0 ? (
        <p className="kosong">
          {transactions.length === 0
            ? 'Belum ada transaksi. Tambahkan transaksi pertama Anda.'
            : 'Tidak ada transaksi yang sesuai dengan filter.'}
        </p>
      ) : (
        <ul className="daftar-transaksi">
          {terfilter.map((transaksi) => {
            const label = transaksi.note || transaksi.category;
            const pemasukan = transaksi.type === 'pemasukan';
            return (
              <li key={transaksi.id} className="item-transaksi">
                <span
                  className={`ikon-transaksi ${transaksi.type}`}
                  aria-hidden="true"
                >
                  {pemasukan ? '↓' : '↑'}
                </span>

                <div className="info-transaksi">
                  <span className="judul-transaksi">{label}</span>
                  <div className="meta-transaksi">
                    <span>{formatTanggal(transaksi.date)}</span>
                    <span className={`badge badge-${transaksi.type}`}>
                      {pemasukan ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                    <span className="badge-kategori">{transaksi.category}</span>
                  </div>
                </div>

                <span className={`nominal ${transaksi.type}`}>
                  {pemasukan ? '+' : '-'}
                  {formatRupiah(transaksi.amount)}
                </span>

                <div className="aksi-transaksi">
                  <button
                    type="button"
                    className="tombol tombol-edit"
                    aria-label={`Edit transaksi ${label}`}
                    onClick={() => onEdit(transaksi)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="tombol tombol-hapus"
                    aria-label={`Hapus transaksi ${label}`}
                    onClick={() => onDelete(transaksi.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
