import normalizeAngle from '../../clock/normalizeAngle/normalizeAngle';
import type { RadialSlice } from '../radial-menu.types';

export interface GetRadialSlicesOptions {
  /** 조각 개수 */
  count: number;
  /** 첫 번째 조각의 중심 각도. 12시 방향이 0°, 시계 방향이 양수. 기본 0 */
  startAngle?: number;
  /** 조각 사이 간격(°). 기본 3 */
  gap?: number;
}

/** 도넛 링을 count개의 조각으로 나눈 각도 정보를 반환합니다. */
export default function getRadialSlices({
  count,
  startAngle = 0,
  gap = 3,
}: GetRadialSlicesOptions): RadialSlice[] {
  const total = Math.floor(count);

  if (!Number.isFinite(total) || total <= 0) return [];

  const step = 360 / total;
  // 조각이 사라지지 않도록 간격은 한 칸의 80%까지만 허용합니다.
  const safeGap = total === 1 ? 0 : Math.min(Math.max(gap, 0), step * 0.8);
  const sweep = step - safeGap;
  const first = normalizeAngle(startAngle);

  return Array.from({ length: total }, (_, index) => {
    const centerAngle = normalizeAngle(first + step * index);

    return {
      index,
      centerAngle,
      startAngle: centerAngle - sweep / 2,
      endAngle: centerAngle + sweep / 2,
      sweep,
    };
  });
}
