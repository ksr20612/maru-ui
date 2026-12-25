import getNextClockValueByKey from './getNextClockValueByKey';

describe('getNextClockValueByKey', () => {
  it('steps hours within the current 12-hour period', () => {
    expect(
      getNextClockValueByKey({
        key: 'ArrowUp',
        hand: 'hour',
        value: { hour: 15, minute: 10 },
        hour12: true,
      }),
    ).toEqual({ hour: 16, minute: 10 });

    expect(
      getNextClockValueByKey({
        key: 'ArrowDown',
        hand: 'hour',
        value: { hour: 12, minute: 0 },
        hour12: true,
      }),
    ).toEqual({ hour: 23, minute: 0 });
  });

  it('steps hours across 0–23 in 24-hour mode', () => {
    expect(
      getNextClockValueByKey({
        key: 'ArrowUp',
        hand: 'hour',
        value: { hour: 23, minute: 0 },
        hour12: false,
      }),
    ).toEqual({ hour: 0, minute: 0 });
  });

  it('steps minutes by minuteStep and carries the hour across 12', () => {
    expect(
      getNextClockValueByKey({
        key: 'ArrowRight',
        hand: 'minute',
        value: { hour: 9, minute: 55 },
        hour12: true,
        minuteStep: 5,
      }),
    ).toEqual({ hour: 10, minute: 0 });

    expect(
      getNextClockValueByKey({
        key: 'ArrowLeft',
        hand: 'minute',
        value: { hour: 10, minute: 0 },
        hour12: true,
        minuteStep: 5,
      }),
    ).toEqual({ hour: 9, minute: 55 });
  });

  it('returns the current value for unused keys', () => {
    const value = { hour: 9, minute: 10 };

    expect(
      getNextClockValueByKey({
        key: 'Enter',
        hand: 'minute',
        value,
        hour12: true,
      }),
    ).toEqual(value);
  });
});
