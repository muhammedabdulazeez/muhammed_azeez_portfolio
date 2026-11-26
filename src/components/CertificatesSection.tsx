import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { CERTIFICATES, Certificate, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CertificatesSectionProps {
  onSelectCertificate: (cert: Certificate) => void;
}

const CERT_CATEGORIES: { key: 'all' | Certificate['issuerCategory']; label: string }[] = [
  { key: 'all', label: `All Credentials (${CERTIFICATES.length})` },
  { key: 'cloud', label: 'AWS & Google Cloud' },
  { key: 'offensive', label: 'Ethical Hacking' },
  { key: 'grc', label: 'Threat & GRC' },
];

export function CertificatesSection({ onSelectCertificate }: CertificatesSectionProps) {
  const [filter, setFilter] = useState<'all' | Certificate['issuerCategory']>('all');

  const filteredCertificates =
    filter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.issuerCategory === filter);

  return (
    <section
      id="credentials"
      className="bg-neutral-100 text-neutral-950 border-y border-neutral-200 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-neutral-300">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-red-600 tracking-wide">
              Verified Certifications & Badges
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              style={{ textWrap: 'balance' }}
            >
              Clickable Issuer & Credly Credentials
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Direct verification links via{' '}
              <a
                href={PERSONAL_INFO.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-neutral-950 underline decoration-red-600 underline-offset-4 hover:text-red-600"
              >
                Credly
              </a>{' '}
              and issuing organizations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-lg border border-neutral-200 self-start lg:self-auto"
          >
            {CERT_CATEGORIES.map((cat) => {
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
                      ? 'bg-red-600 text-white'
                      : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert, index) => (
            <Reveal key={cert.id} delayMs={(index % 3) * 70} className="flex">
              <article className="w-full bg-white border border-neutral-200 hover:border-neutral-950 rounded-xl overflow-hidden flex flex-col justify-between transition-[border-color,transform] duration-200 hover:-translate-y-0.5">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="group relative block w-full bg-neutral-50 border-b border-neutral-200 focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden flex items-center justify-center bg-white p-2">
                      <img
                        src={cert.image}
                        alt={`${cert.title} issued by ${cert.issuer}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-xs font-medium opacity-90 group-hover:bg-red-600 transition-colors">
                      <Maximize2 className="w-3 h-3" /> Preview
                    </span>
                  </button>

                  <div className="p-5 space-y-2.5">
                    <p className="font-mono text-xs font-medium text-red-600">
                      {cert.issuer} · {cert.date}
                    </p>
                    <h3 className="text-lg font-bold text-neutral-950 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {cert.summary}
                    </p>
                    {cert.credentialId && (
                      <p className="font-mono text-xs text-neutral-500 pt-1">
                        {cert.credentialId}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-950 hover:text-red-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    Verify Credential
                    <ArrowUpRight className="w-4 h-4 text-red-600" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="text-xs font-medium text-neutral-500 hover:text-neutral-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    Full Size
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
