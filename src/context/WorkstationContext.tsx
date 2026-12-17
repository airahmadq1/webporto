import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { InspectorContextData, Project } from '../types/content';
import { profile } from '../data/profile';

interface WorkstationContextValue {
  expandedDirectories: Record<string, boolean>;
  toggleDirectoryExpand: (id: string) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  inspectorVisible: boolean;
  setInspectorVisible: React.Dispatch<React.SetStateAction<boolean>>;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  mobileInspectorOpen: boolean;
  setMobileInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  previewProject: Project | null;
  setPreviewProject: React.Dispatch<React.SetStateAction<Project | null>>;
  lightboxPhotoId: string | null;
  setLightboxPhotoId: React.Dispatch<React.SetStateAction<string | null>>;
  inspectorData: InspectorContextData;
  setInspectorData: React.Dispatch<React.SetStateAction<InspectorContextData>>;
  toastMessage: string | null;
  showToast: (message: string) => void;
  uiStatus: string;
  setUiStatus: React.Dispatch<React.SetStateAction<string>>;
}

const defaultInspector: InspectorContextData = {
  kindLabel: 'BERANDA',
  code: 'NODE-01',
  title: profile.displayName,
  subtitle: profile.roleTitle,
  status: 'SIAP',
  statusTone: 'phosphor',
  metadata: [
    { label: 'Lokasi', value: profile.location },
    { label: 'Pendidikan', value: profile.degree },
    { label: 'Fokus', value: profile.focusAreas[0] },
  ],
  tags: profile.focusAreas,
  primaryAction: {
    label: 'Lihat Semua Proyek',
    to: '/projects',
  },
  secondaryAction: {
    label: 'Unduh CV (PDF)',
    href: profile.cvPdfPath,
  },
};

const WorkstationContext = createContext<WorkstationContextValue | null>(null);

export const WorkstationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [expandedDirectories, setExpandedDirectories] = useState<Record<string, boolean>>({
    career: true,
    projects: true,
    gallery: false,
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [inspectorVisible, setInspectorVisible] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [inspectorData, setInspectorData] = useState<InspectorContextData>(defaultInspector);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [uiStatus, setUiStatus] = useState('SIAP');

  const toggleDirectoryExpand = useCallback((id: string) => {
    setExpandedDirectories((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    setMobileDrawerOpen(false);
    setMobileInspectorOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen((open) => !open);
        return;
      }

      if (event.key === 'Escape') {
        if (commandPaletteOpen) {
          setCommandPaletteOpen(false);
          return;
        }
        if (lightboxPhotoId) {
          setLightboxPhotoId(null);
          return;
        }
        if (previewProject) {
          setPreviewProject(null);
          return;
        }
        if (mobileInspectorOpen) {
          setMobileInspectorOpen(false);
          return;
        }
        if (mobileDrawerOpen) {
          setMobileDrawerOpen(false);
          return;
        }
      }

      if (event.altKey && event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(-1);
        return;
      }

      if (!isEditable && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (event.key === '[') {
          setSidebarCollapsed((prev) => !prev);
        } else if (event.key === ']') {
          setInspectorVisible((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    commandPaletteOpen,
    lightboxPhotoId,
    previewProject,
    mobileInspectorOpen,
    mobileDrawerOpen,
    navigate,
  ]);

  const value = useMemo(
    () => ({
      expandedDirectories,
      toggleDirectoryExpand,
      sidebarCollapsed,
      setSidebarCollapsed,
      inspectorVisible,
      setInspectorVisible,
      mobileDrawerOpen,
      setMobileDrawerOpen,
      mobileInspectorOpen,
      setMobileInspectorOpen,
      commandPaletteOpen,
      setCommandPaletteOpen,
      previewProject,
      setPreviewProject,
      lightboxPhotoId,
      setLightboxPhotoId,
      inspectorData,
      setInspectorData,
      toastMessage,
      showToast,
      uiStatus,
      setUiStatus,
    }),
    [
      expandedDirectories,
      toggleDirectoryExpand,
      sidebarCollapsed,
      inspectorVisible,
      mobileDrawerOpen,
      mobileInspectorOpen,
      commandPaletteOpen,
      previewProject,
      lightboxPhotoId,
      inspectorData,
      toastMessage,
      showToast,
      uiStatus,
    ]
  );

  return <WorkstationContext.Provider value={value}>{children}</WorkstationContext.Provider>;
};

export const useWorkstation = () => {
  const ctx = useContext(WorkstationContext);
  if (!ctx) {
    throw new Error('useWorkstation harus digunakan di dalam WorkstationProvider');
  }
  return ctx;
};
