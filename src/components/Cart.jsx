import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyCart from './EmptyCart';
import ProductImage from './ProductImage';
import { useDemoAuth } from '../auth/DemoAuth';
import { cartTotal, readCart, writeCart } from '../utils/cart';
import './Cart.scss';

export default function Cart() {
  // Read once on mount. The old version re-read localStorage in an effect
  // that depended on the state it set, looping renders forever (React #185,
  // blank page).
  const [cart, setCart] = useState(readCart);
  const [order, setOrder] = useState(null);
  const { user, isAuthenticated } = useDemoAuth();

  function update(nextCart) {
    setCart(writeCart(nextCart));
  }

  function changeQuantity(item, delta) {
    update(
      cart
        .map((entry) =>
          entry === item ? { ...entry, quantity: (entry.quantity || 1) + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }

  function deleteArticle(item) {
    update(cart.filter((entry) => entry !== item));
  }

  function checkout() {
    const reference = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    setOrder({ reference, total: cartTotal(cart) });
    update([]);
  }

  if (order) {
    return (
      <main className="main">
        <section className="checkout-done" role="status">
          <h1>ORDER CONFIRMED (DEMO)</h1>
          <p>
            {`Thanks${isAuthenticated ? `, ${user.name}` : ''}! This is a portfolio
            demo, so nothing was charged and nothing will be shipped.`}
          </p>
          <p>{`Order reference: ${order.reference} · Total: ${order.total.toFixed(2)}€`}</p>
          <Link to="/">
            <button className="backButton" type="button">
              Continue shopping
            </button>
          </Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0) return <EmptyCart />;

  const total = cartTotal(cart);

  return (
    <main className="main">
      <h1 className="cart__title">SHOPPING CART</h1>
      <ul className="items__container">
        {cart.map((item) => (
          <li
            key={`${item.category}-${item.id}-${item.name}`}
            data-testid="cart-li"
            className="item__container"
          >
            <Link to={`/details/${item.category}/${item.id}`}>
              <ProductImage
                className="item__image"
                src={item.imageFront ? item.imageFront.replace('_1500x', '_600x') : ''}
                loading="lazy"
                decoding="async"
                alt={item.name}
              />
            </Link>
            <div className="nameprice__container">
              <span className="item__name">{item.name}</span>
              <span className="item__price">{item.price}</span>
            </div>
            <div className="quantityinput__container">
              <span className="item__quantity">Quantity:</span>
              <div className="quantity__controls">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => changeQuantity(item, -1)}
                >
                  −
                </button>
                <input
                  className="item__input"
                  type="number"
                  name="quantity"
                  value={item.quantity || 1}
                  min="1"
                  max="100"
                  readOnly
                  aria-label={`Quantity of ${item.name}`}
                />
                <button
                  type="button"
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => changeQuantity(item, 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="delete__button">
              <button
                data-testid="cart-button"
                onClick={() => deleteArticle(item)}
                className="item__delete"
                type="button"
                aria-label={`Remove ${item.name} from cart`}
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>

      <section className="cart__summary" aria-label="Cart summary">
        <p className="cart__total">{`Total: ${total.toFixed(2)}€`}</p>
        <p className="cart__shipping">
          {total > 90
            ? 'Free worldwide shipping applied 🎏'
            : `Add ${(90 - total).toFixed(2)}€ more for free worldwide shipping.`}
        </p>
        <button className="cart__checkout" type="button" onClick={checkout}>
          CHECKOUT (DEMO)
        </button>
        <small>No real payment is taken — this is a portfolio demo.</small>
      </section>
    </main>
  );
}
