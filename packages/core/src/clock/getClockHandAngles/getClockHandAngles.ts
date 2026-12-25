import type { ClockTimeValue } from '../clock.types';
import normalizeClockTime from '../normalizeClockTime/normalizeClockTime';

export interface ClockHandAngles {
  hourAngle: number;
  minuteAngle: number;
}

export default function getClockHandAngles(value: ClockTimeValue): ClockHandAngles {
  const { hour, minute } = normalizeClockTime(value);

  return {
    hourAngle: (hour % 12) * 30 + minute * 0.5,
    minuteAngle: minute * 6,
  };
}
