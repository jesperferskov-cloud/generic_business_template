import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { LegalDocument } from '../types/template';

interface LegalModalProps {
  document: LegalDocument | null;
  brandName: string;
  onClose: () => void;
}

export function LegalModal({ document, brandName, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!document) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [document, onClose]);

  if (!document) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0D212B]/50 backdrop-blur-xs"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-[20px] bg-white p-7 md:p-9 shadow-2xl border border-[#E5EAED]"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5EAED]">
          <div>
            <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              {brandName} · Updated {document.updatedAt}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 text-[22px] font-extrabold tracking-[-0.02em] text-[var(--brand-heading)]"
            >
              {document.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${document.label}`}
            className="w-9 h-9 rounded-full bg-[#F2F5F7] hover:bg-[#E4EAEF] text-[#1C2B33] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          {document.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-[15px] font-bold text-[var(--ink-primary)]">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--ink-secondary)]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[#E5EAED] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-6 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
