import StockReducer from './stock.reducer';
import actionTypes from '../actions/action.types';

describe('Given a StockReducer', () => {
  test('returns an empty object by default', () => {
    expect(StockReducer(undefined, {})).toEqual({});
  });

  test('LOAD_STOCK stores the payload and clears loadError', () => {
    const result = StockReducer(
      { loadError: true },
      { type: actionTypes.LOAD_STOCK, payload: { clothes: { shorts: [] } } }
    );
    expect(result.clothes.shorts).toEqual([]);
    expect(result.loadError).toBe(false);
  });

  test('LOAD_STOCK_ERROR flags the error for the retry UI', () => {
    const result = StockReducer({}, { type: actionTypes.LOAD_STOCK_ERROR });
    expect(result.loadError).toBe(true);
  });
});
