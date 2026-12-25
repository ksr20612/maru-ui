'use client';

import { useState } from 'react';

import type { RadialMenuItem } from '@maru-ui/radial-menu';
import { RadialMenu } from '@maru-ui/radial-menu';
import '@maru-ui/radial-menu/styles';

const items: RadialMenuItem[] = [
  { id: 'copy', label: '복사' },
  { id: 'paste', label: '붙여넣기' },
  { id: 'cut', label: '잘라내기' },
  { id: 'share', label: '공유' },
  { id: 'edit', label: '편집' },
  { id: 'star', label: '즐겨찾기' },
];

export function RadialMenuLabelOnlyDemo() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="not-prose flex w-full flex-col items-center gap-4 bg-white py-6">
      <RadialMenu
        items={items}
        showLabels
        closeOnSelect={false}
        closeOnOutsidePointer={false}
        value={selected}
        onValueChange={setSelected}
      />
      <p className="text-sm text-neutral-500">선택: {selected ?? '-'}</p>
    </div>
  );
}
