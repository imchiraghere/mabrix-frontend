import React, { useState, useMemo, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useField, useFormikContext, getIn } from "formik";
import * as LucideIcons from "@animateicons/react/lucide";
import { YoutubeIcon } from "@animateicons/react/huge";
import cx from "../../utils/tailwind-merge";
import Label from "../label";
import RenderImage from "../render-image";
import { uploadFile } from "../../api/utils";
import { showToast } from "../../utils/toast";

const isImageIconValue = (val) => {
  if (!val || typeof val !== "string") return false;
  const trimmed = val.trim();
  return (
    trimmed.startsWith("/") ||
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\//i.test(trimmed) ||
    /\.(webp|png|jpe?g|svg|gif|avif)(\?.*)?$/i.test(trimmed)
  );
};

const COMBINED_ICONS = {
  ...LucideIcons,
  Youtube: YoutubeIcon,
  YoutubeIcon: YoutubeIcon,
};

const ALL_ICON_KEYS = Array.from(
  new Set(
    Object.keys(COMBINED_ICONS).filter((key) => key.endsWith("Icon"))
  )
);

const CATEGORY_MAP = {
  all: { label: "All Icons" },
  social: {
    label: "Social & Channels",
    keywords: [
      "facebook",
      "instagram",
      "linkedin",
      "twitter",
      "youtube",
      "message",
      "share",
      "send",
      "globe",
      "link",
      "at",
      "mail",
      "phone",
      "video",
      "tv",
      "rss",
    ],
  },
  energy: {
    label: "Solar & Energy",
    keywords: [
      "sun", "zap", "plug", "battery", "flame", "sparkle", "fuel", "gauge", "activity", "power",
      "solar", "panel", "roof", "house", "home", "leaf", "tree", "cloud", "bolt", "lightning",
      "thermometer", "wind", "recycle", "globe", "eco", "switch", "circuit", "wave", "droplet",
      "bulb", "light", "energy", "electric", "flash", "volt", "watt", "charge", "meter",
    ],
  },
  trust: {
    label: "Trust & Awards",
    keywords: ["medal", "award", "trophy", "crown", "shield", "badge", "star", "check"],
  },
  business: {
    label: "Business & EPC",
    keywords: ["building", "factory", "briefcase", "trend", "landmark", "store", "warehouse", "truck", "users"],
  },
  docs: {
    label: "Docs & EPC",
    keywords: ["file", "folder", "clipboard", "scroll", "receipt", "book", "newspaper"],
  },
  finance: {
    label: "Finance & ROI",
    keywords: ["coin", "dollar", "wallet", "percent", "piggy", "credit", "bank", "chart"],
  },
  tools: {
    label: "Tools & Hardware",
    keywords: ["slider", "wrench", "hammer", "cog", "setting", "tool", "cpu", "hard"],
  },
  support: {
    label: "Contact & Support",
    keywords: ["phone", "mail", "message", "headphone", "help", "question", "info", "at-sign", "bell"],
  },
};

export const getIconComponent = (name) => {
  if (!name) return null;
  if (typeof name === "function") return name;
  if (typeof name === "object" && name.$$typeof) return name;

  const clean = String(name).trim();
  if (!clean) return null;

  if (COMBINED_ICONS[clean]) return COMBINED_ICONS[clean];
  if (COMBINED_ICONS[`${clean}Icon`]) return COMBINED_ICONS[`${clean}Icon`];

  const capitalized = clean.charAt(0).toUpperCase() + clean.slice(1);
  if (COMBINED_ICONS[capitalized]) return COMBINED_ICONS[capitalized];
  if (COMBINED_ICONS[`${capitalized}Icon`]) return COMBINED_ICONS[`${capitalized}Icon`];

  const lower = clean.toLowerCase();
  const lowerWithIcon = lower.endsWith("icon") ? lower : `${lower}icon`;

  const foundExact = ALL_ICON_KEYS.find(
    (k) => k.toLowerCase() === lowerWithIcon || k.toLowerCase() === lower
  );
  if (foundExact) return COMBINED_ICONS[foundExact];

  const foundPrefix = ALL_ICON_KEYS.find((k) =>
    k.toLowerCase().startsWith(lower)
  );
  if (foundPrefix) return COMBINED_ICONS[foundPrefix];

  return null;
};

export function RenderIcon({
  name,
  size = 18,
  className = "",
  style = {},
  fallback: Fallback = null,
}) {
  if (isImageIconValue(name)) {
    return (
      <span
        style={{ width: size, height: size, ...style }}
        className={cx("inline-flex items-center justify-center overflow-hidden shrink-0", className)}
      >
        <RenderImage fileKey={name} alt="Icon" className="w-full h-full object-contain" />
      </span>
    );
  }
  const IconComp = getIconComponent(name);
  if (!IconComp) {
    if (Fallback) return <Fallback size={size} className={className} style={style} />;
    return null;
  }
  return <IconComp size={size} className={className} style={style} />;
}

