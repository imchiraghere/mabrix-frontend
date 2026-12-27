import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { STORAGE_KEYS } from "../utils/constant";
import { useStore } from "../utils/context";
import { checkModulePermission, getDefaultRoute } from "../utils/permissions";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { currentUser } = useStore();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;
    let token = null;
    try {
      token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch {
      token = null;
    }

    if (!token) {
      setAllowed(false);
      router.replace("/admin/login");
      return;
    }

    const moduleKey =
      router.pathname.replace(/^\/admin\/?/, "").replace(/^\//, "").split("/")[0] || "home";
    if (
      moduleKey !== "profile" &&
      moduleKey !== "pages" &&
      moduleKey !== "dashboard" &&
      moduleKey !== "media" &&
      moduleKey !== "header" &&
      moduleKey !== "footer" &&
      checkModulePermission(currentUser, moduleKey) === "none"
    ) {
      const fallback = getDefaultRoute(currentUser);
      if (fallback !== router.pathname) {
        setAllowed(false);
        router.replace(fallback);
        return;
      }
    }

    setAllowed(true);
  }, [router.isReady, router.pathname, currentUser, router]);

  if (!allowed) return null;

  return children;
}
