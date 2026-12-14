import React from 'react';
import { useDemoAuth } from '../auth/DemoAuth';
import './LoginProfile.scss';

function LogoutImage() {
  const { logout } = useDemoAuth();
  return (
    <button
      type="button"
      className="login-button"
      data-testid="logoutImagen"
      onClick={logout}
      aria-label="Log out"
    >
      <img className="login-image" src="/img/loginIcon.png" alt="" />
      <span>LOGOUT</span>
    </button>
  );
}

export default LogoutImage;
