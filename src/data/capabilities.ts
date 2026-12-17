import { CapabilityGroupId, CapabilityItem } from '../types/content';

export interface CapabilityGroupMeta {
  id: CapabilityGroupId;
  code: string;
  label: string;
  summary: string;
}

export const capabilityGroups: CapabilityGroupMeta[] = [
  {
    id: 'operations-admin',
    code: 'KELOMPOK 01',
    label: 'Operasional, Administrasi & Kepatuhan',
    summary:
      'Tata kelola dokumen resmi, pengarsipan inventaris, pendataan lapangan, serta kepatuhan SOP di lingkungan instansi dan perusahaan.',
  },
  {
    id: 'software-data',
    code: 'KELOMPOK 02',
    label: 'Perangkat Lunak, Sistem & Data',
    summary:
      'Dasar Teknik Informatika meliputi pemrograman, sistem komputer, administrasi Red Hat Linux, pengolahan data R, dan produktivitas Google AI.',
  },
  {
    id: 'uiux-visual',
    code: 'KELOMPOK 03',
    label: 'Desain UI/UX & Komunikasi Visual',
    summary:
      'Perancangan antarmuka digital yang bersih, terstruktur, dan mudah digunakan menggunakan Figma, Sketch, Adobe Photoshop, dan Canva.',
  },
  {
    id: 'marketing-interpersonal',
    code: 'KELOMPOK 04',
    label: 'Pemasaran Digital & Interpersonal',
    summary:
      'Pemasaran digital, komunikasi persuasif, presentasi, kepemimpinan, serta pemecahan masalah kreatif di lingkungan kerja beritme cepat.',
  },
];

