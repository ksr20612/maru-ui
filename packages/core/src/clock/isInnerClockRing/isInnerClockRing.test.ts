import isInnerClockRing from './isInnerClockRing';

describe('isInnerClockRing', () => {
  it('returns false when radius is non-positive', () => {
    expect(isInnerClockRing({ x: 0, y: 0, radius: 0 })).toBe(false);
  });

  it('detects inner and outer rings by distance from center', () => {
    expect(isInnerClockRing({ x: 0, y: -20, radius: 100 })).toBe(true);
    expect(isInnerClockRing({ x: 0, y: -80, radius: 100 })).toBe(false);
  });
});
