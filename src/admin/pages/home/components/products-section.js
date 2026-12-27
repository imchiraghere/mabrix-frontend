import React from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { PRODUCTS_SECTION } from "../helper";
import { ZapIcon, PencilIcon } from "@animateicons/react/lucide";

const ProductsSection = () => {
  const {
    productsSection,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const productList = Array.isArray(productsSection?.products)
    ? productsSection.products
    : Array.isArray(productsSection?.cards)
    ? productsSection.cards
    : [];
  const displayCount =
    Number(productsSection?.count) > 0 ? Number(productsSection.count) : 6;

  return (
    <>
      <Accordion
        index={8}
        title="Products & Services Section"
        subtitle="Dynamic product cards pulled from Products CMS according to display count."
        icon={ZapIcon}
        isOpen={openAccordion === PRODUCTS_SECTION}
        onToggle={() => toggleAccordion(PRODUCTS_SECTION)}
        onEdit={() => setActiveModal(PRODUCTS_SECTION)}
        isActive={isSectionActive(PRODUCTS_SECTION)}
        onStatusToggle={() =>
          toggleSectionStatus(PRODUCTS_SECTION, "Products Section")
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs text-slate-800 dark:text-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              tag_title={productsSection?.tag_title}
              title_dark={productsSection?.title_dark}
              title_light={productsSection?.title_light}
              desc={productsSection?.desc}
              align="left"
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                Displaying: {displayCount} products
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal(PRODUCTS_SECTION)}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Section
              </Button>
            </div>
          </div>

          {productList.length > 0 ? (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                displayCount >= 4 ? "lg:grid-cols-3" : "lg:grid-cols-3"
              } gap-4`}
            >
              {productList.slice(0, displayCount).map((item, idx) => {
                const imgKey = item.cardImage || item.image || item.img || item.bg_img;
                return (
                  <div
                    key={item.id || item.slug_url || idx}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <RenderImage
                        fileKey={imgKey}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2 z-10">
                        {item.category && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1b1969]/90 text-white backdrop-blur-md border border-white/20">
                            {item.category}
                          </span>
                        )}
                        {item.badge && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 ml-auto">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-3 flex flex-col flex-1 justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                          {item.shortDesc || item.desc}
                        </p>
                      </div>

                      {(item.capacityRange || item.warranty) && (
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                          {item.capacityRange && (
                            <span>
                              Cap: <strong className="text-amber-500 font-bold">{item.capacityRange}</strong>
                            </span>
                          )}
                          {item.warranty && <span>{item.warranty}</span>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/40">
              <ZapIcon size={24} className="mx-auto text-amber-500 mb-2 opacity-80" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                No products found in CMS
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Products published under Products page will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === PRODUCTS_SECTION}
        onClose={() => setActiveModal(null)}
        title="Edit Homepage Products Section"
        subtitle="Manage section heading copy and how many products appear on the homepage."
        icon={ZapIcon}
      >
        <Formik
          initialValues={productsSection}
          onSubmit={(values) =>
            updateSection("productsSection", {
              ...values,
              count: Number(values.count) || 6,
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
                  placeholder="e.g. Clean Energy Solutions"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormikInput
                    name="title_dark"
                    label="Title Dark (Prefix)"
                    placeholder="e.g. Comprehensive Solar"
                  />
                  <FormikInput
                    name="title_light"
                    label="Title Light (Amber Highlight)"
                    placeholder="e.g. Products & Systems"
                  />
                </div>

                <FormikInput
                  as="textarea"
                  rows={2}
                  name="desc"
                  label="Description Narrative"
                  placeholder="e.g. From residential on-grid systems to industrial open-access solar farms, discover Tier-1 solar engineering."
                />

                <FormikInput
                  type="number"
                  name="count"
                  label="Number of Products to Show on Homepage (e.g. 3, 5, or 6)"
                  placeholder="6"
                  min="1"
                  max="20"
                />

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 font-medium">
                  <strong>Automatic Sync:</strong> The homepage dynamically fetches published products from your Products CMS according to the count limit without loading unnecessary heavy details.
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

export default ProductsSection;

