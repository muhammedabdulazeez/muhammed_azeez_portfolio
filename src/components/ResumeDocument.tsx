import { ArrowUpRight } from 'lucide-react';
import {
  PERSONAL_INFO,
  CV_DATA,
  PROJECTS,
  CERTIFICATES,
  SKILL_GROUPS,
  TEACHING_TOPICS,
} from '../data/portfolioData';

export function ResumeDocument() {
  return (
    <article
      aria-label="Curriculum Vitae of Muhammed Abdulazeez"
      className="bg-white text-neutral-950 max-w-[820px] mx-auto px-6 py-8 sm:px-12 sm:py-12 print-only-sheet"
    >
      {/* Document Header */}
      <header className="pb-6 border-b-2 border-red-600">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
            {PERSONAL_INFO.fullName}
          </h1>
          <span className="font-mono text-xs font-medium text-neutral-600">
            {PERSONAL_INFO.availability}
          </span>
        </div>

        <p className="mt-1 text-base font-semibold text-red-600">
          {PERSONAL_INFO.role}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-700">
          <span>{PERSONAL_INFO.location}</span>
          <span aria-hidden="true">·</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-red-600 underline decoration-neutral-300 underline-offset-4"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-neutral-800">
          <a
            href={PERSONAL_INFO.githubProjects}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-red-600 underline decoration-red-600/50 underline-offset-4"
          >
            github.com/muhammedabdulazeez/projects
            <ArrowUpRight className="w-3 h-3 text-red-600 print:hidden" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-red-600 underline decoration-red-600/50 underline-offset-4"
          >
            linkedin.com/in/timi-azeez36
            <ArrowUpRight className="w-3 h-3 text-red-600 print:hidden" />
          </a>
          <a
            href={PERSONAL_INFO.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-red-600 underline decoration-red-600/50 underline-offset-4"
          >
            Credly Credentials
            <ArrowUpRight className="w-3 h-3 text-red-600 print:hidden" />
          </a>
        </div>
      </header>

      {/* 1. Executive Summary */}
      <section className="mt-6 space-y-2">
        <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
          Professional Summary
        </h2>
        <p className="text-sm text-neutral-800 leading-relaxed pt-1">
          {CV_DATA.summary}
        </p>
      </section>

      {/* 2. Technical Skills Matrix */}
      <section className="mt-6 space-y-3">
        <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
          Technical Skills & Security Capabilities
        </h2>
        <div className="grid grid-cols-1 gap-2.5 pt-1 text-sm">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="leading-snug">
              <p className="text-neutral-950">
                <span className="font-bold">{group.title}: </span>
                <span className="font-mono text-xs text-neutral-700">
                  {group.tools.join(' · ')}
                </span>
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">{group.howIUseIt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Hands-On Cloud & Security Projects */}
      <section className="mt-6 space-y-4">
        <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
          Cloud Security & Ethical Hacking Projects
        </h2>
        <div className="space-y-4 pt-1">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="pb-3.5 border-b border-neutral-200 last:border-b-0 break-inside-avoid"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-neutral-500 tabular-nums">
                  {project.categoryLabel} · {project.date}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-0.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-red-600 hover:underline break-all"
                  >
                    {project.liveUrl}
                    <ArrowUpRight className="w-3 h-3 shrink-0 print:hidden" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-red-600 hover:underline break-all"
                  >
                    {project.githubUrl}
                    <ArrowUpRight className="w-3 h-3 shrink-0 print:hidden" />
                  </a>
                )}
              </div>

              <ul className="mt-2 space-y-1 text-xs sm:text-[13px] text-neutral-700 leading-relaxed list-disc pl-4">
                <li>
                  <span className="font-semibold text-neutral-950">Risk Addressed: </span>
                  {project.problem}
                </li>
                <li>
                  <span className="font-semibold text-neutral-950">Execution: </span>
                  {project.whatIDid}
                </li>
                <li>
                  <span className="font-semibold text-neutral-950">Verified Result: </span>
                  {project.result}{' '}
                  <span className="font-mono text-[11px] text-neutral-500">
                    [{project.toolsUsed.join(', ')}]
                  </span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Verified Certifications */}
      <section className="mt-6 space-y-3 break-inside-avoid">
        <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
          Verified Certifications & Badges ({CERTIFICATES.length})
        </h2>
        <ul className="divide-y divide-neutral-100 pt-1 text-xs sm:text-[13px]">
          {CERTIFICATES.map((cert) => (
            <li
              key={cert.id}
              className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
            >
              <div>
                <span className="font-bold text-neutral-950">{cert.title}</span>
                <span className="text-neutral-600"> — {cert.issuer}</span>
                {cert.credentialId && (
                  <span className="font-mono text-[11px] text-neutral-500">
                    {' '}
                    ({cert.credentialId})
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                  {cert.date}
                </span>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] font-semibold text-red-600 hover:underline print:hidden"
                >
                  Verify ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Teaching & Write-ups + Education */}
      <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 break-inside-avoid">
        <div className="space-y-2.5">
          <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
            Teaching & Technical Writing
          </h2>
          <ul className="space-y-1 text-xs sm:text-[13px] text-neutral-700 list-disc pl-4 pt-1">
            {TEACHING_TOPICS.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <p className="text-xs font-mono text-neutral-600 pt-1">
            <a
              href={PERSONAL_INFO.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 underline decoration-neutral-300 underline-offset-4"
            >
              Medium Write-ups
            </a>{' '}
            ·{' '}
            <a
              href={PERSONAL_INFO.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 underline decoration-neutral-300 underline-offset-4"
            >
              TryHackMe Labs
            </a>
          </p>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-red-600 pb-1 border-b border-neutral-950">
            Education & Training
          </h2>
          <div className="space-y-2.5 pt-1">
            {CV_DATA.education.map((edu) => (
              <div key={edu.degree} className="text-xs sm:text-[13px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-neutral-950">{edu.degree}</span>
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                    {edu.year}
                  </span>
                </div>
                <p className="text-neutral-600">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
