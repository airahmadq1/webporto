# SIPOLOGY // NODE-01 — Personal Digital Workstation

Website portofolio pribadi untuk **Rahmad Hidayat Sipahutar** yang dibangun berdasarkan dokumen `PRD.pdf` (Konsep A: Personal Operating System · Moderate TUI · Visual-first) serta diperluas dengan modul khusus **Jenjang Karir** dan **Dokumentasi Foto** yang merujuk penuh pada `CV Terbaru_RahmadSip.pdf`.

## Struktur Direktori Aplikasi

- `00 Overview` (`/`) — Beranda komando, ringkasan identitas, sorotan proyek utama, cuplikan karir, cuplikan dokumentasi foto, dan log terbaru.
- `01 Identity` (`/identity`) — Biografi, file konfigurasi `profile.cfg`, etos kerja, pendidikan, dan akses langsung CV PDF.
- `02 Career Path` (`/career`) — Linimasa jenjang karir interaktif: pengalaman kerja (BPS, Polresta Deli Serdang, Maskapai Garuda Indonesia), pendidikan (Universitas Mikroskil, SMA Negeri 6 Medan), serta 6 sertifikasi terverifikasi.
- `03 Projects` (`/projects`, `/projects/featured`, `/projects/:slug`) — File explorer & grid proyek lengkap dengan filter kategori/status, Preview Window, dan Project Dossier detail.
- `04 Photo Archive` (`/gallery`) — Dokumentasi foto berbasis album, mode Contact Sheet / Editorial, metadata Inspector, dan Full-Screen Keyboard Lightbox (`←` / `→` / `Esc`).
- `05 Capabilities` (`/capabilities`) — Indeks keterampilan teknis & interpersonal yang terhubung langsung ke bukti pengalaman kerja, sertifikasi, dan proyek.
- `06 Field Notes` (`/field-notes`, `/field-notes/:slug`) — Catatan lapangan, pembelajaran, riset AI, dan eksperimen Linux & R.
- `07 Contact` (`/contact`) — Kanal email, WhatsApp, unduh CV PDF, catatan privasi, dan formulir tervalidasi.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi & cek TypeScript:

```bash
npm run build
npm run preview
```

## Cara Memperbarui Konten Tanpa Merusak Layout

Seluruh data konten terpisah dari komponen UI di dalam folder `src/data/`:

- **Profil & Kontak**: `src/data/profile.ts`
- **Jenjang Karir & Sertifikasi**: `src/data/career.ts`
- **Daftar Proyek & Link Demo/Repo**: `src/data/projects.ts` (tambahkan `demoUrl` atau `repositoryUrl` kapan saja)
- **Dokumentasi Foto**: Letakkan foto kamera asli Anda (`.jpg`, `.webp`, `.png`) ke `public/media/`, lalu perbarui daftar pada `src/data/photos.ts`
- **Kemampuan & Catatan**: `src/data/capabilities.ts` dan `src/data/fieldNotes.ts`
- **Endpoint Form Kontak (Opsional)**: Buat file `.env` dengan `VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxx` bila ingin pengiriman form langsung ke server. Tanpa variabel ini, formulir tetap memvalidasi input dan menyediakan tombol kirim langsung via Email Client / WhatsApp.
