import { useState, useEffect } from 'react';
import { ArrowLeft, Printer, FileDown, Copy, Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeHighlightsSection } from './components/HomeHighlightsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ResumeDocument } from './components/ResumeDocument';
import { LightboxModal } from './components/LightboxModal';
import { Project, Certificate, PageId } from './data/portfolioData';
import {
  buildResumePlainText,
  downloadResumeWordDoc,
  downloadResumeTextFile,
} from './utils/resumeExport';

const VALID_PAGES: PageId[] = [
  'home',
  'projects',
  'credentials',
  'tools',
  'experience',
  'contact',
  'resume',
];

function getInitialPageFromUrl(): PageId {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const page = params.get('page') as PageId | null;

  if (view === 'resume' || window.location.hash === '#resume') {
    return 'resume';
  }
  if (page && VALID_PAGES.includes(page)) {
    return page;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPageFromUrl);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      setActivePage(getInitialPageFromUrl());
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateTo = (page: PageId) => {
    setIsResumeOpen(false);
    setActivePage(page);
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    url.hash = '';
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildResumePlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      downloadResumeTextFile();
    }
  };

  const handleSelectCertificate = (cert: Certificate) => {
    setLightboxImage({
      src: cert.image,
      alt: `${cert.title} — ${cert.issuer}`,
    });
  };

  const handleOpenImageLightbox = (imageSrc: string, altText: string) => {
    setLightboxImage({
      src: imageSrc,
      alt: altText,
    });
  };

  if (activePage === 'resume') {
    return (
      <div className="min-h-screen bg-neutral-100 text-neutral-950 selection:bg-red-600 selection:text-white print:bg-white">
        <header className="no-print sticky top-0 z-40 bg-white border-b border-neutral-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 min-h-10 px-3 py-2 text-sm font-semibold text-neutral-950 hover:text-red-600 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={downloadResumeWordDoc}
                className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 bg-[#1e3a5f] hover:bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4" />
                Download CV (.doc)
              </button>

              <button
                type="button"
                onClick={downloadResumeTextFile}
                className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4" />
                ATS Text (.txt)
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-red-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Text
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 bg-red-600 hover:bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </header>

        <main className="py-6 sm:py-10 px-3 sm:px-6 print:p-0">
          <div className="max-w-[820px] mx-auto shadow-md border border-neutral-200 print:border-0 print:shadow-none">
            <ResumeDocument />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-950 selection:bg-red-600 selection:text-white">
      <div className={`flex-1 flex flex-col ${isResumeOpen ? 'no-print' : ''}`}>
        <Navbar
          activePage={activePage}
          onNavigate={navigateTo}
          onOpenResume={() => setIsResumeOpen(true)}
          onSelectProject={setSelectedProject}
          onSelectCertificate={handleSelectCertificate}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <>
              <HeroSection
                onOpenResume={() => setIsResumeOpen(true)}
                onNavigate={navigateTo}
              />
              <HomeHighlightsSection onNavigate={navigateTo} />
            </>
          )}

          {activePage === 'projects' && (
            <ProjectsSection onSelectProject={setSelectedProject} />
          )}

          {activePage === 'credentials' && (
            <CertificatesSection onSelectCertificate={handleSelectCertificate} />
          )}

          {activePage === 'tools' && (
            <>
              <SkillsSection />
              <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            </>
          )}

          {activePage === 'experience' && (
            <>
              <ExperienceSection />
              <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            </>
          )}

          {activePage === 'contact' && <ContactSection />}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenImageLightbox={handleOpenImageLightbox}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onSwitchToStandalone={() => navigateTo('resume')}
      />

      <LightboxModal
        imageSrc={lightboxImage?.src || null}
        altText={lightboxImage?.alt || ''}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
