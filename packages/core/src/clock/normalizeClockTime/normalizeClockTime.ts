import type { ClockTimeValue } from '../clock.types';

export default function normalizeClockTime({ hour, minute }: ClockTimeValue): ClockTimeValue {
  const normalizedHour = ((Math.round(hour) % 24) + 24) % 24;
  const normalizedMinute = ((Math.round(minute) % 60) + 60) % 60;

  return {
    hour: normalizedHour,
    minute: normalizedMinute,
  };
}
