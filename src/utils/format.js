// src/utils/format.js — fungsi bantu format Rupiah dan tanggal Indonesia
const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(nilai)
    .replace(/\u00a0/g, ' ');
}

export function formatTanggal(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '-';
  const [tahun, bulan, hari] = iso.split('-').map(Number);
  if (bulan < 1 || bulan > 12 || hari < 1 || hari > 31) return iso;
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

export function tanggalHariIni() {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
  const hari = String(sekarang.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${hari}`;
}
