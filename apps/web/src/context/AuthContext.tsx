import { createContext, useState, ReactNode } from "react";

interface AuthContextType{
  isAuthenticated:boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  login: (_data:any)=>void;
  logout: ()=>void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
  login: (_data:any) => {},
  logout: () => {},
});

interface Props{
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(()=>{
    return localStorage.getItem("logged") === "true";
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const login = (_data:any) => {
    localStorage.setItem("logged", "true");
    localStorage.setItem("token", _data.token);
    localStorage.setItem("user", JSON.stringify(_data.user));
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("logged");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};