import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authTokens, setAuthTokens] = useState({
    accessToken: null,
    refreshToken: null,
  });

  // ✅ Store tokens and user details globally
  const saveLoginData = (data) => {
    setUser(data?.user || null);
    setAuthTokens({
      accessToken: data?.accessToken,
      refreshToken: data?.refreshToken,
    });

    // Optional: persist tokens for session reuse
    localStorage.setItem("accessToken", data?.accessToken);
    localStorage.setItem("refreshToken", data?.refreshToken);
    if (data?.user) localStorage.setItem("user", JSON.stringify(data.user));
  };

  // ✅ Restore session from localStorage (on refresh)
  React.useEffect(() => {
    const storedAccess = localStorage.getItem("accessToken");
    const storedRefresh = localStorage.getItem("refreshToken");
    const storedUser = localStorage.getItem("user");

    if (storedAccess && storedRefresh) {
      setAuthTokens({ accessToken: storedAccess, refreshToken: storedRefresh });
    }
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const logout = () => {
    setUser(null);
    setAuthTokens({ accessToken: null, refreshToken: null });
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, authTokens, saveLoginData, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
