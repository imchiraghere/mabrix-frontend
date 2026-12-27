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
  ENVIRONMENT_IMPACT,
  getBlankOrbitPillar,
  getBlankImpactPoint,
  getBlankImpactMetric,
  getInitialEnvironmentImpact,
} from "../helper";
import { LeafIcon, PlusIcon, XIcon, CheckIcon } from "@animateicons/react/lucide";

const EnvironmentImpactSection = () => {
  const {
    environmentImpact,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const env = environmentImpact || getInitialEnvironmentImpact();
  const orbitPillars = Array.isArray(env.orbit_pillars) ? env.orbit_pillars : [];
  const impactPoints = Array.isArray(env.impact_points) ? env.impact_points : [];
  const metrics = Array.isArray(env.metrics) ? env.metrics : [];

  return (
    <>
      <Accordion
        index={6}
        title="Our Impact on the Environment"
        subtitle="Environmental impact intro, curved Earth visual, orbital pillars, numbered points, and metrics."
        icon={LeafIcon}
        isOpen={openAccordion === ENVIRONMENT_IMPACT}
        onToggle={() => toggleAccordion(ENVIRONMENT_IMPACT)}
        onEdit={() => setActiveModal(ENVIRONMENT_IMPACT)}
        isActive={isSectionActive(ENVIRONMENT_IMPACT)}
        onStatusToggle={() =>
          toggleSectionStatus(ENVIRONMENT_IMPACT, "Environment Impact")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-4 space-y-1.5">
              {env.tag_title && (
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  {env.tag_title}
                </span>
              )}
              <h4 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                {env.title_dark}{" "}
                {env.title_light && (
                  <span className="text-amber-500">{env.title_light}</span>
                )}
              </h4>
              {(env.subtitle_dark || env.subtitle_light) && (
                <p className="text-xs font-extrabold uppercase text-slate-700 dark:text-slate-300">
                  {env.subtitle_dark}{" "}
                  <span className="text-amber-500">{env.subtitle_light}</span>
                </p>
              )}
              {env.desc && (
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                  {env.desc}
                </p>
              )}
            </div>

            <div className="lg:col-span-4">
              <div className="relative h-44 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 flex flex-col justify-between p-3">
                {env.center_image && (
                  <RenderImage
                    fileKey={env.center_image}
                    alt={env.title_light || "Environment Impact"}
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                )}
                <div className="relative z-10 flex items-center justify-around gap-1">
                  {orbitPillars.map((pillar, i) => (
                    <div key={i} className="flex flex-col items-center gap-0.5">
                      {pillar.icon && (
                        <div className="w-6 h-6 rounded-full border border-white/60 bg-slate-900/80 text-amber-300 flex items-center justify-center">
                          <RenderIcon name={pillar.icon} size={11} />
                        </div>
                      )}
                      <span className="text-[8px] font-bold text-white uppercase text-center leading-tight">
                        {pillar.label}
                      </span>
                    </div>
                  ))}
                </div>
                {(env.quote_highlight1 || env.quote_highlight2) && (
                  <p className="relative z-10 text-center text-[10px] font-extrabold uppercase text-white bg-slate-950/70 rounded-xl px-2 py-1.5">
                    {env.quote_line1}{" "}
                    <span className="text-amber-400">
                      {env.quote_highlight1}
                    </span>{" "}
                    {env.quote_line2}{" "}
                    <span className="text-amber-400">
                      {env.quote_highlight2}
                    </span>
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-2">
              {impactPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 flex items-center gap-2.5"
                >
                  {pt.icon && (
                    <div className="w-8 h-8 rounded-full border border-amber-400/70 bg-amber-50/60 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center shrink-0">
                      <RenderIcon name={pt.icon} size={14} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[11px] font-black text-slate-900 dark:text-white truncate">
                      {pt.number ? `${pt.number} ` : ""}
                      {pt.title}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {metrics.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 flex items-center gap-2.5"
                >
                  {m.icon && (
                    <div className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-amber-500 shrink-0">
                      <RenderIcon name={m.icon} size={14} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 dark:text-white">
                      {m.value}
                    </p>
                    <p className="text-[9px] font-bold uppercase text-slate-500 dark:text-slate-400 truncate">
                      {m.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === ENVIRONMENT_IMPACT}
        onClose={() => setActiveModal(null)}
        title="Edit Environment Impact Section"
        subtitle="Update heading, pledge badge, center globe visual, orbital pillars, impact points, and metrics."
        icon={LeafIcon}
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
              form="environment-impact-form"
              isLoading={isSaving}
              leftIcon={<CheckIcon size={14} />}
            >
              Save Environment Impact
            </Button>
          </>
        }
      >
        <Formik
          initialValues={getInitialEnvironmentImpact(environmentImpact)}
          enableReinitialize
          onSubmit={async (values) => {
            await updateSection(
              "environmentImpact",
              getInitialEnvironmentImpact(values),
            );
            setActiveModal(null);
          }}
        >
          {({ values, setFieldValue }) => (
            <Form id="environment-impact-form" className="space-y-5 py-3">
              <Modal.Section
                title="Left Heading & Pledge Badge"
                description="Main section title, subheadline, narrative text, and small pledge card."
                badge="Header"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput
                    name="tag_title"
                    label="Tag Title"
                    placeholder="Environmental Impact"
                  />
                  <FormikInput
                    name="title_dark"
                    label="Title (Dark)"
                    placeholder="OUR IMPACT ON THE"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title (Highlight)"
                    placeholder="ENVIRONMENT"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="subtitle_dark"
                    label="Subtitle Line 1"
                    placeholder="POWERING CLEAN ENERGY."
                  />
                  <FormikInput
                    name="subtitle_light"
                    label="Subtitle Line 2 (Highlight)"
                    placeholder="PROTECTING TOMORROW."
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={3}
                  name="desc"
                  label="Description"
                  placeholder="Every solar project contributes to a cleaner energy future..."
                />

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-4">
                    <Label label="Pledge Thumbnail Image" />
                    <MediaCardUploader
                      type="image"
                      value={values.pledge_image}
                      onUpload={(url) => setFieldValue("pledge_image", url)}
                      onRemove={() => setFieldValue("pledge_image", "")}
                      label="Upload Pledge Image"
                    />
                  </div>
                  <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormikInput
                      name="pledge_line1"
                      label="Pledge Line 1"
                      placeholder="Clean Energy"
                    />
                    <FormikInput
                      name="pledge_line2"
                      label="Pledge Line 2"
                      placeholder="Better Planet"
                    />
                    <FormikInput
                      name="pledge_line3"
                      label="Pledge Line 3"
                      placeholder="Stronger Future"
                    />
                  </div>
                </div>
              </Modal.Section>

              <Modal.Section
                title="Center Globe Visual, Orbital Pillars & Quote"
                description="Background globe/solar artwork, 4 orbital icons, and bracketed quote."
                badge="Center Visual"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-5">
                    <Label label="Center Globe / Visual Image" />
                    <MediaCardUploader
                      type="image"
                      value={values.center_image}
                      onUpload={(url) => setFieldValue("center_image", url)}
                      onRemove={() => setFieldValue("center_image", "")}
                      label="Upload Center Image"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FormikInput
                        name="quote_line1"
                        label="Quote Line 1"
                        placeholder="EVERY UNIT OF"
                      />
                      <FormikInput
                        name="quote_highlight1"
                        label="Quote Highlight 1"
                        placeholder="CLEAN ENERGY"
                      />
                      <FormikInput
                        name="quote_line2"
                        label="Quote Line 2"
                        placeholder="IS A STEP TOWARDS A"
                      />
                      <FormikInput
                        name="quote_highlight2"
                        label="Quote Highlight 2"
                        placeholder="CLEANER PLANET."
                      />
                    </div>
                    <FormikIconSelector
                      name="quote_icon"
                      label="Quote Divider Icon"
                      allowImage
                    />
                  </div>
                </div>

                <FieldArray name="orbit_pillars">
                  {({ push, remove }) => (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <Label
                          label={`Orbital Pillars (${values.orbit_pillars.length})`}
                        />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankOrbitPillar())}
                        >
                          Add Pillar
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {values.orbit_pillars.map((_, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Pillar #{idx + 1}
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
                              name={`orbit_pillars.${idx}.icon`}
                              label="Icon"
                              allowImage
                            />
                            <FormikInput
                              name={`orbit_pillars.${idx}.label`}
                              label="Label"
                              placeholder="CLEAN AIR"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>

              <Modal.Section
                title="Numbered Impact Points"
                description="Right-column numbered environmental benefits."
                badge="Impact Points"
              >
                <FieldArray name="impact_points">
                  {({ push, remove }) => (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <Label
                          label={`Impact Points (${values.impact_points.length})`}
                        />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankImpactPoint())}
                        >
                          Add Impact Point
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {values.impact_points.map((_, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                                Point #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="text-xs text-rose-500 cursor-pointer"
                              >
                                <XIcon size={13} />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <FormikInput
                                name={`impact_points.${idx}.number`}
                                label="Number"
                                placeholder="01"
                              />
                              <FormikIconSelector
                                name={`impact_points.${idx}.icon`}
                                label="Icon"
                                allowImage
                                wrapperClassName="sm:col-span-2"
                              />
                            </div>
                            <FormikInput
                              name={`impact_points.${idx}.title`}
                              label="Title"
                              placeholder="REDUCING CARBON EMISSIONS"
                            />
                            <FormikInput
                              as="textarea"
                              rows={2}
                              name={`impact_points.${idx}.desc`}
                              label="Description"
                              placeholder="Impact description..."
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FieldArray>
              </Modal.Section>

              <Modal.Section
                title="Bottom Impact Metrics Strip"
                description="4-column headline statistics below the showcase."
                badge="Metrics"
              >
                <FieldArray name="metrics">
                  {({ push, remove }) => (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <Label label={`Metrics (${values.metrics.length})`} />
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          leftIcon={<PlusIcon size={12} />}
                          onClick={() => push(getBlankImpactMetric())}
                        >
                          Add Metric
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {values.metrics.map((_, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Metric #{idx + 1}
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
                              name={`metrics.${idx}.icon`}
                              label="Icon"
                              allowImage
                            />
                            <FormikInput
                              name={`metrics.${idx}.value`}
                              label="Value"
                              placeholder="10,500+"
                            />
                            <FormikInput
                              as="textarea"
                              rows={2}
                              name={`metrics.${idx}.label`}
                              label="Label"
                              placeholder="TONS OF CO₂ EMISSIONS AVOIDED EVERY YEAR*"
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

export default EnvironmentImpactSection;
