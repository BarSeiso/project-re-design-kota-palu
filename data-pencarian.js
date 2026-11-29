// Tambah satu baris untuk setiap halaman yang ingin dimasukkan ke pencarian.
const indeksPencarian = [
  {
    judul: "KTP elektronik (KTP-el)",
    judulCepat: "Urus KTP-el",
    ringkasan: "Syarat pembuatan baru, penggantian, dan perubahan data",
    kategori: "Layanan",
    slug: "ktp",
    kataKunci: "ktp ktp-el e-ktp dukcapil perekaman baru nik dokumen identitas",
  },
  {
    judul: "Urus Nomor Induk Berusaha (NIB)",
    judulCepat: "Perizinan usaha · Urus NIB",
    ringkasan: "Cek persiapan dan langkah pendaftaran melalui OSS.",
    kategori: "Layanan",
    slug: "nib",
    kataKunci: "nib izin perizinan oss umkm usaha dpmptsp dagang",
  },
  {
    judul: "Lapor masalah di Palu",
    kategori: "Pengaduan",
    ringkasan: "Siapkan lokasi dan kronologi sebelum membuka formulir resmi.",
    slug: "pengaduan",
    kataKunci:
      "aduan lapor pengaduan keluhan jalan rusak lampu pelayanan publik",
  },
  {
    judul: "Panduan dokumen kependudukan",
    judulCepat: "Kartu Keluarga dan akta",
    ringkasan: "Buka panduan KK, akta kelahiran, kematian, KIA, dan pindah.",
    kategori: "Layanan",
    slug: "kependudukan",
    kataKunci:
      "kk kartu keluarga akta lahir mati anak kia pindah domisili dukcapil",
  },
  {
    judul: "Transparansi & Dokumen",
    ringkasan: "Informasi anggaran, perencanaan, dan akuntabilitas daerah.",
    kategori: "Informasi",
    slug: "dokumen",
    kataKunci:
      "anggaran apbd lkpd rpjmd lppd keuangan transparansi dokumen pajak",
  },
  {
    judul: "Pengumuman & Edaran",
    judulCepat: "Pengumuman & Edaran Kota Palu",
    ringkasan: "Lihat pengumuman resmi, surat edaran, dan arsip pemkot.",
    kategori: "Pengumuman",
    slug: "pengumuman",
    kataKunci: "surat edaran arsip pengumuman imbauan resmi pemkot",
  },
  {
    judul: "Berita Kota Palu",
    judulCepat: "Berita terkini Kota Palu",
    ringkasan: "Kabar pemerintah, kebijakan, dan kegiatan masyarakat Palu.",
    kategori: "Berita",
    slug: "berita",
    kataKunci: "berita artikel kabar terkini publikasi kegiatan wali kota",
  },
  {
    judul: "Layanan Publik Kota Palu",
    ringkasan: "Direktori lengkap layanan kependudukan, perizinan, dan aduan.",
    kategori: "Layanan",
    slug: "layanan",
    kataKunci: "layanan publik direktori semua layanan warga pemkot palu",
  },
  {
    judul: "Profil Kota Palu",
    ringkasan: "Geografi, sejarah, kependudukan, budaya, lambang, dan ekonomi.",
    kategori: "Informasi",
    slug: "profil",
    kataKunci:
      "profil kota palu sejarah geografi penduduk pdrb budaya lambang sou raja",
  },
  {
    judul: "Wilayah Administrasi",
    ringkasan: "Data luas dan peta interaktif 8 kecamatan serta 46 kelurahan.",
    kategori: "Informasi",
    slug: "wilayah",
    kataKunci:
      "wilayah peta kecamatan kelurahan mantikulore tawaeli ulujadi tatanga bps",
  },
  {
    judul: "Agenda Kota Palu",
    ringkasan: "Jadwal kegiatan pemerintahan, festival, dan layanan keliling.",
    kategori: "Informasi",
    slug: "agenda",
    kataKunci: "agenda jadwal kegiatan acara festival forum layanan keliling",
  },
  {
    judul: "KTP elektronik (KTP-el) · Hilang",
    ringkasan:
      "Syarat surat kehilangan kepolisian dan penerbitan ulang KTP-el.",
    kategori: "Layanan",
    slug: "ktp-hilang",
    kataKunci: "ktp hilang kehilangan polisi cetak ulang dukcapil",
  },
  {
    judul: "KTP elektronik (KTP-el) · Rusak",
    ringkasan:
      "Langkah penggantian fisik KTP-el yang patah, buram, atau rusak.",
    kategori: "Layanan",
    slug: "ktp-rusak",
    kataKunci: "ktp rusak patah buram ganti cetak ulang dukcapil",
  },
  {
    judul: "KTP elektronik (KTP-el) · Ubah data",
    ringkasan:
      "Syarat pembaruan alamat, status perkawinan, atau elemen data KTP-el.",
    kategori: "Layanan",
    slug: "ktp-ubah-data",
    kataKunci: "ktp ubah data ganti alamat nikah status perbaikan dukcapil",
  },
  {
    judul: "Pengelolaan sampah dan pembangunan lingkungan kota",
    kategori: "Berita",
    slug: "berita-sampah",
    kataKunci: "sampah kebersihan lingkungan lsdp wali kota tpa",
    ringkasan: "Dukungan LSDP untuk pengelolaan sampah terpadu Kota Palu.",
  },
  {
    judul: "Menjaga stabilitas harga dan daya beli masyarakat",
    kategori: "Berita",
    slug: "berita-harga",
    kataKunci: "harga pasar inflasi pangan sembako beras tpid ekonomi",
    ringkasan: "Rapat TPID membahas inflasi dan pasokan kebutuhan pokok.",
  },
  {
    judul: "Pertanian perkotaan dan kegiatan menanam di Kawatuna",
    kategori: "Berita",
    slug: "berita-tomat",
    kataKunci: "tomat panen pertanian perkotaan kawatuna pangan pembangunan",
    ringkasan: "Panen perdana tomat urban farming di Kelurahan Kawatuna.",
  },
  {
    judul: "Imbauan kewaspadaan terhadap kualitas udara di Palu",
    ringkasan:
      "Imbauan kesehatan dan penggunaan masker saat kualitas udara menurun.",
    kategori: "Pengumuman",
    slug: "pengumuman-udara",
    kataKunci: "kualitas udara debu polusi masker kesehatan cuaca imbauan",
  },
  {
    judul: "Hasil seleksi kompetensi PPPK Tahap II",
    ringkasan:
      "Lampiran kelulusan formasi guru, tenaga kesehatan, dan tenaga teknis.",
    kategori: "Pengumuman",
    slug: "pengumuman-pppk",
    kataKunci: "pppk p3k asn cpns pns guru tenaga kesehatan teknis drh bkpsdmd",
  },
  {
    judul: "Waspada penipuan aktivasi Identitas Kependudukan Digital",
    ringkasan: "Peringatan resmi Dukcapil terkait modus penipuan aktivasi IKD.",
    kategori: "Pengumuman",
    slug: "pengumuman-ikd",
    kataKunci:
      "ikd identitas kependudukan digital penipuan hoaks ktp digital dukcapil",
  },
  {
    judul: "Layanan kependudukan",
    ringkasan:
      "Kategori layanan KTP-el, Kartu Keluarga, akta, dan dokumen sipil.",
    kategori: "Layanan",
    slug: "layanan-kependudukan",
    kataKunci: "kependudukan catatan sipil dukcapil ktp kk akta kia",
  },
  {
    judul: "Perizinan usaha",
    ringkasan: "Kategori layanan NIB, OSS, dan informasi perizinan DPMPTSP.",
    kategori: "Layanan",
    slug: "layanan-perizinan",
    kataKunci: "perizinan izin usaha nib oss dpmptsp esiga pajak investasi",
  },
  {
    judul: "Pengaduan layanan publik",
    ringkasan:
      "Kategori kanal pelaporan masalah fasilitas kota dan SP4N-LAPOR!.",
    kategori: "Layanan",
    slug: "layanan-pengaduan",
    kataKunci: "pengaduan aduan lapor aspirasi keluhan publik sp4n",
  },
  {
    judul: "Forum koordinasi pembangunan",
    ringkasan:
      "Contoh agenda pembahasan prioritas pembangunan wilayah Kota Palu.",
    kategori: "Informasi",
    slug: "agenda-forum",
    kataKunci: "agenda forum koordinasi musrenbang pembangunan bappeda",
  },
  {
    judul: "Festival budaya Kota Palu",
    ringkasan:
      "Contoh agenda pertunjukan seni, kuliner, dan budaya lokal Palu.",
    kategori: "Informasi",
    slug: "agenda-festival",
    kataKunci: "agenda festival budaya seni wisata kuliner palu",
  },
  {
    judul: "Pelayanan administrasi keliling",
    ringkasan:
      "Contoh agenda layanan jemput bola dokumen kependudukan di kelurahan.",
    kategori: "Informasi",
    slug: "agenda-keliling",
    kataKunci: "agenda pelayanan keliling jemput bola ktp kk kelurahan",
  },
];
