import { toast, cssTransition } from "react-toastify";
import { MdClose } from "react-icons/md";
import { TOAST_TYPE } from "./constant";

export { TOAST_TYPE };

const CloseButton = ({ closeToast }) => (
  <button
    type="button"
    onClick={closeToast}
    className="absolute top-3 right-3 text-white/80 hover:text-white hover:bg-white/20 p-1 rounded-full transition-all flex items-center justify-center cursor-pointer"
    aria-label="Close notification"
  >
    <MdClose size={16} />
  </button>
);

const SmoothSlideUp = cssTransition({
  enter: "animate-toast-enter",
  exit: "animate-toast-exit",
});

const VARIANTS = {
  "coming-soon": "!bg-blue-600 border !border-blue-500/50",
  success: "!bg-[#278A65] border !border-[#278A65]/50",
  error: "!bg-red-500 border !border-red-400/50",
  warning: "!bg-orange-500 border !border-orange-400/50",
  info: "!bg-sky-500 border !border-sky-400/50",
};

const CustomToastContent = ({ title, message }) => (
  <div className="flex flex-col justify-center w-full">
    {title && <h4 className="text-sm font-bold text-white mb-0.5">{title}</h4>}
    <p className="text-xs font-semibold text-white/95">{message}</p>
  </div>
);

export const TOAST_MESSAGES = {
  VISIBILITY_UPDATED: "Section visibility updated successfully!",
  VISIBILITY_FAILED: "Failed to update section visibility.",
  CHANGES_SAVED: "Changes saved successfully!",
  CHANGES_FAILED: "Failed to save changes.",
  RESET_SUCCESS: "Homepage sections reset to default.",
};

export const TOAST_CONFIG = {
  VISIBILITY_UPDATED: {
    title: "Success",
    message: TOAST_MESSAGES.VISIBILITY_UPDATED,
    type: "success",
  },
  VISIBILITY_FAILED: {
    title: "Error",
    message: TOAST_MESSAGES.VISIBILITY_FAILED,
    type: "error",
  },
  CHANGES_SAVED: {
    title: "Success",
    message: TOAST_MESSAGES.CHANGES_SAVED,
    type: "success",
  },
  CHANGES_FAILED: {
    title: "Error",
    message: TOAST_MESSAGES.CHANGES_FAILED,
    type: "error",
  },
  RESET_SUCCESS: {
    title: "Success",
    message: TOAST_MESSAGES.RESET_SUCCESS,
    type: "success",
  },
};

/**
 * Global toast notification helper
 * @param {Object} options
 * @param {string} [options.title] - Optional title for the toast
 * @param {string} options.message - The main message of the toast
 * @param {'coming-soon'|'success'|'error'|'warning'|'info'} [options.type] - Variant color
 */
export const showToast = ({ title, message, type = "coming-soon" }) => {
  const bgClass = VARIANTS[type] || VARIANTS["coming-soon"];

  toast(<CustomToastContent title={title} message={message} />, {
    position: "bottom-right",
    autoClose: 3500,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    transition: SmoothSlideUp,
    className: `${bgClass} !text-white !rounded-2xl !shadow-xl !mb-4 !mr-4 flex items-start !relative`,
    bodyClassName: "!p-1 !m-0 flex items-center w-full !pr-8",
    closeButton: CloseButton,
    icon: false,
  });
};

export default showToast;
