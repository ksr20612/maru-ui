import normalizeAngle from '../normalizeAngle/normalizeAngle';

export interface GetSignedAngleDeltaOptions {
  from: number;
  to: number;
}

/** 최단 경로 기준 각도 차이. 시계 방향이 양수입니다. */
export default function getSignedAngleDelta({ from, to }: GetSignedAngleDeltaOptions): number {
  const delta = normalizeAngle(to) - normalizeAngle(from);

  if (delta > 180) return delta - 360;
  if (delta < -180) return delta + 360;

  return delta;
}
