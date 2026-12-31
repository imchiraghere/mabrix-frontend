import { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input, { FormikInput } from "../../../components/input";
import Select from "../../../components/select";
import MediaCardUploader from "../../../components/media-card-uploader";
import {
  ToolsOrbitStage,
  TOOLS_ORBIT_PRESET_ICONS,
} from "@/components/home/tools-orbit-section";
import { usePageProvider } from "../provider";
import { getBlankOrbitIcon, getInitialToolsOrbit, TOOLS_ORBIT } from "../helper";
import {
  GlobeIcon,
  PlusIcon,
  Trash2Icon,
  SparklesIcon,
  LayersIcon,
} from "@animateicons/react/lucide";

const DIRECTION_OPTIONS = [
  { value: "cw", label: "Clockwise (Left → Right)" },
  { value: "ccw", label: "Counter-Clockwise (Right → Left)" },
];

const PRESET_ICON_OPTIONS = Object.entries(TOOLS_ORBIT_PRESET_ICONS).map(
  ([key, { label, svg }]) => ({
    value: key,
    label,
    icon: <span className="w-4 h-4 inline-flex shrink-0">{svg}</span>,
  })
);

const ToolsOrbitAdminSection = () => {
  const {
    toolsOrbit,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
  } = usePageProvider();

  const [modalTab, setModalTab] = useState("rings");
  const [activeRingIdx, setActiveRingIdx] = useState(0);

  const sectionData = toolsOrbit || getInitialToolsOrbit();

  const handleSubmit = (values) => {
    updateSection("toolsOrbit", values);
    setActiveModal(null);
  };

  return (
    <>
      <Accordion
        index={4}
        title="180° Tools & Services Orbit Section"
        subtitle="3 concentric semi-circular rings rotating in opposite directions with dynamic Google, SEO, Ads & custom icons."
        icon={GlobeIcon}
        isOpen={openAccordion === TOOLS_ORBIT}
        onToggle={() => toggleAccordion(TOOLS_ORBIT)}
        onEdit={() => setActiveModal(TOOLS_ORBIT)}
        isActive={isSectionActive(TOOLS_ORBIT)}
        onStatusToggle={() => toggleSectionStatus(TOOLS_ORBIT, "Tools Orbit Section")}
      >
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden pt-5 px-4">
          <div className="text-center max-w-xl mx-auto mb-3">
            {sectionData.tag_title && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[#0c1033] text-[10px] font-semibold mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffbe18]" />
                {sectionData.tag_title}
              </span>
            )}
            <h3 className="text-base sm:text-lg font-bold text-[#0c1033]">
              {sectionData.title_dark}{" "}
              <span className="text-[#1d4ed8]">{sectionData.title_light}</span>
            </h3>
          </div>
          <ToolsOrbitStage data={sectionData} compact />
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === TOOLS_ORBIT}
        onClose={() => setActiveModal(null)}
        title="Edit 180° Tools & Services Orbit Section"
        subtitle="Manage heading copy, center illustration, ring directions/speeds, and dynamic Google/SEO/custom icons."
        icon={GlobeIcon}
      >
        <Formik
          initialValues={sectionData}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const rings = values.rings || [];
            const safeRingIdx = Math.min(activeRingIdx, Math.max(0, rings.length - 1));
            const currentRing = rings[safeRingIdx];

            return (
              <Form className="flex-1 flex flex-col justify-between space-y-4">
                {/* Modal Tabs */}
                <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={modalTab === "rings" ? "primary" : "ghost"}
                    leftIcon={<LayersIcon size={14} />}
                    onClick={() => setModalTab("rings")}
                  >
                    Orbit Rings & Icons
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={modalTab === "general" ? "primary" : "ghost"}
                    leftIcon={<SparklesIcon size={14} />}
                    onClick={() => setModalTab("general")}
                  >
                    Heading & Center Visual
                  </Button>
                </div>

                {modalTab === "general" && (
                  <div className="space-y-4 flex-1">
                    <FormikInput
                      name="tag_title"
                      label="Top Badge Label"
                      placeholder="e.g. Platforms & Tools We Master"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FormikInput
                        name="title_dark"
                        label="Headline (Dark Text)"
                        placeholder="e.g. Powered by Leading"
                      />
                      <FormikInput
                        name="title_light"
                        label="Headline Highlight (Blue Text)"
                        placeholder="e.g. Marketing & Tech Stacks"
                      />
                    </div>
                    <FormikInput
                      as="textarea"
                      rows={2}
                      name="description"
                      label="Description"
                      placeholder="Describe the platforms and services you orchestrate..."
                    />

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          Center Focal Visual
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Upload a transparent PNG/SVG illustration or leave empty to show the MABRIX brand badge.
                        </p>
                      </div>

                      <div className="max-w-xs">
                        <MediaCardUploader
                          type="image"
                          label="Center Illustration"
                          sublabel="PNG / SVG / WebP (transparent recommended)"
                          value={values.center_image || ""}
                          isActive={Boolean(values.center_image)}
                          onUpload={(url) => setFieldValue("center_image", url || "")}
                          onRemove={() => setFieldValue("center_image", "")}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <FormikInput
                          name="center_title"
                          label="Fallback Center Title"
                          placeholder="e.g. MABRIX"
                        />
                        <FormikInput
                          name="center_subtitle"
                          label="Fallback Center Subtitle"
                          placeholder="e.g. Growth Stack"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === "rings" && currentRing && (
                  <div className="space-y-4 flex-1">
                    {/* Ring Selector Bar */}
                    <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                      {rings.map((ring, idx) => (
                        <Button
                          key={ring.id || idx}
                          type="button"
                          size="sm"
                          variant={safeRingIdx === idx ? "primary" : "ghost"}
                          onClick={() => setActiveRingIdx(idx)}
                          className="!py-1.5 !px-3 !text-xs font-semibold"
                        >
                          {ring.name || `Ring #${idx + 1}`} ({(ring.icons || []).length})
                        </Button>
                      ))}
                    </div>

                    {/* Ring Direction & Speed */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Input
                        label="Ring Name"
                        value={currentRing.name || ""}
                        onChange={(e) =>
                          setFieldValue(`rings.${safeRingIdx}.name`, e.target.value)
                        }
                        placeholder="e.g. Outer Orbit"
                        className="!py-1.5 !text-xs font-medium"
                      />
                      <Select
                        label="Rotation Direction"
                        value={currentRing.direction || "cw"}
                        onChange={(val) =>
                          setFieldValue(`rings.${safeRingIdx}.direction`, val)
                        }
                        options={DIRECTION_OPTIONS}
                        size="sm"
                      />
                      <Input
                        label="Speed (seconds / full turn)"
                        type="number"
                        min={10}
                        max={120}
                        value={currentRing.durationSec ?? 36}
                        onChange={(e) =>
                          setFieldValue(
                            `rings.${safeRingIdx}.durationSec`,
                            Number(e.target.value) || 36
                          )
                        }
                        placeholder="36"
                        className="!py-1.5 !text-xs font-medium"
                      />
                    </div>

                    {/* Icons List Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          Icons on {currentRing.name || `Ring #${safeRingIdx + 1}`}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Choose a built-in brand icon (with preview) or upload your own PNG/SVG icon.
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={() => {
                          const next = [...(currentRing.icons || []), getBlankOrbitIcon()];
                          setFieldValue(`rings.${safeRingIdx}.icons`, next);
                        }}
                      >
                        Add Icon
                      </Button>
                    </div>

                    {/* Dynamic Icons Editor */}
                    <div className="space-y-3">
                      {(currentRing.icons || []).map((ic, icIdx) => (
                        <div
                          key={ic.id || icIdx}
                          className={`p-3 rounded-xl border space-y-2.5 transition-colors ${
                            ic.isActive !== false
                              ? "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800"
                              : "bg-slate-100/70 dark:bg-slate-900/30 border-dashed border-slate-300 dark:border-slate-800 opacity-75"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs font-bold text-amber-500">
                                Icon #{icIdx + 1}
                              </span>
                              <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                                <input
                                  type="checkbox"
                                  checked={ic.isActive !== false}
                                  onChange={(e) =>
                                    setFieldValue(
                                      `rings.${safeRingIdx}.icons.${icIdx}.isActive`,
                                      e.target.checked
                                    )
                                  }
                                  className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                                />
                                <span>{ic.isActive !== false ? "Visible" : "Hidden"}</span>
                              </label>
                            </div>

                            {(currentRing.icons || []).length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  const next = (currentRing.icons || []).filter(
                                    (_, i) => i !== icIdx
                                  );
                                  setFieldValue(`rings.${safeRingIdx}.icons`, next);
                                }}
                                className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-6 h-6 p-0"
                              >
                                <Trash2Icon size={13} />
                              </Button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <Input
                              label="Label / Tooltip"
                              value={ic.label || ""}
                              onChange={(e) =>
                                setFieldValue(
                                  `rings.${safeRingIdx}.icons.${icIdx}.label`,
                                  e.target.value
                                )
                              }
                              placeholder="e.g. Google Analytics"
                              className="!py-1.5 !text-xs font-medium"
                            />
                            <Select
                              label="Preset Brand Icon"
                              value={ic.iconKey || "google_analytics"}
                              onChange={(val) =>
                                setFieldValue(
                                  `rings.${safeRingIdx}.icons.${icIdx}.iconKey`,
                                  val
                                )
                              }
                              options={PRESET_ICON_OPTIONS}
                              searchable
                              size="sm"
                            />
                          </div>

                          <div className="pt-1 max-w-xs">
                            <MediaCardUploader
                              type="image"
                              label="Custom Icon Upload (optional)"
                              sublabel="Overrides preset icon if uploaded"
                              value={ic.image || ""}
                              isActive={Boolean(ic.image)}
                              onUpload={(url) =>
                                setFieldValue(
                                  `rings.${safeRingIdx}.icons.${icIdx}.image`,
                                  url || ""
                                )
                              }
                              onRemove={() =>
                                setFieldValue(
                                  `rings.${safeRingIdx}.icons.${icIdx}.image`,
                                  ""
                                )
                              }
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Modal.Footer className="-mx-4 -mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveModal(null)}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={isSubmitting}
                  >
                    Save Section Changes
                  </Button>
                </Modal.Footer>
              </Form>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};

export default ToolsOrbitAdminSection;
