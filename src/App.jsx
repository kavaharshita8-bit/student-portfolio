import { lazy, Suspense, useMemo, useState } from 'react';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useDevicePerformance } from './hooks/useDevicePerformance';
import { useLenisScroll } from './hooks/useLenisScroll';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { Navbar } from './components/ui/Navbar';
import { LightboxModal } from './components/ui/LightboxModal';
import { HeroSection } from './sections/HeroSection';

const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('./sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const EducationSection = lazy(() =>
  import('./sections/EducationSection').then((m) => ({ default: m.EducationSection }))
);
const InternshipSection = lazy(() =>
  import('./sections/InternshipSection').then((m) => ({ default: m.InternshipSection }))
);
const UniversityLifeSection = lazy(() =>
  import('./sections/UniversityLifeSection').then((m) => ({ default: m.UniversityLifeSection }))
);
const AchievementsSection = lazy(() =>
  import('./sections/AchievementsSection').then((m) => ({ default: m.AchievementsSection }))
);
const CertificatesSection = lazy(() =>
  import('./sections/CertificatesSection').then((m) => ({ default: m.CertificatesSection }))
);
const ProjectsSection = lazy(() =>
  import('./sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const FooterSection = lazy(() =>
  import('./sections/FooterSection').then((m) => ({ default: m.FooterSection }))
);

function SectionFallback() {
  return <div className="mx-auto my-12 h-40 max-w-6xl animate-pulse rounded-3xl bg-accent-violet/5" />;
}

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null);

  const { isLowPower, prefersReducedMotion } = useDevicePerformance();
  const sectionIds = useMemo(() => portfolioData.navLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);

  useLenisScroll(prefersReducedMotion);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-studio-bg text-studio-text">
      <div className="film-grain" aria-hidden="true" />
      {!prefersReducedMotion && <Preloader logoText={portfolioData.meta.logoText} />}
      <ScrollProgressBar />
      <CustomCursor />

      <Navbar
        logoText={portfolioData.meta.logoText}
        navLinks={portfolioData.navLinks}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          data={portfolioData.hero}
          socials={portfolioData.socials}
          isLowPower={isLowPower}
        />

        <Suspense fallback={<SectionFallback />}>
          <AboutSection data={portfolioData.about} illustration={portfolioData.hero.illustration} />
          <SkillsSection data={portfolioData.skills} />
          <EducationSection data={portfolioData.education} isLowPower={isLowPower} />
          <InternshipSection data={portfolioData.internships} isLowPower={isLowPower} />
          <UniversityLifeSection data={portfolioData.universityLife} onOpenLightbox={setLightboxItem} />
          <AchievementsSection data={portfolioData.achievements} onOpenLightbox={setLightboxItem} />
          <CertificatesSection data={portfolioData.certificates} onOpenLightbox={setLightboxItem} />
          <ProjectsSection data={portfolioData.projects} />
          <ContactSection data={portfolioData.contact} isLowPower={isLowPower} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <FooterSection
          ownerName={portfolioData.meta.ownerName}
          navLinks={portfolioData.navLinks}
          socials={portfolioData.socials}
          contactDetails={portfolioData.contact.details}
          copyright={portfolioData.meta.copyright}
        />
      </Suspense>
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
