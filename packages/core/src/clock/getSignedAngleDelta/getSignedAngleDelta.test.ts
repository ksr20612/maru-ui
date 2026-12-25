import getSignedAngleDelta from './getSignedAngleDelta';

describe('getSignedAngleDelta', () => {
  it('returns clockwise positive deltas', () => {
    expect(getSignedAngleDelta({ from: 10, to: 40 })).toBe(30);
  });

  it('returns counter-clockwise negative deltas', () => {
    expect(getSignedAngleDelta({ from: 40, to: 10 })).toBe(-30);
  });

  it('uses the shortest path across 12 o’clock', () => {
    expect(getSignedAngleDelta({ from: 350, to: 10 })).toBe(20);
    expect(getSignedAngleDelta({ from: 10, to: 350 })).toBe(-20);
  });
});
