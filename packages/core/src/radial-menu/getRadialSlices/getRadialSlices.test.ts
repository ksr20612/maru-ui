import getRadialSlices from './getRadialSlices';

describe('getRadialSlices', () => {
  it('returns an empty array for non-positive counts', () => {
    expect(getRadialSlices({ count: 0 })).toEqual([]);
    expect(getRadialSlices({ count: -3 })).toEqual([]);
  });

  it('divides the ring evenly and centers the first slice at 12 o’clock', () => {
    const slices = getRadialSlices({ count: 4, gap: 0 });

    expect(slices).toHaveLength(4);
    expect(slices.map((slice) => slice.centerAngle)).toEqual([0, 90, 180, 270]);
    expect(slices[0]).toMatchObject({ startAngle: -45, endAngle: 45, sweep: 90 });
  });

  it('subtracts the gap from each slice sweep', () => {
    const slices = getRadialSlices({ count: 6, gap: 6 });

    expect(slices[1]!.centerAngle).toBe(60);
    expect(slices[1]!.sweep).toBe(54);
    expect(slices[1]!.startAngle).toBe(33);
    expect(slices[1]!.endAngle).toBe(87);
  });

  it('rotates slices by startAngle', () => {
    const slices = getRadialSlices({ count: 4, startAngle: 45, gap: 0 });

    expect(slices.map((slice) => slice.centerAngle)).toEqual([45, 135, 225, 315]);
  });

  it('clamps an excessive gap and ignores gaps for a single slice', () => {
    expect(getRadialSlices({ count: 4, gap: 1000 })[0]!.sweep).toBeCloseTo(18);
    expect(getRadialSlices({ count: 1, gap: 10 })[0]!.sweep).toBe(360);
  });
});
