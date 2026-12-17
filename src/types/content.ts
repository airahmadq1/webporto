export type DirectoryId =
  | 'overview'
  | 'identity'
  | 'career'
  | 'projects'
  | 'gallery'
  | 'capabilities'
  | 'field-notes'
  | 'contact';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  kind: 'email' | 'whatsapp' | 'cv' | 'external';
}

export interface Profile {
  brandName: string;
  nodeCode: string;
  monogram: string;
  displayName: string;
  shortName: string;
  roleTitle: string;
  degree: string;
  headline: string;
  subheadline: string;
  summary: string;
  biography: string[];
  workEthos: {
    title: string;
    detail: string;
  }[];
  location: string;
  timezone: string;
  availability: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  cvPdfPath: string;
  focusAreas: string[];
  configMetadata: {
    key: string;
    value: string;
    accent?: boolean;
  }[];
  socialLinks: SocialLink[];
}

export type CareerTrack = 'work' | 'education' | 'certification';

export interface CareerEntry {
  id: string;
  slug: string;
  track: CareerTrack;
  organization: string;
  role: string;
  period: string;
  sortYear: number;
  location: string;
  employmentType: string;
  summary: string;
  highlights: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  skillsApplied: string[];
  relatedProjectSlugs: string[];
  relatedPhotoIds: string[];
  isCurrent?: boolean;
}

export type ProjectCategory =
  | 'Web & Sistem'
  | 'Desain UI/UX'
  | 'Data & Operasional'
  | 'AI & Otomasi';

export type ProjectStatus = 'Aktif' | 'Studi Kasus' | 'Konsep' | 'Riset';

export interface ProjectProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  codeName: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  summary: string;
  problem: string;
  objective: string;
  solution: string;
  role: string;
  features: string[];
  stack: string[];
  process: ProjectProcessStep[];
  outcomes: string[];
  coverImage: string;
  coverAlt: string;
  gallery: {
    src: string;
    caption: string;
    alt: string;
  }[];
  demoUrl?: string;
  repositoryUrl?: string;
  featured: boolean;
  relatedCareerId?: string;
  relatedCapabilityIds: string[];
  relatedNoteSlugs: string[];
}

export type PhotoAlbum =
  | 'Lapangan & Karir'
  | 'Teknologi & Ruang Kerja'
  | 'Desain & Visual'
  | 'Kegiatan & Komunitas';

export interface PhotoEntry {
  id: string;
  code: string;
  title: string;
  album: PhotoAlbum;
  date: string;
  location: string;
  src: string;
  alt: string;
  caption: string;
  story: string;
  tags: string[];
  technicalMeta: {
    format: string;
    aspect: string;
    archiveSeries: string;
    sourceNote: string;
  };
  linkedCareerId?: string;
  linkedProjectSlug?: string;
  featured?: boolean;
}

export type CapabilityGroupId =
  | 'operations-admin'
  | 'software-data'
  | 'uiux-visual'
  | 'marketing-interpersonal';

export interface CapabilityItem {
  id: string;
  name: string;
  groupId: CapabilityGroupId;
  groupLabel: string;
  contextLevel: 'Praktik Profesional' | 'Tersertifikasi' | 'Proyek & Akademik' | 'Kompetensi Inti';
  description: string;
  tools: string[];
  evidenceProjectSlugs: string[];
  evidenceCareerIds: string[];
}

export type FieldNoteType = 'Proyek' | 'Pembelajaran' | 'Riset' | 'Eksperimen';

export interface FieldNoteBlock {
  kind: 'paragraph' | 'heading' | 'list' | 'code' | 'callout';
  content: string;
  items?: string[];
  language?: string;
  title?: string;
}

export interface FieldNote {
  id: string;
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  type: FieldNoteType;
  readingTime: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  relatedProjectSlugs: string[];
  relatedCareerId?: string;
  blocks: FieldNoteBlock[];
}

export interface NavigationChild {
  id: string;
  label: string;
  path: string;
  badge?: string;
}

export interface NavigationItem {
  id: DirectoryId;
  indexCode: string;
  label: string;
  shortLabel: string;
  path: string;
  description: string;
  children?: NavigationChild[];
}

export interface InspectorContextData {
  kindLabel: string;
  title: string;
  subtitle: string;
  code?: string;
  status?: string;
  statusTone?: 'phosphor' | 'amber' | 'neutral';
  metadata: { label: string; value: string }[];
  tags?: string[];
  notes?: string;
  primaryAction?: {
    label: string;
    to?: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    to?: string;
    href?: string;
    onClick?: () => void;
  };
}
