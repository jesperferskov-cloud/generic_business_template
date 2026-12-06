import type { BrandConfig } from '../types/template';

interface BrandMarkProps {
  brand: BrandConfig;
  size?: 'sm' | 'md';
}

export function BrandMark({ brand, size = 'md' }: BrandMarkProps) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const titleClass = size === 'sm' ? 'text-[17px]' : 'text-[20px]';

  return (
    <a
      href="#top"
      aria-label={`${brand.name} — Back to top`}
      className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M20 4.5C21.2 4.5 22 10.6 21.5 18.2L20 19.6L18.5 18.2C18 10.6 18.8 4.5 20 4.5Z"
          fill="currentColor"
        />
        <path
          d="M33.2 27.3C32.6 28.3 26.9 26 20.6 21.8L20.1 19.9L22.1 19.3C28.9 22.6 33.8 26.3 33.2 27.3Z"
          fill="currentColor"
        />
        <path
          d="M6.8 27.3C6.2 26.3 11.1 22.6 17.9 19.3L19.9 19.9L19.4 21.8C13.1 26 7.4 28.3 6.8 27.3Z"
          fill="currentColor"
        />
        <circle cx="20" cy="20" r="2.2" fill="currentColor" />
        <path
          d="M19.1 23.2H20.9L21.8 35.5H18.2L19.1 23.2Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`${titleClass} font-bold tracking-[-0.02em] font-display`}>
          {brand.name}
        </span>
        <span className="text-[8.5px] font-medium tracking-[0.22em] text-white/75 uppercase mt-1">
          {brand.descriptor}
        </span>
      </span>
    </a>
  );
}
