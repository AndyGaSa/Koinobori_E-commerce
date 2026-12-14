import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductImage from './ProductImage';
import StockStatus from './StockStatus';
import { addToCart } from '../utils/cart';
import './Details.scss';

export default function Details() {
  const stockList = useSelector((store) => store.stock);
  const { stockId, category } = useParams();
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const stock = stockList.clothes?.[category]
    ?.find((item) => item.id === +stockId);

  if (!stockList.clothes) {
    return (
      <main className="main">
        <section className="main__container"><StockStatus /></section>
      </main>
    );
  }

  if (!stock) {
    return (
      <main className="main">
        <section className="main__container">
          <h2 className="main__title">Product not found</h2>
          <div className="stock-status" role="alert">
            <p>This product does not exist.</p>
            <Link to="/">Back to home</Link>
          </div>
        </section>
      </main>
    );
  }

  const detailImages = Array.isArray(stock.imageDetails) ? stock.imageDetails : [];
  const description = Array.isArray(stock.description) ? stock.description : [];

  function handleAddToCart() {
    addToCart(stock, category);
    setAdded(true);
  }

  return (
    <main className="main">
      <section className="main__container">
        <h2 className="main__title">{stock.name}</h2>
        <div className="main__product">
          <figure className="product__images">
            <ProductImage
              className="product__bigimage"
              src={selectedImage || stock.imageFront}
              alt={stock.name}
            />
            <ul className="product__smallimages-container">
              {detailImages.map((image) => (
                <li key={image} data-testid="li-test">
                  <button
                    type="button"
                    className="product__thumb"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Show image of ${stock.name}`}
                  >
                    <ProductImage
                      className="product__smallimage"
                      src={image.replace('_1500x', '_600x')}
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  </button>
                </li>
              ))}
            </ul>
          </figure>

          <div className="product__info">
            <div className="info__price" style={{ backgroundImage: "url('/img/priceTag.png')" }}><span className="price">{stock.price}</span></div>
            <ul>
              {description.map((line) => (
                <li className="info__description" key={line}>{line}</li>
              ))}
            </ul>
            <small>Tax included. Shipping calculated at checkout.</small>
            <button
              className="info__addtocart"
              type="button"
              onClick={handleAddToCart}
            >
              {added ? 'ADDED ✓ — ADD ANOTHER' : 'ADD TO CART'}
            </button>
            {added && (
              <p className="info__added" role="status">
                Added to your cart.
                {' '}
                <Link to="/cart">View cart</Link>
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
