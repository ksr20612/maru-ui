import resolveRadialIndexFromPointer from './resolveRadialIndexFromPointer';

const base = { count: 4, innerRadius: 40, outerRadius: 100, gap: 0 };

describe('resolveRadialIndexFromPointer', () => {
  it('maps cardinal directions to slices centered at 12, 3, 6 and 9 o’clock', () => {
    expect(resolveRadialIndexFromPointer({ ...base, x: 0, y: -70 })).toBe(0);
    expect(resolveRadialIndexFromPointer({ ...base, x: 70, y: 0 })).toBe(1);
    expect(resolveRadialIndexFromPointer({ ...base, x: 0, y: 70 })).toBe(2);
    expect(resolveRadialIndexFromPointer({ ...base, x: -70, y: 0 })).toBe(3);
  });

  it('returns null inside the center dead-zone and outside the ring', () => {
    expect(resolveRadialIndexFromPointer({ ...base, x: 0, y: -20 })).toBeNull();
    expect(resolveRadialIndexFromPointer({ ...base, x: 0, y: 0 })).toBeNull();
    expect(resolveRadialIndexFromPointer({ ...base, x: 0, y: -120 })).toBeNull();
  });

  it('returns null inside the gap between slices', () => {
    // 4 slices, gap 10° → boundary at 45° sits inside a 10° gap
    const x = 70 * Math.sin(Math.PI / 4);
    const y = -70 * Math.cos(Math.PI / 4);

    expect(resolveRadialIndexFromPointer({ ...base, gap: 10, x, y })).toBeNull();
    expect(resolveRadialIndexFromPointer({ ...base, gap: 0, x, y })).not.toBeNull();
  });

  it('respects startAngle', () => {
    expect(resolveRadialIndexFromPointer({ ...base, startAngle: 90, x: 70, y: 0 })).toBe(0);
  });

  it('returns the only slice for a single-item ring', () => {
    expect(resolveRadialIndexFromPointer({ ...base, count: 1, x: -30, y: 60 })).toBe(0);
  });
});
