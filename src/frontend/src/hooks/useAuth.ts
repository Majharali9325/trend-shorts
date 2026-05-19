import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback } from "react";

export function useAuth() {
  const { identity, loginStatus, login, clear } = useInternetIdentity();

  const isAuthenticated = loginStatus === "success" && identity !== undefined;
  const isLoading =
    loginStatus === "logging-in" || loginStatus === "initializing";

  const handleLogin = useCallback(async () => {
    try {
      await login();
    } catch (err) {
      console.error("Login failed:", err);
    }
  }, [login]);

  const handleLogout = useCallback(() => {
    clear();
  }, [clear]);

  return {
    identity,
    isAuthenticated,
    isLoading,
    loginStatus,
    login: handleLogin,
    logout: handleLogout,
    principal: identity?.getPrincipal(),
  };
}
