import getClockAngle from './getClockAngle';

describe('getClockAngle', () => {
  it('maps cardinal directions with 12 o’clock as 0°', () => {
    expect(getClockAngle({ x: 0, y: -10 })).toBeCloseTo(0);
    expect(getClockAngle({ x: 10, y: 0 })).toBeCloseTo(90);
    expect(getClockAngle({ x: 0, y: 10 })).toBeCloseTo(180);
    expect(getClockAngle({ x: -10, y: 0 })).toBeCloseTo(270);
  });
});
