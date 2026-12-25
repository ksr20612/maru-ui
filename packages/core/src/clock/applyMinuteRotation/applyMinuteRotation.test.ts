import applyMinuteRotation from './applyMinuteRotation';

describe('applyMinuteRotation', () => {
  it('updates minutes without changing the hour inside the same turn', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 15, minute: 10 },
        previousAngle: 60,
        nextAngle: 90,
      }),
    ).toEqual({ hour: 15, minute: 15 });
  });

  it('advances the hour when the minute hand crosses 12 clockwise', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 15, minute: 59 },
        previousAngle: 354,
        nextAngle: 6,
      }),
    ).toEqual({ hour: 16, minute: 1 });
  });

  it('rewinds the hour when the minute hand crosses 12 counter-clockwise', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 16, minute: 1 },
        previousAngle: 6,
        nextAngle: 354,
      }),
    ).toEqual({ hour: 15, minute: 59 });
  });

  it('wraps from 23 to 0 and from 0 to 23', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 23, minute: 58 },
        previousAngle: 348,
        nextAngle: 0,
      }),
    ).toEqual({ hour: 0, minute: 0 });

    expect(
      applyMinuteRotation({
        currentValue: { hour: 0, minute: 0 },
        previousAngle: 0,
        nextAngle: 354,
      }),
    ).toEqual({ hour: 23, minute: 59 });
  });

  it('keeps the last minute until the hand actually crosses 12 clockwise', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 10, minute: 59 },
        previousAngle: 354,
        nextAngle: 357,
      }),
    ).toEqual({ hour: 10, minute: 59 });

    expect(
      applyMinuteRotation({
        currentValue: { hour: 10, minute: 59 },
        previousAngle: 357,
        nextAngle: 0,
      }),
    ).toEqual({ hour: 11, minute: 0 });
  });

  it('lands on the last minute when crossing 12 counter-clockwise onto the 59 side', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 11, minute: 0 },
        previousAngle: 0,
        nextAngle: 357,
      }),
    ).toEqual({ hour: 10, minute: 59 });
  });

  it('keeps the last snapped minute before 12 when minuteStep is 5', () => {
    expect(
      applyMinuteRotation({
        currentValue: { hour: 10, minute: 55 },
        previousAngle: 330,
        nextAngle: 345,
        minuteStep: 5,
      }),
    ).toEqual({ hour: 10, minute: 55 });

    expect(
      applyMinuteRotation({
        currentValue: { hour: 10, minute: 55 },
        previousAngle: 345,
        nextAngle: 0,
        minuteStep: 5,
      }),
    ).toEqual({ hour: 11, minute: 0 });
  });
});
