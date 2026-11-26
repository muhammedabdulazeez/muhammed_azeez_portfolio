import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09090b] text-neutral-400 border-t border-neutral-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <p className="text-neutral-400">
          © {year} {PERSONAL_INFO.name} · Cloud Security Analyst & Ethical Hacker
        </p>

        <div className="flex flex-wrap items-center gap-6">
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
          <a
            href={PERSONAL_INFO.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Credly
          </a>
          <a
            href={PERSONAL_INFO.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Medium
          </a>
        </div>
      </div>
    </footer>
  );
}
