import type { ClockPeriod } from '../clock.types';

export interface Hour12Value {
  hour12: number;
  period: ClockPeriod;
}

export default function toHour12(hour24: number): Hour12Value {
  const hour = ((Math.round(hour24) % 24) + 24) % 24;
  const period: ClockPeriod = hour < 12 ? 'am' : 'pm';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;

  return { hour12, period };
}
