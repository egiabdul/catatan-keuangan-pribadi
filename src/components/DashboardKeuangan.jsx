// src/components/DashboardKeuangan.jsx (Iterasi 3 — Ringkasan & Dashboard Keuangan)
import { formatRupiah } from '../utils/format';

function DashboardKeuangan({ transactions }) {
  const transaksiPemasukan = transactions.filter((item) => item.type === 'pemasukan');
  const transaksiPengeluaran = transactions.filter((item) => item.type === 'pengeluaran');
  const totalPemasukan = transaksiPemasukan.reduce((jumlah, item) => jumlah + item.amount, 0);
  const totalPengeluaran = transaksiPengeluaran.reduce((jumlah, item) => jumlah + item.amount, 0);
  const saldo = totalPemasukan - totalPengeluaran;
  const jumlahTransaksi = transactions.length;
  const saldoPositif = saldo >= 0;

  let rasio = 0;
  if (totalPemasukan > 0) {
    rasio = Math.min(100, Math.round((totalPengeluaran / totalPemasukan) * 100));
  } else if (totalPengeluaran > 0) {
    rasio = 100;
  }

  return (
    <section className="dashboard-keuangan" aria-label="Ringkasan keuangan">
      <div className="dashboard-grid">
        <article
          className={`kartu-ringkasan kartu-saldo ${saldoPositif ? 'saldo-positif' : 'saldo-negatif'}`}
        >
          <div className="ringkasan-label">Saldo Bersih</div>
          <div className="ringkasan-nilai">{formatRupiah(saldo)}</div>
          <p className="ringkasan-catatan">
            {jumlahTransaksi > 0
              ? `${jumlahTransaksi} transaksi tercatat`
              : 'Belum ada data untuk diringkas.'}
          </p>
          <div className="rasio-wrap">
            <div className="rasio-header">
              <span>Rasio pengeluaran</span>
              <span>{rasio}% dari pemasukan</span>
            </div>
            <div
              className="rasio-bar"
              role="progressbar"
              aria-label="Rasio pengeluaran terhadap pemasukan"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={rasio}
            >
              <div className="rasio-isi" style={{ width: `${rasio}%` }} />
            </div>
          </div>
        </article>

        <article className="kartu-ringkasan kartu-pemasukan">
          <div className="ringkasan-ikon pemasukan" aria-hidden="true">
            ↓
          </div>
          <div>
            <div className="ringkasan-label">Total Pemasukan</div>
            <div className="ringkasan-nilai pemasukan">{formatRupiah(totalPemasukan)}</div>
            <p className="ringkasan-catatan">
              {transaksiPemasukan.length} transaksi pemasukan
            </p>
          </div>
        </article>

        <article className="kartu-ringkasan kartu-pengeluaran">
          <div className="ringkasan-ikon pengeluaran" aria-hidden="true">
            ↑
          </div>
          <div>
            <div className="ringkasan-label">Total Pengeluaran</div>
            <div className="ringkasan-nilai pengeluaran">{formatRupiah(totalPengeluaran)}</div>
            <p className="ringkasan-catatan">
              {transaksiPengeluaran.length} transaksi pengeluaran
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default DashboardKeuangan;
