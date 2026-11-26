import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  imageSrc: string | null;
  altText: string;
  onClose: () => void;
}

export function LightboxModal({
  imageSrc,
  altText,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (imageSrc) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altText || 'Image preview'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-white rounded-xl overflow-hidden border border-neutral-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-white border-b border-neutral-200">
          <p className="text-sm font-semibold text-neutral-950 truncate">
            {altText}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex items-center justify-center min-w-10 min-h-10 rounded-md border border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-neutral-100 flex items-center justify-center p-4 max-h-[80vh]">
          <img
            src={imageSrc}
            alt={altText}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[72vh] object-contain rounded"
          />
        </div>
      </div>
    </div>
  );
}
