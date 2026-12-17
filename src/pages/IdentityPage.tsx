import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Copy, FileDown, GraduationCap, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/profile';
import { careerEntries } from '../data/career';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const IdentityPage: React.FC = () => {
  const { setInspectorData, showToast, setUiStatus } = useWorkstation();

  usePageMeta(
    'Profil',
    'Profil lengkap Rahmad Hidayat Sipahutar — Lulusan S1 Teknik Informatika Universitas Mikroskil, Medan.'
  );

  const educationEntries = careerEntries.filter((c) => c.track === 'education');

  useEffect(() => {
    setUiStatus('SIAP');
    setInspectorData({
      kindLabel: 'PROFIL',
      code: 'DIR / 01',
      title: profile.displayName,
      subtitle: profile.degree,
      status: 'SESUAI CV',
      statusTone: 'phosphor',
      metadata: [
        { label: 'Domisili', value: profile.location },
        { label: 'Zona Waktu', value: profile.timezone },
        { label: 'Email', value: profile.email },
        { label: 'WhatsApp', value: profile.whatsappDisplay },
      ],
      notes: 'Seluruh data biografi dan riwayat bersumber langsung dari dokumen CV resmi pemilik.',
      tags: ['Teknik Informatika', 'Adaptif', 'Orientasi Detail', 'Komunikasi Efektif'],
      primaryAction: { label: 'Unduh CV PDF', href: profile.cvPdfPath },
      secondaryAction: { label: 'Hubungi Pemilik', to: '/contact' },
    });
  }, [setInspectorData, setUiStatus]);

  const copyConfig = () => {
    const text = profile.configMetadata.map((row) => `${row.key} = "${row.value}"`).join('\n');
    navigator.clipboard?.writeText(text);
    showToast('Ringkasan biodata berhasil disalin.');
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="kicker">01 // PROFIL &amp; BIODATA</span>
        <h1 className="page-title">{profile.displayName}</h1>
        <p className="lead-copy">{profile.roleTitle}</p>

        <div className="btn-row">
          <span className="badge badge-phosphor">
            <MapPin size={12} aria-hidden="true" /> {profile.location}
          </span>
          <span className="badge">{profile.timezone}</span>
          <a
            href={profile.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <FileDown size={14} aria-hidden="true" />
            <span>Buka / Unduh CV PDF</span>
          </a>
          <Link to="/career" className="btn btn-ghost btn-sm">
            <span>Lihat Jenjang Karir</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="grid-2" style={{ alignItems: 'start' }}>
        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="kicker">BIOGRAFI RINGKAS</span>
          <h2 className="section-title">Latar Belakang &amp; Cara Kerja</h2>
          {profile.biography.map((paragraph, idx) => (
            <p
              key={idx}
              className="muted-copy"
              style={{ color: 'var(--text-secondary)', fontSize: '14.5px' }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="config-box">
            <div className="config-box-bar">
              <span>/profil/biodata.cfg</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ minHeight: 28, padding: '2px 8px' }}
                onClick={copyConfig}
              >
                <Copy size={12} aria-hidden="true" />
                <span>Salin</span>
              </button>
            </div>
            <div className="config-lines">
              {profile.configMetadata.map((item) => (
                <div key={item.key} className="config-line">
                  <span className="config-key">{item.key}</span>
                  <span className={`config-val ${item.accent ? 'is-accent' : ''}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="kicker">BIDANG FOKUS UTAMA</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {profile.focusAreas.map((area) => (
                <div key={area} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '14px' }}>
                  <CheckCircle2 size={15} color="var(--accent-phosphor)" aria-hidden="true" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <span className="kicker">PRINSIP KERJA</span>
        <h2 className="section-title">Nilai &amp; Etos Kerja</h2>
        <div className="grid-3">
          {profile.workEthos.map((ethos) => (
            <div key={ethos.title} className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: '16px',
                  fontFamily: 'var(--font-display)',
                  color: 'var(--accent-phosphor)',
                }}
              >
                {ethos.title}
              </h3>
              <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                {ethos.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header-row">
          <div>
            <span className="kicker">DASAR AKADEMIK</span>
            <h2 className="section-title">Riwayat Pendidikan</h2>
          </div>
          <Link to="/career?track=certification" className="btn btn-ghost btn-sm">
            <span>Lihat 6 Sertifikasi</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-2">
          {educationEntries.map((edu) => (
            <div key={edu.id} className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="badge badge-phosphor">
                  <GraduationCap size={12} aria-hidden="true" /> {edu.period}
                </span>
                <span className="mono-meta">{edu.location}</span>
              </div>
              <h3 style={{ margin: 0, fontSize: '18px', fontFamily: 'var(--font-display)' }}>
                {edu.role}
              </h3>
              <div className="mono-meta" style={{ color: 'var(--text-primary)' }}>
                {edu.organization}
              </div>
              <p className="muted-copy" style={{ color: 'var(--text-secondary)' }}>
                {edu.summary}
              </p>
              <div className="tag-list">
                {edu.skillsApplied.map((skill) => (
                  <span key={skill} className="tag-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
