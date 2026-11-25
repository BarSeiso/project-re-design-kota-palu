// Ubah durasi atau nama foto di bagian ini.
const durasiSlider = 10000;
const fotoHero = ["Teluk Palu", "Panorama Kota Palu", "Sou Raja"];
const awalan = document.body.dataset.root || ".";
const aktif = document.body.dataset.menu || "beranda";
const halaman = (nama) => awalan + "/halaman/" + nama + ".html";
const aset = (nama) => awalan + "/assets/" + nama;
const beranda = awalan + "/index.html";
function ikon(nama) {
  return '<img src="' + aset(nama + ".svg") + '" alt="">';
}
const merek =
  '<a class="merek" href="' +
  beranda +
  '"><img src="' +
  aset("logo.png") +
  '" alt=""><span><small>PEMERINTAH</small><strong>Kota Palu</strong></span></a>';

function tautanMenu(nama, url, menu) {
  const sekarang = aktif === menu;
  return (
    '<a class="nav-link' +
    (sekarang ? ' aktif" aria-current="page' : "") +
    '" href="' +
    url +
    '">' +
    nama +
    "</a>"
  );
}

function dropdown(nama, kunci, daftar) {
  const tautan = daftar
    .map(([label, slug]) => '<a href="' + halaman(slug) + '">' + label + "</a>")
    .join("");
  return (
    '<div class="nav-item" data-dropdown><button class="nav-link' +
    (aktif === kunci ? " aktif" : "") +
    '" aria-expanded="false" aria-controls="menu-' +
    kunci +
    '">' +
    nama +
    " ▾</button>" +
    '<div class="dropdown" id="menu-' +
    kunci +
    '" hidden><div>' +
    tautan +
    "</div></div></div>"
  );
}

const kepala = document.querySelector("#kepala");
kepala.innerHTML =
  (aktif === "beranda"
    ? '<div class="pita-darurat"><button class="wadah" data-dialog="darurat"><span class="label-darurat">● DARURAT</span> Informasi bantuan darurat · periksa status kanal resmi Kota Palu</button></div>'
    : "") +
  '<nav class="navigasi wadah" aria-label="Navigasi utama"><div class="nav-bar kaca">' +
  merek +
  '<div class="nav-menu">' +
  tautanMenu("Beranda", beranda, "beranda") +
  dropdown("Profil", "profil", [
    ["Profil Kota Palu", "profil"],
    ["Wilayah administrasi", "wilayah"],
  ]) +
  tautanMenu("Layanan", halaman("layanan"), "layanan") +
  dropdown("Informasi", "informasi", [
    ["Pengumuman & Edaran", "pengumuman"],
    ["Agenda Kota", "agenda"],
    ["Transparansi & Dokumen", "dokumen"],
  ]) +
  tautanMenu("Berita", halaman("berita"), "berita") +
  '</div><button class="nav-cari" data-cari="semua">' +
  ikon("pencarian") +
  "Cari layanan & informasi</button></div></nav>";

