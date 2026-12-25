import toHour24 from './toHour24';

describe('toHour24', () => {
  it('converts AM hours', () => {
    expect(toHour24({ hour12: 12, period: 'am' })).toBe(0);
    expect(toHour24({ hour12: 1, period: 'am' })).toBe(1);
    expect(toHour24({ hour12: 11, period: 'am' })).toBe(11);
  });

  it('converts PM hours', () => {
    expect(toHour24({ hour12: 12, period: 'pm' })).toBe(12);
    expect(toHour24({ hour12: 1, period: 'pm' })).toBe(13);
    expect(toHour24({ hour12: 11, period: 'pm' })).toBe(23);
  });
});
