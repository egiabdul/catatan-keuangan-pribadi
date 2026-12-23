import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TransactionForm from './TransactionForm';
import { tanggalHariIni } from '../utils/format';

const transaksiEdit = {
  id: 1764720000000,
  type: 'pengeluaran',
  amount: 45000,
  category: 'Makanan',
  date: '2026-12-05',
  note: 'Makan siang',
};

describe('TransactionForm (Iterasi 1 — CRUD)', () => {
  it('menonaktifkan tombol simpan saat nominal masih kosong dan jenis default pengeluaran', () => {
    render(<TransactionForm onSave={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Pengeluaran' })).toHaveClass('aktif');
    expect(screen.getByRole('button', { name: 'Pengeluaran' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText('Tanggal')).toHaveValue(tanggalHariIni());
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeDisabled();
  });

  it('menampilkan galat dan menonaktifkan tombol saat nominal tidak valid', () => {
    render(<TransactionForm onSave={vi.fn()} />);
    const nominal = screen.getByLabelText('Nominal (Rp)');

    fireEvent.change(nominal, { target: { value: '0' } });
    expect(screen.getByRole('alert')).toHaveTextContent('Nominal harus berupa bilangan bulat lebih dari 0.');
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeDisabled();

    fireEvent.change(nominal, { target: { value: '12.5' } });
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeDisabled();

    fireEvent.change(nominal, { target: { value: '50000' } });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeEnabled();
  });

  it('menonaktifkan tombol saat tanggal kosong atau catatan lebih dari 80 karakter', () => {
    render(<TransactionForm onSave={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '25000' } });
    fireEvent.change(screen.getByLabelText('Tanggal'), { target: { value: '' } });
    expect(screen.getByText('Tanggal wajib diisi.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeDisabled();

    fireEvent.change(screen.getByLabelText('Tanggal'), { target: { value: '2026-12-20' } });
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: 'a'.repeat(81) } });
    expect(screen.getByRole('alert')).toHaveTextContent('Catatan maksimal 80 karakter (81/80).');
    expect(screen.getByRole('button', { name: 'Tambah Transaksi' })).toBeDisabled();
  });

  it('mengirim transaksi baru sesuai kontrak data lalu mengosongkan formulir', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<TransactionForm onSave={onSave} />);

    await user.click(screen.getByRole('button', { name: 'Pemasukan' }));
    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '500000' } });
    fireEvent.change(screen.getByLabelText('Tanggal'), { target: { value: '2026-12-20' } });
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: '  Gaji freelance  ' } });
    await user.click(screen.getByRole('button', { name: 'Tambah Transaksi' }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith({
      id: expect.any(Number),
      type: 'pemasukan',
      amount: 500000,
      category: 'Lainnya',
      date: '2026-12-20',
      note: 'Gaji freelance',
    });
    expect(screen.getByLabelText('Nominal (Rp)')).toHaveValue(null);
    expect(screen.getByLabelText(/Catatan/)).toHaveValue('');
    expect(screen.getByLabelText('Tanggal')).toHaveValue(tanggalHariIni());
    expect(screen.getByRole('button', { name: 'Pengeluaran' })).toHaveClass('aktif');
  });

  it('mengisi formulir dalam mode edit, mempertahankan id dan kategori, lalu memanggil onCancelEdit', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const onCancelEdit = vi.fn();
    render(
      <TransactionForm
        onSave={onSave}
        editingTransaction={transaksiEdit}
        onCancelEdit={onCancelEdit}
      />,
    );

    expect(screen.getByLabelText('Nominal (Rp)')).toHaveValue(45000);
    expect(screen.getByLabelText('Tanggal')).toHaveValue('2026-12-05');
    expect(screen.getByLabelText(/Catatan/)).toHaveValue('Makan siang');
    expect(screen.getByRole('button', { name: 'Pengeluaran' })).toHaveClass('aktif');

    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '55000' } });
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: 'Makan malam' } });
    await user.click(screen.getByRole('button', { name: 'Simpan Perubahan' }));

    expect(onSave).toHaveBeenCalledWith({
      id: 1764720000000,
      type: 'pengeluaran',
      amount: 55000,
      category: 'Makanan',
      date: '2026-12-05',
      note: 'Makan malam',
    });

    await user.click(screen.getByRole('button', { name: 'Batal Edit' }));
    expect(onCancelEdit).toHaveBeenCalledTimes(1);
  });
});
