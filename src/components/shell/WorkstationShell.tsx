import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useWorkstation } from '../../context/WorkstationContext';
import { SystemBar } from './SystemBar';
import { DirectorySidebar } from './DirectorySidebar';
import { InspectorPane } from './InspectorPane';
import { StatusBar } from './StatusBar';
import { MobileBottomNav } from './MobileBottomNav';
import { CommandPalette } from '../overlays/CommandPalette';
import { ProjectPreviewModal } from '../overlays/ProjectPreviewModal';
import { PhotoLightbox } from '../overlays/PhotoLightbox';

const workspaceTitles: Record<string, string> = {
  '/': 'RUANG KERJA / BERANDA',
  '/identity': 'RUANG KERJA / PROFIL',
  '/career': 'RUANG KERJA / JENJANG KARIR',
  '/projects': 'RUANG KERJA / DAFTAR PROYEK',
  '/projects/featured': 'RUANG KERJA / PROYEK UNGGULAN',
  '/gallery': 'RUANG KERJA / DOKUMENTASI FOTO',
  '/capabilities': 'RUANG KERJA / KEAHLIAN',
  '/field-notes': 'RUANG KERJA / CATATAN LAPANGAN',
  '/contact': 'RUANG KERJA / KONTAK',
};

export const WorkstationShell: React.FC = () => {
  const location = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    sidebarCollapsed,
    inspectorVisible,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    mobileInspectorOpen,
    setMobileInspectorOpen,
    commandPaletteOpen,
    previewProject,
    lightboxPhotoId,
    toastMessage,
  } = useWorkstation();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  const headerPath =
    workspaceTitles[location.pathname] ??
    (location.pathname.startsWith('/projects/')
      ? 'RUANG KERJA / RINCIAN PROYEK'
      : location.pathname.startsWith('/field-notes/')
        ? 'RUANG KERJA / BACA CATATAN'
        : 'RUANG KERJA / NODE-01');

  const shellBodyClass = [
    'shell-body',
    sidebarCollapsed ? 'sidebar-collapsed' : '',
    !inspectorVisible ? 'inspector-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <a href="#main-workspace" className="skip-link">
        Lewati ke konten utama
      </a>

      <div className="node-shell">
        <SystemBar />

        <div className={shellBodyClass}>
          <DirectorySidebar mode="desktop" />

          <main id="main-workspace" className="workspace-pane" tabIndex={-1}>
            <div className="workspace-header-strip">
              <span className="workspace-path-tag">{headerPath}</span>
              <span className="mono-meta" style={{ fontSize: '11px' }}>
                SIPOLOGY · MEDAN
              </span>
            </div>

            <div ref={scrollRef} className="workspace-scroll">
              <Outlet />
            </div>
          </main>

          {inspectorVisible && <InspectorPane mode="desktop" />}
        </div>

        <StatusBar />
        <MobileBottomNav />
      </div>

      {mobileDrawerOpen && (
        <>
          <div
            className="drawer-backdrop"
            role="presentation"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <DirectorySidebar mode="drawer" />
        </>
      )}

      {mobileInspectorOpen && (
        <>
          <div
            className="drawer-backdrop"
            role="presentation"
            onClick={() => setMobileInspectorOpen(false)}
          />
          <InspectorPane mode="drawer" />
        </>
      )}

      {commandPaletteOpen && <CommandPalette />}
      {previewProject && <ProjectPreviewModal />}
      {lightboxPhotoId && <PhotoLightbox />}

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={15} color="var(--accent-phosphor)" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
};
