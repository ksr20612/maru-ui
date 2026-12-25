import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  RefObject,
} from 'react';

export interface RadialMenuItem {
  /** 항목 고유 id */
  id: string;
  /** 화면에 표시되고 접근성 이름으로 쓰이는 라벨 */
  label: string;
  /** 조각 안에 표시할 아이콘 */
  icon?: ReactNode;
  disabled?: boolean;
  /** 이 항목이 선택됐을 때 호출 */
  onSelect?: (item: RadialMenuItem) => void;
}

export type RadialMenuCloseReason = 'select' | 'escape' | 'outside' | 'trigger';

export interface UseRadialMenuOptions {
  items: readonly RadialMenuItem[];
  /** 열림 상태 (controlled). 기본 true */
  open?: boolean;
  /** 열림 상태가 바뀌어야 할 때 호출 */
  onOpenChange?: (open: boolean, reason?: RadialMenuCloseReason | 'trigger') => void;
  /** 선택된 항목 id (controlled). 기본 null */
  value?: string | null;
  /** 선택 항목이 바뀔 때 호출 */
  onValueChange?: (id: string) => void;
  /** 항목이 선택됐을 때 호출 */
  onSelect?: (item: RadialMenuItem, index: number) => void;
  /** 선택 후 닫을지 여부. 기본 true */
  closeOnSelect?: boolean;
  /** 바깥을 누르면 닫을지 여부. 기본 true */
  closeOnOutsidePointer?: boolean;
  /** 메뉴 지름(px). 기본 280 */
  size?: number;
  /** 가운데 구멍(데드존) 반지름(px). 기본 size * 0.2 */
  innerRadius?: number;
  /** 첫 번째 조각의 중심 각도. 12시 방향 0°, 시계 방향 양수. 기본 0 */
  startAngle?: number;
  /** 조각 사이 간격(°). 기본 3 */
  gap?: number;
}

export interface RadialMenuSliceGeometry {
  index: number;
  centerAngle: number;
  path: string;
  /** 아이콘·라벨 위치 (중심 기준) */
  offset: { x: number; y: number };
  /** hover 시 바깥쪽으로 밀려나는 이동량 */
  lift: { x: number; y: number };
  /** 열릴 때 중심에서 튀어나오는 시작 이동량 */
  burst: { x: number; y: number };
}

export interface UseRadialMenuReturn {
  items: readonly RadialMenuItem[];
  open: boolean;
  /** 닫힘 애니메이션이 끝날 때까지 true */
  mounted: boolean;
  closing: boolean;
  value: string | null;
  selectedIndex: number;
  activeIndex: number;
  /** 가운데 허브에 미리 보여 줄 항목 인덱스. 없으면 -1 */
  previewIndex: number;
  pulsedIndex: number;
  prefersReducedMotion: boolean;
  size: number;
  outerRadius: number;
  innerRadius: number;
  slices: RadialMenuSliceGeometry[];
  menuId: string;
  rootRef: RefObject<HTMLDivElement | null>;
  setOpen: (open: boolean, reason?: RadialMenuCloseReason | 'trigger') => void;
  toggle: () => void;
  selectItem: (index: number) => void;
  setActiveIndex: (index: number) => void;
  setHoveredIndex: (index: number | null) => void;
  getRootProps: () => HTMLAttributes<HTMLDivElement> & { style: CSSProperties };
  getMenuProps: () => HTMLAttributes<HTMLDivElement>;
  getItemProps: (index: number) => ButtonHTMLAttributes<HTMLButtonElement>;
  handleMenuKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}
