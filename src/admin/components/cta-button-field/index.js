import React, { useState, useRef } from "react";
import { useFormikContext, getIn } from "formik";
import { FormikInput } from "../input";
import Label from "../label";
import Button from "../button";
import IconSelector from "../icon-selector";
import { uploadFile } from "../../api/utils";
import { showToast } from "../../utils/toast";
import {
  UploadIcon,
  LinkIcon,
  FileTextIcon,
  XIcon,
  CheckIcon,
} from "@animateicons/react/lucide";

export default function CtaButtonField({
  label = "Action Button",
  buttonTextName,
  buttonTextPlaceholder = "e.g. Click Here",
  buttonLinkName,
  buttonIconName,
  buttonIconLabel = "Button Icon",
  icon: HeaderIcon,
  defaultMode = "url",
  className = "",
}) {
  const formik = useFormikContext();
  const currentLink = formik ? getIn(formik.values, buttonLinkName) || "" : "";

  // Always default to "url" (input type and web) as requested
  const [mode, setMode] = useState(defaultMode);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleClear = () => {
    if (formik && buttonLinkName) {
      formik.setFieldValue(buttonLinkName, "");
    }
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      showToast({
        title: "Invalid File Type",
        message: "Please upload a valid PDF document (.pdf).",
        type: "error",
      });
      return;
    }

    try {
      setIsUploading(true);
      const res = await uploadFile({ file, acceptedFormat: "application/pdf" });
      const uploadedKey =
        res?.data?.data?.file_url ||
        res?.data?.file_url ||
        res?.data?.url ||
        res?.data?.data?.url ||
        res?.key ||
        res?.file_key ||
        res?.data?.key;

      if (uploadedKey) {
        formik.setFieldValue(buttonLinkName, uploadedKey);
        showToast({
          title: "Upload Successful",
          message: `${file.name} uploaded successfully.`,
          type: "success",
        });
      }
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || err.message || "Failed to upload PDF file.",
        type: "error",
      });
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div
      className={`space-y-3 p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-2xs ${className}`}
    >
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/60">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
          {HeaderIcon && <HeaderIcon size={14} className="text-amber-500" />}
          <span>{label}</span>
        </div>

        {/* Mode selector (Default: Type URL) */}
        <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 cursor-pointer ${mode === "url"
                ? "bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
              }`}
          >
            <LinkIcon size={11} />
            <span>Type URL</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("pdf")}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 cursor-pointer ${mode === "pdf"
                ? "bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-xs font-bold"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
              }`}
          >
            <UploadIcon size={11} />
            <span>Upload PDF</span>
          </button>
        </div>
      </div>

      {(buttonTextName || buttonIconName) && (
        <div
          className={
            buttonTextName && buttonIconName
              ? "grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start"
              : ""
          }
        >
          {buttonTextName && (
            <div className={buttonIconName ? "sm:col-span-8" : ""}>
              <FormikInput
                name={buttonTextName}
                label="Button Display Text"
                placeholder={buttonTextPlaceholder}
              />
            </div>
          )}

          {buttonIconName && (
            <div className={buttonTextName ? "sm:col-span-4" : ""}>
              <IconSelector
                name={buttonIconName}
                label={buttonIconLabel}
                placeholder="Icon"
              />
            </div>
          )}
        </div>
      )}

      {mode === "url" ? (
        <div className="space-y-1.5">
          <Label label="Target Web Route or URL" />
          <div className="relative">
            <input
              type="text"
              name={buttonLinkName}
              value={currentLink}
              onChange={(e) => formik?.setFieldValue(buttonLinkName, e.target.value)}
              placeholder="e.g. https://... or /portfolio or #contact"
              className="w-full pl-8 pr-8 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-amber-500 focus:outline-hidden"
            />
            <LinkIcon
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            {currentLink && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                title="Clear input"
              >
                <XIcon size={12} />
              </button>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            Enter an internal page route (e.g. <code>/portfolio</code>) or web URL (<code>https://...</code>).
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <Label label="PDF Document File" />
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                name={buttonLinkName}
                value={currentLink}
                onChange={(e) => formik?.setFieldValue(buttonLinkName, e.target.value)}
                placeholder="Upload PDF file or enter file key..."
                className="w-full pl-8 pr-8 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-amber-500 focus:outline-hidden"
              />
              <FileTextIcon
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              {currentLink && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                  title="Clear file"
                >
                  <XIcon size={12} />
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={handlePdfUpload}
            />

            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<UploadIcon size={13} />}
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="border-amber-400/60 bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 text-xs font-bold shrink-0 cursor-pointer"
            >
              {isUploading ? "Uploading..." : "Upload PDF"}
            </Button>
          </div>

          {currentLink ? (
            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
              <span className="flex items-center gap-1.5 truncate">
                <CheckIcon size={12} className="shrink-0" />
                <span className="truncate">Ready: {currentLink}</span>
              </span>
              <button
                type="button"
                onClick={handleClear}
                className="text-emerald-700 dark:text-emerald-400 hover:text-rose-500 ml-2 cursor-pointer text-xs"
              >
                Remove
              </button>
            </div>
          ) : (
            <p className="text-[11px] text-slate-400">
              Upload a brochure or document PDF file to cloud storage.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
