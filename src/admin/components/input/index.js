import React, { forwardRef, isValidElement } from "react";
import { useField, useFormikContext } from "formik";
import cx from "../../utils/tailwind-merge";
import Label from "../label";

const renderIcon = (icon, defaultSize = 16) => {
  if (!icon) return null;
  if (isValidElement(icon)) return icon;
  if (typeof icon === "function" || (typeof icon === "object" && icon.$$typeof)) {
    const IconComp = icon;
    return <IconComp size={defaultSize} />;
  }
  return null;
};

const Input = forwardRef(
  (
    {
      label,
      labelRight,
      error,
      hint,
      leftIcon,
      rightIcon,
      className,
      wrapperClassName,
      required,
      isRequired,
      type = "text",
      as,
      rows = 3,
      ...props
    },
    ref
  ) => {
    const isReq = required || isRequired;
    const isTextarea = as === "textarea" || type === "textarea";

    const baseStyles =
      "w-full text-sm font-semibold px-3.5 py-2.5 rounded-lg border outline-hidden transition-all duration-200 bg-white dark:bg-[#080b20] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-amber-500 dark:focus:border-amber-400 focus:ring-2 focus:ring-amber-500/15 shadow-2xs";

    const withLeft = leftIcon ? "pl-9" : "";
    const withRight = rightIcon ? "pr-9" : "";
    const errorClass = error
      ? "border-rose-500 focus:border-rose-500 bg-rose-50/20"
      : "";

    return (
      <div className={cx("flex flex-col gap-1.5", wrapperClassName)}>
        {(label || labelRight) && (
          <div className="flex items-center justify-between">
            {label && (
              <Label
                htmlFor={props.id || props.name}
                label={label}
                required={isReq}
                className="mb-0"
              />
            )}
            {labelRight}
          </div>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 flex items-center pointer-events-none z-10">
              {renderIcon(leftIcon)}
            </span>
          )}

          {isTextarea ? (
            <textarea
              ref={ref}
              rows={rows}
              className={cx(
                baseStyles,
                errorClass,
                withLeft,
                withRight,
                "resize-y min-h-[80px]",
                className
              )}
              {...props}
            />
          ) : (
            <input
              ref={ref}
              type={type}
              className={cx(baseStyles, errorClass, withLeft, withRight, className)}
              {...props}
            />
          )}

          {rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center z-10">
              {renderIcon(rightIcon)}
            </span>
          )}
        </div>

        {error && <p className="text-xs text-rose-500 font-bold">{error}</p>}
        {hint && !error && (
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

function FormikInputWithField({ name, error: externalError, onChange, ...props }) {
  const [field, meta] = useField(name);
  const formikContext = useFormikContext();
  const isError =
    ((meta.touched || (formikContext?.submitCount || 0) > 0) && !!meta.error) ||
    !!externalError;
  const helperText =
    (meta.touched || (formikContext?.submitCount || 0) > 0 ? meta.error : "") ||
    externalError ||
    undefined;

  const handleChange = (e) => {
    field.onChange && field.onChange(e);
    onChange && onChange(e);
  };

  return (
    <Input
      {...field}
      {...props}
      name={name}
      onChange={handleChange}
      error={isError ? helperText : undefined}
    />
  );
}

export function FormikInput({ name, formik, error: externalError, onChange, ...props }) {
  const formikContext = useFormikContext();

  if (formik && name) {
    const isError =
      ((formik.touched[name] || (formik.submitCount || 0) > 0) &&
        !!formik.errors[name]) ||
      !!externalError;
    const helperText =
      (formik.touched[name] || (formik.submitCount || 0) > 0
        ? formik.errors[name]
        : "") ||
      externalError ||
      undefined;

    return (
      <Input
        {...props}
        name={name}
        value={formik.values[name] !== undefined ? formik.values[name] : ""}
        onChange={(e) => {
          formik.handleChange(e);
          onChange && onChange(e);
        }}
        onBlur={formik.handleBlur}
        error={isError ? helperText : undefined}
      />
    );
  }

  if (name && formikContext) {
    return (
      <FormikInputWithField
        name={name}
        error={externalError}
        onChange={onChange}
        {...props}
      />
    );
  }

  return <Input name={name} onChange={onChange} error={externalError} {...props} />;
}

Input.FormikInput = FormikInput;
export default Input;
