# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk
Membangun aplikasi dashboard keuangan pribadi berbasis **React + Vite (JavaScript/JSX)** untuk mencatat transaksi pemasukan dan pengeluaran, mengelompokkannya berdasarkan kategori, memfilter riwayat transaksi, serta menampilkan ringkasan keuangan (total pemasukan, total pengeluaran, dan saldo) yang tersimpan otomatis di browser.

Aplikasi dikembangkan dari nol secara bertahap dengan kontrak spesifikasi ini sebagai sumber kebenaran tunggal, lalu diimplementasikan melalui tiga Pull Request dari feature branch berbeda.

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `fitur/crud-transaksi` — Fondasi Data & CRUD Transaksi
- `src/components/TransactionForm.jsx`
  - Menerima props: `onSave`, `editingTransaction`, dan `onCancelEdit`.
  - Field formulir:
    - Jenis transaksi (`type`): tombol pilihan `"pemasukan"` dan `"pengeluaran"` (default `"pengeluaran"`), class `tombol-jenis` dengan `aktif` pada pilihan terpilih dan `aria-pressed`.
    - Nominal (`amount`): input angka, wajib diisi, bilangan bulat positif lebih dari 0.
    - Tanggal (`date`): input tanggal, wajib diisi, default tanggal hari ini (format `YYYY-MM-DD`).
    - Catatan (`note`): input teks opsional, maksimal 80 karakter.
    - Kategori (`category`): pada Iterasi 1 nilainya `"Lainnya"` untuk transaksi baru; pilihan kategori lengkap ditambahkan pada Iterasi 2.
  - Tombol submit (`Simpan`) nonaktif (`disabled`) jika nominal kosong/tidak valid, tanggal kosong, atau catatan lebih dari 80 karakter. Pesan galat ditampilkan dengan class `galat`.
  - Saat dikirim: memanggil `onSave(transaction)` lalu mengosongkan formulir.
  - Mode edit: jika prop `editingTransaction` berisi objek transaksi, formulir terisi otomatis dengan data tersebut, judul berubah menjadi `"Edit Transaksi"`, tombol submit berubah menjadi `"Simpan Perubahan"`, dan tombol `"Batal Edit"` memanggil `onCancelEdit`.
- `src/components/TransactionList.jsx`
  - Menerima props: `transactions`, `onEdit`, dan `onDelete`.
  - Menampilkan riwayat transaksi terurut dari tanggal terbaru; jika tanggal sama, `id` terbesar tampil lebih dulu.
  - Setiap item menampilkan: catatan (atau nama kategori jika catatan kosong), tanggal yang diformat, badge jenis transaksi (`Pemasukan`/`Pengeluaran`), nominal berformat Rupiah (`+Rp...` untuk pemasukan, `-Rp...` untuk pengeluaran), tombol `Edit`, dan tombol `Hapus`.
  - Menampilkan pesan kosong `"Belum ada transaksi. Tambahkan transaksi pertama Anda."` jika daftar kosong.
- `src/App.jsx`
  - Menyimpan state array `transactions` dan state `editingTransaction`.
  - Menambahkan, mengubah, dan menghapus transaksi secara immutable (`[...]`, `.map()`, `.filter()`).
  - Menyinkronkan `transactions` ke `localStorage` otomatis pada setiap perubahan.
- `src/utils/format.js`
  - `formatRupiah(angka)` → format mata uang Rupiah tanpa desimal, contoh `Rp 25.000`.
  - `formatTanggal(iso)` → format tanggal Indonesia, contoh `23 Des 2026`.
  - `tanggalHariIni()` → tanggal lokal hari ini dalam format `YYYY-MM-DD`.

### Iterasi 2: `fitur/kategori-filter` — Kategori & Filter Transaksi
- `src/data/categories.js`
  - `KATEGORI` memetakan jenis transaksi ke daftar kategori valid:
    - `pemasukan`: `Gaji`, `Bonus`, `Investasi`, `Lainnya`.
    - `pengeluaran`: `Makanan`, `Transportasi`, `Belanja`, `Tagihan`, `Hiburan`, `Pendidikan`, `Kesehatan`, `Lainnya`.
  - `kategoriUntukJenis(type)` mengembalikan daftar kategori sesuai jenis.
  - `kategoriValid(type, category)` mengembalikan boolean; kategori yang tidak valid untuk suatu jenis dianggap `"Lainnya"` saat dinormalisasi (`normalisasiKategori`).
