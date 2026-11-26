# Redesign Portal E-Government Pemerintah Kota Palu

Proyek tugas mata kuliah **Workshop Desain Web** berupa perancangan ulang (*redesign*) portal pelayanan dan informasi publik **Pemerintah Kota Palu** ([palukota.go.id](https://palukota.go.id/)) dengan pendekatan antarmuka modern **Glassmorphism** yang bersih, responsif, dan mudah diakses.

## Fitur Utama

- **Navigasi Sticky Glass & Drawer Responsif:** Bilah navigasi kaca mengambang di layar desktop serta menu *drawer* untuk perangkat tablet dan ponsel.
- **Pencarian Layanan Instan (`Ctrl + K`):** Dialog pencarian cepat lintas layanan, berita, agenda, pengumuman, dan dokumen publik dengan dukungan navigasi papan ketik.
- **Direktori & Panduan Layanan Warga:** Informasi syarat dan alur pengurusan KTP-el (baru, hilang, rusak, ubah data), Kartu Keluarga, Akta, KIA, NIB (OSS & e-SIGA), serta kanal pengaduan resmi.
- **Profil & Peta Interaktif 8 Kecamatan:** Ringkasan geografi, sejarah, budaya Kaili & Sou Raja, distribusi PDRB, serta peta poligon interaktif delapan kecamatan di Kota Palu.
- **Kabar Terkini, Pengumuman, & Transparansi:** Filter kategori berita tanpa muat ulang halaman, arsip surat edaran, dan tautan dokumen anggaran daerah (RPJMD, APBD, LKPD).

## Struktur Proyek

```text
project-website/
├── index.html              # Halaman Beranda utama
├── styles.css              # Sistem Design Tokens, Glassmorphism, & tata letak responsif
├── transisi-pil.css        # Transisi perpindahan tab kategori layanan & KTP-el
├── script.js               # Komponen navigasi, pencarian, slider hero, peta, & survei
├── data-pencarian.js       # Data indeks pencarian lokal seluruh halaman
├── assets/                 # Ikon SVG, fotografi Kota Palu, dan font lokal Inter
└── halaman/                # 26 halaman dalam (Profil, Wilayah, Layanan, Berita, Arsip)
```

## Cara Menjalankan secara Lokal

1. Buka folder proyek ini menggunakan **Visual Studio Code**.
2. Klik kanan pada berkas `index.html`, lalu pilih **Open with Live Server** (atau jalankan server HTTP statis lokal apa pun).
3. Buka alamat lokal yang ditampilkan pada peramban (*browser*).

## Kredit & Lisensi Aset

- Data wilayah, kependudukan, dan PDRB merujuk pada publikasi resmi **BPS Kota Palu**, **BPS Provinsi Sulawesi Tengah**, **Disdukcapil Kota Palu**, dan **JDIH Kota Palu**.
- Kredit fotografer Wikimedia Commons dicantumkan pada dialog **Kredit & lisensi foto** di bagian bawah (*footer*) situs.
- Jenis huruf **Inter** disertakan secara lokal di bawah lisensi terbuka *SIL Open Font License 1.1* (`assets/inter-OFL.txt`).
