import type { ButtonHTMLAttributes, CSSProperties, HTMLAttributes, KeyboardEvent } from 'react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

import {
  getNextRadialIndexByKey,
  getRadialItemOffset,
  getRadialPoint,
  getRadialSlicePath,
  getRadialSlices,
} from '@maru-ui/core';
import { usePrefersReducedMotion } from '@maru-ui/react-hooks';

import type {
  RadialMenuCloseReason,
  RadialMenuSliceGeometry,
  UseRadialMenuOptions,
  UseRadialMenuReturn,
} from './types';

const CLOSE_DURATION = 260;
const PULSE_DURATION = 420;
const LIFT_DISTANCE = 8;
const BURST_DISTANCE = 28;

function findFirstEnabled(items: UseRadialMenuOptions['items'], from = 0): number {
  for (let step = 0; step < items.length; step += 1) {
    const index = (from + step) % items.length;
    if (!items[index]?.disabled) return index;
  }

  return -1;
}

export default function useRadialMenu({
  items,
  open = true,
  onOpenChange,
  value = null,
  onValueChange,
  onSelect,
  closeOnSelect = true,
  closeOnOutsidePointer = true,
  size = 280,
  innerRadius,
  startAngle = 0,
  gap = 3,
}: UseRadialMenuOptions): UseRadialMenuReturn {
  const prefersReducedMotion = usePrefersReducedMotion();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const [mounted, setMounted] = useState(open);
  const [activeIndex, setActiveIndexState] = useState(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pulsedIndex, setPulsedIndex] = useState(-1);
  const [focusVisible, setFocusVisible] = useState(false);

  const outerRadius = size / 2;
  const resolvedInnerRadius = Math.min(
    Math.max(innerRadius ?? Math.round(size * 0.2), 0),
    outerRadius,
  );

  const slices = useMemo<RadialMenuSliceGeometry[]>(() => {
    return getRadialSlices({ count: items.length, startAngle, gap }).map((slice) => {
      const direction = getRadialPoint({ angle: slice.centerAngle, radius: 1 });

      return {
        index: slice.index,
        centerAngle: slice.centerAngle,
        path: getRadialSlicePath({
          startAngle: slice.startAngle,
          endAngle: slice.endAngle,
          innerRadius: resolvedInnerRadius,
          outerRadius,
          cx: outerRadius,
          cy: outerRadius,
        }),
        offset: getRadialItemOffset({
          angle: slice.centerAngle,
          innerRadius: resolvedInnerRadius,
          outerRadius,
        }),
        lift: { x: direction.x * LIFT_DISTANCE, y: direction.y * LIFT_DISTANCE },
        burst: { x: -direction.x * BURST_DISTANCE, y: -direction.y * BURST_DISTANCE },
      };
    });
  }, [gap, items.length, outerRadius, resolvedInnerRadius, startAngle]);

  const selectedIndex = value == null ? -1 : items.findIndex((item) => item.id === value);
  const closing = mounted && !open;

  const setOpen = useCallback(
    (next: boolean, reason?: RadialMenuCloseReason | 'trigger') => {
      onOpenChange?.(next, reason);
    },
    [onOpenChange],
  );

  const toggle = useCallback(() => {
    setOpen(!open, 'trigger');
  }, [open, setOpen]);

  // 열림/닫힘에 맞춰 마운트 상태를 유지해 닫힘 애니메이션을 보여 줍니다.
  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }

    if (!mounted) return;

    if (prefersReducedMotion) {
      setMounted(false);
      return;
    }

    const timer = window.setTimeout(() => setMounted(false), CLOSE_DURATION);

    return () => window.clearTimeout(timer);
  }, [mounted, open, prefersReducedMotion]);

  const focusItem = useCallback((index: number) => {
    if (index < 0) return;
    const node = rootRef.current?.querySelector<HTMLElement>(`[data-radial-index="${index}"]`);
    node?.focus({ preventScroll: true });
  }, []);

  // 닫힌 상태에서 열릴 때만 선택 항목(없으면 첫 활성 항목)으로 포커스를 옮기고,
  // 닫힐 때 이전 포커스를 되돌립니다. 처음부터 열린 채로 마운트되면 활성 항목만 정하고 포커스는 옮기지 않습니다.
  const wasOpenRef = useRef(open);
  const focusOnOpenRef = useRef(false);
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      wasOpenRef.current = true;
      focusOnOpenRef.current = true;
      const active = document.activeElement;
      const menuNode = rootRef.current?.querySelector('[role="menu"]');
      restoreFocusRef.current =
        active instanceof HTMLElement && active !== document.body && !menuNode?.contains(active)
          ? active
          : null;

      const initial =
        selectedIndex >= 0 && !items[selectedIndex]?.disabled
          ? selectedIndex
          : findFirstEnabled(items);
      setActiveIndexState(initial);
      setHoveredIndex(null);
    } else if (!open && wasOpenRef.current) {
      wasOpenRef.current = false;
      setHoveredIndex(null);
    }
  }, [items, open, selectedIndex]);

  // 처음부터 열린 채로 마운트되면 활성 항목만 정하고 포커스는 옮기지 않습니다.
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (!open) return;
    setActiveIndexState(
      selectedIndex >= 0 && !items[selectedIndex]?.disabled
        ? selectedIndex
        : findFirstEnabled(items),
    );
  }, [items, open, selectedIndex]);

  useEffect(() => {
    if (!focusOnOpenRef.current || !open || !mounted || activeIndex < 0) return;
    focusOnOpenRef.current = false;
    focusItem(activeIndex);
  }, [open, mounted, activeIndex, focusItem]);

  useEffect(() => {
    if (mounted || open) return;
    const target = restoreFocusRef.current;
    restoreFocusRef.current = null;
    if (target && document.contains(target)) target.focus({ preventScroll: true });
  }, [mounted, open]);

  // 바깥 포인터로 닫기
  useEffect(() => {
    if (!open || !closeOnOutsidePointer) return;

    const handlePointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        setOpen(false, 'outside');
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [closeOnOutsidePointer, open, setOpen]);

  useEffect(() => {
    if (pulsedIndex < 0) return;
    const timer = window.setTimeout(() => setPulsedIndex(-1), PULSE_DURATION);

    return () => window.clearTimeout(timer);
  }, [pulsedIndex]);

  const setActiveIndex = useCallback((index: number) => {
    setActiveIndexState(index);
  }, []);

  const selectItem = useCallback(
    (index: number) => {
      const item = items[index];
      if (!item || item.disabled) return;

      onValueChange?.(item.id);
      item.onSelect?.(item);
      onSelect?.(item, index);
      setPulsedIndex(index);

      if (closeOnSelect) setOpen(false, 'select');
    },
    [closeOnSelect, items, onSelect, onValueChange, setOpen],
  );

  const disabledFlags = useMemo(() => items.map((item) => Boolean(item.disabled)), [items]);

  const moveActive = useCallback(
    (key: string) => {
      const next = getNextRadialIndexByKey({
        key,
        currentIndex: activeIndex,
        count: items.length,
        disabled: disabledFlags,
      });

      if (next < 0 || next === activeIndex) return;
      setActiveIndexState(next);
      setHoveredIndex(null);
      setFocusVisible(true);
      focusItem(next);
    },
    [activeIndex, disabledFlags, focusItem, items.length],
  );

  const handleMenuKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'Home':
        case 'End':
          event.preventDefault();
          moveActive(event.key);
          return;
        case 'Enter':
        case ' ':
          event.preventDefault();
          selectItem(activeIndex);
          return;
        case 'Escape':
          event.preventDefault();
          event.stopPropagation();
          setOpen(false, 'escape');
          return;
        case 'Tab':
          setOpen(false, 'outside');
          return;
        default:
      }
    },
    [activeIndex, moveActive, selectItem, setOpen],
  );

  const previewIndex =
    hoveredIndex != null
      ? hoveredIndex
      : focusVisible && activeIndex >= 0
        ? activeIndex
        : selectedIndex;

  const getRootProps = useCallback((): UseRadialMenuReturn['getRootProps'] extends () => infer R
    ? R
    : never => {
    return {
      ref: rootRef,
      className: 'maru-radial-menu',
      style: { '--maru-radial-menu-size': `${size}px` } as CSSProperties,
      'data-state': open ? 'open' : 'closed',
    } as unknown as HTMLAttributes<HTMLDivElement> & { style: CSSProperties };
  }, [open, size]);

  const getMenuProps = useCallback((): HTMLAttributes<HTMLDivElement> => {
    return {
      role: 'menu',
      id: menuId,
      className: 'maru-radial-menu__menu',
      'aria-orientation': undefined,
      onKeyDown: handleMenuKeyDown,
    };
  }, [handleMenuKeyDown, menuId]);

  const getItemProps = useCallback(
    (index: number): ButtonHTMLAttributes<HTMLButtonElement> => {
      const item = items[index];
      const disabled = Boolean(item?.disabled);
      const highlighted = hoveredIndex === index || (focusVisible && activeIndex === index);

      return {
        type: 'button',
        role: 'menuitem',
        tabIndex: index === activeIndex && !disabled ? 0 : -1,
        disabled: false,
        'aria-disabled': disabled || undefined,
        'aria-label': item?.label,
        'data-radial-index': index,
        'data-selected': selectedIndex === index || undefined,
        'data-highlighted': highlighted || undefined,
        className: 'maru-radial-menu__item',
        onClick: () => selectItem(index),
        onFocus: () => {
          if (disabled) return;
          setActiveIndexState(index);
        },
        onPointerEnter: () => {
          if (!disabled) setHoveredIndex(index);
        },
        onPointerLeave: () => {
          setHoveredIndex((current) => (current === index ? null : current));
        },
      } as ButtonHTMLAttributes<HTMLButtonElement>;
    },
    [activeIndex, focusVisible, hoveredIndex, items, selectItem, selectedIndex],
  );

  return {
    items,
    open,
    mounted,
    closing,
    value,
    selectedIndex,
    activeIndex,
    previewIndex,
    pulsedIndex,
    prefersReducedMotion,
    size,
    outerRadius,
    innerRadius: resolvedInnerRadius,
    slices,
    menuId,
    rootRef,
    setOpen,
    toggle,
    selectItem,
    setActiveIndex,
    setHoveredIndex,
    getRootProps,
    getMenuProps,
    getItemProps,
    handleMenuKeyDown,
  };
}
