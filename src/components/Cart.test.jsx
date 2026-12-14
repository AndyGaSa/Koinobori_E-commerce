import React from 'react';
import { screen, render, fireEvent } from '../utils/test.utils';
import Cart from './Cart';

const item = {
  id: 1,
  name: 'Panda Cha Shorts',
  price: '65€',
  category: 'shorts',
  quantity: 1,
  imageFront: 'https://example.com/panda_1500x.jpg'
};

describe('Given a Cart component', () => {
  beforeEach(() => localStorage.clear());

  test('renders items from localStorage without an infinite render loop', () => {
    localStorage.setItem('cart', JSON.stringify([item]));
    render(<Cart />);
    expect(screen.getByTestId('cart-li')).toBeInTheDocument();
    expect(screen.getByText(/Total:/i)).toBeInTheDocument();
  });

  test('delete button removes the item and shows the empty cart', () => {
    localStorage.setItem('cart', JSON.stringify([item]));
    render(<Cart />);
    fireEvent.click(screen.getByTestId('cart-button'));
    expect(screen.queryByTestId('cart-li')).not.toBeInTheDocument();
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('empty / missing cart shows the empty state', () => {
    render(<Cart />);
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('demo checkout confirms the order and clears the cart', () => {
    localStorage.setItem('cart', JSON.stringify([item]));
    render(<Cart />);
    fireEvent.click(screen.getByRole('button', { name: /CHECKOUT \(DEMO\)/i }));
    expect(screen.getByText(/ORDER CONFIRMED \(DEMO\)/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('cart'))).toEqual([]);
  });
});
