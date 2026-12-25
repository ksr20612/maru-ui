import normalizeClockTime from './normalizeClockTime';

describe('normalizeClockTime', () => {
  it('keeps values already in range', () => {
    expect(normalizeClockTime({ hour: 15, minute: 30 })).toEqual({ hour: 15, minute: 30 });
  });

  it('wraps hour and minute into valid ranges', () => {
    expect(normalizeClockTime({ hour: 24, minute: 60 })).toEqual({ hour: 0, minute: 0 });
    expect(normalizeClockTime({ hour: -1, minute: -5 })).toEqual({ hour: 23, minute: 55 });
    expect(normalizeClockTime({ hour: 25.4, minute: 12.6 })).toEqual({ hour: 1, minute: 13 });
  });
});
