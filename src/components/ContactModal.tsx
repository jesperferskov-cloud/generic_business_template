import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import type { ContactConfig } from '../types/template';

interface ContactModalProps {
  isOpen: boolean;
  contact: ContactConfig;
  onClose: () => void;
}

export function ContactModal({ isOpen, contact, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a brief project description (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={handleResetAndClose}
        className="absolute inset-0 bg-[#0D212B]/50 backdrop-blur-xs"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative z-10 w-full max-w-lg rounded-[20px] bg-white p-7 md:p-9 shadow-2xl border border-[#E5EAED]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-modal-title"
              className="text-[24px] font-extrabold tracking-[-0.02em] text-[var(--brand-heading)]"
            >
              {contact.modalTitle}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
              {contact.modalSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full bg-[#F2F5F7] hover:bg-[#E4EAEF] text-[#1C2B33] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <h3 className="mt-4 text-[18px] font-bold text-[var(--ink-primary)]">
              Inquiry received
            </h3>
            <p className="mt-2 text-[14px] text-[var(--ink-secondary)]">
              Thank you, {name}. We will reply to {email} shortly.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 h-11 px-7 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[12px] font-semibold text-[var(--ink-primary)] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full h-11 px-4 rounded-xl bg-[#F6F8F9] border border-[#DCE3E7] text-[14px] text-[var(--ink-primary)] placeholder:text-[#96A5AF] focus:outline-none focus:border-[var(--brand-primary)] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[12px] font-semibold text-[var(--ink-primary)] mb-1.5"
              >
                Work Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full h-11 px-4 rounded-xl bg-[#F6F8F9] border border-[#DCE3E7] text-[14px] text-[var(--ink-primary)] placeholder:text-[#96A5AF] focus:outline-none focus:border-[var(--brand-primary)] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[12px] font-semibold text-[var(--ink-primary)] mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your location, timeline, and scope..."
                className="w-full p-4 rounded-xl bg-[#F6F8F9] border border-[#DCE3E7] text-[14px] text-[var(--ink-primary)] placeholder:text-[#96A5AF] focus:outline-none focus:border-[var(--brand-primary)] focus:bg-white transition-colors resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-[13px] font-medium text-[#B42318]">
                {error}
              </p>
            )}

            <div className="mt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="h-11 px-5 rounded-full text-[12px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[#F2F5F7] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 px-7 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
