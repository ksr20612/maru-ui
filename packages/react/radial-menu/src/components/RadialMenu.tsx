import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { useCallback } from 'react';

import { useRadialMenu } from '../hook/index';
import type { RadialMenuCloseReason, RadialMenuItem, UseRadialMenuOptions } from '../hook/types';
import './styles.css';

export interface RadialMenuCenterRenderProps {
  /** 가운데 허브에 미리 보여 줄 항목 (hover/focus/선택). 없으면 null */
  item: RadialMenuItem | null;
  index: number;
  open: boolean;
  close: () => void;
}

export interface RadialMenuProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'>,
    Omit<UseRadialMenuOptions, 'size' | 'innerRadius'> {
  /** 메뉴 지름(px). 기본 280 */
  size?: number;
  /** 가운데 구멍 반지름(px). 기본 size * 0.2 */
  innerRadius?: number;
  /** 메뉴를 열고 닫는 트리거. 누르면 열림 상태가 토글됩니다. */
  trigger?: ReactNode;
  /** 조각 안에 라벨을 표시할지 여부. 기본: 아이콘이 없는 항목만 라벨 표시 */
  showLabels?: boolean;
  /** 가운데 허브 내용을 직접 렌더링 */
  renderCenter?: (props: RadialMenuCenterRenderProps) => ReactNode;
  /** 가운데 허브에 기본으로 표시할 내용 (미리 볼 항목이 없을 때) */
  centerContent?: ReactNode;
  /** 메뉴의 접근성 이름. 기본 '원형 메뉴' */
  menuLabel?: string;
}

