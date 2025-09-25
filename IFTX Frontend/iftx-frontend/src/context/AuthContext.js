import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // ✅ Dummy check (replace with backend later)
    if (email === "john@example.com" && password === "1234") {
      setUser({ email, username: "john_doe" });
      return true;
    }
    return false;
  };

  const signup = (username, email, password, fullname, phone, role) => {
  setUser({ username, email, fullname, phone, role });
  return true;
};

//   const signup = (username, email   ) => {
//     // ✅ Just set dummy user (later save to DB)
//     setUser({ username, email });
//     return true;
//   };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider 
    value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
