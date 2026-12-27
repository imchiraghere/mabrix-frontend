import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import SectionHeading from "../../../components/section-heading";
import { usePageProvider } from "../provider";
import { SparklesIcon } from "@animateicons/react/lucide";

export default function BlogCtaSection() {
  const {
    blogCta,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateCta,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={4}
        title="Blog Bottom CTA Banner"
        subtitle="Assessment and site-visit call to action banner shown at the bottom of the blog index."
        icon={SparklesIcon}
        isOpen={openAccordion === "blog-cta"}
        onToggle={() => toggleAccordion("blog-cta")}
        onEdit={() => setActiveModal("blog-cta")}
        isActive={isSectionActive("blog-cta")}
        onStatusToggle={() =>
          toggleSectionStatus("blog-cta", "Blog Bottom CTA Banner")
        }
      >
        <div className="bg-gradient-to-r from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-2xl p-5 sm:p-7 border border-amber-400/20 shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-3">
            <SectionHeading
              align="left"
              tag_title={blogCta.tag_title}
              title_dark={blogCta.title}
              desc={blogCta.desc}
              titleClassName="!text-white !text-base sm:!text-lg font-bold"
              descClassName="!text-slate-200"
              tagClassName="!bg-amber-400/15 !text-amber-300 !border-amber-400/30"
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {blogCta.primary_button_text && (
                <span className="px-4 py-2 rounded-xl bg-amber-400 text-[#1b1969] font-bold text-xs shadow-xs">
                  {blogCta.primary_button_text}
                </span>
              )}
              {blogCta.secondary_button_text && (
                <span className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs">
                  {blogCta.secondary_button_text}
                </span>
              )}
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "blog-cta"}
        onClose={() => setActiveModal(null)}
        title="Edit Blog Bottom CTA Banner"
        subtitle="Update banner heading, explanatory copy, and button destinations."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={blogCta}
          onSubmit={(values) => updateCta(values)}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <FormikInput
                  name="tag_title"
                  label="Tag / Badge Text"
                  placeholder="e.g. Need Personal Solar Guidance?"
                />

                <FormikInput
                  name="title"
                  label="Banner Heading Title"
                  placeholder="e.g. Get an Exact Solar Plant Assessment for Your Home or Business"
                />

                <FormikInput
                  as="textarea"
                  rows={3}
                  name="desc"
                  label="Description Copy"
                  placeholder="e.g. Our certified engineers conduct a physical shadow assessment..."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <FormikInput
                    name="primary_button_text"
                    label="Primary Button Text"
                    placeholder="e.g. Book a free site visit"
                  />
                  <FormikInput
                    name="primary_button_link"
                    label="Primary Button Destination Link"
                    placeholder="e.g. /contact-us"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="secondary_button_text"
                    label="Secondary Button Text"
                    placeholder="e.g. Explore government subsidies"
                  />
                  <FormikInput
                    name="secondary_button_link"
                    label="Secondary Button Destination Link"
                    placeholder="e.g. /schemes"
                  />
                </div>
              </div>

              <Modal.Footer className="-mx-4 -mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                  disabled={isSubmitting || isSaving}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={isSubmitting || isSaving}
                  isLoading={isSubmitting || isSaving}
                >
                  Save Changes
                </Button>
              </Modal.Footer>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}

