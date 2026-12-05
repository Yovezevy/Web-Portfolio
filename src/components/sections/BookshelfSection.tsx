import React, { useState } from 'react';
import { BookOpen, ArrowUpRight, Layers } from 'lucide-react';
import { booksData } from '../../data/books';
import type { TechnicalBook } from '../../data/books';
import { useLanguage } from '../../context/LanguageContext';
import { MaskedHeading } from '../ui/MaskedHeading';
import { BookPreviewModal } from '../ui/BookPreviewModal';

export const BookshelfSection: React.FC = () => {
  const { t, tx } = useLanguage();
  const [selectedBook, setSelectedBook] = useState<TechnicalBook | null>(null);

  const totalPages = booksData.reduce((sum, b) => sum + b.pages, 0);

  return (
    <section
      id="bookshelf"
      className="relative py-24 px-6 md:px-12 bg-[#050505] border-b border-[rgba(242,242,238,0.1)] font-mono select-none bg-dots"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-blue-400 mb-3">
              <BookOpen className="w-4 h-4" />
              <span>{t('booksTag')}</span>
            </div>
            <MaskedHeading
              as="h2"
              className="font-display font-light text-5xl md:text-7xl uppercase text-[#f2f2ee] tracking-tight block"
            >
              {t('booksTitle1')}
            </MaskedHeading>
            <div className="font-display font-extrabold text-5xl md:text-7xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#f2f2ee] via-blue-300 to-[#8a8a86] tracking-tight">
              {t('booksTitle2')}
            </div>
          </div>

          <div className="max-w-md space-y-3">
            <p className="font-sans text-sm text-[#8a8a86] leading-relaxed">
              {t('booksDesc')}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-xs text-blue-400 font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>
                {booksData.length} {tx('BOOKS', 'BUKU')} · {totalPages} {tx('PAGES AUTHORED', 'HALAMAN DITULIS')}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 3D-Styled Bookshelf Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {booksData.map((book, idx) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              data-cursor="READ TOC"
              className={`group text-left relative rounded-lg border border-[rgba(242,242,238,0.12)] hover:border-blue-400/70 bg-gradient-to-b ${book.accentGradient} p-6 flex flex-col justify-between min-h-[340px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_-15px_rgba(59,130,246,0.35)] overflow-hidden cursor-pointer`}
            >
              {/* Book Spine Left Accent */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-blue-500/60 group-hover:bg-blue-400 transition-colors"
              />

              <div>
                {/* Vendor & Page Count */}
                <div className="flex items-center justify-between text-[10px] text-[#8a8a86] uppercase mb-5 pl-1">
                  <span className="text-blue-400 font-bold">VOL. 0{idx + 1}</span>
                  <span className="px-2 py-0.5 bg-[#050505]/70 border border-[rgba(242,242,238,0.12)] rounded text-[#f2f2ee]">
                    {book.pages}P
                  </span>
                </div>

                <span className="inline-block text-[10px] text-[#8a8a86] uppercase tracking-wider mb-2 pl-1">
                  {book.vendor}
                </span>

                <h3 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] group-hover:text-blue-300 transition-colors tracking-wide leading-tight mb-3 pl-1">
                  {book.title}
                </h3>

                <p className="font-sans text-xs text-[#8a8a86] leading-relaxed line-clamp-3 pl-1">
                  {tx(book.summaryEn, book.summaryId)}
                </p>
              </div>

              {/* Bottom Metadata */}
              <div className="pt-4 mt-6 border-t border-[rgba(242,242,238,0.1)] flex items-center justify-between text-[11px] pl-1">
                <span className="text-[#52524e]">{book.date}</span>
                <span className="flex items-center gap-1 text-blue-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                  <span>{tx('CHAPTERS', 'DAFTAR ISI')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native Accessible Book Modal */}
      <BookPreviewModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </section>
  );
};
