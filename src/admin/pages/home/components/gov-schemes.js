import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { GOV_SCHEMES } from "../helper";
import { LandmarkIcon, PencilIcon, CircleCheckIcon } from "@animateicons/react/lucide";

const GovSchemeCards = () => {
  const {
    govSchemes,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const schemeList = Array.isArray(govSchemes?.schemes) ? govSchemes.schemes : [];
  const displayCount = Number(govSchemes?.count) > 0 ? Number(govSchemes.count) : 3;

  return (
    <>
      <Accordion
        index={11}
        title="Industries & Solutions Section"
        subtitle="Dynamic scheme cards pulled from Schemes CMS according to display count."
        icon={LandmarkIcon}
        isOpen={openAccordion === GOV_SCHEMES}
        onToggle={() => toggleAccordion(GOV_SCHEMES)}
        onEdit={() => setActiveModal(GOV_SCHEMES)}
        isActive={isSectionActive(GOV_SCHEMES)}
        onStatusToggle={() =>
          toggleSectionStatus(GOV_SCHEMES, "Government Schemes")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={govSchemes?.tag_title}
              title_dark={govSchemes?.title_dark}
              title_light={govSchemes?.title_light}
              desc={govSchemes?.desc}
              align="left"
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Displaying: {displayCount} schemes
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal(GOV_SCHEMES)}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Section
              </Button>
            </div>
          </div>

          {schemeList.length > 0 ? (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${displayCount >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                } gap-4`}
            >
              {schemeList.slice(0, displayCount).map((item, idx) => {
                const imgKey = item.cardImage || item.bg_img || item.image;
                const badge = item.category || item.badge || item.tag_title;
                return (
                  <div
                    key={item.id || item.slug_url || idx}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col justify-between"
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <RenderImage
                        fileKey={imgKey}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      {badge && (
                        <div className="absolute top-2 left-2 z-10">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-amber-300 border border-white/10">
                            {badge}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 flex flex-col flex-1 justify-between gap-2">
                      <div>
                        {item.subsidyHighlight && (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 mb-1.5">
                            {item.subsidyHighlight}
                          </div>
                        )}
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                          {item.shortDesc || item.desc}
                        </p>
                      </div>

                      {item.targetAudience && (
                        <div className="rounded-lg px-2 py-1 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/40 flex items-center gap-1.5 text-[10px] text-slate-700 dark:text-slate-300 font-semibold truncate">
                          <CircleCheckIcon size={12} className="text-amber-500 shrink-0" />
                          <span className="truncate">Eligibility: {item.targetAudience}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/40">
              <LandmarkIcon size={24} className="mx-auto text-amber-500 mb-2 opacity-80" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                No published schemes found in CMS
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Schemes added and published under Government Schemes page will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === GOV_SCHEMES}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Schemes Section"
        subtitle="Manage section heading copy and how many scheme cards appear on the homepage."
        icon={LandmarkIcon}
      >
        <Formik
          initialValues={govSchemes}
          onSubmit={(values) =>
            updateSection("govSchemes", {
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
                  placeholder="e.g. Government Solar Initiatives"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Title Dark (Prefix)"
                    placeholder="e.g. Government Solar"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title Light (Amber Highlight)"
                    placeholder="e.g. Schemes & Subsidies"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Narrative"
                  placeholder="e.g. Switch to clean solar power with direct government subsidies, bank loan support, and assured net metering."
                />

                <FormikInput
                  type="number"
                  name="count"
                  label="Number of Schemes to Show on Homepage (e.g. 3 or 4)"
                  placeholder="3"
                  min="1"
                  max="12"
                />

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-medium">
                  <strong>Automatic Sync:</strong> The homepage dynamically fetches government schemes from your Schemes CMS according to the count limit without loading unnecessary heavy details.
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
          )
          }
        </Formik>
      </Modal>
    </>
  );
};

export default GovSchemeCards;
