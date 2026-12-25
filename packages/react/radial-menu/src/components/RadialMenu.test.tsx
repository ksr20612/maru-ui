import type { ReactElement } from 'react';
import { act, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import RadialMenu from './RadialMenu';
import type { RadialMenuItem } from '../hook/types';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const items: RadialMenuItem[] = [
  { id: 'copy', label: '복사' },
  { id: 'paste', label: '붙여넣기' },
  { id: 'cut', label: '잘라내기', disabled: true },
  { id: 'share', label: '공유' },
];

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
});

function render(element: ReactElement) {
  act(() => root.render(element));
}

function menuItems() {
  return Array.from(container.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
}

function press(key: string) {
  const target = document.activeElement ?? container;
  act(() => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  });
}

function click(element: Element) {
  act(() => {
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
}

describe('RadialMenu', () => {
  it('renders the menu open by default', () => {
    render(<RadialMenu items={items} trigger={<button type="button">열기</button>} />);

    expect(container.querySelector('[role="menu"]')).not.toBeNull();
    expect(container.querySelector('[aria-haspopup="menu"]')?.getAttribute('aria-expanded')).toBe(
      'true',
    );
  });

  it('renders a closed menu without menu items when open is false', () => {
    render(<RadialMenu items={items} open={false} trigger={<button type="button">열기</button>} />);

    expect(container.querySelector('[role="menu"]')).toBeNull();
    expect(container.querySelector('[aria-haspopup="menu"]')?.getAttribute('aria-expanded')).toBe(
      'false',
    );
  });

  it('does not steal focus when mounted open', () => {
    const outside = document.createElement('button');
    document.body.appendChild(outside);
    outside.focus();

    render(<RadialMenu items={items} />);

    expect(document.activeElement).toBe(outside);
    expect(menuItems().map((item) => item.tabIndex)).toEqual([0, -1, -1, -1]);
    outside.remove();
  });

  it('renders a donut with one wedge per item and menu semantics when open', () => {
    render(<RadialMenu items={items} />);

    const menu = container.querySelector('[role="menu"]');
    expect(menu?.getAttribute('aria-label')).toBe('원형 메뉴');
    expect(menuItems()).toHaveLength(4);
    expect(menuItems().map((item) => item.getAttribute('aria-label'))).toEqual([
      '복사',
      '붙여넣기',
      '잘라내기',
      '공유',
    ]);

    const paths = Array.from(container.querySelectorAll('path'));
    expect(paths).toHaveLength(4);
    // 도넛 조각은 바깥 호와 안쪽 호를 모두 가집니다.
    expect(paths[0]?.getAttribute('d')?.match(/A /g)).toHaveLength(2);
    expect(container.querySelector('.maru-radial-menu__hub')).not.toBeNull();
  });

  it('asks to open and close from the trigger without changing open by itself', () => {
    const onOpenChange = vi.fn();
    render(
      <RadialMenu
        items={items}
        open={false}
        trigger={<button type="button">열기</button>}
        onOpenChange={onOpenChange}
      />,
    );

    const trigger = container.querySelector('.maru-radial-menu__trigger')!;
    click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(true, 'trigger');
    // controlled이므로 부모가 open을 바꾸기 전까지 닫혀 있습니다.
    expect(container.querySelector('[role="menu"]')).toBeNull();

    render(
      <RadialMenu
        items={items}
        open
        trigger={<button type="button">열기</button>}
        onOpenChange={onOpenChange}
      />,
    );
    click(container.querySelector('.maru-radial-menu__trigger')!);
    expect(onOpenChange).toHaveBeenLastCalledWith(false, 'trigger');
    expect(container.querySelector('[role="menu"]')).not.toBeNull();
  });

  it('toggles through a controlled parent', () => {
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <RadialMenu
          items={items}
          open={open}
          onOpenChange={setOpen}
          trigger={<button type="button">열기</button>}
        />
      );
    }
    render(<Controlled />);

    const trigger = container.querySelector('.maru-radial-menu__trigger')!;
    click(trigger);
    expect(container.querySelector('[role="menu"]')).not.toBeNull();
    expect(document.activeElement).toBe(menuItems()[0]);

    click(trigger);
    expect(container.querySelector('[role="menu"]')?.getAttribute('data-state')).toBe('closing');
  });

  it('does not mark a selection unless the parent updates value', () => {
    render(<RadialMenu items={items} closeOnSelect={false} />);

    click(menuItems()[1]!);

    expect(menuItems()[1]?.getAttribute('data-selected')).toBeNull();
  });

  it('selects an item on click, reports it, and closes', () => {
    const onSelect = vi.fn();
    const onValueChange = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <RadialMenu
        items={items}
        closeOnOutsidePointer={false}
        onSelect={onSelect}
        onValueChange={onValueChange}
        onOpenChange={onOpenChange}
      />,
    );

    click(menuItems()[1]!);

    expect(onSelect).toHaveBeenCalledWith(items[1], 1);
    expect(onValueChange).toHaveBeenCalledWith('paste');
    expect(onOpenChange).toHaveBeenCalledWith(false, 'select');
  });

  it('selects an item when its wedge is clicked', () => {
    const onSelect = vi.fn();
    render(<RadialMenu items={items} closeOnSelect={false} onSelect={onSelect} />);

    click(container.querySelectorAll('.maru-radial-menu__slice')[3]!);

    expect(onSelect).toHaveBeenCalledWith(items[3], 3);

    render(<RadialMenu items={items} value="share" closeOnSelect={false} onSelect={onSelect} />);
    expect(menuItems()[3]?.getAttribute('data-selected')).toBe('true');
  });

  it('ignores clicks on disabled items and marks them aria-disabled', () => {
    const onSelect = vi.fn();
    render(<RadialMenu items={items} onSelect={onSelect} />);

    const disabled = menuItems()[2]!;
    expect(disabled.getAttribute('aria-disabled')).toBe('true');

    click(disabled);
    click(container.querySelectorAll('.maru-radial-menu__slice')[2]!);

    expect(onSelect).not.toHaveBeenCalled();
    expect(container.querySelector('[role="menu"]')).not.toBeNull();
  });

  it('moves focus around the ring with arrow keys, skipping disabled items', () => {
    render(<RadialMenu items={items} closeOnOutsidePointer={false} />);

    act(() => menuItems()[0]!.focus());
    expect(document.activeElement).toBe(menuItems()[0]);

    press('ArrowRight');
    expect(document.activeElement).toBe(menuItems()[1]);

    // 잘라내기(disabled)를 건너뜁니다.
    press('ArrowDown');
    expect(document.activeElement).toBe(menuItems()[3]);

    press('ArrowRight');
    expect(document.activeElement).toBe(menuItems()[0]);

    press('ArrowLeft');
    expect(document.activeElement).toBe(menuItems()[3]);

    press('Home');
    expect(document.activeElement).toBe(menuItems()[0]);

    press('End');
    expect(document.activeElement).toBe(menuItems()[3]);
  });

  it('selects the focused item with Enter or Space', () => {
    const onSelect = vi.fn();
    render(<RadialMenu items={items} closeOnSelect={false} onSelect={onSelect} />);

    act(() => menuItems()[0]!.focus());
    press('ArrowRight');
    press('Enter');
    expect(onSelect).toHaveBeenLastCalledWith(items[1], 1);

    press(' ');
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it('closes on Escape', () => {
    const onOpenChange = vi.fn();
    render(<RadialMenu items={items} onOpenChange={onOpenChange} />);

    act(() => menuItems()[0]!.focus());
    press('Escape');

    expect(onOpenChange).toHaveBeenCalledWith(false, 'escape');
  });

  it('closes when a pointer goes down outside the menu', () => {
    const onOpenChange = vi.fn();
    render(<RadialMenu items={items} onOpenChange={onOpenChange} />);

    act(() => {
      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });

    expect(onOpenChange).toHaveBeenCalledWith(false, 'outside');
  });

  it('uses roving tabindex so only the active item is tabbable', () => {
    render(<RadialMenu items={items} closeOnOutsidePointer={false} />);

    expect(menuItems().map((item) => item.tabIndex)).toEqual([0, -1, -1, -1]);

    act(() => menuItems()[0]!.focus());
    press('ArrowRight');
    expect(menuItems().map((item) => item.tabIndex)).toEqual([-1, 0, -1, -1]);
  });

  it('previews the hovered item label in the center hub', () => {
    render(<RadialMenu items={items} closeOnOutsidePointer={false} />);

    const hub = container.querySelector('.maru-radial-menu__hub')!;
    expect(hub.textContent).toBe('');

    act(() => {
      menuItems()[1]!.dispatchEvent(new Event('pointerover', { bubbles: true }));
      menuItems()[1]!.dispatchEvent(
        Object.assign(new Event('pointerenter', { bubbles: false }), {}),
      );
    });

    expect(hub.textContent).toContain('붙여넣기');
  });

  it('keeps the menu mounted during the closing animation and unmounts afterwards', () => {
    vi.useFakeTimers();
    render(<RadialMenu items={items} open closeOnOutsidePointer={false} />);
    render(<RadialMenu items={items} open={false} closeOnOutsidePointer={false} />);

    const menu = container.querySelector('[role="menu"]');
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute('data-state')).toBe('closing');

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(container.querySelector('[role="menu"]')).toBeNull();

    render(<RadialMenu items={items} open closeOnOutsidePointer={false} />);
    expect(container.querySelector('[role="menu"]')?.getAttribute('data-state')).toBe('open');
  });

  it('cancels the closing animation when reopened before it finishes', () => {
    vi.useFakeTimers();
    render(<RadialMenu items={items} open closeOnOutsidePointer={false} />);
    render(<RadialMenu items={items} open={false} closeOnOutsidePointer={false} />);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    render(<RadialMenu items={items} open closeOnOutsidePointer={false} />);
    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(container.querySelector('[role="menu"]')?.getAttribute('data-state')).toBe('open');
  });

  it('supports controlled open state', () => {
    render(<RadialMenu items={items} open={false} trigger={<button type="button">열기</button>} />);
    click(container.querySelector('.maru-radial-menu__trigger')!);

    // controlled이므로 부모가 open을 바꾸기 전까지 닫혀 있습니다.
    expect(container.querySelector('[role="menu"]')).toBeNull();

    render(<RadialMenu items={items} open trigger={<button type="button">열기</button>} />);
    expect(container.querySelector('[role="menu"]')).not.toBeNull();
  });

  it('returns focus to the trigger after closing with Escape', () => {
    vi.useFakeTimers();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <RadialMenu
          items={items}
          open={open}
          onOpenChange={setOpen}
          trigger={<button type="button">열기</button>}
        />
      );
    }
    render(<Controlled />);

    const trigger = container.querySelector<HTMLButtonElement>(
      '.maru-radial-menu__trigger button',
    )!;
    act(() => trigger.focus());
    click(container.querySelector('.maru-radial-menu__trigger')!);
    expect(document.activeElement).toBe(menuItems()[0]);

    press('Escape');
    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(container.querySelector('[role="menu"]')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
