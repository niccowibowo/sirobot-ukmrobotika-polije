/* pendaftaran.js : validasi formulir pendaftaran (nama, NIM, WhatsApp, prodi, alasan)
   Pesan error tampil di bawah kolom yang salah, berjalan saat mengetik, saat pindah kolom, dan saat kirim. */
(function () {
  'use strict';
  var form = document.getElementById('formPendaftaran');
  if (!form) return;

  /* ---------- Aturan tiap kolom: kembalikan pesan error, atau '' jika benar ---------- */
  var aturan = {
    nama: function (v) {
      if (!v) return 'Nama lengkap wajib diisi.';
      if (v.length < 3) return 'Nama minimal 3 karakter.';
      if (v.length > 60) return 'Nama maksimal 60 karakter.';
      if (!/^\p{L}[\p{L}\s.'’-]*$/u.test(v)) return 'Nama hanya boleh berisi huruf, spasi, titik, apostrof, dan tanda hubung (tanpa angka).';
      return '';
    },
    nim: function (v) {
      if (!v) return 'NIM wajib diisi.';
      // format: 1 huruf + 8 angka. Ubah pola di bawah jika format NIM berbeda.
      if (!/^[A-Za-z]\d{8}$/.test(v)) return 'NIM harus 1 huruf diikuti 8 angka, contoh: E41251234.';
      return '';
    },
    whatsapp: function (v) {
      if (!v) return 'Nomor WhatsApp wajib diisi.';
      var s = v.replace(/[\s-]/g, '');
      if (!/^\+?\d+$/.test(s)) return 'Nomor hanya boleh berisi angka (boleh diawali +).';
      if (!/^(\+62|62|0)8/.test(s)) return 'Nomor harus diawali 08 atau +628.';
      var lokal = s.replace(/^\+?62/, '0');
      if (lokal.length < 10 || lokal.length > 13) return 'Nomor WhatsApp harus 10–13 digit, contoh: 081234567890.';
      return '';
    },
    prodi: function (v) {
      if (!v) return 'Program studi wajib diisi.';
      if (v.length < 3) return 'Program studi minimal 3 karakter.';
      return '';
    },
    alasan: function (v) {
      if (!v) return 'Alasan bergabung wajib diisi.';
      if (v.length < 15) return 'Ceritakan alasanmu minimal 15 karakter.';
      return '';
    }
  };

  var sentuh = {};   // kolom yang sudah pernah disentuh / dicek

  function bidang(nama) { return form.elements[nama]; }
  function pesanEl(input) {
    var id = 'err-' + input.id, p = document.getElementById(id);
    if (!p) {
      p = document.createElement('p');
      p.className = 'pesan-error'; p.id = id; p.setAttribute('role', 'alert'); p.hidden = true;
      input.parentNode.appendChild(p);
      input.setAttribute('aria-describedby', id);
    }
    return p;
  }
  function periksa(nama) {
    var input = bidang(nama);
    if (!input) return true;
    if (nama === 'nim') input.value = input.value.toUpperCase().replace(/\s/g, '');
    var pesan = aturan[nama](input.value.trim());
    var p = pesanEl(input), grup = input.closest('.form-group');
    p.textContent = pesan; p.hidden = !pesan;
    input.setAttribute('aria-invalid', pesan ? 'true' : 'false');
    if (grup) { grup.classList.toggle('invalid', !!pesan); grup.classList.toggle('valid', !pesan && input.value.trim() !== ''); }
    return !pesan;
  }

  Object.keys(aturan).forEach(function (nama) {
    var input = bidang(nama);
    if (!input) return;
    input.addEventListener('blur', function () { sentuh[nama] = true; periksa(nama); });
    input.addEventListener('input', function () { if (sentuh[nama]) periksa(nama); });
  });

  form.addEventListener('submit', function (e) {
    var pertama = null;
    Object.keys(aturan).forEach(function (nama) {
      sentuh[nama] = true;
      if (!periksa(nama) && !pertama) pertama = bidang(nama);
    });
    if (pertama) {
      e.preventDefault();
      pertama.focus();
      if (pertama.scrollIntoView) pertama.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
  form.addEventListener('reset', function () {
    sentuh = {};
    Array.prototype.slice.call(form.querySelectorAll('.form-group')).forEach(function (g) { g.classList.remove('invalid', 'valid'); });
    Array.prototype.slice.call(form.querySelectorAll('.pesan-error')).forEach(function (p) { p.hidden = true; p.textContent = ''; });
    Array.prototype.slice.call(form.querySelectorAll('[aria-invalid]')).forEach(function (i) { i.removeAttribute('aria-invalid'); });
  });
})();
