import React, { useState, useId } from 'react';
import { Wifi, Send, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { MaskedHeading } from '../ui/MaskedHeading';

interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  tag: string;
  rtt: string;
  timestamp: string;
}

const STORAGE_KEY = 'netdev_guestbook_v1';

const SEED_ENTRIES: GuestbookEntry[] = [
  {
    id: 'seed-1',
    name: 'Raka Pratama',
    role: 'Computer Engineering @ ITS',
    message: 'Dual-ISP failover simulator & 5-book showcase look razor sharp! Keep pushing.',
    tag: 'ITS PEER',
    rtt: '8.4ms',
    timestamp: '2026-11-18',
  },
  {
    id: 'seed-2',
    name: 'Nadia Kusuma',
    role: 'MTCNA Cohort Alumni',
    message: 'Buku Path Of MikroTik sangat membantu waktu persiapan sertifikasi MTCNA!',
    tag: 'ALUMNI',
    rtt: '12.1ms',
    timestamp: '2026-11-24',
  },
  {
    id: 'seed-3',
    name: 'Fajar Hidayat',
    role: 'SOC Analyst',
    message: 'Wazuh SIEM + FortiGate case study documentation is clean and straight to the point.',
    tag: 'SECOPS',
    rtt: '10.6ms',
    timestamp: '2026-12-01',
  },
];

export const PingGuestbookSection: React.FC = () => {
  const { t, tx } = useLanguage();
  const { playSuccess } = useSound();
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GuestbookEntry[]) : SEED_ENTRIES;
    } catch {
      return SEED_ENTRIES;
    }
  });

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  const nameId = useId();
  const roleId = useId();
  const msgId = useId();

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: `ping-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Network Visitor',
      message: message.trim(),
      tag: 'ACK 200',
      rtt: `${(Math.random() * 6 + 7.5).toFixed(1)}ms`,
      timestamp: new Date().toISOString().slice(0, 10),
    };

    const updated = [newEntry, ...entries].slice(0, 12);
    setEntries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setName('');
    setRole('');
    setMessage('');
    setJustPosted(true);
    playSuccess();
    setTimeout(() => setJustPosted(false), 2500);
  };

  return (
    <section
      id="guestbook"
      className="py-24 px-6 md:px-12 bg-[#070707] border-b border-[rgba(242,242,238,0.1)] font-mono"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-blue-400 mb-3">
              <Wifi className="w-4 h-4" />
              <span>{t('guestTag')}</span>
            </div>
            <MaskedHeading
              as="h2"
              className="font-display font-light text-4xl sm:text-5xl md:text-6xl uppercase text-[#f2f2ee] tracking-tight block"
            >
              {t('guestTitle1')}
            </MaskedHeading>
            <div className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#f2f2ee] via-blue-300 to-[#8a8a86] tracking-tight">
              {t('guestTitle2')}
            </div>
          </div>

          <p className="font-sans text-sm text-[#8a8a86] max-w-md">
            {t('guestDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form
            onSubmit={handlePost}
            className="lg:col-span-5 p-6 bg-[#0a0a0a] border border-[rgba(242,242,238,0.12)] rounded-lg space-y-4 text-xs"
          >
            <div className="pb-3 border-b border-[rgba(242,242,238,0.08)] flex items-center justify-between text-[#8a8a86]">
              <span>TRANSMIT [ICMP_ACK 200]</span>
              <span className="text-blue-400 font-bold">PUBLIC STREAM</span>
            </div>

            <div>
              <label htmlFor={nameId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                {tx('YOUR NAME', 'NAMA ANDA')} *
              </label>
              <input
                id={nameId}
                type="text"
                required
                maxLength={50}
                placeholder="e.g. Dimas Pratama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
              />
            </div>

            <div>
              <label htmlFor={roleId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                {tx('AFFILIATION / ROLE', 'ASAL / PERAN')}
              </label>
              <input
                id={roleId}
                type="text"
                maxLength={60}
                placeholder="e.g. Teknik Komputer ITS / NetEng"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
              />
            </div>

            <div>
              <label htmlFor={msgId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                {tx('PING MESSAGE (ONE-LINER)', 'PESAN SINGKAT')} *
              </label>
              <input
                id={msgId}
                type="text"
                required
                maxLength={140}
                placeholder={tx('Leave a note or feedback...', 'Tinggalkan salam atau masukan...')}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#f2f2ee] text-[#050505] hover:bg-blue-400 font-bold uppercase tracking-widest rounded transition-colors inline-flex items-center justify-center gap-2"
            >
              {justPosted ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{tx('PING LOGGED!', 'PING TERCATAT!')}</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>{tx('SEND PING NOTE', 'KIRIM LOG PING')}</span>
                </>
              )}
            </button>
          </form>

          {/* Stream */}
          <div className="lg:col-span-7 space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 bg-[#0a0a0a] border border-[rgba(242,242,238,0.08)] hover:border-blue-400/40 rounded-lg transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 font-bold">
                      {entry.tag}
                    </span>
                    <span className="text-[#f2f2ee] font-bold">{entry.name}</span>
                    <span className="text-[#52524e]">· {entry.role}</span>
                  </div>
                  <span className="text-[#52524e] tabular-nums">
                    rtt={entry.rtt} · {entry.timestamp}
                  </span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#cccccc]">
                  {entry.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
