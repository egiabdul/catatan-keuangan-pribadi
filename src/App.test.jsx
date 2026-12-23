import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

const STORAGE_KEY = 'catatan-keuangan-pribadi-transactions';

describe('App (Iterasi 1 — CRUD Transaksi & localStorage)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('memuat data contoh saat localStorage kosong dan menyimpannya otomatis', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Catatan Keuangan Pribadi' })).toBeInTheDocument();
    expect(screen.getByText('Menampilkan 4 dari 4 transaksi')).toBeInTheDocument();
    expect(screen.getByText('Bonus proyek')).toBeInTheDocument();
    expect(screen.getByText('Gaji bulan Desember')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toHaveLength(4);

    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    expect(within(ringkasan).getByText('Rp 9.250.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 165.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 9.085.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('4 transaksi tercatat')).toBeInTheDocument();
  });

  it('memperbarui ringkasan dashboard otomatis setelah tambah, edit, dan hapus transaksi', async () => {
    const user = userEvent.setup();
    render(<App />);
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });

    const grupJenis = screen.getByRole('group', { name: 'Jenis transaksi' });
    await user.click(within(grupJenis).getByRole('button', { name: 'Pemasukan' }));
    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '300000' } });
    await user.selectOptions(screen.getByLabelText('Kategori'), 'Bonus');
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: 'Proyek tambahan' } });
    await user.click(screen.getByRole('button', { name: 'Tambah Transaksi' }));

    expect(within(ringkasan).getByText('Rp 9.550.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 165.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 9.385.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('5 transaksi tercatat')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Edit transaksi Makan siang' }));
    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '55000' } });
    await user.click(screen.getByRole('button', { name: 'Simpan Perubahan' }));

    expect(within(ringkasan).getByText('Rp 9.550.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 175.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 9.375.000')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Hapus transaksi Bonus proyek' }));

    expect(within(ringkasan).getByText('Rp 8.800.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 175.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('Rp 8.625.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('4 transaksi tercatat')).toBeInTheDocument();
  });

  it('memuat transaksi dari localStorage dan menghormati array kosong', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { id: 99, type: 'pemasukan', amount: 100000, category: 'Lainnya', date: '2026-12-02', note: 'Dari penyimpanan' },
      ]),
    );
    const { unmount } = render(<App />);
    expect(screen.getByText('Dari penyimpanan')).toBeInTheDocument();
    expect(screen.getByText('Menampilkan 1 dari 1 transaksi')).toBeInTheDocument();
    unmount();

    localStorage.setItem(STORAGE_KEY, '[]');
    render(<App />);
    expect(screen.getByText('Belum ada transaksi. Tambahkan transaksi pertama Anda.')).toBeInTheDocument();
    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    expect(within(ringkasan).getByText('Belum ada data untuk diringkas.')).toBeInTheDocument();
  });

  it('kembali ke data contoh saat isi localStorage rusak atau bukan array', () => {
    localStorage.setItem(STORAGE_KEY, '{rusak');
    const { unmount } = render(<App />);
    expect(screen.getByText('Menampilkan 4 dari 4 transaksi')).toBeInTheDocument();
    unmount();

    localStorage.setItem(STORAGE_KEY, '{"bukan":"array"}');
    render(<App />);
    expect(screen.getByText('Menampilkan 4 dari 4 transaksi')).toBeInTheDocument();
  });

  it('menambah transaksi baru, menampilkannya di riwayat, dan menyimpannya ke localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const grupJenis = screen.getByRole('group', { name: 'Jenis transaksi' });
    await user.click(within(grupJenis).getByRole('button', { name: 'Pemasukan' }));
    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '300000' } });
    await user.selectOptions(screen.getByLabelText('Kategori'), 'Bonus');
    fireEvent.change(screen.getByLabelText('Tanggal'), { target: { value: '2026-12-20' } });
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: 'Freelance desain' } });
    await user.click(screen.getByRole('button', { name: 'Tambah Transaksi' }));

    expect(screen.getByText('Freelance desain')).toBeInTheDocument();
    expect(screen.getByText('Menampilkan 5 dari 5 transaksi')).toBeInTheDocument();

    const tersimpan = JSON.parse(localStorage.getItem(STORAGE_KEY));
    expect(tersimpan).toHaveLength(5);
    const baru = tersimpan.find((item) => item.note === 'Freelance desain');
    expect(baru).toMatchObject({
      type: 'pemasukan',
      amount: 300000,
      category: 'Bonus',
      date: '2026-12-20',
      note: 'Freelance desain',
    });
    expect(Object.keys(baru).sort()).toEqual(['amount', 'category', 'date', 'id', 'note', 'type']);
  });

  it('menerapkan filter jenis dan kategori pada transaksi yang dikelola App', async () => {
    const user = userEvent.setup();
    render(<App />);

    const grupFilter = screen.getByRole('group', { name: 'Filter jenis transaksi' });
    await user.click(within(grupFilter).getByRole('button', { name: 'Pemasukan' }));
    expect(screen.getByText('Gaji bulan Desember')).toBeInTheDocument();
    expect(screen.getByText('Bonus proyek')).toBeInTheDocument();
    expect(screen.queryByText('Makan siang')).not.toBeInTheDocument();
    expect(screen.getByText('Menampilkan 2 dari 4 transaksi')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Filter kategori'), 'Bonus');
    expect(screen.getByText('Bonus proyek')).toBeInTheDocument();
    expect(screen.queryByText('Gaji bulan Desember')).not.toBeInTheDocument();
    expect(screen.getByText('Menampilkan 1 dari 4 transaksi')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Filter kategori'), 'Makanan');
    expect(screen.getByText('Tidak ada transaksi yang sesuai dengan filter.')).toBeInTheDocument();
    expect(screen.getByText('Menampilkan 0 dari 4 transaksi')).toBeInTheDocument();

    const ringkasan = screen.getByRole('region', { name: 'Ringkasan keuangan' });
    expect(within(ringkasan).getByText('Rp 9.250.000')).toBeInTheDocument();
    expect(within(ringkasan).getByText('4 transaksi tercatat')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset Filter' }));
    expect(screen.getByText('Menampilkan 4 dari 4 transaksi')).toBeInTheDocument();
    expect(screen.getByText('Makan siang')).toBeInTheDocument();
  });

  it('mengedit transaksi lewat tombol Edit tanpa mengubah id dan menyimpannya', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Edit transaksi Makan siang' }));
    expect(screen.getByRole('heading', { name: 'Edit Transaksi' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nominal (Rp)')).toHaveValue(45000);

    fireEvent.change(screen.getByLabelText('Nominal (Rp)'), { target: { value: '55000' } });
    fireEvent.change(screen.getByLabelText(/Catatan/), { target: { value: 'Makan malam' } });
    await user.click(screen.getByRole('button', { name: 'Simpan Perubahan' }));

    expect(screen.getByRole('heading', { name: 'Tambah Transaksi' })).toBeInTheDocument();
    expect(screen.getByText('Makan malam')).toBeInTheDocument();
    expect(screen.queryByText('Makan siang')).not.toBeInTheDocument();

    const tersimpan = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const hasil = tersimpan.find((item) => item.id === 1764720000000);
    expect(hasil).toEqual({
      id: 1764720000000,
      type: 'pengeluaran',
      amount: 55000,
      category: 'Makanan',
      date: '2026-12-05',
      note: 'Makan malam',
    });
  });

  it('membatalkan mode edit dengan tombol Batal Edit', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Edit transaksi Bonus proyek' }));
    expect(screen.getByRole('heading', { name: 'Edit Transaksi' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Batal Edit' }));
    expect(screen.getByRole('heading', { name: 'Tambah Transaksi' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nominal (Rp)')).toHaveValue(null);
  });

  it('menghapus transaksi dari riwayat dan localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Hapus transaksi Bonus proyek' }));

    expect(screen.queryByText('Bonus proyek')).not.toBeInTheDocument();
    expect(screen.getByText('Menampilkan 3 dari 3 transaksi')).toBeInTheDocument();
    const tersimpan = JSON.parse(localStorage.getItem(STORAGE_KEY));
    expect(tersimpan).toHaveLength(3);
    expect(tersimpan.some((item) => item.id === 1765065600000)).toBe(false);
  });
});
