# MM CSS Library

Pustaka CSS yang ringan dan modular yang dibuat dengan SCSS untuk tema WordPress. Proyek ini menggunakan Gulp untuk otomatisasi tugas seperti kompilasi SCSS dan minifikasi CSS.

## 🚀 Fitur

- **Modular**: File SCSS dipecah menjadi beberapa modul yang mudah dikelola (misalnya `flexbox.scss`, `buttons.scss`, `header.scss`).
- **Otomatisasi Gulp**: Dilengkapi dengan `gulpfile.js` untuk mengotomatiskan alur kerja pengembangan Anda.
- **Critical CSS**: Dukungan untuk menghasilkan CSS jalur kritis untuk rendering halaman yang lebih cepat.
- **Struktur Terorganisir**: Struktur file yang jelas memisahkan antara file sumber (`scss`) dan file yang dikompilasi (`css`).

## 📂 Struktur File

Berikut adalah gambaran umum tentang file dan direktori penting dalam proyek ini:

```
├── gulpfile.js               # Konfigurasi tugas Gulp
├── package.json              # Dependensi proyek dan skrip
├── index.html                # Contoh halaman HTML untuk pengujian
├── assets
│   ├── scss/                 # Direktori sumber file SCSS
│   │   ├── critical.scss     # SCSS untuk CSS jalur kritis
│   │   ├── global.scss       # Gaya global
│   │   └── ...               # Modul SCSS lainnya
│   └── css/                  # Direktori output untuk CSS yang dikompilasi
│       ├── critical.css
│       ├── critical.min.css
│       ├── global.css
│       └── global.min.css
└── wp-content/
    └── themes/
        └── default/          # Contoh struktur tema WordPress
```

## 🛠️ Cara Menggunakan

1.  **Instal Dependensi**:
    Jalankan perintah berikut untuk menginstal semua dependensi yang diperlukan yang tercantum dalam `package.json`.

    ```bash
    npm install
    ```

2.  **Jalankan Gulp**:
    Untuk mengkompilasi SCSS, minify CSS, dan memantau perubahan file, jalankan tugas Gulp default.
    ```bash
    gulp
    ```
    Anda juga dapat menjalankan tugas spesifik yang didefinisikan dalam `gulpfile.js`.

## ✍️ Kontributor

- **itcomindo**

---

Dibuat dengan ❤️ oleh GitHub Copilot.
