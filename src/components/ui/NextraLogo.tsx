'use client';

interface NextraLogoProps {
  variant?: 'compact' | 'full' | 'wordmark';
  darkBg?: boolean;
  className?: string;
}

/**
 * Official NEXTRA Brand Logo using the exact uploaded artwork (/images/nextra-logo.jpg)
 * styled cleanly for Navbar, Hero, Footer, Splash, and Login screens.
 */
export function NextraLogo({ variant = 'compact', className = '' }: NextraLogoProps) {
  if (variant === 'full') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-[#FFF7E2] p-1.5 shadow-md border border-orange/40 overflow-hidden ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nextra-logo.jpg"
          alt="NEXTRA — Smarter Routes. A Better Kota."
          className="h-14 sm:h-16 w-auto object-contain rounded-xl"
        />
      </div>
    );
  }

  // Compact / Navbar logo showing the exact image cleanly framed
  return (
    <div
      className={`inline-flex items-center rounded-xl bg-[#FFF7E2] px-2 py-1 border border-orange/35 shadow-sm select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/nextra-logo.jpg"
        alt="NEXTRA — Smarter Routes. A Better Kota."
        className="h-9 sm:h-10 w-auto object-contain rounded-lg"
      />
    </div>
  );
}
