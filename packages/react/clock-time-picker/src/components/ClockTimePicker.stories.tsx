import { useEffect, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import type { ClockTimeValue } from '../hook/types';
import ClockTimePicker from './ClockTimePicker';
import type {
  ClockTimePickerPanelRenderProps,
  ClockTimePickerPeriodRenderProps,
  ClockTimePickerProps,
} from './ClockTimePicker';

const meta: Meta<typeof ClockTimePicker> = {
  title: 'Components/ClockTimePicker',
  component: ClockTimePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    hour12: {
      control: 'boolean',
      description: '12시간제 여부',
    },
    minuteStep: {
      control: { type: 'number', min: 1, max: 30 },
      description: '분 스냅 단위',
    },
    size: {
      control: { type: 'number', min: 200, max: 360 },
      description: '시계판 지름(px)',
    },
    showPanel: {
      control: 'boolean',
      description: '시/분 패널 표시 여부',
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function ClockTimePickerForStorybook(
  props: Partial<ClockTimePickerProps> & {
    value?: ClockTimeValue;
    onChange?: (value: ClockTimeValue) => void;
  },
) {
  const [value, setValue] = useState<ClockTimeValue>(props.value ?? { hour: 15, minute: 30 });

  useEffect(() => {
    if (props.value) setValue(props.value);
  }, [props.value]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div
        style={{
          color: '#555',
          backgroundColor: '#eee',
          padding: 8,
          borderRadius: 4,
        }}
      >
        Current: {value.hour.toString().padStart(2, '0')}:{value.minute.toString().padStart(2, '0')}
      </div>
      <ClockTimePicker
        {...props}
        value={value}
        onChange={(next) => {
          setValue(next);
          props.onChange?.(next);
        }}
      />
    </div>
  );
}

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
          color: props.activeHand === 'hour' ? '#fff' : '#aaa',
          fontSize: 28,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {props.displayHour.toString().padStart(2, '0')}
      </button>
      <span style={{ fontSize: 24, color: '#aaa' }}>:</span>
      <button
        {...minuteProps}
        style={{
          border: 0,
          background: 'transparent',
          color: props.activeHand === 'minute' ? '#fff' : '#aaa',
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

export const Default: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} />,
  args: {
    value: { hour: 15, minute: 30 },
    hour12: true,
    minuteStep: 1,
    size: 280,
    showPanel: true,
  },
};

export const Hour24: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} />,
  args: {
    value: { hour: 15, minute: 30 },
    hour12: false,
    minuteStep: 1,
    size: 280,
  },
};

export const MinuteStep5: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} />,
  args: {
    value: { hour: 9, minute: 10 },
    hour12: true,
    minuteStep: 5,
    size: 280,
  },
};

export const HiddenPanel: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} />,
  args: {
    value: { hour: 15, minute: 30 },
    hour12: true,
    minuteStep: 1,
    size: 280,
    showPanel: false,
  },
};

export const CustomPanelRender: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} renderPanel={CustomPanel} />,
  args: {
    value: { hour: 15, minute: 30 },
    hour12: true,
    minuteStep: 1,
    size: 280,
  },
};

export const CustomPeriodRender: Story = {
  render: (args) => <ClockTimePickerForStorybook {...args} renderPeriod={CustomPeriod} />,
  args: {
    value: { hour: 15, minute: 30 },
    hour12: true,
    minuteStep: 1,
    size: 280,
  },
};
