import { Project } from '../types/content';

export const projects: Project[] = [
  {
    id: 'PRJ-001',
    slug: 'sipology-node-01',
    codeName: 'NODE-01_PORTOFOLIO',
    title: 'SIPOLOGY // NODE-01 — Website Portofolio Ruang Kerja Digital',
    category: 'Web & Sistem',
    status: 'Aktif',
    year: '2026',
    summary:
      'Website portofolio pribadi berbentuk ruang kerja digital yang menyatukan jenjang karir, dokumentasi foto, proyek, keahlian, dan catatan lapangan dalam satu tampilan yang terstruktur.',
    problem:
      'Portofolio konvensional berbasis halaman panjang sering membuat informasi karir, dokumentasi foto, dan rincian proyek tercecer sehingga kurang nyaman ditelusuri oleh perekrut maupun rekan kerja.',
    objective:
      'Membangun identitas digital khas Sipology dengan navigasi berbasis direktori yang tetap mudah diklik atau disentuh oleh pengunjung umum, dilengkapi panel ringkasan otomatis dan pencarian cepat.',
    solution:
      'Mengembangkan aplikasi web modern menggunakan React, TypeScript, dan sistem palet warna hijau fosfor gelap (#0B100C / #151D16 / #A9C96A). Seluruh data konten dipisahkan dari tampilan agar mudah diperbarui kapan saja.',
    role: 'Perancang Produk & Pengembang Frontend',
    features: [
      'Tampilan konsisten: bilah atas dengan penunjuk lokasi halaman, sidebar direktori bertingkat, ruang kerja utama, panel ringkasan otomatis, dan bilah status.',
      'Halaman Jenjang Karir terintegrasi untuk pengalaman kerja, pendidikan, dan 6 sertifikasi resmi lengkap dengan filter dan pencarian.',
      'Galeri Dokumentasi Foto berbasis album yang dilengkapi penampil foto layar penuh (Lightbox) dengan navigasi tombol panah.',
      'Pencarian cepat (Ctrl+K) untuk menemukan halaman, proyek, karir, foto, keahlian, dan catatan secara instan.',
      'Tampilan responsif untuk desktop, tablet, dan ponsel dengan navigasi bawah yang nyaman dijangkau satu tangan.',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'React Router',
      'Sistem Token CSS',
      'Ikon Lucide',
      'Arsitektur UI/UX',
    ],
    process: [
      {
        phase: '01 · Perencanaan & Struktur',
        title: 'Penyusunan Direktori & Identitas Visual',
        detail:
          'Menerjemahkan dokumen PRD NODE-01 dan melengkapinya dengan halaman Jenjang Karir serta Dokumentasi Foto dari data CV asli.',
      },
      {
        phase: '02 · Sistem Desain',
        title: 'Palet Fosfor, Tipografi & Kontras Nyaman',
        detail:
          'Menetapkan kombinasi warna gelap beraksen hijau fosfor dengan huruf Space Grotesk, IBM Plex Sans, dan IBM Plex Mono yang mudah dibaca.',
      },
      {
        phase: '03 · Pengembangan & Optimasi',
        title: 'Routing, Pratinjau & Kinerja Halaman',
        detail:
          'Menghubungkan seluruh tautan halaman, pratinjau proyek, penampil foto, formulir kontak tervalidasi, serta pemisahan muatan kode dan optimasi gambar.',
      },
    ],
    outcomes: [
      'Seluruh halaman utama dan rincian proyek dapat dibuka dengan klik, sentuhan, maupun pintasan keyboard.',
      'Struktur data terpisah di folder src/data/ memudahkan penambahan foto dan proyek baru tanpa merusak tampilan.',
      'Tautan kontak dan unduhan CV PDF aktif dan siap digunakan oleh perekrut maupun calon klien.',
    ],
    coverImage: '/media/workstation-desk.jpg',
    coverAlt: 'Meja ruang kerja digital gelap SIPOLOGY NODE-01 dengan laptop dan buku sketsa antarmuka',
    gallery: [
      {
        src: '/media/workstation-desk.jpg',
        caption: 'Nuansa ruang kerja gelap beraksen hijau fosfor yang menjadi karakter visual NODE-01.',
        alt: 'Nuansa ruang kerja gelap SIPOLOGY NODE-01',
      },
      {
        src: '/media/uiux-design-process.svg',
        caption: 'Rancangan sistem warna, tipografi, dan tata letak 3 panel antarmuka.',
        alt: 'Rancangan sistem warna dan tata letak UI/UX',
      },
    ],
    featured: true,
    relatedCareerId: 'EDU-01',
    relatedCapabilityIds: ['CAP-06', 'CAP-08', 'CAP-09'],
    relatedNoteSlugs: ['merancang-node-01-workstation-digital'],
  },
  {
    id: 'PRJ-002',
    slug: 'fieldgrid-verifikasi-survei',
    codeName: 'FIELDGRID_SURVEI',
    title: 'FIELDGRID — Alur Verifikasi & Perencanaan Rute Survei Ekonomi',
    category: 'Data & Operasional',
    status: 'Studi Kasus',
    year: '2026',
    summary:
      'Studi kasus penyusunan pola kerja lapangan, daftar periksa validasi silang CAPI/FASIH–PAPI, dan pemetaan rute harian yang mendukung pencapaian 100% target pendataan Sensus Ekonomi 2026.',
    problem:
      'Pendataan lapangan di wilayah perkotaan dengan kepadatan pelaku usaha tinggi rentan terhadap kesalahan input data (human error) serta keterlambatan target harian akibat rute kunjungan ulang yang tidak efisien.',
    objective:
      'Menyusun pola kerja sistematis berbasis daftar periksa validasi sebelum input, pengelompokan status responden, serta penjadwalan rute lapangan agar kualitas data dan target harian tercapai bersamaan.',
    solution:
      'Merancang lembar kontrol harian dan alur validasi 3 tahap sebelum sinkronisasi ke sistem CAPI/FASIH: kelengkapan identitas usaha, kesesuaian angka antar-blok, dan rekap tindak lanjut responden.',
    role: 'Petugas Operasional Lapangan & Verifikasi Data',
    features: [
      'Pemetaan rute kunjungan harian berdasarkan pengelompokan lokasi dan jam operasional pelaku usaha.',
      'Prosedur pemeriksaan silang 3 tahap sebelum finalisasi input ke basis data CAPI/FASIH maupun PAPI.',
      'Panduan komunikasi persuasif dan edukasi kerahasiaan data bagi responden pelaku usaha.',
      'Pemantauan capaian target harian dan mingguan secara terukur menuju penyelesaian 100%.',
    ],
    stack: [
      'CAPI / FASIH',
      'Alur Kerja PAPI',
      'Microsoft Excel / Office',
      'Trello',
      'Audit Kualitas SOP',
      'Verifikasi Data',
    ],
    process: [
      {
        phase: '01 · Pemetaan Wilayah',
        title: 'Pengelompokan Blok Usaha & Jadwal Kunjungan',
        detail:
          'Mengelompokkan titik responden sesuai jam buka usaha untuk menekan kunjungan kosong di lapangan.',
      },
      {
        phase: '02 · Wawancara & Validasi',
        title: 'Pencegahan Kesalahan Sejak Tahap Wawancara',
        detail:
          'Memeriksa kewajaran isian antar-pertanyaan langsung bersama responden agar tidak perlu kunjungan ulang.',
      },
      {
        phase: '03 · Sinkronisasi Harian',
        title: 'Pemeriksaan Akurasi Akhir Hari',
        detail:
          'Mengecek ulang kelengkapan entri CAPI/FASIH dan memperbarui papan capaian target harian.',
      },
    ],
    outcomes: [
      'Mencapai 100% target penyelesaian survei harian dan mingguan secara konsisten selama Mei–September 2026.',
      'Menekan potensi kesalahan input pada basis data melalui pemeriksaan silang yang disiplin.',
      'Meningkatkan kelancaran wawancara berkat komunikasi persuasif dan jaminan kerahasiaan data.',
    ],
    coverImage: '/media/field-survey-ops.svg',
    coverAlt: 'Skema pemetaan rute dan alur validasi pendataan Sensus Ekonomi 2026 Medan',
    gallery: [
      {
        src: '/media/field-survey-ops.svg',
        caption: 'Skema pemetaan blok wilayah, alur validasi 3 tahap, dan capaian target CAPI/FASIH.',
        alt: 'Skema pemetaan rute dan validasi Sensus Ekonomi',
      },
    ],
    featured: true,
    relatedCareerId: 'CAR-01',
    relatedCapabilityIds: ['CAP-01', 'CAP-03', 'CAP-12'],
    relatedNoteSlugs: ['catatan-lapangan-sensus-ekonomi-2026'],
  },
  {
    id: 'PRJ-003',
    slug: 'aerocare-sistem-rekap-mcu',
    codeName: 'AEROCARE_MCU',
    title: 'AEROCARE — Rancangan UI/UX & Alur Rekapitulasi MCU Awak Kabin',
    category: 'Desain UI/UX',
    status: 'Studi Kasus',
    year: '2025',
    summary:
      'Studi kasus desain antarmuka dan alur administrasi digital untuk koordinasi Medical Check Up (MCU) on-site pilot & awak kabin agar pelaporan kepatuhan keselamatan berjalan cepat dan akurat.',
    problem:
      'Koordinasi MCU on-site di lokasi hotel rujukan melibatkan jadwal kru penerbangan yang padat, pemantauan tahap pemeriksaan, serta rekapitulasi laporan medis yang menuntut ketepatan 100% dalam waktu singkat.',
    objective:
      'Merancang konsep antarmuka pemantauan kehadiran dan formulir pencatatan MCU (UI/UX) yang memudahkan pengecekan kepatuhan pemeriksaan serta penyusunan laporan kesehatan perusahaan.',
    solution:
      'Mengubah alur kerja nyata di lapangan menjadi rancangan antarmuka di Figma/Sketch: daftar kehadiran kru harian, penanda status tiap tahap MCU, dan ringkasan rekapitulasi medis pasca-pemeriksaan.',
    role: 'Perancang UI/UX & Analis Operasional',
    features: [
      'Daftar kru harian dengan status kehadiran di lokasi (Terjadwal, Proses MCU, Lolos, Perlu Tindak Lanjut).',
      'Daftar periksa kepatuhan standar keselamatan penerbangan bagi pilot dan awak kabin.',
      'Bagian rekapitulasi rekam medis pasca-pemeriksaan dengan pengecekan kelengkapan dokumen.',
      'Tata letak bersih dan kontras tinggi yang nyaman digunakan pada tablet atau ponsel saat bertugas di lokasi.',
    ],
    stack: [
      'Figma',
      'Sketch',
      'Perancangan Wireframe',
      'Sistem Desain',
      'Pemetaan Alur Kerja',
      'Microsoft Office',
    ],
    process: [
      {
        phase: '01 · Observasi Lapangan',
        title: 'Pemetaan Titik Kritis Operasional MCU',
        detail:
          'Menganalisis rangkaian proses sejak kedatangan kru di hotel rujukan hingga finalisasi laporan medis.',
      },
      {
        phase: '02 · Struktur & Sketsa',
        title: 'Penyederhanaan Formulir & Status',
        detail:
          'Merancang tampilan satu layar yang ringkas untuk mempercepat pencatatan pada jam sibuk kru.',
      },
      {
        phase: '03 · Standarisasi Komponen',
        title: 'Kejelasan Penanda Status & Rekap',
        detail:
          'Menggunakan label teks dan ikon yang tegas agar status kepatuhan 100% mudah diverifikasi tanpa salah baca.',
      },
    ],
    outcomes: [
      'Mengubah pengalaman operasional nyata di lingkungan maskapai penerbangan menjadi rancangan sistem digital siap bangun.',
      'Menstandarkan struktur rekapitulasi laporan kesehatan kru agar lebih rapi dan mudah ditelusuri.',
    ],
    coverImage: '/media/aviation-mcu-ops.svg',
    coverAlt: 'Rancangan antarmuka konsol pemantauan kepatuhan Medical Check Up awak pesawat',
    gallery: [
      {
        src: '/media/aviation-mcu-ops.svg',
        caption: 'Rancangan layar daftar pemeriksaan kru dan tahapan audit kepatuhan MCU penerbangan.',
        alt: 'Rancangan konsol MCU kru penerbangan',
      },
      {
        src: '/media/uiux-design-process.svg',
        caption: 'Sistem palet warna dan rancangan komponen antarmuka.',
        alt: 'Sistem palet warna dan rancangan komponen',
      },
    ],
    featured: true,
    relatedCareerId: 'CAR-03',
    relatedCapabilityIds: ['CAP-08', 'CAP-09', 'CAP-02'],
    relatedNoteSlugs: [],
  },
  {
    id: 'PRJ-004',
    slug: 'ledger-arsip-inventaris-digital',
    codeName: 'LEDGER_ARSIP',
    title: 'LEDGER — Konsep Tata Kelola Arsip Hukum & Inventaris Barang Bukti',
    category: 'Web & Sistem',
    status: 'Konsep',
    year: '2026',
    summary:
      'Konsep struktur pencatatan dokumen administrasi (Surat Panggilan, SPPD) dan buku registrasi inventaris Barang Bukti (Barbut) berbasis penomoran sistematis dan riwayat serah terima.',
    problem:
      'Administrasi instansi penegakan hukum menangani banyak surat resmi dan barang bukti yang membutuhkan ketepatan nomor registrasi, pencarian cepat, serta jaminan integritas perpindahan berkas.',
    objective:
      'Merancang struktur data dan antarmuka arsip yang mempermudah pencarian dokumen SP/SPPD serta mencatat lokasi penyimpanan dan riwayat pemindahan inventaris secara kronologis.',
    solution:
      'Menyusun skema pencatatan arsip terstruktur (Kode Register, Jenis Dokumen, Tanggal Terbit, Status Penyerahan, Lokasi Penyimpanan) yang diadaptasi dari prosedur kerja lapangan dan praktik administrasi modern.',
    role: 'Perancang Sistem & Staf Administrasi',
    features: [
      'Pola penomoran otomatis dan pencarian cepat untuk dokumen Surat Panggilan (SP) dan SPPD.',
      'Catatan inventaris Barang Bukti (Barbut) lengkap dengan kondisi, lokasi rak, dan riwayat serah terima.',
      'Papan status operasional untuk memantau berkas yang menunggu proses pengawalan atau pemindahan instansi.',
      'Daftar periksa kelengkapan berkas sebelum penandatanganan dan penyimpanan arsip fisik.',
    ],
    stack: [
      'Arsitektur Informasi',
      'Pengarsipan Digital',
      'Microsoft Office',
      'Trello',
      'Kesiapan Coretax',
      'Kepatuhan SOP',
    ],
    process: [
      {
        phase: '01 · Identifikasi Dokumen',
        title: 'Klasifikasi Surat Resmi & Barang Bukti',
        detail:
          'Memetakan atribut wajib setiap jenis berkas operasional dan inventaris sesuai prosedur hukum.',
      },
      {
        phase: '02 · Perancangan Indeks',
        title: 'Standarisasi Metadata & Jejak Audit',
        detail:
          'Menyusun format register yang rapi guna mencegah duplikasi nomor maupun kehilangan riwayat dokumen.',
      },
    ],
    outcomes: [
      'Menjadi kerangka kerja praktis untuk mempercepat pencarian arsip dan menjaga ketelitian pencatatan administrasi.',
      'Memadukan disiplin prosedur hukum dengan pendekatan tata kelola informasi modern.',
    ],
    coverImage: '/media/archive-records-ops.jpg',
    coverAlt: 'Meja kerja pengarsipan dokumen resmi dengan map bernomor dan stempel registrasi',
    gallery: [
      {
        src: '/media/archive-records-ops.jpg',
        caption: 'Gambaran penataan arsip dokumen fisik dan pencatatan digital yang sistematis.',
        alt: 'Penataan arsip dokumen dan pencatatan inventaris',
      },
    ],
    featured: false,
    relatedCareerId: 'CAR-02',
    relatedCapabilityIds: ['CAP-02', 'CAP-04', 'CAP-06'],
    relatedNoteSlugs: [],
  },
  {
    id: 'PRJ-005',
    slug: 'ai-ops-r-analytics-lab',
    codeName: 'LAB_AI_DAN_R',
    title: 'LAB AI & R — Eksplorasi Produktivitas Google AI, Analisis R, & Linux',
    category: 'AI & Otomasi',
    status: 'Riset',
    year: '2026',
    summary:
      'Kumpulan catatan eksperimen dan alur kerja teknis yang memadukan Google AI (Hacktiv8 2026), pengolahan data dengan bahasa R (2025), serta administrasi dasar Red Hat Enterprise Linux (RH 124).',
    problem:
      'Pekerjaan administrasi, pelaporan berkala, dan pemeriksaan data tabel sering menyita banyak waktu jika seluruh prosesnya dilakukan manual tanpa pola bantu yang terstruktur.',
    objective:
      'Menyusun koleksi templat perintah AI yang aman, skrip R dasar untuk pemeriksaan kelengkapan data, serta kebiasaan pengelolaan folder berbasis Linux untuk mempercepat kerja analitis.',
    solution:
      'Mengumpulkan pola prompt Google AI untuk penyusunan draf laporan, skrip R untuk statistik ringkas dan deteksi data kosong, serta catatan perintah dasar Linux untuk pengelolaan berkas.',
    role: 'Praktisi Informatika & Pembelajar Mandiri',
    features: [
      'Pola prompt terstruktur Google AI untuk menyusun ringkasan laporan operasional dan kerangka presentasi.',
      'Skrip R dasar untuk membaca file CSV, memeriksa nilai kosong (NA), dan menghitung ringkasan data.',
      'Catatan ringkas administrasi Red Hat Linux (RH 124) untuk manajemen direktori, hak akses, dan pencarian berkas.',
    ],
    stack: [
      'Google AI',
      'Bahasa R',
      'Red Hat Linux (RH 124)',
      'Perancangan Prompt',
      'Pembersihan Data',
      'Komunikasi Visual',
    ],
    process: [
      {
        phase: '01 · Fondasi Sistem (2022)',
        title: 'Penguasaan Lingkungan Linux RH 124',
        detail:
          'Membangun kebiasaan pengelolaan struktur direktori dan administrasi dasar sistem operasi Linux.',
      },
      {
        phase: '02 · Olah Data R (2025)',
        title: 'Analisis Tabel & Statistik Deskriptif',
        detail:
          'Menerapkan skrip bahasa R untuk memeriksa kelengkapan dan konsistensi kumpulan data.',
      },
      {
        phase: '03 · Produktivitas AI (2026)',
        title: 'Penerapan Google AI dalam Alur Kerja',
        detail:
          'Menyusun alur kerja berbasis AI yang tetap mengutamakan verifikasi manusia dan kerahasiaan data.',
      },
    ],
    outcomes: [
      'Mempercepat penyusunan draf dokumentasi kerja serta pemeriksaan awal data tabel.',
      'Didukung 3 sertifikasi pelatihan resmi lintas tahun (2022, 2025, dan 2026).',
    ],
    coverImage: '/media/campus-community-tech.svg',
    coverAlt: 'Arsip visual perjalanan pembelajaran Informatika, Red Hat Linux RH124, R, dan Google AI',
    gallery: [
      {
        src: '/media/campus-community-tech.svg',
        caption: 'Ringkasan linimasa pembelajaran dari RH 124 Linux, Dasar Sains Data R, hingga Google AI.',
        alt: 'Linimasa pembelajaran informatika dan sertifikasi',
      },
    ],
    featured: false,
    relatedCareerId: 'CERT-02',
    relatedCapabilityIds: ['CAP-05', 'CAP-06', 'CAP-07'],
    relatedNoteSlugs: ['integrasi-google-ai-produktivitas-kerja', 'dasar-linux-rh124-dan-analisis-r'],
  },
];