export const capabilities: CapabilityItem[] = [
  {
    id: 'CAP-01',
    name: 'Pendataan Lapangan & Sistem Survei (CAPI/FASIH & PAPI)',
    groupId: 'operations-admin',
    groupLabel: 'Operasional, Administrasi & Kepatuhan',
    contextLevel: 'Praktik Profesional',
    description:
      'Wawancara responden komprehensif, verifikasi silang kualitas data, perencanaan rute lapangan, dan input basis data dengan tingkat akurasi tinggi.',
    tools: ['CAPI / FASIH', 'PAPI', 'SOP BPS', 'Verifikasi Data'],
    evidenceProjectSlugs: ['fieldgrid-verifikasi-survei'],
    evidenceCareerIds: ['CAR-01', 'CERT-01'],
  },
  {
    id: 'CAP-02',
    name: 'Administrasi Hukum, Perusahaan & Pengarsipan Inventaris',
    groupId: 'operations-admin',
    groupLabel: 'Operasional, Administrasi & Kepatuhan',
    contextLevel: 'Praktik Profesional',
    description:
      'Penyusunan Surat Panggilan (SP), SPPD, pengamanan inventaris Barang Bukti (Barbut), rekapitulasi medis MCU, serta pelaporan dokumentasi perusahaan.',
    tools: ['Microsoft Office', 'Pengarsipan Digital', 'Kepatuhan SOP', 'Rekap Medis'],
    evidenceProjectSlugs: ['ledger-arsip-inventaris-digital', 'aerocare-sistem-rekap-mcu'],
    evidenceCareerIds: ['CAR-02', 'CAR-03'],
  },
  {
    id: 'CAP-03',
    name: 'Pengelolaan Alur Kerja & Perkantoran Digital',
    groupId: 'operations-admin',
    groupLabel: 'Operasional, Administrasi & Kepatuhan',
    contextLevel: 'Praktik Profesional',
    description:
      'Pengelolaan papan tugas, penjadwalan operasional, penyusunan laporan dokumen/tabel terstruktur, serta kesiapan sistem administrasi pajak digital.',
    tools: ['Trello', 'Microsoft Office', 'Coretax'],
    evidenceProjectSlugs: ['fieldgrid-verifikasi-survei', 'ledger-arsip-inventaris-digital'],
    evidenceCareerIds: ['CAR-01', 'CAR-02', 'CERT-03'],
  },
  {
    id: 'CAP-04',
    name: 'Kepatuhan Protokol & Operasional Lapangan',
    groupId: 'operations-admin',
    groupLabel: 'Operasional, Administrasi & Kepatuhan',
    contextLevel: 'Praktik Profesional',
    description:
      'Pelaksanaan prosedur MCU on-site untuk keselamatan penerbangan serta dukungan operasional lapangan dengan protokol keamanan ketat.',
    tools: ['SOP MCU Penerbangan', 'Protokol Keamanan', 'Koordinasi On-Site'],
    evidenceProjectSlugs: ['aerocare-sistem-rekap-mcu', 'ledger-arsip-inventaris-digital'],
    evidenceCareerIds: ['CAR-03', 'CAR-02'],
  },
  {
    id: 'CAP-05',
    name: 'Red Hat Enterprise Linux & Sistem Komputer',
    groupId: 'software-data',
    groupLabel: 'Perangkat Lunak, Sistem & Data',
    contextLevel: 'Tersertifikasi',
    description:
      'Pemahaman arsitektur sistem komputer serta administrasi dasar Red Hat Enterprise Linux (RH 124): baris perintah, struktur direktori, izin akses, dan layanan dasar.',
    tools: ['Red Hat Linux (RH 124)', 'Terminal Linux', 'Sistem Komputer'],
    evidenceProjectSlugs: ['sipology-node-01', 'ai-ops-r-analytics-lab'],
    evidenceCareerIds: ['CERT-06', 'EDU-01'],
  },
  {
    id: 'CAP-06',
    name: 'Pemrograman & Pengembangan Sistem Web',
    groupId: 'software-data',
    groupLabel: 'Perangkat Lunak, Sistem & Data',
    contextLevel: 'Proyek & Akademik',
    description:
      'Penerapan logika pemrograman, pembangunan aplikasi web berbasis komponen, pengelolaan rute halaman, serta pemisahan data terstruktur.',
    tools: ['Pemrograman', 'React / TypeScript', 'HTML / CSS', 'Git'],
    evidenceProjectSlugs: ['sipology-node-01', 'ledger-arsip-inventaris-digital'],
    evidenceCareerIds: ['EDU-01'],
  },
  {
    id: 'CAP-07',
    name: 'Analisis Data Dasar (R) & Produktivitas Google AI',
    groupId: 'software-data',
    groupLabel: 'Perangkat Lunak, Sistem & Data',
    contextLevel: 'Tersertifikasi',
    description:
      'Pengolahan data tabel dan statistik deskriptif menggunakan bahasa R serta pemanfaatan Google AI untuk mempercepat penyusunan dokumentasi kerja.',
    tools: ['Bahasa R', 'Google AI', 'Perancangan Prompt', 'Pembersihan Data'],
    evidenceProjectSlugs: ['ai-ops-r-analytics-lab', 'fieldgrid-verifikasi-survei'],
    evidenceCareerIds: ['CERT-02', 'CERT-04'],
  },
  {
    id: 'CAP-08',
    name: 'Desain UI/UX & Arsitektur Antarmuka',
    groupId: 'uiux-visual',
    groupLabel: 'Desain UI/UX & Komunikasi Visual',
    contextLevel: 'Proyek & Akademik',
    description:
      'Penyusunan alur pengguna, sketsa layar (wireframe), komponen antarmuka, dan tampilan responsif yang mengutamakan keterbacaan serta kemudahan navigasi.',
    tools: ['Figma', 'Sketch', 'Wireframe', 'Sistem Desain'],
    evidenceProjectSlugs: ['sipology-node-01', 'aerocare-sistem-rekap-mcu'],
    evidenceCareerIds: ['EDU-01'],
  },
  {
    id: 'CAP-09',
    name: 'Desain Grafis & Aset Komunikasi Visual',
    groupId: 'uiux-visual',
    groupLabel: 'Desain UI/UX & Komunikasi Visual',
    contextLevel: 'Proyek & Akademik',
    description:
      'Pengolahan foto dokumentasi, penyusunan materi presentasi, serta pembuatan aset visual digital yang rapi dan komunikatif.',
    tools: ['Adobe Photoshop', 'Canva', 'Tata Letak Visual'],
    evidenceProjectSlugs: ['sipology-node-01', 'aerocare-sistem-rekap-mcu'],
    evidenceCareerIds: ['EDU-01'],
  },
  {
    id: 'CAP-10',
    name: 'Pemasaran Digital & Manajemen Pemasaran',
    groupId: 'marketing-interpersonal',
    groupLabel: 'Pemasaran Digital & Interpersonal',
    contextLevel: 'Kompetensi Inti',
    description:
      'Pemahaman strategi komunikasi digital, penyusunan pesan audiens, dan perencanaan pengelolaan pemasaran secara terukur.',
    tools: ['Pemasaran Digital', 'Manajemen Pemasaran', 'Perencanaan Konten'],
    evidenceProjectSlugs: ['sipology-node-01'],
    evidenceCareerIds: ['EDU-01'],
  },
  {
    id: 'CAP-11',
    name: 'Komunikasi Persuasif, Presentasi & Kepemimpinan',
    groupId: 'marketing-interpersonal',
    groupLabel: 'Pemasaran Digital & Interpersonal',
    contextLevel: 'Praktik Profesional',
    description:
      'Membangun hubungan kerja efektif dengan responden, kru operasional, maupun rekan lintas tim; berinisiatif tinggi dan sigap dalam koordinasi.',
    tools: ['Komunikasi Efektif', 'Presentasi', 'Kepemimpinan', 'Kerja Sama Tim'],
    evidenceProjectSlugs: ['fieldgrid-verifikasi-survei', 'aerocare-sistem-rekap-mcu'],
    evidenceCareerIds: ['CAR-01', 'CAR-03', 'CERT-05'],
  },
  {
    id: 'CAP-12',
    name: 'Kemampuan Analitis & Pemecahan Masalah Kreatif',
    groupId: 'marketing-interpersonal',
    groupLabel: 'Pemasaran Digital & Interpersonal',
    contextLevel: 'Praktik Profesional',
    description:
      'Mengurai kendala operasional menjadi solusi praktis di lingkungan kerja beritme cepat, didukung kemauan kuat untuk terus belajar.',
    tools: ['Analisis Masalah', 'Adaptif', 'Kerja Cepat & Teliti'],
    evidenceProjectSlugs: ['fieldgrid-verifikasi-survei', 'ai-ops-r-analytics-lab'],
    evidenceCareerIds: ['CAR-01', 'CAR-02', 'CAR-03'],
  },
];
