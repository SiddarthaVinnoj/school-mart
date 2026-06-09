import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext =
  createContext();

export const useAuth = () =>
  useContext(AuthContext);

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(
      JSON.parse(
        localStorage.getItem("user")
      )
    );

  const login = (data) => {
    // Set storage first
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
    
    // Trigger cart reload after state update
    setTimeout(() => {
      window.dispatchEvent(new Event('cartUpdate'));
    }, 100);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    
    // Trigger cart reset
    window.dispatchEvent(new Event('cartReset'));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
