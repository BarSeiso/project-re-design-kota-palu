// ==========================================================================
// 1. KONFIGURASI DASAR & HIDRASI SHELL STATIS (SINGLE SOURCE: sync-shell.mjs)
// ==========================================================================
const durasiSlider = 10000;
const fotoHero = ["Teluk Palu", "Panorama Kota Palu", "Sou Raja"];

const awalan = document.body.dataset.root ?? ".";
const halaman = (nama) => awalan + "/halaman/" + nama + ".html";
const aset = (nama) => awalan + "/assets/" + nama;

function ikon(nama, ukuran = 18) {
  return (
    '<img src="' +
    aset(nama + ".svg") +
    '" alt="" width="' +
    ukuran +
    '" height="' +
    ukuran +
    '">'
  );
}

// Hydrate Pita Siaran Darurat & Sticky Glass Navbar dari markup statis HTML
const modeDemoSiaran =
  new URLSearchParams(window.location.search).get("demo") === "siaran";
const kepala = document.querySelector("#kepala");
const pitaDarurat = document.querySelector(".pita-darurat");

function sinkronTinggiPita() {
  const pitaSticky =
    pitaDarurat &&
    !pitaDarurat.hidden &&
    getComputedStyle(pitaDarurat).position === "sticky";
  const tinggi = pitaSticky ? pitaDarurat.offsetHeight : 0;
  document.documentElement.style.setProperty("--tinggi-pita", tinggi + "px");
}

if (kepala && pitaDarurat) {
  new ResizeObserver(sinkronTinggiPita).observe(pitaDarurat);
  matchMedia("(max-width: 480px)").addEventListener(
    "change",
    sinkronTinggiPita,
  );
}

// ==========================================================================
// 2. EFEK STICKY NAVBAR, MENU MOBILE (HAMBURGER), & DROPDOWN
// ==========================================================================
function perbaruiStatusGulir() {
  if (kepala) kepala.classList.toggle("tergulir", window.scrollY > 36);
}
window.addEventListener("scroll", perbaruiStatusGulir, { passive: true });
perbaruiStatusGulir();

const navBar = kepala?.querySelector(".nav-bar") || null;
const navMenu = kepala?.querySelector("#nav-panel") || null;
const tombolMenu = kepala?.querySelector(".tombol-menu") || null;
const layarDesktop = matchMedia("(min-width: 961px)");
const hoverDesktop = matchMedia(
  "(min-width: 961px) and (hover: hover) and (pointer: fine)",
);
const dropdowns = [...document.querySelectorAll("[data-dropdown]")];

function aturMenu(item, terbuka) {
  item.querySelector("button")?.setAttribute("aria-expanded", String(terbuka));
  const panel = item.querySelector(".dropdown");
  if (panel) panel.inert = !terbuka;
}

function tutupMenuLain(kecuali) {
  dropdowns.forEach((item) => {
    if (item !== kecuali) aturMenu(item, false);
  });
}

function sinkronInertNavMenu() {
  if (!navMenu || !navBar) return;
  navMenu.inert =
    !layarDesktop.matches && !navBar.classList.contains("menu-terbuka");
}

function aturDrawerMobile(terbuka, fokusKeMenu = false) {
  if (!navBar || !tombolMenu) return;
  navBar.classList.toggle("menu-terbuka", terbuka);
  tombolMenu.setAttribute("aria-expanded", String(terbuka));
  tombolMenu.setAttribute(
    "aria-label",
    terbuka ? "Tutup menu navigasi" : "Buka menu navigasi",
  );
  sinkronInertNavMenu();
  if (terbuka && fokusKeMenu) {
    navMenu?.querySelector("a, button")?.focus();
  }
  if (!terbuka) tutupMenuLain(null);
}

tombolMenu?.addEventListener("click", (event) => {
  const sedangTerbuka = tombolMenu.getAttribute("aria-expanded") === "true";
  const dibukaViaKeyboard = event.detail === 0;
  aturDrawerMobile(!sedangTerbuka, !sedangTerbuka && dibukaViaKeyboard);
});

