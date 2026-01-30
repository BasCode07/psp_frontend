import React, { createContext, useContext, useEffect, useState } from "react";
import authService from "../api/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on page load
  useEffect(() => {
    (async () => {
      try {
        const res = await authService.me();
        if (res && res.user) setUser(res.user);
      } catch (err) {
        console.error("Auth.me err", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = (userData) => {
    setUser(userData); // This triggers immediate rerender
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {loading ? (
        <div className="text-center p-5">Loading...</div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);










// import React, { createContext, useContext, useEffect, useState } from "react";
// import authService from "../api/authService";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null); // { id, role, email }
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await authService.me();
//         if (res && res.user) setUser(res.user);
//       } catch (err) {
//         console.error("Auth.me err", err);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const login = (userData) => setUser(userData);
//   const logout = () => setUser(null);

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);
