import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DashboardKeuangan from './DashboardKeuangan';

const dataCampuran = [
  { id: 1, type: 'pemasukan', amount: 1000000, category: 'Gaji', date: '2026-12-01', note: 'Gaji' },
  { id: 2, type: 'pemasukan', amount: 500000, category: 'Bonus', date: '2026-12-02', note: 'Bonus' },
  { id: 3, type: 'pengeluaran', amount: 300000, category: 'Belanja', date: '2026-12-03', note: 'Belanja' },
  { id: 4, type: 'pengeluaran', amount: 200000, category: 'Makanan', date: '2026-12-04', note: 'Makan' },
];

describe('DashboardKeuangan (Iterasi 3)', () => {
  it('menghitung total pemasukan, pengeluaran, saldo, dan rasio dari seluruh transaksi', () => {
    render(<DashboardKeuangan transactions={dataCampuran} />);
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });

    expect(within(ringkasan).getByText('Total Pemasukan')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Total Pengeluaran')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Saldo Bersih')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 1.500.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 500.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 1.000.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('4 transaksi tercatat')).toBeInTheDocument();
    expect(within(ringkasan).getByText('2 transaksi pemasukan')).toBeInTheDocument();
    expect(within(ringkasan).getByText('2 transaksi pengeluaran')).toBeInTheDocument();

    const kartuSaldo = within(ringkasan).getByText('Saldo Bersih').closest('article');
    expect(kartuSaldo).toHaveClass('kartu-ringkasan', 'kartu-saldo', 'saldo-positif');
    expect(kartuSaldo).not.toHaveClass('saldo-negatif');

    const bilah = within(ringkasan).getByRole('progressbar', {
      name: 'Rasio pengeluaran terhadap pemasukan',
    });
    expect(bilah).toHaveAttribute('aria-valuenow', '33');
    expect(within(ringkasan).getByText('33% dari pemasukan')).toBeInTheDocument();
    expect(kartuSaldo.querySelector('.rasio-isi')).toHaveStyle({ width: '33%' });
  });

  it('menandai saldo negatif dan membatasi rasio maksimal 100%', () => {
    render(
      <DashboardKeuangan
        transactions={[
          { id: 1, type: 'pemasukan', amount: 100000, category: 'Gaji', date: '2026-12-01', note: 'Gaji' },
          { id: 2, type: 'pengeluaran', amount: 250000, category: 'Tagihan', date: '2026-12-02', note: 'Tagihan' },
        ]}
      />,
    );
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    const kartuSaldo = within(ringkasan).getByText('Saldo Bersih').closest('article');

    expect(within(ringkasan).getByText('-Rp 150.000')).toBeInTheDocument();
    expect(kartuSaldo).toHaveClass('kartu-saldo', 'saldo-negatif');
    expect(kartuSaldo).not.toHaveClass('saldo-positif');
    expect(
      within(ringkasan).getByRole('progressbar', { name: 'Rasio pengeluaran terhadap pemasukan' }),
    ).toHaveAttribute('aria-valuenow', '100');
    expect(kartuSaldo.querySelector('.rasio-isi')).toHaveStyle({ width: '100%' });
  });

  it('menampilkan nol dan pesan kosong saat belum ada transaksi', () => {
    render(<DashboardKeuangan transactions={[]} />);
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    const kartuSaldo = within(ringkasan).getByText('Saldo Bersih').closest('article');

    expect(within(ringkasan).getByText('Belum ada data untuk diringkas.')).toBeInTheDocument();
    expect(within(ringkasan).getAllByText('Rp 0')).toHaveLength(3);
    expect(within(ringkasan).getByText('0 transaksi pemasukan')).toBeInTheDocument();
    expect(within(ringkasan).getByText('0 transaksi pengeluaran')).toBeInTheDocument();
    expect(within(ringkasan).getByText('0% dari pemasukan')).toBeInTheDocument();
    expect(kartuSaldo).toHaveClass('saldo-positif');
    expect(kartuSaldo.querySelector('.rasio-isi')).toHaveStyle({ width: '0%' });
  });

  it('mengatur rasio 100% saat pemasukan nol tetapi ada pengeluaran', () => {
    render(
      <DashboardKeuangan
        transactions={[
          { id: 1, type: 'pengeluaran', amount: 50000, category: 'Makanan', date: '2026-12-02', note: 'Makan' },
        ]}
      />,
    );
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    expect(within(ringkasan).getAllByText('Rp 0')).toHaveLength(1);
    expect(within(ringkasan).getByText('-Rp 50.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('100% dari pemasukan')).toBeInTheDocument();
    expect(within(ringkasan).getByText('1 transaksi tercatat')).toBeInTheDocument();
  });
});