const footer = document.querySelector("#footer");
footer.innerHTML =
  '<div class="wadah"><div class="empat"><section>' +
  merek +
  '<p>Portal pelayanan dan informasi publik Pemerintah Kota Palu.</p><p>Jl. Balai Kota Timur No. 1, Tanamodindi Mantikulore, Kota Palu, Sulawesi Tengah</p><a href="https://palukota.go.id/">Kanal resmi · palukota.go.id</a></section>' +
  '<section><h2>Layanan digital</h2><nav aria-label="Layanan digital"><a href="' +
  halaman("kependudukan") +
  '">Dokumen kependudukan</a><a href="' +
  halaman("layanan-perizinan") +
  '">Perizinan usaha</a><a href="https://palukota.go.id/layanan-ppid/">Informasi publik / PPID ↗</a><a href="https://jdih.palukota.go.id/">Produk hukum / JDIH ↗</a><a href="' +
  halaman("pengaduan") +
  '">Lapor masalah di Palu</a></nav></section>' +
  '<section><h2>Portal terintegrasi</h2><nav aria-label="Portal terintegrasi"><a href="https://indonesia.go.id/">Pemerintah Indonesia ↗</a><a href="https://sultengprov.go.id/">Provinsi Sulawesi Tengah ↗</a><a href="https://www.lapor.go.id/">SP4N-LAPOR! ↗</a><a href="https://palukota.bps.go.id/">BPS Kota Palu ↗</a></nav></section>' +
  `<section>
    <h2>Terhubung dengan kami</h2>
    <p>Ikuti informasi dan kegiatan Kota Palu melalui media sosial.</p>
    <div class="sosial">
      <a href="https://www.instagram.com/palu.kota/" aria-label="Instagram">${ikon("instagram")}</a>
      <a href="https://www.facebook.com/PaluMantap" aria-label="Facebook">${ikon("facebook")}</a>
      <a href="https://www.youtube.com/@DISKOMINFOSANTIKKOTAPALU" aria-label="YouTube">${ikon("youtube")}</a>
      <a href="https://twitter.com/pemkotpalu/" aria-label="X">${ikon("x")}</a>
    </div>
  </section></div>` +
  '<div class="footer-akhir"><span>© Pemerintah Kota Palu. Dikelola oleh Diskominfo Kota Palu.</span><button class="kredit-tombol" data-dialog="kredit">Kredit foto ↗</button></div></div>';

// Mouse membuka dropdown dengan hover. Klik dan keyboard memakai tombol yang sama.
const menuDesktop = matchMedia("(hover: hover) and (pointer: fine)");
const dropdowns = [...document.querySelectorAll("[data-dropdown]")];
function aturMenu(item, terbuka) {
  item.querySelector("button").setAttribute("aria-expanded", terbuka);
  item.querySelector(".dropdown").inert = !terbuka;
}
function tutupMenuLain(kecuali) {
  dropdowns.forEach((item) => {
    if (item !== kecuali) aturMenu(item, false);
  });
}
dropdowns.forEach((item) => {
  const tombol = item.querySelector("button");
  let jedaKeluar;
  aturMenu(item, false);
  item.querySelector(".dropdown").hidden = false;
  item.addEventListener("pointerenter", () => {
    clearTimeout(jedaKeluar);
    if (menuDesktop.matches) {
      tutupMenuLain(item);
      aturMenu(item, true);
    }
  });
  item.addEventListener("pointerleave", () => {
    if (menuDesktop.matches) {
      // Beri waktu saat pointer bergerak diagonal dari tombol ke daftar.
      jedaKeluar = setTimeout(() => {
        if (!item.contains(document.activeElement)) aturMenu(item, false);
      }, 90);
    }
  });
  tombol.addEventListener("click", (event) => {
    const terbuka = tombol.getAttribute("aria-expanded") === "true";
    tutupMenuLain(item);
    aturMenu(item, event.detail > 0 && menuDesktop.matches ? true : !terbuka);
  });
  item.addEventListener("focusout", (event) => {
    if (!item.contains(event.relatedTarget)) aturMenu(item, false);
  });
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-dropdown]")) tutupMenuLain(null);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const terbuka = dropdowns.find(
    (item) => item.querySelector("button").getAttribute("aria-expanded") === "true",
  );
  if (terbuka) {
    aturMenu(terbuka, false);
    terbuka.querySelector("button").focus();
  }
});

