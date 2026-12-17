import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, RotateCcw, Search } from 'lucide-react';
import { fieldNotes } from '../data/fieldNotes';
import { FieldNoteType } from '../types/content';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

const noteTypes: ('Semua' | FieldNoteType)[] = [
  'Semua',
  'Proyek',
  'Pembelajaran',
  'Riset',
  'Eksperimen',
];

export const FieldNotesPage: React.FC = () => {
  const { setInspectorData, setUiStatus } = useWorkstation();
  const [activeType, setActiveType] = useState<'Semua' | FieldNoteType>('Semua');
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(fieldNotes[0].slug);

  usePageMeta(
    'Catatan Lapangan',
    'Catatan lapangan, pembelajaran Sensus Ekonomi, riset Google AI, serta eksperimen Linux dan bahasa R dari Rahmad Hidayat Sipahutar.'
  );

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fieldNotes
      .filter((note) => (activeType === 'Semua' ? true : note.type === activeType))
      .filter((note) => {
        if (!q) return true;
        return (
          note.title.toLowerCase().includes(q) ||
          note.excerpt.toLowerCase().includes(q) ||
          note.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [activeType, query]);

  const selectedNote =
    filteredNotes.find((n) => n.slug === selectedSlug) ?? filteredNotes[0];

  useEffect(() => {
    setUiStatus('SIAP');
    if (!selectedNote) return;
    setInspectorData({
      kindLabel: 'CATATAN',
      code: selectedNote.id,
      title: selectedNote.title,
      subtitle: `${selectedNote.type} · ${selectedNote.displayDate}`,
      status: selectedNote.readingTime,
      statusTone: 'phosphor',
      metadata: [
        { label: 'Kode Catatan', value: selectedNote.id },
        { label: 'Kategori', value: selectedNote.type },
        { label: 'Tanggal', value: selectedNote.displayDate },
      ],
      notes: selectedNote.excerpt,
      tags: selectedNote.tags,
      primaryAction: {
        label: 'Baca Catatan Lengkap',
        to: `/field-notes/${selectedNote.slug}`,
      },
    });
  }, [selectedNote, setInspectorData, setUiStatus]);

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="kicker">06 // CATATAN LAPANGAN &amp; AKTIVITAS</span>
        <h1 className="page-title">Catatan Lapangan &amp; Eksperimen</h1>
        <p className="lead-copy">
          Dokumentasi proses berpikir, pengalaman dari pekerjaan lapangan, perancangan NODE-01, dan
          eksplorasi teknologi (Google AI, bahasa R, serta Red Hat Linux). Diurutkan dari yang
          terbaru.
        </p>
      </section>

      <section className="filter-panel" aria-label="Filter dan pencarian catatan">
        <div className="toolbar-row">
          <div className="filter-pills" role="tablist" aria-label="Filter kategori catatan">
            {noteTypes.map((type) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={activeType === type}
                className={`filter-pill ${activeType === type ? 'is-active' : ''}`}
                onClick={() => setActiveType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search size={14} color="var(--text-muted)" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari catatan atau topik..."
              aria-label="Cari catatan lapangan"
            />
          </div>
        </div>
      </section>

      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p className="mono-meta">Tidak ada catatan yang cocok dengan filter aktif.</p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setActiveType('Semua');
              setQuery('');
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Atur Ulang Filter</span>
          </button>
        </div>
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredNotes.map((note) => {
            const selected = selectedNote?.slug === note.slug;
            return (
              <article
                key={note.id}
                className={`panel-card panel-card-interactive ${selected ? 'is-selected' : ''}`}
                onClick={() => setSelectedSlug(note.slug)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                    marginBottom: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-phosphor">{note.type}</span>
                    <span className="mono-meta">{note.id}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      className="mono-meta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <Calendar size={12} aria-hidden="true" /> {note.displayDate}
                    </span>
                    <span
                      className="mono-meta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <Clock size={12} aria-hidden="true" /> {note.readingTime}
                    </span>
                  </div>
                </div>

                <h2 className="section-title" style={{ marginBottom: 6 }}>
                  {note.title}
                </h2>
                <p className="muted-copy" style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
                  {note.excerpt}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="tag-list">
                    {note.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <Link to={`/field-notes/${note.slug}`} className="btn btn-primary btn-sm">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
