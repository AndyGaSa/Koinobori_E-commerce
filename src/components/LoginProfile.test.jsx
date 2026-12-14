import React from 'react';
import { screen, render } from '../utils/test.utils';
import LoginProfile from './LoginProfile';

describe('Given a LoginProfile component (demo auth)', () => {
  test('shows the demo user name when logged in', () => {
    localStorage.setItem(
      'koinobori-demo-user',
      JSON.stringify({ name: 'Demo User', email: 'demo@koinobori.shop' })
    );
    render(<LoginProfile />);
    expect(screen.getByText('Demo User')).toBeInTheDocument();
  });

  test('renders nothing when logged out', () => {
    localStorage.removeItem('koinobori-demo-user');
    const { container } = render(<LoginProfile />);
    expect(container).toBeEmptyDOMElement();
  });
});
