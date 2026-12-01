## LanguageClass — Website Kelas Bahasa Asing

- Nama: Muhammad Ridlwan Firmansyah
- NIM: 250040006
- Program Studi: Teknologi Informasi
- Mata Kuliah: Pengembangan Web Sisi Klien
- Kelas: CA254

## Deskripsi Proyek
LanguageClass adalah website pembelajaran bahasa asing yang menyediakan informasi kelas dan simulasi pendaftaran serta login peserta. Proyek ini dibuat menggunakan HTML, CSS, dan JavaScript native.

## Pilihan Bahasa dan Tingkat
Bahasa: Inggris, Jepang, Jerman, dan Mandarin.
Tingkat: Beginner, Elementary, dan Intermediate.

## Fitur
1. Home — memperkenalkan LanguageClass.
2. Informasi Kelas — menampilkan kelas serta filter bahasa dan tingkat.
3. Pendaftaran — formulir peserta dengan validasi input.
4. Login — simulasi login menggunakan email dan password pendaftaran.
5. Dashboard — menampilkan profil dan pilihan kelas peserta.
6. Logout — mengakhiri sesi login pada browser.

## Teknologi dan Konsep
- HTML5 untuk struktur halaman.
- CSS, box model, Flexbox, Grid, dan responsive design.
- JavaScript native untuk validasi, manipulasi DOM, dan interaksi.
- `localStorage` untuk data pendaftaran.
- `sessionStorage` untuk sesi login dan dummy token.
- `async/await` untuk simulasi proses asynchronous.

## Cara Menjalankan
1. Clone atau unduh repository.
2. Buka folder proyek di Visual Studio Code.
3. Jalankan `index.html` melalui browser (disarankan menggunakan Live Server).
4. Daftar melalui halaman Pendaftaran.
5. Login menggunakan email dan password yang dibuat saat pendaftaran.
6. Setelah berhasil, pengguna diarahkan ke Dashboard.

## Akun Demo
Tidak ada akun bawaan. Buat akun melalui halaman Pendaftaran, lalu gunakan email dan password tersebut untuk login pada browser yang sama.

## Penyimpanan Data
- `localStorage` dengan key `dataPeserta`: menyimpan data pendaftaran.
- `sessionStorage` dengan key `token` dan `pesertaAktif`: menyimpan simulasi sesi login.

Data hanya tersimpan pada browser/perangkat yang digunakan dan tidak dikirim ke server.


## Struktur Folder
LanguageClass/
├── index.html
├── informasi.html
├── pendaftaran.html
├── login.html
├── dashboard.html
├── css/
│   ├── home.css
│   ├── informasi.css
│   ├── pendaftaran.css
│   ├── login.css
│   └── dashboard.css
├── js/
│   ├── informasi.js
│   ├── pendaftaran.js
│   ├── login.js
│   └── dashboard.js
└── README.md


## Repository dan GitHub Pages
- Repository: https://github.com/ridlwanfirmansyah/TUGAS-1-KELAS-BAHASA-ASING
- URL GitHub Pages: https://ridlwanfirmansyah.github.io/TUGAS-1-KELAS-BAHASA-ASING/


