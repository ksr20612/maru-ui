import type { ClockPeriod } from '../clock.types';
import normalizeAngle from '../normalizeAngle/normalizeAngle';
import toHour24 from '../toHour24/toHour24';

export interface GetHourFromAngleOptions {
  angle: number;
  hour12: boolean;
  isInnerRing?: boolean;
  period?: ClockPeriod;
}

export default function getHourFromAngle({
  angle,
  hour12,
  isInnerRing = false,
  period = 'am',
}: GetHourFromAngleOptions): number {
  const index = Math.round(normalizeAngle(angle) / 30) % 12;

  if (hour12) {
    const displayHour = index === 0 ? 12 : index;
    return toHour24({ hour12: displayHour, period });
  }

  if (isInnerRing) {
    return index === 0 ? 0 : index + 12;
  }

  return index === 0 ? 12 : index;
}
