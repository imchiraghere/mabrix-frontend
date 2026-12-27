import React, { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import Input, { FormikInput } from "../../../components/input";
import { RenderIcon, FormikIconSelector } from "../../../components/icon-selector";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { PRODUCT_OPTION } from "../helper";
import {
  LayersIcon,
  HouseIcon,
  CheckIcon,
  PlusIcon,
  XIcon,
  Trash2Icon,
} from "@animateicons/react/lucide";

const getBlankPlant = () => ({
  id: `plant-${Date.now()}`,
  tabLabel: "",
  iconName: "HouseIcon",
  title: "",
  desc: "",
  image: "",
  bestFor: "",
  ctaLabel: "",
  ctaLink: "",
  howItWorks: [""],
});

const ProductOption = () => {
  const {
    productOption,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const optionData = productOption || { plants: [] };
  const plants = optionData.plants || [];
  const [activePreviewTab, setActivePreviewTab] = useState(plants[0]?.id || "");
  const [activeEditIndex, setActiveEditIndex] = useState(0);

  const activePlant = plants.find((p) => p.id === activePreviewTab) || plants[0] || {};

  return (
    <>
      <Accordion
        index={7}
        title="Service & Solution Options"
        subtitle="Interactive categorized solar plant tabs (Home, Commercial, Ground Mount, Open Access, Hybrid)."
        icon={LayersIcon}
        isOpen={openAccordion === PRODUCT_OPTION}
        onToggle={() => toggleAccordion(PRODUCT_OPTION)}
        onEdit={() => setActiveModal(PRODUCT_OPTION)}
        isActive={isSectionActive(PRODUCT_OPTION)}
        onStatusToggle={() => toggleSectionStatus(PRODUCT_OPTION, "Product Options")}
      >
        <div className="bg-white dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-3.5">
          <SectionHeading
            tag_title={optionData?.tag_title}
            title_dark={optionData?.title_dark}
            title_light={optionData?.title_light}
            desc={optionData?.desc}
            align="left"
            descClassName="font-bold"
          />

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {plants.map((plant) => {
              const isActive = (plant.id || "") === (activePlant.id || "");
              return (
                <Button
                  key={plant.id}
                  size="xs"
                  variant={isActive ? "brand" : "ghost"}
                  leftIcon={
                    <RenderIcon
                      name={plant.iconName}
                      size={14}
                      fallback={HouseIcon}
                      className={isActive ? "text-amber-400" : ""}
                    />
                  }
                  onClick={() => setActivePreviewTab(plant.id)}
                  className={`!rounded-lg text-xs font-semibold shrink-0 transition-all duration-200 ${isActive ? "border-b-2 border-b-amber-400" : ""}`}
                >
                  {plant.tabLabel}
                </Button>
              );
            })}
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-3.5 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5">
              <div className="h-32 sm:h-36 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 relative">
                {activePlant.image ? (
                  <RenderImage
                    fileKey={activePlant.image}
                    alt={activePlant.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                    No image uploaded
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col">
              <h3 className="text-sm mb-1 font-bold text-[#1b1969] dark:text-white">
                {activePlant.title}
              </h3>
              <p className="text-xs mb-2 font-semibold text-slate-700 dark:text-slate-300 line-clamp-2">
                {activePlant.desc}
              </p>

              {activePlant.bestFor && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  <CheckIcon size={14} className="text-emerald-700 shrink-0" />
                  <span>
                    <strong className="font-bold text-amber-700 dark:text-amber-400">Best for:</strong>{" "}
                    {activePlant.bestFor}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === PRODUCT_OPTION}
        onClose={() => setActiveModal(null)}
        title="Edit Service & Solution Options"
        subtitle="Manage headlines, categorized plant options, step processes, and diagrams."
        icon={LayersIcon}
      >
        <Formik
          initialValues={optionData}
          onSubmit={(values) => updateSection("productOption", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const currentPlants = values.plants || [];
            const safeIndex = Math.min(activeEditIndex, Math.max(0, currentPlants.length - 1));
            const selectedPlant = currentPlants[safeIndex] || {};

            const addPlant = () => {
              const next = [...currentPlants, getBlankPlant()];
              setFieldValue("plants", next);
              setActiveEditIndex(next.length - 1);
            };

            const removePlant = (idx) => {
              const next = currentPlants.filter((_, i) => i !== idx);
              setFieldValue("plants", next);
              setActiveEditIndex(Math.max(0, idx - 1));
            };

            return (
              <Form className="flex-1 flex flex-col justify-between space-y-4">
                <FormikInput
                  name="tag_title"
                  label="Section Tag Title"
                  placeholder="e.g. Know your options"
                  isRequired
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Heading Dark Prefix"
                    placeholder="e.g. Which solar plant"
                    isRequired
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading Amber Highlight"
                    placeholder="e.g. fits you?"
                    isRequired
                  />
                </div>

                <FormikInput
                  name="desc"
                  label="Section Subtitle / Description"
                  placeholder="Pick a plant type to see how it works..."
                />

                {/* Plant tabs list */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <Label label="Option Tabs" />
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-400">
                        {currentPlants.length} plant{currentPlants.length !== 1 ? "s" : ""}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        leftIcon={<PlusIcon size={12} />}
                        onClick={addPlant}
                        className="text-amber-500 hover:text-amber-600"
                      >
                        Add Plant
                      </Button>
                    </div>
                  </div>

                  {/* Tab selector row */}
                  <div className="flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar flex-wrap">
                    {currentPlants.map((plant, idx) => (
                      <div key={idx} className="relative group">
                        <Button
                          type="button"
                          size="xs"
                          variant={safeIndex === idx ? "primary" : "ghost"}
                          onClick={() => setActiveEditIndex(idx)}
                          className="text-xs font-semibold shrink-0 pr-6"
                        >
                          {plant.tabLabel || `Plant #${idx + 1}`}
                        </Button>
                        {currentPlants.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removePlant(idx)}
                            className="absolute -top-1.5 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            title="Remove plant"
                          >
                            <XIcon size={9} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Selected plant editor */}
                  {selectedPlant && currentPlants.length > 0 && (
                    <div
                      key={safeIndex}
                      className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700 animate-in fade-in duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-500">
                          Editing: Plant #{safeIndex + 1}
                        </span>
                        {currentPlants.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            leftIcon={<Trash2Icon size={12} />}
                            onClick={() => removePlant(safeIndex)}
                            className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                          >
                            Remove Plant
                          </Button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name={`plants.${safeIndex}.tabLabel`}
                          label="Tab Label Text"
                          placeholder="e.g. Home rooftop"
                        />
                        <FormikInput
                          name={`plants.${safeIndex}.bestFor`}
                          label="Best For Recommendation"
                          placeholder="e.g. Homes, villas and small shops"
                        />
                      </div>

                      <FormikInput
                        name={`plants.${safeIndex}.title`}
                        label="Plant Title"
                        placeholder="e.g. Rooftop grid-connected solar for homes"
                      />

                      <FormikInput
                        as="textarea"
                        rows={2}
                        name={`plants.${safeIndex}.desc`}
                        label="Description Narrative"
                        placeholder="Solar panels on your roof that work together..."
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FormikInput
                          name={`plants.${safeIndex}.ctaLabel`}
                          label="CTA Button Label"
                          placeholder="e.g. Get a quote for this"
                        />
                        <FormikInput
                          name={`plants.${safeIndex}.ctaLink`}
                          label="CTA Button Link"
                          placeholder="e.g. /contact-us or /schemes"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                        <div className="max-w-xs">
                          <MediaCardUploader
                            type="image"
                            label="Plant Showcase Image"
                            sublabel="Recommended 800x500"
                            aspectRatio="aspect-[16/10] max-h-36"
                            className="max-w-xs shadow-xs"
                            value={selectedPlant.image || ""}
                            isActive={Boolean(selectedPlant.image)}
                            onUpload={(url) =>
                              setFieldValue(`plants.${safeIndex}.image`, url)
                            }
                            onRemove={() =>
                              setFieldValue(`plants.${safeIndex}.image`, "")
                            }
                          />
                        </div>

                        <FormikIconSelector
                          name={`plants.${safeIndex}.iconName`}
                          label="Plant Tab Icon"
                          placeholder="Select tab icon"
                          modalTitle="Select Plant Category Icon"
                        />
                      </div>

                      {/* How it works steps */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between">
                          <Label label="How It Works Steps" />
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            leftIcon={<PlusIcon size={12} />}
                            onClick={() => {
                              const next = [...(selectedPlant.howItWorks || []), ""];
                              setFieldValue(`plants.${safeIndex}.howItWorks`, next);
                            }}
                            className="text-amber-500 hover:text-amber-600"
                          >
                            Add Step
                          </Button>
                        </div>

                        {(selectedPlant.howItWorks || [""]).map((step, stepIdx) => (
                          <div key={stepIdx} className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">
                              {stepIdx + 1}
                            </span>
                            <Input
                              value={step}
                              onChange={(e) => {
                                const next = [...(selectedPlant.howItWorks || [])];
                                next[stepIdx] = e.target.value;
                                setFieldValue(`plants.${safeIndex}.howItWorks`, next);
                              }}
                              placeholder="e.g. Panels turn sunlight into DC power"
                              className="!py-1.5 !text-xs font-medium"
                              wrapperClassName="flex-1"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                const next = (selectedPlant.howItWorks || []).filter(
                                  (_, i) => i !== stepIdx
                                );
                                setFieldValue(`plants.${safeIndex}.howItWorks`, next);
                              }}
                              className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0"
                            >
                              <XIcon size={14} />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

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

export default ProductOption;
