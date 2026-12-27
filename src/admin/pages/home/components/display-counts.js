import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import {
  LayersIcon,
  BriefcaseIcon,
  QuoteIcon,
  BookOpenTextIcon,
  LandmarkIcon,
} from "@animateicons/react/lucide";

const DisplayCounts = () => {
  const {
    rawHomeData,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const countsData = rawHomeData?.displayCounts || {
    portfolioSliderCount: 6,
    testimonialsSliderCount: 4,
    latestBlogsCount: 3,
    schemesCount: 3,
  };

  return (
    <>
      <Accordion
        index={6}
        title="Homepage Projection Limits & Fast-Load Counts"
        subtitle="Control limits for latest blogs, portfolio projects, client testimonials, and active schemes."
        icon={LayersIcon}
        isOpen={openAccordion === "display-counts"}
        onToggle={() => toggleAccordion("display-counts")}
        onEdit={() => setActiveModal("display-counts")}
        isActive={isSectionActive("display-counts")}
        onStatusToggle={() => toggleSectionStatus("display-counts", "Projection Limits")}
      >
        <div className="bg-white dark:bg-[#0c102b] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
          <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center shrink-0">
                <BriefcaseIcon size={20} />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {countsData.portfolioSliderCount} Projects
                </span>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                  Portfolio Slider Limit
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                <QuoteIcon size={20} />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {countsData.testimonialsSliderCount} Reviews
                </span>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                  Testimonials Limit
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                <BookOpenTextIcon size={20} />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {countsData.latestBlogsCount} Articles
                </span>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                  Latest Blogs Limit
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
                <LandmarkIcon size={20} />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {countsData.schemesCount} Schemes
                </span>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                  Govt Schemes Limit
                </p>
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "display-counts"}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Projection Limits"
        subtitle="Manage fast-load item limits to keep homepage rendering fast without downloading excessive records."
        icon={LayersIcon}
      >
        <Formik
          initialValues={countsData}
          onSubmit={(values) => updateSection("displayCounts", values)}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="flex-1 flex flex-col justify-between space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput
                  type="number"
                  min={1}
                  max={20}
                  name="portfolioSliderCount"
                  label="Portfolio Projects on Home"
                  hint="Recommended: 4 to 8 projects"
                  isRequired
                />
                <FormikInput
                  type="number"
                  min={1}
                  max={20}
                  name="testimonialsSliderCount"
                  label="Testimonials on Home"
                  hint="Recommended: 3 to 6 reviews"
                  isRequired
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput
                  type="number"
                  min={1}
                  max={12}
                  name="latestBlogsCount"
                  label="Latest Blogs on Home"
                  hint="Recommended: 3 articles"
                  isRequired
                />
                <FormikInput
                  type="number"
                  min={1}
                  max={10}
                  name="schemesCount"
                  label="Industries on Home"
                  hint="Recommended: 3 schemes"
                  isRequired
                />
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
                <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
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

export default DisplayCounts;
