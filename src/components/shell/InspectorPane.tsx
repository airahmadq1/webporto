import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useWorkstation } from '../../context/WorkstationContext';

interface InspectorPaneProps {
  mode: 'desktop' | 'drawer';
}

export const InspectorPane: React.FC<InspectorPaneProps> = ({ mode }) => {
  const { inspectorData, setMobileInspectorOpen } = useWorkstation();

  const statusBadgeClass =
    inspectorData.statusTone === 'amber'
      ? 'badge badge-amber'
      : inspectorData.statusTone === 'phosphor'
        ? 'badge badge-phosphor'
        : 'badge';

  const renderAction = (
    action: NonNullable<typeof inspectorData.primaryAction>,
    primary: boolean
  ) => {
    const className = primary ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
    if (action.onClick) {
      return (
        <button
          type="button"
          className={className}
          style={{ width: '100%' }}
          onClick={() => {
            action.onClick?.();
            if (mode === 'drawer') setMobileInspectorOpen(false);
          }}
        >
          <span>{action.label}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      );
    }
    if (action.to) {
      return (
        <Link
          to={action.to}
          className={className}
          style={{ width: '100%' }}
          onClick={() => {
            if (mode === 'drawer') setMobileInspectorOpen(false);
          }}
        >
          <span>{action.label}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      );
    }
    if (action.href) {
      return (
        <a
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          style={{ width: '100%' }}
        >
          <span>{action.label}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      );
    }
    return null;
  };

  return (
    <aside
      className={mode === 'desktop' ? 'inspector-pane desktop-inspector' : 'inspector-drawer'}
      aria-label="Panel ringkasan dan informasi kontekstual"
    >
      <div className="pane-header">
        <span className="pane-label">RINGKASAN // DETAIL</span>
        {mode === 'drawer' ? (
          <button
            type="button"
            className="icon-btn"
            aria-label="Tutup panel ringkasan"
            onClick={() => setMobileInspectorOpen(false)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : (
          inspectorData.code && <span className="mono-meta">{inspectorData.code}</span>
        )}
      </div>

      <div className="inspector-body">
        <div className="inspector-section">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className="inspector-kicker">{inspectorData.kindLabel}</span>
            {inspectorData.status && <span className={statusBadgeClass}>{inspectorData.status}</span>}
          </div>
          <h2 className="inspector-title">{inspectorData.title}</h2>
          <p className="inspector-subtitle">{inspectorData.subtitle}</p>
        </div>

        {inspectorData.metadata.length > 0 && (
          <div className="inspector-section">
            <span className="inspector-kicker">INFORMASI UTAMA</span>
            <div className="inspector-kv-list">
              {inspectorData.metadata.map((item) => (
                <div key={item.label} className="inspector-kv">
                  <span className="inspector-kv-label">{item.label}</span>
                  <span className="inspector-kv-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {inspectorData.notes && (
          <div className="inspector-section">
            <span className="inspector-kicker">RINGKASAN</span>
            <p className="muted-copy" style={{ fontSize: '12.5px' }}>
              {inspectorData.notes}
            </p>
          </div>
        )}

        {inspectorData.tags && inspectorData.tags.length > 0 && (
          <div className="inspector-section">
            <span className="inspector-kicker">BIDANG &amp; LABEL</span>
            <div className="tag-list">
              {inspectorData.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {(inspectorData.primaryAction || inspectorData.secondaryAction) && (
          <div className="inspector-section">
            <span className="inspector-kicker">AKSI CEPAT</span>
            <div className="inspector-actions">
              {inspectorData.primaryAction && renderAction(inspectorData.primaryAction, true)}
              {inspectorData.secondaryAction && renderAction(inspectorData.secondaryAction, false)}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
