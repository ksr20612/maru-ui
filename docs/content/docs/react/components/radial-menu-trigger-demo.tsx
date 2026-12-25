'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import type { RadialMenuItem } from '@maru-ui/radial-menu';
import { RadialMenu } from '@maru-ui/radial-menu';
import '@maru-ui/radial-menu/styles';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const items: RadialMenuItem[] = [
  {
    id: 'copy',
    label: '복사',
    icon: (
      <Icon>
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </Icon>
    ),
  },
  {
    id: 'paste',
    label: '붙여넣기',
    icon: (
      <Icon>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" />
      </Icon>
    ),
  },
  {
    id: 'cut',
    label: '잘라내기',
    icon: (
      <Icon>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
      </Icon>
    ),
  },
  {
    id: 'share',
    label: '공유',
    icon: (
      <Icon>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
      </Icon>
    ),
  },
];

export function RadialMenuTriggerDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="not-prose flex min-h-[420px] w-full flex-col items-center gap-4 bg-white pt-8">
      <RadialMenu
        items={[...items, { id: 'edit', label: '편집' }, { id: 'star', label: '즐겨찾기' }]}
        open={open}
        onOpenChange={setOpen}
        onValueChange={setSelected}
        trigger={
          <button
            type="button"
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
          >
            메뉴 열기
          </button>
        }
      />
      <p className="text-sm text-neutral-500">선택: {selected ?? '-'}</p>
    </div>
  );
}
