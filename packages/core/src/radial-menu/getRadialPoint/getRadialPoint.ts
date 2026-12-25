import type { RadialPoint } from '../radial-menu.types';

export interface GetRadialPointOptions {
  /** 12시 방향 0°, 시계 방향 양수 */
  angle: number;
  radius: number;
  cx?: number;
  cy?: number;
}

/** 중심에서 angle 방향, radius만큼 떨어진 좌표를 반환합니다. */
export default function getRadialPoint({
  angle,
  radius,
  cx = 0,
  cy = 0,
}: GetRadialPointOptions): RadialPoint {
  const radians = (angle * Math.PI) / 180;

  return {
    x: cx + radius * Math.sin(radians),
    y: cy - radius * Math.cos(radians),
  };
}
