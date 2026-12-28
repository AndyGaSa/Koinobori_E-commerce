// Cart persisted in localStorage. A brand-new visitor has no 'cart' key yet,
// so every read must tolerate null / corrupt data instead of throwing.
export const CART_KEY = 'cart';
export const CART_CHANGED_EVENT = 'koinobori-cart-changed';

export function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.name) : [];
  } catch (error) {
    return [];
  }
}

export function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent(CART_CHANGED_EVENT, { detail: cart }));
  return cart;
}

export function addToCart(stock, category) {
  if (!stock) return readCart();
  const cart = readCart();
  const index = cart.findIndex((item) => item.id === stock.id && item.category === category);
  if (index >= 0) {
    cart[index] = { ...cart[index], quantity: (cart[index].quantity || 1) + 1 };
  } else {
    cart.push({ ...stock, category, quantity: 1 });
  }
  return writeCart(cart);
}

export function cartCount(cart = readCart()) {
  return cart.reduce((total, item) => total + (item.quantity || 1), 0);
}

export function parsePrice(price) {
  const value = parseFloat(
    String(price || '')
      .replace(',', '.')
      .replace(/[^0-9.]/g, '')
  );
  return Number.isFinite(value) ? value : 0;
}

export function cartTotal(cart) {
  return cart.reduce((total, item) => total + parsePrice(item.price) * (item.quantity || 1), 0);
}
