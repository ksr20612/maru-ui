import type { ClockHand, ClockTimeValue } from '@maru-ui/core';
import { getClockNumbers, toHour12 } from '@maru-ui/core';

export const CLOCK_HAND_LENGTH_RATIO = {
  hour: 0.28,
  hourInner: 0.22,
  minute: 0.42,
} as const;

export const CLOCK_HAND_HIT_SLOP = 18;
export const CLOCK_NUMBER_HIT_RADIUS = 16;

export function isSameClockTime(a: ClockTimeValue, b: ClockTimeValue): boolean {
  return a.hour === b.hour && a.minute === b.minute;
}

export function formatDisplayHour(hour: number, hour12: boolean): string {
  if (!hour12) return hour.toString().padStart(2, '0');

  return toHour12(hour).hour12.toString().padStart(2, '0');
}

export function formatDisplayMinute(minute: number): string {
  return minute.toString().padStart(2, '0');
}

export function formatClockValueText(value: ClockTimeValue, hour12: boolean): string {
  if (!hour12) {
    return `${value.hour}시 ${value.minute}분`;
  }

  const { hour12: displayHour, period } = toHour12(value.hour);
  const periodLabel = period === 'am' ? '오전' : '오후';

  return `${periodLabel} ${displayHour}시 ${value.minute}분`;
}

export function getClockNumberOffset({
  index,
  ring,
  size,
}: {
  index: number;
  ring: 'outer' | 'inner';
  size: number;
}): { x: number; y: number } {
  const angle = (index * 30 * Math.PI) / 180;
  const radius = ring === 'inner' ? size * 0.26 : size * 0.4;

  return {
    x: Math.sin(angle) * radius,
    y: -Math.cos(angle) * radius,
  };
}

export function getClockHandLength({
  hand,
  size,
  hour12,
  hour,
}: {
  hand: ClockHand;
  size: number;
  hour12: boolean;
  hour: number;
}): number {
  if (hand === 'minute') return size * CLOCK_HAND_LENGTH_RATIO.minute;

  if (!hour12 && (hour === 0 || hour >= 13)) {
    return size * CLOCK_HAND_LENGTH_RATIO.hourInner;
  }

  return size * CLOCK_HAND_LENGTH_RATIO.hour;
}

export function getDistanceToClockHand({
  x,
  y,
  angle,
  length,
}: {
  x: number;
  y: number;
  angle: number;
  length: number;
}): number {
  if (length <= 0) return Math.hypot(x, y);

  const rad = (angle * Math.PI) / 180;
  const hx = Math.sin(rad) * length;
  const hy = -Math.cos(rad) * length;
  const projection = Math.min(1, Math.max(0, (x * hx + y * hy) / (length * length)));

  return Math.hypot(x - hx * projection, y - hy * projection);
}

export function isNearClockNumber({
  x,
  y,
  size,
  hour12,
  hitRadius = CLOCK_NUMBER_HIT_RADIUS,
}: {
  x: number;
  y: number;
  size: number;
  hour12: boolean;
  hitRadius?: number;
}): boolean {
  return getClockNumbers({ hour12 }).some((item) => {
    const offset = getClockNumberOffset({ index: item.index, ring: item.ring, size });

    return Math.hypot(x - offset.x, y - offset.y) <= hitRadius;
  });
}

export function getHandFromPointer({
  x,
  y,
  size,
  hour12,
  hour,
  hourAngle,
  minuteAngle,
  currentHand,
  hitSlop = CLOCK_HAND_HIT_SLOP,
}: {
  x: number;
  y: number;
  size: number;
  hour12: boolean;
  hour: number;
  hourAngle: number;
  minuteAngle: number;
  currentHand: ClockHand;
  hitSlop?: number;
}): ClockHand {
  const hourLength = getClockHandLength({ hand: 'hour', size, hour12, hour });
  const minuteLength = getClockHandLength({ hand: 'minute', size, hour12, hour });
  const hourHit = getDistanceToClockHand({ x, y, angle: hourAngle, length: hourLength }) <= hitSlop;
  const minuteHit =
    getDistanceToClockHand({ x, y, angle: minuteAngle, length: minuteLength }) <= hitSlop;

  const radius = Math.hypot(x, y);

  if (hourHit && minuteHit) {
    return radius <= hourLength ? 'hour' : 'minute';
  }

  if (hourHit) return 'hour';

  if (minuteHit) {
    if (currentHand === 'hour' && isNearClockNumber({ x, y, size, hour12 })) {
      return 'hour';
    }

    return 'minute';
  }

  return currentHand;
}

export function getHoveredHandFromPointer(
  options: Parameters<typeof getHandFromPointer>[0],
): ClockHand | null {
  const hourLength = getClockHandLength({
    hand: 'hour',
    size: options.size,
    hour12: options.hour12,
    hour: options.hour,
  });
  const minuteLength = getClockHandLength({
    hand: 'minute',
    size: options.size,
    hour12: options.hour12,
    hour: options.hour,
  });
  const hitSlop = options.hitSlop ?? CLOCK_HAND_HIT_SLOP;
  const hourHit =
    getDistanceToClockHand({
      x: options.x,
      y: options.y,
      angle: options.hourAngle,
      length: hourLength,
    }) <= hitSlop;
  const minuteHit =
    getDistanceToClockHand({
      x: options.x,
      y: options.y,
      angle: options.minuteAngle,
      length: minuteLength,
    }) <= hitSlop;

  if (!hourHit && !minuteHit) return null;

  return getHandFromPointer(options);
}
