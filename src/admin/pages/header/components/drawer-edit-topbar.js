import React, { useState, useEffect } from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import IconSelector from "../../../components/icon-selector";
import Toggle from "../../../components/toggle";
import { SaveIcon, SparklesIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";

export default function DrawerEditTopbar({
  isOpen,
  topbar,
  header,
  footer,
  isSaving = false,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState({
    is_active: true,
    show_socials: true,
    helplineLabel: "",
    helplinePhone: "",
    helplineIcon: "PhoneIcon",
    tollFreeLabel: "",
    tollFree: "",
    tollFreeIcon: "PhoneIcon",
    email: "",
    emailIcon: "MailIcon",
    socials: [],
  });

  useEffect(() => {
    if (!isOpen) return;
    const initialSocials = Array.isArray(topbar?.socials)
      ? topbar.socials
      : Array.isArray(footer?.socials)
        ? footer.socials
        : [];

    setForm({
      is_active: topbar?.is_active !== false,
      show_socials: topbar?.show_socials !== false,
      helplineLabel: topbar?.helplineLabel ?? header?.helplineLabel ?? "",
      helplinePhone: topbar?.helplinePhone ?? header?.helplinePhone ?? "",
      helplineIcon: topbar?.helplineIcon ?? header?.helplineIcon ?? "PhoneIcon",
      tollFreeLabel: topbar?.tollFreeLabel ?? header?.tollFreeLabel ?? "",
      tollFree: topbar?.tollFree ?? header?.tollFree ?? "",
      tollFreeIcon: topbar?.tollFreeIcon ?? header?.tollFreeIcon ?? "PhoneIcon",
      email: topbar?.email || footer?.contact?.email || "",
      emailIcon: topbar?.emailIcon ?? header?.emailIcon ?? "MailIcon",
      socials: initialSocials.map((s, idx) => ({
        id: s?.id || `social-${Date.now()}-${idx}`,
        name: s?.name || "",
        href: s?.href || s?.url || "",
        icon: s?.icon || "GlobeIcon",
      })),
    });
  }, [isOpen, topbar, header, footer]);

  const handleAddSocial = () => {
    setForm((prev) => ({
      ...prev,
      socials: [
        ...prev.socials,
        {
          id: `social-${Date.now()}`,
          name: "",
          href: "",
          icon: "GlobeIcon",
        },
      ],
    }));
  };

  const handleUpdateSocial = (idx, field, value) => {
    setForm((prev) => {
      const next = [...prev.socials];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, socials: next };
    });
  };

  const handleRemoveSocial = (idx) => {
    setForm((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const cleanedSocials = form.socials
      .filter((s) => s.name?.trim() || s.href?.trim())
      .map((s) => ({
        ...s,
        name: s.name.trim(),
        href: s.href.trim(),
        url: s.href.trim(),
      }));
    onSave?.({ ...form, socials: cleanedSocials });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Top Small Subheader (TopBar)"
      subtitle="Manage visibility, phone/email contacts, icons, and social links shown above the main navbar."
      icon={SparklesIcon}
      placement="drawer"
      maxWidth="max-w-2xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            onClick={handleSubmit}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Top Subheader"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Visibility Control */}
        <Modal.Section
          title="Visibility Controls"
          description="Show or hide the top subheader strip independently without affecting your main navbar."
        >
          <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#10163a] border border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Show Top Subheader on Live Website
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Toggle off to hide the dark top strip while keeping the main header visible.
              </div>
            </div>
            <Toggle
              enabled={form.is_active}
              onChange={(val) => setForm((f) => ({ ...f, is_active: val }))}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#10163a] border border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Show Social Links on Right Side
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Displays {form.socials.length} social profile{form.socials.length !== 1 ? "s" : ""} configured below.
              </div>
            </div>
            <Toggle
              enabled={form.show_socials}
              onChange={(val) => setForm((f) => ({ ...f, show_socials: val }))}
            />
          </div>
        </Modal.Section>

        {/* Primary Phone */}
        <Modal.Section
          title="Primary Helpline / Phone"
          description="Shown on the left side of the top subheader."
        >
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] gap-3 items-end">
            <IconSelector
              label="Icon"
              value={form.helplineIcon}
              onChange={(val) => setForm((f) => ({ ...f, helplineIcon: val }))}
            />
            <Input
              label="Prefix Label"
              value={form.helplineLabel}
              onChange={(e) => setForm((f) => ({ ...f, helplineLabel: e.target.value }))}
              placeholder="e.g. Speak With Strategy"
            />
            <Input
              label="Phone Number"
              value={form.helplinePhone}
              onChange={(e) => setForm((f) => ({ ...f, helplinePhone: e.target.value }))}
              placeholder="e.g. +91-9820203939"
            />
          </div>
        </Modal.Section>

        {/* Secondary / Toll-Free */}
        <Modal.Section
          title="Secondary / Toll-Free Number (Optional)"
          description="Leave number empty to hide this item on the live website."
        >
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1fr] gap-3 items-end">
            <IconSelector
              label="Icon"
              value={form.tollFreeIcon}
              onChange={(val) => setForm((f) => ({ ...f, tollFreeIcon: val }))}
            />
            <Input
              label="Prefix Label"
              value={form.tollFreeLabel}
              onChange={(e) => setForm((f) => ({ ...f, tollFreeLabel: e.target.value }))}
              placeholder="e.g. Toll Free"
            />
            <Input
              label="Secondary Number"
              value={form.tollFree}
              onChange={(e) => setForm((f) => ({ ...f, tollFree: e.target.value }))}
              placeholder="e.g. 1800-xxx-xxxx"
            />
          </div>
        </Modal.Section>

        {/* Email */}
        <Modal.Section
          title="Email Address"
          description="Displayed next to the phone number in the top subheader."
        >
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-3 items-end">
            <IconSelector
              label="Icon"
              value={form.emailIcon}
              onChange={(val) => setForm((f) => ({ ...f, emailIcon: val }))}
            />
            <Input
              label="Email Address"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="e.g. contact@mabrix.com"
            />
          </div>
        </Modal.Section>

        {/* Social Media Links (Full Add / Edit / Delete) */}
        <Modal.Section
          title="Social Media Links"
          description="Add, edit, or remove social links displayed on the right side of the top subheader."
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {form.socials.length} Link{form.socials.length !== 1 ? "s" : ""}
            </span>
            <Button
              type="button"
              variant="primary"
              size="xs"
              leftIcon={<PlusIcon size={13} />}
              onClick={handleAddSocial}
            >
              Add Social Link
            </Button>
          </div>

          {form.socials.length === 0 ? (
            <div className="p-4 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
              No social links added yet. Click &ldquo;Add Social Link&rdquo; above.
            </div>
          ) : (
            <div className="space-y-2.5">
              {form.socials.map((social, idx) => (
                <div
                  key={social.id || idx}
                  className="p-3 rounded-xl bg-white dark:bg-[#10163a] border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-[100px_1fr_1.4fr_auto] gap-2.5 items-end"
                >
                  <IconSelector
                    label="Icon"
                    value={social.icon}
                    onChange={(val) => handleUpdateSocial(idx, "icon", val)}
                  />
                  <Input
                    label="Name"
                    value={social.name}
                    onChange={(e) => handleUpdateSocial(idx, "name", e.target.value)}
                    placeholder="e.g. LinkedIn"
                  />
                  <Input
                    label="URL"
                    value={social.href}
                    onChange={(e) => handleUpdateSocial(idx, "href", e.target.value)}
                    placeholder="https://linkedin.com/company/..."
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSocial(idx)}
                    className="h-10 w-9 rounded-lg flex items-center justify-center text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition cursor-pointer"
                    title="Delete social link"
                  >
                    <Trash2Icon size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Modal.Section>
      </form>
    </Modal>
  );
}

