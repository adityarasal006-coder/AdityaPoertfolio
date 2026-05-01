import React from 'react';
import PageLoader from './components/PageLoader';
import WandCursor from './components/WandCursor';
import ScrollProgress from './components/ScrollProgress';
import NavBar from '../components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import GitHubStats from './components/GitHubStats';
import ContactSection from './components/ContactSection';
import FooterSection from '../components/Footer';
import BackToTop from './components/BackToTop';
import SoundToggle from './components/SoundToggle';

export default function HomePage() {
  return (
    <>
      {/* Skip to content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2 focus:bg-gold focus:text-abyss focus:font-mono focus:text-sm"
      >
        Skip to content
      </a>

      {/* Global overlays */}
      <PageLoader />
      <WandCursor />
      <ScrollProgress />
      <SoundToggle />
      <BackToTop />

      {/* Navigation */}
      <NavBar />

      {/* Main content */}
      <main id="main-content" role="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <GitHubStats />
        <ContactSection />
      </main>

      <FooterSection />
    </>
  );
}