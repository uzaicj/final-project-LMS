
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import api, { ApiError } from "../services/api";
import type {
  AuthContextValue,
  AuthUser,
  CurrentUserResponse,
} from "../types/auth";

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      const token = localStorage.getItem("jwt");

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.request<CurrentUserResponse>(
          "/users/me",
        );

        if (isMounted) {
          setCurrentUser(response.user);
        }
      } catch (error) {
        if (
          error instanceof ApiError &&
          (error.status === 401 || error.status === 404)
        ) {
          localStorage.removeItem("jwt");
        }

        if (isMounted) {
          setCurrentUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  function login(token: string, user: AuthUser) {
    localStorage.setItem("jwt", token);
    setCurrentUser(user);
  }

  function logout() {
    localStorage.removeItem("jwt");
    setCurrentUser(null);
  }

  const contextValue: AuthContextValue = {
    currentUser,
    isAuthenticated: currentUser !== null,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
