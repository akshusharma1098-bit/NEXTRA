import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCrowdLevel(percent: number): {
  level: 'low' | 'moderate' | 'high';
  label: string;
  labelHi: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  hex: string;
} {
  if (percent < 40) {
    return {
      level: 'low',
      label: 'Low Crowd',
      labelHi: 'कम भीड़',
      colorClass: 'text-emerald-700 dark:text-emerald-300',
      bgClass: 'bg-emerald-100 dark:bg-emerald-950/60',
      borderClass: 'border-emerald-300 dark:border-emerald-700',
      hex: '#22C55E',
    };
  }
  if (percent < 70) {
    return {
      level: 'moderate',
      label: 'Moderate Crowd',
      labelHi: 'मध्यम भीड़',
      colorClass: 'text-amber-800 dark:text-amber-300',
      bgClass: 'bg-amber-100 dark:bg-amber-950/60',
      borderClass: 'border-amber-300 dark:border-amber-700',
      hex: '#F59E0B',
    };
  }
  return {
    level: 'high',
    label: 'High Crowd',
    labelHi: 'अधिक भीड़',
    colorClass: 'text-red-700 dark:text-red-300',
    bgClass: 'bg-red-100 dark:bg-red-950/60',
    borderClass: 'border-red-300 dark:border-red-700',
    hex: '#EF4444',
  };
}
