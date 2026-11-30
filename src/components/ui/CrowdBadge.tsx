'use client';

import { CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';
import { cn, getCrowdLevel } from '@/lib/utils/cn';
import { useApp } from '@/lib/context/AppContext';

interface CrowdBadgeProps {
  percent: number;
  showPercent?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function CrowdBadge({
  percent,
  showPercent = true,
  size = 'sm',
  className,
}: CrowdBadgeProps) {
  const { locale } = useApp();
  const info = getCrowdLevel(percent);

  const Icon =
    info.level === 'low'
      ? CheckCircle2
      : info.level === 'moderate'
        ? AlertTriangle
        : AlertOctagon;

  return (
    <span
      role="status"
      aria-label={`${info.label}: ${percent}%`}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        info.bgClass,
        info.colorClass,
        info.borderClass,
        info.level === 'high' && 'crowd-badge-high',
        className
      )}
    >
      <Icon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      <span>{locale === 'hi' ? info.labelHi : info.label}</span>
      {showPercent && <span className="font-bold">({percent}%)</span>}
    </span>
  );
}
