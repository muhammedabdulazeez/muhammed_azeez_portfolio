import { ArrowRight, ArrowUpRight, FileDown } from 'lucide-react';
import {
  PROJECTS,
  WORK_EXPERIENCE,
  CERTIFICATES,
  PageId,
} from '../data/portfolioData';
import { downloadResumeWordDoc } from '../utils/resumeExport';
import { Reveal } from './Reveal';

interface HomeHighlightsSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HomeHighlightsSection({ onNavigate }: HomeHighlightsSectionProps) {
  const latestProjects = PROJECTS.slice(0, 3);

  return (
    <>
      {/* Featured Live Builds Preview */}
      <section className="bg-white text-neutral-950 py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-neutral-200">
            <div>
              <p className="text-xs font-semibold text-red-600 tracking-wide">
                Recent Cloud Security Builds
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
                Featured Interactive Labs
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 min-h-10 px-4 py-2 bg-neutral-950 hover:bg-red-600 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View All {PROJECTS.length} Projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70} className="flex">
                <article className="w-full border border-neutral-200 hover:border-neutral-950 rounded-xl p-6 flex flex-col justify-between transition-[border-color,transform] duration-200 hover:-translate-y-0.5 bg-white">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-red-600 tabular-nums">
                      0{idx + 1}. · {project.categoryLabel}
                    </p>
                    <h3 className="text-lg font-bold text-neutral-950 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.result}
                    </p>
                    <p className="text-xs font-medium text-neutral-500">
                      {project.toolsUsed.slice(0, 4).join(' · ')}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <a
                      href={project.liveUrl || project.githubUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-neutral-950 transition-colors"
                    >
                      Open Live Lab
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="text-xs font-semibold text-neutral-600 hover:text-neutral-950"
                    >
                      More →
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience, Credentials & CV Directory Band */}
      <section className="bg-neutral-100 text-neutral-950 border-t border-neutral-200 py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-7 bg-white border border-neutral-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-red-600">
                  Work History
                </p>
                <h2 className="mt-1 text-2xl font-bold text-neutral-950">
                  Experience Snapshot
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="text-sm font-semibold text-red-600 hover:text-neutral-950 whitespace-nowrap"
              >
                Full History →
              </button>
            </div>

            <div className="divide-y divide-neutral-200">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="py-4 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-neutral-950">
                      {exp.role} — {exp.organization}
                    </h3>
                    <span className="text-xs font-medium text-neutral-500 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {exp.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-5 bg-[#09090b] text-white rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-red-500">
                Explore Further
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">
                Credentials, Tools & CV
              </h2>
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Inspect all {CERTIFICATES.length} verified credentials, review technical workflows, or download the latest PDF-template CV.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('credentials')}
                className="w-full flex items-center justify-between min-h-11 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-md text-sm font-semibold text-white transition-colors"
              >
                <span>Verified Credentials ({CERTIFICATES.length})</span>
                <ArrowRight className="w-4 h-4 text-red-500" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="w-full flex items-center justify-between min-h-11 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-md text-sm font-semibold text-white transition-colors"
              >
                <span>Tools, Skills & Approach</span>
                <ArrowRight className="w-4 h-4 text-red-500" />
              </button>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('resume')}
                  className="flex items-center justify-center min-h-11 px-3 py-2 bg-white hover:bg-neutral-200 text-neutral-950 text-xs sm:text-sm font-bold rounded-md transition-colors"
                >
                  Open CV Page
                </button>
                <button
                  type="button"
                  onClick={downloadResumeWordDoc}
                  className="flex items-center justify-center gap-1.5 min-h-11 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold rounded-md transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  Download CV
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