navBar?.addEventListener("focusout", (event) => {
  if (
    !layarDesktop.matches &&
    navBar.classList.contains("menu-terbuka") &&
    !navBar.contains(event.relatedTarget)
  ) {
    aturDrawerMobile(false);
  }
});

layarDesktop.addEventListener("change", (e) => {
  if (e.matches) aturDrawerMobile(false);
  sinkronInertNavMenu();
});
sinkronInertNavMenu();

dropdowns.forEach((item) => {
  const tombol = item.querySelector("button");
  let jedaKeluar;
  aturMenu(item, false);

  item.addEventListener("pointerenter", () => {
    clearTimeout(jedaKeluar);
    if (hoverDesktop.matches) {
      tutupMenuLain(item);
      aturMenu(item, true);
    }
  });

  item.addEventListener("pointerleave", () => {
    if (hoverDesktop.matches) {
      jedaKeluar = setTimeout(() => {
        if (!item.contains(document.activeElement)) aturMenu(item, false);
      }, 100);
    }
  });

  tombol.addEventListener("click", (event) => {
    const terbuka = tombol.getAttribute("aria-expanded") === "true";
    tutupMenuLain(item);
    aturMenu(item, event.detail > 0 && hoverDesktop.matches ? true : !terbuka);
  });

  item.addEventListener("focusout", (event) => {
    if (layarDesktop.matches && !item.contains(event.relatedTarget)) {
      aturMenu(item, false);
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-bar")) {
    tutupMenuLain(null);
    if (navBar?.classList.contains("menu-terbuka")) aturDrawerMobile(false);
  }
});

// Sorotan pil geser pada menu desktop
function pasangSorotanMenu() {
  const menu = kepala?.querySelector(".nav-menu");
  if (!menu) return;
  const terpilih = menu.querySelector(".nav-link.aktif");

  function sorot(item) {
    if (!item || !layarDesktop.matches) {
      menu.classList.remove("bersorot");
      return;
    }
    const kotakMenu = menu.getBoundingClientRect();
    const kotakItem = item.getBoundingClientRect();
    if (!kotakItem.width) return;
    menu.style.setProperty("--awal", kotakItem.left - kotakMenu.left + "px");
    menu.style.setProperty("--panjang", kotakItem.width + "px");
    menu.classList.add("bersorot");
  }

  menu.querySelectorAll(".nav-link").forEach((item) => {
    item.addEventListener("pointerenter", () => sorot(item));
    item.addEventListener("focus", () => sorot(item));
  });

  menu.addEventListener("pointerleave", () => {
    sorot(menu.querySelector(".nav-link:focus-visible") || terpilih);
  });

  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) sorot(terpilih);
  });

  new ResizeObserver(() => sorot(terpilih)).observe(menu);
  if (document.fonts?.ready) document.fonts.ready.then(() => sorot(terpilih));
}
pasangSorotanMenu();

