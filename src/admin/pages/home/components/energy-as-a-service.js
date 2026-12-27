import React from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import { RenderIcon, FormikIconSelector } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import {
  ENERGY_AS_A_SERVICE,
  getBlankEaasSolution,
  getBlankEaasStep,
  getInitialEnergyAsAService,
} from "../helper";
import {
  ZapIcon,
  PlusIcon,
  XIcon,
  CheckIcon,
  ChevronsRightIcon,
  ChevronRightIcon,
} from "@animateicons/react/lucide";

const EnergyAsAServiceSection = () => {
  const {
    energyAsAService,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const eaas = energyAsAService || getInitialEnergyAsAService();
  const solutions = Array.isArray(eaas.solutions) ? eaas.solutions : [];
  const raysteedsSteps = Array.isArray(eaas.raysteeds_steps)
    ? eaas.raysteeds_steps
    : [];
  const customerSteps = Array.isArray(eaas.customer_steps)
    ? eaas.customer_steps
    : [];
  const customerBadge = eaas.customer_badge || {};

  return (
    <>
      <Accordion
        index={5}
        title="Energy as a Service (EaaS) Section"
        subtitle="EaaS header showcase, 3 solution cards, and Raysteeds EaaS lifecycle model."
        icon={ZapIcon}
        isOpen={openAccordion === ENERGY_AS_A_SERVICE}
        onToggle={() => toggleAccordion(ENERGY_AS_A_SERVICE)}
        onEdit={() => setActiveModal(ENERGY_AS_A_SERVICE)}
        isActive={isSectionActive(ENERGY_AS_A_SERVICE)}
        onStatusToggle={() =>
          toggleSectionStatus(ENERGY_AS_A_SERVICE, "Energy as a Service")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5 space-y-1.5">
              {eaas.tag_title && (
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  {eaas.tag_title}
                </span>
              )}
              <h4 className="text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white leading-tight">
                {eaas.title_dark}{" "}
                {eaas.title_light && (
                  <span className="text-amber-500">{eaas.title_light}</span>
                )}
              </h4>
              {eaas.subtitle && (
                <p className="text-xs font-extrabold uppercase text-slate-700 dark:text-slate-300">
                  {eaas.subtitle}
                </p>
              )}
              {eaas.desc && (
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                  {eaas.desc}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 space-y-1.5">
              <div className="h-32 sm:h-40 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                {eaas.image && (
                  <RenderImage
                    fileKey={eaas.image}
                    alt={eaas.title_light || "EaaS"}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              {(eaas.image_caption_dark || eaas.image_caption_light) && (
                <p className="text-[11px] font-black uppercase text-right text-slate-700 dark:text-slate-300">
                  {eaas.image_caption_dark}{" "}
                  <span className="text-amber-500">
                    {eaas.image_caption_light}
                  </span>
                </p>
              )}
            </div>
          </div>

          {solutions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {solutions.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 relative">
                      {item.image && (
                        <RenderImage
                          fileKey={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {item.number && (
                        <span className="absolute top-0 left-0 px-1.5 py-0.5 bg-[#1b1969] text-amber-400 text-[10px] font-black rounded-br-lg">
                          {item.number}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 line-clamp-2">
                        {item.tagline}
                      </p>
                    </div>
                    {item.icon && (
                      <div className="w-7 h-7 rounded-full border border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center shrink-0">
                        <RenderIcon name={item.icon} size={13} />
                      </div>
                    )}
                  </div>
                  {item.ideal_for && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      <strong className="text-slate-700 dark:text-slate-200">
                        Ideal for:
                      </strong>{" "}
                      {item.ideal_for}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {(raysteedsSteps.length > 0 || customerSteps.length > 0) && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                {raysteedsSteps.map((step, i) => (
                  <React.Fragment key={i}>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-200">
                      {step.icon && <RenderIcon name={step.icon} size={12} />}
                      {step.title}
                    </span>
                    {i < raysteedsSteps.length - 1 && (
                      <ChevronsRightIcon size={12} className="text-amber-500" />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <ChevronRightIcon size={14} className="text-slate-400 hidden sm:block" />
              {customerBadge.title && (
                <span className="px-2.5 py-1 rounded-lg bg-[#1b1969] text-amber-300 font-black uppercase">
                  {customerBadge.title}
                </span>
              )}
              <div className="flex flex-wrap items-center gap-1.5">
                {customerSteps.map((step, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-amber-300 dark:border-amber-700 font-bold text-amber-600 dark:text-amber-400"
                  >
                    {step.icon && <RenderIcon name={step.icon} size={12} />}
                    {step.title}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === ENERGY_AS_A_SERVICE}
        onClose={() => setActiveModal(null)}
        title="Edit Energy as a Service (EaaS) Section"
        subtitle="Manage the EaaS hero banner, solution cards, icons, images, and lifecycle flow."
        icon={ZapIcon}
        maxWidth="max-w-5xl"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              form="eaas-section-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save EaaS Section
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialEnergyAsAService(energyAsAService)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(
              "energyAsAService",
              getInitialEnergyAsAService(values),
            );
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => (
            <Form id="eaas-section-form" className="space-y-5 py-3">
              <Modal.Section
                title="Hero Intro & Showcase Visual"
                description="Top heading, subheadline, overview copy, and curved showcase image."
                badge="Top Block"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Tag Title"
                    placeholder="e.g. Energy as a Service"
                  />
                  <FormikInput
                    name="title_dark"
                    label="Title (Dark)"
                    placeholder="e.g. ENERGY"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title (Highlight)"
                    placeholder="e.g. AS A SERVICE"
                  />
                </div>

                <FormikInput
                  name="subtitle"
                  label="Subheadline"
                  placeholder="e.g. ACCESS CLEAN ENERGY. WITHOUT OWNING THE ASSET."
                />

                <FormikInput
                  as="textarea"
                  rows={3}
                  name="desc"
                  label="Overview Description"
                  placeholder="Describe the Energy as a Service offering..."
                />

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-5">
                    <Label label="Showcase Image" />
                    <MediaCardUploader
                      type="image"
                      value={values.image}
                      onUpload={(url) => setFieldValue("image", url)}
                      onRemove={() => setFieldValue("image", "")}
                      label="Upload Showcase Image"
                    />
                  </div>
                  <div className="sm:col-span-7 grid grid-cols-1 gap-3">
                    <FormikInput
                      name="image_caption_dark"
                      label="Image Caption (Primary)"
                      placeholder="e.g. ENERGY SOLUTIONS. ZERO BURDEN."
                    />
                    <FormikInput
                      name="image_caption_light"
                      label="Image Caption (Highlight)"
                      placeholder="e.g. MAXIMUM BENEFIT."
                    />
                  </div>
                </div>
              </Modal.Section>

              <Modal.Section
                title="Three EaaS Solutions"
                description="Manage solution cards with image, number, icons, description, and ideal target."
                badge="Solution Cards"
              >
                <FormikInput
                  name="solutions_heading"
                  label="Solutions Section Heading"
                  placeholder="e.g. THREE EaaS SOLUTIONS. ONE COMMITMENT."
                />

                <FieldArray name="solutions">
                  {({ push, remove }) => (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label label={`Solutions (${values.solutions.length})`} />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankEaasSolution())}
                        >
                          Add Solution
                        </Button>
                      </div>

                      {values.solutions.map((_, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                              Solution #{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="text-xs text-rose-500 hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <XIcon size={13} /> Remove
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-4">
                              <Label label="Card Image" />
                              <MediaCardUploader
                                type="image"
                                value={values.solutions[idx]?.image}
                                onUpload={(url) =>
                                  setFieldValue(`solutions.${idx}.image`, url)
                                }
                                onRemove={() =>
                                  setFieldValue(`solutions.${idx}.image`, "")
                                }
                                label="Upload Card Image"
                              />
                            </div>

                            <div className="sm:col-span-8 space-y-3">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <FormikInput
                                  name={`solutions.${idx}.number`}
                                  label="Badge Number"
                                  placeholder="01"
                                />
                                <FormikInput
                                  name={`solutions.${idx}.title`}
                                  label="Title"
                                  placeholder="ROOFTOP SOLAR EaaS"
                                  wrapperClassName="sm:col-span-2"
                                />
                              </div>

                              <FormikInput
                                name={`solutions.${idx}.tagline`}
                                label="Tagline"
                                placeholder="Turn your rooftop into a clean-energy asset."
                              />

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`solutions.${idx}.desc`}
                                label="Description"
                                placeholder="Solution description..."
                              />

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <FormikIconSelector
                                  name={`solutions.${idx}.icon`}
                                  label="Card Icon"
                                  allowImage
                                />
                                <FormikIconSelector
                                  name={`solutions.${idx}.ideal_icon`}
                                  label="Ideal-For Icon"
                                  allowImage
                                />
                                <FormikInput
                                  name={`solutions.${idx}.ideal_for`}
                                  label="Ideal For"
                                  placeholder="Commercial & Industrial Buildings"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>

              <Modal.Section
                title="The Raysteeds EaaS Model"
                description="Lifecycle steps, center customer bridge badge, and customer outcome steps."
                badge="Flow Model"
              >
                <FormikInput
                  name="model_heading"
                  label="Model Box Heading"
                  placeholder="e.g. THE RAYSTEEDS EaaS MODEL"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40">
                  <FormikIconSelector
                    name="customer_badge.icon"
                    label="Customer Bridge Icon"
                    allowImage
                  />
                  <FormikInput
                    name="customer_badge.title"
                    label="Customer Bridge Title"
                    placeholder="CUSTOMER"
                  />
                  <FormikInput
                    name="customer_badge.subtitle"
                    label="Customer Bridge Subtitle"
                    placeholder="ACCESS • USE • PAY"
                  />
                </div>

                <FieldArray name="raysteeds_steps">
                  {({ push, remove }) => (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <Label
                          label={`Raysteeds Lifecycle Steps (${values.raysteeds_steps.length})`}
                        />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankEaasStep())}
                        >
                          Add Step
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {values.raysteeds_steps.map((_, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Lifecycle Step #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="text-xs text-rose-500 cursor-pointer"
                              >
                                <XIcon size={13} />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <FormikIconSelector
                                name={`raysteeds_steps.${idx}.icon`}
                                label="Icon"
                                allowImage
                              />
                              <FormikInput
                                name={`raysteeds_steps.${idx}.title`}
                                label="Title"
                                placeholder="INVEST"
                              />
                            </div>
                            <FormikInput
                              name={`raysteeds_steps.${idx}.desc`}
                              label="Description"
                              placeholder="Raysteeds invests in the asset."
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>

                <FieldArray name="customer_steps">
                  {({ push, remove }) => (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <Label
                          label={`Customer Value Steps (${values.customer_steps.length})`}
                        />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankEaasStep())}
                        >
                          Add Step
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {values.customer_steps.map((_, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Customer Step #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="text-xs text-rose-500 cursor-pointer"
                              >
                                <XIcon size={13} />
                              </button>
                            </div>
                            <FormikIconSelector
                              name={`customer_steps.${idx}.icon`}
                              label="Icon"
                              allowImage
                            />
                            <FormikInput
                              name={`customer_steps.${idx}.title`}
                              label="Title"
                              placeholder="ACCESS"
                            />
                            <FormikInput
                              name={`customer_steps.${idx}.desc`}
                              label="Description"
                              placeholder="You access reliable clean energy."
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default EnergyAsAServiceSection;
