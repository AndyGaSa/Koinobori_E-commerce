import React from 'react';
import { screen, render, fireEvent } from '../utils/test.utils';
import LogoutImage from './LogoutImage';

describe('Given a LogoutImage component (demo auth)', () => {
  test('renders LOGOUT and clears the demo user on click', () => {
    localStorage.setItem(
      'koinobori-demo-user',
      JSON.stringify({ name: 'Demo User', email: 'demo@koinobori.shop' })
    );
    render(<LogoutImage />);
    fireEvent.click(screen.getByTestId('logoutImagen'));
    expect(localStorage.getItem('koinobori-demo-user')).toBeNull();
  });
});
