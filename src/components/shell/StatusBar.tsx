import React from 'react';
import { useLocation } from 'react-router-dom';
import { useWorkstation } from '../../context/WorkstationContext';

const pathTranslations: Record<string, string> = {
  '/': '/beranda',
  '/identity': '/profil',
  '/career': '/jenjang-karir',
  '/projects': '/proyek',
  '/projects/featured': '/proyek/unggulan',
  '/gallery': '/dokumentasi-foto',
  '/capabilities': '/keahlian',
  '/field-notes': '/catatan',
  '/contact': '/kontak',
};

export const StatusBar: React.FC = () => {
  const location = useLocation();
  const { uiStatus } = useWorkstation();

  const displayPath =
    pathTranslations[location.pathname] ??
    location.pathname
      .replace(/^\/projects\//, '/proyek/')
      .replace(/^\/field-notes\//, '/catatan/');

  return (
    <footer className="status-bar" role="contentinfo">
      <div className="status-bar-group">
        <span className="status-item status-item-accent">● {uiStatus}</span>
        <span className="status-item">LOKASI: {displayPath}</span>
      </div>
      <div className="status-bar-group status-shortcuts-desktop">
        <span className="status-item">
          <kbd className="kbd-chip">Ctrl+K</kbd> Cari Cepat
        </span>
        <span className="status-item">
          <kbd className="kbd-chip">[</kbd> / <kbd className="kbd-chip">]</kbd> Panel
        </span>
        <span className="status-item">
          <kbd className="kbd-chip">Esc</kbd> Tutup Jendela
        </span>
      </div>
    </footer>
  );
};
