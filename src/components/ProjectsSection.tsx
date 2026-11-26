import { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: { key: 'all' | Project['category']; label: string }[] = [
  { key: 'all', label: 'All Case Studies (7)' },
  { key: 'iam', label: 'IAM & Zero-Trust' },
  { key: 'cloud', label: 'Cloud & VPC' },
  { key: 'infrastructure', label: 'Storage & Containers' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-white text-neutral-950 py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-neutral-200">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
              Verified GitHub Implementations
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950"
              style={{ textWrap: 'balance' }}
            >
              Security Case Studies & Cloud Builds
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Every project documents the security risk, exact engineering steps executed, verified test results, and direct repository source.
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
        </div>

        {/* Numbered Editorial Case-Study Rows */}
        <div className="divide-y divide-neutral-200">
          {filteredProjects.map((project, index) => {
            const repoPath = project.githubUrl.replace('https://github.com/', '');
            const displayIndex = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Column: Index & Media Proof / Repo Panel */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono text-neutral-500 tabular-nums">
                    <span className="text-red-600 font-bold">{displayIndex}.</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.date}</span>
                  </div>

                  {project.thumbnail ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group block w-full text-left overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 focus-visible:outline-2 focus-visible:outline-red-600"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} verification screenshot`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-4 py-2.5 flex items-center justify-between bg-white border-t border-neutral-200 text-xs font-medium text-neutral-700 group-hover:text-red-600 transition-colors">
                        <span>Inspect screenshots & breakdown</span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </button>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg bg-[#09090b] text-white p-6 border border-neutral-800 hover:border-red-600 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-red-500">
                        <span className="inline-flex items-center gap-2">
                          <FolderGit2 className="w-4 h-4" />
                          GitHub Lab Repository
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <p className="mt-4 font-mono text-sm text-neutral-200 break-all leading-relaxed">
                        {repoPath}
                      </p>
                      <p className="mt-4 text-xs text-neutral-400">
                        Includes documented configuration steps, CLI commands, and security notes.
                      </p>
                    </a>
                  )}
                </div>

                {/* Right Column: Problem / Action / Result Breakdown */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-neutral-950 tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs text-neutral-500">
                      {project.toolsUsed.join(' · ')}
                    </p>
                  </div>

                  <dl className="space-y-3 text-sm sm:text-[15px] leading-relaxed">
                    <div>
                      <dt className="inline font-semibold text-red-600">Problem: </dt>
                      <dd className="inline text-neutral-700">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-neutral-950">What I Did: </dt>
                      <dd className="inline text-neutral-700">{project.whatIDid}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-red-600">Verified Result: </dt>
                      <dd className="inline text-neutral-950 font-medium">{project.result}</dd>
                    </div>
                  </dl>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 bg-neutral-950 hover:bg-red-600 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Open GitHub Repo
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center justify-center min-h-10 px-4 py-2 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      View Case Study
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
