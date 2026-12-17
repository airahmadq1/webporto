import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Search,
  ArrowUpRight,
  Camera,
  RotateCcw,
} from 'lucide-react';
import { careerEntries } from '../data/career';
import { CareerEntry, CareerTrack } from '../types/content';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

const trackLabels: Record<'all' | CareerTrack, string> = {
  all: 'Semua Linimasa',
  work: 'Pengalaman Kerja',
  education: 'Pendidikan',
  certification: 'Sertifikasi & Pelatihan',
};

const trackStatusLabel: Record<CareerTrack, string> = {
  work: 'KERJA',
  education: 'PENDIDIKAN',
  certification: 'SERTIFIKASI',
};

export const CareerPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setInspectorData, setLightboxPhotoId, setUiStatus } = useWorkstation();

  const urlTrack = (searchParams.get('track') as 'all' | CareerTrack | null) ?? 'all';
  const focusId = searchParams.get('focus');

  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(focusId ?? careerEntries[0].id);

  usePageMeta(
    'Jenjang Karir',
    'Jenjang karir lengkap Rahmad Hidayat Sipahutar: BPS, Polresta Deli Serdang, Maskapai Garuda Indonesia, Universitas Mikroskil, dan 6 sertifikasi resmi.'
  );

  useEffect(() => {
    if (focusId) setSelectedId(focusId);
  }, [focusId]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return careerEntries
      .filter((entry) => (urlTrack === 'all' ? true : entry.track === urlTrack))
      .filter((entry) => {
        if (!q) return true;
        return (
          entry.role.toLowerCase().includes(q) ||
          entry.organization.toLowerCase().includes(q) ||
          entry.summary.toLowerCase().includes(q) ||
          entry.skillsApplied.some((s) => s.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b.sortYear - a.sortYear);
  }, [urlTrack, query]);

  const selectedEntry: CareerEntry =
    filteredEntries.find((item) => item.id === selectedId) ??
    careerEntries.find((item) => item.id === selectedId) ??
    filteredEntries[0] ??
    careerEntries[0];

  useEffect(() => {
    setUiStatus('SIAP');
    if (!selectedEntry) return;
    setInspectorData({
      kindLabel: 'JENJANG KARIR',
      code: selectedEntry.id,
      title: selectedEntry.role,
      subtitle: selectedEntry.organization,
      status: trackStatusLabel[selectedEntry.track],
      statusTone: selectedEntry.track === 'work' ? 'phosphor' : 'neutral',
      metadata: [
        { label: 'Periode', value: selectedEntry.period },
        { label: 'Lokasi', value: selectedEntry.location },
        { label: 'Kategori', value: selectedEntry.employmentType },
        ...(selectedEntry.metrics?.slice(0, 1).map((m) => ({
          label: m.label,
          value: m.value,
        })) ?? []),
      ],
      notes: selectedEntry.summary,
      tags: selectedEntry.skillsApplied,
      primaryAction: selectedEntry.relatedProjectSlugs[0]
        ? {
            label: 'Buka Proyek Terkait',
            to: `/projects/${selectedEntry.relatedProjectSlugs[0]}`,
          }
        : { label: 'Lihat Daftar Keahlian', to: '/capabilities' },
      secondaryAction: selectedEntry.relatedPhotoIds[0]
        ? {
            label: 'Lihat Foto Dokumentasi',
            onClick: () => setLightboxPhotoId(selectedEntry.relatedPhotoIds[0]),
          }
        : undefined,
    });
  }, [selectedEntry, setInspectorData, setLightboxPhotoId, setUiStatus]);

  const setTrack = (track: 'all' | CareerTrack) => {
    const next = new URLSearchParams(searchParams);
    if (track === 'all') next.delete('track');
    else next.set('track', track);
    next.delete('focus');
    setSearchParams(next);
  };

  const trackBadgeIcon = (track: CareerTrack) => {
    if (track === 'work') return <Briefcase size={12} aria-hidden="true" />;
    if (track === 'education') return <GraduationCap size={12} aria-hidden="true" />;
    return <Award size={12} aria-hidden="true" />;
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="kicker">02 // JENJANG KARIR &amp; SERTIFIKASI</span>
        <h1 className="page-title">Jenjang Karir, Pendidikan &amp; Sertifikasi</h1>
        <p className="lead-copy">
          Rekam jejak profesional lintas operasional lapangan, administrasi hukum, keselamatan
          penerbangan, pendidikan Teknik Informatika, dan pelatihan teknologi. Pilih tiap simpul
          untuk melihat rinciannya di panel ringkasan.
        </p>
      </section>

      <section className="filter-panel" aria-label="Filter linimasa karir">
        <div className="toolbar-row">
          <div className="filter-pills" role="tablist" aria-label="Filter kategori karir">
            {(['all', 'work', 'education', 'certification'] as const).map((track) => {
              const count =
                track === 'all'
                  ? careerEntries.length
                  : careerEntries.filter((c) => c.track === track).length;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={urlTrack === track}
                  className={`filter-pill ${urlTrack === track ? 'is-active' : ''}`}
                  onClick={() => setTrack(track)}
                >
                  <span>{trackLabels[track]}</span>
                  <span className="dir-child-badge">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="search-input-wrap">
            <Search size={14} color="var(--text-muted)" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari BPS, Garuda, Linux, R..."
              aria-label="Cari riwayat karir atau sertifikasi"
            />
          </div>
        </div>
      </section>

      {filteredEntries.length === 0 ? (
        <div className="empty-state">
          <p className="mono-meta">Tidak ada entri jenjang karir yang cocok dengan &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setQuery('');
              setTrack('all');
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Atur Ulang Filter</span>
          </button>
        </div>
      ) : (
        <section className="career-timeline" aria-label="Linimasa karir kronologis">
          {filteredEntries.map((entry) => {
            const isSelected = selectedEntry?.id === entry.id;
            return (
              <article
                key={entry.id}
                className={`career-node ${entry.track === 'work' ? 'is-work' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <span className="career-dot" aria-hidden="true" />
                <div
                  className={`panel-card panel-card-interactive ${isSelected ? 'is-selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(entry.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(entry.id);
                    }
                  }}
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        className={`badge ${
                          entry.track === 'work'
                            ? 'badge-phosphor'
                            : entry.track === 'certification'
                              ? 'badge-amber'
                              : ''
                        }`}
                      >
                        {trackBadgeIcon(entry.track)}
                        <span>{entry.employmentType}</span>
                      </span>
                      <span className="mono-meta">{entry.id}</span>
                    </div>
                    <span className="mono-meta" style={{ color: 'var(--text-primary)' }}>
                      {entry.period}
                    </span>
                  </div>

                  <h2 className="section-title" style={{ fontSize: '19px', marginBottom: 4 }}>
                    {entry.role}
                  </h2>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      flexWrap: 'wrap',
                      marginBottom: 10,
                    }}
                  >
                    <span style={{ fontWeight: 500, color: 'var(--accent-phosphor)' }}>
                      {entry.organization}
                    </span>
                    <span
                      className="mono-meta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <MapPin size={12} aria-hidden="true" /> {entry.location}
                    </span>
                  </div>

                  <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                    {entry.summary}
                  </p>

                  {entry.metrics && entry.metrics.length > 0 && (
                    <div className="grid-3" style={{ marginTop: 12, gap: 8 }}>
                      {entry.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--bg-panel-subtle)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div className="inspector-kv-label">{metric.label}</div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '12px',
                              color: 'var(--accent-phosphor)',
                              marginTop: 2,
                            }}
                          >
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul className="career-bullet-list">
                    {entry.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      flexWrap: 'wrap',
                      marginTop: 14,
                      paddingTop: 12,
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="tag-list">
                      {entry.skillsApplied.map((skill) => (
                        <span key={skill} className="tag-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="btn-row" onClick={(e) => e.stopPropagation()}>
                      {entry.relatedPhotoIds[0] && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setLightboxPhotoId(entry.relatedPhotoIds[0])}
                        >
                          <Camera size={13} aria-hidden="true" />
                          <span>Foto</span>
                        </button>
                      )}
                      {entry.relatedProjectSlugs[0] && (
                        <Link
                          to={`/projects/${entry.relatedProjectSlugs[0]}`}
                          className="btn btn-ghost btn-sm"
                        >
                          <span>Proyek Terkait</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
