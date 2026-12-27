import React from "react";
import { toast, cssTransition } from "react-toastify";
import { XIcon } from "@animateicons/react/lucide";

const SlideUpSmooth = cssTransition({
  enter: "animate-toast-enter",
  exit: "animate-toast-exit",
  appendPosition: false,
});

const baseProps = {
  position: "bottom-right",
  autoClose: 3000,
  hideProgressBar: true,
  pauseOnFocusLoss: true,
  draggable: true,
  pauseOnHover: true,
  icon: false,
  closeButton: false,
  transition: SlideUpSmooth,
};

const renderToastCard = (label, desc, bgColor, closeToast) => (
  <div
    className={`relative ${bgColor} text-white rounded-xl py-3 px-4 pr-8 w-full sm:w-[320px] shadow-xl font-[Manrope,sans-serif]`}
  >
    <div className="text-xs font-extrabold leading-snug">{label}</div>
    {desc && (
      <div className="text-[11px] font-semibold opacity-95 leading-snug mt-0.5">
        {desc}
      </div>
    )}
    <button
      type="button"
      onClick={closeToast}
      className="absolute top-2.5 right-2.5 text-white/80 hover:text-white transition cursor-pointer p-0.5"
      aria-label="Close"
    >
      <XIcon size={14} />
    </button>
  </div>
);

export const toaster = {
  success: (label, desc) =>
    toast.success(
      ({ closeToast }) =>
        renderToastCard(label, desc, "bg-[#12b76a]", closeToast),
      baseProps
    ),
  warning: (label, desc) =>
    toast.warning(
      ({ closeToast }) =>
        renderToastCard(label, desc, "bg-[#f79009]", closeToast),
      baseProps
    ),
  error: (label, desc) =>
    toast.error(
      ({ closeToast }) =>
        renderToastCard(label, desc, "bg-[#ef4444]", closeToast),
      baseProps
    ),
  info: (label, desc) =>
    toast.info(
      ({ closeToast }) =>
        renderToastCard(label, desc, "bg-[#2e90fa]", closeToast),
      baseProps
    ),
  clear: () => toast.dismiss(),
};

const useToaster = () => toaster;
export default useToaster;
