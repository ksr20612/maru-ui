export interface GetNextRadialIndexByKeyOptions {
  key: string;
  /** 현재 활성 인덱스. 없으면 -1 */
  currentIndex: number;
  count: number;
  /** 인덱스별 비활성 여부 */
  disabled?: readonly boolean[];
}

function isEnabled(index: number, disabled?: readonly boolean[]): boolean {
  return !disabled?.[index];
}

function findEnabled(
  start: number,
  direction: 1 | -1,
  count: number,
  disabled?: readonly boolean[],
): number {
  for (let step = 0; step < count; step += 1) {
    const index = (((start + direction * step) % count) + count) % count;
    if (isEnabled(index, disabled)) return index;
  }

  return -1;
}

/**
 * 방향키로 원형 메뉴의 다음 활성 조각을 계산합니다.
 * ArrowRight/ArrowDown은 시계 방향, ArrowLeft/ArrowUp은 반시계 방향으로 이동하고
 * 비활성 조각은 건너뜁니다. 이동할 수 없으면 currentIndex를 그대로 반환합니다.
 */
export default function getNextRadialIndexByKey({
  key,
  currentIndex,
  count,
  disabled,
}: GetNextRadialIndexByKeyOptions): number {
  if (count <= 0) return -1;

  const hasCurrent = currentIndex >= 0 && currentIndex < count;

  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown': {
      const start = hasCurrent ? currentIndex + 1 : 0;
      const next = findEnabled(start, 1, count, disabled);
      return next === -1 ? currentIndex : next;
    }
    case 'ArrowLeft':
    case 'ArrowUp': {
      const start = hasCurrent ? currentIndex - 1 : count - 1;
      const next = findEnabled(start, -1, count, disabled);
      return next === -1 ? currentIndex : next;
    }
    case 'Home': {
      const next = findEnabled(0, 1, count, disabled);
      return next === -1 ? currentIndex : next;
    }
    case 'End': {
      const next = findEnabled(count - 1, -1, count, disabled);
      return next === -1 ? currentIndex : next;
    }
    default:
      return currentIndex;
  }
}
