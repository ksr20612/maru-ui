import { useState } from 'react';
import type { ReactNode } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import type { RadialMenuItem } from '../hook/types';
import RadialMenu from './RadialMenu';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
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

const icons = {
  copy: (
    <Icon>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </Icon>
  ),
  paste: (
    <Icon>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </Icon>
  ),
  cut: (
    <Icon>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
    </Icon>
  ),
  share: (
    <Icon>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </Icon>
  ),
  edit: (
    <Icon>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </Icon>
  ),
  trash: (
    <Icon>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    </Icon>
  ),
  star: (
    <Icon>
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1Z" />
    </Icon>
  ),
  download: (
    <Icon>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
    </Icon>
  ),
};

const fourItems: RadialMenuItem[] = [
  { id: 'copy', label: '복사', icon: icons.copy },
  { id: 'paste', label: '붙여넣기', icon: icons.paste },
  { id: 'cut', label: '잘라내기', icon: icons.cut },
  { id: 'share', label: '공유', icon: icons.share },
];

const sixItems: RadialMenuItem[] = [
  ...fourItems,
  { id: 'edit', label: '편집', icon: icons.edit },
  { id: 'star', label: '즐겨찾기', icon: icons.star },
];

const eightItems: RadialMenuItem[] = [
  ...sixItems,
  { id: 'download', label: '다운로드', icon: icons.download },
  { id: 'trash', label: '삭제', icon: icons.trash },
];

const meta: Meta<typeof RadialMenu> = {
  title: 'Components/RadialMenu',
  component: RadialMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'number', min: 180, max: 420 },
      description: '메뉴 지름(px)',
    },
    innerRadius: {
      control: { type: 'number', min: 20, max: 120 },
      description: '가운데 구멍 반지름(px)',
    },
    startAngle: {
      control: { type: 'number', min: -180, max: 180 },
      description: '첫 번째 조각의 중심 각도',
    },
    gap: {
      control: { type: 'number', min: 0, max: 20 },
      description: '조각 사이 간격(°)',
    },
    closeOnSelect: {
      control: 'boolean',
      description: '선택 후 닫을지 여부',
    },
    showLabels: {
      control: 'boolean',
      description: '조각 안 라벨 표시 여부',
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function SelectedLabel({ value }: { value: string | null }) {
  return (
    <div style={{ color: '#555', backgroundColor: '#eee', padding: 8, borderRadius: 4 }}>
      Selected: {value ?? '-'}
    </div>
  );
}

function TriggerButton({ children = '메뉴 열기' }: { children?: ReactNode }) {
  return (
    <button
      type="button"
      style={{
        padding: '10px 16px',
        border: 0,
        borderRadius: 10,
        background: '#111',
        color: '#fff',
        font: 'inherit',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}

function StandaloneDemo(props: Partial<React.ComponentProps<typeof RadialMenu>>) {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <SelectedLabel value={value} />
      <RadialMenu
        items={fourItems}
        closeOnSelect={false}
        closeOnOutsidePointer={false}
        {...props}
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}

function TriggerDemo(props: Partial<React.ComponentProps<typeof RadialMenu>>) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | null>(null);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        minHeight: 420,
        paddingTop: 24,
      }}
    >
      <SelectedLabel value={value} />
      <RadialMenu
        items={sixItems}
        {...props}
        open={open}
        onOpenChange={setOpen}
        value={value}
        onValueChange={setValue}
        trigger={<TriggerButton>{open ? '메뉴 닫기' : '메뉴 열기'}</TriggerButton>}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <StandaloneDemo {...args} />,
  args: {
    items: fourItems,
    size: 280,
    gap: 3,
    startAngle: 0,
  },
};

export const WithTrigger: Story = {
  render: (args) => <TriggerDemo {...args} />,
  args: {
    items: sixItems,
  },
};

export const FourItems: Story = {
  render: (args) => <StandaloneDemo {...args} items={fourItems} />,
  args: { items: fourItems },
};

export const SixItems: Story = {
  render: (args) => <StandaloneDemo {...args} items={sixItems} />,
  args: { items: sixItems },
};

export const EightItems: Story = {
  render: (args) => <StandaloneDemo {...args} items={eightItems} showLabels={false} />,
  args: { items: eightItems },
};

export const LabelOnly: Story = {
  render: (args) => (
    <StandaloneDemo {...args} items={sixItems.map(({ icon: _icon, ...item }) => item)} showLabels />
  ),
  args: { items: sixItems },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
      {[200, 280, 360].map((size) => (
        <RadialMenu
          key={size}
          items={fourItems}
          size={size}
          closeOnSelect={false}
          closeOnOutsidePointer={false}
        />
      ))}
    </div>
  ),
};

export const DisabledItems: Story = {
  render: (args) => (
    <StandaloneDemo
      {...args}
      items={sixItems.map((item) =>
        item.id === 'paste' || item.id === 'star' ? { ...item, disabled: true } : item,
      )}
    />
  ),
  args: { items: sixItems },
};

export const RotatedStartAngle: Story = {
  render: (args) => <StandaloneDemo {...args} items={fourItems} startAngle={45} gap={6} />,
  args: { items: fourItems, startAngle: 45 },
};

export const CustomCenter: Story = {
  render: (args) => (
    <StandaloneDemo
      {...args}
      renderCenter={({ item }) => (
        <span style={{ fontSize: 13, fontWeight: 700, textAlign: 'center' }}>
          {item ? `▶ ${item.label}` : '선택하세요'}
        </span>
      )}
    />
  ),
  args: { items: fourItems },
};

export const ReducedMotion: Story = {
  render: (args) => <StandaloneDemo {...args} className="maru-radial-menu--reduced-motion" />,
  args: { items: sixItems },
  parameters: {
    docs: {
      description: {
        story:
          'OS의 애니메이션 줄이기 설정이 켜져 있으면 자동으로 애니메이션이 꺼집니다. 이 스토리는 같은 상태를 클래스로 흉내 냅니다.',
      },
    },
  },
};
