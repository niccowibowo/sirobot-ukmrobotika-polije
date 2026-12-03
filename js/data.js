/* data.js : SATU-SATUNYA tempat isi berita, prestasi, dan modul.
   Judul/foto yang diubah di sini otomatis berubah di Beranda, halaman Berita, Galeri Prestasi, dan Detail.
   Prestasi (tipe 'prestasi') wajib punya 'tingkat': nasional | regional | internal.
   Modul wajib punya: kategori & tahun (angka) agar filter di halaman Modul berfungsi.
   Tambah item baru di sini; 'id' harus unik dan sama dengan ?id= di link kartu. */
var BERITA = [
  {
    "id": "juara-olivia-xi",
    "tipe": "prestasi",
    "kategori": "Prestasi",
    "judul": "Juara nasional KRTMI 2019",
    "penyelenggara": "Universitas Dian Nuswantoro",
    "peringkat": "Juara 1",
    "tahun": "2019",
    "tanggal": "27 Juni 2019",
    "gambar": "assets/images/ROBOT TANOKER.png",
    "caption": "Tim UKM Robotika di Universitas Dian Nuswantoro, Semarang, Jawa Tengah",
    "isi": [
      "ANTARA - Robot Tanoker IR_64 karya mahasiswa Politeknik Negeri Jember (Polije) berhasil menyabet juara 1 di Kontes Robot Tematik Indonesia (KRTMI) 2019 yang bertempat di Universitas Dian Nuswantoro, Semarang, Jawa Tengah, pada 22-23 Juni 2019.  Dalam perlombaan tersebut robot milik Polije turun di kontes bertema robot pertanian padi.(Hamka Agung/Sandi Arizona/Sizuka)  ",
    ],
    "ringkas": "Kategori Programmable Logic Controller.",
    "tingkat": "nasional"
  },
  {
    "id": "penyambutan-calon",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Penyambutan Calon anggota baru",
    "penyelenggara": "Divisi Edukasi",
    "peringkat": "",
    "tahun": "2023",
    "tanggal": "27 Agustus 2023",
    "gambar": "assets/images/Sambutan Mahasiswa Baru di Robotika.jpeg",
    "caption": "Penyambutan calon anggota baru IR 64 Robotika",
    "ringkas": "Penyambutan calon anggota baru pada tanggal 27 Agustus 2023. Kegiatan ini dilakukan agar calon anggota baru mengenal lebih dekat lingkungan organisasi, anggota, serta aktivitas yang dilakukan di IR 64 Robotika.",
    "isi": [
      "Penyambutan calon anggota baru pada tanggal 27 Agustus 2023. Kegiatan ini dilakukan agar calon anggota baru mengenal lebih dekat lingkungan organisasi, anggota, serta aktivitas yang dilakukan di IR 64 Robotika.",

    ]
  },
  {
    "id": "workshop-arduino",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Rapat persiapan",
    "penyelenggara": "Divisi Edukasi",
    "peringkat": "",
    "tahun": "2026",
    "tanggal": "3 Maret 2026",
    "gambar": "assets/images/berita2.jpg",
    "caption": "Peserta workshop Arduino",
    "isi": [
      "Pada tanggal 30 September 2025 UKM Robotika Politeknik Negeri Jember melaksanakan rangkaian kegiatan mulai dari rapat persiapan."
    ]
  },
  {
    "id": "latihan-line-follower",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Workshop dan penyampaian materi pemrograman",
    "penyelenggara": "Semua D",
    "peringkat": "",
    "tahun": "2026",
    "tanggal": "21 Februari 2026",
    "gambar": "assets/images/berita3.jpg",
    "caption": "Sesi penyampaian materi",
    "isi": [
      "Pada tanggal 9 Agustus 2025 kegiatan Workshop dan penyampaian materi pemrograman resmi telah berakhir. "
    ]
  },
  {
    "id": "kunjungan-industri",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Rapat Persiapan DIKLAT",
    "penyelenggara": "Divisi BPH",
    "peringkat": "",
    "tahun": "2026",
    "tanggal": "19 September 2026",
    "gambar": "assets/images/Screenshot 2026-11-27 103955.png",
    "caption": "rapat persiapan DIKLAT 19 September 2026",
    "isi": [
      "Pada tanggal 19 September 2026, UKM Robotika Politeknik Negeri Jember melaksanakan rapat persiapan DIKLAT. 🔧🤖Rapat ini membahas detail teknis, konsep acara, serta pembagian tugas biar pelaksanaan DIKLAT nanti bisa berjalan lancar dan maksimal. 💡💪Dengan adanya koordinasi ini, diharapkan seluruh panitia dan anggota bisa saling support dan berkontribusi aktif. ✨",
    ]
  },
  {
    "id": "juara-krsti-regional",
    "tipe": "prestasi",
    "kategori": "Prestasi",
    "judul": "Melaju ke Babak Final Kontes Robot Abu Indonesia (KRAI) Nasional",
    "penyelenggara": "Direktorat Pembelajaran dan Kemahasiswaan",
    "peringkat": "Babak penyisihan",
    "tahun": 2026,
    "tanggal": "19 Juni 2026",
    "gambar": "assets/images/al jazari.png",
    "caption": "Tim pada kontes robot nasional",
    "isi": [
      "Satu langkah lebih dekat menuju podium juara! 🏆Keluarga besar UKM Robotika IR64 mengucapkan selamat atas pencapaian luar biasa Tim Al-Jazari yang berhasil melaju ke Babak Final Kontes Robot Abu Indonesia (KRAI) Nasional. ​Apresiasi setinggi-tingginya untuk seluruh anggota tim dan dosen pembimbing yang telah berjuang hingga titik ini. Semoga di babak final nanti, Tim Al-Jazari diberikan kelancaran, kemudahan, dan hasil yang terbaik untuk mengharumkan nama kita bersama.",
    ],
    "tingkat": "nasional"
  },
  {
    "id": "persiapan-krai-2026",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Workshop dan penyampaian materi elektrik",
    "penyelenggara": "Divisi BPH",
    "peringkat": "",
    "tahun": "2026",
    "tanggal": "3 Agustus 2025",
    "gambar": "assets/images/penyampaian materi.png",
    "caption": "Penyampaian materi.",
    "ringkas": "Koordinasi antar divisi menyiapkan robot.",
    "isi": [
      "Pada pertemuan kali ini, anggota baru UKM Robotika Polije mendapat materi dasar tentang dunia robotika, dilanjutkan dengan praktik langsung agar ilmu yang diperoleh bisa langsung diterapkan.",
    ]
  },
  {
    "id": "diklat-robot-soccer-2026",
    "tipe": "kegiatan",
    "kategori": "Kegiatan",
    "judul": "Workshop dan penyampaian materi elektrik",
    "penyelenggara": "Divisi BPH",
    "peringkat": "",
    "tahun": "2026",
    "tanggal": "2 Agustus 2025",
    "gambar": "assets/images/ELEKTRIK 2 AGUSTUTS.png",
    "caption": "Penyampaian materi.",
    "ringkas": "Koordinasi antar divisi menyiapkan robot.",
    "isi": [
      "Pada pertemuan kali ini, anggota baru UKM Robotika Polije mendapat materi dasar tentang dunia robotika, dilanjutkan dengan praktik langsung agar ilmu yang diperoleh bisa langsung diterapkan.",
    ]
  },
];

