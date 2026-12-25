import getClockAngle from '../../clock/getClockAngle/getClockAngle';
import normalizeAngle from '../../clock/normalizeAngle/normalizeAngle';
import getRadialSlices from '../getRadialSlices/getRadialSlices';

export interface ResolveRadialIndexFromPointerOptions {
  /** 메뉴 중심 기준 x (오른쪽이 +) */
  x: number;
  /** 메뉴 중심 기준 y (아래쪽이 +) */
  y: number;
  count: number;
  innerRadius: number;
  outerRadius: number;
  startAngle?: number;
  gap?: number;
}

/**
 * 포인터 위치가 가리키는 조각 인덱스를 반환합니다.
 * 중심 데드존(안쪽 원), 바깥 영역, 조각 사이 간격이면 null입니다.
 */
export default function resolveRadialIndexFromPointer({
  x,
  y,
  count,
  innerRadius,
  outerRadius,
  startAngle = 0,
  gap = 3,
}: ResolveRadialIndexFromPointerOptions): number | null {
  const distance = Math.hypot(x, y);

  if (distance < innerRadius || distance > outerRadius) return null;

  const slices = getRadialSlices({ count, startAngle, gap });

  if (slices.length === 0) return null;
  if (slices.length === 1) return 0;

  const angle = getClockAngle({ x, y });
  const step = 360 / slices.length;
  const first = slices[0]!.centerAngle;
  // 첫 조각 중심을 기준으로 한 상대 각도
  const relative = normalizeAngle(angle - first + step / 2);
  const index = Math.floor(relative / step) % slices.length;
  const offsetInStep = relative - index * step;
  const halfGap = (step - slices[index]!.sweep) / 2;

  if (offsetInStep < halfGap || offsetInStep > step - halfGap) return null;

  return index;
}
