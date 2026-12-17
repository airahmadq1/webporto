import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, X, RotateCcw } from 'lucide-react';
import { useWorkstation } from '../../context/WorkstationContext';
import { navigationItems } from '../../data/navigation';
import { careerEntries } from '../../data/career';
import { projects } from '../../data/projects';
import { photoEntries } from '../../data/photos';
import { capabilities } from '../../data/capabilities';
import { fieldNotes } from '../../data/fieldNotes';

interface SearchEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const navigate = useNavigate();
  const { setCommandPaletteOpen, setLightboxPhotoId } = useWorkstation();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const go = (path: string) => {
      setCommandPaletteOpen(false);
      navigate(path);
    };

    return [
      ...navigationItems.map((nav) => ({
        id: `nav-${nav.id}`,
        group: 'HALAMAN',
        title: `${nav.indexCode} ${nav.label}`,
        subtitle: nav.description,
        keywords: `${nav.label} ${nav.shortLabel} ${nav.path} ${nav.description}`,
        action: () => go(nav.path),
      })),
      ...projects.map((prj) => ({
        id: `prj-${prj.id}`,
        group: 'PROYEK',
        title: `${prj.id} · ${prj.title}`,
        subtitle: `${prj.category} · ${prj.status} · ${prj.year}`,
        keywords: `${prj.title} ${prj.codeName} ${prj.category} ${prj.stack.join(' ')} ${prj.summary}`,
        action: () => go(`/projects/${prj.slug}`),
      })),
      ...careerEntries.map((car) => ({
        id: `car-${car.id}`,
        group: car.track === 'certification' ? 'SERTIFIKASI' : 'KARIR',
        title: `${car.role} — ${car.organization}`,
        subtitle: `${car.period} · ${car.location}`,
        keywords: `${car.role} ${car.organization} ${car.period} ${car.skillsApplied.join(' ')} ${car.summary}`,
        action: () => go(`/career?track=${car.track}&focus=${car.id}`),
      })),
      ...photoEntries.map((photo) => ({
        id: `photo-${photo.id}`,
        group: 'FOTO',
        title: `${photo.id} · ${photo.title}`,
        subtitle: `${photo.album} · ${photo.date} · ${photo.location}`,
        keywords: `${photo.title} ${photo.album} ${photo.tags.join(' ')} ${photo.caption}`,
        action: () => {
          setCommandPaletteOpen(false);
          navigate('/gallery');
          window.setTimeout(() => setLightboxPhotoId(photo.id), 60);
        },
      })),
      ...fieldNotes.map((note) => ({
        id: `note-${note.id}`,
        group: 'CATATAN',
        title: `${note.id} · ${note.title}`,
        subtitle: `${note.type} · ${note.displayDate}`,
        keywords: `${note.title} ${note.type} ${note.tags.join(' ')} ${note.excerpt}`,
        action: () => go(`/field-notes/${note.slug}`),
      })),
      ...capabilities.map((cap) => ({
        id: `cap-${cap.id}`,
        group: 'KEAHLIAN',
        title: cap.name,
        subtitle: `${cap.groupLabel} · ${cap.contextLevel}`,
        keywords: `${cap.name} ${cap.tools.join(' ')} ${cap.description}`,
        action: () => go(`/capabilities?group=${cap.groupId}`),
      })),
    ];
  }, [navigate, setCommandPaletteOpen, setLightboxPhotoId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 12);
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.keywords.toLowerCase().includes(q)
    );
  }, [query, allEntries]);

  useEffect(() => {
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian cepat NODE-01"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-input-row">
          <Search size={17} color="var(--accent-phosphor)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik untuk mencari halaman, proyek, BPS, Garuda, Linux, foto..."
            aria-label="Kata kunci pencarian"
          />
          {query && (
            <button
              type="button"
              className="icon-btn"
              style={{ minWidth: 30, height: 30 }}
              aria-label="Bersihkan pencarian"
              onClick={() => setQuery('')}
            >
              <RotateCcw size={13} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            style={{ minWidth: 30, height: 30 }}
            aria-label="Tutup pencarian"
            onClick={() => setCommandPaletteOpen(false)}
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-results" role="listbox" aria-label="Hasil pencarian">
          {filtered.length === 0 ? (
            <div className="empty-state" style={{ margin: '12px' }}>
              <span className="mono-meta">
                Tidak ada hasil untuk kata kunci &ldquo;{query}&rdquo;.
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setQuery('')}
              >
                Bersihkan Pencarian
              </button>
            </div>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className={`cmd-item ${index === activeIndex ? 'is-highlighted' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={item.action}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span className="badge" style={{ fontSize: '10px', padding: '1px 6px' }}>
                      {item.group}
                    </span>
                    <span
                      style={{
                        fontSize: '13.5px',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <div className="mono-meta" style={{ fontSize: '11.5px' }}>
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight size={14} color="var(--accent-phosphor)" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>{filtered.length} hasil ditemukan</span>
          <span>↑↓ Pilih · Enter Buka · Esc Tutup</span>
        </div>
      </div>
    </div>
  );
};
