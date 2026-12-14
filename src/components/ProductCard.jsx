import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';

/* eslint-disable react/prop-types */
export default function ProductCard({ item, category }) {
  if (!item) return null;
  return (
    <figure className="product__container">
      <Link className="product__link" to={`/details/${category}/${item.id}`}>
        <ProductImage
          className="product__image"
          src={item.imageFront ? item.imageFront.replace('_1500x', '_600x') : ''}
          loading="lazy"
          decoding="async"
          alt={item.name}
        />
        <figcaption className="product__caption">
          <span>{item.name}</span>
          <span className="caption__price">{item.price}</span>
        </figcaption>
      </Link>
    </figure>
  );
}