const lapisan = document.createElement("div");
lapisan.innerHTML = `
<dialog id="pencarian" aria-labelledby="judul-pencarian"><div class="panel">
  <div class="panel-judul">
    <h2 id="judul-pencarian" class="sr-saja">Cari layanan dan informasi</h2>
    <form class="form-cari">${ikon("pencarian-panel")}<input aria-label="Kata kunci" placeholder="Cari layanan, pengumuman, berita, atau dokumen…" type="search"></form>
    <button class="tombol" type="button" data-tutup aria-label="Tutup pencarian">ESC</button>
  </div>
  <p class="status" id="status-cari" role="status"></p><div class="hasil-pencarian"></div>
  <div class="panel-bawah">
    <div class="panel-catatan"><span data-panduan-cari>Contoh kata kunci</span><span>ESC untuk menutup</span></div>
    <div class="daftar-pil"><button class="pil" data-contoh="KTP">KTP</button><button class="pil" data-contoh="NIB">NIB</button><button class="pil" data-contoh="aduan">aduan</button><button class="pil" data-contoh="tidak ada hasil">Tanpa hasil</button></div>
  </div>
</div></dialog>
<dialog id="darurat" aria-labelledby="judul-darurat"><div class="panel">
  <div class="panel-judul"><h2 id="judul-darurat">Informasi bantuan darurat</h2><button class="tombol" type="button" data-tutup aria-label="Tutup bantuan darurat">ESC</button></div>
  <p class="status">Status kanal Kota Palu • belum terverifikasi</p>
  <div class="hasil-pencarian"><article><span class="tanggal">STATUS</span><div><strong>Operasional 112 di Palu belum terverifikasi</strong><small>Periksa informasi resmi sebelum menggunakan nomor tersebut.</small></div></article>
  <a href="https://palukota.go.id/rumah-sakit/"><span class="tanggal">KESEHATAN</span><div><strong>Daftar rumah sakit Kota Palu</strong><small>Lihat daftar dan alamat di situs Pemkot.</small></div>${ikon("panah-panel")}</a>
  <a href="https://laporwalikota.palukota.go.id/pengaduan/form"><span class="tanggal">ADUAN</span><div><strong>Lapor masalah layanan publik</strong><small>Untuk aduan non-darurat.</small></div>${ikon("panah-panel")}</a></div>
  <div class="panel-bawah panel-catatan"><a href="https://jdih.komdigi.go.id/produk_hukum/view/id/539/t/peraturan+menteri+komunikasi+dan+informatika+nomor+10+tahun+2016+tanggal+15+juli+2016">Lihat aturan layanan 112 ↗</a><span>ESC untuk menutup</span></div>
</div></dialog>
<dialog id="kredit" aria-labelledby="judul-kredit"><div class="panel">
  <div class="panel-judul"><h2 id="judul-kredit">Kredit foto</h2><button class="tombol" data-tutup>Tutup</button></div>
  <p><a href="https://commons.wikimedia.org/wiki/File:Teluk_Palu,_Sulawesi_Tengah.jpg">Teluk Palu · a_rabin</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></p>
  <p><a href="https://commons.wikimedia.org/wiki/File:Kota_Palu.jpg">Panorama Kota Palu · Fitrianiidris1981</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
  <p><a href="https://commons.wikimedia.org/wiki/File:Sou_Raja_or_Banua_Oge,_Palu,_Central_Sulawesi_2018-09-17_01.jpg">Sou Raja · Crisco 1492</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
  <p>Foto dipotong untuk menyesuaikan tata letak.</p>
</div></dialog>`;
document.body.append(lapisan);
document.querySelectorAll('a[href^="https://"]').forEach((tautan) => {
  tautan.target = "_blank";
  tautan.rel = "noopener noreferrer";
});

// Dialog bawaan browser menangani Escape dan menjaga fokus di dalam panel.
let pemicuDialog;
const kurangiGerakan = matchMedia("(prefers-reduced-motion: reduce)");
function bukaDialog(id, pemicu) {
  pemicuDialog = pemicu;
  document.getElementById(id).showModal();
}
async function tutupDialog(dialog) {
  if (!dialog.open || dialog.classList.contains("menutup")) return;
  if (dialog.id === "pencarian" && !kurangiGerakan.matches) {
    dialog.classList.add("menutup");
    await Promise.allSettled(dialog.getAnimations({ subtree: true }).map(animasi => animasi.finished));
  }
  dialog.close();
  dialog.classList.remove("menutup");
}
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector("[data-tutup]")
    .addEventListener("click", () => tutupDialog(dialog));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) tutupDialog(dialog);
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    tutupDialog(dialog);
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    tutupDialog(dialog);
  });
  dialog.addEventListener("close", () => pemicuDialog?.focus());
});
document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () =>
    bukaDialog(button.dataset.dialog, button),
  );
});

