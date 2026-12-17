import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { capabilities, capabilityGroups } from '../data/capabilities';
import { projects } from '../data/projects';
import { careerEntries } from '../data/career';
import { CapabilityGroupId, CapabilityItem } from '../types/content';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const CapabilitiesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setInspectorData, setUiStatus } = useWorkstation();

  const activeGroup = (searchParams.get('group') as 'all' | CapabilityGroupId | null) ?? 'all';
  const [selectedId, setSelectedId] = useState<string>(capabilities[0].id);

  usePageMeta(
    'Keahlian',
    'Daftar keahlian teknis dan interpersonal Rahmad Hidayat Sipahutar yang terhubung langsung ke bukti proyek, pengalaman kerja, dan sertifikasi.'
  );

  const visibleGroups = useMemo(() => {
    if (activeGroup === 'all') return capabilityGroups;
    return capabilityGroups.filter((g) => g.id === activeGroup);
  }, [activeGroup]);

  const selectedItem: CapabilityItem =
    capabilities.find((c) => c.id === selectedId) ?? capabilities[0];

  useEffect(() => {
    setUiStatus('SIAP');
    const linkedCareers = careerEntries.filter((c) =>
      selectedItem.evidenceCareerIds.includes(c.id)
    );
    const linkedProjects = projects.filter((p) =>
      selectedItem.evidenceProjectSlugs.includes(p.slug)
    );

    setInspectorData({
      kindLabel: 'KEAHLIAN',
      code: selectedItem.id,
      title: selectedItem.name,
      subtitle: selectedItem.groupLabel,
      status: selectedItem.contextLevel,
      statusTone: selectedItem.contextLevel === 'Tersertifikasi' ? 'amber' : 'phosphor',
      metadata: [
        { label: 'Tingkat Penerapan', value: selectedItem.contextLevel },
        { label: 'Bukti Karir / Sertifikasi', value: `${linkedCareers.length} entri terverifikasi` },
        { label: 'Bukti Proyek', value: `${linkedProjects.length} proyek terkait` },
      ],
      notes: selectedItem.description,
      tags: selectedItem.tools,
      primaryAction: linkedProjects[0]
        ? { label: `Proyek: ${linkedProjects[0].id}`, to: `/projects/${linkedProjects[0].slug}` }
        : { label: 'Lihat Semua Proyek', to: '/projects' },
      secondaryAction: linkedCareers[0]
        ? {
            label: `Bukti: ${linkedCareers[0].organization}`,
            to: `/career?focus=${linkedCareers[0].id}`,
          }
        : undefined,
    });
  }, [selectedItem, setInspectorData, setUiStatus]);

  const setGroup = (group: 'all' | CapabilityGroupId) => {
    const next = new URLSearchParams(searchParams);
    if (group === 'all') next.delete('group');
    else next.set('group', group);
    setSearchParams(next);
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="kicker">05 // INDEKS KEAHLIAN BERBASIS BUKTI</span>
        <h1 className="page-title">Keahlian Teknis &amp; Interpersonal</h1>
        <p className="lead-copy">
          Keterampilan teknis dan interpersonal yang dipetakan berdasarkan pengalaman nyata—tanpa
          angka persentase yang tidak terukur. Setiap keahlian terhubung langsung ke pengalaman
          kerja, sertifikasi, dan proyek pendukungnya.
        </p>
      </section>

      <section className="filter-panel" aria-label="Filter kelompok keahlian">
        <div className="filter-pills" role="tablist" aria-label="Kelompok keahlian">
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'all'}
            className={`filter-pill ${activeGroup === 'all' ? 'is-active' : ''}`}
            onClick={() => setGroup('all')}
          >
            Semua Kelompok ({capabilities.length})
          </button>
          {capabilityGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.id}
              className={`filter-pill ${activeGroup === group.id ? 'is-active' : ''}`}
              onClick={() => setGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {visibleGroups.map((group) => {
          const items = capabilities.filter((c) => c.groupId === group.id);
          return (
            <section key={group.id} className="section-block">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Layers size={15} color="var(--accent-phosphor)" aria-hidden="true" />
                  <span className="kicker">{group.code}</span>
                </div>
                <h2 className="section-title">{group.label}</h2>
                <p className="muted-copy">{group.summary}</p>
              </div>

              <div className="grid-2">
                {items.map((cap) => {
                  const isSelected = selectedItem.id === cap.id;
                  const relatedProjects = projects.filter((p) =>
                    cap.evidenceProjectSlugs.includes(p.slug)
                  );
                  const relatedCareers = careerEntries.filter((c) =>
                    cap.evidenceCareerIds.includes(c.id)
                  );

                  return (
                    <article
                      key={cap.id}
                      className={`panel-card panel-card-interactive ${isSelected ? 'is-selected' : ''}`}
                      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                      onClick={() => setSelectedId(cap.id)}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span className="mono-meta">{cap.id}</span>
                        <span
                          className={`badge ${
                            cap.contextLevel === 'Tersertifikasi'
                              ? 'badge-amber'
                              : cap.contextLevel === 'Praktik Profesional'
                                ? 'badge-phosphor'
                                : ''
                          }`}
                        >
                          <CheckCircle2 size={11} aria-hidden="true" />
                          <span>{cap.contextLevel}</span>
                        </span>
                      </div>

                      <h3 style={{ margin: 0, fontSize: '16.5px', fontFamily: 'var(--font-display)' }}>
                        {cap.name}
                      </h3>

                      <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                        {cap.description}
                      </p>

                      <div className="tag-list">
                        {cap.tools.map((tool) => (
                          <span key={tool} className="tag-chip">
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 6,
                          marginTop: 'auto',
                          paddingTop: 10,
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {relatedCareers.slice(0, 2).map((car) => (
                          <Link
                            key={car.id}
                            to={`/career?focus=${car.id}`}
                            className="btn btn-ghost btn-sm"
                            style={{ minHeight: 30, padding: '3px 8px', fontSize: '11px' }}
                          >
                            <span>{car.organization.split('(')[0].trim()}</span>
                            <ArrowUpRight size={11} aria-hidden="true" />
                          </Link>
                        ))}
                        {relatedProjects.slice(0, 2).map((prj) => (
                          <Link
                            key={prj.id}
                            to={`/projects/${prj.slug}`}
                            className="btn btn-ghost btn-sm"
                            style={{ minHeight: 30, padding: '3px 8px', fontSize: '11px' }}
                          >
                            <span>{prj.id}</span>
                            <ArrowUpRight size={11} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
