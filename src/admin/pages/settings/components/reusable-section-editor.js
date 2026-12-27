import React from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import Select from "../../../components/select";
import { PlusIcon, Trash2Icon, RefreshCwIcon } from "@animateicons/react/lucide";
import { REUSABLE_SECTIONS, ANIMATION_OPTIONS, getSectionData } from "./page-live-preview-pane";

export default function ReusableSectionEditor({ sectionKey, form, onUpdate }) {
  const section = REUSABLE_SECTIONS.find((s) => s.key === sectionKey);
  if (!section) return null;

  const data = getSectionData(form, sectionKey);
  const setField = (field, value) => {
    onUpdate(sectionKey, { ...data, [field]: value });
  };

  const hasImage = sectionKey === "image_text" || sectionKey === "video_showcase";
  const hasItems = Array.isArray(section.defaults?.items);
  const hasGalleryImages = sectionKey === "image_gallery";
  const hasCta = sectionKey === "image_text" || sectionKey === "inquiry_cta";

  const handleItemChange = (idx, field, value) => {
    const next = [...(data.items || [])];
    next[idx] = { ...next[idx], [field]: value };
    setField("items", next);
  };

  const handleAddItem = () => {
    const next = [
      ...(data.items || []),
      hasGalleryImages
        ? { title: "New Image", subtitle: "", image: "" }
        : { title: "New Item", subtitle: "" },
    ];
    setField("items", next);
  };

  const handleRemoveItem = (idx) => {
    setField(
      "items",
      (data.items || []).filter((_, i) => i !== idx)
    );
  };

  return (
    <div className="animate-section-up">
    <Modal.Section
      title={`Edit ${section.label}`}
      description="All edits update the right-side Instant Preview live. Click Save when done."
      badge={section.badge}
    >
      <div className="space-y-4">
        {/* Per-Section & Nested Item Dynamic Entrance Animation Controls */}
        <div className="p-3 rounded-xl bg-amber-500/[0.06] border border-amber-500/25 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Select
              label="Section Animation"
              value={data.animation || "slide-left"}
              onChange={(val) =>
                onUpdate(sectionKey, {
                  ...data,
                  animation: val,
                  _animReplay: Date.now(),
                })
              }
              options={ANIMATION_OPTIONS}
              searchable={false}
              size="sm"
            />
            {hasItems && (
              <Select
                label="Nested Items Animation"
                value={data.itemAnimation || "none"}
                onChange={(val) =>
                  onUpdate(sectionKey, {
                    ...data,
                    itemAnimation: val,
                    _animReplay: Date.now(),
                  })
                }
                options={ANIMATION_OPTIONS}
                searchable={false}
                size="sm"
              />
            )}
          </div>
          <div className="flex justify-end">
            <Button
              type="button"
              size="xs"
              variant="outline"
              leftIcon={<RefreshCwIcon size={12} />}
              onClick={() =>
                onUpdate(sectionKey, {
                  ...data,
                  _animReplay: Date.now(),
                })
              }
            >
              Replay Preview
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {section.defaults.badge !== undefined && (
            <Input
              label="Badge Text"
              value={data.badge || ""}
              onChange={(e) => setField("badge", e.target.value)}
              placeholder="e.g. Featured"
            />
          )}
          {section.defaults.title !== undefined && (
            <Input
              label="Section Heading"
              value={data.title || ""}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="Section title"
            />
          )}
        </div>

        {section.defaults.desc !== undefined && (
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={data.desc || ""}
              onChange={(e) => setField("desc", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080b20] text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </div>
        )}

        {sectionKey === "image_text" && (
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Image Position
            </label>
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
              {["left", "right"].map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setField("layout", pos)}
                  className={
                    data.layout === pos
                      ? "px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 cursor-pointer capitalize"
                      : "px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 cursor-pointer capitalize"
                  }
                >
                  Image {pos}
                </button>
              ))}
            </div>
          </div>
        )}

        {hasImage && (
          <MediaCardUploader
            type={sectionKey === "video_showcase" ? "video" : "image"}
            label={sectionKey === "video_showcase" ? "Showcase Video" : "Section Image"}
            value={data.image || ""}
            onChange={(val) => setField("image", val)}
            isActive
            aspectRatio="aspect-[16/9] max-h-44"
            maxWidth="max-w-md"
          />
        )}

        {hasCta && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="CTA Button Text"
              value={data.ctaText || ""}
              onChange={(e) => setField("ctaText", e.target.value)}
              placeholder="e.g. Learn More"
            />
            <Input
              label="CTA Button Link"
              value={data.ctaLink || ""}
              onChange={(e) => setField("ctaLink", e.target.value)}
              placeholder="e.g. /contact-us"
            />
          </div>
        )}

        {hasItems && (
          <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Items ({(data.items || []).length})
              </span>
              <Button
                type="button"
                size="xs"
                variant="primary"
                leftIcon={<PlusIcon size={12} />}
                onClick={handleAddItem}
              >
                Add Item
              </Button>
            </div>

            <div className="space-y-2.5">
              {(data.items || []).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white dark:bg-[#10163a] border border-slate-200 dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase text-amber-500">
                      Item #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-1 rounded text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2Icon size={13} />
                    </button>
                  </div>

                  {sectionKey === "faq_section" || sectionKey === "testimonials_slider" ? (
                    <div className="space-y-2.5">
                      <Input
                        label={sectionKey === "faq_section" ? "Question" : "Client Name"}
                        value={item.title || ""}
                        onChange={(e) => handleItemChange(idx, "title", e.target.value)}
                        placeholder={
                          sectionKey === "faq_section"
                            ? "e.g. How does this service work?"
                            : "e.g. Aarav Mehta"
                        }
                      />
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          {sectionKey === "faq_section" ? "Answer" : "Review Quote"}
                        </label>
                        <textarea
                          rows={3}
                          value={item.subtitle || ""}
                          onChange={(e) => handleItemChange(idx, "subtitle", e.target.value)}
                          placeholder={
                            sectionKey === "faq_section"
                              ? "Write a clear, helpful answer..."
                              : "Write the client review quote..."
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080b20] text-xs text-slate-800 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <Input
                        label={sectionKey === "stats_counter" ? "Metric (e.g. 150+)" : "Title / Name"}
                        value={item.title || ""}
                        onChange={(e) => handleItemChange(idx, "title", e.target.value)}
                      />
                      <Input
                        label="Subtitle / Label"
                        value={item.subtitle || ""}
                        onChange={(e) => handleItemChange(idx, "subtitle", e.target.value)}
                      />
                    </div>
                  )}

                  {hasGalleryImages && (
                    <MediaCardUploader
                      type="image"
                      label={`Image #${idx + 1}`}
                      value={item.image || ""}
                      onChange={(val) => handleItemChange(idx, "image", val)}
                      isActive
                      aspectRatio="aspect-[16/9] max-h-40"
                      maxWidth="max-w-sm"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal.Section>
    </div>
  );
}
