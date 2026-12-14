import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';
import { useDemoAuth } from '../auth/DemoAuth';
import { CART_CHANGED_EVENT, cartCount, readCart } from '../utils/cart';
import LoginProfile from './LoginProfile';
import LoginImage from './LoginImage';
import LogoutImage from './LogoutImage';

const CATEGORIES = [
  { to: '/category/tShirts', icon: '/img/shirtsIcon.png', label: 'T-shirts' },
  { to: '/category/hoodies', icon: '/img/hoodiesIcon.png', label: 'Hoodies' },
  { to: '/category/shorts', icon: '/img/trousersIcon.png', label: 'Shorts' },
  { to: '/category/accessories', icon: '/img/accIcon.png', label: 'Accessories' }
];

export default function Header() {
  const { isAuthenticated, login } = useDemoAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const [name, setName] = useState('Demo User');
  const [email, setEmail] = useState('demo@koinobori.shop');
  const [count, setCount] = useState(() => cartCount());

  useEffect(() => {
    const update = () => setCount(cartCount(readCart()));
    window.addEventListener(CART_CHANGED_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(CART_CHANGED_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  function submitLogin(event) {
    event.preventDefault();
    login(name, email);
    setLoginOpen(false);
  }

  return (
    <header className="header">
      <section className="header__upper-container">
        <div className="scroll-container">
          <div className="upper-container__discount-text">
            FREE WORLDWIDE SHIPPING ON ORDERS OVER 90€&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            FREE WORLDWIDE SHIPPING ON ORDERS OVER 90€
          </div>
        </div>
      </section>

      <nav className="header__lower__nav-icons">
        <Link to="/" className="header__logo-link" aria-label="Koinobori home">
          <img className="header__logo" src="/img/logo.png" alt="Koinobori" />
        </Link>

        <nav className="header__menu" aria-label="Categories">
          {CATEGORIES.map((category) => (
            <Link key={category.to} to={category.to} aria-label={category.label}>
              <img className="header__icons" src={category.icon} alt={category.label} />
              <span className="header__menu-label">{category.label}</span>
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <div className="header__login">
            {isAuthenticated
              ? <LogoutImage />
              : <LoginImage onClick={() => setLoginOpen(true)} />}
            <LoginProfile />
          </div>
          <Link to="/cart" className="header__cart-link" aria-label={`Cart, ${count} items`}>
            <img className="header__cart" src="/img/cartIconPurple.png" alt="" />
            {count > 0 && <span className="header__cart-badge">{count}</span>}
          </Link>
        </div>
      </nav>

      {loginOpen && !isAuthenticated && (
        <div className="login-modal-backdrop">
          <form className="login-modal" onSubmit={submitLogin} aria-label="Demo login">
            <h2>DEMO LOGIN</h2>
            <p>
              Portfolio demo account — no password and no real account is created.
              Just press the button.
            </p>
            <label htmlFor="demo-name">
              Name
              <input
                id="demo-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </label>
            <label htmlFor="demo-email">
              Email
              <input
                id="demo-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </label>
            <button className="login-modal__submit" type="submit">LOG IN (DEMO)</button>
            <button
              className="login-modal__cancel"
              type="button"
              onClick={() => setLoginOpen(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
