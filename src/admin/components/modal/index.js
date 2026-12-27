import { createContext, useContext, useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import cx from "../../utils/tailwind-merge";
import { XIcon } from "@animateicons/react/lucide";

const ModalContext = createContext({});
const ModalBodyContext = createContext(false);
const openModalStack = [];

// Makes the submit bar of a <form> rendered inside Modal.Body (its last child, containing a
// submit button) stick to the bottom of the scroll area. Negative margins cancel the Body's
// px-4/sm:px-5 and pb-4/sm:pb-5 padding so the bar sits flush with the modal edges.
// Written out in full so Tailwind's scanner picks up every class.
const STICKY_FOOTER =
  "[&_form>div:last-child:has(button[type=submit])]:sticky [&_form>div:last-child:has(button[type=submit])]:bottom-0 [&_form>div:last-child:has(button[type=submit])]:z-10 [&_form>div:last-child:has(button[type=submit])]:bg-slate-50 dark:[&_form>div:last-child:has(button[type=submit])]:bg-[#0c102c] [&_form>div:last-child:has(button[type=submit])]:py-3 [&_form>div:last-child:has(button[type=submit])]:mt-4 [&_form>div:last-child:has(button[type=submit])]:border-t [&_form>div:last-child:has(button[type=submit])]:border-slate-200 dark:[&_form>div:last-child:has(button[type=submit])]:border-slate-800 [&_form>div:last-child:has(button[type=submit])]:-mx-4 sm:[&_form>div:last-child:has(button[type=submit])]:-mx-5 [&_form>div:last-child:has(button[type=submit])]:px-4 sm:[&_form>div:last-child:has(button[type=submit])]:px-5 [&_form>div:last-child:has(button[type=submit])]:-mb-4 sm:[&_form>div:last-child:has(button[type=submit])]:-mb-5";

function Modal({
  isOpen,
  isModalOpen,
  onClose,
  setIsOpen,
  variant = "default",
  placement = "center", // "center" | "drawer"
  maxWidth = "max-w-6xl",
  className = "",
  style = {},
  zIndex = 999,
  title,
  subtitle,
  description,
  icon: IconComp,
  footer,
  bodyClassName = "",
  headerClassName = "",
  footerClassName = "",
  showClose = true,
  children,
}) {
  const isOpenResolved = Boolean(isModalOpen !== undefined ? isModalOpen : isOpen);
  const isDrawer = placement === "drawer";
  const [hasMountedOnce, setHasMountedOnce] = useState(isOpenResolved);
  const [isEntered, setIsEntered] = useState(false);
  const [hasFooter, setHasFooter] = useState(Boolean(footer));

  useEffect(() => {
    if (footer) {
      setHasFooter(true);
    }
  }, [footer]);

  useEffect(() => {
    if (isOpenResolved) {
      setHasMountedOnce(true);
      let innerRaf;
      // Double rAF guarantees the browser paints the off-screen start position before sliding in.
      const outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });
      return () => {
        cancelAnimationFrame(outerRaf);
        if (innerRaf) cancelAnimationFrame(innerRaf);
      };
    }
    setIsEntered(false);
  }, [isOpenResolved]);

  const closeHandler = useCallback(() => {
    if (onClose) {
      onClose();
    } else if (setIsOpen) {
      setIsOpen(false);
    }
  }, [onClose, setIsOpen]);

  useEffect(() => {
    if (!isOpenResolved) return;
    const preventBgScroll = (e) => {
      if (
        !e.target.closest('[role="dialog"]') &&
        !e.target.closest('[data-select-dropdown="true"]') &&
        !e.target.closest('[role="listbox"]')
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", preventBgScroll, { passive: false });
    window.addEventListener("touchmove", preventBgScroll, { passive: false });
    return () => {
      window.removeEventListener("wheel", preventBgScroll);
      window.removeEventListener("touchmove", preventBgScroll);
    };
  }, [isOpenResolved]);

  // Escape closes only the topmost open modal, so a nested dialog never closes its parent.
  useEffect(() => {
    if (!isOpenResolved) return undefined;
    const token = {};
    openModalStack.push(token);
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && openModalStack[openModalStack.length - 1] === token) {
        closeHandler();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      openModalStack.splice(openModalStack.indexOf(token), 1);
    };
  }, [isOpenResolved, closeHandler]);

  if (!hasMountedOnce || typeof document === "undefined") return null;

  const hasDirectHeader = Boolean(title);
  const hasDirectFooter = Boolean(footer);

  const modalContent = (
    <ModalContext.Provider value={{ setIsOpen, onClose: closeHandler, variant, hasFooter, setHasFooter }}>
      <div
        style={{ zIndex }}
        className={cx(
          "fixed inset-0 flex bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 ease-out",
          isDrawer
            ? "items-stretch justify-end p-0"
            : "items-center justify-center p-3 sm:p-5 md:p-6",
          isEntered
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={(e) => {
          // Portaled, but React still bubbles to the owner tree; keep backdrop clicks inside the modal.
          e.stopPropagation();
          closeHandler();
        }}
      >
        <div
          className={cx(
            "relative flex flex-col bg-slate-50 dark:bg-[#0c102c] border-slate-200 dark:border-slate-800/90 shadow-2xl shadow-slate-950/50 w-full overflow-hidden will-change-transform",
            isDrawer
              ? "h-full max-h-screen rounded-none sm:rounded-l-2xl border-l transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "rounded-2xl border max-h-[90vh] min-h-[320px] transition-[transform,opacity] duration-250 ease-out",
            isDrawer
              ? isEntered
                ? "translate-x-0"
                : "translate-x-full"
              : isEntered
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-4 opacity-0 scale-95",
            maxWidth,
            className
          )}
          style={style}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          {hasDirectHeader && (
            <Modal.Heading
              title={title}
              description={subtitle || description}
              icon={IconComp}
              showClose={showClose}
              className={headerClassName}
            />
          )}

          {hasDirectHeader ? (
            <Modal.Body className={bodyClassName}>{children}</Modal.Body>
          ) : (
            children
          )}

          {hasDirectFooter && (
            <Modal.Footer className={footerClassName}>{footer}</Modal.Footer>
          )}
        </div>
      </div>
    </ModalContext.Provider>
  );

  return createPortal(modalContent, document.body);
}

Modal.displayName = "Modal";

Modal.Heading = function Heading({
  title,
  description,
  icon: Icon,
  showClose = true,
  className = "",
  ...props
}) {
  const context = useContext(ModalContext);
  const { setIsOpen, onClose, variant } = context || {};
  const isDanger = variant === "danger" || variant === "delete";
  const handleClose = onClose || (() => setIsOpen?.(false));

  return (
    <div
      className={cx(
        "sticky top-0 z-20 px-5 py-3.5 flex-shrink-0 border-b select-none",
        isDanger
          ? "bg-rose-900/90 text-white border-rose-800"
          : "bg-slate-900 dark:bg-[#0a0e28] text-white border-slate-800",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/25 flex items-center justify-center shrink-0 shadow-2xs">
              <Icon size={18} />
            </div>
          )}
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-white leading-snug tracking-tight truncate">
              {title}
            </h2>
            {description && (
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate max-w-2xl font-medium">
                {description}
              </p>
            )}
          </div>
        </div>

        {showClose && (
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <XIcon size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

Modal.Header = Modal.Heading;

Modal.Body = function Body({ children, className = "", scrollable = true }) {
  const { hasFooter } = useContext(ModalContext);

  return (
    <ModalBodyContext.Provider value={true}>
      <div
        className={cx(
          "flex-1 text-sm text-slate-800 dark:text-slate-100 px-4 sm:px-5 pt-4 sm:pt-5 space-y-4 flex flex-col bg-slate-50 dark:bg-[#0c102c]",
          hasFooter ? "pb-0 sm:pb-0" : "pb-4 sm:pb-5",
          scrollable && "overflow-y-auto modal-scrollbar",
          scrollable && !hasFooter && STICKY_FOOTER,
          className
        )}
      >
        {children}
      </div>
    </ModalBodyContext.Provider>
  );
};

Modal.Footer = function Footer({
  children,
  className = "",
  infoText,
  infoIcon: InfoIcon,
}) {
  const { setHasFooter } = useContext(ModalContext);
  const isInsideBody = useContext(ModalBodyContext);

  useEffect(() => {
    if (setHasFooter) {
      setHasFooter(true);
      return () => setHasFooter(false);
    }
  }, [setHasFooter]);

  // Strip negative margins passed from callers like -mx-4, -mb-4, -mb-5, etc.
  // so the global component centrally manages exact flush alignment with the modal borders
  const sanitizedClassName = className
    ? className.replace(/-m[xyb]-\d+/g, "").trim()
    : "";

  return (
    <div
      className={cx(
        "sticky bottom-0 z-30 px-4 sm:px-5 py-3 sm:py-3.5 border-t border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0a0e28]/95 backdrop-blur-md shrink-0 mt-auto shadow-[0_-4px_12px_rgba(0,0,0,0.03)]",
        isInsideBody && "-mx-4 sm:-mx-5 mb-0 sm:mb-0",
        sanitizedClassName
      )}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {(infoText || InfoIcon) ? (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
            {InfoIcon && <InfoIcon size={14} className="text-amber-500" />}
            {infoText && <span>{infoText}</span>}
          </div>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-2.5 ml-auto">{children}</div>
      </div>
    </div>
  );
};

Modal.Section = function ModalSection({
  title,
  description,
  badge,
  children,
  className = "",
}) {
  return (
    <div
      className={cx(
        "p-3.5 sm:p-4 rounded-xl bg-slate-50/70 dark:bg-[#101438]/50 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-3",
        className
      )}
    >
      {(title || description || badge) && (
        <div className="border-b border-slate-200/80 dark:border-slate-800/80 pb-2 flex items-start justify-between gap-3">
          <div>
            {title && (
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                {title}
              </h4>
            )}
            {description && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {description}
              </p>
            )}
          </div>
          {badge && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 shrink-0">
              {badge}
            </span>
          )}
        </div>
      )}
      <div className="space-y-3">{children}</div>
    </div>
  );
};

Modal.Field = function ModalField({
  label,
  required,
  hint,
  children,
  className = "",
}) {
  return (
    <div className={cx("space-y-1.5", className)}>
      {label && (
        <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
          {label}
          {required && <span className="text-rose-500 font-bold">*</span>}
        </label>
      )}
      {children}
      {hint && (
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}
    </div>
  );
};

export default Modal;
