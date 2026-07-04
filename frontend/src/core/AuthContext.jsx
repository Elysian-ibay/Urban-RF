import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { AuthService } from '../services/AuthService.js';

const AuthContext = createContext(null);

/**
 * AuthProvider — state autentikasi global (user + role) beserta aksi login/logout.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => AuthService.getCurrentUser());

  const login = useCallback(async (credentials) => {
    const session = await AuthService.login(credentials);
    setUser(session.user);
    return session.user;
  }, []);

  const logout = useCallback(() => {
    AuthService.logout();
    setUser(null);
  }, []);

  const updateProfile = useCallback((patch) => {
    const updated = AuthService.updateProfile(patch);
    if (updated) setUser({ ...updated });
    return updated;
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      role: user?.role ?? null,
      hasRole: (...roles) => (roles.length ? roles.includes(user?.role) : true),
      login,
      logout,
      updateProfile,
    }),
    [user, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
