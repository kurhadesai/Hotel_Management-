import React, { createContext, useState, useEffect, useCallback } from "react";
import { authService } from "../services/publicService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem("hotel_admin_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("hotel_admin_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .getMe()
      .then((data) => setAdmin(data))
      .catch(() => {
        localStorage.removeItem("hotel_admin_token");
        localStorage.removeItem("hotel_admin_user");
        setAdmin(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await authService.login(username, password);
    localStorage.setItem("hotel_admin_token", data.token);
    localStorage.setItem("hotel_admin_user", JSON.stringify(data.admin));
    setAdmin(data.admin);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("hotel_admin_token");
    localStorage.removeItem("hotel_admin_user");
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}
