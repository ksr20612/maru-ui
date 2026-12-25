import type { ButtonHTMLAttributes, HTMLAttributes, PointerEvent, ReactNode } from 'react';
import { useRef } from 'react';

import { getClockNumbers } from '@maru-ui/core';

import {
  formatClockValueText,
  formatDisplayHour,
  formatDisplayMinute,
  getClockNumberOffset,
} from '../hook/ClockTimePicker.utils';
import { useClockTimePicker } from '../hook/index';
import type { ClockHand, ClockPeriod, ClockTimeValue } from '../hook/types';
import './styles.css';

export interface ClockTimePickerPanelRenderProps {
  value: ClockTimeValue;
  hour12: boolean;
  displayHour: number;
  displayMinute: number;
  period: ClockPeriod;
  activeHand: ClockHand;
  setActiveHand: (hand: ClockHand) => void;
  getHourSpinbuttonProps: () => HTMLAttributes<HTMLButtonElement>;
  getMinuteSpinbuttonProps: () => HTMLAttributes<HTMLButtonElement>;
}

export interface ClockTimePickerPeriodRenderProps {
  period: ClockPeriod;
  setPeriod: (period: ClockPeriod) => void;
  getPeriodButtonProps: (period: ClockPeriod) => ButtonHTMLAttributes<HTMLButtonElement>;
}

export interface ClockTimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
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
  /** 시/분 패널 표시 여부. 기본 true */
  showPanel?: boolean;
  /** 시/분 패널을 직접 렌더링 */
  renderPanel?: (props: ClockTimePickerPanelRenderProps) => ReactNode;
  /** 오전/오후 패널을 직접 렌더링 */
  renderPeriod?: (props: ClockTimePickerPeriodRenderProps) => ReactNode;
}

export default function ClockTimePicker({
  value,
  onChange,
  hour12 = true,
  minuteStep = 1,
  size = 280,
  showPanel = true,
  renderPanel,
  renderPeriod,
  className,
  ...props
}: ClockTimePickerProps) {
  const {
    value: normalizedValue,
    period,
    displayHour,
    activeHand,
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
    handleClockKeyDown,
  } = useClockTimePicker({
    value,
    onChange,
    hour12,
    minuteStep,
    size,
  });

  const hourButtonRef = useRef<HTMLButtonElement | null>(null);
  const minuteButtonRef = useRef<HTMLButtonElement | null>(null);
  const rootProps = getRootProps();
  const faceProps = getClockFaceProps();
  const numbers = getClockNumbers({ hour12 });
  const selectedHour = normalizedValue.hour;
  const isInnerHour = !hour12 && (selectedHour === 0 || selectedHour >= 13);
  const showPeriod = hour12;
  const showReadout = showPanel || showPeriod;

  const panelProps: ClockTimePickerPanelRenderProps = {
    value: normalizedValue,
    hour12,
    displayHour,
    displayMinute: normalizedValue.minute,
    period,
    activeHand,
    setActiveHand,
    getHourSpinbuttonProps,
    getMinuteSpinbuttonProps,
  };

  const periodProps: ClockTimePickerPeriodRenderProps = {
    period,
    setPeriod,
    getPeriodButtonProps,
  };

  const handleFacePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    faceProps.onPointerUp?.(event);

    if (showPanel && !renderPanel) {
      const target =
        activeHandRef.current === 'hour' ? hourButtonRef.current : minuteButtonRef.current;
      target?.focus();
      return;
    }

    clockRef.current?.focus();
  };

  return (
    <div
      {...props}
      {...rootProps}
      className={[
        rootProps.className,
        className,
        prefersReducedMotion ? 'maru-clock-time-picker--reduced-motion' : '',
        isInnerHour ? 'maru-clock-time-picker--inner-hour' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showReadout && (
        <div className="maru-clock-time-picker__readout">
          {showPanel &&
            (renderPanel ? (
              renderPanel(panelProps)
            ) : (
              <div className="maru-clock-time-picker__segments">
                <button {...getHourSpinbuttonProps()} ref={hourButtonRef}>
                  {formatDisplayHour(normalizedValue.hour, hour12)}
                </button>
                <span className="maru-clock-time-picker__colon" aria-hidden="true">
                  :
                </span>
                <button {...getMinuteSpinbuttonProps()} ref={minuteButtonRef}>
                  {formatDisplayMinute(normalizedValue.minute)}
                </button>
              </div>
            ))}
          {showPeriod &&
            (renderPeriod ? (
              renderPeriod(periodProps)
            ) : (
              <div className="maru-clock-time-picker__periods" role="group" aria-label="오전 오후">
                <button {...getPeriodButtonProps('am')}>오전</button>
                <button {...getPeriodButtonProps('pm')}>오후</button>
              </div>
            ))}
        </div>
      )}
      <div
        ref={clockRef}
        {...faceProps}
        tabIndex={showPanel ? undefined : 0}
        aria-label={showPanel ? undefined : '시계판'}
        onKeyDown={showPanel ? undefined : handleClockKeyDown}
        onPointerUp={handleFacePointerUp}
        onPointerCancel={handleFacePointerUp}
      >
        {numbers.map((item) => {
          const offset = getClockNumberOffset({ index: item.index, ring: item.ring, size });
          const selected =
            activeHand === 'hour' &&
            (hour12 ? toDisplayHour(selectedHour) === item.value : selectedHour === item.hour24);

          return (
            <span
              key={`${item.ring}-${item.value}`}
              className={[
                'maru-clock-time-picker__number',
                item.ring === 'inner' ? 'maru-clock-time-picker__number--inner' : '',
                selected ? 'maru-clock-time-picker__number--selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
            >
              {item.ring === 'inner' && item.value === 0 ? '00' : item.value}
            </span>
          );
        })}
        <div {...getHourHandProps()} />
        <div {...getMinuteHandProps()} />
        <div className="maru-clock-time-picker__center" aria-hidden="true" />
      </div>
      <span className="maru-clock-time-picker__sr-only">
        현재 {formatClockValueText(normalizedValue, hour12)}
      </span>
    </div>
  );
}

function toDisplayHour(hour: number): number {
  return hour % 12 === 0 ? 12 : hour % 12;
}
