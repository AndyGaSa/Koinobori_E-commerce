import actionTypes from '../actions/action.types';

export default function StockReducer(stockList, { type, payload } = {}) {
  let newStockList = stockList === undefined ? {} : stockList;
  switch (type) {
    case actionTypes.LOAD_STOCK:
      newStockList = { ...newStockList, ...payload, loadError: false };
      break;

    case actionTypes.LOAD_STOCK_ERROR:
      newStockList = { ...newStockList, loadError: true };
      break;

    default:
      break;
  }

  return newStockList;
}

// module.exports = StockReducer;
