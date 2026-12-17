import { FieldNote } from '../types/content';

export const fieldNotes: FieldNote[] = [
  {
    id: 'CAT-001',
    slug: 'merancang-node-01-workstation-digital',
    title: 'Merancang NODE-01: Mengapa Portofolio Ini Dibentuk Seperti Ruang Kerja Digital',
    date: '2026-11-22',
    displayDate: '22 Nov 2026',
    type: 'Proyek',
    readingTime: '4 menit baca',
    excerpt:
      'Latar belakang penyusunan konsep SIPOLOGY // NODE-01 dan pengembangannya agar merangkum jenjang karir, dokumentasi foto, serta proyek dalam satu tampilan yang teratur.',
    tags: ['NODE-01', 'Arsitektur UI', 'Portofolio', 'Sistem Desain'],
    coverImage: '/media/workstation-desk.jpg',
    coverAlt: 'Ruang kerja digital gelap SIPOLOGY NODE-01',
    relatedProjectSlugs: ['sipology-node-01'],
    relatedCareerId: 'EDU-01',
    blocks: [
      {
        kind: 'paragraph',
        content:
          'Sebagian besar portofolio pribadi mengikuti pola halaman panjang vertikal yang sama: judul besar, beberapa kartu proyek, lalu formulir kontak. Pendekatan tersebut cepat dibuat, tetapi kurang mencerminkan kebiasaan kerja saya yang teratur antara folder, catatan lapangan, verifikasi data, dan dokumentasi visual.',
      },
      {
        kind: 'heading',
        content: 'Prinsip Navigasi Visual, Bukan Terminal yang Menyulitkan',
      },
      {
        kind: 'paragraph',
        content:
          'Salah satu keputusan penting dalam rancangan NODE-01 adalah menjaga nuansa terminal secara seimbang. Pengunjung tidak perlu mengetik perintah apa pun untuk membaca riwayat karir atau melihat proyek. Semua tombol utama jelas saat diklik atau disentuh, sementara pintasan seperti Ctrl+K menjadi pelengkap bagi pengguna yang menyukai navigasi cepat.',
      },
      {
        kind: 'callout',
        title: 'Prinsip Inti NODE-01',
        content:
          'Nuansa ruang kerja adalah bahasa visual dan penuntun navigasi, bukan penghalang. Pengunjung harus selalu mudah memahami apa yang bisa diklik, sedang berada di bagian mana, dan cara kembali.',
      },
      {
        kind: 'heading',
        content: 'Tiga Pilar Utama dalam Portofolio Ini',
      },
      {
        kind: 'list',
        content: 'Tiga bagian yang paling utama saya satukan di dalam NODE-01:',
        items: [
          'Jenjang Karir (/career): menyatukan pengalaman di BPS, Polresta Deli Serdang, Maskapai Garuda Indonesia, pendidikan Universitas Mikroskil, hingga 6 sertifikasi resmi.',
          'Dokumentasi Foto (/gallery): galeri berbasis album dengan cerita di balik foto, tautan karir terkait, dan tampilan layar penuh.',
          'Proyek & Studi Kasus (/projects): tidak berhenti pada gambar sampul, melainkan mengurai masalah, proses, alat yang digunakan, dan hasil nyata.',
        ],
      },
    ],
  },
  {
    id: 'CAT-002',
    slug: 'catatan-lapangan-sensus-ekonomi-2026',
    title: 'Catatan Lapangan Sensus Ekonomi 2026: Akurasi CAPI/FASIH & Komunikasi Responden',
    date: '2026-09-28',
    displayDate: '28 Sep 2026',
    type: 'Pembelajaran',
    readingTime: '5 menit baca',
    excerpt:
      'Pelajaran praktis dari 5 bulan pendataan langsung di Medan: bagaimana perencanaan rute, pemeriksaan silang data, dan komunikasi yang ramah menghasilkan 100% capaian target.',
    tags: ['BPS', 'Sensus Ekonomi', 'CAPI/FASIH', 'Operasional Lapangan'],
    coverImage: '/media/field-survey-ops.svg',
    coverAlt: 'Skema operasional pendataan lapangan Sensus Ekonomi 2026',
    relatedProjectSlugs: ['fieldgrid-verifikasi-survei'],
    relatedCareerId: 'CAR-01',
    blocks: [
      {
        kind: 'paragraph',
        content:
          'Antara Mei hingga September 2026, bertugas sebagai Petugas Sensus Ekonomi Badan Pusat Statistik (BPS) di Medan memberi pengalaman langsung tentang betapa pentingnya kualitas data lapangan. Satu kesalahan kecil saat wawancara atau salah ketik saat pengisian dapat memengaruhi akurasi data ekonomi wilayah.',
      },
      {
        kind: 'heading',
        content: 'Tiga Kebiasaan yang Menjaga Target 100%',
      },
      {
        kind: 'list',
        content: 'Pola kerja yang terbukti paling efektif selama penugasan lapangan:',
        items: [
          'Rencanakan rute kunjungan sebelum berangkat menyesuaikan jam aktif pelaku usaha agar waktu di lapangan jauh lebih efisien.',
          'Bangun kepercayaan sejak awal perkenalan dengan menjelaskan tujuan pendataan secara ramah dan menegaskan jaminan kerahasiaan data responden.',
          'Periksa kesesuaian isian CAPI/FASIH atau PAPI sebelum menutup sesi wawancara, bukan menumpuknya di akhir pekan.',
        ],
      },
      {
        kind: 'callout',
        title: 'Kaitan dengan Perancangan Antarmuka',
        content:
          'Pengalaman langsung sebagai pengguna sistem pendataan lapangan membuat saya jauh lebih peka saat merancang UI/UX: formulir yang jelas, validasi instan, dan bebas istilah membingungkan sangat menentukan kualitas data akhir.',
      },
    ],
  },
  {
    id: 'CAT-003',
    slug: 'integrasi-google-ai-produktivitas-kerja',
    title: 'Pemanfaatan Google AI untuk Produktivitas Kerja & Dokumentasi Administrasi',
    date: '2026-06-15',
    displayDate: '15 Jun 2026',
    type: 'Riset',
    readingTime: '4 menit baca',
    excerpt:
      'Ringkasan pembelajaran dari pelatihan Hacktiv8 Indonesia dalam menyusun alur dokumentasi kerja yang lebih cepat namun tetap diperiksa secara teliti oleh manusia.',
    tags: ['Google AI', 'Hacktiv8', 'Produktivitas', 'Alur Kerja'],
    relatedProjectSlugs: ['ai-ops-r-analytics-lab'],
    relatedCareerId: 'CERT-02',
    blocks: [
      {
        kind: 'paragraph',
        content:
          'Mengikuti pelatihan AI for Work & Career Readiness bersama Hacktiv8 Indonesia pada 2026 menegaskan satu hal penting: teknologi AI bekerja paling efektif ketika dipadukan dengan struktur kerja yang rapi dan pemeriksaan fakta yang disiplin.',
      },
      {
        kind: 'heading',
        content: 'Pola Perintah Kerja yang Terstruktur',
      },
      {
        kind: 'code',
        language: 'Teks',
        content:
          '[KONTEKS]   : Rekapitulasi laporan operasional mingguan tanpa data rahasia\n[TUGAS]     : Susun ringkasan capaian, kendala lapangan, dan rencana tindak lanjut\n[FORMAT]    : Tabel ringkas (Kategori | Status | Prioritas)\n[BATASAN]   : Gunakan bahasa Indonesia formal, faktual, tanpa menambah angka asumsi',
      },
      {
        kind: 'paragraph',
        content:
          'Dengan memisahkan data rahasia dari perintah dan selalu mengecek ulang hasilnya, perangkat AI membantu memangkas waktu penyusunan draf tanpa mengorbankan standar kerahasiaan instansi maupun perusahaan.',
      },
    ],
  },
  {
    id: 'CAT-004',
    slug: 'dasar-linux-rh124-dan-analisis-r',
    title: 'Dari Administrasi Linux (RH 124) ke Analisis Data Menggunakan Bahasa R',
    date: '2025-11-10',
    displayDate: '10 Nov 2025',
    type: 'Eksperimen',
    readingTime: '3 menit baca',
    excerpt:
      'Menghubungkan dasar pengelolaan direktori di Red Hat Enterprise Linux dengan skrip pemeriksaan kualitas data tabel menggunakan bahasa pemrograman R.',
    tags: ['Red Hat RH 124', 'Linux', 'Bahasa R', 'Sains Data'],
    relatedProjectSlugs: ['ai-ops-r-analytics-lab'],
    relatedCareerId: 'CERT-04',
    blocks: [
      {
        kind: 'paragraph',
        content:
          'Setelah mengikuti pelatihan RH 124 Red Hat Enterprise Linux System Administration I (2022) dan mempelajari Dasar Sains Data dengan R (2025), saya melihat pola yang sama antara administrasi sistem dan analisis data: keteraturan struktur sejak awal selalu menghemat banyak waktu di akhir.',
      },
      {
        kind: 'heading',
        content: 'Contoh Skrip Pemeriksaan Kelengkapan Data di R',
      },
      {
        kind: 'code',
        language: 'R',
        content:
          '# Pemeriksaan cepat kelengkapan data operasional\ndata_rekap <- read.csv("rekap_operasional.csv", stringsAsFactors = FALSE)\n\nringkasan_kosong <- colSums(is.na(data_rekap))\ntingkat_lengkap <- round((1 - mean(is.na(data_rekap))) * 100, 2)\n\ncat("Tingkat kelengkapan data:", tingkat_lengkap, "%\\n")\nprint(ringkasan_kosong)',
      },
      {
        kind: 'paragraph',
        content:
          'Pendekatan berbasis skrip seperti ini membantu memverifikasi kelengkapan data sebelum masuk ke tahap pelaporan akhir, melengkapi keterampilan administrasi dengan ketajaman analitis.',
      },
    ],
  },
];
