import { ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO, TEACHING_TOPICS } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white text-neutral-950 py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Background & Direct Value */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
                Background & Approach
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950"
                style={{ textWrap: 'balance' }}
              >
                Practical Cloud Defense & Offensive Verification
              </h2>
            </div>

            <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
              <p>
                My approach to cloud and application security is straightforward: verify every control empirically rather than assuming default configurations are safe.
              </p>
              <p>
                Across AWS and Google Cloud labs, I scope IAM roles down to exact required permissions, verify access boundaries with Policy Analyzer, inspect VPC firewall packet drops in Cloud Logging, and pair web apps with centralized Keycloak OIDC + MFA so authorization checks hold under testing.
              </p>
              <p>
                Alongside hands-on engineering, I teach core cloud security and ethical hacking concepts to learners and publish technical notes on{' '}
                <a
                  href={PERSONAL_INFO.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-neutral-950 underline decoration-red-600 underline-offset-4 hover:text-red-600"
                >
                  Medium
                </a>
                .
              </p>
            </div>

            <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block font-mono text-xs text-neutral-500">
                  Location & Mobility
                </span>
                <span className="mt-1 block font-semibold text-neutral-950">
                  {PERSONAL_INFO.location}
                </span>
              </div>
              <div>
                <span className="block font-mono text-xs text-neutral-500">
                  Target Roles
                </span>
                <span className="mt-1 block font-semibold text-neutral-950">
                  {PERSONAL_INFO.availability}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 bg-neutral-950 hover:bg-red-600 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" />
                View Full Resume / CV
              </button>
              <a
                href={PERSONAL_INFO.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-11 px-5 py-2.5 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Read Write-ups on Medium
                <ArrowUpRight className="w-4 h-4 text-red-600" />
              </a>
            </div>
          </div>

          {/* Right Column: Teaching Experience & Core Topics */}
          <div className="lg:col-span-5 bg-neutral-100 border border-neutral-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
                Teaching & Mentorship
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-neutral-950">
                Cybersecurity Instruction Topics
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Teaching complex security architecture reinforces clear documentation and team communication skills. Core topics I teach and demonstrate:
              </p>
            </div>

            <ol className="divide-y divide-neutral-200 border-t border-neutral-200">
              {TEACHING_TOPICS.map((topic, index) => (
                <li key={topic} className="py-3.5 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-red-600 tabular-nums shrink-0">
                    0{index + 1}.
                  </span>
                  <span className="text-sm font-medium text-neutral-900">
                    {topic}
                  </span>
                </li>
              ))}
            </ol>

            <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-mono text-neutral-600">
              <span>Practice Labs</span>
              <a
                href={PERSONAL_INFO.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-neutral-950 hover:text-red-600"
              >
                TryHackMe Profile <ArrowUpRight className="w-3.5 h-3.5 text-red-600" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
