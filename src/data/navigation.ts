import { NavigationItem } from '../types/content';
import { projects } from './projects';

export const navigationItems: NavigationItem[] = [
  {
    id: 'overview',
    indexCode: '00',
    label: 'Beranda',
    shortLabel: 'Beranda',
    path: '/',
    description: 'Ringkasan profil, sorotan karir, proyek unggulan, dokumentasi foto, dan catatan terbaru.',
  },
  {
    id: 'identity',
    indexCode: '01',
    label: 'Profil',
    shortLabel: 'Profil',
    path: '/identity',
    description: 'Biografi lengkap, rincian biodata, etos kerja, pendidikan, dan unduh CV PDF.',
  },
  {
    id: 'career',
    indexCode: '02',
    label: 'Jenjang Karir',
    shortLabel: 'Karir',
    path: '/career',
    description: 'Linimasa pengalaman kerja, pendidikan, dan 6 sertifikasi terverifikasi.',
    children: [
      { id: 'career-work', label: 'Pengalaman Kerja', path: '/career?track=work', badge: '3' },
      { id: 'career-edu', label: 'Pendidikan', path: '/career?track=education', badge: '2' },
      { id: 'career-cert', label: 'Sertifikasi', path: '/career?track=certification', badge: '6' },
    ],
  },
  {
    id: 'projects',
    indexCode: '03',
    label: 'Proyek',
    shortLabel: 'Proyek',
    path: '/projects',
    description: 'Arsip proyek, studi kasus, rancangan UI/UX, dan dokumen rincian teknis.',
    children: [
      {
        id: 'projects-featured',
        label: 'Unggulan',
        path: '/projects/featured',
        badge: String(projects.filter((p) => p.featured).length),
      },
      ...projects.slice(0, 3).map((project) => ({
        id: `nav-${project.id}`,
        label: project.codeName,
        path: `/projects/${project.slug}`,
      })),
    ],
  },
  {
    id: 'gallery',
    indexCode: '04',
    label: 'Dokumentasi Foto',
    shortLabel: 'Foto',
    path: '/gallery',
    description: 'Galeri foto kegiatan lapangan, karir, ruang kerja, desain, dan komunitas.',
    children: [
      { id: 'gal-field', label: 'Lapangan & Karir', path: '/gallery?album=Lapangan%20%26%20Karir' },
      {
        id: 'gal-tech',
        label: 'Teknologi & Ruang Kerja',
        path: '/gallery?album=Teknologi%20%26%20Ruang%20Kerja',
      },
      { id: 'gal-design', label: 'Desain & Visual', path: '/gallery?album=Desain%20%26%20Visual' },
    ],
  },
  {
    id: 'capabilities',
    indexCode: '05',
    label: 'Keahlian',
    shortLabel: 'Keahlian',
    path: '/capabilities',
    description: 'Daftar kemampuan teknis dan interpersonal yang terhubung ke bukti nyata.',
  },
  {
    id: 'field-notes',
    indexCode: '06',
    label: 'Catatan',
    shortLabel: 'Catatan',
    path: '/field-notes',
    description: 'Catatan lapangan, pembelajaran kerja, riset AI, dan eksperimen teknis.',
  },
  {
    id: 'contact',
    indexCode: '07',
    label: 'Kontak',
    shortLabel: 'Kontak',
    path: '/contact',
    description: 'Email, WhatsApp, unduh CV PDF, dan formulir pesan tervalidasi.',
  },
];
