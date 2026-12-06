import React, { useEffect, useId, useRef, useState } from 'react';
import {
  X,
  Copy,
  Check,
  Download,
  ExternalLink,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  Award,
} from 'lucide-react';
import type { Certificate } from '../../data/certificates';
import { useLanguage } from '../../context/LanguageContext';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { tx } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (certificate && !dialog.open) {
      dialog.showModal();
    } else if (!certificate && dialog.open) {
      dialog.close();
    }
  }, [certificate]);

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
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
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

  const handleCopyId = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, unknown>)}
      className="bg-transparent p-0 m-auto w-[94vw] max-w-5xl max-h-[92vh] text-[#f2f2ee] outline-none"
    >
      {certificate && (
        <div className="relative w-full max-h-[92vh] flex flex-col bg-[#0a0a0a] border border-[rgba(242,242,238,0.18)] rounded-xl shadow-2xl overflow-hidden font-mono">
          {/* Modal Top Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(242,242,238,0.1)] bg-[#0e0e0e]/90 select-none">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[rgba(242,242,238,0.05)] border border-[rgba(242,242,238,0.1)] rounded text-blue-400">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-blue-400">
                    {certificate.badgeCode}
                  </span>
                  <span className="text-[#52524e]">•</span>
                  <span className="text-[10px] text-[#8a8a86] tracking-wider uppercase">
                    {certificate.issuer}
                  </span>
                </div>
                <h1 id={titleId} className="font-display text-xl sm:text-2xl text-[#f2f2ee] tracking-tight leading-snug">
                  {certificate.title}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="p-2 text-[#8a8a86] hover:text-[#f2f2ee] hover:bg-[rgba(242,242,238,0.08)] border border-[rgba(242,242,238,0.1)] rounded transition-colors"
              aria-label={tx('Close certificate modal', 'Tutup modal sertifikat')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Main Content Preview Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col items-center justify-center bg-[#070707] min-h-[340px] max-h-[68vh]">
            {certificate.fileType === 'pdf' && certificate.filePath ? (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <iframe
                  src={`${certificate.filePath}#toolbar=0&navpanes=0&scrollbar=0`}
                  title={certificate.title}
                  className="w-full h-[56vh] rounded border border-[rgba(242,242,238,0.1)] bg-white"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 w-full text-xs text-[#8a8a86]">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-blue-400" />
                    <span>OFFICIAL PDF DOCUMENT ISSUED BY {certificate.issuer.toUpperCase()}</span>
                  </div>
                  <a
                    href={certificate.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Open Raw PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : certificate.fileType === 'image' && certificate.filePath ? (
              <div className="relative w-full flex flex-col items-center justify-center">
                <div className="max-w-full max-h-[58vh] overflow-hidden rounded border border-[rgba(242,242,238,0.12)] shadow-2xl bg-[#000000]">
                  <img
                    src={certificate.filePath}
                    alt={certificate.title}
                    className="w-auto h-auto max-h-[56vh] object-contain select-none"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 w-full text-xs text-[#8a8a86]">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                    <span>OFFICIAL CERTIFICATE SCAN • ISSUED BY {certificate.issuer.toUpperCase()}</span>
                  </div>
                  <a
                    href={certificate.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Open Full Resolution</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              /* Official Digital Credential Verification Card (Fortinet FCA / FCF) */
              <div className="w-full max-w-2xl p-6 sm:p-8 bg-gradient-to-br from-[#0d111a] via-[#0a0a0a] to-[#070707] border border-blue-500/35 rounded-xl shadow-2xl space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(242,242,238,0.1)]">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-blue-400 uppercase tracking-widest font-bold mb-2">
                      <Award className="w-4 h-4" />
                      <span>DIGITAL CREDENTIAL VERIFICATION RECORD</span>
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl text-[#f2f2ee] uppercase tracking-wide">
                      {certificate.title}
                    </h2>
                    <p className="text-xs text-[#8a8a86] mt-1">{certificate.subtitle}</p>
                  </div>
                  <span className="px-3 py-1 rounded bg-blue-500/15 border border-blue-500/30 text-blue-400 text-[11px] font-bold shrink-0">
                    {certificate.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#050505] border border-[rgba(242,242,238,0.08)] rounded-lg text-xs">
                  <div>
                    <span className="text-[10px] text-[#52524e] uppercase block mb-1">CREDENTIAL ID</span>
                    <span className="text-blue-400 font-bold text-sm tracking-wider">{certificate.credentialId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52524e] uppercase block mb-1">ISSUER</span>
                    <span className="text-[#f2f2ee]">{certificate.issuer}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52524e] uppercase block mb-1">ISSUED</span>
                    <span className="text-[#f2f2ee]">{certificate.issueDate}</span>
                  </div>
                </div>

                <p className="font-sans text-sm text-[#cccccc] leading-relaxed">
                  {certificate.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded text-[11px] bg-[rgba(242,242,238,0.04)] border border-[rgba(242,242,238,0.08)] text-[#8a8a86]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Bottom Metadata & Action Bar */}
          <div className="px-6 py-4 bg-[#0c0c0c] border-t border-[rgba(242,242,238,0.1)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs select-none">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[rgba(242,242,238,0.04)] border border-[rgba(242,242,238,0.1)]">
                <span className="text-[#52524e] text-[10px] uppercase">ID:</span>
                <span className="font-bold text-[#f2f2ee] tracking-wider">{certificate.credentialId}</span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="ml-1.5 p-1 text-[#8a8a86] hover:text-[#f2f2ee] transition-colors"
                  title="Copy Credential ID"
                  aria-label="Copy Credential ID"
                >
                  {copied ? <Check className="w-3 h-3 text-blue-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-blue-400 text-[10px] tracking-widest font-bold uppercase">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_#3b82f6]" />
                <span>STATUS: {certificate.status}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-blue-500/40 bg-blue-500/10 hover:bg-blue-400 hover:text-[#050505] text-blue-300 font-bold text-xs rounded transition-colors tracking-wider"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{tx('VERIFY PORTAL', 'PORTAL VERIFIKASI')}</span>
                </a>
              )}

              {certificate.filePath && (
                <a
                  href={certificate.filePath}
                  download
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#f2f2ee] hover:bg-blue-400 text-[#050505] font-bold text-xs rounded transition-colors tracking-wider"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>DOWNLOAD OFFICIAL FILE</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