// ==========================================================================
// 3. PANEL DIALOG (PENCARIAN, BANTUAN DARURAT, & KREDIT FOTO)
// ==========================================================================
const lapisanDialog = document.createElement("div");
lapisanDialog.innerHTML = `
<dialog id="pencarian" aria-labelledby="judul-pencarian">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-pencarian" class="sr-saja">Cari layanan dan informasi</h2>
      <form class="form-cari">
        ${ikon("pencarian-panel")}
        <input aria-label="Kata kunci pencarian" placeholder="Cari layanan, pengumuman, berita, atau dokumen…" type="search" autocomplete="off">
      </form>
      <button class="tombol" type="button" data-tutup aria-label="Tutup pencarian">Tutup</button>
    </div>
    <p class="status" id="status-cari" role="status" aria-live="polite"></p>
    <div class="hasil-pencarian"></div>
    <div class="panel-bawah">
      <div class="panel-catatan">
        <span data-panduan-cari>Contoh kata kunci populer</span>
        <span class="catatan-keyboard">↑↓ pilih · Enter buka · ESC tutup</span>
      </div>
      <div class="daftar-pil">
        <button type="button" class="pil" data-contoh="KTP">KTP</button>
        <button type="button" class="pil" data-contoh="NIB">NIB</button>
        <button type="button" class="pil" data-contoh="aduan">aduan</button>
        <button type="button" class="pil" data-contoh="APBD">APBD</button>
      </div>
    </div>
  </div>
</dialog>

<dialog id="darurat" aria-labelledby="judul-darurat">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-darurat">Informasi bantuan darurat</h2>
      <button class="tombol" type="button" data-tutup aria-label="Tutup bantuan darurat">Tutup</button>
    </div>
    <p class="status">Status kanal Kota Palu • periksa rujukan resmi</p>
    <div class="hasil-pencarian">
      <article>
        <span class="tanggal">STATUS</span>
        <div>
          <strong>Operasional 112 di Palu belum terverifikasi</strong>
          <small>Pastikan informasi nomor darurat daerah melalui kanal resmi Pemerintah Kota Palu.</small>
        </div>
      </article>
      <a href="https://palukota.go.id/rumah-sakit/" target="_blank" rel="noopener noreferrer">
        <span class="tanggal">KESEHATAN</span>
        <div>
          <strong>Daftar rumah sakit Kota Palu</strong>
          <small>Lihat daftar fasilitas kesehatan dan alamat di situs Pemkot.</small>
        </div>
        ${ikon("panah-panel")}
      </a>
      <a href="https://laporwalikota.palukota.go.id/pengaduan/form" target="_blank" rel="noopener noreferrer">
        <span class="tanggal">ADUAN</span>
        <div>
          <strong>Lapor masalah layanan publik</strong>
          <small>Gunakan formulir ini untuk aduan fasilitas dan layanan non-darurat.</small>
        </div>
        ${ikon("panah-panel")}
      </a>
    </div>
    <div class="simulasi-siaran"${modeDemoSiaran ? "" : " hidden"}>
      <span>Simulasi Papan Siaran Bencana (Demo Presentasi):</span>
      <div class="daftar-pil" role="group" aria-label="Pilih mode simulasi siaran darurat">
        <button type="button" class="pil aktif" data-mode-siaran="normal" aria-pressed="true">Status Normal</button>
        <button type="button" class="pil" data-mode-siaran="gempa" aria-pressed="false">Simulasi Gempa</button>
        <button type="button" class="pil" data-mode-siaran="cuaca" aria-pressed="false">Simulasi Cuaca</button>
      </div>
    </div>
    <div class="panel-bawah panel-catatan">
      <a href="https://jdih.komdigi.go.id/produk_hukum/view/id/539/t/peraturan+menteri+komunikasi+dan+informatika+nomor+10+tahun+2016+tanggal+15+juli+2016" target="_blank" rel="noopener noreferrer">Lihat regulasi layanan 112 <span aria-hidden="true">↗</span></a>
      <span class="catatan-keyboard">ESC untuk menutup</span>
    </div>
  </div>
</dialog>

<dialog id="kredit" aria-labelledby="judul-kredit">
  <div class="panel">
    <div class="panel-judul">
      <h2 id="judul-kredit">Kredit &amp; lisensi foto</h2>
      <button class="tombol" type="button" data-tutup>Tutup</button>
    </div>
    <p><a href="https://commons.wikimedia.org/wiki/File:Teluk_Palu,_Sulawesi_Tengah.jpg" target="_blank" rel="noopener noreferrer">Teluk Palu · a_rabin</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a></p>
    <p><a href="https://commons.wikimedia.org/wiki/File:Kota_Palu.jpg" target="_blank" rel="noopener noreferrer">Panorama Kota Palu · Fitrianiidris1981</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
    <p><a href="https://commons.wikimedia.org/wiki/File:Sou_Raja_or_Banua_Oge,_Palu,_Central_Sulawesi_2018-09-17_01.jpg" target="_blank" rel="noopener noreferrer">Sou Raja · Crisco 1492</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p>
    <p>Foto disesuaikan ukurannya untuk tata letak halaman.</p>
    <p>Situs ini merupakan prototipe akademik perancangan ulang antarmuka web Pemerintah Kota Palu (bukan portal resmi).</p>
  </div>
</dialog>`;
document.body.append(lapisanDialog);

