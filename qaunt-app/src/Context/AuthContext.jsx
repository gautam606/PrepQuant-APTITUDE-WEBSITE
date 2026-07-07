import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("pq_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (userData, token) => {
    localStorage.setItem("pq_user", JSON.stringify(userData));
    localStorage.setItem("pq_token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("pq_user");
    localStorage.removeItem("pq_token");
    setUser(null);
  };

  const getToken = () => localStorage.getItem("pq_token");

  return (
    <AuthContext.Provider value={{ user, login, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
