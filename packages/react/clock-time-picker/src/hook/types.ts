import type { ClockHand, ClockPeriod, ClockTimeValue } from '@maru-ui/core';
import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  KeyboardEvent,
  PointerEvent,
  RefObject,
} from 'react';

export type { ClockHand, ClockPeriod, ClockTimeValue };

export interface UseClockTimePickerOptions {
  /** 현재 선택 시간. hour는 0–23 */
  value: ClockTimeValue;
  /** 선택 변경 시 호출 */
  onChange: (value: ClockTimeValue) => void;
  /** 12시간제 여부. 기본 true */
  hour12?: boolean;
  /** 분 스냅 단위. 기본 1 */
  minuteStep?: number;
  /** 시계판 지름(px). 기본 280 */
  size?: number;
}

export interface UseClockTimePickerReturn {
  value: ClockTimeValue;
  hour12: boolean;
  minuteStep: number;
  size: number;
  period: ClockPeriod;
  displayHour: number;
  activeHand: ClockHand;
  hoveredHand: ClockHand | null;
  hourAngle: number;
  minuteAngle: number;
  isDragging: boolean;
  prefersReducedMotion: boolean;
  clockRef: RefObject<HTMLDivElement | null>;
  activeHandRef: RefObject<ClockHand>;
  setActiveHand: (hand: ClockHand) => void;
  setPeriod: (period: ClockPeriod) => void;
  getRootProps: () => HTMLAttributes<HTMLDivElement>;
  getClockFaceProps: () => HTMLAttributes<HTMLDivElement>;
  getHourHandProps: () => HTMLAttributes<HTMLDivElement>;
  getMinuteHandProps: () => HTMLAttributes<HTMLDivElement>;
  getHourSpinbuttonProps: () => HTMLAttributes<HTMLButtonElement>;
  getMinuteSpinbuttonProps: () => HTMLAttributes<HTMLButtonElement>;
  getPeriodButtonProps: (period: ClockPeriod) => ButtonHTMLAttributes<HTMLButtonElement>;
  handlePointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  handlePointerMove: (event: PointerEvent<HTMLDivElement>) => void;
  handlePointerUp: (event: PointerEvent<HTMLDivElement>) => void;
  handlePointerLeave: () => void;
  handleHourKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  handleMinuteKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  handleClockKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}
