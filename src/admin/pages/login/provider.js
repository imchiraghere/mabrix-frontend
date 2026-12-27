import { useState } from "react";
import { useRouter } from "next/router";
import generateContext from "../../utils/generate-context";
import { useStore } from "../../utils/context";
import { login } from "../../api/auth";
import { STORAGE_KEYS } from "../../utils/constant";
import { buildPanelUser, getDefaultRoute } from "../../utils/permissions";

const useProvider = () => {
  const router = useRouter();
  const { setUserInfo } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!email || !password) {
      setError("Please enter your admin credentials");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Authenticate against the API (users table). The user's role and permissions come from the API and
      // decide which menus, pages and actions the panel shows.
      const res = await login({ email, password });
      const { token, user } = res.data || {};
      const panelUser = buildPanelUser(user);

      try {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(panelUser));
      } catch {
        // ignore
      }

      setUserInfo(panelUser);
      router.replace(getDefaultRoute(panelUser));
    } catch (err) {
      setError(err?.response?.data?.error || "Unable to sign in. Please check your credentials and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    error,
    setError,
    isLoading,
    handleLogin,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
