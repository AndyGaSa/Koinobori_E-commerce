import React, {
  createContext, useCallback, useContext, useMemo, useState
} from 'react';

// Local demo auth: the portfolio has no real Auth0 tenant/keys, so login is
// a self-contained mock persisted in localStorage. No password, no network,
// no redirect to an "undefined" Auth0 domain.
const STORAGE_KEY = 'koinobori-demo-user';
const DemoAuthContext = createContext(null);

function readUser() {
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return user && user.name ? user : null;
  } catch (error) {
    return null;
  }
}

// eslint-disable-next-line react/prop-types
export function DemoAuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  const login = useCallback((name, email) => {
    const demoUser = {
      name: (name || '').trim() || 'Demo User',
      email: (email || '').trim() || 'demo@koinobori.shop'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
    return demoUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading: false,
      login,
      logout
    }),
    [user, login, logout]
  );

  return <DemoAuthContext.Provider value={value}>{children}</DemoAuthContext.Provider>;
}

export function useDemoAuth() {
  const context = useContext(DemoAuthContext);
  if (!context) throw new Error('useDemoAuth must be used inside DemoAuthProvider');
  return context;
}

export default DemoAuthProvider;
