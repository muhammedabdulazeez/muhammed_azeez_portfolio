import {
  PERSONAL_INFO,
  CV_DATA,
  PROJECTS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

export function ResumeDocument() {
  return (
    <article
      aria-label="Curriculum Vitae of Muhammed Abdulazeez"
      className="bg-white text-neutral-900 max-w-[820px] mx-auto px-6 py-8 sm:px-12 sm:py-11 print-only-sheet leading-[1.42]"
    >
      {/* Document Header — Exact PDF Template Style */}
      <header className="pb-4">
        <h1 className="text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#1e3a5f] uppercase leading-tight">
          {PERSONAL_INFO.name}
        </h1>
        <p className="mt-1 text-sm font-bold text-neutral-900">
          {CV_DATA.roleLine}
        </p>
        <p className="mt-0.5 text-[13px] text-neutral-700">
          {CV_DATA.locationLine}
        </p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-neutral-800">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#1e3a5f] underline decoration-neutral-300 underline-offset-2"
          >
            {PERSONAL_INFO.email}
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1e3a5f] underline decoration-neutral-300 underline-offset-2"
          >
            linkedin.com/in/timi-azeez36
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={PERSONAL_INFO.githubProjects}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1e3a5f] underline decoration-neutral-300 underline-offset-2"
          >
            github.com/muhammedabdulazeez
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={PERSONAL_INFO.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1e3a5f] underline decoration-neutral-300 underline-offset-2"
          >
            Credly Verified
          </a>
        </div>
      </header>

      {/* 1. PROFESSIONAL SUMMARY */}
      <section className="mt-4">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Professional Summary
        </h2>
        <p className="mt-2.5 text-[13px] text-neutral-800 leading-[1.48]">
          {CV_DATA.summary}
        </p>
      </section>

      {/* 2. CERTIFICATIONS & TRAINING (COMPLETED) */}
      <section className="mt-5">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Certifications &amp; Training (Completed)
        </h2>
        <ul className="mt-2.5 space-y-1 text-[13px] text-neutral-800 list-disc pl-5">
          {CV_DATA.certificationsList.map((certLine) => {
            const parts = certLine.split(' — ');
            if (parts.length > 1) {
              return (
                <li key={certLine}>
                  <strong className="font-semibold text-neutral-950">{parts[0]}</strong>
                  {' — '}
                  {parts.slice(1).join(' — ')}
                </li>
              );
            }
            return <li key={certLine}>{certLine}</li>;
          })}
        </ul>
      </section>

      {/* 3. TECHNICAL SKILLS */}
      <section className="mt-5">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Technical Skills
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-[13px] text-neutral-800 list-disc pl-5">
          {CV_DATA.technicalSkillsList.map((skill) => (
            <li key={skill.label}>
              <strong className="font-semibold text-neutral-950">{skill.label}:</strong>{' '}
              {skill.detail}
            </li>
          ))}
        </ul>
      </section>

      {/* 4. PROFESSIONAL EXPERIENCE */}
      <section className="mt-5">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Professional Experience
        </h2>
        <div className="mt-2.5 space-y-4">
          {WORK_EXPERIENCE.map((exp) => (
            <div key={exp.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[13.5px] font-bold text-neutral-950">
                  {exp.role} — {exp.organization}, {exp.location}
                </h3>
                <span className="text-[13px] italic text-neutral-800 tabular-nums">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-1 space-y-1 text-[13px] text-neutral-800 list-disc pl-5">
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SELECTED SECURITY PROJECTS */}
      <section className="mt-5">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Selected Security Projects
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-[13px] text-neutral-800 list-disc pl-5">
          {PROJECTS.map((project) => {
            const url = project.liveUrl || project.githubUrl;
            return (
              <li key={project.id} className="break-inside-avoid">
                <strong className="font-semibold text-neutral-950">
                  {project.title}:
                </strong>{' '}
                {project.whatIDid} {project.result}
                {url && (
                  <>
                    {' '}
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1e3a5f] underline decoration-[#1e3a5f]/40 underline-offset-2 break-all"
                    >
                      ({url})
                    </a>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. EDUCATION & PROFESSIONAL TRAINING */}
      <section className="mt-5 break-inside-avoid">
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-[#1e3a5f] pb-1 border-b-[1.5px] border-[#1e3a5f]">
          Education &amp; Professional Training
        </h2>
        <div className="mt-2.5 space-y-2.5">
          {CV_DATA.education.map((edu) => (
            <div key={edu.degree}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[13.5px] font-bold text-neutral-950">
                  {edu.degree}
                </span>
                <span className="text-[13px] italic text-neutral-800 tabular-nums">
                  {edu.year}
                </span>
              </div>
              <ul className="mt-0.5 text-[13px] text-neutral-800 list-disc pl-5">
                <li>{edu.institution}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
