import React from 'react';
import './LoginImage.scss';

// eslint-disable-next-line react/prop-types
function LoginImage({ onClick }) {
  return (
    <button
      type="button"
      className="login-button"
      data-testid="loginImagen"
      onClick={onClick}
      aria-label="Log in (demo)"
    >
      <img className="login-image" src="/img/loginIcon.png" alt="" />
      <span>LOGIN</span>
    </button>
  );
}

export default LoginImage;
