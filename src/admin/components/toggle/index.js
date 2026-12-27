import React from "react";
import { useField } from "formik";

const FormikToggle = ({ name, label, disabled, ...props }) => {
  const [field, , helpers] = useField(name);
  const isEnabled = Boolean(field.value);

  const handleToggle = (e) => {
    e?.stopPropagation?.();
    if (disabled) return;
    helpers.setValue(!isEnabled);
  };

  return (
    <div className="flex items-center justify-start gap-2">
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-label={label || name}
        className={`w-11 h-6 flex items-center rounded-full p-1 transition-all duration-200 cursor-pointer ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${isEnabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"}`}
        {...props}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
            isEnabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
      {label && <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{label}</p>}
    </div>
  );
};

const ControlledToggle = ({ enabled = false, onChange, label, disabled, ...props }) => {
  const isEnabled = Boolean(enabled);

  const handleToggle = (e) => {
    e?.stopPropagation?.();
    if (disabled) return;
    onChange && onChange(!isEnabled);
  };

  return (
    <div className="flex items-center justify-start gap-2">
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-label={label || "Toggle"}
        className={`w-11 h-6 flex items-center rounded-full p-1 transition-all duration-200 cursor-pointer ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${isEnabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"}`}
        {...props}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
            isEnabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
      {label && <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{label}</p>}
    </div>
  );
};

const ToggleSwitch = ({ name, ...props }) => {
  if (name) {
    return <FormikToggle name={name} {...props} />;
  }
  return <ControlledToggle {...props} />;
};

export default ToggleSwitch;

