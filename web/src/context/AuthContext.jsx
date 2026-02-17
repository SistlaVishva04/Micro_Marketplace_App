import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [favoritesCount, setFavoritesCount] = useState(0);

  const fetchFavoritesCount = async () => {
    if (!localStorage.getItem("token")) return;

    try {
      const { data } = await API.get("/users/me");
      setFavoritesCount(data.favorites.length);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFavoritesCount();
  }, [user]);

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setFavoritesCount(0);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        favoritesCount,
        fetchFavoritesCount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);