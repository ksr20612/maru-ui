export interface SnapMinuteOptions {
  minute: number;
  minuteStep?: number;
}

export default function snapMinute({ minute, minuteStep = 1 }: SnapMinuteOptions): number {
  const step = Math.min(30, Math.max(1, Math.round(minuteStep)));
  const normalized = ((Math.round(minute) % 60) + 60) % 60;
  const snapped = Math.round(normalized / step) * step;

  return snapped === 60 ? 0 : snapped;
}