export default function RadialMenu({
  items,
  open,
  onOpenChange,
  value,
  onValueChange,
  onSelect,
  closeOnSelect,
  closeOnOutsidePointer,
  size,
  innerRadius,
  startAngle,
  gap,
  trigger,
  showLabels,
  renderCenter,
  centerContent,
  menuLabel = '원형 메뉴',
  className,
  style,
  ...props
}: RadialMenuProps) {
  const menu = useRadialMenu({
    items,
    open,
    onOpenChange,
    value,
    onValueChange,
    onSelect,
    closeOnSelect,
    closeOnOutsidePointer,
    size,
    innerRadius,
    startAngle,
    gap,
  });

  const {
    mounted,
    closing,
    prefersReducedMotion,
    slices,
    outerRadius,
    innerRadius: hubRadius,
    previewIndex,
    selectedIndex,
    pulsedIndex,
    menuId,
  } = menu;

  const rootProps = menu.getRootProps();
  const menuProps = menu.getMenuProps();
  const previewItem = previewIndex >= 0 ? (items[previewIndex] ?? null) : null;

  const close = useCallback(() => menu.setOpen(false, 'trigger'), [menu]);

  const rootStyle = {
    ...rootProps.style,
    ...style,
  } as CSSProperties;

  return (
    <div
      {...props}
      {...rootProps}
      style={rootStyle}
      className={[
        rootProps.className,
        className,
        prefersReducedMotion ? 'maru-radial-menu--reduced-motion' : '',
        trigger != null ? 'maru-radial-menu--with-trigger' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {trigger != null && (
        <span
          className="maru-radial-menu__trigger"
          onClick={menu.toggle}
          aria-haspopup="menu"
          aria-expanded={menu.open}
          aria-controls={menu.open ? menuId : undefined}
        >
          {trigger}
        </span>
      )}
      {mounted && (
        <div
          {...menuProps}
          aria-label={menuLabel}
          className="maru-radial-menu__menu"
          data-state={closing ? 'closing' : 'open'}
          aria-hidden={closing || undefined}
          onPointerLeave={() => menu.setHoveredIndex(null)}
        >
          <div className="maru-radial-menu__disc">
            <svg
              className="maru-radial-menu__ring"
              viewBox={`0 0 ${outerRadius * 2} ${outerRadius * 2}`}
              width={outerRadius * 2}
              height={outerRadius * 2}
              aria-hidden="true"
              focusable="false"
            >
              {slices.map((slice) => {
                const item = items[slice.index];
                const disabled = Boolean(item?.disabled);
                const highlighted = previewIndex === slice.index && !disabled;

                return (
                  <g
                    key={item?.id ?? slice.index}
                    className={[
                      'maru-radial-menu__slice',
                      highlighted ? 'maru-radial-menu__slice--highlighted' : '',
                      selectedIndex === slice.index ? 'maru-radial-menu__slice--selected' : '',
                      disabled ? 'maru-radial-menu__slice--disabled' : '',
                      pulsedIndex === slice.index ? 'maru-radial-menu__slice--pulsed' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={
                      {
                        '--maru-radial-menu-index': slice.index,
                        '--maru-radial-menu-lift-x': `${slice.lift.x}px`,
                        '--maru-radial-menu-lift-y': `${slice.lift.y}px`,
                        '--maru-radial-menu-burst-x': `${slice.burst.x}px`,
                        '--maru-radial-menu-burst-y': `${slice.burst.y}px`,
                      } as CSSProperties
                    }
                    onPointerEnter={() => {
                      if (!disabled) menu.setHoveredIndex(slice.index);
                    }}
                    onPointerLeave={() => menu.setHoveredIndex(null)}
                    onPointerDown={(event) => {
                      // 항목 버튼으로 포커스가 빠지지 않게 기본 동작을 막습니다.
                      event.preventDefault();
                    }}
                    onClick={() => menu.selectItem(slice.index)}
                  >
                    <g className="maru-radial-menu__slice-burst">
                      <g className="maru-radial-menu__slice-lift">
                        <path className="maru-radial-menu__wedge" d={slice.path} />
                      </g>
                    </g>
                  </g>
                );
              })}
            </svg>
            {slices.map((slice) => {
              const item = items[slice.index];
              if (!item) return null;

              const labelVisible = showLabels ?? item.icon == null;
              const itemProps = menu.getItemProps(slice.index);

              return (
                <button
                  key={item.id}
                  {...itemProps}
                  style={
                    {
                      '--maru-radial-menu-index': slice.index,
                      '--maru-radial-menu-x': `${slice.offset.x}px`,
                      '--maru-radial-menu-y': `${slice.offset.y}px`,
                      '--maru-radial-menu-lift-x': `${slice.lift.x}px`,
                      '--maru-radial-menu-lift-y': `${slice.lift.y}px`,
                      '--maru-radial-menu-burst-x': `${slice.burst.x}px`,
                      '--maru-radial-menu-burst-y': `${slice.burst.y}px`,
                    } as CSSProperties
                  }
                  className={[
                    'maru-radial-menu__item',
                    previewIndex === slice.index ? 'maru-radial-menu__item--highlighted' : '',
                    selectedIndex === slice.index ? 'maru-radial-menu__item--selected' : '',
                    item.disabled ? 'maru-radial-menu__item--disabled' : '',
                    pulsedIndex === slice.index ? 'maru-radial-menu__item--pulsed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className="maru-radial-menu__item-content">
                    {item.icon != null && (
                      <span className="maru-radial-menu__icon" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    {labelVisible && <span className="maru-radial-menu__label">{item.label}</span>}
                  </span>
                </button>
              );
            })}
            <div
              className="maru-radial-menu__hub"
              style={{ width: hubRadius * 2 - 12, height: hubRadius * 2 - 12 }}
              aria-hidden={renderCenter ? undefined : true}
            >
              {renderCenter ? (
                renderCenter({ item: previewItem, index: previewIndex, open: menu.open, close })
              ) : (
                <span
                  key={previewItem?.id ?? 'center'}
                  className={[
                    'maru-radial-menu__hub-content',
                    previewItem ? 'maru-radial-menu__hub-content--preview' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {previewItem ? (
                    <>
                      {previewItem.icon != null && (
                        <span className="maru-radial-menu__hub-icon" aria-hidden="true">
                          {previewItem.icon}
                        </span>
                      )}
                      <span className="maru-radial-menu__hub-label">{previewItem.label}</span>
                    </>
                  ) : (
                    (centerContent ?? <span className="maru-radial-menu__hub-dot" />)
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export type { RadialMenuCloseReason, RadialMenuItem };
