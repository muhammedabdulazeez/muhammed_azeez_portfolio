import { useEffect } from 'react';
import { X, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenImageLightbox: (imageSrc: string, altText: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onOpenImageLightbox,
}: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-neutral-950 rounded-xl border border-neutral-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white border-b border-neutral-200">
          <div>
            <p className="font-mono text-xs font-semibold text-red-600">
              {project.categoryLabel} · {project.date}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-neutral-950"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study dialog"
            className="inline-flex items-center justify-center min-w-10 min-h-10 rounded-md border border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-neutral-200">
            <div>
              <h3 className="font-mono text-xs font-semibold text-red-600 mb-2">
                Problem
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs font-semibold text-neutral-950 mb-2">
                What I Built & Configured
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                {project.whatIDid}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs font-semibold text-red-600 mb-2">
                Verified Result
              </h3>
              <p className="text-sm text-neutral-950 font-medium leading-relaxed">
                {project.result}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-neutral-500 mb-2">
              Tools & Technologies
            </h3>
            <p className="text-sm font-mono text-neutral-900">
              {project.toolsUsed.join(' · ')}
            </p>
          </div>

          {project.images.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold text-neutral-500">
                Verification Screenshots (Click to enlarge)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() =>
                      onOpenImageLightbox(
                        img,
                        `${project.title} — Screenshot ${i + 1}`
                      )
                    }
                    className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 text-left"
                  >
                    <img
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-video object-cover"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-black/80 text-white text-xs font-medium">
                      <Maximize2 className="w-3 h-3" /> Enlarge
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-red-600 hover:bg-neutral-950 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Open Live Interactive Lab
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    project.liveUrl
                      ? 'border border-neutral-300 hover:border-neutral-950 text-neutral-950 bg-white'
                      : 'bg-red-600 hover:bg-neutral-950 text-white'
                  }`}
                >
                  Open Full Repository on GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
