import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userToken, setUserToken] = useState(
    localStorage.getItem("user-token") || null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      if (userToken) {
        try {
          const userData = await api.getUserProfile(userToken);
          setUser(userData);
        } catch {
          setUserToken(null);
          setUser(null);
          localStorage.removeItem("user-token");
        }
      }
      setLoading(false);
    };
    verifyToken();
  }, [userToken]);

  const signup = async (name, email, password, phone, address) => {
    const data = await api.userSignup({
      name,
      email,
      password,
      phone,
      address,
    });
    setUserToken(data.token);
    setUser(data.user);
    localStorage.setItem("user-token", data.token);
    return data;
  };

  const login = async (email, password) => {
    const data = await api.userLogin(email, password);
    setUserToken(data.token);
    setUser(data.user);
    localStorage.setItem("user-token", data.token);
    return data;
  };

  const logout = () => {
    setUserToken(null);
    setUser(null);
    localStorage.removeItem("user-token");
  };

  const isAdmin = user?.role === "admin";

  return (
    <UserContext.Provider
      value={{ user, userToken, loading, signup, login, logout, isAdmin }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