export function IconPickerModal({
  isOpen,
  onClose,
  selectedIcon = "",
  onSelectIcon,
  allowImage = false,
  title = "Select Animate Icon",
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const res = await uploadFile({ file, acceptedFormat: file.type });
      const uploadedKey = res?.data?.data?.file_url || res?.data?.file_url || res?.data?.url;
      if (uploadedKey) {
        onSelectIcon(uploadedKey);
        showToast({
          title: "Icon Image Uploaded",
          message: `${file.name} selected as icon.`,
          type: "success",
        });
        onClose();
      }
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || err.message || "Could not upload image icon.",
        type: "error",
      });
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
      setActiveCategory("all");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredIcons = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    let list = ALL_ICON_KEYS;

    if (activeCategory !== "all") {
      const catConfig = CATEGORY_MAP[activeCategory];
      if (catConfig?.keywords) {
        list = list.filter((key) => {
          const lower = key.toLowerCase();
          return catConfig.keywords.some((kw) => lower.includes(kw));
        });
      }
    }

    if (!term) return list;

    return list.filter((key) => key.toLowerCase().includes(term));
  }, [searchTerm, activeCategory]);

  if (!isOpen || typeof document === "undefined") return null;

  const SearchIcon = LucideIcons.SearchIcon || LucideIcons.SparklesIcon;
  const XIcon = LucideIcons.XIcon || LucideIcons.CircleCheckIcon;
  const SparklesIcon = LucideIcons.SparklesIcon;

  return createPortal(
    <div
      className="fixed inset-0 z-[120000] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] bg-white dark:bg-[#0c102e] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150 text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-4 sm:px-5 sm:py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              {SparklesIcon && <SparklesIcon size={18} />}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">{title}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {ALL_ICON_KEYS.length} Icons
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Click any icon to instantly select it for your component.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {XIcon && <XIcon size={16} />}
          </button>
        </div>

        <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
            <div className="relative flex items-center flex-1">
              {SearchIcon && (
                <SearchIcon
                  size={16}
                  className="absolute left-3.5 text-slate-400 pointer-events-none"
                />
              )}
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search icons (e.g. sun, medal, shield, zap, coin, file, building, check)..."
                className="w-full text-xs font-semibold pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080b20] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {XIcon && <XIcon size={14} />}
                </button>
              )}
            </div>

            {allowImage && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1b1969] hover:bg-amber-500 text-white hover:text-slate-950 text-xs font-bold transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {LucideIcons.UploadIcon && <LucideIcons.UploadIcon size={14} />}
                  <span>{isUploading ? "Uploading..." : "Upload Image Icon"}</span>
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {Object.entries(CATEGORY_MAP).map(([key, cat]) => {
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveCategory(key)}
                  className={cx(
                    "px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer",
                    isActive
                      ? "bg-amber-500 text-slate-950 font-bold shadow-xs"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3 sm:p-4 overflow-y-auto max-h-[440px] flex-1">
          {filteredIcons.length === 0 ? (
            <div className="py-12 text-center text-xs font-medium text-slate-400">
              No icons found matching &quot;{searchTerm}&quot;. Try searching another keyword.
            </div>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {filteredIcons.map((iconKey) => {
                const IconComp = COMBINED_ICONS[iconKey];
                if (!IconComp) return null;
                const isSelected =
                  selectedIcon === iconKey ||
                  selectedIcon === iconKey.replace(/Icon$/, "");

                const displayName = iconKey.replace(/Icon$/, "");

                return (
                  <button
                    key={iconKey}
                    type="button"
                    onClick={() => {
                      onSelectIcon(iconKey);
                      onClose();
                    }}
                    className={cx(
                      "group p-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer text-center",
                      isSelected
                        ? "bg-amber-500 text-slate-950 border-amber-500 font-bold shadow-md scale-105"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/[0.06] hover:scale-105 shadow-2xs"
                    )}
                    title={iconKey}
                  >
                    <IconComp size={22} className="shrink-0 transition-transform group-hover:scale-110" />
                    <span className="text-[10px] w-full truncate leading-tight opacity-80 group-hover:opacity-100">
                      {displayName}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-3 sm:px-5 sm:py-3 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shrink-0">
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">
            Showing <span className="font-bold text-slate-800 dark:text-slate-200">{filteredIcons.length}</span> icons
            {selectedIcon && (
              <span className="ml-2 font-semibold text-amber-500">
                • Current: {selectedIcon}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {selectedIcon && (
              <button
                type="button"
                onClick={() => {
                  onSelectIcon("");
                  onClose();
                }}
                className="px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold transition cursor-pointer"
              >
                Clear Icon
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function IconSelector({
  name,
  value: valueProp,
  onChange: onChangeProp,
  label,
  labelRight,
  placeholder = "Select icon",
  required = false,
  isRequired = false,
  disabled = false,
  error,
  hint,
  compact = false,
  allowImage = false,
  className = "",
  wrapperClassName = "",
  modalTitle = "Select Animate Icon",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isReq = required || isRequired;
  const formik = useFormikContext();

  // Auto-bind to the surrounding Formik form by field name when used
  // uncontrolled (no value/onChange passed), e.g. <IconSelector name="items.0.icon" />.
  const isFormikBound = Boolean(
    formik && name && valueProp === undefined && !onChangeProp
  );
  const value = isFormikBound ? getIn(formik.values, name) : valueProp;
  const onChange = isFormikBound
    ? (iconKey) => formik.setFieldValue(name, iconKey)
    : onChangeProp;

  const currentIconName = value || "";
  const isImageIcon = isImageIconValue(currentIconName);
  const IconComponent = isImageIcon ? null : getIconComponent(currentIconName);

  const handleSelect = (iconKey) => {
    if (onChange) onChange(iconKey);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (onChange) onChange("");
  };

  const XIcon = LucideIcons.XIcon;
  const PlusIcon = LucideIcons.PlusIcon;

  return (
    <div className={cx("flex flex-col gap-1.5", wrapperClassName)}>
      {(label || labelRight) && (
        <div className="flex items-center justify-between">
          {label && (
            <Label
              htmlFor={name}
              label={label}
              required={isReq}
              className="mb-0"
            />
          )}
          {labelRight}
        </div>
      )}

      <div className={cx("relative", compact && "w-fit")}>
        <button
          type="button"
          id={name}
          disabled={disabled}
          title={currentIconName || placeholder}
          onClick={() => !disabled && setIsOpen(true)}
          className={cx(
            "h-[42px] text-left rounded-lg border outline-hidden transition-all duration-200 flex items-center bg-white dark:bg-[#080b20] border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white shadow-2xs hover:border-slate-300 dark:hover:border-slate-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15 cursor-pointer",
            compact ? "w-auto px-1.5 gap-1 justify-center" : "w-full justify-between gap-2 px-2",
            error && "border-rose-500 bg-rose-50/20",
            disabled && "opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-800/50",
            className,
          )}
        >
          <div className={cx("flex items-center min-w-0", compact ? "gap-0" : "gap-2 flex-1")}>
            <div className="w-7 h-7 rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 overflow-hidden">
              {isImageIcon ? (
                <RenderImage
                  fileKey={currentIconName}
                  alt="Icon"
                  className="w-full h-full object-contain p-0.5"
                />
              ) : IconComponent ? (
                <IconComponent size={16} />
              ) : (
                PlusIcon && <PlusIcon size={15} className="text-slate-400" />
              )}
            </div>

            {!compact && !currentIconName && (
              <span className="text-xs font-medium text-slate-400 truncate">
                {placeholder}
              </span>
            )}
          </div>

          {currentIconName && !disabled && (
            <span
              role="button"
              tabIndex={0}
              onClick={handleClear}
              className="w-5 h-5 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer shrink-0"
              title="Clear icon"
            >
              {XIcon && <XIcon size={12} />}
            </span>
          )}
        </button>

        <IconPickerModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          selectedIcon={currentIconName}
          onSelectIcon={handleSelect}
          allowImage={allowImage}
          title={modalTitle}
        />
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

function FormikIconSelectorWithField({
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

  const handleChange = (iconKey) => {
    formikContext.setFieldValue(name, iconKey);
    if (onChange) onChange(iconKey);
  };

  return (
    <IconSelector
      {...props}
      name={name}
      value={field.value}
      onChange={handleChange}
      error={isError ? helperText : undefined}
    />
  );
}

export function FormikIconSelector({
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

    const handleChange = (iconKey) => {
      formik.setFieldValue(name, iconKey);
      if (onChange) onChange(iconKey);
    };

    return (
      <IconSelector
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
      <FormikIconSelectorWithField
        name={name}
        error={externalError}
        onChange={onChange}
        {...props}
      />
    );
  }

  return (
    <IconSelector
      name={name}
      onChange={onChange}
      error={externalError}
      {...props}
    />
  );
}

export default FormikIconSelector;

