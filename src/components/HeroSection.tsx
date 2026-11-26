import { ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO, PROBLEMS_I_SOLVE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#09090b] text-white border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
        {/* Editorial Kicker & Identity */}
        <div className="max-w-4xl">
          <p className="text-sm font-mono font-medium text-red-500 tracking-wide">
            {PERSONAL_INFO.name} · {PERSONAL_INFO.role}
          </p>

          <h1
            className="mt-4 font-display font-extrabold tracking-tight text-white leading-[1.06]"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
          >
            {PERSONAL_INFO.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {PERSONAL_INFO.bio}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Hire Me / Contact
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 bg-white text-neutral-950 hover:bg-neutral-200 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Inspect Case Studies
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 border border-neutral-700 hover:border-white text-neutral-200 hover:text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-red-500" />
              Resume / CV
            </button>

            <div className="flex items-center gap-5 sm:ml-4 text-sm font-medium text-neutral-400">
              <a
                href={PERSONAL_INFO.githubProjects}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
              </a>
              <a
                href={PERSONAL_INFO.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Credly <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
              </a>
            </div>
          </div>
        </div>

        {/* How I Solve Your Team's Security Problems Matrix */}
        <div className="mt-14 pt-10 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              How I Solve Your Security Problems
            </h2>
            <span className="text-sm text-neutral-400">
              {PERSONAL_INFO.location}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {PROBLEMS_I_SOLVE.map((item, idx) => (
              <div
                key={item.problem}
                className="pt-5 border-t border-neutral-800/90 space-y-2.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-red-500 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {item.problem}
                  </h3>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed pl-7">
                  <span className="text-white font-medium">Action: </span>
                  {item.solution}
                </p>
                <p className="text-sm text-red-400 leading-relaxed pl-7">
                  <span className="font-semibold">Outcome: </span>
                  {item.impact}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Tabular KPI Strip */}
        <div className="mt-12 pt-8 border-t border-neutral-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PERSONAL_INFO.stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-neutral-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