const panelCari = document.querySelector("#pencarian");
const inputCari = panelCari.querySelector("input");
const daftarHasil = panelCari.querySelector(".hasil-pencarian");
let jenisCari = "semua";
function cariKonten() {
  const kata = inputCari.value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const hasil = indeksPencarian.filter((item) => {
    const isi = (
      item.judul +
      " " +
      item.kategori +
      " " +
      item.kataKunci
    ).toLowerCase();
    const cocokJenis =
      jenisCari === "semua" ||
      (item.kategori === "Berita" && item.slug !== "berita");
    return cocokJenis && kata.every((k) => isi.includes(k));
  });
  daftarHasil.replaceChildren();
  panelCari.querySelector("#status-cari").textContent = kata.length
    ? hasil.length
      ? hasil.length + " hasil"
      : "Tidak ada hasil. Coba kata kunci lain."
    : "Akses cepat";
  const tampilAksesCepat = jenisCari === "semua" && kata.length === 0;
  const ditampilkan = tampilAksesCepat ? hasil.slice(0, 7) : hasil;
  ditampilkan.forEach((item) => {
    const tautan = document.createElement("a");
    tautan.href = halaman(item.slug);
    const kategori = document.createElement("span");
    kategori.className = "tanggal";
    kategori.textContent = item.kategori;
    const deskripsi = document.createElement("div");
    const judul = document.createElement("strong");
    judul.textContent =
      tampilAksesCepat && item.judulCepat ? item.judulCepat : item.judul;
    deskripsi.append(judul);
    if (item.ringkasan) {
      const ringkasan = document.createElement("small");
      ringkasan.textContent = item.ringkasan;
      deskripsi.append(ringkasan);
    }
    tautan.append(kategori, deskripsi);
    const panah = document.createElement("img");
    panah.src = aset("panah-panel.svg");
    panah.alt = "";
    tautan.append(panah);
    daftarHasil.append(tautan);
  });
}
function bukaPencarian(jenis, pemicu, kata = "") {
  jenisCari = jenis;
  inputCari.value = kata;
  panelCari.querySelector("#judul-pencarian").textContent =
    jenis === "Berita" ? "Cari berita" : "Cari layanan dan informasi";
  panelCari.querySelector("[data-contoh]").parentElement.hidden =
    jenis === "Berita";
  panelCari.querySelector("[data-panduan-cari]").hidden = jenis === "Berita";
  inputCari.placeholder =
    jenis === "Berita"
      ? "Cari judul atau kata kunci berita…"
      : "Cari layanan, pengumuman, berita, atau dokumen…";
  cariKonten();
  bukaDialog("pencarian", pemicu);
  inputCari.focus({ preventScroll: true });
}
panelCari.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  cariKonten();
});
inputCari.addEventListener("input", cariKonten);
panelCari.querySelectorAll("[data-contoh]").forEach((button) =>
  button.addEventListener("click", () => {
    inputCari.value = button.dataset.contoh;
    cariKonten();
    inputCari.focus();
  }),
);
document
  .querySelectorAll("[data-cari]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      bukaPencarian(button.dataset.cari, button),
    ),
  );
const cariBerita = document.querySelector("#form-berita");
if (cariBerita)
  cariBerita.addEventListener("submit", (event) => {
    event.preventDefault();
    bukaPencarian(
      "Berita",
      cariBerita.querySelector("button"),
      cariBerita.querySelector("input").value,
    );
  });

