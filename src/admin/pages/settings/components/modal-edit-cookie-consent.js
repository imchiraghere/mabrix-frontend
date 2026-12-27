import React, { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import Select from "../../../components/select";
import ToggleSwitch from "../../../components/toggle";
import { useConfirmModal } from "../../../components/confirm-modal";
import { SaveIcon, ShieldCheckIcon, RefreshCwIcon, RotateCcwIcon } from "@animateicons/react/lucide";
import {
  COOKIE_ANIMATIONS,
  COOKIE_DELAYS,
  COOKIE_DESIGNS,
  COOKIE_POSITIONS,
  COOKIE_STORAGE_KEY,
  CookieBannerCard,
  getCookiePositionStyle,
  getInitialCookieConsent,
} from "@/components/global/cookie-banner-designs";

export default function ModalEditCookieConsent({ data, isSaving, onSave, onClose }) {
  const { confirm } = useConfirmModal();
  const [initial] = useState(() => getInitialCookieConsent(data));
  const [form, setForm] = useState(initial);
  const [replayKey, setReplayKey] = useState(0);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initial);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === "design" || field === "position" || field === "animation") {
      setReplayKey((k) => k + 1);
    }
  };

  const requestClose = async () => {
    if (isSaving) return;
    if (isDirty) {
      const discard = await confirm({
        title: "Discard Unsaved Changes?",
        message: "You have unsaved Cookie Consent changes. Discard them and close?",
        confirmText: "Discard Changes",
        confirmVariant: "delete",
      });
      if (!discard) return;
    }
    onClose();
  };

  const handleSave = () => {
    onSave(form);
  };

  const handleResetLocalChoice = () => {
    try {
      window.localStorage.removeItem(COOKIE_STORAGE_KEY);
      toast.success("Your browser cookie choice was cleared. Reload the live site to see the banner.");
    } catch {
      toast.error("Could not clear browser storage.");
    }
  };

  const handleBumpVersion = () => {
    const nextVersion = (Number(form.consent_version) || 1) + 1;
    setField("consent_version", nextVersion);
    toast.info(`Version bumped to v${nextVersion}. Save to re-prompt all visitors.`);
  };

  const activeDesignMeta = COOKIE_DESIGNS.find((d) => d.id === form.design) || COOKIE_DESIGNS[0];
  const isFullBar = form.position === "bottom-bar" || form.design === 8;

  return (
    <Modal
      isOpen
      placement="drawer"
      onClose={requestClose}
      title="Cookie Consent Popover"
      subtitle="Switch between all 10 designs, adjust position, animation, and live text anytime."
      icon={ShieldCheckIcon}
      maxWidth="max-w-3xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={requestClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            loading={isSaving}
            disabled={isSaving}
            onClick={handleSave}
          >
            Save Cookie Settings
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Visibility & Live Stage Preview */}
        <Modal.Section title="Live Interactive Preview">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ToggleSwitch
              label="Show Cookie Popover on Live Website"
              enabled={form.is_active}
              onChange={(val) => setField("is_active", val)}
            />
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<RotateCcwIcon size={12} />}
                onClick={handleResetLocalChoice}
              >
                Reset My Choice
              </Button>
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<RefreshCwIcon size={12} />}
                onClick={() => setReplayKey((k) => k + 1)}
              >
                Replay Animation
              </Button>
            </div>
          </div>

          {/* Mock Website Stage */}
          <div className="relative h-[260px] sm:h-[280px] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200/90 overflow-hidden p-4 mt-2">
            {/* Subtle mock website backdrop */}
            <div className="space-y-3 opacity-60 pointer-events-none">
              <div className="h-8 rounded-lg bg-white flex items-center justify-between px-3">
                <div className="h-2.5 w-24 rounded bg-[#0e133e]/80" />
                <div className="flex gap-2">
                  <div className="h-2 w-8 rounded bg-slate-300" />
                  <div className="h-2 w-8 rounded bg-slate-300" />
                  <div className="h-2 w-8 rounded bg-slate-300" />
                </div>
              </div>
              <div className="rounded-xl bg-gradient-to-r from-[#0e133e] to-[#1a2368] p-5 space-y-2">
                <div className="h-2.5 w-20 rounded-full bg-amber-400/60" />
                <div className="h-4 w-2/3 rounded bg-white/80" />
                <div className="h-2.5 w-1/2 rounded bg-white/30" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-14 rounded-lg bg-white/80" />
                <div className="h-14 rounded-lg bg-white/80" />
                <div className="h-14 rounded-lg bg-white/80" />
              </div>
            </div>

            {/* Active Cookie Banner on Stage */}
            <div
              key={`${replayKey}-${form.design}-${form.position}-${form.animation}`}
              className={`absolute z-20 ${getCookiePositionStyle(form.position, isFullBar)} ${form.animation}`}
            >
              <CookieBannerCard config={form} isPreview />
            </div>

            {!form.is_active && (
              <div className="absolute top-2.5 right-2.5 z-30 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500 text-white shadow">
                Hidden on Live Site
              </div>
            )}
          </div>
          <p className="text-[11px] text-slate-500">
            Selected: <strong className="text-[#0e133e]">#{activeDesignMeta.id} {activeDesignMeta.name}</strong> — {activeDesignMeta.desc}
          </p>
        </Modal.Section>

        {/* All 10 Designs Picker */}
        <Modal.Section title="Choose Design (All 10 Included)">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COOKIE_DESIGNS.map((d) => {
              const selected = form.design === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setField("design", d.id)}
                  className={`text-left rounded-xl p-3 border-2 transition cursor-pointer ${
                    selected
                      ? "border-amber-500 bg-amber-50/50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                          selected
                            ? "bg-amber-500 text-white"
                            : "bg-[#0e133e] text-white"
                        }`}
                      >
                        #{d.id}
                      </span>
                      <span className="text-xs font-extrabold text-[#0e133e] truncate">
                        {d.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                      {d.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                    {d.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </Modal.Section>

        {/* Position, Animation & Delay */}
        <Modal.Section title="Position & Animation">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Position
              </label>
              <Select
                value={form.position}
                options={COOKIE_POSITIONS}
                onChange={(val) => setField("position", val)}
                placeholder="Select position"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Entrance Animation
              </label>
              <Select
                value={form.animation}
                options={COOKIE_ANIMATIONS}
                onChange={(val) => setField("animation", val)}
                placeholder="Select animation"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Entrance Delay
              </label>
              <Select
                value={String(form.delay_ms)}
                options={COOKIE_DELAYS}
                onChange={(val) => setField("delay_ms", Number(val))}
                placeholder="Select delay"
              />
            </div>
          </div>
        </Modal.Section>

        {/* Editable Content & Links */}
        <Modal.Section title="Text, Buttons & Privacy Link">
          <Input
            label="Heading / Title"
            placeholder="We value your privacy"
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
          />
          <Input
            as="textarea"
            rows={2}
            label="Message Description"
            placeholder="We use cookies to improve your browsing experience..."
            value={form.description}
            onChange={(e) => setField("description", e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Accept Button Text"
              placeholder="Accept All"
              value={form.accept_text}
              onChange={(e) => setField("accept_text", e.target.value)}
            />
            <Input
              label="Reject Button Text"
              placeholder="Reject"
              value={form.reject_text}
              onChange={(e) => setField("reject_text", e.target.value)}
            />
            <Input
              label="Privacy Link Label"
              placeholder="Privacy Policy"
              value={form.privacy_label}
              onChange={(e) => setField("privacy_label", e.target.value)}
            />
            <Input
              label="Privacy Policy URL"
              placeholder="/privacy-policy"
              value={form.privacy_link}
              onChange={(e) => setField("privacy_link", e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-600">
              Consent Version: <strong className="text-[#0e133e]">v{form.consent_version}</strong>{" "}
              <span className="text-slate-400">
                (Bumping asks returning visitors again)
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={handleBumpVersion}
            >
              Re-prompt All Visitors
            </Button>
          </div>
        </Modal.Section>
      </div>
    </Modal>
  );
}
