'use client';

import { useState } from 'react';

import type {
  ClockTimePickerPanelRenderProps,
  ClockTimePickerPeriodRenderProps,
} from '@maru-ui/clock-time-picker';
import { ClockTimePicker } from '@maru-ui/clock-time-picker';
import '@maru-ui/clock-time-picker/styles';

function CustomPanel(props: ClockTimePickerPanelRenderProps) {
  const hourProps = { ...props.getHourSpinbuttonProps(), className: undefined };
  const minuteProps = { ...props.getMinuteSpinbuttonProps(), className: undefined };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 8,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <button
        {...hourProps}
        style={{
          border: 0,
          background: 'transparent',
          color: props.activeHand === 'hour' ? '#111' : '#999',
          fontSize: 28,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {props.displayHour.toString().padStart(2, '0')}
      </button>
      <span style={{ fontSize: 24, color: '#999' }}>:</span>
      <button
        {...minuteProps}
        style={{
          border: 0,
          background: 'transparent',
          color: props.activeHand === 'minute' ? '#111' : '#999',
          fontSize: 28,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {props.displayMinute.toString().padStart(2, '0')}
      </button>
    </div>
  );
}

function CustomPeriod(props: ClockTimePickerPeriodRenderProps) {
  const amProps = { ...props.getPeriodButtonProps('am'), className: undefined };
  const pmProps = { ...props.getPeriodButtonProps('pm'), className: undefined };

  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <button
        {...amProps}
        style={{
          border: 0,
          borderRadius: 999,
          padding: '6px 10px',
          background: props.period === 'am' ? '#111' : '#eee',
          color: props.period === 'am' ? '#fff' : '#666',
          cursor: 'pointer',
        }}
      >
        AM
      </button>
      <button
        {...pmProps}
        style={{
          border: 0,
          borderRadius: 999,
          padding: '6px 10px',
          background: props.period === 'pm' ? '#111' : '#eee',
          color: props.period === 'pm' ? '#fff' : '#666',
          cursor: 'pointer',
        }}
      >
        PM
      </button>
    </div>
  );
}

export function ClockTimePickerCustomPanelDemo() {
  const [value, setValue] = useState({ hour: 15, minute: 30 });

  return (
    <div className="not-prose flex w-full justify-center bg-white py-4">
      <ClockTimePicker
        value={value}
        onChange={setValue}
        renderPanel={CustomPanel}
        renderPeriod={CustomPeriod}
      />
    </div>
  );
}
