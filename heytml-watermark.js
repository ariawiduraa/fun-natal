/*! HeyTML - lencana logo + "HeyTML" (Patch 279; tulisan P291; ukuran P295) | https://heytml.com */
/*  Santa's Christmas Parcel (christmasparcel): salinan apa adanya dari heytml.com
    resources/watermark/heytml-watermark.js, ditambah satu baris posisi "christmasparcel" di tabel POSISI.
    Dimuat oleh src/ui/watermark.ts hanya bila add-on Hapus Watermark tidak dibeli (features.watermark). */
/*
 * SATU-SATUNYA sumber lencana watermark. ProcessDeployment menyalinnya ke
 * public/heytml-watermark.js di repo website customer dan menyisipkan satu
 * tag <script data-heytml-watermark="1"> sebelum </body> berkas akar desain.
 * Pembeli add-on "Hapus Watermark" menerima versi kosong (ISI_NONAKTIF) dan
 * tag itu dicabut (App\Services\PelepasWatermark).
 *
 * Aturan menulis berkas ini:
 *  - ES5 murni (tanpa let/const/arrow/template string): ikut dimuat apa adanya
 *    di 12 desain, termasuk peramban HP lama.
 *  - Tabel posisi di antara penanda POSISI di bawah WAJIB JSON murni (kutip
 *    ganda, tanpa koma ekor, tanpa komentar) - PHP membacanya untuk overlay
 *    pratinjau Studio (WatermarkHeyTML::posisi), jadi letaknya cuma satu sumber.
 *    d = laptop [kiri, bawah] px, m = HP [kiri, bawah] px,
 *    h = selektor rintangan di bawah lencana (lencana naik di atasnya).
 *  - Ukuran lencana (P295, +-30% lebih besar): tinggi 28px (HP 27px), huruf
 *    14px (HP 13,5px), logo 18px. Contoh lencana di pratinjau Studio
 *    (.studio-wm-lencana di create.blade.php) WAJIB memakai angka yang sama.
 */
