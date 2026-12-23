// src/components/TransactionForm.jsx (Iterasi 1 — CRUD + Iterasi 2 — Kategori Dinamis)
import { useState } from 'react';
import {
  kategoriUntukJenis,
  kategoriValid,
  normalisasiKategori,
} from '../data/categories';
import { tanggalHariIni } from '../utils/format';

function TransactionForm({ onSave, editingTransaction = null, onCancelEdit }) {
  const jenisAwal = editingTransaction?.type ?? 'pengeluaran';
  const [type, setType] = useState(jenisAwal);
  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : '',
  );
  const [category, setCategory] = useState(() =>
    editingTransaction
      ? normalisasiKategori(jenisAwal, editingTransaction.category)
      : kategoriUntukJenis(jenisAwal)[0],
  );
  const [date, setDate] = useState(() => editingTransaction?.date ?? tanggalHariIni());
  const [note, setNote] = useState(editingTransaction?.note ?? '');

  const pilihanKategori = kategoriUntukJenis(type);
  const nominal = Number(amount);
  const nominalValid = amount.trim() !== '' && Number.isInteger(nominal) && nominal > 0;
  const kategoriTerpilihValid = kategoriValid(type, category);
  const tanggalValid = date !== '';
  const catatanTerlaluPanjang = note.length > 80;
  const valid = nominalValid && kategoriTerpilihValid && tanggalValid && !catatanTerlaluPanjang;

  const gantiJenis = (jenis) => {
    setType(jenis);
    setCategory(kategoriUntukJenis(jenis)[0]);
  };

  const resetForm = () => {
    setType('pengeluaran');
    setAmount('');
    setCategory(kategoriUntukJenis('pengeluaran')[0]);
    setDate(tanggalHariIni());
    setNote('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;

    const dataDasar = {
      type,
      amount: nominal,
      category,
      date,
      note: note.trim(),
    };

    if (editingTransaction) {
      onSave({ ...editingTransaction, ...dataDasar, id: editingTransaction.id });
    } else {
      onSave({ id: Date.now(), ...dataDasar });
    }

    resetForm();
  };

  return (
    <form className="form-transaksi" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <span className="label-field">Jenis Transaksi</span>
        <div className="pilih-jenis" role="group" aria-label="Jenis transaksi">
          {['pemasukan', 'pengeluaran'].map((jenis) => (
            <button
              key={jenis}
              type="button"
              className={`tombol-jenis ${jenis} ${type === jenis ? 'aktif' : ''}`}
              aria-pressed={type === jenis}
              onClick={() => gantiJenis(jenis)}
            >
              {jenis === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran'}
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="nominal">Nominal (Rp)</label>
        <input
          id="nominal"
          className="input"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          placeholder="Contoh: 25000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {amount.trim() !== '' && !nominalValid && (
          <p className="galat" role="alert">
            Nominal harus berupa bilangan bulat lebih dari 0.
          </p>
        )}
      </div>

      <div className="form-baris">
        <div className="form-group">
          <label htmlFor="tanggal">Tanggal</label>
          <input
            id="tanggal"
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          {!tanggalValid && (
            <p className="galat" role="alert">
              Tanggal wajib diisi.
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="kategori">Kategori</label>
          <select
            id="kategori"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {pilihanKategori.map((namaKategori) => (
              <option key={namaKategori} value={namaKategori}>
                {namaKategori}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="catatan">
          Catatan <span className="opsional">(opsional)</span>
        </label>
        <input
          id="catatan"
          className="input"
          type="text"
          placeholder="Contoh: Makan siang bersama tim"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        {catatanTerlaluPanjang && (
          <p className="galat" role="alert">
            Catatan maksimal 80 karakter ({note.length}/80).
          </p>
        )}
      </div>

      <div className="form-aksi">
        <button className="tombol tombol-simpan" type="submit" disabled={!valid}>
          {editingTransaction ? 'Simpan Perubahan' : 'Tambah Transaksi'}
        </button>
        {editingTransaction && (
          <button
            type="button"
            className="tombol tombol-batal"
            onClick={onCancelEdit}
          >
            Batal Edit
          </button>
        )}
      </div>
    </form>
  );
}

export default TransactionForm;
