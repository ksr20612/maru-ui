import getClockNumbers from './getClockNumbers';

describe('getClockNumbers', () => {
  it('returns 12 outer numbers for 12-hour mode', () => {
    const numbers = getClockNumbers({ hour12: true });

    expect(numbers).toHaveLength(12);
    expect(numbers[0]).toEqual({ value: 12, hour24: 0, ring: 'outer', index: 0 });
    expect(numbers[3]).toEqual({ value: 3, hour24: 3, ring: 'outer', index: 3 });
  });

  it('returns outer and inner rings for 24-hour mode', () => {
    const numbers = getClockNumbers({ hour12: false });

    expect(numbers).toHaveLength(24);
    expect(numbers[0]).toEqual({ value: 12, hour24: 12, ring: 'outer', index: 0 });
    expect(numbers[12]).toEqual({ value: 0, hour24: 0, ring: 'inner', index: 0 });
    expect(numbers[13]).toEqual({ value: 13, hour24: 13, ring: 'inner', index: 1 });
  });
});
