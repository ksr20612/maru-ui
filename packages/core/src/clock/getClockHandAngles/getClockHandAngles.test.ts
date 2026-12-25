import getClockHandAngles from './getClockHandAngles';

describe('getClockHandAngles', () => {
  it('places 12:00 at the top', () => {
    expect(getClockHandAngles({ hour: 0, minute: 0 })).toEqual({ hourAngle: 0, minuteAngle: 0 });
    expect(getClockHandAngles({ hour: 12, minute: 0 })).toEqual({ hourAngle: 0, minuteAngle: 0 });
  });

  it('interpolates the hour hand with minutes', () => {
    expect(getClockHandAngles({ hour: 3, minute: 0 })).toEqual({ hourAngle: 90, minuteAngle: 0 });
    expect(getClockHandAngles({ hour: 3, minute: 30 })).toEqual({
      hourAngle: 105,
      minuteAngle: 180,
    });
    expect(getClockHandAngles({ hour: 15, minute: 30 })).toEqual({
      hourAngle: 105,
      minuteAngle: 180,
    });
  });
});
