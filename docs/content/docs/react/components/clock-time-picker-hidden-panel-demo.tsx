'use client';

import { useState } from 'react';

import { ClockTimePicker } from '@maru-ui/clock-time-picker';
import '@maru-ui/clock-time-picker/styles';

export function ClockTimePickerHiddenPanelDemo() {
  const [value, setValue] = useState({ hour: 15, minute: 30 });

  return (
    <div className="not-prose flex w-full justify-center bg-white py-4">
      <ClockTimePicker value={value} onChange={setValue} showPanel={false} />
    </div>
  );
}
