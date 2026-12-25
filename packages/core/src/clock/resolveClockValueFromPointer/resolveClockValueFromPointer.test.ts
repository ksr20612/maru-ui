import resolveClockValueFromPointer from './resolveClockValueFromPointer';

describe('resolveClockValueFromPointer', () => {
  it('updates only the minute when the minute hand is active', () => {
    expect(
      resolveClockValueFromPointer({
        x: 10,
        y: 0,
        radius: 100,
        hand: 'minute',
        hour12: true,
        currentValue: { hour: 15, minute: 0 },
      }),
    ).toEqual({ hour: 15, minute: 15 });
  });

  it('updates the hour from angle and keeps AM/PM in 12-hour mode', () => {
    expect(
      resolveClockValueFromPointer({
        x: 0,
        y: -10,
        radius: 100,
        hand: 'hour',
        hour12: true,
        currentValue: { hour: 15, minute: 20 },
      }),
    ).toEqual({ hour: 12, minute: 20 });
  });

  it('advances the hour when a minute drag crosses 12', () => {
    expect(
      resolveClockValueFromPointer({
        x: 2,
        y: -10,
        radius: 100,
        hand: 'minute',
        hour12: true,
        currentValue: { hour: 15, minute: 59 },
        previousAngle: 354,
      }),
    ).toEqual({ hour: 16, minute: 2 });
  });

  it('keeps 59 minutes while a minute drag approaches 12', () => {
    expect(
      resolveClockValueFromPointer({
        x: -5,
        y: -100,
        radius: 100,
        hand: 'minute',
        hour12: true,
        currentValue: { hour: 10, minute: 59 },
        previousAngle: 354,
      }),
    ).toEqual({ hour: 10, minute: 59 });
  });

  it('selects inner-ring hours in 24-hour mode', () => {
    expect(
      resolveClockValueFromPointer({
        x: 0,
        y: -20,
        radius: 100,
        hand: 'hour',
        hour12: false,
        currentValue: { hour: 8, minute: 10 },
      }),
    ).toEqual({ hour: 0, minute: 10 });
  });
});