- `TransactionForm.jsx`
  - Menambahkan dropdown kategori (`aria-label="Kategori"`) yang pilihannya mengikuti jenis transaksi terpilih.
  - Mengganti jenis transaksi akan mengatur ulang kategori ke pilihan pertama jenis tersebut.
  - Transaksi baru menyimpan kategori yang dipilih; saat mengedit transaksi lama dengan kategori tidak valid, kategori jatuh ke `"Lainnya"`.
- `TransactionList.jsx`
  - Menambahkan filter lokal:
    - Tombol jenis: `Semua`, `Pemasukan`, `Pengeluaran` (class `tombol tombol-filter` + `aktif` pada tombol terpilih).
    - Dropdown kategori (`aria-label="Filter kategori"`) berisi `Semua Kategori` dan seluruh kategori unik yang ada pada data transaksi (terurut alfabetis).
    - Tombol `Reset Filter` tampil saat filter tidak berada pada kondisi default dan mengembalikan jenis ke `Semua` serta kategori ke `Semua Kategori`.
  - Filter bekerja bersamaan: transaksi tampil jika sesuai jenis **dan** kategori terpilih.
  - Menampilkan informasi jumlah transaksi tampil, misalnya `Menampilkan 2 dari 5 transaksi`.
  - Jika tidak ada transaksi yang cocok, tampilkan pesan `"Tidak ada transaksi yang sesuai dengan filter."` (class `kosong`).
  - Setiap item menampilkan badge kategori (class `badge-kategori`).
  - Filter bersifat lokal di `TransactionList`; ringkasan dashboard pada Iterasi 3 tetap dihitung dari seluruh transaksi.

### Iterasi 3: `fitur/dashboard-keuangan` — Ringkasan & Dashboard Keuangan
- `src/components/DashboardKeuangan.jsx`
  - Menerima prop `transactions`.
  - Menghitung dari seluruh transaksi:
    - `totalPemasukan` = jumlah `amount` transaksi berjenis `pemasukan`.
    - `totalPengeluaran` = jumlah `amount` transaksi berjenis `pengeluaran`.
    - `saldo` = `totalPemasukan - totalPengeluaran`.
  - Menampilkan tiga kartu ringkasan dengan class `kartu-ringkasan`:
    - `Total Pemasukan` (class tambahan `kartu-pemasukan`).
    - `Total Pengeluaran` (class tambahan `kartu-pengeluaran`).
    - `Saldo Bersih` (class tambahan `kartu-saldo`, ditambah `saldo-positif` jika `saldo >= 0` atau `saldo-negatif` jika `saldo < 0`).
  - Nominal ringkasan diformat dengan `formatRupiah`.
  - Menampilkan jumlah transaksi tercatat dan bilah rasio pengeluaran terhadap pemasukan (`rasio-bar`): lebar bilah = `min(100, round(totalPengeluaran / totalPemasukan * 100))` jika `totalPemasukan > 0`; `100` jika pemasukan 0 dan pengeluaran > 0; `0` jika keduanya 0.
  - Menampilkan pesan `"Belum ada data untuk diringkas."` saat belum ada transaksi.
