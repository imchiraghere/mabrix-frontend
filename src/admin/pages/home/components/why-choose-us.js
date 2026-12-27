import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import Input, { FormikInput } from "../../../components/input";
import { RenderIcon, FormikIconSelector } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import { WHY_CHOOSE_US } from "../helper";
import {
  ShieldCheckIcon,
  MedalIcon,
  PlusIcon,
  XIcon,
} from "@animateicons/react/lucide";

  const WhyChooseUsSection = () => {
    const {
      whyChooseUs,
      openAccordion,
      toggleAccordion,
      activeModal,
      setActiveModal,
      updateSection,
      isSectionActive,
      toggleSectionStatus,
    } = usePageProvider();

    const whyData = whyChooseUs || { items: [] };

    return (
      <>
        <Accordion
        index={9}
          title="Why Choose Us Advantage Cards"
          subtitle="Empanelment, turnkey EPC engineering, and 25-year warranty advantage cards."
          icon={ShieldCheckIcon}
          isOpen={openAccordion === WHY_CHOOSE_US}
          onToggle={() => toggleAccordion(WHY_CHOOSE_US)}
          onEdit={() => setActiveModal(WHY_CHOOSE_US)}
          isActive={isSectionActive(WHY_CHOOSE_US)}
          onStatusToggle={() =>
          toggleSectionStatus(WHY_CHOOSE_US, "Why Choose Us")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-3">
          <SectionHeading
            tag_title={whyData?.tag_title}
            title_dark={whyData?.title_dark}
            title_light={whyData?.title_light}
            desc={whyData?.desc}
            align="center"
            descClassName="font-semibold"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(whyData.items || []).map((card, idx) => (
              <div
                key={card.id || idx}
                className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-300/80 dark:border-slate-800 shadow-2xs relative overflow-hidden flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <RenderIcon name={card.icon} size={16} fallback={MedalIcon} />
                  </div>
                  <span className="text-base font-black text-slate-200 dark:text-slate-800">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                    {card.title}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Accordion >

        <Modal
          isOpen={activeModal === WHY_CHOOSE_US}
          onClose={() => setActiveModal(null)}
          title="Edit Why Choose Us Section"
          subtitle="Manage section titles, technical benefit cards, and icons."
          icon={ShieldCheckIcon}
        >
          <Formik
            initialValues={whyData}
            onSubmit={(values) => updateSection("whyChooseUs", values)}
            enableReinitialize
          >
            {({ values, setFieldValue, isSubmitting }) => (
              <Form className="flex-1 flex flex-col justify-between space-y-4">
                <FormikInput
                  name="tag_title"
                  label="Section Tag Title"
                  placeholder="e.g. Why choose MABRIX Digital Connect"
                  isRequired
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Heading Part 1 (Dark Text)"
                    placeholder="e.g. What makes us"
                    isRequired
                  />
                  <FormikInput
                    name="title_light"
                    label="Heading Part 2 (Amber Highlight)"
                    placeholder="e.g. different"
                    isRequired
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Section Subtitle / Narrative"
                  placeholder="We stand apart through government empanelments..."
                />

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label label="Benefit Cards Grid" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      leftIcon={<PlusIcon size={12} />}
                      onClick={() => {
                        const newCard = {
                          id: `item-${Date.now()}`,
                          icon: "MedalIcon",
                          title: "",
                          desc: "",
                        };
                        setFieldValue("items", [...(values.items || []), newCard]);
                      }}
                      className="text-amber-500 hover:text-amber-600"
                    >
                      Add Card
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {(values.items || []).map((card, idx) => (
                      <div
                        key={card.id || idx}
                        className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-500">
                            Benefit Card #{idx + 1}
                          </span>
                          {(values.items || []).length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                const next = (values.items || []).filter(
                                  (_, i) => i !== idx
                                );
                                setFieldValue("items", next);
                              }}
                              className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-6 h-6 p-0"
                            >
                              <XIcon size={14} />
                            </Button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="sm:col-span-2">
                            <Input
                              label="Card Title"
                              value={card.title || ""}
                              onChange={(e) =>
                                setFieldValue(
                                  `items.${idx}.title`,
                                  e.target.value
                                )
                              }
                              placeholder="e.g. Govt-approved solar vendor"
                              className="!py-1.5 !text-xs font-medium"
                            />
                          </div>

                          <FormikIconSelector
                            name={`items.${idx}.icon`}
                            label="Card Icon"
                            placeholder="Select Card Icon"
                            modalTitle="Select Why Choose Us Card Icon"
                          />
                        </div>

                        <Input
                          as="textarea"
                          rows={2}
                          label="Description Text"
                          value={card.desc || ""}
                          onChange={(e) =>
                            setFieldValue(`items.${idx}.desc`, e.target.value)
                          }
                          placeholder="Card explanation narrative..."
                          className="!py-1.5 !text-xs font-medium"
                        />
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
            )}
          </Formik>
        </Modal>
    </>
  );
};

export default WhyChooseUsSection;