// Buka tautan eksternal secara aman di tab baru (defense-in-depth melengkapi HTML statis)
document
  .querySelectorAll('a[href^="https://"], a[href^="http://"]')
  .forEach((tautan) => {
    tautan.target = "_blank";
    tautan.rel = "noopener noreferrer";
  });

let pemicuDialog = null;
function bukaDialog(id, pemicu) {
  const target = document.getElementById(id);
  if (!target) return;
  pemicuDialog = pemicu;
  if (navBar?.classList.contains("menu-terbuka")) aturDrawerMobile(false);
  target.showModal();
}

function tutupDialog(dialog) {
  if (dialog?.open) dialog.close();
}

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector("[data-tutup]")
    ?.addEventListener("click", () => tutupDialog(dialog));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) tutupDialog(dialog);
  });

  dialog.addEventListener("close", () => pemicuDialog?.focus());
});

document.querySelectorAll("[data-dialog]").forEach((tombol) => {
  tombol.addEventListener("click", () =>
    bukaDialog(tombol.dataset.dialog, tombol),
  );
});

// Kontrol Tutup Sementara & Simulasi Mode Siaran Pita Darurat
const daftarModeSiaran = {
  normal: {
    label: "DARURAT",
    teks: "Informasi bantuan darurat · periksa status kanal resmi Kota Palu",
    kelas: "",
  },
  gempa: {
    label: "SIAGA GEMPA",
    teks: "SIMULASI BMKG: Gempa M 5,8 dirasakan di Palu · Utamakan evakuasi ke ruang terbuka aman →",
    kelas: "mode-gempa",
  },
  cuaca: {
    label: "WASPADA CUACA",
    teks: "SIMULASI BMKG: Potensi hujan lebat & pasang air laut di pesisir Teluk Palu →",
    kelas: "mode-cuaca",
  },
};

function terapkanModeSiaran(namaMode) {
  if (!pitaDarurat) return;
  const mode = daftarModeSiaran[namaMode] ? namaMode : "normal";
  const info = daftarModeSiaran[mode];
  pitaDarurat.className = "pita-darurat" + (info.kelas ? " " + info.kelas : "");
  pitaDarurat.querySelector("[data-label-pita]").textContent = info.label;
  pitaDarurat.querySelector("[data-teks-pita]").textContent = info.teks;

  document.querySelectorAll("[data-mode-siaran]").forEach((btn) => {
    const dipilih = btn.dataset.modeSiaran === mode;
    btn.classList.toggle("aktif", dipilih);
    btn.setAttribute("aria-pressed", String(dipilih));
  });
}

pitaDarurat?.querySelector(".pita-tutup")?.addEventListener("click", () => {
  pitaDarurat.hidden = true;
  sinkronTinggiPita();
  try {
    sessionStorage.setItem("palu-pita-ditutup", "1");
  } catch {}
});

document.querySelectorAll("[data-mode-siaran]").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    if (!pitaDarurat) return;
    const mode = tombol.dataset.modeSiaran;
    pitaDarurat.hidden = false;
    terapkanModeSiaran(mode);
    sinkronTinggiPita();
    try {
      sessionStorage.removeItem("palu-pita-ditutup");
      sessionStorage.setItem("palu-mode-siaran", mode);
    } catch {}
  });
});

try {
  const modeTersimpan = modeDemoSiaran
    ? sessionStorage.getItem("palu-mode-siaran") || "normal"
    : "normal";
  terapkanModeSiaran(modeTersimpan);
  if (pitaDarurat && sessionStorage.getItem("palu-pita-ditutup") === "1") {
    pitaDarurat.hidden = true;
  }
} catch {}
sinkronTinggiPita();
requestAnimationFrame(() => kepala?.classList.add("siap-transisi"));

