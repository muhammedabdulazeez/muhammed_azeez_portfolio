import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Globe, Maximize2 } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: { key: 'all' | Project['category']; label: string }[] = [
  { key: 'all', label: `All Projects (${PROJECTS.length})` },
  { key: 'iam', label: 'IAM & Zero-Trust' },
  { key: 'cloud', label: 'Cloud & VPC' },
  { key: 'infrastructure', label: 'Observability & Containers' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-white text-neutral-950 py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-neutral-200">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
              Live Cloud Labs & GitHub Implementations
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              style={{ textWrap: 'balance' }}
            >
              Security Case Studies & Cloud Builds
            </h2>
            <p className="mt-2 text-base text-neutral-600">
              Problem, fix, verified result, and direct link for every live lab and repository.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter security projects"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 rounded-lg border border-neutral-200 self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.key)}
                  className={`min-h-10 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-200/70'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* High-Density Problem-Solving Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.map((project, index) => {
            const primaryUrl = project.liveUrl || project.githubUrl || '#projects';
            const displayUrl = project.liveUrl
              ? project.liveUrl.replace('https://', '')
              : (project.githubUrl || '').replace('https://github.com/muhammedabdulazeez/', '');
            const displayIndex = String(index + 1).padStart(2, '0');

            return (
              <Reveal
                key={project.id}
                delayMs={(index % 3) * 70}
                className="flex"
              >
                <article className="w-full bg-white border border-neutral-200 hover:border-neutral-950 rounded-xl overflow-hidden flex flex-col justify-between transition-[border-color,transform] duration-200 hover:-translate-y-0.5">
                  <div>
                    {project.thumbnail ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group relative block w-full h-44 overflow-hidden bg-neutral-900 border-b border-neutral-200 text-left focus-visible:outline-2 focus-visible:outline-red-600"
                      >
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} verification screenshot`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-xs font-medium group-hover:bg-red-600 transition-colors">
                          <Maximize2 className="w-3 h-3" /> Screenshots
                        </span>
                      </button>
                    ) : (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col justify-between w-full h-44 p-5 bg-[#09090b] text-white border-b border-neutral-800 hover:bg-neutral-900 transition-colors"
                      >
                        <div className="flex items-center justify-between text-xs font-mono text-red-500">
                          <span className="inline-flex items-center gap-2 font-semibold">
                            {project.liveUrl ? (
                              <>
                                <Globe className="w-4 h-4" />
                                Live Interactive Lab
                              </>
                            ) : (
                              <>
                                <FolderGit2 className="w-4 h-4" />
                                GitHub Lab
                              </>
                            )}
                          </span>
                          <ArrowUpRight className="w-4 h-4 group-hover:text-white transition-colors" />
                        </div>
                        <p className="font-mono text-xs sm:text-sm text-neutral-100 break-all leading-snug">
                          {displayUrl}
                        </p>
                        <span className="text-xs font-medium text-neutral-400 group-hover:text-white transition-colors">
                          {project.liveUrl
                            ? 'Click to launch interactive lab & simulator →'
                            : 'Click to inspect source & CLI steps →'}
                        </span>
                      </a>
                    )}

                    <div className="p-5 space-y-3.5">
                      <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 tabular-nums">
                        <span className="text-red-600 font-bold">{displayIndex}.</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.date}</span>
                      </div>

                      <h3 className="text-lg font-bold text-neutral-950 leading-snug">
                        {project.title}
                      </h3>

                      <dl className="space-y-2 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-red-600">Problem: </dt>
                          <dd className="inline text-neutral-700">{project.problem}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-neutral-950">Fix: </dt>
                          <dd className="inline text-neutral-700">{project.whatIDid}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-red-600">Result: </dt>
                          <dd className="inline text-neutral-950 font-medium">{project.result}</dd>
                        </div>
                      </dl>

                      <p className="pt-1 font-mono text-[11px] text-neutral-500 leading-relaxed">
                        {project.toolsUsed.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-neutral-50 border-t border-neutral-200 flex items-center gap-2">
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 bg-red-600 hover:bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      {project.liveUrl ? 'Open Live Lab' : 'Open GitHub Repo'}
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                    {project.liveUrl && project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 min-h-11 px-3 py-2 border border-neutral-300 bg-white hover:border-neutral-950 text-neutral-900 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        GitHub
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center justify-center min-h-11 px-3.5 py-2 border border-neutral-300 bg-white hover:border-neutral-950 text-neutral-900 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Details
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
