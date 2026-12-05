import React, { useState, useId } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  Clock,
  Search,
  Copy,
  Check,
  Terminal,
} from 'lucide-react';
import { notesData } from '../data/notes';
import type { EngineeringNote } from '../data/notes';
import { useLanguage } from '../context/LanguageContext';
import { KineticText } from '../components/ui/KineticText';

type NoteFilter = 'ALL' | EngineeringNote['category'];

export const NotesPage: React.FC = () => {
  const { tx } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<NoteFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNote, setSelectedNote] = useState<EngineeringNote>(notesData[0]);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const searchId = useId();

  const categories: NoteFilter[] = [
    'ALL',
    'CTF Writeup',
    'Routing & BGP',
    'Security & SIEM',
    'Cloud',
  ];

  const filteredNotes = notesData.filter((note) => {
    const matchesCategory = activeCategory === 'ALL' || note.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      note.titleEn.toLowerCase().includes(q) ||
      note.titleId.toLowerCase().includes(q) ||
      note.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 1800);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-[#050505] text-[#f2f2ee]">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#8a8a86] hover:text-[#f2f2ee] mb-8 transition-colors uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tx('RETURN TO OVERVIEW', 'KEMBALI KE BERANDA')}</span>
        </Link>

        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-blue-400 mb-3">
            <FileText className="w-4 h-4" />
            <span>04 // {tx('ENGINEERING NOTES & CTF WRITEUPS', 'CATATAN ENGINEERING & WRITEUP CTF')}</span>
          </div>
          <h1 className="font-display font-light text-5xl sm:text-6xl md:text-8xl uppercase text-[#f2f2ee] tracking-tight leading-[0.9]">
            <KineticText>{tx('RFC FIELD NOTES', 'CATATAN LAPANGAN')}</KineticText>{' '}
            <KineticText
              delay={0.12}
              className="font-extrabold"
              wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-[#f2f2ee]"
            >
              &amp; WRITEUPS
            </KineticText>
          </h1>
          <p className="mt-4 font-sans text-base text-[#8a8a86] max-w-2xl leading-relaxed">
            {tx(
              'Deep-dive troubleshooting blueprints, MikroTik/Cisco IOS configurations, SIEM pipelines, and Compfest CTF forensic methodologies.',
              'Dokumentasi pemecahan masalah nyata, konfigurasi MikroTik/Cisco IOS, alur deteksi SIEM, dan metodologi forensik Compfest CTF.'
            )}
          </p>
        </div>

        {/* Search Landmark for Filtering & Querying Notes */}
        <search className="mb-10 p-5 bg-[#0a0a0a] border border-[rgba(242,242,238,0.1)] rounded-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-mono">
          <div className="relative flex-1 max-w-md">
            <label htmlFor={searchId} className="visually-hidden">
              {tx('Search engineering notes', 'Cari catatan teknis')}
            </label>
            <Search className="w-4 h-4 text-[#8a8a86] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={searchId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tx('Search BGP, MikroTik, Wazuh, CTF...', 'Cari BGP, MikroTik, Wazuh, CTF...')}
              className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded pl-10 pr-4 py-2.5 text-xs text-[#f2f2ee] outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider border transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                    : 'bg-[#111111] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </search>

        {/* Master-Detail Reader Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Article Index */}
          <div className="lg:col-span-5 space-y-4">
            {filteredNotes.length === 0 ? (
              <div className="p-8 bg-[#0a0a0a] border border-[rgba(242,242,238,0.1)] rounded-lg text-center font-mono text-xs text-[#8a8a86]">
                {tx('No matching notes found.', 'Tidak ada catatan yang cocok.')}
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isActive = selectedNote.id === note.id;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setSelectedNote(note)}
                    className={`w-full text-left p-6 rounded-lg border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#111111] border-blue-400 shadow-lg'
                        : 'bg-[#0a0a0a] border-[rgba(242,242,238,0.08)] hover:border-[rgba(242,242,238,0.25)]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                      <span className="text-blue-400 font-bold uppercase">{note.category}</span>
                      <span className="flex items-center gap-1 text-[#8a8a86]">
                        <Clock className="w-3 h-3" />
                        {note.readTime}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl text-[#f2f2ee] tracking-wide mb-2 leading-tight">
                      {tx(note.titleEn, note.titleId)}
                    </h2>
                    <p className="font-sans text-xs text-[#8a8a86] leading-relaxed mb-4 line-clamp-2">
                      {tx(note.summaryEn, note.summaryId)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[rgba(242,242,238,0.04)] text-[#8a8a86] border border-[rgba(242,242,238,0.06)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Active RFC Reader Panel */}
          <article className="lg:col-span-7 p-6 md:p-10 bg-[#0a0a0a] border border-[rgba(242,242,238,0.12)] rounded-lg lg:sticky lg:top-28">
            <div className="pb-6 border-b border-[rgba(242,242,238,0.08)] mb-6 font-mono">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-400 mb-3">
                <span className="font-bold uppercase">{selectedNote.category}</span>
                <span className="text-[#8a8a86]">
                  {selectedNote.date} · {selectedNote.readTime}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-[#f2f2ee] tracking-wide leading-tight mb-3">
                {tx(selectedNote.titleEn, selectedNote.titleId)}
              </h2>
              <p className="font-sans text-sm text-[#8a8a86] leading-relaxed">
                {tx(selectedNote.summaryEn, selectedNote.summaryId)}
              </p>
            </div>

            <div className="space-y-8">
              {selectedNote.sections.map((sec, idx) => (
                <section key={sec.heading}>
                  <h3 className="font-mono text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">
                    {sec.heading}
                  </h3>
                  <p className="font-sans text-sm text-[#cccccc] leading-relaxed mb-4">
                    {tx(sec.bodyEn, sec.bodyId)}
                  </p>
                  {sec.codeBlock && (
                    <div className="bg-[#050505] border border-[rgba(242,242,238,0.12)] rounded-lg overflow-hidden font-mono">
                      <div className="px-4 py-2 bg-[#111111] border-b border-[rgba(242,242,238,0.08)] flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1.5 text-blue-400">
                          <Terminal className="w-3.5 h-3.5" />
                          {sec.codeBlock.language}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(sec.codeBlock!.code, idx)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[rgba(242,242,238,0.14)] text-[#8a8a86] hover:text-[#f2f2ee] hover:border-blue-400 transition-colors"
                        >
                          {copiedCodeIndex === idx ? (
                            <>
                              <Check className="w-3 h-3 text-blue-400" />
                              <span>COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>COPY</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-xs text-blue-300 leading-relaxed">
                        <code>{sec.codeBlock.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
