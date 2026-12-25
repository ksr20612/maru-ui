import type { ClockNumber } from '../clock.types';

export interface GetClockNumbersOptions {
  hour12: boolean;
}

export default function getClockNumbers({ hour12 }: GetClockNumbersOptions): ClockNumber[] {
  const outer = Array.from({ length: 12 }, (_, index) => {
    const display = index === 0 ? 12 : index;

    return {
      value: display,
      hour24: hour12 ? (display === 12 ? 0 : display) : display,
      ring: 'outer' as const,
      index,
    };
  });

  if (hour12) {
    return outer;
  }

  const inner = Array.from({ length: 12 }, (_, index) => {
    const hour24 = index === 0 ? 0 : index + 12;

    return {
      value: hour24,
      hour24,
      ring: 'inner' as const,
      index,
    };
  });

  return [...outer, ...inner];
}