// Pintasan Keyboard Global (Escape untuk menu, Ctrl+K untuk pencarian)
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    const tombolCari = kepala?.querySelector("[data-cari]") || null;
    if (panelCari?.open) {
      inputCari.focus();
      inputCari.select();
    } else if (panelCari) {
      bukaPencarian("semua", tombolCari);
    }
    return;
  }

  if (event.key === "Escape") {
    const dropdownTerbuka = dropdowns.find(
      (item) =>
        item.querySelector("button")?.getAttribute("aria-expanded") === "true",
    );
    if (dropdownTerbuka) {
      aturMenu(dropdownTerbuka, false);
      dropdownTerbuka.querySelector("button")?.focus();
    } else if (navBar?.classList.contains("menu-terbuka")) {
      aturDrawerMobile(false);
      tombolMenu?.focus();
    }
  }
});

// ==========================================================================
// 4. LOGIKA PENCARIAN INSTAN & NAVIGASI KEYBOARD
// ==========================================================================
const panelCari = document.querySelector("#pencarian");
const inputCari = panelCari.querySelector("input");
const daftarHasil = panelCari.querySelector(".hasil-pencarian");
let jenisCari = "semua";
let indeksAktif = 0;

function perbaruiSorotanHasil() {
  const daftarTautan = [...daftarHasil.querySelectorAll("a")];
  daftarTautan.forEach((tautan, i) => {
    tautan.classList.toggle("aktif", i === indeksAktif);
  });
  if (daftarTautan[indeksAktif]) {
    daftarTautan[indeksAktif].scrollIntoView({ block: "nearest" });
  }
}

function cariKonten() {
  const kata = inputCari.value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const sumberPencarian =
    typeof indeksPencarian !== "undefined" ? indeksPencarian : [];
  const hasil = sumberPencarian.filter((item) => {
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
      ? hasil.length + " hasil ditemukan"
      : "Tidak ada hasil. Coba gunakan kata kunci lain."
    : "Akses cepat layanan populer";

  const tampilAksesCepat = jenisCari === "semua" && kata.length === 0;
  const ditampilkan = tampilAksesCepat ? hasil.slice(0, 7) : hasil;

  ditampilkan.forEach((item, indeks) => {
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

    const panah = document.createElement("img");
    panah.src = aset("panah-panel.svg");
    panah.alt = "";
    panah.width = 16;
    panah.height = 16;

    tautan.append(kategori, deskripsi, panah);
    tautan.addEventListener("pointerenter", () => {
      indeksAktif = indeks;
      perbaruiSorotanHasil();
    });
    daftarHasil.append(tautan);
  });

  indeksAktif = ditampilkan.length ? 0 : -1;
  perbaruiSorotanHasil();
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
  const tautanTerpilih = daftarHasil.querySelectorAll("a")[indeksAktif];
  if (tautanTerpilih) tautanTerpilih.click();
});

inputCari.addEventListener("input", cariKonten);
inputCari.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    tutupDialog(panelCari);
    return;
  }

  const daftarTautan = daftarHasil.querySelectorAll("a");
  if (!daftarTautan.length) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    indeksAktif = (indeksAktif + 1) % daftarTautan.length;
    perbaruiSorotanHasil();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    indeksAktif = (indeksAktif - 1 + daftarTautan.length) % daftarTautan.length;
    perbaruiSorotanHasil();
  }
});

panelCari.querySelectorAll("[data-contoh]").forEach((tombol) =>
  tombol.addEventListener("click", () => {
    inputCari.value = tombol.dataset.contoh;
    cariKonten();
    inputCari.focus();
  }),
);

document
  .querySelectorAll("[data-cari]")
  .forEach((tombol) =>
    tombol.addEventListener("click", () =>
      bukaPencarian(tombol.dataset.cari, tombol),
    ),
  );

