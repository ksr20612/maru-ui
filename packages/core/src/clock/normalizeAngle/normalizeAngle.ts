export default function normalizeAngle(angle: number): number {
  const normalized = angle % 360;

  return normalized < 0 ? normalized + 360 : normalized;
}
