import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Star,
} from 'lucide-react';
import { projects } from '../data/projects';
import { Project, ProjectCategory, ProjectStatus } from '../types/content';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

interface ProjectsPageProps {
  featuredOnly?: boolean;
}

const categories: ('Semua' | ProjectCategory)[] = [
  'Semua',
  'Web & Sistem',
  'Desain UI/UX',
  'Data & Operasional',
  'AI & Otomasi',
];

const statuses: ('Semua' | ProjectStatus)[] = [
  'Semua',
  'Aktif',
  'Studi Kasus',
  'Konsep',
  'Riset',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ featuredOnly = false }) => {
  const { setInspectorData, setPreviewProject, setUiStatus } = useWorkstation();

  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProjectCategory>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | ProjectStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0].id);

  usePageMeta(
    featuredOnly ? 'Proyek Unggulan' : 'Daftar Proyek',
    'Arsip proyek, studi kasus operasional, rancangan UI/UX, dan eksperimen sistem Rahmad Hidayat Sipahutar.'
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      if (selectedCategory !== 'Semua' && project.category !== selectedCategory) return false;
      if (selectedStatus !== 'Semua' && project.status !== selectedStatus) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.codeName.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [featuredOnly, selectedCategory, selectedStatus, searchQuery]);

  const activeProject: Project | undefined =
    filteredProjects.find((p) => p.id === selectedProjectId) ?? filteredProjects[0];

  useEffect(() => {
    setUiStatus('SIAP');
    if (!activeProject) {
      setInspectorData({
        kindLabel: 'PROYEK',
        code: 'DIR / 03',
        title: 'Arsip Proyek',
        subtitle: 'Tidak ada proyek yang cocok dengan filter aktif.',
        status: 'KOSONG',
        statusTone: 'amber',
        metadata: [{ label: 'Total Arsip', value: `${projects.length} proyek` }],
      });
      return;
    }

    setInspectorData({
      kindLabel: 'PROYEK',
      code: activeProject.id,
      title: activeProject.title,
      subtitle: activeProject.role,
      status: activeProject.status,
      statusTone: activeProject.status === 'Aktif' ? 'phosphor' : 'neutral',
      metadata: [
        { label: 'Kode Arsip', value: activeProject.codeName },
        { label: 'Kategori', value: activeProject.category },
        { label: 'Tahun', value: activeProject.year },
        { label: 'Perangkat Utama', value: activeProject.stack.slice(0, 3).join(', ') },
      ],
      notes: activeProject.summary,
      tags: activeProject.stack,
      primaryAction: {
        label: 'Buka Rincian Lengkap',
        to: `/projects/${activeProject.slug}`,
      },
      secondaryAction: {
        label: 'Buka Pratinjau Cepat',
        onClick: () => setPreviewProject(activeProject),
      },
    });
  }, [activeProject, setInspectorData, setPreviewProject, setUiStatus]);

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSelectedStatus('Semua');
    setSearchQuery('');
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <div className="section-header-row">
          <div>
            <span className="kicker">
              03 // {featuredOnly ? 'PROYEK UNGGULAN' : 'ARSIP PROYEK'}
            </span>
            <h1 className="page-title">
              {featuredOnly ? 'Proyek & Studi Kasus Unggulan' : 'Arsip Proyek & Studi Kasus'}
            </h1>
          </div>
          <div className="btn-row">
            <Link
              to={featuredOnly ? '/projects' : '/projects/featured'}
              className={`btn btn-sm ${featuredOnly ? 'btn-primary' : 'btn-ghost'}`}
            >
              <Star size={13} aria-hidden="true" />
              <span>{featuredOnly ? 'Lihat Semua Proyek' : 'Hanya Unggulan'}</span>
            </Link>
            <button
              type="button"
              className={`icon-btn desktop-only-control ${viewMode === 'table' ? 'is-active' : ''}`}
              aria-label="Tampilan daftar tabel"
              aria-pressed={viewMode === 'table'}
              title="Tampilan Tabel"
              onClick={() => setViewMode('table')}
            >
              <List size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`icon-btn desktop-only-control ${viewMode === 'grid' ? 'is-active' : ''}`}
              aria-label="Tampilan kartu"
              aria-pressed={viewMode === 'grid'}
              title="Tampilan Kartu"
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="lead-copy">
          Pilih satu proyek untuk melihat ringkasan di panel samping, buka Pratinjau Cepat, atau
          masuk ke halaman rincian lengkap yang memuat masalah, tahapan kerja, alat, dan hasilnya.
        </p>
      </section>

      {/* Panel Filter Terkelompok Rapi */}
      <section className="filter-panel" aria-label="Filter dan pencarian proyek">
        <div className="toolbar-row">
          <div className="filter-pills" role="group" aria-label="Filter kategori proyek">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search size={14} color="var(--text-muted)" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama proyek atau alat..."
              aria-label="Cari proyek"
            />
          </div>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter status proyek">
          <span className="mono-meta" style={{ marginRight: 4 }}>
            STATUS:
          </span>
          {statuses.map((st) => (
            <button
              key={st}
              type="button"
              className={`filter-pill ${selectedStatus === st ? 'is-active' : ''}`}
              style={{ minHeight: 32, padding: '4px 10px', fontSize: '11.5px' }}
              onClick={() => setSelectedStatus(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </section>

      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <p className="mono-meta">Tidak ada proyek yang sesuai dengan filter saat ini.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>Atur Ulang Semua Filter</span>
          </button>
        </div>
      ) : viewMode === 'table' ? (
        <>
          <div className="file-table-wrap file-table-desktop">
            <table className="file-table">
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Proyek</th>
                  <th>Kategori</th>
                  <th>Status</th>
                  <th>Tahun</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => {
                  const selected = activeProject?.id === project.id;
                  return (
                    <tr
                      key={project.id}
                      className={selected ? 'is-selected' : ''}
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      <td className="mono-meta" style={{ color: 'var(--accent-phosphor)' }}>
                        {project.id}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                          {project.title}
                        </div>
                        <div className="mono-meta" style={{ fontSize: '11.5px', marginTop: 2 }}>
                          {project.codeName} · {project.stack.slice(0, 3).join(' · ')}
                        </div>
                      </td>
                      <td>
                        <span className="badge">{project.category}</span>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            project.status === 'Aktif'
                              ? 'badge-phosphor'
                              : project.status === 'Riset'
                                ? 'badge-amber'
                                : ''
                          }`}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td className="mono-meta">{project.year}</td>
                      <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                        <div className="btn-row" style={{ justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            aria-label={`Pratinjau cepat ${project.title}`}
                            onClick={() => setPreviewProject(project)}
                          >
                            <Eye size={13} aria-hidden="true" />
                            <span>Pratinjau</span>
                          </button>
                          <Link
                            to={`/projects/${project.slug}`}
                            className="btn btn-primary btn-sm"
                          >
                            <span>Rincian</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="file-list-mobile">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="panel-card"
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div className="photo-frame">
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-code-overlay">
                    {project.id} · {project.status}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="badge">{project.category}</span>
                  <span className="mono-meta">{project.year}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '17px', fontFamily: 'var(--font-display)' }}>
                  {project.title}
                </h2>
                <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                  {project.summary}
                </p>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPreviewProject(project)}
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>Pratinjau</span>
                  </button>
                  <Link to={`/projects/${project.slug}`} className="btn btn-primary btn-sm">
                    <span>Buka Rincian</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <section className="grid-2">
          {filteredProjects.map((project) => {
            const selected = activeProject?.id === project.id;
            return (
              <article
                key={project.id}
                className={`panel-card panel-card-interactive ${selected ? 'is-selected' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                onClick={() => setSelectedProjectId(project.id)}
              >
                <div className="photo-frame">
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-code-overlay">
                    {project.id} · {project.status}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge">{project.category}</span>
                  <span className="mono-meta">{project.year}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '18px', fontFamily: 'var(--font-display)' }}>
                  {project.title}
                </h2>
                <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                  {project.summary}
                </p>
                <div className="tag-list">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className="btn-row"
                  style={{ marginTop: 'auto' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPreviewProject(project)}
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>Pratinjau</span>
                  </button>
                  <Link to={`/projects/${project.slug}`} className="btn btn-primary btn-sm">
                    <span>Buka Rincian</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
