import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { TESTIMONIALS_SLIDER } from "../helper";
import { MessagesSquareIcon, PencilIcon, StarIcon, CircleCheckIcon } from "@animateicons/react/lucide";

const TestimonialsSlider = () => {
  const {
    testimonialsSlider,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const testimonialList = Array.isArray(testimonialsSlider?.items)
    ? testimonialsSlider.items
    : [];
  const displayCount =
    Number(testimonialsSlider?.count) > 0 ? Number(testimonialsSlider.count) : 8;

  return (
    <>
      <Accordion
        index={15}
        title="Client Reviews & Testimonials"
        subtitle="Dynamic client review cards pulled from Testimonials CMS according to display count."
        icon={MessagesSquareIcon}
        isOpen={openAccordion === TESTIMONIALS_SLIDER}
        onToggle={() => toggleAccordion(TESTIMONIALS_SLIDER)}
        onEdit={() => setActiveModal(TESTIMONIALS_SLIDER)}
        isActive={isSectionActive(TESTIMONIALS_SLIDER)}
        onStatusToggle={() =>
          toggleSectionStatus(TESTIMONIALS_SLIDER, "Client Testimonials")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={testimonialsSlider?.tag_title}
              title_dark={testimonialsSlider?.title_dark}
              title_light={testimonialsSlider?.title_light}
              desc={testimonialsSlider?.desc}
              align="left"
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Displaying: {displayCount} testimonials
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal(TESTIMONIALS_SLIDER)}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Section
              </Button>
            </div>
          </div>

          {testimonialList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {testimonialList.slice(0, displayCount).map((review, idx) => (
                <div
                  key={review.id || idx}
                  className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col justify-between gap-2.5"
                >
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {review.image ? (
                      <RenderImage
                        fileKey={review.image}
                        alt={review.title || review.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-slate-400">
                        {review.title?.[0] || "U"}
                      </div>
                    )}
                    <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#101438]/85 text-amber-300 border border-white/10 flex items-center gap-1">
                      <CircleCheckIcon size={11} className="text-amber-400" />
                      {review.rating || 5}★ Verified
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {review.title || review.name}
                      </h4>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: Math.min(5, review.rating || 5) }).map((_, sIdx) => (
                          <StarIcon key={sIdx} size={10} className="fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 truncate">
                      {review.role || "Verified Client"}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      "{review.review || review.feedback || review.desc}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/40">
              <MessagesSquareIcon size={24} className="mx-auto text-amber-500 mb-2 opacity-80" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                No testimonials found in CMS
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Reviews published under Testimonials page will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === TESTIMONIALS_SLIDER}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Testimonials Section"
        subtitle="Manage section heading copy and how many testimonials appear on the homepage."
        icon={MessagesSquareIcon}
      >
        <Formik
          initialValues={testimonialsSlider}
          onSubmit={(values) =>
            updateSection("testimonialsSlider", {
              ...values,
              count: Number(values.count) || 8,
            })
          }
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <FormikInput
                  name="tag_title"
                  label="Section Tag / Badge"
                  placeholder="e.g. Verified Solar Reviews"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Title Dark (Prefix)"
                    placeholder="e.g. What Our Solar"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title Light (Amber Highlight)"
                    placeholder="e.g. Clients Say"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Narrative"
                  placeholder="e.g. Hear directly from homeowners and commercial businesses who switched to rooftop solar with MABRIX Digital Connect."
                />

                <FormikInput
                  type="number"
                  name="count"
                  label="Number of Testimonials to Show on Homepage (e.g. 6 or 8)"
                  placeholder="8"
                  min="1"
                  max="30"
                />

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-medium">
                  <strong>Automatic Sync & Infinite Carousel:</strong> The homepage dynamically fetches reviews from your Testimonials CMS according to the count limit. When multiple cards are present, the slider slides automatically.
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
};

export default TestimonialsSlider;
