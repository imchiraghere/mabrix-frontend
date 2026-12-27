
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import SectionHeading from "../../../components/section-heading";
import { usePageProvider } from "../provider";
import { PhoneIcon } from "@animateicons/react/lucide";

export default function BlogSidebarCta() {
  const {
    blogSidebarCta,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSidebarCta,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={5}
        title="Blog Detail Sidebar Consultation CTA"
        subtitle="Lead generation card pinned in the right sidebar of every individual blog article."
        icon={PhoneIcon}
        isOpen={openAccordion === "blog-sidebar-cta"}
        onToggle={() => toggleAccordion("blog-sidebar-cta")}
        onEdit={() => setActiveModal("blog-sidebar-cta")}
        isActive={isSectionActive("blog-sidebar-cta")}
        onStatusToggle={() =>
          toggleSectionStatus(
            "blog-sidebar-cta",
            "Blog Detail Sidebar Consultation CTA"
          )
        }
      >
        <div className="bg-gradient-to-br from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-2xl p-5 border border-amber-400/20 max-w-sm shadow-sm space-y-3">
          <SectionHeading
            align="left"
            tag_title={blogSidebarCta.tag_title}
            title_dark={blogSidebarCta.title}
            desc={blogSidebarCta.desc}
            titleClassName="!text-white !text-base font-bold"
            descClassName="!text-slate-200"
            tagClassName="!bg-amber-400/20 !text-amber-300 !border-amber-400/30"
          />

          <div className="space-y-2 pt-1">
            {blogSidebarCta.button_text && (
              <div className="w-full text-center py-2.5 px-3 rounded-xl bg-amber-400 text-[#1b1969] font-bold text-xs shadow-xs">
                {blogSidebarCta.button_text}
              </div>
            )}
            {blogSidebarCta.phone_text && (
              <div className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs">
                <PhoneIcon size={12} className="text-amber-400 shrink-0" />
                <span>{blogSidebarCta.phone_text}</span>
              </div>
            )}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "blog-sidebar-cta"}
        onClose={() => setActiveModal(null)}
        title="Edit Detail Sidebar Consultation CTA"
        subtitle="Manage heading, copy, booking button, and phone number on the article sidebar."
        icon={PhoneIcon}
      >
        <Formik
          initialValues={blogSidebarCta}
          onSubmit={(values) => updateSidebarCta(values)}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <FormikInput
                  name="tag_title"
                  label="Tag / Badge Text"
                  placeholder="e.g. Government Approved Vendor"
                />

                <FormikInput
                  name="title"
                  label="Card Heading Title"
                  placeholder="e.g. Want to Install Solar on Your Roof?"
                />

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Copy"
                  placeholder="e.g. MABRIX Digital Connect handles site assessments, technical sanctioning..."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <FormikInput
                    name="button_text"
                    label="Action Button Text"
                    placeholder="e.g. Book a free site visit"
                  />
                  <FormikInput
                    name="button_link"
                    label="Action Button Link"
                    placeholder="e.g. /contact-us"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="phone_text"
                    label="Phone Button Text"
                    placeholder="e.g. Call +91-7830777735"
                  />
                  <FormikInput
                    name="phone_number"
                    label="Dialing Phone Number"
                    placeholder="e.g. +917830777735"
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

