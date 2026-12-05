import React, { useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { MetricsBar } from '../components/sections/MetricsBar';
import { ManifestoBand } from '../components/sections/ManifestoBand';
import { AboutSection } from '../components/sections/AboutSection';
import { RadialWarpShowcase } from '../components/sections/RadialWarpShowcase';
import { HorizontalProjectsSection } from '../components/sections/HorizontalProjectsSection';
import { BookshelfSection } from '../components/sections/BookshelfSection';
import { LabSection } from '../components/sections/LabSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { JourneySection } from '../components/sections/JourneySection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { CertificatesSection } from '../components/sections/CertificatesSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { PingGuestbookSection } from '../components/sections/PingGuestbookSection';
import { ContactSection } from '../components/sections/ContactSection';
import { CertificateModal } from '../components/ui/CertificateModal';
import type { Certificate } from '../data/certificates';

interface HomePageProps {
  onOpenTerminal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenTerminal }) => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <div>
      <HeroSection onOpenTerminal={onOpenTerminal} />
      <MetricsBar />
      <ManifestoBand />
      <AboutSection />
      <RadialWarpShowcase />
      <HorizontalProjectsSection />
      <BookshelfSection />
      <LabSection onOpenTerminal={onOpenTerminal} />
      <AchievementsSection />
      <JourneySection />
      <SkillsSection />
      <CertificatesSection onSelectCertificate={(cert) => setSelectedCert(cert)} />
      <ExperienceSection />
      <PingGuestbookSection />
      <ContactSection />

      {/* Interactive Official Certificate Lightbox Modal */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </div>
  );
};
