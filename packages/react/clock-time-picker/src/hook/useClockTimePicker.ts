import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  PointerEvent,
} from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';

import type { ClockHand, ClockPeriod, ClockTimeValue } from '@maru-ui/core';
import {
  getClockAngle,
  getClockHandAngles,
  getNextClockValueByKey,
  normalizeClockTime,
  resolveClockValueFromPointer,
  toHour12,
  toHour24,
} from '@maru-ui/core';
import { usePrefersReducedMotion } from '@maru-ui/react-hooks';

import {
  getHandFromPointer,
  getHoveredHandFromPointer,
  isSameClockTime,
} from './ClockTimePicker.utils';
import type { UseClockTimePickerOptions, UseClockTimePickerReturn } from './types';

function getPointerOffset(
  event: PointerEvent<HTMLDivElement>,
  element: HTMLDivElement,
): { x: number; y: number; radius: number } {
  const rect = element.getBoundingClientRect();
  const radius = Math.min(rect.width, rect.height) / 2;

  return {
    x: event.clientX - rect.left - rect.width / 2,
    y: event.clientY - rect.top - rect.height / 2,
    radius,
  };
}

export default function useClockTimePicker({
  value,
  onChange,
  hour12 = true,
  minuteStep = 1,
  size = 280,
}: UseClockTimePickerOptions): UseClockTimePickerReturn {
  const normalizedValue = useMemo(() => normalizeClockTime(value), [value]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const clockRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const activeHandRef = useRef<ClockHand>('hour');
  const lastAngleRef = useRef<number | null>(null);

  const [activeHand, setActiveHandState] = useState<ClockHand>('hour');
  const [hoveredHand, setHoveredHand] = useState<ClockHand | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragAngle, setDragAngle] = useState<number | null>(null);

  const { period, hour12: displayHour } = toHour12(normalizedValue.hour);
  const snappedAngles = getClockHandAngles(normalizedValue);
  const hourAngle =
    isDragging && activeHand === 'hour' && dragAngle != null ? dragAngle : snappedAngles.hourAngle;
  const minuteAngle =
    isDragging && activeHand === 'minute' && dragAngle != null
      ? dragAngle
      : snappedAngles.minuteAngle;

  const commitValue = useCallback(
    (next: ClockTimeValue) => {
      const normalized = normalizeClockTime(next);

      if (!isSameClockTime(normalized, normalizedValue)) {
        onChange(normalized);
      }
    },
    [normalizedValue, onChange],
  );

  const setActiveHand = useCallback((hand: ClockHand) => {
    activeHandRef.current = hand;
    setActiveHandState(hand);
  }, []);

  const getPointerHand = useCallback(
    (event: PointerEvent<HTMLDivElement>, currentHand: ClockHand) => {
      const face = clockRef.current;
      if (!face) return currentHand;

      const offset = getPointerOffset(event, face);
      const angles = getClockHandAngles(normalizedValue);

      return getHandFromPointer({
        ...offset,
        size,
        hour12,
        hour: normalizedValue.hour,
        hourAngle: angles.hourAngle,
        minuteAngle: angles.minuteAngle,
        currentHand,
      });
    },
    [hour12, normalizedValue, size],
  );

  const setPeriod = useCallback(
    (nextPeriod: ClockPeriod) => {
      if (!hour12 || nextPeriod === period) return;

      commitValue({
        hour: toHour24({ hour12: displayHour, period: nextPeriod }),
        minute: normalizedValue.minute,
      });
    },
    [commitValue, displayHour, hour12, normalizedValue.minute, period],
  );

  const updateFromPointer = useCallback(
    (event: PointerEvent<HTMLDivElement>, hand: ClockHand) => {
      const face = clockRef.current;
      if (!face) return;

      const offset = getPointerOffset(event, face);
      const angle = getClockAngle({ x: offset.x, y: offset.y });
      const previousAngle =
        hand === 'minute' && lastAngleRef.current != null ? lastAngleRef.current : undefined;

      setDragAngle(angle);
      commitValue(
        resolveClockValueFromPointer({
          ...offset,
          hand,
          hour12,
          minuteStep,
          currentValue: normalizedValue,
          previousAngle,
        }),
      );
      lastAngleRef.current = angle;
    },
    [commitValue, hour12, minuteStep, normalizedValue],
  );

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;

      const face = clockRef.current;
      if (!face) return;

      event.preventDefault();
      face.setPointerCapture(event.pointerId);

      const nextHand = getPointerHand(event, activeHandRef.current);
      setActiveHand(nextHand);
      setHoveredHand(nextHand);

      draggingRef.current = true;
      lastAngleRef.current = null;
      setIsDragging(true);
      updateFromPointer(event, nextHand);
    },
    [getPointerHand, setActiveHand, updateFromPointer],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (draggingRef.current) {
        updateFromPointer(event, activeHandRef.current);
        return;
      }

      const face = clockRef.current;
      if (!face) return;

      const offset = getPointerOffset(event, face);
      const angles = getClockHandAngles(normalizedValue);
      setHoveredHand(
        getHoveredHandFromPointer({
          ...offset,
          size,
          hour12,
          hour: normalizedValue.hour,
          hourAngle: angles.hourAngle,
          minuteAngle: angles.minuteAngle,
          currentHand: activeHandRef.current,
        }),
      );
    },
    [hour12, normalizedValue, size, updateFromPointer],
  );

  const handlePointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    lastAngleRef.current = null;
    setIsDragging(false);
    setDragAngle(null);
    setHoveredHand(null);

    if (clockRef.current?.hasPointerCapture(event.pointerId)) {
      clockRef.current.releasePointerCapture(event.pointerId);
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (draggingRef.current) return;

    setHoveredHand(null);
  }, []);

  const handleHourKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        return;
      }

      event.preventDefault();
      setActiveHand('hour');
      commitValue(
        getNextClockValueByKey({
          key: event.key,
          hand: 'hour',
          value: normalizedValue,
          hour12,
          minuteStep,
        }),
      );
    },
    [commitValue, hour12, minuteStep, normalizedValue, setActiveHand],
  );

  const handleMinuteKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        return;
      }

      event.preventDefault();
      setActiveHand('minute');
      commitValue(
        getNextClockValueByKey({
          key: event.key,
          hand: 'minute',
          value: normalizedValue,
          hour12,
          minuteStep,
        }),
      );
    },
    [commitValue, hour12, minuteStep, normalizedValue, setActiveHand],
  );

  const handleClockKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        return;
      }

      event.preventDefault();

      if (event.key === 'ArrowLeft') {
        setActiveHand('hour');
        return;
      }

      if (event.key === 'ArrowRight') {
        setActiveHand('minute');
        return;
      }

      commitValue(
        getNextClockValueByKey({
          key: event.key,
          hand: activeHandRef.current,
          value: normalizedValue,
          hour12,
          minuteStep,
        }),
      );
    },
    [commitValue, hour12, minuteStep, normalizedValue, setActiveHand],
  );

  const getRootProps = useCallback((): HTMLAttributes<HTMLDivElement> => {
    return {
      className: 'maru-clock-time-picker',
      role: 'group',
      'aria-label': '시간 선택',
      style: {
        ['--maru-clock-time-picker-size' as string]: `${size}px`,
      } as CSSProperties,
    } as HTMLAttributes<HTMLDivElement>;
  }, [size]);

  const getClockFaceProps = useCallback((): HTMLAttributes<HTMLDivElement> => {
    return {
      className: `maru-clock-time-picker__face${
        isDragging ? ' maru-clock-time-picker__face--dragging' : ''
      }`,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerLeave,
    };
  }, [handlePointerDown, handlePointerLeave, handlePointerMove, handlePointerUp, isDragging]);

  const getHourHandProps = useCallback((): HTMLAttributes<HTMLDivElement> => {
    const isActive = activeHand === 'hour' || hoveredHand === 'hour';

    return {
      className: `maru-clock-time-picker__hand maru-clock-time-picker__hand--hour${
        isActive ? ' maru-clock-time-picker__hand--active' : ''
      }${hoveredHand === 'hour' ? ' maru-clock-time-picker__hand--hovered' : ''}`,
      style: { transform: `rotate(${hourAngle}deg)` },
      'aria-hidden': true,
    } as HTMLAttributes<HTMLDivElement>;
  }, [activeHand, hourAngle, hoveredHand]);

  const getMinuteHandProps = useCallback((): HTMLAttributes<HTMLDivElement> => {
    const isActive = activeHand === 'minute' || hoveredHand === 'minute';

    return {
      className: `maru-clock-time-picker__hand maru-clock-time-picker__hand--minute${
        isActive ? ' maru-clock-time-picker__hand--active' : ''
      }${hoveredHand === 'minute' ? ' maru-clock-time-picker__hand--hovered' : ''}`,
      style: { transform: `rotate(${minuteAngle}deg)` },
      'aria-hidden': true,
    } as HTMLAttributes<HTMLDivElement>;
  }, [activeHand, hoveredHand, minuteAngle]);

  const getHourSpinbuttonProps = useCallback((): HTMLAttributes<HTMLButtonElement> => {
    return {
      type: 'button',
      className: `maru-clock-time-picker__segment${
        activeHand === 'hour' ? ' maru-clock-time-picker__segment--active' : ''
      }`,
      role: 'spinbutton',
      'aria-label': '시',
      'aria-valuemin': hour12 ? 1 : 0,
      'aria-valuemax': hour12 ? 12 : 23,
      'aria-valuenow': hour12 ? displayHour : normalizedValue.hour,
      'aria-valuetext': hour12
        ? `${period === 'am' ? '오전' : '오후'} ${displayHour}시`
        : `${normalizedValue.hour}시`,
      onClick: () => setActiveHand('hour'),
      onKeyDown: handleHourKeyDown,
    } as HTMLAttributes<HTMLButtonElement>;
  }, [
    activeHand,
    displayHour,
    handleHourKeyDown,
    hour12,
    normalizedValue.hour,
    period,
    setActiveHand,
  ]);

  const getMinuteSpinbuttonProps = useCallback((): HTMLAttributes<HTMLButtonElement> => {
    return {
      type: 'button',
      className: `maru-clock-time-picker__segment${
        activeHand === 'minute' ? ' maru-clock-time-picker__segment--active' : ''
      }`,
      role: 'spinbutton',
      'aria-label': '분',
      'aria-valuemin': 0,
      'aria-valuemax': 59,
      'aria-valuenow': normalizedValue.minute,
      'aria-valuetext': `${normalizedValue.minute}분`,
      onClick: () => setActiveHand('minute'),
      onKeyDown: handleMinuteKeyDown,
    } as HTMLAttributes<HTMLButtonElement>;
  }, [activeHand, handleMinuteKeyDown, normalizedValue.minute, setActiveHand]);

  const getPeriodButtonProps = useCallback(
    (nextPeriod: ClockPeriod): ButtonHTMLAttributes<HTMLButtonElement> => {
      const selected = period === nextPeriod;

      return {
        type: 'button',
        className: `maru-clock-time-picker__period${
          selected ? ' maru-clock-time-picker__period--selected' : ''
        }`,
        'aria-pressed': selected,
        onClick: () => setPeriod(nextPeriod),
      };
    },
    [period, setPeriod],
  );

  return {
    value: normalizedValue,
    hour12,
    minuteStep,
    size,
    period,
    displayHour,
    activeHand,
    hoveredHand,
    hourAngle,
    minuteAngle,
    isDragging,
    prefersReducedMotion,
    clockRef,
    activeHandRef,
    setActiveHand,
    setPeriod,
    getRootProps,
    getClockFaceProps,
    getHourHandProps,
    getMinuteHandProps,
    getHourSpinbuttonProps,
    getMinuteSpinbuttonProps,
    getPeriodButtonProps,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerLeave,
    handleHourKeyDown,
    handleMinuteKeyDown,
    handleClockKeyDown,
  };
}
