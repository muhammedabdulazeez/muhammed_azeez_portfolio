import { PERSONAL_INFO, PageId } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09090b] text-neutral-400 border-t border-neutral-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <p className="text-neutral-400">
          © {year} {PERSONAL_INFO.name} · Security Engineer &amp; Cloud Security
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-white transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="hover:text-white transition-colors"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('credentials')}
            className="hover:text-white transition-colors"
          >
            Credentials
          </button>
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="hover:text-white transition-colors"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="hover:text-white transition-colors"
          >
            CV
          </button>
          <a
            href={PERSONAL_INFO.githubProjects}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
