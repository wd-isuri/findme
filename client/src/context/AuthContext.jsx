import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

const API_URL = "http://localhost:5000/api/auth";
const TOKEN_KEY = "findme_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY)
  );
  const [loading, setLoading] = useState(true);

  // Restore User Session

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_URL}/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        setUser(response.data.data);
      } catch (error) {
        if (axios.isCancel(error)) return;

        if (error.response?.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }

        setUser(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => controller.abort();
  }, [token]);

  // Save Authentication Session

  const saveSession = (data) => {
    const { token: authToken, ...userData } = data;

    sessionStorage.setItem(TOKEN_KEY, authToken);

    setToken(authToken);
    setUser(userData);

    return userData;
  };

  // Register User

  const register = async (formData) => {
    const response = await axios.post(
      `${API_URL}/register`,
      formData
    );

    return saveSession(response.data.data);
  };

  // Login User

  const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });

    return saveSession(response.data.data);
  };

  // Logout User

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  // Authentication Provider

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Authentication Hook

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
