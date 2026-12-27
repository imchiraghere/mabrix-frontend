import React from "react";
import cx from "../../utils/tailwind-merge";

const Label = ({ label, text, required, isRequired, className = "", children, ...props }) => {
  const isReq = required || isRequired;

  return (
    <label
      className={cx(
        "block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1",
        className
      )}
      {...props}
    >
      {label || text || children}
      {isReq && <span className="text-rose-500 font-extrabold ml-0.5">*</span>}
    </label>
  );
};

export default Label;
