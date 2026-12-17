import { PhotoEntry } from '../types/content';

/**
 * Arsip Dokumentasi Foto SIPOLOGY // NODE-01
 * Untuk mengganti dengan foto kamera asli Anda:
 * 1. Simpan file gambar (.jpg / .webp / .png) ke dalam folder `public/media/`.
 * 2. Perbarui properti `src`, `date`, `location`, `caption`, dan `story` di bawah ini.
 */
export const photoEntries: PhotoEntry[] = [
  {
    id: 'IMG-001',
    code: 'DOK_2026_11_NODE01',
    title: 'Ruang Kerja Digital NODE-01 & Eksplorasi Sistem',
    album: 'Teknologi & Ruang Kerja',
    date: 'Nov 2026',
    location: 'Medan, Sumatera Utara',
    src: '/media/workstation-desk.jpg',
    alt: 'Meja kerja digital gelap dengan laptop terminal, papan ketik mekanikal, dan sketsa antarmuka',
    caption:
      'Suasana ruang kerja pribadi tempat pengerjaan pemrograman, eksplorasi Linux, analisis R, dan perancangan NODE-01.',
    story:
      'Konsep tampilan SIPOLOGY // NODE-01 berangkat dari kebiasaan bekerja dengan tema gelap yang tenang, susunan folder yang teratur, serta buku sketsa yang selalu mendampingi proses pemecahan masalah.',
    tags: ['Ruang Kerja', 'NODE-01', 'Linux RH124', 'Google AI'],
    technicalMeta: {
      format: 'JPEG · 960×540',
      aspect: 'Lanskap',
      archiveSeries: 'RUANG KERJA / 01',
      sourceNote: 'Foto Editorial (siap diganti foto meja kerja asli Anda di public/media/)',
    },
    linkedCareerId: 'CERT-02',
    linkedProjectSlug: 'sipology-node-01',
    featured: true,
  },
  {
    id: 'IMG-002',
    code: 'DOK_2026_04_ARSIP',
    title: 'Tata Kelola Administrasi & Pengarsipan Inventaris',
    album: 'Lapangan & Karir',
    date: 'Apr 2026',
    location: 'Deli Serdang, Sumatera Utara',
    src: '/media/archive-records-ops.jpg',
    alt: 'Meja pengarsipan dokumen resmi dengan map bernomor, stempel, dan laptop',
    caption:
      'Disiplin pencatatan surat resmi, penataan arsip, dan pengamanan inventaris sesuai prosedur hukum.',
    story:
      'Sebagai Staf Administrasi dan Operasional (PHL) di Polresta Deli Serdang (Maret–Mei 2026), saya menangani penyusunan Surat Panggilan (SP), SPPD, hingga pengamanan inventaris Barang Bukti (Barbut) secara sistematis.',
    tags: ['Polresta Deli Serdang', 'Administrasi', 'Pengarsipan', 'Inventaris'],
    technicalMeta: {
      format: 'JPEG · 960×540',
      aspect: 'Lanskap',
      archiveSeries: 'ADMINISTRASI / 02',
      sourceNote: 'Foto Editorial (siap diganti foto kegiatan asli Anda di public/media/)',
    },
    linkedCareerId: 'CAR-02',
    linkedProjectSlug: 'ledger-arsip-inventaris-digital',
    featured: true,
  },
  {
    id: 'IMG-003',
    code: 'DOK_2026_09_BPS',
    title: 'Pemetaan Rute & Verifikasi Sensus Ekonomi 2026',
    album: 'Lapangan & Karir',
    date: 'Sep 2026',
    location: 'Medan, Sumatera Utara',
    src: '/media/field-survey-ops.svg',
    alt: 'Skema pemetaan rute lapangan dan alur validasi Sensus Ekonomi 2026 Medan',
    caption:
      'Visualisasi alur pendataan pelaku usaha, pemeriksaan pra-input, dan sinkronisasi CAPI/FASIH di lapangan.',
    story:
      'Selama periode Mei hingga September 2026 sebagai Petugas Sensus Ekonomi BPS Medan, setiap hari di lapangan menuntut komunikasi persuasif, ketelitian verifikasi data, dan perencanaan rute yang disiplin untuk menjaga capaian target 100%.',
    tags: ['BPS', 'Sensus Ekonomi 2026', 'CAPI/FASIH', 'Medan'],
    technicalMeta: {
      format: 'Ilustrasi SVG · 16:10',
      aspect: 'Lanskap',
      archiveSeries: 'LAPANGAN / 03',
      sourceNote: 'Visual Teknis — dapat diganti foto lapangan pribadi di public/media/',
    },
    linkedCareerId: 'CAR-01',
    linkedProjectSlug: 'fieldgrid-verifikasi-survei',
    featured: true,
  },
  {
    id: 'IMG-004',
    code: 'DOK_2025_MCU',
    title: 'Rancangan Koordinasi MCU Pilot & Awak Kabin',
    album: 'Lapangan & Karir',
    date: '2025',
    location: 'Medan, Sumatera Utara',
    src: '/media/aviation-mcu-ops.svg',
    alt: 'Rancangan antarmuka konsol koordinasi Medical Check Up awak kabin penerbangan',
    caption:
      'Gambaran tahapan Medical Check Up (MCU) on-site di lokasi hotel rujukan dengan standar keselamatan penerbangan.',
    story:
      'Menangani koordinasi pemeriksaan kesehatan kru pesawat untuk Maskapai Garuda Indonesia di Medan melatih ketepatan waktu, ketenangan bekerja dalam ritme cepat, dan ketelitian rekapitulasi rekam medis.',
    tags: ['Garuda Indonesia', 'MCU Penerbangan', 'Operasional', 'Kepatuhan'],
    technicalMeta: {
      format: 'Ilustrasi SVG · 16:10',
      aspect: 'Lanskap',
      archiveSeries: 'LAPANGAN / 04',
      sourceNote: 'Visual Teknis — dapat diganti foto dokumentasi kegiatan di public/media/',
    },
    linkedCareerId: 'CAR-03',
    linkedProjectSlug: 'aerocare-sistem-rekap-mcu',
    featured: true,
  },
  {
    id: 'IMG-005',
    code: 'DOK_2025_UIUX',
    title: 'Eksplorasi Wireframe & Sistem Desain UI/UX',
    album: 'Desain & Visual',
    date: '2025',
    location: 'Medan, Sumatera Utara',
    src: '/media/uiux-design-process.svg',
    alt: 'Rancangan palet warna dan tata letak 3 panel antarmuka NODE-01',
    caption:
      'Penyusunan palet warna, tipografi, dan tata letak panel antarmuka dengan pendekatan Figma & Sketch.',
    story:
      'Desain bagi saya bukan sekadar hiasan visual, melainkan cara menata hierarki informasi agar siapa pun—termasuk pengguna umum—dapat memahami alur navigasi dengan nyaman.',
    tags: ['Desain UI/UX', 'Figma', 'Sketch', 'Sistem Desain'],
    technicalMeta: {
      format: 'Ilustrasi SVG · 16:10',
      aspect: 'Lanskap',
      archiveSeries: 'DESAIN / 05',
      sourceNote: 'Visual Sistem Desain — siap ditambahkan tangkapan layar Figma Anda',
    },
    linkedCareerId: 'EDU-01',
    linkedProjectSlug: 'sipology-node-01',
    featured: false,
  },
  {
    id: 'IMG-006',
    code: 'DOK_2023_MIKROSKIL',
    title: 'Rekam Jejak Informatika, Linux RH124 & Komunitas',
    album: 'Kegiatan & Komunitas',
    date: '2023',
    location: 'Universitas Mikroskil, Medan',
    src: '/media/campus-community-tech.svg',
    alt: 'Arsip perjalanan studi Teknik Informatika Universitas Mikroskil dan sertifikasi teknis',
    caption:
      'Kilas balik masa studi S1 Teknik Informatika, sertifikasi RH 124 Linux, dan Program Mikroskil Peduli 2023.',
    story:
      'Empat tahun di Universitas Mikroskil (2019–2023) tidak hanya membangun dasar teknis sistem komputer dan pemrograman, tetapi juga mengasah kepemimpinan, presentasi, dan kepedulian sosial melalui kegiatan kampus.',
    tags: ['Universitas Mikroskil', 'Teknik Informatika', 'Mikroskil Peduli', 'RH 124'],
    technicalMeta: {
      format: 'Ilustrasi SVG · 16:10',
      aspect: 'Lanskap',
      archiveSeries: 'AKADEMIK / 06',
      sourceNote: 'Visual Arsip Akademik — siap diganti foto wisuda/kampus asli di public/media/',
    },
    linkedCareerId: 'EDU-01',
    linkedProjectSlug: 'ai-ops-r-analytics-lab',
    featured: false,
  },
];
