import { describe, expect, it } from 'vitest';
import { formatRupiah, formatTanggal, tanggalHariIni } from './format';

describe('utils/format', () => {
  it('memformat angka menjadi Rupiah tanpa desimal', () => {
    expect(formatRupiah(25000)).toBe('Rp 25.000');
    expect(formatRupiah(8500000)).toBe('Rp 8.500.000');
    expect(formatRupiah(0)).toBe('Rp 0');
  });

  it('memformat tanggal ISO menjadi tanggal Indonesia', () => {
    expect(formatTanggal('2026-12-23')).toBe('23 Des 2026');
    expect(formatTanggal('2026-01-01')).toBe('1 Jan 2026');
    expect(formatTanggal('bukan-tanggal')).toBe('bukan-tanggal');
    expect(formatTanggal('')).toBe('-');
  });

  it('menghasilkan tanggal lokal hari ini dengan format YYYY-MM-DD', () => {
    expect(tanggalHariIni()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