/* id berita yang jadi 'Sorotan utama' di halaman Berita */
var SOROTAN_ID = 'penyambutan-calon';

var MODUL = [
  {
    "id": "minggu-1-arduino-uno",
    "judul": "MODUL PEMBELAJARAN Diklat UKM Robotika",
    "level": "Pemula",
    "kategori": "Mikrokontroler",
    "topik": "Arduino Uno",
    "deskripsi": "Pengenalan Komponen Robotika",
    "ukuran": "167 KB",
    "tanggal": "3 Januari 2026",
    "tahun": 2026,
    "gambar": "assets/images/modul/Modul 1.png",
    "pdf": "assets/modul/Modul 1.pdf"
  },
  {
    "id": "minggu-2-esp32",
    "judul": "Modul Apa Itu Mikrokontroler?",
    "level": "Pemula",
    "kategori": "Mikrokontroler",
    "topik": "ESP-32",
    "deskripsi": "Langkah-langkah dasar dalam pemasangan drive dan koding dari nol.",
    "ukuran": "167 KB",
    "tanggal": "4 Januari 2026",
    "tahun": 2025,
    "gambar": "assets/images/modul/Modul 2.png",
    "pdf": "assets/modul/Modul 2.pdf"
  },
  {
    "id": "minggu-3-sensor-aktuator",
    "judul": "Modul Pembelajaran minggu 3",
    "level": "Pemula",
    "kategori": "Elektronika",
    "topik": "Sensor & Aktuator",
    "deskripsi": "Membaca sensor jarak dan menggerakkan motor servo.",
    "ukuran": "2,3 MB",
    "tanggal": "5 Januari 2026",
    "tahun": 2026,
    "gambar": "assets/images/modul/Modul 3.png",
    "pdf": "assets/modul/Modul 3.pdf"
  },
];
