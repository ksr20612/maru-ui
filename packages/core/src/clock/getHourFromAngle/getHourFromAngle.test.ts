import getHourFromAngle from './getHourFromAngle';

describe('getHourFromAngle', () => {
  it('snaps 12-hour angles and keeps the current period', () => {
    expect(getHourFromAngle({ angle: 0, hour12: true, period: 'am' })).toBe(0);
    expect(getHourFromAngle({ angle: 0, hour12: true, period: 'pm' })).toBe(12);
    expect(getHourFromAngle({ angle: 90, hour12: true, period: 'pm' })).toBe(15);
    expect(getHourFromAngle({ angle: 14, hour12: true, period: 'am' })).toBe(0);
    expect(getHourFromAngle({ angle: 16, hour12: true, period: 'am' })).toBe(1);
  });

  it('uses outer and inner rings in 24-hour mode', () => {
    expect(getHourFromAngle({ angle: 0, hour12: false, isInnerRing: false })).toBe(12);
    expect(getHourFromAngle({ angle: 0, hour12: false, isInnerRing: true })).toBe(0);
    expect(getHourFromAngle({ angle: 30, hour12: false, isInnerRing: false })).toBe(1);
    expect(getHourFromAngle({ angle: 30, hour12: false, isInnerRing: true })).toBe(13);
    expect(getHourFromAngle({ angle: 330, hour12: false, isInnerRing: true })).toBe(23);
  });
});
