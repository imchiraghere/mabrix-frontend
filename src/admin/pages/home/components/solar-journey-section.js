import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { SOLAR_JOURNEY, getBlankJourneyStep } from "../helper";
import { MilestoneIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";

const SolarJourneySection = () => {
  const {
    solarJourney,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const journeyData = solarJourney || { steps: [] };

  const handleAddStep = (setFieldValue, currentSteps = []) => {
    const nextStepNum = currentSteps.length + 1;
    const newStep = getBlankJourneyStep(nextStepNum);
    const updated = [...currentSteps, newStep];
    setFieldValue("steps", updated);
  };

  const handleDeleteStep = (setFieldValue, currentSteps = [], deleteIndex) => {
    const filtered = currentSteps.filter((_, i) => i !== deleteIndex);
    const renumbered = filtered.map((st, i) => ({
      ...st,
      step: i + 1,
    }));
    setFieldValue("steps", renumbered);
  };

  const stepCount = (journeyData.steps || []).length;

  return (
    <>
      <Accordion
        index={13}
        title={`Solar Journey (${stepCount}-Step Process)`}
        subtitle={`${stepCount} turnkey milestone steps from site survey to grid commissioning.`}
        icon={MilestoneIcon}
        isOpen={openAccordion === SOLAR_JOURNEY}
        onToggle={() => toggleAccordion(SOLAR_JOURNEY)}
        onEdit={() => setActiveModal(SOLAR_JOURNEY)}
        isActive={isSectionActive(SOLAR_JOURNEY)}
        onStatusToggle={() =>
          toggleSectionStatus(SOLAR_JOURNEY, "Solar Journey")
        }
      >
        <div className="bg-white dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-3.5">
          <div className="text-center max-w-xl mx-auto space-y-1">
            {journeyData.tag_title && (
              <span className="inline-flex items-center text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                {journeyData.tag_title}
              </span>
            )}
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              <span>{journeyData.title_dark}</span>{" "}
              <span className="text-amber-500">{journeyData.title_light}</span>
            </h2>
            {journeyData.desc && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {journeyData.desc}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(journeyData.steps || []).map((step, idx) => (
              <div
                key={step.step || idx}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col"
              >
                <div className="relative h-24 sm:h-28 bg-slate-950">
                  {step.image ? (
                    <RenderImage
                      fileKey={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                      Step #{idx + 1}
                    </div>
                  )}
                  <span className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-[#ffbe18] text-[#1b1969] font-bold text-xs flex items-center justify-center shadow-md border border-white">
                    {step.step || idx + 1}
                  </span>
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <h4 className="text-xs font-bold text-[#1b1969] dark:text-white leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Accordion >

      <Modal
        isOpen={activeModal === SOLAR_JOURNEY}
        onClose={() => setActiveModal(null)}
        title="Edit Process / Journey Section"
        subtitle="Modify headings and 4 turnkey steps from consultation to installation."
        icon={MilestoneIcon}
      >
        <Formik
          initialValues={journeyData}
          onSubmit={(values) => updateSection("solarJourney", values)}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const steps = values.steps || [];

            return (
              <Form className="flex-1 flex flex-col justify-between space-y-4">
                <FormikInput
                  name="tag_title"
                  label="Section Tag Title"
                  placeholder="e.g. Your solar journey"
                  isRequired
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Heading Dark Prefix"
                    placeholder="e.g. From concept to"
                    isRequired
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading Amber Highlight"
                    placeholder="e.g. commissioning"
                    isRequired
                  />
                </div>

                <FormikInput
                  name="desc"
                  label="Section Description"
                  placeholder="A seamless, stress-free four-step process..."
                />

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label label="Milestone Step Cards (Process)" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      leftIcon={<PlusIcon size={12} />}
                      onClick={() => handleAddStep(setFieldValue, steps)}
                      className="text-amber-500 hover:text-amber-600 font-semibold"
                    >
                      Add Step
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 relative shadow-2xs"
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/60">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-amber-400 text-[#1b1969] text-xs font-bold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                              Milestone Step #{idx + 1}
                            </span>
                          </div>

                          {steps.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleDeleteStep(setFieldValue, steps, idx)
                              }
                              title={`Delete Step #${idx + 1}`}
                              className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0 rounded-lg cursor-pointer"
                            >
                              <Trash2Icon size={14} />
                            </Button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                          <div className="md:col-span-5 lg:col-span-4">
                            <MediaCardUploader
                              type="media"
                              label={`Step #${idx + 1} Media`}
                              sublabel="Image (PNG, JPG, WebP) or Video (MP4, WebM)"
                              value={step.image || ""}
                              isActive={Boolean(step.image)}
                              onUpload={(url) =>
                                setFieldValue(`steps.${idx}.image`, url)
                              }
                              onRemove={() =>
                                setFieldValue(`steps.${idx}.image`, "")
                              }
                              maxWidth="w-full max-w-full"
                            />
                          </div>

                          <div className="md:col-span-7 lg:col-span-8 space-y-3">
                            <FormikInput
                              name={`steps.${idx}.title`}
                              label="Step Title"
                              placeholder="e.g. Consultation and site assessment"
                            />

                            <FormikInput
                              as="textarea"
                              rows={3}
                              name={`steps.${idx}.desc`}
                              label="Step Description Narrative"
                              placeholder="We study your site, shade, load and bills..."
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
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
        </Formik >
      </Modal >
    </>
  );
};

export default SolarJourneySection;

