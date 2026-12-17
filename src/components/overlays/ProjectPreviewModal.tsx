import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { useWorkstation } from '../../context/WorkstationContext';

export const ProjectPreviewModal: React.FC = () => {
  const { previewProject, setPreviewProject } = useWorkstation();

  if (!previewProject) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={() => setPreviewProject(null)}
    >
      <div
        className="preview-window"
        role="dialog"
        aria-modal="true"
        aria-label={`Pratinjau proyek ${previewProject.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="preview-window-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="badge badge-phosphor">{previewProject.id}</span>
            <span className="mono-meta">PRATINJAU // {previewProject.codeName}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Tutup jendela pratinjau"
            onClick={() => setPreviewProject(null)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="preview-window-body">
          <img
            src={previewProject.coverImage}
            alt={previewProject.coverAlt}
            width={960}
            height={540}
            decoding="async"
            className="media-thumb"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-phosphor">{previewProject.status}</span>
              <span className="badge">{previewProject.category}</span>
              <span className="mono-meta">{previewProject.year}</span>
            </div>
            <h2 className="section-title" style={{ fontSize: '21px' }}>
              {previewProject.title}
            </h2>
            <p className="lead-copy" style={{ fontSize: '14.5px' }}>
              {previewProject.summary}
            </p>
          </div>

          <div className="grid-2">
            <div className="panel-card" style={{ padding: '14px' }}>
              <span className="inspector-kicker">PERAN</span>
              <p style={{ margin: '6px 0 0', fontSize: '13.5px', color: 'var(--text-primary)' }}>
                {previewProject.role}
              </p>
            </div>
            <div className="panel-card" style={{ padding: '14px' }}>
              <span className="inspector-kicker">HASIL UTAMA</span>
              <p style={{ margin: '6px 0 0', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {previewProject.outcomes[0]}
              </p>
            </div>
          </div>

          <div className="tag-list">
            {previewProject.stack.map((tech) => (
              <span key={tech} className="tag-chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="btn-row" style={{ justifyContent: 'flex-end', marginTop: 4 }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setPreviewProject(null)}
            >
              Tutup (Esc)
            </button>
            {previewProject.demoUrl && (
              <a
                href={previewProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <span>Buka Demo</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            <Link
              to={`/projects/${previewProject.slug}`}
              className="btn btn-primary"
              onClick={() => setPreviewProject(null)}
            >
              <span>Buka Rincian Lengkap</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
