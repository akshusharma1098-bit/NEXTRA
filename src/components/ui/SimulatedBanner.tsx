'use client';

import { Sparkles } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { cn } from '@/lib/utils/cn';

export function SimulatedBanner({
  text,
  className,
}: {
  text?: string;
  className?: string;
}) {
  const { locale } = useApp();
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/15 px-3 py-1 text-xs font-semibold text-navy dark:text-orange-light',
        className
      )}
    >
      <Sparkles className="h-3.5 w-3.5 text-orange shrink-0" aria-hidden="true" />
      <span>
        {text ||
          (locale === 'hi'
            ? 'डेमो डेटा / सिमुलेटेड (प्रोटोटाइप)'
            : 'Demo data / Simulated prototype')}
      </span>
    </div>
  );
}
