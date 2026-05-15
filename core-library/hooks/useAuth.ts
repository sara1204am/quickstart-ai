"use client";

import { useState, useEffect } from "react";
import { ZnConfig } from "../config";

export interface UserProfile {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}

/**
 * useAuth - Centralized authentication logic
 */
export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${ZnConfig.auth.tokenKey}=`))
        ?.split("=")[1];

      if (token) {
        // En una app real, aquí validaríamos el token con el backend
        // Por ahora simulamos que si hay token, hay sesión
        setIsAuthenticated(true);
        // Podríamos cargar el perfil desde localStorage o API
        const savedUser = localStorage.getItem("zn_user_profile");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const logout = () => {
    document.cookie = `${ZnConfig.auth.tokenKey}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
    localStorage.removeItem("zn_user_profile");
    window.location.href = "/auth/login";
  };

  const hasRole = (role: string) => {
    return user?.roles.includes(role) || false;
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    logout,
    hasRole,
  };
}
