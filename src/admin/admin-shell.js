import React, { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer, cssTransition } from "react-toastify";

import { queryClient } from "./utils/query-client";
import { ContextProvider } from "./utils/context";
import { ConfirmModalProvider } from "./components/confirm-modal";
import ProtectedRoute from "./routes/protected-route";
import MainLayout from "./layout/main-layout";
import SplashScreen from "./layout/splash-screen";

export const SlideUpSmooth = cssTransition({
  enter: "animate-toast-enter",
  exit: "animate-toast-exit",
  appendPosition: false,
});

export default function AdminShell({ children, isLoginPage = false }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    let fadeTimer;
    const holdTimer = setTimeout(() => {
      setIsFading(true);
      fadeTimer = setTimeout(() => {
        setIsLoading(false);
        setIsFading(false);
      }, 200);
    }, 550);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ContextProvider>
        <ConfirmModalProvider>
          <SplashScreen isVisible={isLoading} isFading={isFading} />
          {isLoginPage ? (
            children
          ) : (
            <ProtectedRoute>
              <MainLayout>{children}</MainLayout>
            </ProtectedRoute>
          )}
          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            hideProgressBar
            closeOnClick
            pauseOnHover={false}
            draggable
            transition={SlideUpSmooth}
            toastStyle={{
              fontFamily: "Manrope, sans-serif",
            }}
          />
        </ConfirmModalProvider>
      </ContextProvider>
    </QueryClientProvider>
  );
}
