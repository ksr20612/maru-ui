import type { ClockTimeValue } from '../clock.types';
import getMinuteFromAngle from '../getMinuteFromAngle/getMinuteFromAngle';
import getSignedAngleDelta from '../getSignedAngleDelta/getSignedAngleDelta';
import normalizeAngle from '../normalizeAngle/normalizeAngle';
import normalizeClockTime from '../normalizeClockTime/normalizeClockTime';
import snapMinute from '../snapMinute/snapMinute';

export interface ApplyMinuteRotationOptions {
  currentValue: ClockTimeValue;
  previousAngle: number;
  nextAngle: number;
  minuteStep?: number;
}

function getHourDeltaFromTwelveCross(previousAngle: number, nextAngle: number): number {
  const previous = normalizeAngle(previousAngle);
  const next = normalizeAngle(nextAngle);
  const delta = getSignedAngleDelta({ from: previous, to: next });

  if (delta > 0 && previous > next) return 1;
  if (delta < 0 && previous < next) return -1;

  return 0;
}

function getMinuteStep(minuteStep: number): number {
  return Math.min(30, Math.max(1, Math.round(minuteStep)));
}

/**
 * 연속 회전용 분 계산.
 * 12시 직전 각도는 반올림 때문에 00분으로 떨어질 수 있어,
 * 12시를 지나기 전까지는 마지막 분 눈금을 유지합니다.
 */
function getMinuteFromRotationAngle(angle: number, minuteStep: number): number {
  const minute = getMinuteFromAngle({ angle, minuteStep });
  const normalized = normalizeAngle(angle);

  if (minute === 0 && normalized >= 180) {
    const step = getMinuteStep(minuteStep);

    return snapMinute({ minute: 60 - step, minuteStep: step });
  }

  return minute;
}

export default function applyMinuteRotation({
  currentValue,
  previousAngle,
  nextAngle,
  minuteStep = 1,
}: ApplyMinuteRotationOptions): ClockTimeValue {
  const current = normalizeClockTime(currentValue);
  const hourDelta = getHourDeltaFromTwelveCross(previousAngle, nextAngle);

  return {
    hour: (current.hour + hourDelta + 24) % 24,
    minute: getMinuteFromRotationAngle(nextAngle, minuteStep),
  };
}
