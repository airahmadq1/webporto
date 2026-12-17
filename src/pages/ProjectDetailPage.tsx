import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { projects } from '../data/projects';
import { careerEntries } from '../data/career';
import { capabilities } from '../data/capabilities';
import { fieldNotes } from '../data/fieldNotes';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { setInspectorData, setUiStatus } = useWorkstation();

  const project = projects.find((p) => p.slug === slug);

  usePageMeta(
    project ? project.title : 'Proyek Tidak Ditemukan',
    project ? project.summary : 'Halaman rincian proyek tidak ditemukan di NODE-01.'
  );

  const relatedCareer = project?.relatedCareerId
    ? careerEntries.find((c) => c.id === project.relatedCareerId)
    : undefined;
  const relatedCaps = project
    ? capabilities.filter((c) => project.relatedCapabilityIds.includes(c.id))
    : [];
  const relatedNotes = project
    ? fieldNotes.filter((n) => project.relatedNoteSlugs.includes(n.slug))
    : [];

  useEffect(() => {
    setUiStatus(project ? 'RINCIAN TERBUKA' : 'TIDAK DITEMUKAN');
    if (!project) {
      setInspectorData({
        kindLabel: 'PROYEK',
        code: '404',
        title: 'Proyek Tidak Ditemukan',
        subtitle: `Alamat "${slug}" tidak terdaftar pada arsip NODE-01.`,
        status: 'TIDAK ADA',
        statusTone: 'amber',
        metadata: [{ label: 'Saran', value: 'Kembali ke daftar proyek' }],
        primaryAction: { label: 'Kembali ke Proyek', to: '/projects' },
      });
      return;
    }

    setInspectorData({
      kindLabel: 'RINCIAN PROYEK',
      code: project.id,
      title: project.title,
      subtitle: project.role,
      status: project.status,
      statusTone: project.status === 'Aktif' ? 'phosphor' : 'neutral',
      metadata: [
        { label: 'Kode Proyek', value: project.codeName },
        { label: 'Kategori', value: project.category },
        { label: 'Tahun', value: project.year },
        ...(relatedCareer ? [{ label: 'Terkait Karir', value: relatedCareer.organization }] : []),
      ],
      notes: project.objective,
      tags: project.stack,
      primaryAction: { label: 'Diskusikan Proyek Ini', to: '/contact' },
      secondaryAction: { label: 'Lihat Semua Proyek', to: '/projects' },
    });
  }, [project, relatedCareer, setInspectorData, setUiStatus, slug]);

  if (!project) {
    return (
      <div className="page-stack">
        <div className="empty-state">
          <span className="badge badge-amber">KESALAHAN // 404</span>
          <h1 className="section-title">Rincian Proyek Tidak Ditemukan</h1>
          <p className="muted-copy">
            Berkas proyek dengan alamat <code>/projects/{slug}</code> tidak tersedia atau sudah
            dipindahkan.
          </p>
          <Link to="/projects" className="btn btn-primary btn-sm">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Kembali ke Daftar Proyek</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div>
        <Link to="/projects" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>
      </div>

      <section className="section-block">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-phosphor">
            {project.id} · {project.status}
          </span>
          <span className="badge">{project.category}</span>
          <span className="mono-meta">
            {project.codeName} · {project.year}
          </span>
        </div>
        <h1 className="page-title">{project.title}</h1>
        <p className="lead-copy">{project.summary}</p>

        {(project.demoUrl || project.repositoryUrl) && (
          <div className="btn-row">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>Buka Demo Langsung</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                <span>Lihat Kode Sumber</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </section>

      <div className="panel-card" style={{ padding: 12 }}>
        <img
          src={project.coverImage}
          alt={project.coverAlt}
          width={960}
          height={540}
          fetchPriority="high"
          decoding="async"
          className="media-thumb"
          style={{ maxHeight: 420 }}
        />
      </div>

      <section className="grid-2">
        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="kicker">01 // MASALAH &amp; LATAR BELAKANG</span>
          <h2 className="section-title">Tantangan yang Dihadapi</h2>
          <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
            {project.problem}
          </p>
        </div>

        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="kicker">02 // TUJUAN &amp; SOLUSI</span>
          <h2 className="section-title">Pendekatan yang Dibangun</h2>
          <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
            {project.solution}
          </p>
        </div>
      </section>

      <section className="grid-2">
        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="kicker">FITUR &amp; KOMPONEN UTAMA</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {project.features.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span className="mono-meta" style={{ color: 'var(--accent-phosphor)', flexShrink: 0 }}>
                  0{idx + 1}
                </span>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="kicker">HASIL &amp; DAMPAK</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {project.outcomes.map((outcome, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                <CheckCircle2
                  size={16}
                  color="var(--accent-phosphor)"
                  style={{ marginTop: 3, flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <span className="kicker">ALUR KERJA // PROSES PENGERJAAN</span>
        <h2 className="section-title">Tahapan Pelaksanaan</h2>
        <div className="grid-3">
          {project.process.map((step) => (
            <div key={step.phase} className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="mono-meta" style={{ color: 'var(--accent-phosphor)' }}>
                {step.phase}
              </span>
              <h3 style={{ margin: 0, fontSize: '16px', fontFamily: 'var(--font-display)' }}>
                {step.title}
              </h3>
              <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="section-block">
          <span className="kicker">DOKUMENTASI VISUAL</span>
          <h2 className="section-title">Galeri Proyek</h2>
          <div className="grid-2">
            {project.gallery.map((item, idx) => (
              <figure
                key={idx}
                className="panel-card"
                style={{ margin: 0, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={960}
                  height={600}
                  className="media-thumb"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="muted-copy" style={{ fontSize: '12.5px' }}>
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="kicker">TEKNOLOGI &amp; PERANGKAT</span>
          <div className="tag-list">
            {project.stack.map((tech) => (
              <span key={tech} className="badge">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(relatedCareer || relatedCaps.length > 0 || relatedNotes.length > 0) && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              paddingTop: 12,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {relatedCareer && (
              <Link
                to={`/career?track=${relatedCareer.track}&focus=${relatedCareer.id}`}
                className="btn btn-ghost btn-sm"
              >
                <span>Karir: {relatedCareer.organization}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            )}
            {relatedCaps.map((cap) => (
              <Link
                key={cap.id}
                to={`/capabilities?group=${cap.groupId}`}
                className="btn btn-ghost btn-sm"
              >
                <span>Keahlian: {cap.name.split('&')[0].trim()}</span>
              </Link>
            ))}
            {relatedNotes.map((note) => (
              <Link key={note.id} to={`/field-notes/${note.slug}`} className="btn btn-ghost btn-sm">
                <span>Catatan: {note.id}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <span className="muted-copy">
            Tertarik mendiskusikan studi kasus atau kolaborasi serupa?
          </span>
          <Link to="/contact" className="btn btn-primary btn-sm">
            <Mail size={14} aria-hidden="true" />
            <span>Hubungi Rahmad</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