const cariBerita = document.querySelector("#form-berita");
if (cariBerita) {
  cariBerita.addEventListener("submit", (event) => {
    event.preventDefault();
    bukaPencarian(
      "Berita",
      cariBerita.querySelector("button"),
      cariBerita.querySelector("input").value,
    );
  });
}

// ==========================================================================
// 5. SLIDER FOTO HERO BERANDA
// ==========================================================================
const kurangiGerakan = matchMedia("(prefers-reduced-motion: reduce)");
const slider = document.querySelector(".slider");
if (slider) {
  const foto = [...document.querySelectorAll(".hero-foto img")];
  const indikator = [...slider.querySelectorAll("[data-foto]")];
  const tombolJeda = slider.querySelector("[data-jeda-slider]");
  let indeks = 0;
  let timer;
  let disentuhMouse = false;
  let fokusKeyboard = false;
  let dijedaManual = false;

  function muatFotoHero(nomor) {
    const gambar = foto[nomor];
    if (!gambar || !gambar.dataset.src) return;
    if (gambar.dataset.srcset) {
      gambar.srcset = gambar.dataset.srcset;
      delete gambar.dataset.srcset;
    }
    gambar.src = gambar.dataset.src;
    delete gambar.dataset.src;
  }

  function tampilkanFoto(nomor) {
    const nama = slider.querySelector("[data-nama-foto]");
    indeks = nomor;
    muatFotoHero(nomor);
    foto.forEach((gambar, i) => gambar.classList.toggle("aktif", i === nomor));
    indikator.forEach((butir, i) =>
      butir.setAttribute("aria-current", i === nomor ? "true" : "false"),
    );
    if (nama) nama.textContent = fotoHero[nomor];
  }

  let timerPraMuat;
  function aturTimer() {
    clearTimeout(timer);
    clearTimeout(timerPraMuat);
    if (
      !kurangiGerakan.matches &&
      !disentuhMouse &&
      !fokusKeyboard &&
      !dijedaManual &&
      !document.hidden
    ) {
      const berikut = (indeks + 1) % foto.length;
      timerPraMuat = setTimeout(
        () => {
          muatFotoHero(berikut);
        },
        Math.max(1000, durasiSlider - 1500),
      );
      timer = setTimeout(() => {
        tampilkanFoto(berikut);
        aturTimer();
      }, durasiSlider);
    }
  }

  tombolJeda?.addEventListener("click", () => {
    dijedaManual = !dijedaManual;
    tombolJeda.setAttribute("aria-pressed", String(dijedaManual));
    const label = dijedaManual
      ? "Lanjutkan pergantian foto"
      : "Jeda pergantian foto";
    tombolJeda.setAttribute("aria-label", label);
    tombolJeda.title = label;
    const ikonJeda = tombolJeda.querySelector("span");
    if (ikonJeda) ikonJeda.textContent = dijedaManual ? "▶" : "❚❚";
    aturTimer();
  });

  indikator.forEach((butir, i) =>
    butir.addEventListener("click", () => {
      tampilkanFoto(i);
      aturTimer();
    }),
  );

  const areaHero = document.querySelector(".hero");
  if (areaHero) {
    areaHero.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") {
        disentuhMouse = true;
        aturTimer();
      }
    });
    areaHero.addEventListener("pointerleave", () => {
      disentuhMouse = false;
      aturTimer();
    });
  }

  slider.addEventListener("focusin", (event) => {
    fokusKeyboard = event.target.matches(":focus-visible");
    aturTimer();
  });
  slider.addEventListener("focusout", () => {
    fokusKeyboard = false;
    aturTimer();
  });

  document.addEventListener("visibilitychange", aturTimer);
  kurangiGerakan.addEventListener("change", aturTimer);
  tampilkanFoto(0);
  aturTimer();
}

