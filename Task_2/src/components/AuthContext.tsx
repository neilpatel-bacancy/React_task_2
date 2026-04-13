import { createContext, useContext, useState, type Provider } from "react";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuth, setIsAuth] = useState(false);

  const login = (u: string, p: string) => {
    if (u === "world" && p === "world1234") {
      setIsAuth(true);
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ isAuth, login, setIsAuth }}>
      {children}
    </AuthContext.Provider>

  );
};

export const useAuth = () => useContext(AuthContext);