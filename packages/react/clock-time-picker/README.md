# @maru-ui/clock-time-picker

A clock-style time picker. Drag the hour and minute hands to choose a time, and use the same behavior through a headless hook.

## Installation

```bash
pnpm add @maru-ui/clock-time-picker react react-dom
```

- **Peer dependencies**: React 17, 18 or 19

## Loading styles

You must import the package styles once to use the component.

```ts
import '@maru-ui/clock-time-picker/styles';
```

If you only use the headless hook (`useClockTimePicker`) and build your own markup and styles, you can omit this import.

---

## Usage

### ClockTimePicker component

```tsx
import { useState } from 'react';
import '@maru-ui/clock-time-picker/styles';
import { ClockTimePicker } from '@maru-ui/clock-time-picker';

function MyTimePicker() {
  const [value, setValue] = useState({ hour: 15, minute: 30 });

  return <ClockTimePicker value={value} onChange={setValue} />;
}
```

**ClockTimePicker props**

| Prop           | Type                               | Default | Description                           |
| -------------- | ---------------------------------- | ------- | ------------------------------------- |
| `value`        | `{ hour: number; minute: number }` | —       | Current time. `hour` is always 0–23   |
| `onChange`     | `(value) => void`                  | —       | Called when the selected time changes |
| `hour12`       | `boolean`                          | `true`  | 12-hour clock with AM/PM toggle       |
| `minuteStep`   | `number`                           | `1`     | Minute snap interval                  |
| `size`         | `number`                           | `280`   | Clock face diameter in px             |
| `showPanel`    | `boolean`                          | `true`  | Whether to show the hour/minute panel |
| `renderPanel`  | `(props) => ReactNode`             | —       | Custom hour/minute panel renderer     |
| `renderPeriod` | `(props) => ReactNode`             | —       | Custom AM/PM panel renderer           |
| (rest)         | `HTMLAttributes<HTMLDivElement>`   | —       | Passed through to the wrapper div     |

`hour` is stored in 24-hour form even when `hour12` is `true`. For example, 3:30 PM is `{ hour: 15, minute: 30 }`.

Grab the hour or minute hand to rotate it. When the hands overlap, the inner part selects the hour hand and the outer part selects the minute hand. You can also select the hour or minute segment, then drag anywhere on the clock face. Rotating the minute hand past 12 advances or rewinds the hour, like setting a real clock.

Set `showPanel={false}` to hide the hour/minute panel. In 12-hour mode the AM/PM panel stays visible. Use `renderPanel` and `renderPeriod` to replace those panels. When the hour/minute panel is hidden, focus the clock face and use Left/Right to choose hour or minute, then Up/Down to change the value.

---

### Headless: useClockTimePicker

```tsx
import { useClockTimePicker } from '@maru-ui/clock-time-picker/hook';

function CustomClock() {
  const { clockRef, getRootProps, getClockFaceProps, getHourHandProps, getMinuteHandProps } =
    useClockTimePicker({
      value: { hour: 15, minute: 30 },
      onChange: (next) => console.log(next),
    });

  return (
    <div {...getRootProps()}>
      <div ref={clockRef} {...getClockFaceProps()}>
        <div {...getHourHandProps()} />
        <div {...getMinuteHandProps()} />
      </div>
    </div>
  );
}
```

---

## CSS variables (theming)

| Variable                                   | Description             | Default   |
| ------------------------------------------ | ----------------------- | --------- |
| `--maru-clock-time-picker-size`            | Clock face diameter     | `280px`   |
| `--maru-clock-time-picker-face-bg`         | Clock face background   | `#f3f3f3` |
| `--maru-clock-time-picker-text`            | Secondary text color    | `#666`    |
| `--maru-clock-time-picker-text-strong`     | Primary text color      | `#111`    |
| `--maru-clock-time-picker-accent`          | Active segment / number | `#111`    |
| `--maru-clock-time-picker-accent-contrast` | Text on accent          | `#fff`    |
| `--maru-clock-time-picker-hand`            | Active hand color       | `#111`    |
| `--maru-clock-time-picker-hand-muted`      | Inactive hand color     | `#9a9a9a` |

---

## Package entry points

| Path                                | Contents             |
| ----------------------------------- | -------------------- |
| `@maru-ui/clock-time-picker`        | `ClockTimePicker`    |
| `@maru-ui/clock-time-picker/hook`   | `useClockTimePicker` |
| `@maru-ui/clock-time-picker/styles` | Default styles CSS   |
