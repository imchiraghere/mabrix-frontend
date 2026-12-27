import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { PORTFOLIO_SLIDER } from "../helper";
import { FolderOpenIcon, PencilIcon, ZapIcon, MapPinIcon } from "@animateicons/react/lucide";

const PortfolioSlider = () => {
  const {
    portfolioSlider,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const projectList = Array.isArray(portfolioSlider?.items)
    ? portfolioSlider.items
    : Array.isArray(portfolioSlider?.cards)
      ? portfolioSlider.cards
      : [];
  const displayCount =
    Number(portfolioSlider?.count) > 0 ? Number(portfolioSlider.count) : 8;

  return (
    <>
      <Accordion
        index={14}
        title="Landmark Portfolio Showcase"
        subtitle="Dynamic project installation cards pulled from Portfolio CMS according to display count."
        icon={FolderOpenIcon}
        isOpen={openAccordion === PORTFOLIO_SLIDER}
        onToggle={() => toggleAccordion(PORTFOLIO_SLIDER)}
        onEdit={() => setActiveModal(PORTFOLIO_SLIDER)}
        isActive={isSectionActive(PORTFOLIO_SLIDER)}
        onStatusToggle={() =>
          toggleSectionStatus(PORTFOLIO_SLIDER, "Portfolio Showcase")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={portfolioSlider?.tag_title}
              title_dark={portfolioSlider?.title_dark}
              title_light={portfolioSlider?.title_light}
              desc={portfolioSlider?.desc}
              align="left"
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Displaying: {displayCount} projects
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal(PORTFOLIO_SLIDER)}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Section
              </Button>
            </div>
          </div>

          {
            projectList.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {projectList.slice(0, displayCount).map((project, idx) => (
                  <div
                    key={project.id || idx}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col justify-between"
                  >
                    <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      {project.img || project.image ? (
                        <RenderImage
                          fileKey={project.img || project.image}
                          alt={project.name || project.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-slate-400">
                          Project #{idx + 1}
                        </div>
                      )}
                      {project.capacity && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-bold text-[10px] shadow-xs flex items-center gap-1">
                          <ZapIcon size={10} />
                          {project.capacity}
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {project.name || project.title}
                        </h4>
                        {project.location && (
                          <p className="text-[10px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                            <MapPinIcon size={10} className="shrink-0 text-slate-400" />
                            <span>{project.location}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/40">
                <FolderOpenIcon size={24} className="mx-auto text-amber-500 mb-2 opacity-80" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  No portfolio installations found in CMS
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Installations published under Portfolio page will appear here automatically.
                </p>
              </div>
            )
          }
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === PORTFOLIO_SLIDER}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Portfolio Section"
        subtitle="Manage section heading copy and how many project installation cards appear on the homepage."
        icon={FolderOpenIcon}
      >
        <Formik
          initialValues={portfolioSlider}
          onSubmit={(values) =>
            updateSection("portfolioSlider", {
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
                  placeholder="e.g. Landmark Solar Installations"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Title Dark (Prefix)"
                    placeholder="e.g. Proven Solar"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title Light (Amber Highlight)"
                    placeholder="e.g. Engineering Portfolio"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Narrative"
                  placeholder="e.g. Explore our track record of successful residential, institutional, and commercial solar projects."
                />

                <FormikInput
                  type="number"
                  name="count"
                  label="Number of Projects to Show on Homepage (e.g. 6 or 8)"
                  placeholder="8"
                  min="1"
                  max="30"
                />

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-medium">
                  <strong>Automatic Sync & Smooth Carousel:</strong> The homepage dynamically fetches verified installations from your Portfolio CMS according to the count limit. When multiple cards are present, the slider slides automatically.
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

export default PortfolioSlider;
