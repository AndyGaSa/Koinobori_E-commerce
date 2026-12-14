import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from './ProductCard';
import StockStatus from './StockStatus';
import './Trending.scss';

function last(items) {
  return Array.isArray(items) && items.length ? items[items.length - 1] : null;
}

export default function Trending() {
  const stockList = useSelector((store) => store.stock);
  const { clothes } = stockList;

  if (!clothes) {
    return (
      <main className="main">
        <section className="main__container">
          <h2 className="main__title">NEW ARRIVALS</h2>
          <StockStatus />
        </section>
      </main>
    );
  }

  const sections = [
    {
      title: 'NEW ARRIVALS',
      items: [
        { item: last(clothes.tShirts), category: 'tShirts' },
        { item: last(clothes.shorts), category: 'shorts' },
        { item: last(clothes.accessories), category: 'accessories' }
      ]
    },
    {
      title: 'MOST POPULAR',
      items: [
        { item: clothes.tShirts?.[1], category: 'tShirts' },
        { item: clothes.shorts?.[1], category: 'shorts' },
        { item: clothes.accessories?.[1], category: 'accessories' }
      ]
    }
  ];

  return (
    <main className="main">
      {sections.map((section) => (
        <section className="main__container" key={section.title}>
          <h2 className="main__title">{section.title}</h2>
          <div className="main__products">
            {section.items
              .filter(({ item }) => item)
              .map(({ item, category }) => (
                <ProductCard
                  key={`${category}-${item.id}`}
                  item={item}
                  category={category}
                />
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
