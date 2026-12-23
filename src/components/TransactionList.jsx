// src/components/TransactionList.jsx (Iterasi 1 — Riwayat Transaksi)
import { formatRupiah, formatTanggal } from '../utils/format';

function TransactionList({ transactions, onEdit, onDelete }) {
  const terurut = [...transactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id,
  );

  return (
    <div>
      <div className="daftar-info">
        <span>
          Menampilkan {terurut.length} dari {transactions.length} transaksi
        </span>
      </div>

      {terurut.length === 0 ? (
        <p className="kosong">Belum ada transaksi. Tambahkan transaksi pertama Anda.</p>
      ) : (
        <ul className="daftar-transaksi">
          {terurut.map((transaksi) => {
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
