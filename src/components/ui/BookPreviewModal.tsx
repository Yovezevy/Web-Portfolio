import React, { useEffect, useId, useRef } from 'react';
import { X, BookOpen, CheckCircle2, Layers, MessageCircle } from 'lucide-react';
import type { TechnicalBook } from '../../data/books';
import { useLanguage } from '../../context/LanguageContext';

interface BookPreviewModalProps {
  book: TechnicalBook | null;
  onClose: () => void;
}

export const BookPreviewModal: React.FC<BookPreviewModalProps> = ({ book, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { tx } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (book && !dialog.open) {
      dialog.showModal();
    } else if (!book && dialog.open) {
      dialog.close();
    }
  }, [book]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native dialog closedby="any" support
    let removeFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      removeFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, unknown>)}
      className="bg-transparent p-0 m-auto max-w-3xl w-[94vw] max-h-[88vh] text-[#f2f2ee] outline-none"
    >
      {book && (
        <div className="bg-[#0a0a0a] border border-[rgba(242,242,238,0.18)] rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[88vh] font-mono">
          {/* Header Banner */}
          <div className={`p-6 md:p-8 bg-gradient-to-br ${book.accentGradient} border-b border-[rgba(242,242,238,0.12)] flex items-start justify-between gap-4`}>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-blue-400 uppercase tracking-widest mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{book.vendor}</span>
                <span className="text-[#52524e]">•</span>
                <span>{book.pages} {tx('PAGES', 'HALAMAN')}</span>
                <span className="text-[#52524e]">•</span>
                <span>{book.date}</span>
              </div>
              <h1 id={titleId} className="font-display text-3xl sm:text-4xl text-[#f2f2ee] tracking-wide uppercase">
                {book.title}
              </h1>
              <p className="text-xs text-[#8a8a86] mt-1">{book.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="p-2 rounded border border-[rgba(242,242,238,0.18)] text-[#8a8a86] hover:text-[#f2f2ee] hover:border-[#f2f2ee] transition-colors shrink-0"
              aria-label={tx('Close book preview', 'Tutup pratinjau buku')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6">
            <p className="font-sans text-sm text-[#cccccc] leading-relaxed">
              {tx(book.summaryEn, book.summaryId)}
            </p>

            {/* Table of Contents */}
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-400 uppercase tracking-widest mb-3 font-bold">
                <Layers className="w-3.5 h-3.5" />
                <span>{tx('TABLE OF CONTENTS & CHAPTER FOCUS', 'DAFTAR ISI & FOKUS BAB')}</span>
              </div>
              <div className="divide-y divide-[rgba(242,242,238,0.06)] border border-[rgba(242,242,238,0.08)] rounded-lg bg-[#0d0d0d]">
                {book.chapters.map((ch) => (
                  <div key={ch.number} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 font-bold shrink-0">{ch.number}</span>
                      <span className="text-[#f2f2ee]">{ch.title}</span>
                    </div>
                    <span className="text-[#8a8a86] text-[11px]">{ch.focus}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Topologies / Hands-on Labs */}
            <div className="p-4 bg-[#111111] border border-[rgba(242,242,238,0.08)] rounded-lg">
              <span className="text-[11px] text-blue-400 uppercase tracking-widest block mb-3 font-bold">
                {tx('INCLUDED LAB SCENARIOS', 'SKENARIO PRAKTIKUM TERMASUK')}
              </span>
              <div className="space-y-2">
                {book.keyLabs.map((lab) => (
                  <div key={lab} className="flex items-start gap-2.5 text-xs font-sans text-[#cccccc]">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{lab}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-5 bg-[#070707] border-t border-[rgba(242,242,238,0.1)] flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#8a8a86]">
              {tx('LEVEL:', 'TINGKAT:')} <strong className="text-[#f2f2ee]">{book.level}</strong>
            </span>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/6282255176697?text=${encodeURIComponent(
                  `Halo Muhammad Ihsan, saya tertarik membaca/bertanya mengenai buku "${book.title}".`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-[#050505] hover:bg-blue-400 font-bold rounded transition-colors uppercase tracking-wider"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{tx('REQUEST PREVIEW / INQUIRE', 'MINTA PREVIEW BUKU')}</span>
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-4 py-2 border border-[rgba(242,242,238,0.18)] text-[#8a8a86] hover:text-[#f2f2ee] rounded transition-colors uppercase"
              >
                {tx('CLOSE', 'TUTUP')}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
