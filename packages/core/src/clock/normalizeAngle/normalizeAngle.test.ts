import normalizeAngle from './normalizeAngle';

describe('normalizeAngle', () => {
  it('keeps angles already in 0–360', () => {
    expect(normalizeAngle(0)).toBe(0);
    expect(normalizeAngle(90)).toBe(90);
    expect(normalizeAngle(359)).toBe(359);
  });

  it('wraps values outside 0–360', () => {
    expect(normalizeAngle(360)).toBe(0);
    expect(normalizeAngle(450)).toBe(90);
    expect(normalizeAngle(-90)).toBe(270);
    expect(normalizeAngle(-450)).toBe(270);
  });
});
