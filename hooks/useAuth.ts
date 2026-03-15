"use client";

import { useState, useCallback, useEffect } from "react";
import { getToken, setToken as persistToken, clearToken } from "@/lib/auth";

export function useAuth() {
  const [token, setTokenState] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setTokenState(getToken());
    setIsReady(true);
  }, []);

  const setToken = useCallback((t: string | null) => {
    if (t) {
      persistToken(t);
      setTokenState(t);
    } else {
      clearToken();
      setTokenState(null);
    }
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
  }, []);

  return { token, isAuthenticated: !!token, isReady, setToken, logout };
}
