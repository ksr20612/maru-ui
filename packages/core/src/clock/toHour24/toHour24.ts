import type { ClockPeriod } from '../clock.types';

export interface ToHour24Options {
  hour12: number;
  period: ClockPeriod;
}

export default function toHour24({ hour12, period }: ToHour24Options): number {
  const normalized = ((Math.round(hour12) % 12) + 12) % 12;
  const base = normalized === 0 ? 12 : normalized;

  if (period === 'am') {
    return base === 12 ? 0 : base;
  }

  return base === 12 ? 12 : base + 12;
}
