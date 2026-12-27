import React, { useState } from "react";
import { XIcon, PlusIcon } from "@animateicons/react/lucide";

const toSlug = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export default function AddPageModal({ isOpen, isSaving, onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleTitleChange = (val) => {
    setTitle(val);
    if (!slugTouched) setSlug(toSlug(val));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanSlug = toSlug(slug);

    if (!cleanTitle) {
      setError("Please enter a page title.");
      return;
    }
    if (!cleanSlug || cleanSlug.length < 2) {
      setError("Please enter a valid URL slug (at least 2 characters).");
      return;
    }

    const ok = await onCreate({ title: cleanTitle, slug: cleanSlug });
    if (ok) {
      setTitle("");
      setSlug("");
      setSlugTouched(false);
      setError("");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add New Page"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[var(--modal-bg)] border border-[var(--border)] shadow-2xl overflow-hidden">
        <div className="bg-[var(--modal-header-bg)] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold">Add New Page</h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Create a new dynamic page on your website, just like WordPress.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <XIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 text-xs font-semibold">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1.5">
              Page Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Digital Marketing Agency Dubai"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--input-text)] text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[var(--text-1)] mb-1.5">
              URL Slug <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] overflow-hidden focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/15">
              <span className="px-3 py-2.5 text-xs font-semibold text-slate-400 bg-slate-100/80 dark:bg-slate-800/70 border-r border-[var(--input-border)]">
                /
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(toSlug(e.target.value));
                  setError("");
                }}
                placeholder="digital-marketing-dubai"
                className="flex-1 px-3 py-2.5 bg-transparent text-[var(--input-text)] text-sm focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-[var(--text-2)] mt-1">
              After creating, the full page editor opens so you can edit the banner, rich content, and SEO.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-2)] hover:bg-[var(--panel-2)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 disabled:opacity-60 cursor-pointer"
            >
              <PlusIcon size={14} />
              <span>{isSaving ? "Creating..." : "Create & Edit Page"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
