# Website Kota Palu

Website latihan ini menggunakan HTML, CSS, dan JavaScript biasa. Acuan tampilannya adalah Page 4 Figma pada lebar desktop 1920, 1440, dan 1280 px.

## Cara membuka

1. Buka folder ini di VS Code.
2. Di panel Explorer, klik kanan `index.html`, lalu pilih **Open with Live Server**.
3. Gunakan alamat yang terbuka di browser. Live Server memuat ulang halaman setiap kali kamu menyimpan perubahan.

Penilaian demo tersimpan di browser untuk alamat preview yang kamu buka. Gunakan alamat Live Server yang sama untuk melihat penilaianmu setelah memuat ulang halaman.

## Bagian kode yang bisa kamu ubah

| Ingin mengubah | Tempatnya |
| --- | --- |
| Judul, tulisan, kartu, dan tautan Beranda | `index.html` |
| Artikel dan isi halaman lain | Buka file yang namanya sesuai di folder `halaman`. Teks artikel ada di dalam tag `<article>`. |
| Warna, jarak, dan bentuk kartu | `styles.css`. Warna utama disimpan sebagai variabel di bagian `:root`. |
| Foto dan durasi slider | Ganti berkas gambar di bagian `.hero-foto` pada Beranda. Samakan urutan nama di `fotoHero` dalam `script.js`. Durasi `10000` berarti 10 detik. |
| Menu Profil dan Informasi | Lihat fungsi `dropdown()` dan bagian yang membuat navigasi di `script.js`. |
| Kata kunci pencarian | Tambahkan kata terkait di `kataKunci` pada `sdata-pencarian.js`. |

**HTML** menentukan isi, **CSS** menentukan tampilan, dan **JavaScript** menanggapi tindakan pengguna. Coba ubah satu judul di HTML, simpan file, lalu lihat hasilnya di browser. Setelah itu, coba ubah satu warna di CSS atau durasi slider di JavaScript.

Agenda berlabel simulasi. Penilaian demo hanya tersimpan di browser. Kredit dan lisensi foto ada di footer website. Lisensi font Inter ada di folder `assets`.

## Acuan Page 4 Figma

Gunakan frame berikut saat membandingkan setiap halaman di browser. Untuk Beranda, [revisi hero Teluk Palu](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4558-6136) menjadi acuan slider.

| Halaman HTML | Desain |
| --- | --- |
| [`index.html`](index.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-5606) |
| [`halaman/layanan.html`](halaman/layanan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8919) |
| [`halaman/layanan-kependudukan.html`](halaman/layanan-kependudukan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9019) |
| [`halaman/layanan-perizinan.html`](halaman/layanan-perizinan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9107) |
| [`halaman/layanan-pengaduan.html`](halaman/layanan-pengaduan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9188) |
| [`halaman/kependudukan.html`](halaman/kependudukan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-5892) |
| [`halaman/ktp.html`](halaman/ktp.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-5994) |
| [`halaman/ktp-hilang.html`](halaman/ktp-hilang.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9437) |
| [`halaman/ktp-rusak.html`](halaman/ktp-rusak.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9535) |
| [`halaman/ktp-ubah-data.html`](halaman/ktp-ubah-data.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9633) |
| [`halaman/nib.html`](halaman/nib.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9269) |
| [`halaman/pengaduan.html`](halaman/pengaduan.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9353) |
| [`halaman/profil.html`](halaman/profil.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6410) |
| [`halaman/wilayah.html`](halaman/wilayah.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6628) |
| [`halaman/agenda.html`](halaman/agenda.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6095) |
| [`halaman/agenda-forum.html`](halaman/agenda-forum.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6185) |
| [`halaman/agenda-festival.html`](halaman/agenda-festival.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6260) |
| [`halaman/agenda-keliling.html`](halaman/agenda-keliling.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6335) |
| [`halaman/berita.html`](halaman/berita.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6736) |
| [`halaman/berita-sampah.html`](halaman/berita-sampah.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-7823) |
| [`halaman/berita-harga.html`](halaman/berita-harga.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-7906) |
| [`halaman/berita-tomat.html`](halaman/berita-tomat.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-7989) |
| [`halaman/pengumuman.html`](halaman/pengumuman.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-7112) |
| [`halaman/pengumuman-udara.html`](halaman/pengumuman-udara.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9731) |
| [`halaman/pengumuman-pppk.html`](halaman/pengumuman-pppk.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9803) |
| [`halaman/pengumuman-ikd.html`](halaman/pengumuman-ikd.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-9875) |
| [`halaman/dokumen.html`](halaman/dokumen.html) | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-6798) |

| Keadaan panel di browser | Desain |
| --- | --- |
| Pencarian umum · akses cepat | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-7642) |
| Pencarian berita | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8298) |
| Pencarian KTP | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8557) |
| Pencarian NIB | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8619) |
| Pencarian aduan | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8681) |
| Pencarian tanpa hasil | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8743) |
| Bantuan darurat | [Frame Figma](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4411-8862) |

Pencarian memakai satu panel yang berubah sesuai kata kunci. Panel [kredit foto](https://www.figma.com/design/V0iar6XAfCzR9jO1LQQYEu/Untitled--Copy---Copy-?node-id=4561-6175) tersedia lewat footer.