import React, { useEffect, useId, useRef, useState } from 'react';
import { X, Calendar, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface ScheduleCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOPICS = [
  {
    id: 'recruitment',
    en: 'Recruitment / Internship Interview (15 Min)',
    idLabel: 'Rekrutmen / Interview Magang & Kerja (15 Menit)',
  },
  {
    id: 'consulting',
    en: 'Network & Security Architecture Consulting',
    idLabel: 'Konsultasi Jaringan MikroTik / Cisco / Fortinet',
  },
  {
    id: 'collaboration',
    en: 'Web Project or Technical Collaboration',
    idLabel: 'Kolaborasi Web React / TypeScript',
  },
];

const TIME_SLOTS_WIB = ['09:00', '11:00', '14:00', '16:00', '19:30'];

export const ScheduleCallModal: React.FC<ScheduleCallModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dateId = useId();
  const guestNameId = useId();
  const { tx } = useLanguage();

  const [tomorrow] = useState(() => new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [topic, setTopic] = useState(TOPICS[0].id);
  const [date, setDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS_WIB[2]);
  const [guestName, setGuestName] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    let removeFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      removeFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeFallback?.();
    };
  }, [onClose]);

  const selectedTopicObj = TOPICS.find((item) => item.id === topic) ?? TOPICS[0];

  const buildGoogleCalendarUrl = () => {
    const [year, month, day] = date.split('-');
    const [hour, minute] = timeSlot.split(':');
    const startStr = `${year}${month}${day}T${hour}${minute}00`;
    const endDateObj = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute) + 20);
    const pad = (n: number) => String(n).padStart(2, '0');
    const endStr = `${endDateObj.getFullYear()}${pad(endDateObj.getMonth() + 1)}${pad(endDateObj.getDate())}T${pad(endDateObj.getHours())}${pad(endDateObj.getMinutes())}00`;

    const details = `Session with Muhammad Ihsan Malarangeng (Network Engineer & Web Dev @ ITS)\nTopic: ${selectedTopicObj.en}\nGuest: ${guestName || 'Guest'}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `15-Min Intro: ${selectedTopicObj.en}`
    )}&dates=${startStr}/${endStr}&ctz=Asia/Jakarta&details=${encodeURIComponent(
      details
    )}&add=sann252101@gmail.com`;
  };

  const whatsappConfirmUrl = `https://wa.me/6282255176697?text=${encodeURIComponent(
    `Halo Muhammad Ihsan, saya ${guestName || 'pengunjung portfolio'} ingin menjadwalkan diskusi singkat (${selectedTopicObj.idLabel}) pada tanggal ${date} pukul ${timeSlot} WIB.`
  )}`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, unknown>)}
      className="bg-transparent p-0 m-auto max-w-xl w-[94vw] max-h-[90vh] text-[#f2f2ee] outline-none"
    >
      <div className="bg-[#0a0a0a] border border-[rgba(242,242,238,0.18)] rounded-xl overflow-hidden shadow-2xl font-mono">
        {/* Header */}
        <div className="p-6 bg-[#0d0d0d] border-b border-[rgba(242,242,238,0.1)] flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-blue-400 uppercase tracking-widest mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>INSTANT BOOKING // ASIA/JAKARTA (WIB)</span>
            </span>
            <h1 id={titleId} className="font-display text-3xl text-[#f2f2ee] uppercase tracking-wide">
              {tx('SCHEDULE A 15-MIN CALL', 'JADWALKAN DISKUSI 15 MENIT')}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="p-2 rounded border border-[rgba(242,242,238,0.15)] text-[#8a8a86] hover:text-[#f2f2ee]"
            aria-label={tx('Close schedule dialog', 'Tutup jendela jadwal')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-xs overflow-y-auto max-h-[65vh]">
          <div>
            <label htmlFor={guestNameId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
              {tx('YOUR NAME / ORGANIZATION', 'NAMA / PERUSAHAAN ANDA')}
            </label>
            <input
              id={guestNameId}
              type="text"
              autoComplete="name"
              placeholder="e.g. Budi Santoso (Tech Recruiter)"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
            />
          </div>

          <fieldset className="space-y-2 border border-[rgba(242,242,238,0.1)] rounded-lg p-4">
            <legend className="px-2 text-[11px] text-blue-400 uppercase font-bold">
              {tx('SELECT DISCUSSION TOPIC', 'PILIH TOPIK DISKUSI')}
            </legend>
            {TOPICS.map((item) => (
              <label
                key={item.id}
                className="flex items-start gap-2.5 p-2 rounded hover:bg-[rgba(242,242,238,0.03)] cursor-pointer"
              >
                <input
                  type="radio"
                  name="call-topic"
                  value={item.id}
                  checked={topic === item.id}
                  onChange={() => setTopic(item.id)}
                  className="mt-0.5 accent-blue-400"
                />
                <span className="text-[#f2f2ee]">{tx(item.en, item.idLabel)}</span>
              </label>
            ))}
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={dateId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                {tx('PREFERRED DATE', 'TANGGAL PILIHAN')}
              </label>
              <input
                id={dateId}
                type="date"
                value={date}
                min={tomorrow}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
              />
            </div>

            <div>
              <span className="text-[11px] text-[#8a8a86] uppercase block mb-1.5 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-400" />
                {tx('TIME SLOT (WIB / UTC+7)', 'JAM SLOT (WIB)')}
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {TIME_SLOTS_WIB.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`py-2 rounded border text-[11px] transition-colors ${
                      timeSlot === slot
                        ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                        : 'bg-[#111111] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-[#070707] border-t border-[rgba(242,242,238,0.1)] flex flex-wrap items-center justify-end gap-3 text-xs">
          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#f2f2ee] text-[#050505] hover:bg-blue-400 font-bold rounded transition-colors uppercase tracking-wider"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{tx('ADD TO GOOGLE CALENDAR', 'SIMPAN KE GOOGLE CALENDAR')}</span>
          </a>
          <a
            href={whatsappConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-500/15 text-blue-300 border border-blue-500/40 hover:bg-blue-500 hover:text-[#050505] font-bold rounded transition-colors uppercase tracking-wider"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{tx('CONFIRM VIA WHATSAPP', 'KONFIRMASI WHATSAPP')}</span>
          </a>
        </div>
      </div>
    </dialog>
  );
};
