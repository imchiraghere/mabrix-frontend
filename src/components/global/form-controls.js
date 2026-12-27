import React from "react";
import AnimatedCheckIcon from "@/components/global/animated-check-icon";
import {
  DEFAULT_COUNTRY_CODE,
  DEFAULT_INPUT_CLASS,
  DEFAULT_LABEL_CLASS,
  FORM_INPUT_ERROR_CLASS,
} from "@/utils/const";

export function FormFieldLabel({ label, required = false, className = DEFAULT_LABEL_CLASS }) {
  if (!label) return null;
  return (
    <label className={className}>
      {label} {required && <span className="text-amber-500">*</span>}
    </label>
  );
}

export function FormFieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-semibold text-red-600 w-full">{message}</p>;
}

export function FormInput({
  label,
  required = false,
  error = "",
  className = DEFAULT_INPUT_CLASS,
  labelClassName = DEFAULT_LABEL_CLASS,
  ...props
}) {
  return (
    <div>
      <FormFieldLabel label={label} required={required} className={labelClassName} />
      <input
        required={required}
        className={`${className} ${error ? FORM_INPUT_ERROR_CLASS : ""}`.trim()}
        {...props}
      />
      <FormFieldError message={error} />
    </div>
  );
}

export function FormPhoneInput({
  label,
  required = false,
  error = "",
  prefix = DEFAULT_COUNTRY_CODE,
  labelClassName = DEFAULT_LABEL_CLASS,
  wrapperClassName = "bg-white border-slate-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/10",
  prefixClassName = "text-slate-700",
  inputClassName = "w-full px-4 py-3 text-xs sm:text-sm font-semibold outline-none bg-transparent",
  ...props
}) {
  return (
    <div>
      <FormFieldLabel label={label} required={required} className={labelClassName} />
      <div
        className={`flex items-stretch rounded-xl border overflow-hidden transition-all ${error
          ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/15 bg-white"
          : wrapperClassName
          }`}
      >
        <span
          aria-label={`Country code ${prefix}`}
          className={`inline-flex items-center px-3.5 bg-slate-100 border-r border-slate-200 text-xs sm:text-sm font-bold select-none shrink-0 ${prefixClassName}`}
        >
          {prefix}
        </span>
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          required={required}
          className={inputClassName}
          {...props}
        />
      </div>
      <FormFieldError message={error} />
    </div>
  );
}

export function FormTextarea({
  label,
  required = false,
  error = "",
  className = `${DEFAULT_INPUT_CLASS} resize-none`,
  labelClassName = DEFAULT_LABEL_CLASS,
  ...props
}) {
  return (
    <div>
      <FormFieldLabel label={label} required={required} className={labelClassName} />
      <textarea
        required={required}
        className={`${className} ${error ? FORM_INPUT_ERROR_CLASS : ""}`.trim()}
        {...props}
      />
      <FormFieldError message={error} />
    </div>
  );
}

export function FormSuccessState({ title, description, buttonText, onReset }) {
  return (
    <div className="p-6 sm:p-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-center flex flex-col items-center gap-3 animate-form-success">
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-1 shadow-xs">
        <AnimatedCheckIcon size={38} />
      </div>
      {title && (
        <h4 className="text-lg sm:text-xl font-bold text-emerald-950">{title}</h4>
      )}
      {description && (
        <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed font-medium max-w-md">
          {description}
        </p>
      )}
      {buttonText && onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-3 px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}
