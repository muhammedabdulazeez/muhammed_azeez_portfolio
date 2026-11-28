import { useEffect, useState } from 'react';
import { X, Printer, FileDown, Copy, Check, Maximize2 } from 'lucide-react';
import { ResumeDocument } from './ResumeDocument';
import {
  buildResumePlainText,
  downloadResumeWordDoc,
  downloadResumeTextFile,
} from '../utils/resumeExport';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToStandalone: () => void;
}

export function ResumeModal({
  isOpen,
  onClose,
  onSwitchToStandalone,
}: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildResumePlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      downloadResumeTextFile();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Document Preview"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-sm print:static print:p-0 print:bg-white"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-neutral-100 text-neutral-950 rounded-xl border border-neutral-300 shadow-2xl print:max-h-none print:overflow-visible print:border-0 print:shadow-none print:bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Document Action Bar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a5f]">
              Curriculum Vitae (PDF Template)
            </span>
            <button
              type="button"
              onClick={onSwitchToStandalone}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Full-Page CV
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={downloadResumeWordDoc}
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 bg-[#1e3a5f] hover:bg-neutral-950 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" />
              Download CV (.doc)
            </button>

            <button
              type="button"
              onClick={downloadResumeTextFile}
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" />
              ATS Text (.txt)
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-red-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Text
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 bg-red-600 hover:bg-neutral-950 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center min-w-10 min-h-10 rounded-md border border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper Desk Canvas */}
        <div className="p-3 sm:p-6 print:p-0">
          <div className="shadow-sm border border-neutral-200 print:border-0 print:shadow-none">
            <ResumeDocument />
          </div>
        </div>
      </div>
    </div>
  );
}
