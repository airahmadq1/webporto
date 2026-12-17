import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { useWorkstation } from '../../context/WorkstationContext';
import { photoEntries } from '../../data/photos';

export const PhotoLightbox: React.FC = () => {
  const { lightboxPhotoId, setLightboxPhotoId } = useWorkstation();

  const currentIndex = photoEntries.findIndex((p) => p.id === lightboxPhotoId);
  const currentPhoto = currentIndex >= 0 ? photoEntries[currentIndex] : null;

  const goPrev = () => {
    if (!photoEntries.length) return;
    const prevIdx = (currentIndex - 1 + photoEntries.length) % photoEntries.length;
    setLightboxPhotoId(photoEntries[prevIdx].id);
  };

  const goNext = () => {
    if (!photoEntries.length) return;
    const nextIdx = (currentIndex + 1) % photoEntries.length;
    setLightboxPhotoId(photoEntries[nextIdx].id);
  };

  useEffect(() => {
    if (!currentPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!currentPhoto) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={() => setLightboxPhotoId(null)}
    >
      <div
        className="lightbox-shell"
        role="dialog"
        aria-modal="true"
        aria-label={`Penampil foto: ${currentPhoto.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="preview-window-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <span className="badge badge-phosphor">{currentPhoto.id}</span>
            <span
              className="mono-meta"
              style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            >
              {currentPhoto.code} · {currentIndex + 1} / {photoEntries.length}
            </span>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Tutup penampil foto"
            onClick={() => setLightboxPhotoId(null)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav-btn prev"
            aria-label="Foto sebelumnya"
            onClick={goPrev}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            width={960}
            height={600}
            decoding="async"
          />

          <button
            type="button"
            className="lightbox-nav-btn next"
            aria-label="Foto berikutnya"
            onClick={goNext}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div
          style={{
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            borderTop: '1px solid var(--border-default)',
            overflowY: 'auto',
          }}
        >
          <div className="section-header-row">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                <span className="badge">{currentPhoto.album}</span>
                <span className="mono-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={12} aria-hidden="true" /> {currentPhoto.date}
                </span>
                <span className="mono-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={12} aria-hidden="true" /> {currentPhoto.location}
                </span>
              </div>
              <h2 className="section-title" style={{ fontSize: '19px' }}>
                {currentPhoto.title}
              </h2>
            </div>

            <div className="btn-row">
              {currentPhoto.linkedCareerId && (
                <Link
                  to={`/career?focus=${currentPhoto.linkedCareerId}`}
                  className="btn btn-ghost btn-sm"
                  onClick={() => setLightboxPhotoId(null)}
                >
                  <span>Lihat Karir Terkait</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              )}
              {currentPhoto.linkedProjectSlug && (
                <Link
                  to={`/projects/${currentPhoto.linkedProjectSlug}`}
                  className="btn btn-primary btn-sm"
                  onClick={() => setLightboxPhotoId(null)}
                >
                  <span>Buka Proyek Terkait</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
            {currentPhoto.story}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              paddingTop: 6,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div className="tag-list">
              {currentPhoto.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  #{tag}
                </span>
              ))}
            </div>
            <span className="mono-meta" style={{ fontSize: '11px' }}>
              {currentPhoto.technicalMeta.archiveSeries} · ← / → Navigasi · Esc Tutup
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