(function () {
  'use strict';

  var w = window;
  var d = document;
  if (w.__heytmlWm) {
    return;
  }
  w.__heytmlWm = 1;

  var POSISI = /*POSISI-AWAL*/{
    "_": {"d": [12, 12], "m": [10, 10]},
    "windows95": {"d": [8, 46], "m": [6, 46], "h": "[class*=\"taskbar\"]"},
    "windowsxp": {"d": [8, 38], "m": [6, 38], "h": ".fixed.bottom-0.left-0"},
    "windows10": {"d": [8, 58], "m": [6, 58], "h": ".win10-taskbar"},
    "iphone4": {"d": [12, 12], "m": [10, 10], "h": ".dock"},
    "spotify": {"d": [12, 12], "m": [10, 10], "h": ".fixed.bottom-0.left-0.right-0"},
    "room3d": {"d": [16, 16], "m": [10, 10], "h": ".tour"},
    "adventure": {"d": [12, 12], "m": [12, 12], "h": ".touch-controls > div"},
    "heybloxworld": {"d": [12, 12], "m": [12, 12], "h": "[data-heytml-hindari]"},
    "album": {"d": [12, 12], "m": [10, 10], "h": "[data-heytml-hindari]"},
    "pixelquest": {"d": [12, 12], "m": [12, 12], "h": ".touch-controls .joystick"},
    "sidangquest": {"d": [12, 12], "m": [12, 12], "h": "[data-heytml-hindari]"},
    "journalcarousel": {"d": [12, 12], "m": [10, 10], "h": "[data-heytml-hindari]"},
    "christmasparcel": {"d": [12, 12], "m": [10, 10], "h": ".hud-bottom > *"}
  }/*POSISI-AKHIR*/;

  // var URL_HEYTML = '';

  // var skrip = d.currentScript || d.querySelector('script[data-heytml-watermark]');
  // var desain = (skrip && skrip.getAttribute('data-desain')) || '_';
  // var bahasa = (skrip && skrip.getAttribute('data-bahasa')) === 'en' ? 'en' : 'id';
  // var pos = POSISI[desain] || POSISI._;

  // // P291: tulisan lencana cukup logo + "HeyTML" di semua bahasa; label aksesibilitas tetap lengkap.
  // var TEKS = bahasa === 'en'
  //   ? { label: 'Made with HeyTML (opens heytml.com in a new tab)' }
  //   : { label: 'Dibuat dengan HeyTML (buka heytml.com di tab baru)' };

  // var LOGO = '<svg viewBox="0 0 10 10" width="18" height="18" aria-hidden="true" focusable="false">'
  //   + '<rect width="10" height="10" rx="1.2" fill="#7334F1"/>'
  //   + '<path fill="#fff" fill-rule="evenodd" d="M2 4h4v4H2zM4 2h4v4H4z"/></svg>';

  var CSS = ''
    + ':host{all:initial}'
    + 'a{display:inline-flex;align-items:center;gap:8px;height:28px;padding:0 12px 0 7px;'
    + 'box-sizing:border-box;margin:0;border-radius:999px;background:rgba(17,17,24,.46);'
    + 'border:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.92);'
    + 'font:500 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;'
    + 'letter-spacing:.01em;text-decoration:none;white-space:nowrap;opacity:.72;'
    + '-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);'
    + 'box-shadow:0 1px 6px rgba(0,0,0,.18);pointer-events:auto;cursor:pointer;'
    + '-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent;'
    + 'transition:opacity .2s ease;animation:heytml-wm-muncul .5s ease-out}'
    + 'a:hover,a:focus-visible{opacity:1}'
    + 'a:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}'
    + 'b{font-weight:700}'
    + 'svg{display:block;flex:none}'
    + '@keyframes heytml-wm-muncul{from{opacity:0}to{opacity:.72}}'
    + '@media (pointer:coarse),(max-width:639px){a{height:27px;font-size:13.5px}}'
    + '@media (prefers-reduced-motion:reduce){a{transition:none;animation:none}}'
    + '@media print{a{display:none!important}}';

  var host = null;
  var tubuhDiamati = null;
  var pengamat = null;
  var jadwalPasang = 0;
  var jadwalLetak = 0;
  var terakhir = { left: '', bottom: '' };

  function setel(el, nama, nilai) {
    try {
      el.style.setProperty(nama, nilai, 'important');
    } catch (e) { /* peramban sangat lama: biarkan */ }
  }

  function buat() {
    var el = d.createElement('heytml-watermark');
    if (typeof el.attachShadow !== 'function') {
      return false;
    }
    var akar;
    try {
      akar = el.attachShadow({ mode: 'closed' });
    } catch (e) {
      return false;
    }
    akar.innerHTML = '<style>' + CSS + '</style>'
      + '<a href="' + URL_HEYTML + '" target="_blank" rel="noopener" aria-label="' + TEKS.label + '">'
      + LOGO + '<span><b>HeyTML</b></span></a>';

    var gaya = {
      'position': 'fixed', 'z-index': '2147483000', 'pointer-events': 'none',
      'display': 'block', 'margin': '0', 'padding': '0', 'border': '0',
      'width': 'auto', 'height': 'auto', 'max-width': 'none', 'top': 'auto', 'right': 'auto',
      'transform': 'none', 'opacity': '1', 'visibility': 'visible', 'background': 'transparent'
    };
    for (var k in gaya) {
      if (Object.prototype.hasOwnProperty.call(gaya, k)) {
        setel(el, k, gaya[k]);
      }
    }
    host = el;
    return true;
  }

  function layarHp() {
    var kasar = false;
    try {
      kasar = !!(w.matchMedia && w.matchMedia('(pointer: coarse)').matches);
    } catch (e) { /* abaikan */ }
    return kasar || (w.innerWidth || 1024) < 640;
  }

  // Seberapa tinggi lencana harus naik supaya tidak menutupi rintangan desain
  // (taskbar, dock, tombol sentuh). 0 = tidak ada yang tertindih di posisi dasarnya
  // (rintangan yang seluruhnya di atas/di bawah lencana dibiarkan).
  function tinggiRintangan(kiri, bawah) {
    if (!pos.h) {
      return 0;
    }
    var tinggi = w.innerHeight || d.documentElement.clientHeight || 0;
    if (!tinggi) {
      return 0;
    }
    var lebar = 170;
    var tinggiLencana = 28;
    if (host && host.getBoundingClientRect) {
      var ukuran = host.getBoundingClientRect();
      lebar = ukuran.width || lebar;
      tinggiLencana = ukuran.height || tinggiLencana;
    }
    var kanan = kiri + lebar + 8;
    var atasLencana = tinggi - bawah - tinggiLencana;
    var bawahLencana = tinggi - bawah;
    var daftar;
    try {
      daftar = d.querySelectorAll(pos.h);
    } catch (e) {
      return 0;
    }
    var naik = 0;
    for (var i = 0; i < daftar.length; i++) {
      var el = daftar[i];
      if (host && (el === host || host.contains(el))) {
        continue;
      }
      var r = el.getBoundingClientRect();
      if (!r || r.width < 2 || r.height < 2) {
        continue;
      }
      if (r.top < tinggi * 0.55 || r.top >= tinggi) {
        continue;
      }
      if (r.right <= kiri - 4 || r.left >= kanan) {
        continue;
      }
      if (r.bottom <= atasLencana - 4 || r.top >= bawahLencana + 4) {
        continue;
      }
      var g = w.getComputedStyle ? w.getComputedStyle(el) : null;
      if (g && (g.visibility === 'hidden' || g.display === 'none' || parseFloat(g.opacity) === 0)) {
        continue;
      }
      // Jarak lebih lebar di layar sentuh: jempol yang menekan tombol game di bawahnya
      // tidak boleh menyenggol lencana (tautannya membuka tab baru).
      var perlu = Math.ceil(tinggi - r.top + (layarHp() ? 14 : 8));
      if (perlu > naik) {
        naik = perlu;
      }
    }
    return Math.min(naik, Math.floor(tinggi * 0.5));
  }

  function letakkan() {
    if (!host) {
      return;
    }
    var dasar = layarHp() ? pos.m : pos.d;
    var kiri = dasar[0];
    var bawah = dasar[1];
    var naik = tinggiRintangan(kiri, bawah);
    var nilaiKiri = 'calc(env(safe-area-inset-left, 0px) + ' + kiri + 'px)';
    var nilaiBawah = naik > bawah
      ? naik + 'px'
      : 'calc(env(safe-area-inset-bottom, 0px) + ' + bawah + 'px)';
    if (nilaiKiri !== terakhir.left) {
      setel(host, 'left', kiri + 'px');
      setel(host, 'left', nilaiKiri);
      terakhir.left = nilaiKiri;
    }
    if (nilaiBawah !== terakhir.bottom) {
      setel(host, 'bottom', (naik > bawah ? naik : bawah) + 'px');
      setel(host, 'bottom', nilaiBawah);
      terakhir.bottom = nilaiBawah;
    }
  }

  function letakkanNanti() {
    if (jadwalLetak) {
      return;
    }
    jadwalLetak = setTimeout(function () {
      jadwalLetak = 0;
      letakkan();
    }, 150);
  }

  // Saat satu bagian halaman dibuat layar penuh, elemen di luarnya tidak
  // tergambar - lencana ikut pindah ke dalamnya (kecuali video/kanvas).
  function wadahLayarPenuh() {
    var fs = d.fullscreenElement || d.webkitFullscreenElement || null;
    if (!fs || fs === d.documentElement || fs === d.body) {
      return null;
    }
    var tag = (fs.tagName || '').toLowerCase();
    if (tag === 'video' || tag === 'canvas' || tag === 'iframe' || tag === 'img') {
      return null;
    }
    return fs;
  }

  function amati() {
    if (!w.MutationObserver) {
      return;
    }
    if (!pengamat) {
      pengamat = new w.MutationObserver(function () {
        if (jadwalPasang) {
          return;
        }
        jadwalPasang = setTimeout(function () {
          jadwalPasang = 0;
          if (host && !d.documentElement.contains(host)) {
            pasang();
          }
        }, 300);
      });
      pengamat.observe(d.documentElement, { childList: true });
    }
    if (d.body && d.body !== tubuhDiamati) {
      tubuhDiamati = d.body;
      pengamat.observe(d.body, { childList: true });
    }
  }

  function pasang() {
    if (!d.body) {
      return;
    }
    if (!host && !buat()) {
      return;
    }
    var wadah = wadahLayarPenuh() || d.body;
    if (host.parentNode !== wadah) {
      wadah.appendChild(host);
    }
    amati();
    letakkan();
  }

  function mulai() {
    setTimeout(pasang, 1200);
  }

  if (d.readyState === 'complete') {
    mulai();
  } else {
    w.addEventListener('load', mulai);
  }
  // Halaman yang lama sekali "selesai dimuat" (video besar) tetap mendapat lencana.
  setTimeout(pasang, 8000);

  w.addEventListener('resize', letakkanNanti);
  w.addEventListener('orientationchange', letakkanNanti);
  d.addEventListener('fullscreenchange', pasang);
  d.addEventListener('webkitfullscreenchange', pasang);
  setInterval(function () {
    if (!host) {
      return;
    }
    if (!d.documentElement.contains(host)) {
      pasang();
    } else {
      letakkan();
    }
  }, 2000);
})();