// Memilih foto memulai ulang hitungan slider.
const slider = document.querySelector(".slider");
if (slider) {
  const foto = [...document.querySelectorAll(".hero-foto img")];
  const indikator = [...slider.querySelectorAll("[data-foto]")];
  const gerakanMinimum = matchMedia("(prefers-reduced-motion: reduce)");
  let indeks = 0,
    timer,
    disentuhMouse = false,
    fokusKeyboard = false;
  function tampilkanFoto(nomor) {
    const nama = slider.querySelector("[data-nama-foto]");
    if (nomor !== indeks && !gerakanMinimum.matches) {
      nama.getAnimations().forEach((animasi) => animasi.cancel());
      nama.animate([{ opacity: 0, transform: "translateY(2px)" }, { opacity: 1, transform: "none" }], { duration: 250 });
    }
    indeks = nomor;
    foto.forEach((gambar, i) => gambar.classList.toggle("aktif", i === nomor));
    indikator.forEach((butir, i) =>
      butir.setAttribute("aria-current", i === nomor ? "true" : "false"),
    );
    nama.textContent = fotoHero[nomor];
  }
  function aturTimer() {
    clearTimeout(timer);
    if (!gerakanMinimum.matches && !disentuhMouse && !fokusKeyboard && !document.hidden) {
      timer = setTimeout(() => {
        tampilkanFoto((indeks + 1) % foto.length);
        aturTimer();
      }, durasiSlider);
    }
  }
  indikator.forEach((butir, i) =>
    butir.addEventListener("click", () => {
      tampilkanFoto(i);
      aturTimer();
    }),
  );
  const area = document.querySelector(".hero");
  area.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      disentuhMouse = true;
      aturTimer();
    }
  });
  area.addEventListener("pointerleave", () => {
    disentuhMouse = false;
    aturTimer();
  });
  slider.addEventListener("focusin", (event) => {
    fokusKeyboard = event.target.matches(":focus-visible");
    aturTimer();
  });
  slider.addEventListener("focusout", () => {
    fokusKeyboard = false;
    aturTimer();
  });
  document.addEventListener("visibilitychange", aturTimer);
  gerakanMinimum.addEventListener("change", aturTimer);
  tampilkanFoto(0);
  aturTimer();
}

function tampilkanLembut(elemen, durasi) {
  if (!kurangiGerakan.matches) elemen.animate([{ opacity: 0 }, { opacity: 1 }], durasi);
}

function pasangSorotanPil(tombol, ubahIsi, pantulan = false) {
  const grup = tombol[0].parentElement;
  grup.classList.add("kelompok-pil");
  const sorotan = document.createElement("span");
  sorotan.className = "sorotan-pil";
  sorotan.setAttribute("aria-hidden", "true");
  grup.prepend(sorotan);
  let pilihan = grup.querySelector('[aria-pressed="true"]');
  function posisikanSorotan() {
    sorotan.style.left = pilihan.offsetLeft + "px";
    sorotan.style.top = pilihan.offsetTop + "px";
    sorotan.style.width = pilihan.offsetWidth + "px";
    sorotan.style.height = pilihan.offsetHeight + "px";
  }
  const ukuran = new ResizeObserver(posisikanSorotan);
  ukuran.observe(grup);
  tombol.forEach(button => ukuran.observe(button));
  posisikanSorotan();
  tombol.forEach(button => button.addEventListener("click", () => {
    if (button === pilihan) return;
    const awal = sorotan.getBoundingClientRect();
    const sebaris = pilihan.offsetTop === button.offsetTop;
    const sebelumnya = pilihan;
    pilihan = button;
    button.getAnimations({ subtree: true }).forEach(animasi => animasi.cancel());
    sorotan.getAnimations().forEach(animasi => animasi.cancel());
    tombol.forEach(b => b.setAttribute("aria-pressed", b === button));
    posisikanSorotan();
    if (sebaris && !kurangiGerakan.matches) {
      const akhir = sorotan.getBoundingClientRect();
      const jarak = akhir.left - awal.left;
      const langkah = [
        { transform: "translateX(" + -jarak + "px)", width: awal.width + "px" },
        { transform: "translateX(0)", width: akhir.width + "px" }
      ];
      if (pantulan) {
        // Batasi pantulan agar pilihan yang jauh tetap berhenti dengan lembut.
        const lebih = Math.sign(jarak) * Math.min(Math.abs(jarak) * 0.08, 8);
        langkah[0].easing = "cubic-bezier(.2, .75, .25, 1)";
        langkah.splice(1, 0,
          { transform: "translateX(" + lebih + "px)", width: akhir.width + "px", offset: 0.64, easing: "ease-in-out" },
          { transform: "translateX(" + (-lebih * 0.23) + "px)", width: akhir.width + "px", offset: 0.85, easing: "ease-out" }
        );
      }
      sorotan.animate(langkah, pantulan ? 360 : { duration: 220, easing: "ease-out" });
    } else {
      if (!kurangiGerakan.matches) {
        sebelumnya.animate([
          { backgroundColor: "#cfe5fa" },
          { backgroundColor: "transparent" }
        ], 160);
      }
      if (pantulan && !kurangiGerakan.matches) {
        sorotan.animate([
          { opacity: 0, transform: "scale(.94)", easing: "ease-out" },
          { opacity: 1, transform: "scale(1.025)", offset: 0.65, easing: "ease-out" },
          { opacity: 1, transform: "scale(1)" }
        ], 280);
      } else {
        tampilkanLembut(sorotan, 160);
      }
    }
    ubahIsi(button);
  }));
}

