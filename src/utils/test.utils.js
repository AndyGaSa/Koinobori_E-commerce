/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-filename-extension */
import React from 'react';
import { render as rtlRender } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import configureStore from '../redux/store';
import { DemoAuthProvider } from '../auth/DemoAuth';

function render(component, options = {}) {
  const { route, path } = options;
  const initialState = options.initialState || options;
  const store = configureStore(initialState && initialState.stock ? initialState : undefined);

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <DemoAuthProvider>
          {route ? (
            <MemoryRouter initialEntries={[route]}>
              <Routes>
                <Route path={path || route} element={children} />
              </Routes>
            </MemoryRouter>
          ) : (
            <BrowserRouter>{children}</BrowserRouter>
          )}
        </DemoAuthProvider>
      </Provider>
    );
  }
  return rtlRender(component, { wrapper: Wrapper });
}

export * from '@testing-library/react';
export { render };
