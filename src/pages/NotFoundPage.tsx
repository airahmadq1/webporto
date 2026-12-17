import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();
  const { setInspectorData, setCommandPaletteOpen, setUiStatus } = useWorkstation();

  usePageMeta('Halaman Tidak Ditemukan', 'Halaman yang Anda cari tidak tersedia di SIPOLOGY NODE-01.');

  useEffect(() => {
    setUiStatus('TIDAK DITEMUKAN');
    setInspectorData({
      kindLabel: 'KESALAHAN',
      code: '404',
      title: 'Halaman Tidak Ditemukan',
      subtitle: location.pathname,
      status: 'TIDAK ADA',
      statusTone: 'amber',
      metadata: [{ label: 'Alamat Diminta', value: location.pathname }],
      primaryAction: { label: 'Kembali ke Beranda', to: '/' },
    });
  }, [location.pathname, setInspectorData, setUiStatus]);

  return (
    <div className="page-stack">
      <div className="empty-state">
        <span className="badge badge-amber">KESALAHAN // 404</span>
        <h1 className="page-title" style={{ fontSize: '28px' }}>
          Halaman Tidak Ditemukan
        </h1>
        <p className="muted-copy">
          Alamat <code>{location.pathname}</code> tidak terdaftar pada website ini.
        </p>
        <div className="btn-row" style={{ marginTop: 8 }}>
          <Link to="/" className="btn btn-primary btn-sm">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setCommandPaletteOpen(true)}
          >
            <Search size={14} aria-hidden="true" />
            <span>Buka Pencarian Cepat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
