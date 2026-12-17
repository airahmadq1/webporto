import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Copy } from 'lucide-react';
import { fieldNotes } from '../data/fieldNotes';
import { projects } from '../data/projects';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const FieldNoteDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { setInspectorData, showToast, setUiStatus } = useWorkstation();

  const noteIndex = fieldNotes.findIndex((n) => n.slug === slug);
  const note = noteIndex >= 0 ? fieldNotes[noteIndex] : undefined;
  const prevNote = noteIndex > 0 ? fieldNotes[noteIndex - 1] : undefined;
  const nextNote =
    noteIndex >= 0 && noteIndex < fieldNotes.length - 1 ? fieldNotes[noteIndex + 1] : undefined;

  usePageMeta(
    note ? note.title : 'Catatan Tidak Ditemukan',
    note ? note.excerpt : 'Catatan lapangan tidak ditemukan di NODE-01.'
  );

  const relatedProjects = note
    ? projects.filter((p) => note.relatedProjectSlugs.includes(p.slug))
    : [];

  useEffect(() => {
    setUiStatus(note ? 'MEMBACA CATATAN' : 'TIDAK DITEMUKAN');
    if (!note) {
      setInspectorData({
        kindLabel: 'CATATAN',
        code: '404',
        title: 'Catatan Tidak Ditemukan',
        subtitle: `Alamat "${slug}" tidak tersedia.`,
        status: 'TIDAK ADA',
        statusTone: 'amber',
        metadata: [{ label: 'Saran', value: 'Kembali ke daftar Catatan' }],
        primaryAction: { label: 'Ke Daftar Catatan', to: '/field-notes' },
      });
      return;
    }

    setInspectorData({
      kindLabel: 'CATATAN',
      code: note.id,
      title: note.title,
      subtitle: `${note.type} · ${note.displayDate}`,
      status: note.readingTime,
      statusTone: 'phosphor',
      metadata: [
        { label: 'Kode Catatan', value: note.id },
        { label: 'Tanggal Terbit', value: note.displayDate },
        { label: 'Kategori', value: note.type },
      ],
      tags: note.tags,
      primaryAction: relatedProjects[0]
        ? { label: `Proyek: ${relatedProjects[0].id}`, to: `/projects/${relatedProjects[0].slug}` }
        : { label: 'Semua Catatan', to: '/field-notes' },
      secondaryAction: note.relatedCareerId
        ? { label: 'Lihat Karir Terkait', to: `/career?focus=${note.relatedCareerId}` }
        : undefined,
    });
  }, [note, relatedProjects, setInspectorData, setUiStatus, slug]);

  if (!note) {
    return (
      <div className="page-stack">
        <div className="empty-state">
          <span className="badge badge-amber">KESALAHAN // 404</span>
          <h1 className="section-title">Catatan Tidak Ditemukan</h1>
          <p className="muted-copy">
            Catatan dengan alamat <code>/field-notes/{slug}</code> tidak tersedia.
          </p>
          <Link to="/field-notes" className="btn btn-primary btn-sm">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Kembali ke Daftar Catatan</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="page-stack" style={{ maxWidth: 820 }}>
      <div>
        <Link to="/field-notes" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Kembali ke Daftar Catatan</span>
        </Link>
      </div>

      <header className="section-block">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-phosphor">
            {note.id} · {note.type}
          </span>
          <span className="mono-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Calendar size={12} aria-hidden="true" /> {note.displayDate}
          </span>
          <span className="mono-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={12} aria-hidden="true" /> {note.readingTime}
          </span>
        </div>

        <h1 className="page-title">{note.title}</h1>
        <p className="lead-copy">{note.excerpt}</p>
      </header>

      {note.coverImage && (
        <div className="panel-card" style={{ padding: 12 }}>
          <img
            src={note.coverImage}
            alt={note.coverAlt ?? note.title}
            width={960}
            height={540}
            fetchPriority="high"
            decoding="async"
            className="media-thumb"
            style={{ maxHeight: 360 }}
          />
        </div>
      )}

      <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {note.blocks.map((block, index) => {
          if (block.kind === 'heading') {
            return (
              <h2 key={index} className="section-title" style={{ marginTop: 8 }}>
                {block.content}
              </h2>
            );
          }

          if (block.kind === 'callout') {
            return (
              <div key={index} className="note-callout">
                {block.title && (
                  <span className="kicker" style={{ fontSize: '11px' }}>
                    {block.title}
                  </span>
                )}
                <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--text-primary)' }}>
                  {block.content}
                </p>
              </div>
            );
          }

          if (block.kind === 'list') {
            return (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>
                  {block.content}
                </p>
                <ul className="career-bullet-list" style={{ marginTop: 0 }}>
                  {block.items?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          }

          if (block.kind === 'code') {
            return (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-meta" style={{ textTransform: 'uppercase' }}>
                    {block.language ?? 'CONTOH'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ minHeight: 28, padding: '2px 8px' }}
                    onClick={() => {
                      navigator.clipboard?.writeText(block.content);
                      showToast('Cuplikan kode berhasil disalin.');
                    }}
                  >
                    <Copy size={12} aria-hidden="true" />
                    <span>Salin</span>
                  </button>
                </div>
                <pre className="code-block">
                  <code>{block.content}</code>
                </pre>
              </div>
            );
          }

          return (
            <p
              key={index}
              style={{ margin: 0, fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.72 }}
            >
              {block.content}
            </p>
          );
        })}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            paddingTop: 14,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div className="tag-list">
            {note.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                #{tag}
              </span>
            ))}
          </div>

          {relatedProjects.length > 0 && (
            <div className="btn-row">
              {relatedProjects.map((prj) => (
                <Link key={prj.id} to={`/projects/${prj.slug}`} className="btn btn-ghost btn-sm">
                  <span>Proyek: {prj.id}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav className="grid-2" aria-label="Navigasi catatan lainnya">
        {prevNote ? (
          <Link to={`/field-notes/${prevNote.slug}`} className="panel-card panel-card-interactive">
            <span className="mono-meta">← CATATAN LEBIH BARU</span>
            <div style={{ marginTop: 6, fontWeight: 600 }}>{prevNote.title}</div>
          </Link>
        ) : (
          <div />
        )}
        {nextNote && (
          <Link
            to={`/field-notes/${nextNote.slug}`}
            className="panel-card panel-card-interactive"
            style={{ textAlign: 'right' }}
          >
            <span className="mono-meta">CATATAN SEBELUMNYA →</span>
            <div style={{ marginTop: 6, fontWeight: 600 }}>{nextNote.title}</div>
          </Link>
        )}
      </nav>
    </article>
  );
};
