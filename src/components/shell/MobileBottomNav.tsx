import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, FolderKanban, Camera, Mail } from 'lucide-react';

const mobileItems = [
  { label: 'Beranda', to: '/', icon: Home },
  { label: 'Karir', to: '/career', icon: Briefcase },
  { label: 'Proyek', to: '/projects', icon: FolderKanban },
  { label: 'Foto', to: '/gallery', icon: Camera },
  { label: 'Kontak', to: '/contact', icon: Mail },
];

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <nav className="mobile-bottom-nav" aria-label="Navigasi cepat ponsel">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`mobile-nav-item ${active ? 'is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={17} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
