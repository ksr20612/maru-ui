import getNextRadialIndexByKey from './getNextRadialIndexByKey';

describe('getNextRadialIndexByKey', () => {
  it('moves clockwise and wraps around', () => {
    expect(getNextRadialIndexByKey({ key: 'ArrowRight', currentIndex: 0, count: 4 })).toBe(1);
    expect(getNextRadialIndexByKey({ key: 'ArrowDown', currentIndex: 3, count: 4 })).toBe(0);
  });

  it('moves counter-clockwise and wraps around', () => {
    expect(getNextRadialIndexByKey({ key: 'ArrowLeft', currentIndex: 0, count: 4 })).toBe(3);
    expect(getNextRadialIndexByKey({ key: 'ArrowUp', currentIndex: 2, count: 4 })).toBe(1);
  });

  it('skips disabled slices', () => {
    const disabled = [false, true, true, false];

    expect(
      getNextRadialIndexByKey({ key: 'ArrowRight', currentIndex: 0, count: 4, disabled }),
    ).toBe(3);
    expect(getNextRadialIndexByKey({ key: 'ArrowLeft', currentIndex: 0, count: 4, disabled })).toBe(
      3,
    );
  });

  it('starts from the first or last enabled slice when nothing is active', () => {
    const disabled = [true, false, false, true];

    expect(
      getNextRadialIndexByKey({ key: 'ArrowRight', currentIndex: -1, count: 4, disabled }),
    ).toBe(1);
    expect(
      getNextRadialIndexByKey({ key: 'ArrowLeft', currentIndex: -1, count: 4, disabled }),
    ).toBe(2);
  });

  it('jumps to the first and last enabled slice on Home and End', () => {
    const disabled = [true, false, false, true];

    expect(getNextRadialIndexByKey({ key: 'Home', currentIndex: 2, count: 4, disabled })).toBe(1);
    expect(getNextRadialIndexByKey({ key: 'End', currentIndex: 1, count: 4, disabled })).toBe(2);
  });

  it('keeps the current index for unsupported keys or when every slice is disabled', () => {
    expect(getNextRadialIndexByKey({ key: 'a', currentIndex: 1, count: 4 })).toBe(1);
    expect(
      getNextRadialIndexByKey({
        key: 'ArrowRight',
        currentIndex: 1,
        count: 2,
        disabled: [true, true],
      }),
    ).toBe(1);
  });
});
