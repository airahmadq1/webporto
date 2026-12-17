import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Camera,
  FolderKanban,
  Mail,
  Eye,
  FileDown,
  NotebookPen,
  Cpu,
  UserCheck,
} from 'lucide-react';
import { profile } from '../data/profile';
import { careerEntries } from '../data/career';
import { projects } from '../data/projects';
import { photoEntries } from '../data/photos';
import { fieldNotes } from '../data/fieldNotes';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const OverviewPage: React.FC = () => {
  const { setInspectorData, setPreviewProject, setLightboxPhotoId, setUiStatus } =
    useWorkstation();

  usePageMeta(
    'Beranda',
    'Portofolio digital Rahmad Hidayat Sipahutar (Sipology): Jenjang Karir, Proyek, Dokumentasi Foto, Keahlian, dan Catatan Lapangan.'
  );

  const featuredProject = projects[0];
  const workRoles = careerEntries.filter((c) => c.track === 'work');
  const certCount = careerEntries.filter((c) => c.track === 'certification').length;
  const featuredPhotos = photoEntries.filter((p) => p.featured).slice(0, 3);
  const recentNotes = fieldNotes.slice(0, 3);

  useEffect(() => {
    setUiStatus('SIAP');
    setInspectorData({
      kindLabel: 'BERANDA',
      code: 'UTAMA / 00',
      title: profile.displayName,
      subtitle: profile.roleTitle,
      status: 'AKTIF',
      statusTone: 'phosphor',
      metadata: [
        { label: 'Domisili', value: profile.location },
        { label: 'Pendidikan', value: profile.degree },
        { label: 'Pengalaman', value: `${workRoles.length} Peran Operasional` },
        { label: 'Sertifikasi', value: `${certCount} Terverifikasi (2022–2026)` },
      ],
      notes: profile.availability,
      tags: profile.focusAreas,
      primaryAction: { label: 'Lihat Jenjang Karir', to: '/career' },
      secondaryAction: { label: 'Unduh CV PDF', href: profile.cvPdfPath },
    });
  }, [setInspectorData, setUiStatus, workRoles.length, certCount]);

  return (
    <div className="page-stack">
      {/* Sambutan Utama */}
      <section className="hero-panel" aria-labelledby="overview-headline">
        <svg className="radar-ornament" viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="88" stroke="#2D4230" strokeWidth="1.2" fill="none" />
          <circle cx="110" cy="110" r="56" stroke="#39523D" strokeWidth="1.2" fill="none" />
          <circle cx="110" cy="110" r="26" stroke="#47664B" strokeWidth="1.2" fill="none" />
          <line x1="110" y1="12" x2="110" y2="208" stroke="#253627" strokeWidth="1" />
          <line x1="12" y1="110" x2="208" y2="110" stroke="#253627" strokeWidth="1" />
          <circle cx="110" cy="110" r="5" fill="#A9C96A" />
        </svg>

        <span className="kicker">{profile.subheadline}</span>
        <h1 id="overview-headline" className="page-title">
          {profile.displayName}
        </h1>
        <p className="lead-copy">{profile.summary}</p>

        <div className="btn-row" style={{ marginTop: 4 }}>
          <Link to="/projects" className="btn btn-primary">
            <FolderKanban size={15} aria-hidden="true" />
            <span>Jelajahi Proyek</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/career" className="btn">
            <Briefcase size={15} aria-hidden="true" />
            <span>Jenjang Karir</span>
          </Link>
          <Link to="/gallery" className="btn">
            <Camera size={15} aria-hidden="true" />
            <span>Dokumentasi Foto</span>
          </Link>
          <a
            href={profile.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <FileDown size={15} aria-hidden="true" />
            <span>Unduh CV PDF</span>
          </a>
        </div>
      </section>

      {/* Ringkasan Arsip */}
      <section className="grid-4" aria-label="Ringkasan arsip portofolio">
        <Link to="/career?track=work" className="stat-tile">
          <span className="stat-value">0{workRoles.length}</span>
          <span className="stat-label">Pengalaman Kerja</span>
        </Link>
        <Link to="/career?track=certification" className="stat-tile">
          <span className="stat-value">0{certCount}</span>
          <span className="stat-label">Sertifikasi Resmi</span>
        </Link>
        <Link to="/projects" className="stat-tile">
          <span className="stat-value">0{projects.length}</span>
          <span className="stat-label">Proyek &amp; Studi Kasus</span>
        </Link>
        <Link to="/gallery" className="stat-tile">
          <span className="stat-value">0{photoEntries.length}</span>
          <span className="stat-label">Dokumentasi Foto</span>
        </Link>
      </section>

      {/* Sorotan Proyek Utama */}
      <section className="section-block" aria-labelledby="featured-project-heading">
        <div className="section-header-row">
          <div>
            <span className="kicker">PROYEK UNGGULAN // {featuredProject.id}</span>
            <h2 id="featured-project-heading" className="section-title">
              Sorotan Karya Utama
            </h2>
          </div>
          <Link to="/projects/featured" className="btn btn-ghost btn-sm">
            <span>Semua Proyek Unggulan</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="panel-card">
          <div className="grid-2" style={{ alignItems: 'center', gap: 20 }}>
            <div className="photo-frame">
              <img
                src={featuredProject.coverImage}
                alt={featuredProject.coverAlt}
                width={960}
                height={540}
                fetchPriority="high"
                decoding="async"
              />
              <span className="photo-code-overlay">
                {featuredProject.id} · {featuredProject.status}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-phosphor">{featuredProject.status}</span>
                <span className="badge">{featuredProject.category}</span>
                <span className="mono-meta">{featuredProject.year}</span>
              </div>
              <h3 className="section-title" style={{ fontSize: '20px' }}>
                {featuredProject.title}
              </h3>
              <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                {featuredProject.summary}
              </p>
              <div className="tag-list">
                {featuredProject.stack.slice(0, 5).map((item) => (
                  <span key={item} className="tag-chip">
                    {item}
                  </span>
                ))}
              </div>
              <div className="btn-row" style={{ marginTop: 4 }}>
                <Link to={`/projects/${featuredProject.slug}`} className="btn btn-primary btn-sm">
                  <span>Buka Rincian</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setPreviewProject(featuredProject)}
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>Pratinjau Cepat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan Jenjang Karir */}
      <section className="section-block" aria-labelledby="career-snapshot-heading">
        <div className="section-header-row">
          <div>
            <span className="kicker">JENJANG KARIR // REKAM JEJAK</span>
            <h2 id="career-snapshot-heading" className="section-title">
              Pengalaman Kerja Terbaru
            </h2>
          </div>
          <Link to="/career" className="btn btn-ghost btn-sm">
            <span>Lihat Linimasa Lengkap</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-3">
          {workRoles.map((role) => (
            <Link
              key={role.id}
              to={`/career?track=work&focus=${role.id}`}
              className="panel-card panel-card-interactive"
              style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="badge badge-phosphor">{role.id}</span>
                <span className="mono-meta" style={{ fontSize: '11px' }}>
                  {role.period}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: '15.5px', fontFamily: 'var(--font-display)' }}>
                {role.role}
              </h3>
              <div className="mono-meta" style={{ color: 'var(--text-secondary)' }}>
                {role.organization}
              </div>
              <p className="muted-copy" style={{ fontSize: '13px' }}>
                {role.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Cuplikan Dokumentasi Foto */}
      <section className="section-block" aria-labelledby="gallery-preview-heading">
        <div className="section-header-row">
          <div>
            <span className="kicker">DOKUMENTASI FOTO // ARSIP VISUAL</span>
            <h2 id="gallery-preview-heading" className="section-title">
              Cuplikan Galeri Dokumentasi
            </h2>
          </div>
          <Link to="/gallery" className="btn btn-ghost btn-sm">
            <span>Buka Semua Foto</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-3">
          {featuredPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="photo-card"
              style={{ textAlign: 'left' }}
              onClick={() => setLightboxPhotoId(photo.id)}
            >
              <div className="photo-frame">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
                <span className="photo-code-overlay">{photo.id}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="mono-meta" style={{ fontSize: '11px' }}>
                  {photo.album} · {photo.date}
                </span>
                <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Catatan Terbaru & Akses Cepat */}
      <section className="grid-2">
        <div className="section-block">
          <div className="section-header-row">
            <div>
              <span className="kicker">AKTIVITAS TERBARU</span>
              <h2 className="section-title">Catatan Lapangan</h2>
            </div>
            <Link to="/field-notes" className="btn btn-ghost btn-sm">
              <span>Semua Catatan</span>
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recentNotes.map((note) => (
              <Link
                key={note.id}
                to={`/field-notes/${note.slug}`}
                className="panel-card panel-card-interactive"
                style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-phosphor">{note.type}</span>
                  <span className="mono-meta">{note.displayDate}</span>
                </div>
                <strong style={{ fontSize: '14.5px', lineHeight: 1.35 }}>{note.title}</strong>
                <span className="muted-copy" style={{ fontSize: '12.5px' }}>
                  {note.excerpt}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="section-block">
          <div>
            <span className="kicker">NAVIGASI CEPAT</span>
            <h2 className="section-title">Direktori Lainnya</h2>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <Link to="/identity" className="panel-card panel-card-interactive" style={{ padding: '14px' }}>
              <UserCheck size={18} color="var(--accent-phosphor)" aria-hidden="true" />
              <div style={{ marginTop: 8, fontWeight: 600 }}>01 · Profil</div>
              <p className="muted-copy" style={{ fontSize: '12.5px', marginTop: 4 }}>
                Biografi, biodata ringkas, &amp; pendidikan.
              </p>
            </Link>

            <Link to="/capabilities" className="panel-card panel-card-interactive" style={{ padding: '14px' }}>
              <Cpu size={18} color="var(--accent-phosphor)" aria-hidden="true" />
              <div style={{ marginTop: 8, fontWeight: 600 }}>05 · Keahlian</div>
              <p className="muted-copy" style={{ fontSize: '12.5px', marginTop: 4 }}>
                Keterampilan teknis &amp; bukti penerapannya.
              </p>
            </Link>

            <Link to="/field-notes" className="panel-card panel-card-interactive" style={{ padding: '14px' }}>
              <NotebookPen size={18} color="var(--accent-phosphor)" aria-hidden="true" />
              <div style={{ marginTop: 8, fontWeight: 600 }}>06 · Catatan</div>
              <p className="muted-copy" style={{ fontSize: '12.5px', marginTop: 4 }}>
                Catatan lapangan, riset AI, Linux &amp; R.
              </p>
            </Link>

            <Link to="/contact" className="panel-card panel-card-interactive" style={{ padding: '14px' }}>
              <Mail size={18} color="var(--accent-phosphor)" aria-hidden="true" />
              <div style={{ marginTop: 8, fontWeight: 600 }}>07 · Kontak</div>
              <p className="muted-copy" style={{ fontSize: '12.5px', marginTop: 4 }}>
                Email, WhatsApp, CV PDF, &amp; kirim pesan.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
