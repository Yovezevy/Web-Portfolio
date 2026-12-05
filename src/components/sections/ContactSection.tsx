import React, { useState, useId, useRef } from 'react';
import { Copy, Check, ArrowUpRight, Send, MessageCircle, Calendar, AlertTriangle } from 'lucide-react';
import { profileData } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { RevealWrapper } from '../ui/RevealWrapper';
import { ProximityText } from '../ui/ProximityText';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ScheduleCallModal } from '../ui/ScheduleCallModal';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honey: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const { t, tx } = useLanguage();
  const { playSuccess } = useSound();

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const nameId = useId();
  const nameErrId = useId();
  const emailId = useId();
  const emailErrId = useId();
  const msgId = useId();
  const msgErrId = useId();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validateField = (field: 'name' | 'email' | 'message', val: string): string | undefined => {
    const trimmed = val.trim();
    if (field === 'name' && trimmed.length < 2) {
      return tx('Please enter your name or organization.', 'Mohon masukkan nama atau organisasi Anda.');
    }
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return tx('Enter a valid email address (e.g. name@domain.com).', 'Masukkan alamat email yang valid (contoh: nama@domain.com).');
    }
    if (field === 'message' && trimmed.length < 8) {
      return tx('Please write at least 8 characters describing your inquiry.', 'Tuliskan pesan minimal 8 karakter.');
    }
    return undefined;
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: 'name' | 'email' | 'message', val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    if (touched[field] || errors[field]) {
      const err = validateField(field, val);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honey) return; // Honeypot trap

    const nameErr = validateField('name', formData.name);
    const emailErr = validateField('email', formData.email);
    const msgErr = validateField('message', formData.message);
    const nextErrors = { name: nameErr, email: emailErr, message: msgErr };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (nameErr) {
      nameRef.current?.focus();
      setStatusMessage(nameErr);
      return;
    }
    if (emailErr) {
      emailRef.current?.focus();
      setStatusMessage(emailErr);
      return;
    }
    if (msgErr) {
      messageRef.current?.focus();
      setStatusMessage(msgErr);
      return;
    }

    setSubmitState('sending');
    setStatusMessage(tx('Transmitting message...', 'Mengirim pesan...'));

    try {
      const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
      const endpoint = web3Key
        ? 'https://api.web3forms.com/submit'
        : `https://formsubmit.co/ajax/${profileData.email}`;

      const payload = web3Key
        ? {
            access_key: web3Key,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `[Portfolio] Inquiry from ${formData.name}`,
          }
        : {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `[Portfolio] Message from ${formData.name}`,
            _template: 'table',
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Network transmission failed');

      setSubmitState('sent');
      setStatusMessage(t('contactSent'));
      playSuccess();
      setTimeout(() => {
        setSubmitState('idle');
        setFormData({ name: '', email: '', message: '', honey: '' });
        setTouched({});
        setErrors({});
      }, 5000);
    } catch {
      setSubmitState('error');
      setStatusMessage(
        tx(
          'Direct endpoint unavailable. Use Email / WhatsApp buttons below.',
          'Endpoint langsung sibuk. Silakan gunakan tombol Email atau WhatsApp di samping.'
        )
      );
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 border-b border-[rgba(242,242,238,0.1)]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest uppercase text-blue-400 mb-3 block">
            {t('contactTag')}
          </span>
          <MaskedHeading
            as="h2"
            className="font-display font-light text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase text-[#f2f2ee] tracking-tight leading-[0.88] block"
          >
            {tx('INITIATE CONNECTION', 'BANGUN KONEKSI')}
          </MaskedHeading>
          <div className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#f2f2ee] to-[#8a8a86] tracking-tight leading-[0.88]">
            <ProximityText minWeight={350} maxWeight={900} radius={320}>
              {tx('DISCUSS INFRASTRUCTURE', 'DISKUSIKAN SISTEM')}
            </ProximityText>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Email Copy, Schedule Call & Social Links */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 font-mono">
            <RevealWrapper delay={0.1}>
              <p className="font-sans text-base md:text-lg text-[#8a8a86] leading-relaxed mb-8">
                {tx(
                  'Whether you need enterprise BGP routing designed, a dual-ISP failover engineered, or a modern high-performance web platform built, my inbox is open.',
                  'Baik Anda membutuhkan perancangan routing BGP enterprise, arsitektur failover dual-ISP, maupun platform web modern performa tinggi, kotak masuk saya selalu terbuka.'
                )}
              </p>

              {/* Email One-Click Copy Card */}
              <div className="p-6 bg-[#0a0a0a] border border-[rgba(242,242,238,0.1)] rounded-lg mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-[#52524e] uppercase tracking-widest block mb-1">
                    PRIMARY CONTACT CHANNEL
                  </span>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-base sm:text-lg text-[#f2f2ee] hover:text-blue-400 transition-colors font-medium"
                  >
                    {profileData.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href="https://wa.me/6282255176697?text=Halo%20Muhammad%20Ihsan,%20saya%20melihat%20portofolio%20Anda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-400 hover:text-[#050505] text-xs text-blue-400 transition-all rounded uppercase tracking-wider font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WHATSAPP</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 px-4 py-2 border border-[rgba(242,242,238,0.15)] hover:border-[#f2f2ee] text-xs text-[#f2f2ee] hover:bg-[#f2f2ee] hover:text-[#050505] transition-all rounded uppercase tracking-wider"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-blue-400" />
                        <span>{t('contactCopied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t('contactCopy')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instant 15-Min Call Booking Card */}
              <button
                type="button"
                onClick={() => setScheduleOpen(true)}
                className="w-full mb-6 p-4 bg-blue-500/10 border border-blue-500/30 hover:border-blue-400 hover:bg-blue-500/15 rounded-lg flex items-center justify-between text-xs text-[#f2f2ee] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3 text-left">
                  <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <span className="font-bold block text-blue-300 uppercase">
                      {tx('BOOK 15-MIN INTRO CALL (GOOGLE CALENDAR / WA)', 'JADWALKAN DISKUSI 15 MENIT (CALENDAR / WA)')}
                    </span>
                    <span className="text-[11px] text-[#8a8a86]">
                      {tx('Pick an interactive WIB slot with zero email back-and-forth', 'Pilih slot WIB langsung tanpa ribet bolak-balik email')}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-4">
                {profileData.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#0a0a0a] border border-[rgba(242,242,238,0.08)] hover:border-blue-400/50 rounded flex items-center justify-between text-xs text-[#8a8a86] hover:text-[#f2f2ee] transition-all group"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                  </a>
                ))}
              </div>
            </RevealWrapper>

            {/* Status & Availability */}
            <div className="pt-6 border-t border-[rgba(242,242,238,0.06)] text-xs text-[#52524e] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>CURRENT STATUS: {profileData.availability}</span>
            </div>
          </div>

          {/* Right: Real Message Dispatch Form */}
          <div className="lg:col-span-6">
            <RevealWrapper delay={0.25}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-8 bg-[#0a0a0a] border border-[rgba(242,242,238,0.1)] rounded-lg font-mono space-y-5"
              >
                <div className="flex justify-between items-center pb-4 border-b border-[rgba(242,242,238,0.06)] text-xs text-[#8a8a86]">
                  <span>{tx('DISPATCH MESSAGE', 'KIRIM PESAN LANGSUNG')}</span>
                  <span className="text-blue-400 font-bold">REAL-TIME TO INBOX</span>
                </div>

                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  aria-hidden="true"
                  value={formData.honey}
                  onChange={(e) => setFormData({ ...formData, honey: e.target.value })}
                  className="visually-hidden"
                />

                <div>
                  <label htmlFor={nameId} className="text-[11px] text-[#8a8a86] uppercase tracking-wider block mb-2">
                    {tx('YOUR NAME / ORGANIZATION', 'NAMA / ORGANISASI')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Alex Carter (Lead Architect)"
                    value={formData.name}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? nameErrId : undefined}
                    onBlur={() => handleBlur('name')}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`w-full bg-[#111111] border border-[rgba(242,242,238,0.1)] focus:border-blue-400 px-4 py-3 text-xs text-[#f2f2ee] rounded outline-none transition-colors ${
                      errors.name ? 'user-invalid-fallback' : ''
                    }`}
                  />
                  {errors.name && (
                    <p id={nameErrId} className="mt-1.5 text-[11px] text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={emailId} className="text-[11px] text-[#8a8a86] uppercase tracking-wider block mb-2">
                    {tx('EMAIL ADDRESS', 'ALAMAT EMAIL')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="name@domain.com"
                    value={formData.email}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? emailErrId : undefined}
                    onBlur={() => handleBlur('email')}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full bg-[#111111] border border-[rgba(242,242,238,0.1)] focus:border-blue-400 px-4 py-3 text-xs text-[#f2f2ee] rounded outline-none transition-colors ${
                      errors.email ? 'user-invalid-fallback' : ''
                    }`}
                  />
                  {errors.email && (
                    <p id={emailErrId} className="mt-1.5 text-[11px] text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={msgId} className="text-[11px] text-[#8a8a86] uppercase tracking-wider block mb-2">
                    {tx('PROJECT SPECIFICATIONS / MESSAGE', 'DETAIL KEBUTUHAN / PESAN')} <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id={msgId}
                    name="message"
                    required
                    rows={4}
                    placeholder={tx(
                      'Tell me about your network architecture requirements, internship role, or web application goals...',
                      'Ceritakan kebutuhan infrastruktur jaringan, lowongan kerja/magang, atau proyek web Anda...'
                    )}
                    value={formData.message}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? msgErrId : undefined}
                    onBlur={() => handleBlur('message')}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`w-full bg-[#111111] border border-[rgba(242,242,238,0.1)] focus:border-blue-400 px-4 py-3 text-xs text-[#f2f2ee] rounded outline-none transition-colors ${
                      errors.message ? 'user-invalid-fallback' : ''
                    }`}
                  />
                  {errors.message && (
                    <p id={msgErrId} className="mt-1.5 text-[11px] text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'sending'}
                  className="w-full py-3.5 bg-[#f2f2ee] text-[#050505] hover:bg-blue-400 disabled:opacity-60 font-bold text-xs uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2"
                >
                  {submitState === 'sent' ? (
                    <>
                      <Check className="w-4 h-4 text-blue-800" />
                      <span>{t('contactSent')}</span>
                    </>
                  ) : submitState === 'sending' ? (
                    <span>{tx('TRANSMITTING...', 'MENGIRIM...')}</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t('contactSend')}</span>
                    </>
                  )}
                </button>

                {/* Live Region Status Feedback */}
                <div role="status" aria-live="polite" className="text-[11px] text-center min-h-[18px]">
                  {submitState === 'sent' && <span className="text-blue-400">{statusMessage}</span>}
                  {submitState === 'error' && (
                    <span className="text-amber-400">
                      {statusMessage}{' '}
                      <a
                        href={`mailto:${profileData.email}?subject=${encodeURIComponent(
                          `Inquiry from ${formData.name}`
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="underline text-[#f2f2ee]"
                      >
                        MAILTO ↗
                      </a>
                    </span>
                  )}
                </div>
              </form>
            </RevealWrapper>
          </div>
        </div>
      </div>

      {/* Native Accessible Schedule Call Modal */}
      <ScheduleCallModal isOpen={scheduleOpen} onClose={() => setScheduleOpen(false)} />
    </section>
  );
};
