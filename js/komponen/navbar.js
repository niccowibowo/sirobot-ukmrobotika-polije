
(function () {
  'use strict';

  var wadah = document.querySelector('[data-komponen="navbar"]');
  if (!wadah) return;

  // =========================================
  // KONFIGURASI NAVIGASI
  // =========================================

  var MENU = [
    { id: 'beranda', teks: 'Beranda', href: 'index.html' },
    { id: 'modul', teks: 'Modul', href: 'modul.html' },
    { id: 'tentang-kami', teks: 'Tentang kami', href: 'tentang-kami.html' },
    { id: 'struktur', teks: 'Struktur', href: 'struktur.html' },
    { id: 'berita', teks: 'Berita & prestasi', href: 'berita.html' }
  ];

  var aktif = wadah.getAttribute('data-aktif') || '';

  // =========================================
  // NAVBAR DESKTOP
  // =========================================

  var li = MENU.map(function (m) {
    var on = m.id === aktif;

    return '<li><a href="' + m.href + '"' +
      (on ? ' class="active" aria-current="page"' : '') +
      '>' + m.teks + '</a></li>';
  }).join('');

  wadah.innerHTML =
    '<nav class="navbar" id="navbar" aria-label="Navigasi utama">' +

      '<a href="index.html" class="logo" aria-label="SIROBOT - Beranda"></a>' +

      '<button class="toggle" id="toggle" type="button"' +
        ' aria-label="Buka menu" aria-expanded="false">' +
        '<span></span><span></span><span></span>' +
      '</button>' +

      '<ul class="menu">' + li + '</ul>' +

      '<div class="actions">' +
        '<a href="pendaftaran.html" class="btn btn-join">' +
          'Join Us <span aria-hidden="true">&rarr;</span>' +
        '</a>' +
      '</div>' +

    '</nav>';

  var navbar = document.getElementById('navbar');
  var toggle = document.getElementById('toggle');

  // =========================================
  // MEMBUAT MOBILE SIDEBAR
  // =========================================

  var overlay = document.createElement('div');
  overlay.className = 'mobile-sidebar-overlay';

  var sidebar = document.createElement('aside');
  sidebar.className = 'mobile-sidebar';

  sidebar.setAttribute('aria-label', 'Menu navigasi');
  sidebar.setAttribute('aria-hidden', 'true');

  // Menu sidebar
  var sidebarMenu = MENU.map(function (m) {
    var on = m.id === aktif;

    return '<a href="' + m.href + '"' +
      (on ? ' class="active" aria-current="page"' : '') +
      '>' + m.teks + '</a>';
  }).join('');

  // Isi sidebar
  sidebar.innerHTML =
    '<div class="mobile-sidebar-header">' +

      '<img src="assets/images/LogoSBNtl.svg" ' +
        'alt="SIROBOT" class="mobile-sidebar-logo">' +

      '<button class="mobile-sidebar-close" type="button" ' +
        'aria-label="Tutup menu">&times;</button>' +

    '</div>' +

    '<nav class="mobile-sidebar-nav" aria-label="Navigasi mobile">' +
      sidebarMenu +
    '</nav>' +

    '<div class="mobile-sidebar-footer">' +
      '<a href="pendaftaran.html" class="mobile-sidebar-join">' +
        'Join Us <span aria-hidden="true">&rarr;</span>' +
      '</a>' +
    '</div>';

  // Masukkan sidebar ke halaman
  document.body.appendChild(overlay);
  document.body.appendChild(sidebar);

  var closeBtn = sidebar.querySelector('.mobile-sidebar-close');

  // =========================================
  // FUNGSI BUKA SIDEBAR
  // =========================================

  function bukaSidebar() {
    sidebar.classList.add('active');
    overlay.classList.add('active');

    document.body.classList.add('sidebar-open');

    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Tutup menu');

    sidebar.setAttribute('aria-hidden', 'false');

    closeBtn.focus();
  }

  // =========================================
  // FUNGSI TUTUP SIDEBAR
  // =========================================

  function tutupSidebar() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');

    document.body.classList.remove('sidebar-open');

    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');

    sidebar.setAttribute('aria-hidden', 'true');
  }

  // =========================================
  // EVENT LISTENER
  // =========================================

  // Tombol hamburger
  toggle.addEventListener('click', function () {
    var sedangBuka = sidebar.classList.contains('active');

    if (sedangBuka) {
      tutupSidebar();
    } else {
      bukaSidebar();
    }
  });

  // Tombol close
  closeBtn.addEventListener('click', tutupSidebar);

  // Klik overlay
  overlay.addEventListener('click', tutupSidebar);

  // Tombol Escape
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      tutupSidebar();
    }
  });

  // Klik menu navigasi
  sidebar.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', tutupSidebar);
  });

  // Kembalikan tampilan ketika layar berubah ke desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      tutupSidebar();
    }
  });

})();
