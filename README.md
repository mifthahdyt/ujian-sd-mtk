# Website Ujian Online SD — IPAS Kelas IV

Aplikasi ujian online interaktif berbasis **HTML5, CSS3, dan Vanilla JavaScript** yang dirancang untuk peserta didik Sekolah Dasar (SD) dengan pendekatan **Mobile-First Responsive Design**, timer 30 menit berbasis timestamp, penyimpanan otomatis di `LocalStorage`, koreksi otomatis, serta pembahasan 20 soal.

## Struktur Folder

```text
ujian-online-sd/
├── index.html
├── style.css
├── questions.js
├── script.js
├── README.md
└── assets/
    ├── images/
    └── icons/
```

## Menjalankan Secara Lokal

1. Ekstrak file ZIP ke folder `ujian-online-sd`.
2. Klik ganda `index.html` untuk membukanya langsung di browser (Google Chrome, Edge, Safari, atau Firefox), atau jalankan menggunakan ekstensi *Live Server* di VS Code.

## Cara Deploy ke GitHub Pages

1. **Buat Repository Baru di GitHub:**
   - Masuk ke akun GitHub Anda, klik **New repository**.
   - Beri nama repository, misalnya `ujian-online-sd`, pilih **Public**, lalu klik **Create repository**.
2. **Unggah Source Code:**
   - Di halaman repository baru, klik **uploading an existing file**.
   - Seret (drag & drop) `index.html`, `style.css`, `questions.js`, `script.js`, `README.md`, serta folder `assets` ke area unggah.
   - Tulis pesan commit (misalnya `Upload website ujian online SD`) lalu klik **Commit changes**.
3. **Aktifkan GitHub Pages:**
   - Buka tab **Settings** pada repository Anda.
   - Pilih menu **Pages** di panel kiri.
   - Pada bagian **Build and deployment → Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
   - Tunggu sekitar 1–2 menit hingga URL situs aktif (`https://<username>.github.io/ujian-online-sd/`).

## Cara Memperbarui Soal di Kemudian Hari

- Buka file `questions.js`.
- Ubah atau tambahkan data pada array `QUESTIONS` (pertahankan `id` nomor 1 sampai 20 serta sesuaikan `EXAM_CONFIG` bila diperlukan).
- Simpan perubahan dan unggah kembali ke GitHub.

## Catatan Keamanan Hosting Statis

Karena aplikasi ini berjalan sepenuhnya di sisi klien (*client-side*) pada GitHub Pages tanpa server backend, data soal dan kunci jawaban berada di berkas JavaScript (`questions.js`) sehingga pengguna yang memeriksa *Inspect Element / DevTools* dapat melihatnya. Sistem ini cocok untuk latihan mandiri, kuis kelas, atau ujian berbasis supervisi guru/orang tua.
