import { useState } from 'react';
import { ArrowRight, FileText, ExternalLink, Github, Linkedin, Shield } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [showWorkstation, setShowWorkstation] = useState(false);

  return (
    <section id="home" className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Direct Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="text-xs font-mono uppercase tracking-wider text-red-500 font-semibold mb-3">
              {PERSONAL_INFO.availability}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-[1.12] max-w-2xl">
              {PERSONAL_INFO.headline}
            </h1>

            <p className="text-base sm:text-lg font-medium text-neutral-200 mb-3">
              {PERSONAL_INFO.name} · <span className="text-neutral-400">{PERSONAL_INFO.role}</span>
            </p>

            <p className="text-sm sm:text-base text-neutral-400 mb-7 max-w-xl leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg w-full sm:w-auto"
              >
                <span>Hire Me / Contact</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-neutral-950 bg-white hover:bg-neutral-200 rounded-lg w-full sm:w-auto"
              >
                <span>View Projects</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-neutral-200 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-lg w-full sm:w-auto cursor-pointer"
              >
                <FileText className="w-4 h-4 text-red-500" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Verified External Links */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
              <a
                href={PERSONAL_INFO.githubProjects}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-red-500"
              >
                <Github className="w-3.5 h-3.5 text-red-500" />
                <span>GitHub Projects</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <span aria-hidden="true" className="text-neutral-700">/</span>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-red-500"
              >
                <Linkedin className="w-3.5 h-3.5 text-red-500" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <span aria-hidden="true" className="text-neutral-700">/</span>

              <a
                href={PERSONAL_INFO.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-red-500"
              >
                <Shield className="w-3.5 h-3.5 text-red-500" />
                <span>Credly</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Borderless Portrait (Swaps on Cursor Hover / Tap) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              onMouseEnter={() => setShowWorkstation(true)}
              onMouseLeave={() => setShowWorkstation(false)}
              onClick={() => setShowWorkstation((prev) => !prev)}
              className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer select-none"
              title="Move cursor over image to switch photo"
            >
              <img
                src={showWorkstation ? PERSONAL_INFO.workstationImage : PERSONAL_INFO.portraitImage}
                alt={
                  showWorkstation
                    ? 'Muhammed Abdulazeez working at his security workstation'
                    : 'Muhammed Abdulazeez portrait'
                }
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              {/* Soft bottom edge fade into page background */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070707] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Concise Key Facts Row */}
        <div className="mt-12 pt-8 border-t border-neutral-900 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#101010] border border-neutral-800 rounded-xl p-4 text-left"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-neutral-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
