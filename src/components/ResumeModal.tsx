import { useEffect } from 'react';
import { X, Printer, ArrowUpRight } from 'lucide-react';
import {
  PERSONAL_INFO,
  CV_DATA,
  PROJECTS,
  CERTIFICATES,
  TEACHING_TOPICS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-neutral-950 rounded-xl border border-neutral-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Sticky Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-neutral-200 print:hidden">
          <span className="font-mono text-xs font-semibold text-red-600">
            Curriculum Vitae
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 bg-neutral-950 hover:bg-red-600 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center min-w-10 min-h-10 rounded-md border border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div className="p-6 sm:p-10 space-y-8">
          <header className="pb-6 border-b border-neutral-200">
            <h2
              id="resume-modal-title"
              className="font-display text-3xl font-extrabold text-neutral-950 tracking-tight"
            >
              {PERSONAL_INFO.fullName}
            </h2>
            <p className="mt-1 text-base font-semibold text-red-600">
              {PERSONAL_INFO.role}
            </p>
            <p className="mt-2 font-mono text-xs text-neutral-600">
              {PERSONAL_INFO.location} · {PERSONAL_INFO.availability}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-mono text-neutral-700">
              <a
                href={PERSONAL_INFO.githubProjects}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-red-600 underline-offset-4 hover:text-red-600"
              >
                GitHub Projects <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-red-600 underline-offset-4 hover:text-red-600"
              >
                LinkedIn <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PERSONAL_INFO.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-red-600 underline-offset-4 hover:text-red-600"
              >
                Credly Verified Badges <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </header>

          <section className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-red-600">
              Summary
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {CV_DATA.summary}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs font-semibold text-red-600">
              Core Security Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-neutral-800">
              {CV_DATA.coreCompetencies.map((comp) => (
                <div key={comp} className="flex items-baseline gap-2">
                  <span className="text-red-600 font-bold">·</span>
                  <span>{comp}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="font-mono text-xs font-semibold text-red-600">
              Verified Security Projects ({PROJECTS.length})
            </h3>
            <div className="divide-y divide-neutral-200 border-t border-neutral-200">
              {PROJECTS.map((project) => (
                <div key={project.id} className="py-3.5 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-neutral-950">
                      {project.title}
                    </h4>
                    <span className="font-mono text-xs text-neutral-500">
                      {project.date}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-700">{project.whatIDid}</p>
                  <p className="text-xs font-medium text-neutral-950">
                    Result: {project.result}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs font-semibold text-red-600">
              Verified Certifications ({CERTIFICATES.length})
            </h3>
            <ul className="space-y-2 text-sm text-neutral-800">
              {CERTIFICATES.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-100 pb-2"
                >
                  <span>
                    <strong className="text-neutral-950">{cert.title}</strong> —{' '}
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-xs text-neutral-500">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold text-red-600">
                Education & Specialized Training
              </h3>
              {CV_DATA.education.map((edu) => (
                <div key={edu.degree} className="text-sm">
                  <p className="font-semibold text-neutral-950">{edu.degree}</p>
                  <p className="text-neutral-600">
                    {edu.institution} · {edu.year}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold text-red-600">
                Cybersecurity Teaching Topics
              </h3>
              <ul className="space-y-1 text-sm text-neutral-700">
                {TEACHING_TOPICS.map((topic) => (
                  <li key={topic}>· {topic}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
