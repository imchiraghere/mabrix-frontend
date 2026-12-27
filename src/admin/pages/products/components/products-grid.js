import { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import SectionHeading from "../../../components/section-heading";
import ReorderModal from "../../../components/reorder-modal";
import { usePageProvider } from "../provider";
import { WEBSITE_URL } from "../../../utils/constant";
import {
  LayersIcon,
  PlusIcon,
  PencilIcon,
  Trash2Icon,
  ExternalLinkIcon,
  CheckIcon,
  HashIcon,
} from "@animateicons/react/lucide";

export default function ProductsGrid() {
  const {
    productsSection,
    products,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSectionHeader,
    handleOpenAddProduct,
    handleOpenEditProduct,
    handleDeleteProduct,
    handleUpdateProductSequences,
    isSaving,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);

  return (
    <>
      <Accordion
        index={4}
        title="Products Catalog & Slug Detail Pages"
        subtitle={`Manage all ${products?.length || 0} products & services, specifications, and dynamic slug detail pages.`}
        icon={LayersIcon}
        isOpen={openAccordion === "products-grid"}
        onToggle={() => toggleAccordion("products-grid")}
        onEdit={() => setActiveModal("products-section")}
        isActive={isSectionActive("products-grid")}
        onStatusToggle={() =>
          toggleSectionStatus("products-grid", "Products Catalog")
        }
        extraActions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5 font-bold"
              onClick={(e) => {
                e.stopPropagation();
                setIsSequenceModalOpen(true);
              }}
              leftIcon={<HashIcon size={13} />}
              title="Update card sequence order for all products"
            >
              Update Sequence
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5 font-bold"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenAddProduct();
              }}
              leftIcon={<PlusIcon size={13} />}
            >
              Add Product / Service
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          {/* Section Heading Preview */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200/90 dark:border-slate-800">
            <SectionHeading
              align="left"
              tag_title={productsSection?.tag_title}
              title_dark={productsSection?.title_dark}
              title_light={productsSection?.title_light}
              desc={productsSection?.desc}
            />
            <Button
              variant="outline"
              size="xs"
              className="font-bold"
              leftIcon={<PencilIcon size={12} />}
              onClick={() => setActiveModal("products-section")}
            >
              Edit Section Header
            </Button>
          </div>

          {/* Products Cards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {products.map((product, idx) => {
              const productId = product.id || product.slug_url;
              const meta = [
                product.capacityRange && `Capacity: ${product.capacityRange}`,
                product.warranty,
              ]
                .filter(Boolean)
                .join(" • ");

              return (
                <div
                  key={productId}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0c102c] overflow-hidden hover:border-amber-500/50 transition"
                >
                  {/* Card Image with sequence and badge pills */}
                  <div className="relative aspect-[20/10] bg-slate-100 dark:bg-slate-900">
                    <RenderImage
                      fileKey={
                        product.cardImage ||
                        product.bannerImage ||
                        product.bg_img ||
                        product.bgImage ||
                        product.image
                      }
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute top-2 left-2 z-10 text-[11px] font-black px-2 py-0.5 rounded-md bg-amber-400 text-slate-950"
                      title="Card sequence position"
                    >
                      #{idx + 1}
                    </span>
                    {product.badge && (
                      <span className="absolute top-2 right-2 z-10 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-3 space-y-1">
                    <h4
                      className="text-xs font-semibold text-slate-900 dark:text-white truncate"
                      title={product.title}
                    >
                      {product.title}
                    </h4>
                    {meta && (
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate">
                        {meta}
                      </p>
                    )}

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <Button
                        variant="primary"
                        size="xs"
                        className="flex-1 !text-xs !py-1.5"
                        onClick={() => handleOpenEditProduct(product)}
                        leftIcon={<PencilIcon size={12} />}
                      >
                        Edit
                      </Button>
                      <a
                        href={`${WEBSITE_URL}/products/${product.slug_url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                        title="View live page"
                        aria-label="View live page"
                      >
                        <ExternalLinkIcon size={13} />
                      </a>
                      <Button
                        variant="ghost"
                        size="xs"
                        className="!px-2 !py-1.5 !text-red-700 dark:!text-red-400 hover:!bg-red-50 dark:hover:!bg-red-950/30"
                        onClick={() => handleDeleteProduct(productId)}
                        title="Delete Solution"
                      >
                        <Trash2Icon size={13} />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
              No products or services found in database catalog.
            </div>
          )}
        </div>
      </Accordion>

      {/* Update Sequence Modal - Drag and drop to reorder all product cards */}
      <ReorderModal
        isOpen={isSequenceModalOpen}
        onClose={() => setIsSequenceModalOpen(false)}
        title="Update Product Cards Sequence"
        isSaving={isSaving}
        items={products.map((p) => ({
          id: p.id,
          title: p.title,
          subtitle: p.category || (p.slug_url ? `/products/${p.slug_url}` : ""),
          image: p.cardImage,
        }))}
        onSave={async (ordered) => handleUpdateProductSequences(ordered)}
      />

      {/* Edit Section Header Modal */}
      <Modal
        isOpen={activeModal === "products-section"}
        onClose={() => setActiveModal(null)}
        title="Edit Products Catalog Section Header"
        subtitle="Configure the header tag, dual-accent title, and intro text above the products grid."
        icon={LayersIcon}
        maxWidth="max-w-2xl"
      >
        <Formik
          initialValues={productsSection || {}}
          enableReinitialize
          onSubmit={(values) => updateSectionHeader(values)}
        >
          {() => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Header Tag Title"
                placeholder="e.g. Our products & services"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Title (Dark Accent)"
                  placeholder="e.g. Growth solutions for"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Title (Highlight Accent)"
                  placeholder="e.g. every kind of site"
                  required
                />
              </div>

              <FormikInput
                name="desc"
                label="Section Description"
                type="textarea"
                rows={3}
                placeholder="Introductory text describing your products & services..."
                required
              />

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
                  Save Section Header
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
