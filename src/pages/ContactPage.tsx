import React, { useEffect, useState } from 'react';
import {
  Mail,
  MessageCircle,
  Copy,
  FileDown,
  MapPin,
  Send,
  ShieldCheck,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { profile } from '../data/profile';
import { useWorkstation } from '../context/WorkstationContext';
import { usePageMeta } from '../hooks/usePageMeta';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

type SubmitState = 'idle' | 'submitting' | 'confirmed_server' | 'ready_direct' | 'error';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export const ContactPage: React.FC = () => {
  const { setInspectorData, showToast, setUiStatus } = useWorkstation();

  usePageMeta(
    'Kontak',
    'Hubungi Rahmad Hidayat Sipahutar melalui Email, WhatsApp, unduh CV PDF, atau kirim pesan tervalidasi.'
  );

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  useEffect(() => {
    setUiStatus('SIAP');
    setInspectorData({
      kindLabel: 'KONTAK',
      code: 'DIR / 07',
      title: 'Hubungi Saya',
      subtitle: profile.displayName,
      status: 'TERBUKA',
      statusTone: 'phosphor',
      metadata: [
        { label: 'Email', value: profile.email },
        { label: 'WhatsApp', value: profile.whatsappDisplay },
        { label: 'Domisili', value: profile.location },
        { label: 'Zona Waktu', value: profile.timezone },
      ],
      notes:
        'Seluruh kanal kontak bersumber langsung dari CV resmi pemilik. Formulir hanya menyatakan berhasil terkirim jika server benar-benar mengonfirmasi.',
      primaryAction: {
        label: 'Buka WhatsApp',
        href: `https://wa.me/${profile.whatsappNumber}?text=Halo%20Rahmad%2C%20saya%20melihat%20portofolio%20SIPOLOGY%20NODE-01.`,
      },
      secondaryAction: {
        label: 'Unduh CV PDF',
        href: profile.cvPdfPath,
      },
    });
  }, [setInspectorData, setUiStatus]);

  const validate = (data: FormValues) => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (name.length < 2) nextErrors.name = 'Nama minimal 2 karakter.';
    else if (name.length > 80) nextErrors.name = 'Nama maksimal 80 karakter.';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }

    if (subject.length < 3) nextErrors.subject = 'Subjek minimal 3 karakter.';
    else if (subject.length > 120) nextErrors.subject = 'Subjek maksimal 120 karakter.';

    if (message.length < 12) nextErrors.message = 'Pesan minimal 12 karakter agar maksudnya jelas.';
    else if (message.length > 2000) nextErrors.message = 'Pesan maksimal 2000 karakter.';

    return nextErrors;
  };

  const formattedMessageText = `Halo Rahmad,\n\nNama: ${values.name.trim()}\nEmail: ${values.email.trim()}\nSubjek: ${values.subject.trim()}\n\nPesan:\n${values.message.trim()}`;

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[Portofolio] ${values.subject.trim()}`
  )}&body=${encodeURIComponent(formattedMessageText)}`;

  const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    formattedMessageText
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    if (values.honeypot.trim().length > 0) {
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < 10_000 && submitState === 'confirmed_server') {
      setErrorBanner('Mohon tunggu beberapa detik sebelum mengirim pesan kembali.');
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setSubmitState('ready_direct');
      setUiStatus('SIAP DIKIRIM');
      return;
    }

    try {
      setSubmitState('submitting');
      setUiStatus('MENGIRIM...');
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          source: 'SIPOLOGY_NODE_01',
        }),
      });

      if (!response.ok) {
        throw new Error(`Server merespons status ${response.status}`);
      }

      setLastSubmitAt(Date.now());
      setSubmitState('confirmed_server');
      setUiStatus('PESAN TERKIRIM');
      showToast('Pesan berhasil dikirim dan dikonfirmasi server.');
      setValues({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err) {
      setSubmitState('error');
      setUiStatus('GAGAL MENGIRIM');
      setErrorBanner(
        err instanceof Error
          ? `Pengiriman ke server gagal (${err.message}). Anda dapat mencoba lagi atau mengirim langsung melalui Email / WhatsApp.`
          : 'Pengiriman gagal. Silakan coba lagi atau gunakan kanal Email / WhatsApp.'
      );
    }
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    showToast(`${label} berhasil disalin.`);
  };

  return (
    <div className="page-stack">
      <section className="section-block">
        <span className="kicker">07 // KONTAK &amp; KOLABORASI</span>
        <h1 className="page-title">Hubungi &amp; Mari Berkolaborasi</h1>
        <p className="lead-copy">
          Terbuka untuk peluang kerja di bidang administrasi, operasional, pendataan, desain UI/UX,
          maupun kolaborasi proyek sistem digital. Pilih kanal langsung di bawah atau gunakan
          formulir pesan tervalidasi.
        </p>
      </section>

      <section className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="kicker">KANAL RESMI TERVERIFIKASI</span>

            <div
              style={{
                padding: '12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-panel-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} color="var(--accent-phosphor)" aria-hidden="true" />
                <strong style={{ fontSize: '14.5px' }}>Email Resmi</strong>
              </div>
              <span className="mono-meta" style={{ color: 'var(--text-primary)' }}>
                {profile.email}
              </span>
              <div className="btn-row">
                <a
                  href={`mailto:${profile.email}?subject=Halo%20Rahmad%20%E2%80%94%20Koneksi%20Portofolio`}
                  className="btn btn-primary btn-sm"
                >
                  <span>Kirim Email</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => copyText(profile.email, 'Alamat email')}
                >
                  <Copy size={13} aria-hidden="true" />
                  <span>Salin</span>
                </button>
              </div>
            </div>

            <div
              style={{
                padding: '12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-panel-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageCircle size={16} color="var(--accent-phosphor)" aria-hidden="true" />
                <strong style={{ fontSize: '14.5px' }}>WhatsApp</strong>
              </div>
              <span className="mono-meta" style={{ color: 'var(--text-primary)' }}>
                {profile.whatsappDisplay}
              </span>
              <div className="btn-row">
                <a
                  href={`https://wa.me/${profile.whatsappNumber}?text=Halo%20Rahmad%2C%20saya%20melihat%20portofolio%20SIPOLOGY%20NODE-01%20dan%20ingin%20berdiskusi.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Chat WhatsApp</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => copyText(profile.whatsappDisplay, 'Nomor WhatsApp')}
                >
                  <Copy size={13} aria-hidden="true" />
                  <span>Salin</span>
                </button>
              </div>
            </div>

            <div
              style={{
                padding: '12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-panel-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FileDown size={16} color="var(--accent-phosphor)" aria-hidden="true" />
                <strong style={{ fontSize: '14.5px' }}>Daftar Riwayat Hidup (CV PDF)</strong>
              </div>
              <span className="mono-meta">
                <MapPin size={12} style={{ verticalAlign: 'middle' }} aria-hidden="true" />{' '}
                {profile.location} · {profile.timezone}
              </span>
              <div className="btn-row">
                <a
                  href={profile.cvPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                >
                  <span>Buka / Unduh CV Terbaru</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} color="var(--accent-phosphor)" aria-hidden="true" />
              <span className="kicker">CATATAN PRIVASI</span>
            </div>
            <p className="muted-copy" style={{ fontSize: '13px' }}>
              Data yang Anda isi pada formulir (nama, email, subjek, dan isi pesan) hanya dipakai
              untuk membalas komunikasi Anda. Website ini tidak menggunakan pelacak pihak ketiga dan
              tidak menyimpan pesan Anda tanpa persetujuan.
            </p>
          </div>
        </div>

        <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <span className="kicker">FORMULIR PESAN</span>
            <h2 className="section-title" style={{ marginTop: 4 }}>
              Kirim Pesan Terstruktur
            </h2>
          </div>

          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Jangan isi kolom ini</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => setValues((v) => ({ ...v, honeypot: e.target.value }))}
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-name" className="field-label">
                Nama Lengkap *
              </label>
              <input
                id="contact-name"
                type="text"
                className="field-input"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                placeholder="Nama Anda atau nama instansi"
                aria-invalid={Boolean(errors.name)}
                required
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-email" className="field-label">
                Email Balasan *
              </label>
              <input
                id="contact-email"
                type="email"
                className="field-input"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                placeholder="nama@perusahaan.com"
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject" className="field-label">
                Subjek *
              </label>
              <input
                id="contact-subject"
                type="text"
                className="field-input"
                value={values.subject}
                onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                placeholder="Contoh: Undangan wawancara / Kolaborasi proyek UI/UX"
                aria-invalid={Boolean(errors.subject)}
                required
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                Pesan *
              </label>
              <textarea
                id="contact-message"
                className="field-textarea"
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                placeholder="Tuliskan konteks kebutuhan, posisi kerja, atau diskusi yang ingin dibahas..."
                aria-invalid={Boolean(errors.message)}
                required
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            {submitState === 'confirmed_server' && (
              <div className="alert-box is-phosphor" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <CheckCircle2 size={16} color="var(--accent-phosphor)" aria-hidden="true" />
                  <span>Pesan Terkirim &amp; Dikonfirmasi Server</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px' }}>
                  Terima kasih! Pesan Anda telah diterima dan akan segera saya balas.
                </p>
              </div>
            )}

            {submitState === 'ready_direct' && (
              <div className="alert-box is-amber" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <AlertTriangle size={16} color="var(--accent-amber)" aria-hidden="true" />
                  <span>Pesan Tervalidasi — Pilih Kanal Pengiriman</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Layanan server formulir belum diaktifkan pada mode lokal/statis ini. Klik salah
                  satu tombol berikut untuk langsung mengirim pesan yang sudah tersusun rapi:
                </p>
                <div className="btn-row" style={{ marginTop: 4 }}>
                  <a href={mailtoUrl} className="btn btn-primary btn-sm">
                    <Mail size={13} aria-hidden="true" />
                    <span>Kirim via Email</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                  >
                    <MessageCircle size={13} aria-hidden="true" />
                    <span>Kirim via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => copyText(formattedMessageText, 'Draf pesan')}
                  >
                    <Copy size={13} aria-hidden="true" />
                    <span>Salin Pesan</span>
                  </button>
                </div>
              </div>
            )}

            {submitState === 'error' && errorBanner && (
              <div className="alert-box is-danger" role="alert">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <AlertTriangle size={16} color="var(--accent-danger)" aria-hidden="true" />
                  <span>Pengiriman Belum Berhasil</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px' }}>{errorBanner}</p>
                <div className="btn-row">
                  <button type="submit" className="btn btn-sm">
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Coba Kirim Lagi</span>
                  </button>
                  <a href={mailtoUrl} className="btn btn-ghost btn-sm">
                    <span>Kirim Lewat Aplikasi Email</span>
                  </a>
                </div>
              </div>
            )}

            <div className="btn-row" style={{ justifyContent: 'space-between' }}>
              <span className="mono-meta" style={{ fontSize: '11px' }}>
                {CONTACT_ENDPOINT ? 'Mode: Kirim Langsung ke Server' : 'Mode: Validasi + Kirim Langsung'}
              </span>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitState === 'submitting'}
              >
                <Send size={14} aria-hidden="true" />
                <span>
                  {submitState === 'submitting'
                    ? 'Mengirim...'
                    : CONTACT_ENDPOINT
                      ? 'Kirim Pesan'
                      : 'Siapkan Pengiriman'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
