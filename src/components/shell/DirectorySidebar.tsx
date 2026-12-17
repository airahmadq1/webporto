import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  UserCheck,
  Briefcase,
  FolderKanban,
  Camera,
  Cpu,
  NotebookPen,
  Mail,
  ChevronRight,
  ChevronDown,
  FileDown,
  X,
} from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { DirectoryId } from '../../types/content';
import { useWorkstation } from '../../context/WorkstationContext';

const directoryIcons: Record<DirectoryId, React.ReactNode> = {
  overview: <Home size={15} aria-hidden="true" />,
  identity: <UserCheck size={15} aria-hidden="true" />,
  career: <Briefcase size={15} aria-hidden="true" />,
  projects: <FolderKanban size={15} aria-hidden="true" />,
  gallery: <Camera size={15} aria-hidden="true" />,
  capabilities: <Cpu size={15} aria-hidden="true" />,
  'field-notes': <NotebookPen size={15} aria-hidden="true" />,
  contact: <Mail size={15} aria-hidden="true" />,
};

interface DirectorySidebarProps {
  mode: 'desktop' | 'drawer';
}

export const DirectorySidebar: React.FC<DirectorySidebarProps> = ({ mode }) => {
  const location = useLocation();
  const {
    expandedDirectories,
    toggleDirectoryExpand,
    sidebarCollapsed,
    setMobileDrawerOpen,
  } = useWorkstation();

  const isCompact = mode === 'desktop' && sidebarCollapsed;
  const fullLocation = `${location.pathname}${location.search}`;

  const isDirectoryActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <aside
      className={mode === 'desktop' ? 'directory-sidebar desktop-sidebar' : 'mobile-drawer'}
      aria-label="Menu direktori NODE-01"
    >
      <div className="pane-header">
        <span className="pane-label">{isCompact ? 'MENU' : 'DIREKTORI // UTAMA'}</span>
        {mode === 'drawer' && (
          <button
            type="button"
            className="icon-btn"
            aria-label="Tutup menu direktori"
            onClick={() => setMobileDrawerOpen(false)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <nav className="directory-tree" aria-label="Daftar halaman utama">
        {navigationItems.map((item) => {
          const active = isDirectoryActive(item.path);
          const hasChildren = Boolean(item.children && item.children.length > 0);
          const isExpanded = Boolean(expandedDirectories[item.id]);

          return (
            <div key={item.id} className="dir-group">
              <div className={`dir-row ${active ? 'is-active' : ''}`}>
                {!isCompact && hasChildren ? (
                  <button
                    type="button"
                    className="dir-caret-btn"
                    aria-label={`${isExpanded ? 'Tutup' : 'Buka'} sub-menu ${item.label}`}
                    aria-expanded={isExpanded}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDirectoryExpand(item.id);
                    }}
                  >
                    {isExpanded ? (
                      <ChevronDown size={14} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={14} aria-hidden="true" />
                    )}
                  </button>
                ) : !isCompact ? (
                  <span className="dir-caret-spacer" aria-hidden="true" />
                ) : null}

                <Link
                  to={item.path}
                  className="dir-link"
                  aria-current={active ? 'page' : undefined}
                  title={isCompact ? `${item.indexCode} ${item.label}` : undefined}
                  style={isCompact ? { justifyContent: 'center', padding: '10px 6px' } : undefined}
                  onClick={() => {
                    if (mode === 'drawer') setMobileDrawerOpen(false);
                  }}
                >
                  {directoryIcons[item.id]}
                  {!isCompact && (
                    <>
                      <span className="dir-index">{item.indexCode}</span>
                      <span className="dir-text">{item.label}</span>
                    </>
                  )}
                </Link>
              </div>

              {!isCompact && hasChildren && isExpanded && (
                <div className="dir-children" role="group" aria-label={`Sub-menu ${item.label}`}>
                  {item.children!.map((child) => {
                    const childActive =
                      fullLocation === child.path || location.pathname === child.path;
                    return (
                      <Link
                        key={child.id}
                        to={child.path}
                        className={`dir-child-link ${childActive ? 'is-active' : ''}`}
                        onClick={() => {
                          if (mode === 'drawer') setMobileDrawerOpen(false);
                        }}
                      >
                        <span className="dir-text">{child.label}</span>
                        {child.badge && <span className="dir-child-badge">{child.badge}</span>}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {!isCompact && (
        <div className="sidebar-footer">
          <div className="mono-meta" style={{ fontSize: '11px' }}>
            {profile.shortName} · Medan
          </div>
          <a
            href={profile.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-cv-btn"
          >
            <FileDown size={14} aria-hidden="true" />
            <span>Lihat / Unduh CV PDF</span>
          </a>
        </div>
      )}
    </aside>
  );
};
