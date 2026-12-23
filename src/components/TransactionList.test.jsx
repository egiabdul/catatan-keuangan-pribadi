import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TransactionList from './TransactionList';

const daftarContoh = [
  { id: 1, type: 'pemasukan', amount: 8500000, category: 'Gaji', date: '2026-12-01', note: 'Gaji bulanan' },
  { id: 2, type: 'pengeluaran', amount: 45000, category: 'Makanan', date: '2026-12-05', note: 'Makan siang' },
  { id: 3, type: 'pengeluaran', amount: 5000, category: 'Transportasi', date: '2026-12-05', note: 'Parkir' },
  { id: 4, type: 'pengeluaran', amount: 15000, category: 'Kesehatan', date: '2026-12-09', note: '' },
];

describe('TransactionList (Iterasi 1 — Riwayat Transaksi)', () => {
  it('menampilkan pesan kosong saat belum ada transaksi', () => {
    render(<TransactionList transactions={[]} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Belum ada transaksi. Tambahkan transaksi pertama Anda.')).toHaveClass('kosong');
    expect(screen.getByText('Menampilkan 0 dari 0 transaksi')).toBeInTheDocument();
  });

  it('mengurutkan transaksi dari tanggal terbaru lalu id terbesar dan menampilkan formatnya', () => {
    render(
      <TransactionList transactions={daftarContoh} onEdit={vi.fn()} onDelete={vi.fn()} />,
    );

    const item = screen.getAllByRole('listitem');
    expect(item).toHaveLength(4);
    expect(within(item[0]).getByText('Kesehatan', { selector: '.judul-transaksi' })).toBeInTheDocument();
    expect(within(item[1]).getByText('Parkir')).toBeInTheDocument();
    expect(within(item[2]).getByText('Makan siang')).toBeInTheDocument();
    expect(within(item[3]).getByText('Gaji bulanan')).toBeInTheDocument();

    expect(within(item[0]).getByText('9 Des 2026')).toBeInTheDocument();
    expect(within(item[0]).getByText('-Rp 15.000')).toHaveClass('nominal', 'pengeluaran');
    expect(within(item[3]).getByText('+Rp 8.500.000')).toHaveClass('nominal', 'pemasukan');
    expect(within(item[2]).getByText('Pengeluaran')).toHaveClass('badge', 'badge-pengeluaran');
    expect(within(item[3]).getByText('Pemasukan')).toHaveClass('badge', 'badge-pemasukan');
    expect(within(item[2]).getByText('Makanan')).toHaveClass('badge-kategori');
    expect(screen.getByText('Menampilkan 4 dari 4 transaksi')).toBeInTheDocument();
  });

  it('memanggil onEdit dengan objek transaksi dan onDelete dengan id', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    render(
      <TransactionList transactions={daftarContoh} onEdit={onEdit} onDelete={onDelete} />,
    );

    await user.click(screen.getByRole('button', { name: 'Edit transaksi Makan siang' }));
    expect(onEdit).toHaveBeenCalledWith(daftarContoh[1]);

    await user.click(screen.getByRole('button', { name: 'Hapus transaksi Makan siang' }));
    expect(onDelete).toHaveBeenCalledWith(2);
  });
});
