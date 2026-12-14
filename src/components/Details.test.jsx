import React from 'react';
import Details from './Details';
import { screen, render, fireEvent } from '../utils/test.utils';

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ category: 'shorts', stockId: '1' })
}));

describe('Given a Details component', () => {
  const product = {
    id: 1,
    name: 'Panda Cha Shorts',
    price: '65€',
    imageFront: 'https://example.com/panda_1500x.jpg',
    imageDetails: ['https://example.com/panda_1500x.jpg'],
    description: ['Nice shorts']
  };
  const initialState = { stock: { clothes: { shorts: [product] } } };

  beforeEach(() => {
    localStorage.clear();
    render(<Details />, { initialState });
  });

  test('ADD TO CART is in the document', () => {
    expect(screen.getByRole('button', { name: /ADD TO CART/i })).toBeInTheDocument();
  });

  test('Tax included is in the document', () => {
    expect(screen.getByText(/Tax included/i)).toBeInTheDocument();
  });

  test('renders a thumbnail li once stock is ready', () => {
    expect(screen.getByTestId('li-test')).toBeInTheDocument();
  });

  test('ADD TO CART works for a brand-new user with no cart in localStorage', () => {
    expect(localStorage.getItem('cart')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /ADD TO CART/i }));
    const cart = JSON.parse(localStorage.getItem('cart'));
    expect(cart).toHaveLength(1);
    expect(cart[0]).toMatchObject({ name: 'Panda Cha Shorts', quantity: 1, category: 'shorts' });
    expect(screen.getByText(/Added to your cart/i)).toBeInTheDocument();
  });
});
