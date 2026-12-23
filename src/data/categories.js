// src/data/categories.js — daftar kategori valid per jenis transaksi
export const KATEGORI = {
  pemasukan: ['Gaji', 'Bonus', 'Investasi', 'Lainnya'],
  pengeluaran: [
    'Makanan',
    'Transportasi',
    'Belanja',
    'Tagihan',
    'Hiburan',
    'Pendidikan',
    'Kesehatan',
    'Lainnya',
  ],
};

export const KATEGORI_DEFAULT = 'Lainnya';

export function kategoriUntukJenis(type) {
  return KATEGORI[type] ?? [KATEGORI_DEFAULT];
}

export function kategoriValid(type, category) {
  return kategoriUntukJenis(type).includes(category);
}

export function normalisasiKategori(type, category) {
  return kategoriValid(type, category) ? category : KATEGORI_DEFAULT;
}
