import React, { useState, useEffect } from "react";
import { XIcon, CheckIcon, EyeIcon, ShieldCheckIcon, Trash2Icon } from "@animateicons/react/lucide";
import { FiCloud, FiEyeOff, FiKey, FiRefreshCw } from "react-icons/fi";
import { saveStorageConfig, testStorageConfig, deleteStorageConfig } from "../../../api/media";
import { showToast } from "../../../utils/toast";
import { TOAST_TYPE } from "../../../utils/constant";
import { useConfirmModal } from "../../../components/confirm-modal";
import cx from "../../../utils/tailwind-merge";

export default function ImageKitSettingsModal({ isOpen, config, onClose, onSaved }) {
  const { confirm } = useConfirmModal();
  const [form, setForm] = useState({
    public_key: "",
    private_key: "",
    url_endpoint: "",
    default_folder: "/mabrix-media",
  });
  const [showPrivate, setShowPrivate] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setForm({
      public_key: config?.public_key || "",
      private_key: "",
      url_endpoint: config?.url_endpoint || "",
      default_folder: config?.default_folder || "/mabrix-media",
    });
    setShowPrivate(false);
    setTestResult(null);
  }, [isOpen, config]);

  if (!isOpen) return null;

  const hasSavedKey = Boolean(config?.has_private_key);

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await testStorageConfig({
        public_key: form.public_key,
        private_key: form.private_key || undefined,
        url_endpoint: form.url_endpoint,
      });
      setTestResult({ ok: true, message: res?.data?.message || "Connection successful!" });
    } catch (err) {
      setTestResult({
        ok: false,
        message: err?.response?.data?.error || "Could not connect to ImageKit.",
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.public_key.trim() || !form.url_endpoint.trim()) {
      setTestResult({ ok: false, message: "Public Key and URL Endpoint are required." });
      return;
    }
    if (!hasSavedKey && !form.private_key.trim()) {
      setTestResult({ ok: false, message: "Private Key is required for first-time setup." });
      return;
    }

    setIsSaving(true);
    try {
      const res = await saveStorageConfig({
        public_key: form.public_key.trim(),
        ...(form.private_key.trim() ? { private_key: form.private_key.trim() } : {}),
        url_endpoint: form.url_endpoint.trim(),
        default_folder: form.default_folder.trim() || "/mabrix-media",
      });
      showToast({
        title: "ImageKit Saved Securely",
        message: "Credentials encrypted (AES-256-GCM) and activated immediately.",
        type: TOAST_TYPE.SUCCESS,
      });
      onSaved?.(res?.data?.data);
      onClose?.();
    } catch (err) {
      setTestResult({
        ok: false,
        message: err?.response?.data?.error || "Could not save ImageKit credentials.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemove = async () => {
    const ok = await confirm({
      title: "Remove Saved ImageKit Keys?",
      message: "Media Library will revert to backend/.env keys or local S3/MinIO fallback.",
      confirmText: "Remove Keys",
      variant: "danger",
    });
    if (!ok) return;

    setIsSaving(true);
    try {
      const res = await deleteStorageConfig();
      showToast({
        title: "Removed",
        message: "Saved ImageKit credentials removed.",
        type: TOAST_TYPE.INFO,
      });
      onSaved?.(res?.data?.data);
      onClose?.();
    } catch (err) {
      showToast({
        title: "Error",
        message: err?.response?.data?.error || "Could not remove credentials.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-3xl bg-[var(--modal-bg)] border border-[var(--border)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#0e133e] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <FiCloud size={20} />
            </div>
            <div>
              <h2 className="text-base font-extrabold">ImageKit Storage Credentials</h2>
              <p className="text-[11px] text-slate-300 flex items-center gap-1">
                <ShieldCheckIcon size={12} className="text-emerald-400" />
                Private key is encrypted with AES-256-GCM in PostgreSQL
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <XIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 space-y-4">
          {config?.imagekit_configured && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center justify-between gap-2">
              <span className="font-semibold flex items-center gap-1.5">
                <CheckIcon size={14} />
                Connected via {config.source === "database" ? "Admin Panel (Encrypted DB)" : "backend/.env"}
              </span>
              <span className="font-mono text-[10px] opacity-80">
                Key: {config.private_key_preview}
              </span>
            </div>
          )}

          {testResult && (
            <div
              className={cx(
                "p-3 rounded-xl border text-xs font-semibold",
                testResult.ok
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-300"
              )}
            >
              {testResult.message}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1">
              ImageKit URL Endpoint <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={form.url_endpoint}
              onChange={(e) => setForm((f) => ({ ...f, url_endpoint: e.target.value }))}
              placeholder="https://ik.imagekit.io/your_imagekit_id"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1">
              Public Key <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={form.public_key}
              onChange={(e) => setForm((f) => ({ ...f, public_key: e.target.value }))}
              placeholder="public_xxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <FiKey size={12} className="text-amber-500" />
                Private Key {!hasSavedKey && <span className="text-rose-500">*</span>}
              </span>
              {hasSavedKey && (
                <span className="text-[10px] font-normal text-[var(--text-2)]">
                  Leave blank to keep existing ({config.private_key_preview})
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type={showPrivate ? "text" : "password"}
                value={form.private_key}
                onChange={(e) => setForm((f) => ({ ...f, private_key: e.target.value }))}
                placeholder={hasSavedKey ? "••••••••••••••••••••••••" : "private_xxxxxxxxxxxxxxxxxxxxxxxx"}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-mono focus:outline-none focus:border-amber-500"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPrivate((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-500 cursor-pointer"
              >
                {showPrivate ? <FiEyeOff size={15} /> : <EyeIcon size={15} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1">
              Default Upload Folder
            </label>
            <input
              type="text"
              value={form.default_folder}
              onChange={(e) => setForm((f) => ({ ...f, default_folder: e.target.value }))}
              placeholder="/mabrix-media"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-soft)]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTest}
                disabled={isTesting}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400 cursor-pointer disabled:opacity-60"
              >
                <FiRefreshCw size={13} className={isTesting ? "animate-spin" : ""} />
                <span>{isTesting ? "Testing..." : "Test Connection"}</span>
              </button>

              {config?.source === "database" && (
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                >
                  <Trash2Icon size={13} />
                  <span>Remove</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-2)] hover:bg-[var(--panel-2)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md cursor-pointer disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save Securely"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
