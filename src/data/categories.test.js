import { describe, expect, it } from 'vitest';
import {
  KATEGORI,
  KATEGORI_DEFAULT,
  kategoriUntukJenis,
  kategoriValid,
  normalisasiKategori,
} from './categories';

describe('data/categories', () => {
  it('memiliki daftar kategori valid sesuai PRD', () => {
    expect(KATEGORI.pemasukan).toEqual(['Gaji', 'Bonus', 'Investasi', 'Lainnya']);
    expect(KATEGORI.pengeluaran).toEqual([
      'Makanan',
      'Transportasi',
      'Belanja',
      'Tagihan',
      'Hiburan',
      'Pendidikan',
      'Kesehatan',
      'Lainnya',
    ]);
  });

  it('mengembalikan kategori sesuai jenis dan memvalidasi kategori', () => {
    expect(kategoriUntukJenis('pemasukan')).toEqual(KATEGORI.pemasukan);
    expect(kategoriUntukJenis('pengeluaran')).toEqual(KATEGORI.pengeluaran);
    expect(kategoriValid('pemasukan', 'Bonus')).toBe(true);
    expect(kategoriValid('pemasukan', 'Makanan')).toBe(false);
    expect(kategoriValid('pengeluaran', 'Makanan')).toBe(true);
  });

  it('menormalkan kategori tidak valid ke Lainnya', () => {
    expect(normalisasiKategori('pemasukan', 'Makanan')).toBe(KATEGORI_DEFAULT);
    expect(normalisasiKategori('pengeluaran', 'Gaji')).toBe(KATEGORI_DEFAULT);
    expect(normalisasiKategori('pengeluaran', 'Belanja')).toBe('Belanja');
  });
});
