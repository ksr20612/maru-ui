export interface IsInnerClockRingOptions {
  x: number;
  y: number;
  radius: number;
  threshold?: number;
}

export default function isInnerClockRing({
  x,
  y,
  radius,
  threshold = 0.65,
}: IsInnerClockRingOptions): boolean {
  if (radius <= 0) return false;

  return Math.hypot(x, y) / radius < threshold;
}
