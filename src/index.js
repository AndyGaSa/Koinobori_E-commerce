/* eslint-disable react/jsx-filename-extension */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { DemoAuthProvider } from './auth/DemoAuth';
import App from './App';
import reportWebVitals from './reportWebVitals';
import configureStore from './redux/store';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={configureStore()}>
      <DemoAuthProvider>
        <App />
      </DemoAuthProvider>
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
