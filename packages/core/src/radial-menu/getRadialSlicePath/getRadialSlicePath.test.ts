import getRadialSlicePath from './getRadialSlicePath';

describe('getRadialSlicePath', () => {
  it('draws a donut wedge with outer and inner arcs', () => {
    const path = getRadialSlicePath({
      startAngle: -45,
      endAngle: 45,
      innerRadius: 40,
      outerRadius: 100,
      cx: 100,
      cy: 100,
    });

    expect(path).toBe(
      'M 29.289 29.289 A 100 100 0 0 1 170.711 29.289 L 128.284 71.716 A 40 40 0 0 0 71.716 71.716 Z',
    );
  });

  it('uses the large-arc flag when a slice spans more than 180°', () => {
    const path = getRadialSlicePath({
      startAngle: 0,
      endAngle: 240,
      innerRadius: 20,
      outerRadius: 50,
    });

    expect(path).toContain('A 50 50 0 1 1');
    expect(path).toContain('A 20 20 0 1 0');
  });

  it('draws a full ring for a 360° slice', () => {
    const path = getRadialSlicePath({
      startAngle: 0,
      endAngle: 360,
      innerRadius: 20,
      outerRadius: 50,
    });

    expect(path.match(/A /g)).toHaveLength(4);
  });

  it('returns an empty path for degenerate slices', () => {
    expect(
      getRadialSlicePath({ startAngle: 0, endAngle: 0, innerRadius: 10, outerRadius: 20 }),
    ).toBe('');
  });
});
