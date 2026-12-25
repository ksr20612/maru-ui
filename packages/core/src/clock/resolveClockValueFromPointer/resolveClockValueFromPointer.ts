import type { ClockHand, ClockTimeValue } from '../clock.types';
import applyMinuteRotation from '../applyMinuteRotation/applyMinuteRotation';
import getClockAngle from '../getClockAngle/getClockAngle';
import getHourFromAngle from '../getHourFromAngle/getHourFromAngle';
import getMinuteFromAngle from '../getMinuteFromAngle/getMinuteFromAngle';
import isInnerClockRing from '../isInnerClockRing/isInnerClockRing';
import normalizeClockTime from '../normalizeClockTime/normalizeClockTime';
import toHour12 from '../toHour12/toHour12';

export interface ResolveClockValueFromPointerOptions {
  x: number;
  y: number;
  radius: number;
  hand: ClockHand;
  hour12: boolean;
  minuteStep?: number;
  currentValue: ClockTimeValue;
  previousAngle?: number;
}

export default function resolveClockValueFromPointer({
  x,
  y,
  radius,
  hand,
  hour12,
  minuteStep = 1,
  currentValue,
  previousAngle,
}: ResolveClockValueFromPointerOptions): ClockTimeValue {
  const current = normalizeClockTime(currentValue);
  const angle = getClockAngle({ x, y });

  if (hand === 'minute') {
    if (previousAngle != null) {
      return applyMinuteRotation({
        currentValue: current,
        previousAngle,
        nextAngle: angle,
        minuteStep,
      });
    }

    return {
      hour: current.hour,
      minute: getMinuteFromAngle({ angle, minuteStep }),
    };
  }

  const { period } = toHour12(current.hour);
  const hour = getHourFromAngle({
    angle,
    hour12,
    isInnerRing: hour12 ? false : isInnerClockRing({ x, y, radius }),
    period,
  });

  return {
    hour,
    minute: current.minute,
  };
}
