import React, { useState } from 'react';
import { Trophy, Shield, Network, Cloud } from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import { useLanguage } from '../../context/LanguageContext';
import { MaskedHeading } from '../ui/MaskedHeading';

type AchievementFilter = 'ALL' | 'Cybersecurity' | 'Networking' | 'Cloud';

export const AchievementsSection: React.FC = () => {
  const { t, tx } = useLanguage();
  const [filter, setFilter] = useState<AchievementFilter>('ALL');

  const filters: AchievementFilter[] = ['ALL', 'Cybersecurity', 'Networking', 'Cloud'];
  const visibleItems =
    filter === 'ALL'
      ? achievementsData
      : achievementsData.filter((a) => a.category === filter);

  const getCategoryIcon = (category: 'Cybersecurity' | 'Networking' | 'Cloud') => {
    switch (category) {
      case 'Cybersecurity':
        return Shield;
      case 'Cloud':
        return Cloud;
      default:
        return Network;
    }
  };

  return (
    <section
      id="achievements"
      className="relative py-24 px-6 md:px-12 bg-[#070707] border-b border-[rgba(242,242,238,0.1)] font-mono select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-blue-400 mb-3">
              <Trophy className="w-4 h-4" />
              <span>{t('achTag')}</span>
            </div>
            <MaskedHeading
              as="h2"
              className="font-display font-light text-5xl md:text-7xl uppercase text-[#f2f2ee] tracking-tight block"
            >
              {t('achTitle1')}
            </MaskedHeading>
            <div className="font-display font-extrabold text-5xl md:text-7xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#f2f2ee] via-blue-300 to-[#8a8a86] tracking-tight">
              {t('achTitle2')}
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="font-sans text-sm text-[#8a8a86] max-w-md lg:text-right">
              {t('achDesc')}
            </p>
            <div className="flex flex-wrap gap-2">
              {filters.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider border transition-colors ${
                    filter === cat
                      ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                      : 'bg-[#0a0a0a] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Podium / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <div
                key={item.id}
                className="p-7 bg-[#0a0a0a] border border-[rgba(242,242,238,0.1)] hover:border-blue-400/50 rounded-lg flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-2.5 py-1 rounded bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-wider">
                      {item.rank}
                    </span>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#8a8a86]">
                      <Icon className="w-3.5 h-3.5 text-blue-400" />
                      <span>{item.year}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] group-hover:text-blue-300 transition-colors leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-blue-400/90 uppercase tracking-wider mb-4">
                    {item.organizer}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-[#8a8a86] leading-relaxed">
                    {tx(item.descriptionEn, item.descriptionId)}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[rgba(242,242,238,0.06)] flex items-center justify-between text-[11px]">
                  <span className="text-[#52524e] uppercase">{item.category}</span>
                  <span className="text-blue-400 font-bold">{item.highlightMetric}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
