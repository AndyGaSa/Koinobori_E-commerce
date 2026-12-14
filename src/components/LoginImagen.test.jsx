import React from 'react';
import { screen, render, fireEvent } from '../utils/test.utils';
import LoginImage from './LoginImage';

describe('Given a LoginImage component (demo auth)', () => {
  test('renders a LOGIN button that fires onClick without any redirect', () => {
    const onClick = jest.fn();
    render(<LoginImage onClick={onClick} />);
    fireEvent.click(screen.getByTestId('loginImagen'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('LOGIN')).toBeInTheDocument();
  });
});
