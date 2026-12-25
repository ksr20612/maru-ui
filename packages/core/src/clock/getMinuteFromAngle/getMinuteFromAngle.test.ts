import getMinuteFromAngle from './getMinuteFromAngle';

describe('getMinuteFromAngle', () => {
  it('maps angles to minutes', () => {
    expect(getMinuteFromAngle({ angle: 0 })).toBe(0);
    expect(getMinuteFromAngle({ angle: 90 })).toBe(15);
    expect(getMinuteFromAngle({ angle: 180 })).toBe(30);
    expect(getMinuteFromAngle({ angle: 359 })).toBe(0);
  });

  it('applies minuteStep', () => {
    expect(getMinuteFromAngle({ angle: 48, minuteStep: 5 })).toBe(10);
  });
});
