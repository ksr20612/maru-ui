import getRadialPoint from '../getRadialPoint/getRadialPoint';
import type { RadialPoint } from '../radial-menu.types';

export interface GetRadialItemOffsetOptions {
  /** 조각 중심 각도 */
  angle: number;
  innerRadius: number;
  outerRadius: number;
  /** 0이면 안쪽 경계, 1이면 바깥 경계. 기본 0.5(링 가운데) */
  ratio?: number;
}

/** 조각 안에 아이콘·라벨을 놓을 위치를 중심 기준 오프셋으로 반환합니다. */
export default function getRadialItemOffset({
  angle,
  innerRadius,
  outerRadius,
  ratio = 0.5,
}: GetRadialItemOffsetOptions): RadialPoint {
  const clamped = Math.min(Math.max(ratio, 0), 1);
  const radius = innerRadius + (outerRadius - innerRadius) * clamped;
  const point = getRadialPoint({ angle, radius });

  return {
    x: Math.round(point.x * 1000) / 1000 + 0,
    y: Math.round(point.y * 1000) / 1000 + 0,
  };
}
