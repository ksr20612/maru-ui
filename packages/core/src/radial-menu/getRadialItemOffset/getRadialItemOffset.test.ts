import getRadialItemOffset from './getRadialItemOffset';

describe('getRadialItemOffset', () => {
  it('places items in the middle of the ring', () => {
    expect(getRadialItemOffset({ angle: 0, innerRadius: 40, outerRadius: 100 })).toEqual({
      x: 0,
      y: -70,
    });
    expect(getRadialItemOffset({ angle: 90, innerRadius: 40, outerRadius: 100 })).toEqual({
      x: 70,
      y: 0,
    });
  });

  it('moves along the radius by ratio', () => {
    expect(
      getRadialItemOffset({ angle: 180, innerRadius: 40, outerRadius: 100, ratio: 1 }),
    ).toEqual({ x: 0, y: 100 });
  });
});
