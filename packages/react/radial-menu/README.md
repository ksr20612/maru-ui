# @maru-ui/radial-menu

An animated donut-shaped radial menu. Items are laid out as wedges around a ring, and the same behavior is available through a headless hook.

## Installation

```bash
pnpm add @maru-ui/radial-menu react react-dom
```

- **Peer dependencies**: React 17, 18 or 19

## Loading styles

You must import the package styles once to use the component.

```ts
import '@maru-ui/radial-menu/styles';
```

## Usage

```tsx
import { useState } from 'react';
import { RadialMenu } from '@maru-ui/radial-menu';
import '@maru-ui/radial-menu/styles';

const items = [
  { id: 'copy', label: '복사' },
  { id: 'paste', label: '붙여넣기' },
  { id: 'cut', label: '잘라내기' },
  { id: 'share', label: '공유' },
];

export function Example() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <RadialMenu
      items={items}
      open={open}
      onOpenChange={setOpen}
      trigger={<button type="button">메뉴 열기</button>}
      value={selected}
      onValueChange={setSelected}
    />
  );
}
```

## Package entry points

| Path                          | Contents           |
| ----------------------------- | ------------------ |
| `@maru-ui/radial-menu`        | `RadialMenu`       |
| `@maru-ui/radial-menu/hook`   | `useRadialMenu`    |
| `@maru-ui/radial-menu/styles` | Default styles CSS |
