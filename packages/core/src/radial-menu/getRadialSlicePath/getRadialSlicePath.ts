import getRadialPoint from '../getRadialPoint/getRadialPoint';

export interface GetRadialSlicePathOptions {
  startAngle: number;
  endAngle: number;
  innerRadius: number;
  outerRadius: number;
  cx?: number;
  cy?: number;
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/**
 * 도넛 조각(부채꼴 링)의 SVG path를 만듭니다.
 * 조각이 원 한 바퀴(360°)를 차지하면 호 두 개로 링을 그립니다.
 */
export default function getRadialSlicePath({
  startAngle,
  endAngle,
  innerRadius,
  outerRadius,
  cx = 0,
  cy = 0,
}: GetRadialSlicePathOptions): string {
  const outer = Math.max(outerRadius, 0);
  const inner = Math.min(Math.max(innerRadius, 0), outer);
  const sweep = Math.min(Math.max(endAngle - startAngle, 0), 360);

  if (outer === 0 || sweep === 0) return '';

  if (sweep >= 359.999) {
    const outerTop = getRadialPoint({ angle: 0, radius: outer, cx, cy });
    const outerBottom = getRadialPoint({ angle: 180, radius: outer, cx, cy });
    const ring = [
      `M ${round(outerTop.x)} ${round(outerTop.y)}`,
      `A ${outer} ${outer} 0 1 1 ${round(outerBottom.x)} ${round(outerBottom.y)}`,
      `A ${outer} ${outer} 0 1 1 ${round(outerTop.x)} ${round(outerTop.y)}`,
    ];

    if (inner === 0) return [...ring, 'Z'].join(' ');

    const innerTop = getRadialPoint({ angle: 0, radius: inner, cx, cy });
    const innerBottom = getRadialPoint({ angle: 180, radius: inner, cx, cy });

    return [
      ...ring,
      `M ${round(innerTop.x)} ${round(innerTop.y)}`,
      `A ${inner} ${inner} 0 1 0 ${round(innerBottom.x)} ${round(innerBottom.y)}`,
      `A ${inner} ${inner} 0 1 0 ${round(innerTop.x)} ${round(innerTop.y)}`,
      'Z',
    ].join(' ');
  }

  const largeArc = sweep > 180 ? 1 : 0;
  const outerStart = getRadialPoint({ angle: startAngle, radius: outer, cx, cy });
  const outerEnd = getRadialPoint({ angle: endAngle, radius: outer, cx, cy });

  if (inner === 0) {
    return [
      `M ${round(cx)} ${round(cy)}`,
      `L ${round(outerStart.x)} ${round(outerStart.y)}`,
      `A ${outer} ${outer} 0 ${largeArc} 1 ${round(outerEnd.x)} ${round(outerEnd.y)}`,
      'Z',
    ].join(' ');
  }

  const innerStart = getRadialPoint({ angle: startAngle, radius: inner, cx, cy });
  const innerEnd = getRadialPoint({ angle: endAngle, radius: inner, cx, cy });

  return [
    `M ${round(outerStart.x)} ${round(outerStart.y)}`,
    `A ${outer} ${outer} 0 ${largeArc} 1 ${round(outerEnd.x)} ${round(outerEnd.y)}`,
    `L ${round(innerEnd.x)} ${round(innerEnd.y)}`,
    `A ${inner} ${inner} 0 ${largeArc} 0 ${round(innerStart.x)} ${round(innerStart.y)}`,
    'Z',
  ].join(' ');
}
