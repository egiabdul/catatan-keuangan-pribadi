# Aturan Teknis Proyek (AI & Developer Guardrails) — Catatan Keuangan Pribadi
1. Gunakan React Functional Components berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS, ikon, tanggal, atau format eksternal; gunakan class dari `src/App.css` serta API bawaan browser (`Intl`, `Date`). SVG inline atau karakter teks sederhana diperbolehkan untuk ikon.
3. Simpan seluruh komponen anak di dalam direktori `src/components/`, konstanta data di `src/data/`, dan fungsi bantu murni di `src/utils/`.
4. Gunakan nama prop dan kunci objek JSON persis seperti tertulis di `PRD.md` bagian 3: `id`, `type`, `amount`, `category`, `date`, `note`. Jangan menambah/mengganti nama kunci tanpa memperbarui PRD lebih dulu.
5. Pembaruan state array wajib immutable (`[...]`, `.map()`, `.filter()`); jangan memutasi objek/array state secara langsung.
6. Akses `localStorage` hanya dilakukan di `src/App.jsx` dengan kunci `"catatan-keuangan-pribadi-transactions"`. Komponen anak menerima data dan callback melalui props.
7. `amount` disimpan sebagai number bulat positif; `date` disimpan sebagai string ISO `YYYY-MM-DD`; `note` maksimal 80 karakter.
8. Bahasa antarmuka pengguna adalah Bahasa Indonesia; semua nominal ditampilkan dalam Rupiah.
9. Jangan menambahkan fitur di luar `PRD.md` pada sebuah Pull Request; setiap iterasi dikerjakan di feature branch berbeda dan wajib lolos `npm test`, `npm run lint`, dan `npm run build` sebelum digabung.
10. Dilarang melakukan `git push --force` atau push langsung fitur ke `main`.
