import { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  Search,
  ArrowUpRight,
  ArrowRight,
  FileText,
  FileDown,
  FolderGit2,
  Award,
  Briefcase,
} from 'lucide-react';
import {
  PROJECTS,
  CERTIFICATES,
  WORK_EXPERIENCE,
  PERSONAL_INFO,
  Project,
  Certificate,
  PageId,
} from '../data/portfolioData';
import { downloadResumeWordDoc } from '../utils/resumeExport';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
  onSelectCertificate: (cert: Certificate) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'tools', label: 'Tools' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activePage,
  onNavigate,
  onOpenResume,
  onSelectProject,
  onSelectCertificate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    if (!normalizedQuery) return PROJECTS.slice(0, 4);
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        p.toolsUsed.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        p.problem.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedCerts = useMemo(() => {
    if (!normalizedQuery) return CERTIFICATES.slice(0, 4);
    return CERTIFICATES.filter(
      (c) =>
        c.title.toLowerCase().includes(normalizedQuery) ||
        c.issuer.toLowerCase().includes(normalizedQuery) ||
        c.summary.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedExperience = useMemo(() => {
    if (!normalizedQuery) return WORK_EXPERIENCE;
    return WORK_EXPERIENCE.filter(
      (exp) =>
        exp.role.toLowerCase().includes(normalizedQuery) ||
        exp.organization.toLowerCase().includes(normalizedQuery) ||
        exp.highlights.some((h) => h.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-shadow duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-neutral-200 shadow-[0_6px_24px_rgba(9,9,11,0.06)]'
            : 'bg-white border-neutral-200'
        } text-neutral-950`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean Single-Font Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
          >
            <span
              aria-hidden="true"
              className="relative inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#09090b] text-white text-xs font-extrabold tracking-tight group-hover:bg-red-600 transition-colors"
            >
              MA
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-xs bg-red-600 group-hover:bg-white transition-colors" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-neutral-950">
              muhammed<span className="text-red-600">.sec</span>
            </span>
          </button>

          {/* Zone 2: Multi-Page Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 ${
                    isActive
                      ? 'text-neutral-950 font-bold'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-red-600 transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Quick Jump Search, Resume & Primary Hire Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search projects, experience, and credentials"
              className="inline-flex items-center gap-2 min-h-10 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200/70 border border-neutral-200 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <Search className="w-3.5 h-3.5 text-red-600" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                activePage === 'resume'
                  ? 'bg-neutral-950 text-white'
                  : 'text-neutral-800 hover:text-neutral-950 border border-transparent hover:border-neutral-300'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-red-600" />
              CV / Resume
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center justify-center gap-1.5 min-h-10 px-4 sm:px-5 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-[#09090b] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Hire Me
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center min-w-11 min-h-11 text-neutral-950 border border-neutral-200 rounded-md hover:bg-neutral-100 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden bg-white border-t border-neutral-200 px-4 py-4 space-y-1 shadow-xl"
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('home');
              }}
              className={`w-full flex items-center justify-between min-h-11 px-3 text-base rounded-md transition-colors text-left ${
                activePage === 'home'
                  ? 'bg-neutral-100 font-semibold text-red-600'
                  : 'font-medium text-neutral-900 hover:bg-neutral-100'
              }`}
            >
              <span>Home</span>
              {activePage === 'home' && <span className="text-xs">Current</span>}
            </button>

            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate(link.id);
                  }}
                  className={`w-full flex items-center justify-between min-h-11 px-3 text-base rounded-md transition-colors text-left ${
                    isActive
                      ? 'bg-neutral-100 font-semibold text-red-600'
                      : 'font-medium text-neutral-900 hover:bg-neutral-100'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="text-xs">Current</span>}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-neutral-200 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-1.5 min-h-11 px-3 bg-[#09090b] text-white text-sm font-semibold rounded-md"
              >
                <FileText className="w-4 h-4" />
                View CV
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  downloadResumeWordDoc();
                }}
                className="flex items-center justify-center gap-1.5 min-h-11 px-3 border border-neutral-300 text-neutral-950 text-sm font-semibold rounded-md"
              >
                <FileDown className="w-4 h-4 text-red-600" />
                Download CV
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Quick Jump & Search Palette */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search across portfolio"
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white text-neutral-950 rounded-xl border border-neutral-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200">
              <Search className="w-4 h-4 text-red-600 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, job history, certifications, or tools..."
                className="w-full text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center justify-center min-w-8 min-h-8 rounded border border-neutral-200 text-neutral-600 hover:text-neutral-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto divide-y divide-neutral-100">
              <div className="p-3 bg-neutral-50 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    onNavigate('resume');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#09090b] hover:bg-red-600 text-white text-xs font-semibold rounded transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  CV Page
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    downloadResumeWordDoc();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-semibold rounded transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 text-red-600" />
                  Download CV (.doc)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    onNavigate('experience');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-semibold rounded transition-colors"
                >
                  Job History
                </button>
                <a
                  href={PERSONAL_INFO.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-semibold rounded transition-colors"
                >
                  Credly Profile
                  <ArrowUpRight className="w-3 h-3 text-red-600" />
                </a>
              </div>

              {matchedExperience.length > 0 && (
                <div className="p-3 space-y-1">
                  <p className="px-2 py-1 text-[11px] font-bold text-red-600 uppercase tracking-wider">
                    Work Experience ({matchedExperience.length})
                  </p>
                  {matchedExperience.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onNavigate('experience');
                      }}
                      className="w-full flex items-start gap-2.5 px-2 py-2 rounded-md hover:bg-neutral-100 transition-colors text-left"
                    >
                      <Briefcase className="w-4 h-4 text-neutral-800 mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-neutral-950 truncate">
                          {exp.role} — {exp.organization}
                        </p>
                        <p className="text-xs text-neutral-500 truncate">
                          {exp.period} · {exp.location}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="p-3 space-y-1">
                <p className="px-2 py-1 text-[11px] font-bold text-red-600 uppercase tracking-wider">
                  Security Projects ({matchedProjects.length})
                </p>
                {matchedProjects.length === 0 ? (
                  <p className="px-2 py-2 text-xs text-neutral-500">
                    No matching projects.
                  </p>
                ) : (
                  matchedProjects.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between gap-3 px-2 py-2 rounded-md hover:bg-neutral-100 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onSelectProject(project);
                        }}
                        className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                      >
                        <FolderGit2 className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-neutral-950 truncate">
                            {project.title}
                          </p>
                          <p className="text-xs text-neutral-500 truncate">
                            {project.categoryLabel} · {project.toolsUsed.slice(0, 3).join(' · ')}
                          </p>
                        </div>
                      </button>
                      <a
                        href={project.liveUrl || project.githubUrl || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 rounded shrink-0"
                      >
                        {project.liveUrl ? 'Live Lab' : 'GitHub'} <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 space-y-1">
                <p className="px-2 py-1 text-[11px] font-bold text-red-600 uppercase tracking-wider">
                  Verified Credentials ({matchedCerts.length})
                </p>
                {matchedCerts.length === 0 ? (
                  <p className="px-2 py-2 text-xs text-neutral-500">
                    No matching certifications.
                  </p>
                ) : (
                  matchedCerts.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between gap-3 px-2 py-2 rounded-md hover:bg-neutral-100 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onSelectCertificate(cert);
                        }}
                        className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                      >
                        <Award className="w-4 h-4 text-neutral-700 mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-neutral-950 truncate">
                            {cert.title}
                          </p>
                          <p className="text-xs text-neutral-500 truncate">
                            {cert.issuer} · {cert.date}
                          </p>
                        </div>
                      </button>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-neutral-900 hover:text-red-600 rounded shrink-0"
                      >
                        Verify <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
