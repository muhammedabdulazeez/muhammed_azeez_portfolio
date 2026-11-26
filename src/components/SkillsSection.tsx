import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section id="tools" className="bg-[#09090b] text-white py-16 lg:py-24 border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl pb-8 border-b border-neutral-800">
          <p className="font-mono text-xs font-semibold text-red-500 tracking-wide">
            Tools & Security Workflow
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            How Each Tool Is Applied in Practice
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Core tools mapped directly to security workflows.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.id}
              delayMs={(idx % 2) * 80}
              className="pt-6 border-t border-neutral-800 space-y-3"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-red-500 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="text-xl font-bold text-white">
                  {group.title}
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
                {group.howIUseIt}
              </p>

              <p className="pt-1 font-mono text-xs text-red-400 leading-relaxed">
                {group.tools.join(' · ')}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
