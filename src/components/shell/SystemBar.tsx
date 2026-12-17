import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, PanelLeft, PanelRight, Search, ChevronRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { useWorkstation } from '../../context/WorkstationContext';
import { projects } from '../../data/projects';
import { fieldNotes } from '../../data/fieldNotes';

interface Crumb {
  label: string;
  to?: string;
}

const routeLabels: Record<string, string> = {
  identity: 'profil',
  career: 'jenjang-karir',
  projects: 'proyek',
  featured: 'unggulan',
  gallery: 'dokumentasi-foto',
  capabilities: 'keahlian',
  'field-notes': 'catatan',
  contact: 'kontak',
};

export const SystemBar: React.FC = () => {
  const location = useLocation();
  const {
    sidebarCollapsed,
    setSidebarCollapsed,
    inspectorVisible,
    setInspectorVisible,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    mobileInspectorOpen,
    setMobileInspectorOpen,
    setCommandPaletteOpen,
    uiStatus,
  } = useWorkstation();

  const segments = location.pathname.split('/').filter(Boolean);
  const crumbs: Crumb[] = [{ label: 'utama', to: '/' }];

  if (segments.length === 0) {
    crumbs.push({ label: 'beranda' });
  } else {
    segments.forEach((seg, index) => {
      const isLast = index === segments.length - 1;
      const builtPath = `/${segments.slice(0, index + 1).join('/')}`;
      let label = routeLabels[seg] ?? seg;

      if (segments[0] === 'projects' && index === 1 && seg !== 'featured') {
        const match = projects.find((p) => p.slug === seg);
        if (match) label = match.id.toLowerCase();
      } else if (segments[0] === 'field-notes' && index === 1) {
        const match = fieldNotes.find((n) => n.slug === seg);
        if (match) label = match.id.toLowerCase();
      }

      crumbs.push({
        label,
        to: isLast ? undefined : builtPath,
      });
    });
  }

  return (
    <header className="system-bar" role="banner">
      <div className="system-bar-left">
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          aria-label={mobileDrawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileDrawerOpen}
          onClick={() => setMobileDrawerOpen((open) => !open)}
        >
          <Menu size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="icon-btn desktop-sidebar-toggle"
          aria-label={sidebarCollapsed ? 'Perluas menu samping' : 'Perkecil menu samping'}
          aria-pressed={sidebarCollapsed}
          title="Ubah lebar menu ([)"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
        >
          <PanelLeft size={16} aria-hidden="true" />
        </button>

        <Link to="/" className="brand-monogram" aria-label="Beranda SIPOLOGY NODE-01">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-code">{profile.monogram}</span>
          <span className="brand-title">
            {profile.brandName} // {profile.nodeCode}
          </span>
        </Link>

        <nav className="breadcrumb-nav" aria-label="Penunjuk lokasi halaman">
          {crumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && <ChevronRight size={13} aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to} className="breadcrumb-link">
                  {idx === 0 ? `/${crumb.label}` : crumb.label}
                </Link>
              ) : (
                <span className="breadcrumb-current" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="system-bar-right">
        <button
          type="button"
          className="cmd-trigger-btn"
          aria-label="Buka pencarian cepat (Ctrl+K)"
          onClick={() => setCommandPaletteOpen(true)}
        >
          <Search size={15} aria-hidden="true" />
          <span className="cmd-trigger-text">Cari karir, proyek, foto...</span>
          <span className="kbd-chip">Ctrl K</span>
        </button>

        <button
          type="button"
          className={`icon-btn ${inspectorVisible || mobileInspectorOpen ? 'is-active' : ''}`}
          aria-label="Tampilkan atau sembunyikan panel ringkasan"
          aria-pressed={inspectorVisible}
          title="Panel Ringkasan (])"
          onClick={() => {
            if (window.innerWidth < 1280) {
              setMobileInspectorOpen((prev) => !prev);
            } else {
              setInspectorVisible((prev) => !prev);
            }
          }}
        >
          <PanelRight size={16} aria-hidden="true" />
        </button>

        <div className="status-pill" aria-label={`Status tampilan: ${uiStatus}`}>
          <span className="status-pill-dot" aria-hidden="true" />
          <span>{uiStatus}</span>
        </div>
      </div>
    </header>
  );
};
