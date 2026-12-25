export interface GetClockAngleOptions {
  /** 시계 중심 기준 x (오른쪽이 +) */
  x: number;
  /** 시계 중심 기준 y (아래쪽이 +) */
  y: number;
}

/** 12시 방향을 0°, 시계 방향을 양의 각도로 반환합니다. */
export default function getClockAngle({ x, y }: GetClockAngleOptions): number {
  const degrees = (Math.atan2(x, -y) * 180) / Math.PI;

  return degrees < 0 ? degrees + 360 : degrees;
}
