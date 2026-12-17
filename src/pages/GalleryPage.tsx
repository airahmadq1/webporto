import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Maximize2,
  MapPin,
  Calendar,
  LayoutGrid,
  Columns2,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { photoEntries } from '../data/photos';
import { PhotoAlbum, PhotoEntry } from '../types/content';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

const albums: ('Semua' | PhotoAlbum)[] = [
  'Semua',
  'Lapangan & Karir',
  'Teknologi & Ruang Kerja',
  'Desain & Visual',
  'Kegiatan & Komunitas',
];

export const GalleryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setInspectorData, setLightboxPhotoId, setUiStatus } = useWorkstation();

  const activeAlbum = (searchParams.get('album') as 'Semua' | PhotoAlbum | null) ?? 'Semua';
  const [layoutMode, setLayoutMode] = useState<'sheet' | 'editorial'>('sheet');
  const [selectedId, setSelectedId] = useState<string>(photoEntries[0].id);

  usePageMeta(
    'Dokumentasi Foto',
    'Dokumentasi foto dan arsip visual perjalanan karir, kegiatan lapangan, ruang kerja, dan proyek Rahmad Hidayat Sipahutar.'
  );

  const filteredPhotos = useMemo(() => {
    if (activeAlbum === 'Semua') return photoEntries;
    return photoEntries.filter((p) => p.album === activeAlbum);
  }, [activeAlbum]);

  const selectedPhoto: PhotoEntry | undefined =
    filteredPhotos.find((p) => p.id === selectedId) ?? filteredPhotos[0];

  useEffect(() => {
    setUiStatus('SIAP');
    if (!selectedPhoto) return;
    setInspectorData({
      kindLabel: 'DOKUMENTASI FOTO',
      code: selectedPhoto.id,
      title: selectedPhoto.title,
      subtitle: `${selectedPhoto.album} · ${selectedPhoto.date}`,
      status: selectedPhoto.technicalMeta.archiveSeries,
      statusTone: 'phosphor',
      metadata: [
        { label: 'Kode Arsip', value: selectedPhoto.code },
        { label: 'Lokasi', value: selectedPhoto.location },
        { label: 'Format', value: selectedPhoto.technicalMeta.format },
        { label: 'Catatan Sumber', value: selectedPhoto.technicalMeta.sourceNote },
      ],
      notes: selectedPhoto.story,
      tags: selectedPhoto.tags,
      primaryAction: {
        label: 'Buka Layar Penuh',
        onClick: () => setLightboxPhotoId(selectedPhoto.id),
      },
      secondaryAction: selectedPhoto.linkedProjectSlug
        ? {
            label: 'Lihat Proyek Terkait',
            to: `/projects/${selectedPhoto.linkedProjectSlug}`,
          }
        : undefined,
    });
  }, [selectedPhoto, setInspectorData, setLightboxPhotoId, setUiStatus]);

  const selectAlbum = (album: 'Semua' | PhotoAlbum) => {
    const next = new URLSearchParams(searchParams);
    if (album === 'Semua') next.delete('album');
    else next.set('album', album);
    setSearchParams(next);
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <div className="section-header-row">
          <div>
            <span className="kicker">04 // DOKUMENTASI FOTO &amp; ARSIP VISUAL</span>
            <h1 className="page-title">Dokumentasi Foto &amp; Arsip Visual</h1>
          </div>

          <div className="btn-row">
            <button
              type="button"
              className={`icon-btn desktop-only-control ${layoutMode === 'sheet' ? 'is-active' : ''}`}
              aria-label="Tampilan kisi 3 kolom"
              aria-pressed={layoutMode === 'sheet'}
              title="Tampilan Kisi (3 Kolom)"
              onClick={() => setLayoutMode('sheet')}
            >
              <LayoutGrid size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`icon-btn desktop-only-control ${layoutMode === 'editorial' ? 'is-active' : ''}`}
              aria-label="Tampilan editorial dengan cerita lengkap"
              aria-pressed={layoutMode === 'editorial'}
              title="Tampilan Editorial (2 Kolom + Cerita)"
              onClick={() => setLayoutMode('editorial')}
            >
              <Columns2 size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="lead-copy">
          Kumpulan dokumentasi visual yang mendampingi perjalanan karir lapangan, lingkungan kerja
          digital, proses desain antarmuka, dan kegiatan akademik. Pilih foto untuk melihat
          keterangannya di panel samping atau klik Perbesar untuk tampilan layar penuh.
        </p>
      </section>

      <section className="filter-panel" aria-label="Filter album foto">
        <div className="toolbar-row">
          <div className="filter-pills" role="tablist" aria-label="Pilih album dokumentasi">
            {albums.map((album) => {
              const count =
                album === 'Semua'
                  ? photoEntries.length
                  : photoEntries.filter((p) => p.album === album).length;
              return (
                <button
                  key={album}
                  type="button"
                  role="tab"
                  aria-selected={activeAlbum === album}
                  className={`filter-pill ${activeAlbum === album ? 'is-active' : ''}`}
                  onClick={() => selectAlbum(album)}
                >
                  <span>{album}</span>
                  <span className="dir-child-badge">{count}</span>
                </button>
              );
            })}
          </div>
          <span className="mono-meta">{filteredPhotos.length} dokumentasi ditampilkan</span>
        </div>
      </section>

      {filteredPhotos.length === 0 ? (
        <div className="empty-state">
          <p className="mono-meta">Belum ada foto dalam album &ldquo;{activeAlbum}&rdquo;.</p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => selectAlbum('Semua')}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Tampilkan Semua Album</span>
          </button>
        </div>
      ) : (
        <section
          className={layoutMode === 'sheet' ? 'grid-3' : 'grid-2'}
          aria-label="Daftar dokumentasi foto"
        >
          {filteredPhotos.map((photo) => {
            const isSelected = selectedPhoto?.id === photo.id;
            return (
              <article
                key={photo.id}
                className={`photo-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(photo.id)}
                onDoubleClick={() => setLightboxPhotoId(photo.id)}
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
                  <span className="photo-code-overlay">
                    {photo.id} · {photo.date}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="badge" style={{ fontSize: '10.5px' }}>
                      {photo.album}
                    </span>
                    <span
                      className="mono-meta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '11px' }}
                    >
                      <MapPin size={11} aria-hidden="true" /> {photo.location.split(',')[0]}
                    </span>
                  </div>

                  <h2 style={{ margin: 0, fontSize: '16px', fontFamily: 'var(--font-display)' }}>
                    {photo.title}
                  </h2>

                  <p className="muted-copy" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {layoutMode === 'editorial' ? photo.story : photo.caption}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginTop: 'auto',
                      paddingTop: 8,
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      className="mono-meta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '11px' }}
                    >
                      <Calendar size={11} aria-hidden="true" /> {photo.technicalMeta.archiveSeries}
                    </span>

                    <div className="btn-row" style={{ gap: 6 }}>
                      {photo.linkedCareerId && layoutMode === 'editorial' && (
                        <Link
                          to={`/career?focus=${photo.linkedCareerId}`}
                          className="btn btn-ghost btn-sm"
                          style={{ minHeight: 32, padding: '4px 8px' }}
                        >
                          <span>Karir</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </Link>
                      )}
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ minHeight: 32, padding: '4px 10px' }}
                        aria-label={`Perbesar foto ${photo.title}`}
                        onClick={() => setLightboxPhotoId(photo.id)}
                      >
                        <Maximize2 size={12} aria-hidden="true" />
                        <span>Perbesar</span>
                      </button>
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
