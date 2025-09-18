import { createContext, useState } from "react";

interface AuthContextType {
  example: string;
  setExample: (value: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [example, setExample] = useState("example");
  return (
    <AuthContext.Provider value={{ example, setExample }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = AuthContext;
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthProvider, AuthContext, useAuth};
