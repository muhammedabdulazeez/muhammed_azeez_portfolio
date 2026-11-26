import { useState, FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Eye, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time / Junior Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setEmailRevealed(true);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry: ${inquiryType}] from ${senderName}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nReply-To: ${senderEmail}\nInquiry Type: ${inquiryType}\n\n${message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const profileLinks = [
    { label: 'LinkedIn', value: 'in/timi-azeez36', href: PERSONAL_INFO.linkedin },
    { label: 'GitHub Projects', value: 'muhammedabdulazeez/projects', href: PERSONAL_INFO.githubProjects },
    { label: 'Credly Badges', value: 'Verified Credentials', href: PERSONAL_INFO.credly },
    { label: 'TryHackMe', value: 'Muhammedazeez770', href: PERSONAL_INFO.tryhackme },
    { label: 'Medium', value: '@muhammedabdulazeez770', href: PERSONAL_INFO.medium },
    { label: 'X / Twitter', value: '@Medxploit', href: PERSONAL_INFO.twitter },
  ];

  return (
    <section id="contact" className="bg-[#09090b] text-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Verified Profiles */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs font-semibold text-red-500 tracking-wide">
                Hire & Contact
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Ready to Strengthen Your Security Posture
              </h2>
              <p className="mt-4 text-base text-neutral-300 leading-relaxed">
                Available for Full-Time Security Analyst, Junior Cloud Security Engineer, Penetration Tester, and Internship opportunities worldwide (Remote or Relocation).
              </p>
            </div>

            {/* Bot-Protected Email Reveal */}
            <div className="p-5 rounded-lg border border-neutral-800 bg-neutral-900/60 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>Direct Email (Scraper-Protected)</span>
              </div>

              <div className="font-mono text-sm sm:text-base text-white break-all">
                {emailRevealed ? PERSONAL_INFO.email : PERSONAL_INFO.obfuscatedEmail}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {!emailRevealed ? (
                  <button
                    type="button"
                    onClick={() => setEmailRevealed(true)}
                    className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-md transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Reveal Email Address
                  </button>
                ) : (
                  <>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-md transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 border border-neutral-700 hover:border-white text-neutral-200 text-xs font-medium rounded-md transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-red-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Verified Profiles Directory */}
            <div className="divide-y divide-neutral-800 border-t border-neutral-800">
              {profileLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 flex items-center justify-between gap-4 text-sm group hover:text-red-400 transition-colors"
                >
                  <span className="font-medium text-neutral-300 group-hover:text-white">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400 group-hover:text-red-400">
                    {item.value}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 bg-white text-neutral-950 rounded-xl p-6 sm:p-8 border border-neutral-200">
            <h3 className="font-display text-2xl font-bold text-neutral-950">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              Share role details, interview scheduling, or a cloud security inquiry.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-red-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-red-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-300 rounded-md text-neutral-950 focus:outline-none focus:border-red-600 focus:bg-white"
                >
                  <option value="Full-Time / Junior Role">Full-Time / Junior Security Role</option>
                  <option value="Security Internship">Security Analyst / Cloud Internship</option>
                  <option value="IAM & Cloud Audit">Cloud IAM & VPC Security Review</option>
                  <option value="Training & Speaking">Cybersecurity Teaching / Workshop</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or security challenge..."
                  className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-300 rounded-md text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-red-600 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-11 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Open Draft in Email Client
                </button>

                {submitted && (
                  <p className="text-xs font-medium text-neutral-700">
                    Email client launched. You can also copy the revealed address on the left.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
