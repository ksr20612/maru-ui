import toHour12 from './toHour12';

describe('toHour12', () => {
  it('converts midnight and noon', () => {
    expect(toHour12(0)).toEqual({ hour12: 12, period: 'am' });
    expect(toHour12(12)).toEqual({ hour12: 12, period: 'pm' });
  });

  it('converts morning and afternoon hours', () => {
    expect(toHour12(3)).toEqual({ hour12: 3, period: 'am' });
    expect(toHour12(15)).toEqual({ hour12: 3, period: 'pm' });
    expect(toHour12(23)).toEqual({ hour12: 11, period: 'pm' });
  });
});
