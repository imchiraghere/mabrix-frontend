import React, {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  isValidElement,
} from "react";
import { createPortal } from "react-dom";
import { useField, useFormikContext } from "formik";
import cx from "../../utils/tailwind-merge";
import Label from "../label";
import {
  ChevronDownIcon,
  CheckIcon,
  SearchIcon,
  XIcon,
} from "@animateicons/react/lucide";

const renderIcon = (icon, defaultSize = 15, extraClass = "") => {
  if (!icon) return null;
  if (isValidElement(icon)) return icon;
  if (typeof icon === "function" || (typeof icon === "object" && icon.$$typeof)) {
    const IconComp = icon;
    return <IconComp size={defaultSize} className={extraClass} />;
  }
  return null;
};

export function Select({
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  label,
  labelRight,
  required = false,
  isRequired = false,
  disabled = false,
  isDisabled = false,
  error,
  hint,
  leftIcon,
  className = "",
  wrapperClassName = "",
  triggerClassName = "",
  searchable,
  size = "md",
  ...props
}) {
  const isReq = required || isRequired;
  const isDis = disabled || isDisabled;

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownStyle, setDropdownStyle] = useState({
    opacity: 0,
    visibility: "hidden",
  });

  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Normalize options array
  const normalizedOptions = useMemo(() => {
    if (!Array.isArray(options)) return [];
    return options.map((opt) => {
      if (typeof opt === "object" && opt !== null) {
        return {
          label: opt.label !== undefined ? String(opt.label) : String(opt.value),
          value: opt.value !== undefined ? opt.value : opt.label,
          icon: opt.icon,
          disabled: !!opt.disabled,
          description: opt.description,
        };
      }
      return {
        label: String(opt),
        value: opt,
        icon: null,
        disabled: false,
        description: null,
      };
    });
  }, [options]);

  const selectedOption = useMemo(() => {
    if (value === undefined || value === null || value === "") return null;
    return (
      normalizedOptions.find(
        (opt) => String(opt.value) === String(value)
      ) || null
    );
  }, [normalizedOptions, value]);

  const showSearch =
    searchable !== undefined ? searchable : normalizedOptions.length > 7;

  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return normalizedOptions;
    const term = searchTerm.toLowerCase();
    return normalizedOptions.filter(
      (opt) =>
        opt.label.toLowerCase().includes(term) ||
        (opt.description && opt.description.toLowerCase().includes(term))
    );
  }, [normalizedOptions, searchTerm]);

  // Click outside handling
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Dropdown portal positioning
  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (!triggerRef.current || !dropdownRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const MAX_HEIGHT = 280;
      const GAP = 6;

      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const isBelowMidpoint =
        rect.top > window.innerHeight / 2 && spaceBelow < 180;

      let topPosition;
      let calculatedMaxHeight;

      if (isBelowMidpoint) {
        calculatedMaxHeight = Math.min(MAX_HEIGHT, spaceAbove - GAP - 12);
        topPosition = rect.top - calculatedMaxHeight - GAP;
      } else {
        calculatedMaxHeight = Math.min(MAX_HEIGHT, spaceBelow - GAP - 12);
        topPosition = rect.bottom + GAP;
      }

      let leftPosition = rect.left;
      let width = rect.width;
      if (leftPosition + width > window.innerWidth) {
        leftPosition = Math.max(10, window.innerWidth - width - 16);
      }

      setDropdownStyle({
        position: "fixed",
        left: `${leftPosition}px`,
        top: `${topPosition}px`,
        width: `${width}px`,
        maxHeight: `${calculatedMaxHeight}px`,
        zIndex: 99999,
        opacity: 1,
        visibility: "visible",
      });
    };

    updatePosition();
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }

    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, searchTerm, filteredOptions.length, showSearch]);

  const handleSelect = (val, opt) => {
    if (onChange) onChange(val, opt);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleToggle = () => {
    if (isDis) return;
    setIsOpen((prev) => !prev);
  };

  const isSmall = size === "sm";

  const dropdownPortal = isOpen && typeof window !== "undefined" && (
    createPortal(
      <div
        ref={dropdownRef}
        role="listbox"
        style={dropdownStyle}
        className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0c1222] shadow-2xl overflow-hidden flex flex-col py-1.5 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150"
      >
        {showSearch && (
          <div className="p-2 border-b border-slate-100 dark:border-slate-800">
            <div className="relative flex items-center">
              <SearchIcon
                size={14}
                className="absolute left-2.5 text-slate-400 pointer-events-none"
              />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs font-semibold pl-8 pr-7 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <XIcon size={12} />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="overflow-y-auto max-h-56 divide-y divide-slate-100/50 dark:divide-slate-800/40 p-1 space-y-0.5">
          {filteredOptions.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs font-medium text-slate-400">
              No matching options
            </div>
          ) : (
            filteredOptions.map((opt, idx) => {
              const isSelected =
                selectedOption &&
                String(selectedOption.value) === String(opt.value);
              const isDisabledOpt = opt.disabled;

              return (
                <button
                  key={opt.value !== undefined ? String(opt.value) : idx}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={isDisabledOpt}
                  onClick={() => !isDisabledOpt && handleSelect(opt.value, opt)}
                  className={cx(
                    "w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2.5 transition-all duration-150 cursor-pointer",
                    isSelected
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold border-l-2 border-amber-500"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80",
                    isDisabledOpt &&
                      "opacity-40 cursor-not-allowed bg-transparent hover:bg-transparent"
                  )}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    {opt.icon && (
                      <span
                        className={cx(
                          "shrink-0",
                          isSelected
                            ? "text-amber-500"
                            : "text-slate-400 dark:text-slate-500"
                        )}
                      >
                        {renderIcon(opt.icon, 15)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate">{opt.label}</div>
                      {opt.description && (
                        <div className="text-[10px] text-slate-400 font-normal truncate mt-0.5">
                          {opt.description}
                        </div>
                      )}
                    </div>
                  </div>

                  {isSelected && (
                    <CheckIcon
                      size={14}
                      className="text-amber-500 shrink-0"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>,
      document.body
    )
  );

  const displayIcon = selectedOption?.icon || leftIcon;

  return (
    <div className={cx("flex flex-col gap-1.5", wrapperClassName)}>
      {(label || labelRight) && (
        <div className="flex items-center justify-between">
          {label && (
            <Label
              htmlFor={props.id || name}
              label={label}
              required={isReq}
              className="mb-0"
            />
          )}
          {labelRight}
        </div>
      )}

      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          id={props.id || name}
          disabled={isDis}
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={cx(
            "w-full text-left font-semibold rounded-xl border outline-hidden transition-all duration-200 flex items-center justify-between gap-2.5 bg-white dark:bg-[#080b20] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white shadow-2xs hover:border-slate-300 dark:hover:border-slate-600 focus:border-amber-500 dark:focus:border-amber-400 focus:ring-2 focus:ring-amber-500/15 cursor-pointer",
            isSmall
              ? "px-3 py-1.5 text-xs rounded-lg"
              : "px-3.5 py-2.5 text-sm rounded-xl",
            isOpen &&
              "border-amber-500 dark:border-amber-400 ring-2 ring-amber-500/20",
            error &&
              "border-rose-500 focus:border-rose-500 bg-rose-50/20 dark:bg-rose-950/20",
            isDis &&
              "opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-800/50",
            triggerClassName,
            className
          )}
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {displayIcon && (
              <span className="shrink-0 text-slate-400 dark:text-slate-500">
                {renderIcon(displayIcon, isSmall ? 13 : 15)}
              </span>
            )}
            <span
              className={cx(
                "truncate",
                !selectedOption && "text-slate-400 dark:text-slate-500 font-normal"
              )}
            >
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </div>

          <ChevronDownIcon
            size={isSmall ? 13 : 16}
            className={cx(
              "shrink-0 transition-transform duration-200",
              isOpen ? "rotate-180 text-amber-500" : "text-slate-400"
            )}
          />
        </button>

        {dropdownPortal}
      </div>

      {error && <p className="text-xs text-rose-500 font-bold">{error}</p>}
      {hint && !error && (
        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
          {hint}
        </p>
      )}
    </div>
  );
}

function FormikSelectorWithField({
  name,
  error: externalError,
  onChange,
  ...props
}) {
  const [field, meta] = useField(name);
  const formikContext = useFormikContext();
  const isError =
    ((meta.touched || (formikContext?.submitCount || 0) > 0) && !!meta.error) ||
    !!externalError;
  const helperText =
    (meta.touched || (formikContext?.submitCount || 0) > 0 ? meta.error : "") ||
    externalError ||
    undefined;

  const handleChange = (val, opt) => {
    formikContext.setFieldValue(name, val);
    if (onChange) onChange(val, opt);
  };

  return (
    <Select
      {...props}
      name={name}
      value={field.value}
      onChange={handleChange}
      error={isError ? helperText : undefined}
    />
  );
}

export function FormikSelector({
  name,
  formik,
  error: externalError,
  onChange,
  ...props
}) {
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

    const handleChange = (val, opt) => {
      formik.setFieldValue(name, val);
      if (onChange) onChange(val, opt);
    };

    return (
      <Select
        {...props}
        name={name}
        value={formik.values[name] !== undefined ? formik.values[name] : ""}
        onChange={handleChange}
        error={isError ? helperText : undefined}
      />
    );
  }

  if (name && formikContext) {
    return (
      <FormikSelectorWithField
        name={name}
        error={externalError}
        onChange={onChange}
        {...props}
      />
    );
  }

  return (
    <Select
      name={name}
      onChange={onChange}
      error={externalError}
      {...props}
    />
  );
}

export const FormikSelect = FormikSelector;
export const SelectInput = Select;
Select.Formik = FormikSelector;

export default Select;

