import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Trash2Icon, XIcon } from "@animateicons/react/lucide";
import Button from "../button";

const ConfirmModalContext = createContext(null);

let globalConfirmHandler = null;

export const confirmDialog = (options) => {
  if (globalConfirmHandler) {
    return globalConfirmHandler(options);
  }
  return Promise.resolve(window.confirm(options?.message || "Are you sure?"));
};

export const ConfirmModalProvider = ({ children }) => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: "Confirm Deletion",
    subtitle: "",
    message: "Are you sure you want to delete this item? This action cannot be undone.",
    confirmText: "Delete",
    cancelText: "Cancel",
    confirmVariant: "delete",
    icon: Trash2Icon,
  });

  const resolverRef = useRef(null);

  const confirm = useCallback((options = {}) => {
    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setModalState({
        isOpen: true,
        title: options.title || "Confirm Deletion",
        subtitle: options.subtitle || "",
        message:
          options.message ||
          "Are you sure you want to proceed with this deletion? This action cannot be undone.",
        confirmText: options.confirmText || "Delete",
        cancelText: options.cancelText || "Cancel",
        confirmVariant: options.confirmVariant || "delete",
        icon: options.icon || Trash2Icon,
      });
    });
  }, []);

  useEffect(() => {
    globalConfirmHandler = confirm;
    return () => {
      globalConfirmHandler = null;
    };
  }, [confirm]);

  const handleClose = useCallback(() => {
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleConfirm = useCallback(() => {
    if (resolverRef.current) {
      resolverRef.current(true);
      resolverRef.current = null;
    }
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  useEffect(() => {
    if (!modalState.isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState.isOpen, handleClose]);

  const IconComponent = modalState.icon || Trash2Icon;

  return (
    <ConfirmModalContext.Provider value={{ confirm }}>
      {children}
      {typeof document !== "undefined" &&
        createPortal(
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            aria-describedby="confirm-modal-desc"
            className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 transition-all duration-200 select-none ${
              modalState.isOpen
                ? "bg-slate-950/75 backdrop-blur-sm opacity-100 pointer-events-auto"
                : "bg-black/0 backdrop-blur-none opacity-0 pointer-events-none"
            }`}
            onClick={handleClose}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-md rounded-2xl bg-white dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800 shadow-2xl shadow-rose-950/20 p-6 sm:p-7 overflow-hidden transition-all duration-200 ${
                modalState.isOpen
                  ? "translate-y-0 opacity-100 scale-100"
                  : "translate-y-4 opacity-0 scale-95"
              }`}
            >
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <XIcon size={16} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 text-rose-500 border border-rose-500/25 flex items-center justify-center mb-4 shadow-xs">
                  <IconComponent size={26} />
                </div>

                <h3
                  id="confirm-modal-title"
                  className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {modalState.title}
                </h3>

                {modalState.subtitle && (
                  <p className="text-xs font-semibold text-amber-500 mt-1">
                    {modalState.subtitle}
                  </p>
                )}

                <p
                  id="confirm-modal-desc"
                  className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed"
                >
                  {modalState.message}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 w-full">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    className="w-full justify-center"
                    onClick={handleClose}
                  >
                    {modalState.cancelText}
                  </Button>
                  <Button
                    type="button"
                    variant={modalState.confirmVariant}
                    size="md"
                    leftIcon={<IconComponent size={14} />}
                    className="w-full justify-center"
                    onClick={handleConfirm}
                  >
                    {modalState.confirmText}
                  </Button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </ConfirmModalContext.Provider>
  );
};

export const useConfirmModal = () => {
  const context = useContext(ConfirmModalContext);
  if (!context) {
    return { confirm: confirmDialog };
  }
  return context;
};

export default ConfirmModalProvider;

