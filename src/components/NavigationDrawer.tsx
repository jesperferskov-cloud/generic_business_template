import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { BrandConfig, NavItem } from '../types/template';
import { BrandMark } from './BrandMark';

interface NavigationDrawerProps {
  brand: BrandConfig;
  items: NavItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onOpenContact: () => void;
}

export function NavigationDrawer({
  brand,
  items,
  isOpen,
  onOpen,
  onClose,
  onOpenContact,
}: NavigationDrawerProps) {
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

  const handleNavClick = (href: string) => {
    onClose();
    if (href === '#contact') {
      onOpenContact();
    }
  };

  return (
    <>
      {/* Top Overlay Header matching the minimalist 1:1 layout */}
      <header className="absolute top-0 left-0 right-0 z-30 pt-6 md:pt-8">
        <div className="max-w-[1180px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <BrandMark brand={brand} />
        </div>

        {/* Flush right-edge pill drawer trigger */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          className="fixed top-6 md:top-8 right-0 z-40 flex items-center justify-center w-20 md:w-24 h-12 rounded-l-full bg-[#ECEEEF]/92 hover:bg-white text-[#1C2B33] shadow-[0_6px_24px_rgba(12,28,36,0.14)] backdrop-blur-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
        >
          <span className="flex flex-col gap-[5px] w-6" aria-hidden="true">
            <span className="block h-[1.75px] w-full bg-[#1C2B33] rounded-full" />
            <span className="block h-[1.75px] w-full bg-[#1C2B33] rounded-full" />
          </span>
        </button>
      </header>

      {/* Slide-over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div
          onClick={onClose}
          className="absolute inset-0 bg-[#0E242E]/45 backdrop-blur-xs"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between p-8 md:p-10 transition-transform duration-200 ease-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#E5EAED]">
              <span className="text-lg font-bold tracking-[-0.02em] text-[var(--brand-heading)] font-display">
                {brand.name}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full bg-[#F2F5F7] hover:bg-[#E4EAEF] text-[#1C2B33] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1.5" aria-label="Primary">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href === '#contact') {
                      e.preventDefault();
                    }
                    handleNavClick(item.href);
                  }}
                  className="group flex items-center justify-between py-3 px-3 -mx-3 rounded-xl text-[17px] font-semibold text-[#1C2B33] hover:text-[var(--brand-heading)] hover:bg-[#F4F7F8] transition-colors whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8A9BA5] group-hover:text-[var(--brand-primary)] transition-colors" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E5EAED]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full py-3.5 px-6 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-semibold tracking-[0.09em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              Get in Touch
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