document.querySelectorAll("[data-bagian-berita]").forEach((bagian) => {
  pasangSorotanPil(bagian.querySelectorAll("[data-filter-berita]"), (button) => {
    const kategori = button.dataset.filterBerita;
    bagian.querySelectorAll("[data-kategori-berita]").forEach((card) => {
      const tersembunyi = card.hidden;
      card.hidden =
        kategori !== "Semua" && card.dataset.kategoriBerita !== kategori;
      if (card.hidden) card.getAnimations().forEach(animasi => animasi.cancel());
      if (tersembunyi && !card.hidden) tampilkanLembut(card, 160);
    });
    const jumlah = bagian.querySelector("[data-jumlah-artikel]");
    if (jumlah)
      jumlah.textContent =
        bagian.querySelectorAll("[data-kategori-berita]:not([hidden])").length +
        " artikel";
  });
});
const tombolWilayah = document.querySelectorAll("[data-pilih-wilayah]");
if (tombolWilayah.length) {
  pasangSorotanPil(tombolWilayah, (button) => {
    tombolWilayah.forEach(b => b.classList.toggle("aktif", b === button));
    document.querySelectorAll("[data-wilayah]").forEach((panel) => {
      panel.getAnimations().forEach(animasi => animasi.cancel());
      panel.hidden = panel.dataset.wilayah !== button.dataset.pilihWilayah;
      if (!panel.hidden) tampilkanLembut(panel, 170);
    });
  }, true);
}

const survei = document.querySelector("#penilaian");
if (survei) {
  const form = survei.querySelector("form");
  const stars = [...survei.querySelectorAll("[data-bintang]")];
  const kirim = form.querySelector("button");
  const ulangi = survei.querySelector("[data-ulangi]");
  const pesan = survei.querySelector("[role=status]");
  const kunci = "palu-penilaian-demo";
  let bintang = 0;
  function gambarBintang(nilai) {
    stars.forEach((button, i) => {
      button.innerHTML = i < nilai ? "★" : ikon("bintang-penilaian");
      button.classList.toggle("aktif", i < nilai);
      button.setAttribute("aria-pressed", i + 1 === bintang);
    });
  }
  function aturBintang(nilai) {
    bintang = nilai;
    gambarBintang(nilai);
    kirim.disabled = nilai === 0;
  }
  function selesai() {
    pesan.textContent = "Terima kasih. Penilaian demo disimpan di browser ini.";
    ulangi.hidden = false;
    form.hidden = true;
    stars.forEach((s) => {
      s.disabled = true;
    });
  }
  stars.forEach((button, i) => {
    button.addEventListener("pointerenter", event => {
      if (!button.disabled && event.pointerType === "mouse" && menuDesktop.matches) gambarBintang(i + 1);
    });
    button.addEventListener("click", () => {
      aturBintang(i + 1);
      button.getAnimations().forEach(animasi => animasi.cancel());
      if (!kurangiGerakan.matches) button.animate([
        { transform: "scale(.94)" }, { transform: "scale(1.1)", offset: .55 }, { transform: "scale(1)" }
      ], {duration: 220, easing: "ease-out"});
    });
  });
  survei.querySelector(".rating").addEventListener("pointerleave", () => gambarBintang(bintang));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bintang) return;
    try {
      localStorage.setItem(
        kunci,
        JSON.stringify({
          bintang,
          masukan: form.elements.masukan.value.trim(),
        }),
      );
      selesai();
    } catch {
      pesan.textContent = "Penilaian demo tidak dapat disimpan di browser ini.";
    }
  });
  ulangi.addEventListener("click", () => {
    try {
      localStorage.removeItem(kunci);
    } catch {
      pesan.textContent =
        "Penilaian tersimpan tidak dapat dihapus dari browser ini.";
      return;
    }
    form.reset();
    form.hidden = false;
    ulangi.hidden = true;
    stars.forEach((s) => {
      s.disabled = false;
    });
    aturBintang(0);
    pesan.textContent = "Pilih satu bintang untuk mengaktifkan tombol Kirim.";
    stars[0].focus();
  });
  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunci));
    if (tersimpan?.bintang >= 1 && tersimpan.bintang <= 5) {
      aturBintang(tersimpan.bintang);
      selesai();
    }
  } catch {
    /* Form demo masih bisa dibuka saat penyimpanan browser dibatasi. */
  }
}

