import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { LATEST_BLOGS } from "../helper";
import { BookOpenIcon, PencilIcon } from "@animateicons/react/lucide";

const LatestBlogsSection = () => {
  const {
    latestBlogs,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const blogList = Array.isArray(latestBlogs?.blogs) ? latestBlogs.blogs : [];
  const displayCount = Number(latestBlogs?.count) > 0 ? Number(latestBlogs.count) : 3;

  return (
    <>
      <Accordion
        index={16}
        title="Latest News & Blog Articles"
        subtitle="Dynamic blog cards pulled from the Knowledge Base CMS according to display count."
        icon={BookOpenIcon}
        isOpen={openAccordion === LATEST_BLOGS}
        onToggle={() => toggleAccordion(LATEST_BLOGS)}
        onEdit={() => setActiveModal(LATEST_BLOGS)}
        isActive={isSectionActive(LATEST_BLOGS)}
        onStatusToggle={() =>
          toggleSectionStatus(LATEST_BLOGS, "Latest Blogs Section")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={latestBlogs?.tag_title}
              title_dark={latestBlogs?.title_dark}
              title_light={latestBlogs?.title_light}
              desc={latestBlogs?.desc}
              align="left"
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Displaying: {displayCount} blogs
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal(LATEST_BLOGS)}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Section
              </Button>
            </div>
          </div>

          {blogList.length > 0 ? (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${displayCount >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                } gap-4`}
            >
              {blogList.slice(0, displayCount).map((item, idx) => (
                <div
                  key={item.id || item.slug_url || idx}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col justify-between"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <RenderImage
                      fileKey={item.bg_img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-3 flex flex-col flex-1 justify-between">
                    <div>
                      {item.date && (
                        <span className="block text-[11px] text-slate-400 font-medium mb-1">
                          {item.date}
                        </span>
                      )}
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                        {item.title}
                      </h4>
                    </div>

                    <div className="mt-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-semibold text-amber-500 hover:text-amber-600">
                        Read more &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-800">
              No published articles found in Knowledge Base CMS. Add articles in the Blogs page to show here automatically.
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === LATEST_BLOGS}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Blog Section"
        subtitle="Manage section heading copy and how many recent articles appear on the homepage."
        icon={BookOpenIcon}
      >
        <Formik
          initialValues={latestBlogs}
          onSubmit={(values) =>
            updateSection("latestBlogs", {
              ...values,
              count: Number(values.count) || 3,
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
                  placeholder="e.g. Latest Insights & News"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Title Dark (Prefix)"
                    placeholder="e.g. Solar Energy Updates,"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title Light (Amber Highlight)"
                    placeholder="e.g. Articles & Guides"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Narrative"
                  placeholder="e.g. Stay updated with government subsidies, solar guides, and industrial energy policies."
                />

                <FormikInput
                  type="number"
                  name="count"
                  label="Number of Blogs to Show on Homepage (e.g. 3 or 4)"
                  placeholder="3"
                  min="1"
                  max="12"
                />

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-medium">
                  <strong>Automatic Sync:</strong> The homepage dynamically fetches the most recently published blog posts from your Knowledge Base CMS up to the specified count limit.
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

export default LatestBlogsSection;

