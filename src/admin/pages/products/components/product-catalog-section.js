import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import CtaButtonField from "../../../components/cta-button-field";
import { RenderIcon } from "../../../components/icon-selector";
import { usePageProvider } from "../provider";
import {
  FileTextIcon,
  CheckIcon,
  DownloadIcon,
} from "@animateicons/react/lucide";

export default function ProductCatalogSection() {
  const {
    catalog,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateCatalog,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  return (
    <>
      <Accordion
        index={6}
        title="Product Detail Catalogs (2 Buttons)"
        subtitle="Right-sidebar 2-button brochure & catalog card displayed on every product detail page."
        icon={FileTextIcon}
        isOpen={openAccordion === "products-catalog"}
        onToggle={() => toggleAccordion("products-catalog")}
        onEdit={() => setActiveModal("catalog")}
        isActive={isSectionActive("products-catalog")}
        onStatusToggle={() =>
          toggleSectionStatus("products-catalog", "Product Catalogs")
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              {catalog?.badge && (
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                  {catalog.badge}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                <span>{catalog?.title_dark} </span>
                <span className="text-amber-600 dark:text-amber-400">
                  {catalog?.title_light}
                </span>
              </h3>
            </div>
          </div>

          {catalog?.desc && (
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-relaxed max-w-3xl">
              {catalog.desc}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#12163a] border border-slate-200/80 dark:border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-[#1b1969] text-white flex items-center justify-center shrink-0">
                <RenderIcon
                  name={catalog?.button1_icon || "DownloadIcon"}
                  size={15}
                />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Catalog Button 1
                </p>
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {catalog?.button1_text || "Not set"}
                </p>
                {catalog?.button1_link && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {catalog.button1_link}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#12163a] border border-slate-200/80 dark:border-slate-800">
              <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <RenderIcon
                  name={catalog?.button2_icon || "FileTextIcon"}
                  size={15}
                />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Catalog Button 2
                </p>
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {catalog?.button2_text || "Not set"}
                </p>
                {catalog?.button2_link && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {catalog.button2_link}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "catalog"}
        onClose={() => setActiveModal(null)}
        title="Edit Product Detail Catalogs"
        subtitle="Configure the 2-button catalog & brochure card displayed on the right side of product detail pages."
        icon={FileTextIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={catalog || {}}
          enableReinitialize
          onSubmit={(values) => updateCatalog(values)}
        >
          {() => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <FormikInput
                  name="badge"
                  label="Badge Tag"
                  placeholder="e.g. Product Catalogs"
                />
                <FormikInput
                  name="title_dark"
                  label="Title (Dark Accent)"
                  placeholder="e.g. Download"
                />
                <FormikInput
                  name="title_light"
                  label="Title (Highlight Accent)"
                  placeholder="e.g. Service Brochures"
                />
              </div>

              <FormikInput
                name="desc"
                label="Section Description"
                as="textarea"
                rows={2}
                placeholder="Short description for the catalog download card..."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CtaButtonField
                  label="Catalog Button 1 (Primary)"
                  buttonTextName="button1_text"
                  buttonTextPlaceholder="e.g. Company Profile"
                  buttonLinkName="button1_link"
                  buttonIconName="button1_icon"
                  icon={DownloadIcon}
                />

                <CtaButtonField
                  label="Catalog Button 2 (Secondary)"
                  buttonTextName="button2_text"
                  buttonTextPlaceholder="e.g. Service Catalog"
                  buttonLinkName="button2_link"
                  buttonIconName="button2_icon"
                  icon={FileTextIcon}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  leftIcon={<CheckIcon size={16} />}
                >
                  Save Changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