// Peta lensa: merah menggeser foto ke samping, hijau ke atas/bawah.
// Abu-abu di tengah menjaga bagian di belakang tulisan tetap tenang.
function buatPetaLensa(lebar, tinggi, radius) {
  const kanvas = document.createElement("canvas");
  kanvas.width = lebar;
  kanvas.height = tinggi;
  const kuas = kanvas.getContext("2d");
  const peta = kuas.createImageData(lebar, tinggi);
  const tepi = Math.min(13, radius * .65);
  for (let y = 0; y < tinggi; y++) {
    for (let x = 0; x < lebar; x++) {
      const dx = x - Math.max(radius, Math.min(x, lebar - radius));
      const dy = y - Math.max(radius, Math.min(y, tinggi - radius));
      const jarak = Math.hypot(dx, dy);
      const kedalaman = radius - jarak;
      const bias = kedalaman >= 0 && kedalaman < tepi ? Math.sin(Math.PI * kedalaman / tepi) : 0;
      const i = (y * lebar + x) * 4;
      peta.data[i] = 128 + 127 * bias * dx / (jarak || 1);
      peta.data[i + 1] = 128 + 127 * bias * dy / (jarak || 1);
      peta.data[i + 2] = 128;
      peta.data[i + 3] = 255;
    }
  }
  kuas.putImageData(peta, 0, 0);
  return kanvas.toDataURL();
}

function pasangKaca() {
  const kontrol = document.querySelectorAll(".nav-bar, .hero-aksi button.kaca, .slider");
  const minimum = matchMedia("(prefers-reduced-motion: reduce)");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "definisi-lensa");
  svg.setAttribute("aria-hidden", "true");
  document.body.append(svg);

  kontrol.forEach((elemen, nomor) => {
    elemen.classList.add("lensa");
    const id = "bias-kaca-" + nomor;
    const filter = document.createElementNS(svg.namespaceURI, "filter");
    filter.id = id;
    filter.setAttribute("color-interpolation-filters", "sRGB");
    filter.setAttribute("filterUnits", "userSpaceOnUse");
    filter.setAttribute("x", "0");
    filter.setAttribute("y", "0");
    filter.innerHTML = '<feImage result="peta" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="peta" scale="-54" xChannelSelector="R" yChannelSelector="G"/>';
    svg.append(filter);
    const gambar = filter.firstElementChild;
    new ResizeObserver(() => {
      const w = elemen.offsetWidth, h = elemen.offsetHeight;
      if (!w || !h) return;
      const radius = Math.min(parseFloat(getComputedStyle(elemen).borderTopLeftRadius), h / 2, w / 2);
      filter.setAttribute("width", w);
      filter.setAttribute("height", h);
      gambar.setAttribute("width", w);
      gambar.setAttribute("height", h);
      gambar.setAttribute("href", buatPetaLensa(w, h, radius));
      elemen.style.setProperty("--bias", "url(#" + id + ")");
    }).observe(elemen);

    let frame = 0;
    elemen.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !menuDesktop.matches || minimum.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const posisi = elemen.getBoundingClientRect();
        elemen.style.setProperty("--cahaya", (event.clientX - posisi.left) + "px");
      });
    });
    elemen.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      elemen.style.removeProperty("--cahaya");
    });
  });
}

