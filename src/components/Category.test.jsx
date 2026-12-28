import React from 'react';
import Category from './Category';
import { screen, render } from '../utils/test.utils';

describe('Given a Category component', () => {
  test('Then a h2 should be in the document', () => {
    const initialState = { stock: { clothes: { shorts: [] } } };
    render(<Category />, { initialState, route: '/category/shorts', path: '/category/:category' });
    expect(screen.getByTestId('shorts')).toBeInTheDocument();
  });
});
