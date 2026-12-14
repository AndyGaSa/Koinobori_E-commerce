import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from './ProductCard';
import StockStatus from './StockStatus';
import './Trending.scss';

const TITLES = {
  tShirts: 'T-SHIRTS',
  hoodies: 'HOODIES',
  shorts: 'SHORTS',
  accessories: 'ACCESSORIES'
};

export default function Category() {
  const stockList = useSelector((store) => store.stock);
  const { category } = useParams();
  const items = stockList.clothes?.[category];

  return (
    <main className="main">
      <section className="main__container">
        <h2 data-testid={category} className="main__title">
          {TITLES[category] || category}
        </h2>
        {!stockList.clothes && <StockStatus />}
        {stockList.clothes && !items && (
          <div className="stock-status" role="alert">
            <p>This category does not exist.</p>
            <Link to="/">Back to home</Link>
          </div>
        )}
        {items && (
          <section className="main__products">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} category={category} />
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