function pasangSorotanMenu() {
  const menu = document.querySelector(".nav-menu");
  const terpilih = menu.querySelector(".aktif");
  function sorot(item) {
    if (!item) return;
    const kotak = item.getBoundingClientRect();
    menu.style.setProperty("--awal", (kotak.left - menu.getBoundingClientRect().left) + "px");
    menu.style.setProperty("--panjang", kotak.width + "px");
    menu.classList.add("bersorot");
  }
  const itemMenu = menu.querySelectorAll(".nav-link");
  itemMenu.forEach((item) => {
    item.addEventListener("pointerenter", () => sorot(item));
    item.addEventListener("focus", () => sorot(item));
  });
  menu.addEventListener("pointerleave", () => sorot(menu.querySelector(".nav-link:focus-visible") || terpilih));
  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) sorot(terpilih);
  });
  new ResizeObserver(() => sorot(terpilih)).observe(menu);
  document.fonts.ready.then(() => sorot(terpilih));
}

pasangKaca();
pasangSorotanMenu();

// Bagian yang melewati seperempat atas layar menjadi pilihan aktif di Profil.
const tautanProfil = [...document.querySelectorAll('[aria-label="Tautan bagian profil"] a')];
if (tautanProfil.length) {
  const bagian = tautanProfil.map(tautan => document.querySelector(tautan.hash));
  function tandaiBagianProfil() {
    let aktif = 0;
    bagian.forEach((elemen, indeks) => {
      if (elemen.getBoundingClientRect().top <= innerHeight * .25 + 1) aktif = indeks;
    });
    tautanProfil.forEach((tautan, indeks) => {
      if (indeks === aktif) tautan.setAttribute("aria-current", "location");
      else tautan.removeAttribute("aria-current");
    });
  }
  const pengamat = new IntersectionObserver(tandaiBagianProfil, {rootMargin: "-24% 0px -75% 0px"});
  bagian.forEach(elemen => pengamat.observe(elemen));
  tandaiBagianProfil();
}

// Nomor yang sama menghubungkan pin peta dan nama dalam legenda.
const kontrolPeta = document.querySelectorAll("[data-kecamatan]");
let wilayahDipilih = null;
function tandaiPeta(nomor) {
  kontrolPeta.forEach(kontrol => {
    kontrol.classList.toggle("tersorot", kontrol.dataset.kecamatan === nomor);
    kontrol.setAttribute("aria-pressed", kontrol.dataset.kecamatan === wilayahDipilih);
  });
}
kontrolPeta.forEach(kontrol => {
  const nomor = kontrol.dataset.kecamatan;
  kontrol.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" && menuDesktop.matches) tandaiPeta(nomor);
  });
  kontrol.addEventListener("pointerleave", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("focus", () => tandaiPeta(nomor));
  kontrol.addEventListener("blur", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("click", () => {
    wilayahDipilih = wilayahDipilih === nomor ? null : nomor;
    tandaiPeta(wilayahDipilih);
  });
});

// Panah dekoratif bergerak sendiri agar isi tautan tetap di tempat.
document.querySelectorAll(".baca").forEach(tautan => {
  const teks = tautan.lastChild;
  if (teks?.nodeType !== Node.TEXT_NODE) return;
  const akhir = teks.textContent.match(/[→↗]\s*$/);
  if (!akhir) return;
  teks.textContent = teks.textContent.slice(0, akhir.index);
  const panah = document.createElement("span");
  panah.className = "panah-tautan";
  panah.setAttribute("aria-hidden", "true");
  panah.textContent = akhir[0].trim();
  tautan.append(panah);
});