// ==========================================================================
// 6. FILTER BERITA & TAB 8 KECAMATAN (SOROTAN PIL SEDERHANA)
// ==========================================================================
function pasangSorotanPil(daftarTombol, ubahIsi) {
  const tombol = [...daftarTombol];
  if (!tombol.length) return;

  const grup = tombol[0].parentElement;
  grup.classList.add("kelompok-pil");

  const sorotan = document.createElement("span");
  sorotan.className = "sorotan-pil";
  sorotan.setAttribute("aria-hidden", "true");
  grup.prepend(sorotan);

  let pilihan = grup.querySelector('[aria-pressed="true"]') || tombol[0];

  function posisikanSorotan() {
    sorotan.style.transform =
      "translate3d(" +
      pilihan.offsetLeft +
      "px, " +
      pilihan.offsetTop +
      "px, 0)";
    sorotan.style.width = pilihan.offsetWidth + "px";
    sorotan.style.height = pilihan.offsetHeight + "px";
  }

  const pengamatUkuran = new ResizeObserver(posisikanSorotan);
  pengamatUkuran.observe(grup);
  tombol.forEach((b) => pengamatUkuran.observe(b));
  posisikanSorotan();

  tombol.forEach((button) =>
    button.addEventListener("click", () => {
      if (button === pilihan) return;
      pilihan = button;
      tombol.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      posisikanSorotan();
      ubahIsi(button);
    }),
  );
}

document.querySelectorAll("[data-bagian-berita]").forEach((bagian) => {
  pasangSorotanPil(
    bagian.querySelectorAll("[data-filter-berita]"),
    (button) => {
      const kategori = button.dataset.filterBerita;
      bagian.querySelectorAll("[data-kategori-berita]").forEach((kartu) => {
        kartu.hidden =
          kategori !== "Semua" && kartu.dataset.kategoriBerita !== kategori;
      });
      const jumlah = bagian.querySelector("[data-jumlah-artikel]");
      if (jumlah) {
        jumlah.textContent =
          bagian.querySelectorAll("[data-kategori-berita]:not([hidden])")
            .length + " artikel";
      }
    },
  );
});

const tombolWilayah = document.querySelectorAll("[data-pilih-wilayah]");
if (tombolWilayah.length) {
  pasangSorotanPil(tombolWilayah, (button) => {
    tombolWilayah.forEach((b) => b.classList.toggle("aktif", b === button));
    document.querySelectorAll("[data-wilayah]").forEach((panel) => {
      panel.hidden = panel.dataset.wilayah !== button.dataset.pilihWilayah;
    });
  });
}

