import { WORK_EXPERIENCE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-neutral-100 text-neutral-950 border-t border-neutral-200 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl pb-8 border-b border-neutral-300">
          <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
            Career & Field Experience
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            style={{ textWrap: 'balance' }}
          >
            Professional Work History
          </h2>
          <p className="mt-2 text-base text-neutral-600">
            Real-world penetration testing assessments and hands-on cybersecurity instruction.
          </p>
        </Reveal>

        <div className="divide-y divide-neutral-300">
          {WORK_EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 90}>
              <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left Column: Timeline, Role & Organization */}
                <div className="lg:col-span-5 space-y-2">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-red-600 font-semibold tabular-nums">
                    <span>0{idx + 1}.</span>
                    <span>{item.period}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-neutral-950 tracking-tight">
                    {item.role}
                  </h3>

                  <p className="text-sm font-semibold text-neutral-800">
                    {item.organization} · {item.location}
                  </p>

                  <p className="font-mono text-xs text-neutral-500">
                    {item.type}
                  </p>
                </div>

                {/* Right Column: Verified Responsibilities & Impact */}
                <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-xl p-6 sm:p-7">
                  <ul className="space-y-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-xs bg-red-600 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
