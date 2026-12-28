import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import loadStocks from '../redux/actions/action.creators';

// Shown while the stock API has not answered yet (instead of rendering
// cards full of "undefined"), or with a retry if the request failed.
export default function StockStatus() {
  const loadError = useSelector((store) => store.stock.loadError);
  const dispatch = useDispatch();
  if (loadError) {
    return (
      <div className="stock-status" role="alert">
        <p>We could not load the products. Please try again.</p>
        <button type="button" onClick={() => dispatch(loadStocks())}>
          Retry
        </button>
      </div>
    );
  }
  return (
    <div className="stock-status" role="status" aria-live="polite">
      <p>Loading products…</p>
      <div className="stock-status__skeletons" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
