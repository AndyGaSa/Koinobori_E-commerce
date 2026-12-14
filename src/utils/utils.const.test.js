import extractLengthClothes from './utils.const';

describe('Given a extractLengthClothes function', () => {
  test('returns length - 1 for a category', () => {
    const stockList = { clothes: { shorts: [{ id: 0 }] } };
    expect(extractLengthClothes(stockList, 'shorts')).toBe(0);
  });

  test('does not throw before the stock API has loaded', () => {
    expect(extractLengthClothes({}, 'shorts')).toBe(-1);
    expect(extractLengthClothes(undefined, 'shorts')).toBe(-1);
  });
});
