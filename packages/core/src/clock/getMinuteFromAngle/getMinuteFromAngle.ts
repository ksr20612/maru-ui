import normalizeAngle from '../normalizeAngle/normalizeAngle';
import snapMinute from '../snapMinute/snapMinute';

export interface GetMinuteFromAngleOptions {
  angle: number;
  minuteStep?: number;
}

export default function getMinuteFromAngle({
  angle,
  minuteStep = 1,
}: GetMinuteFromAngleOptions): number {
  const minute = Math.round(normalizeAngle(angle) / 6) % 60;

  return snapMinute({ minute, minuteStep });
}
