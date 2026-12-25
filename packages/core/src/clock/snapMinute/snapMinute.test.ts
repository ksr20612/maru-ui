import snapMinute from './snapMinute';

describe('snapMinute', () => {
  it('returns the minute when step is 1', () => {
    expect(snapMinute({ minute: 17 })).toBe(17);
  });

  it('snaps to the nearest step and wraps 60 to 0', () => {
    expect(snapMinute({ minute: 7, minuteStep: 5 })).toBe(5);
    expect(snapMinute({ minute: 8, minuteStep: 5 })).toBe(10);
    expect(snapMinute({ minute: 58, minuteStep: 5 })).toBe(0);
  });

  it('clamps invalid steps into 1–30', () => {
    expect(snapMinute({ minute: 10, minuteStep: 0 })).toBe(10);
    expect(snapMinute({ minute: 40, minuteStep: 90 })).toBe(30);
  });
});