- `src/App.jsx`
  - Menempatkan `<DashboardKeuangan transactions={transactions} />` di bagian atas halaman sehingga ringkasan otomatis berubah saat transaksi ditambah, diedit, atau dihapus.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "type": "pengeluaran",
  "amount": 25000,
  "category": "Makanan",
  "date": "2026-12-23",
  "note": "Makan siang"
}
```
Ketentuan tipe data:
- `id`: number unik (hasil `Date.now()` untuk transaksi baru).
- `type`: `"pemasukan"` atau `"pengeluaran"`.
- `amount`: number bulat positif (`> 0`).
- `category`: salah satu kategori valid untuk `type` sesuai `src/data/categories.js`.
- `date`: string tanggal lokal format `YYYY-MM-DD`.
- `note`: string (boleh kosong), maksimal 80 karakter.

Aturan penyimpanan:
- Kunci `localStorage`: `"catatan-keuangan-pribadi-transactions"`.
- Jika kunci belum ada, aplikasi memuat data contoh (`src/data/sampleTransactions.js`) agar dashboard langsung terisi.
- Jika isi `localStorage` bukan JSON valid atau bukan array, aplikasi kembali ke data contoh tanpa crash.
- Jika array tersimpan kosong (`[]`), aplikasi menampilkan keadaan kosong (tidak mengembalikan data contoh).

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Seluruh pembaruan state array wajib immutable (`[...transactions, baru]`, `.map()`, `.filter()`).
2. CRUD lengkap: tambah transaksi baru, edit transaksi (data lama dipertahankan `id`-nya), dan hapus transaksi.
3. Kategori mengikuti jenis transaksi; filter jenis dan kategori dapat digunakan bersamaan.
4. Ringkasan pemasukan, pengeluaran, dan saldo selalu akurat terhadap seluruh transaksi serta diperbarui otomatis setelah CRUD.
5. Data tersimpan otomatis di `localStorage` dengan kunci `"catatan-keuangan-pribadi-transactions"` dan tetap ada setelah halaman dimuat ulang.
6. Proyek lolos `npm test` (pengujian otomatis), `npm run lint`, dan `npm run build` tanpa error maupun warning.
7. Tampilan dashboard modern dan responsif (grid dua kolom pada desktop, satu kolom pada layar ≤ 860px; kartu ringkasan menyesuaikan pada layar ≤ 720px).
8. Seluruh fitur dikerjakan melalui feature branch dan Pull Request: `fitur/crud-transaksi`, `fitur/kategori-filter`, dan `fitur/dashboard-keuangan`, masing-masing melalui build, tes, commit, push, self-review, merge, dan `git pull origin main`.

## 5. Kontrak Class & Gaya Visual
- Tanpa library CSS atau ikon eksternal; seluruh gaya berada di `src/App.css`.
- Tema: dashboard modern bernuansa teal/emerald dengan latar slate terang, kartu putih bersudut membulat, dan bayangan halus.
- Class utama yang wajib tersedia:
  `.wadah`, `.header-app`, `.kartu`, `.grid-utama`, `.form-transaksi`, `.form-group`, `.input`, `.select`, `.pilih-jenis`, `.tombol`, `.tombol-jenis`, `.tombol-simpan`, `.tombol-batal`, `.tombol-filter`, `.tombol-edit`, `.tombol-hapus`, `.daftar-transaksi`, `.item-transaksi`, `.judul-transaksi`, `.meta-transaksi`, `.badge`, `.badge-pemasukan`, `.badge-pengeluaran`, `.badge-kategori`, `.nominal`, `.pemasukan`, `.pengeluaran`, `.kosong`, `.galat`, `.dashboard-grid`, `.kartu-ringkasan`, `.kartu-saldo`, `.kartu-pemasukan`, `.kartu-pengeluaran`, `.saldo-positif`, `.saldo-negatif`, `.rasio-bar`, `.rasio-isi`.

## 6. Rencana Alur GitHub & Deployment
1. `main`: fondasi proyek, `PRD.md`, `RULES.md`, dan kerangka tampilan.
2. PR #1 dari `fitur/crud-transaksi` → merge → `git pull origin main`.
3. PR #2 dari `fitur/kategori-filter` → merge → `git pull origin main`.
4. PR #3 dari `fitur/dashboard-keuangan` → merge → `git pull origin main`.
5. Simulasi merge conflict nyata antara perubahan remote GitHub dan lokal pada baris yang sama di `src/App.jsx`, diselesaikan, di-commit, dan di-push.
6. Deploy ke Vercel (Framework Vite, Build Command `npm run build`, Output Directory `dist`), verifikasi Production URL.

## 7. Riwayat Perubahan
- Versi 1.0: spesifikasi awal lengkap (Iterasi 1–3) ditulis sebelum implementasi kode.
