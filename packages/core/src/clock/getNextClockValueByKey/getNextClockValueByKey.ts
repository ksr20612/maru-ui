import type { ClockHand, ClockTimeValue } from '../clock.types';
import normalizeClockTime from '../normalizeClockTime/normalizeClockTime';
import snapMinute from '../snapMinute/snapMinute';
import toHour12 from '../toHour12/toHour12';
import toHour24 from '../toHour24/toHour24';

export interface GetNextClockValueByKeyOptions {
  key: string;
  hand: ClockHand;
  value: ClockTimeValue;
  hour12: boolean;
  minuteStep?: number;
}

function stepHour(hour: number, delta: number, hour12: boolean): number {
  if (!hour12) {
    return (hour + delta + 24) % 24;
  }

  const { hour12: displayHour, period } = toHour12(hour);
  let next = displayHour + delta;

  if (next > 12) next = 1;
  if (next < 1) next = 12;

  return toHour24({ hour12: next, period });
}

function stepMinute(
  hour: number,
  minute: number,
  delta: number,
  minuteStep: number,
): ClockTimeValue {
  const step = Math.min(30, Math.max(1, Math.round(minuteStep)));
  const next = minute + delta * step;
  const hourDelta = Math.floor(next / 60);
  const wrappedMinute = ((next % 60) + 60) % 60;

  return {
    hour: (hour + hourDelta + 24) % 24,
    minute: snapMinute({ minute: wrappedMinute, minuteStep: step }),
  };
}

export default function getNextClockValueByKey({
  key,
  hand,
  value,
  hour12,
  minuteStep = 1,
}: GetNextClockValueByKeyOptions): ClockTimeValue {
  const current = normalizeClockTime(value);
  const step = Math.min(30, Math.max(1, Math.round(minuteStep)));
  const period = toHour12(current.hour).period;

  if (hand === 'hour') {
    switch (key) {
      case 'ArrowUp':
      case 'ArrowRight':
        return { ...current, hour: stepHour(current.hour, 1, hour12) };
      case 'ArrowDown':
      case 'ArrowLeft':
        return { ...current, hour: stepHour(current.hour, -1, hour12) };
      case 'Home':
        return { ...current, hour: hour12 ? toHour24({ hour12: 12, period }) : 0 };
      case 'End':
        return { ...current, hour: hour12 ? toHour24({ hour12: 11, period }) : 23 };
      default:
        return current;
    }
  }

  switch (key) {
    case 'ArrowUp':
    case 'ArrowRight':
      return stepMinute(current.hour, current.minute, 1, step);
    case 'ArrowDown':
    case 'ArrowLeft':
      return stepMinute(current.hour, current.minute, -1, step);
    case 'Home':
      return { ...current, minute: 0 };
    case 'End':
      return { ...current, minute: snapMinute({ minute: 59, minuteStep: step }) };
    default:
      return current;
  }
}