// ==========================================================================
// 7. SURVEI PENILAIAN BINTANG (LOCALSTORAGE)
// ==========================================================================
const survei = document.querySelector("#penilaian");
if (survei) {
  const form = survei.querySelector("form");
  const daftarBintang = [...survei.querySelectorAll("[data-bintang]")];
  const tombolKirim = form.querySelector("button");
  const tombolUlangi = survei.querySelector("[data-ulangi]");
  const pesanStatus = survei.querySelector("[role=status]");
  const kunciSimpan = "palu-penilaian-demo";
  let nilaiBintang = 0;

  const svgBintang =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53-4.74-4.62 6.56-.95L12 2.5z"/></svg>';
  daftarBintang.forEach((button) => {
    button.innerHTML = svgBintang;
  });

  function tampilkanBintang(jumlahSorot) {
    daftarBintang.forEach((button, i) => {
      button.classList.toggle("pratinjau", i < jumlahSorot);
      button.classList.toggle("aktif", i < nilaiBintang);
      button.setAttribute("aria-pressed", String(i + 1 === nilaiBintang));
    });
  }

  function pilihBintang(nilai) {
    nilaiBintang = nilai;
    tampilkanBintang(nilai);
    tombolKirim.disabled = nilai === 0;
  }

  function tandaiSelesai() {
    pesanStatus.textContent =
      "Terima kasih atas masukan Anda. Simulasi penilaian tersimpan lokal di browser ini (tidak dikirim ke instansi).";
    tombolUlangi.hidden = false;
    form.hidden = true;
    daftarBintang.forEach((s) => {
      s.disabled = true;
    });
  }

  daftarBintang.forEach((button, i) => {
    button.addEventListener("pointerenter", (event) => {
      if (!button.disabled && event.pointerType === "mouse") {
        tampilkanBintang(i + 1);
      }
    });
    button.addEventListener("click", () => pilihBintang(i + 1));
  });

  survei
    .querySelector(".rating")
    .addEventListener("pointerleave", () => tampilkanBintang(nilaiBintang));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!nilaiBintang) return;
    try {
      localStorage.setItem(
        kunciSimpan,
        JSON.stringify({
          bintang: nilaiBintang,
          masukan: form.elements.masukan.value.trim(),
        }),
      );
      tandaiSelesai();
    } catch {
      pesanStatus.textContent =
        "Penilaian demo tidak dapat disimpan pada mode browser ini.";
    }
  });

  tombolUlangi.addEventListener("click", () => {
    try {
      localStorage.removeItem(kunciSimpan);
    } catch {
      pesanStatus.textContent = "Data penilaian tidak dapat dihapus.";
      return;
    }
    form.reset();
    form.hidden = false;
    tombolUlangi.hidden = true;
    daftarBintang.forEach((s) => {
      s.disabled = false;
    });
    pilihBintang(0);
    pesanStatus.textContent =
      "Pilih satu bintang untuk mengaktifkan tombol Kirim.";
    daftarBintang[0].focus();
  });

  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunciSimpan));
    if (tersimpan?.bintang >= 1 && tersimpan.bintang <= 5) {
      pilihBintang(tersimpan.bintang);
      tandaiSelesai();
    }
  } catch {
    /* Abaikan jika akses penyimpanan dibatasi browser */
  }
}

// ==========================================================================
// 8. PENANDA BAGIAN AKTIF DI PROFIL & PETA INTERAKTIF WILAYAH
// ==========================================================================
const tautanProfil = [
  ...document.querySelectorAll('[aria-label="Tautan bagian profil"] a'),
];
if (tautanProfil.length) {
  const bagian = tautanProfil
    .map((tautan) => document.querySelector(tautan.hash))
    .filter(Boolean);

  function setTautanProfilAktif(hashTarget) {
    tautanProfil.forEach((tautan) => {
      if (tautan.hash === hashTarget) {
        tautan.setAttribute("aria-current", "location");
      } else {
        tautan.removeAttribute("aria-current");
      }
    });
  }

  if (bagian.length) {
    setTautanProfilAktif("#" + bagian[0].id);
    const pengamatProfil = new IntersectionObserver(
      (entries) => {
        const terlihat = entries.find((e) => e.isIntersecting);
        if (terlihat) {
          setTautanProfilAktif("#" + terlihat.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    bagian.forEach((elemen) => pengamatProfil.observe(elemen));
  }
}

const kontrolPeta = document.querySelectorAll("[data-kecamatan]");
let wilayahDipilih = null;

function tandaiPeta(nomor) {
  kontrolPeta.forEach((kontrol) => {
    kontrol.classList.toggle("tersorot", kontrol.dataset.kecamatan === nomor);
    kontrol.setAttribute(
      "aria-pressed",
      String(kontrol.dataset.kecamatan === wilayahDipilih),
    );
  });
}

kontrolPeta.forEach((kontrol) => {
  const nomor = kontrol.dataset.kecamatan;
  kontrol.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && hoverDesktop.matches)
      tandaiPeta(nomor);
  });
  kontrol.addEventListener("pointerleave", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("focus", () => tandaiPeta(nomor));
  kontrol.addEventListener("blur", () => tandaiPeta(wilayahDipilih));
  kontrol.addEventListener("click", () => {
    wilayahDipilih = wilayahDipilih === nomor ? null : nomor;
    tandaiPeta(wilayahDipilih);
  });
});

// Bungkus panah tautan agar animasi geser halus saat di-hover
document.querySelectorAll(".baca").forEach((tautan) => {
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
