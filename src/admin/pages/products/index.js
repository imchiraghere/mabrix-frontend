import React from "react";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import ProductsBanner from "./components/products-banner";
import ProductsTrustStrip from "./components/products-trust-strip";
import ProductsGrid from "./components/products-grid";
import ProductInquirySection from "./components/product-inquiry-section";
import ProductCatalogSection from "./components/product-catalog-section";
import ProductEditorModal from "./components/product-editor-modal";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";
import PageLabelsAccordion from "../../components/page-labels";
import { PAGE_LABEL_FIELDS } from "../../utils/page-labels-config";
import { PlusIcon } from "@animateicons/react/lucide";

function ProductsPage() {
  const {
    rawProductsPage,
    isLoading,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    updateSeo,
    handleOpenAddProduct,
  } = usePageProvider();

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up pb-10">
      <PageHeader
        title="Products & Services CMS"
        description="Manage products & services catalog, key specifications, and dedicated slug detail pages."
        rightActions={
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenAddProduct}
            leftIcon={<PlusIcon size={14} />}
          >
            Add Product / Service
          </Button>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={5} openIndex={1} bodyType="cards" bodyCount={6} />
      ) : (
        <div className="flex flex-col gap-4">
          <PageSeoAccordion
            index={1}
            pageTitle="Products & Services"
            pagePath="/products"
            seoData={rawProductsPage?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSeo(updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Products & Services SEO")}
            defaultTitle="Products & Services | MABRIX Digital Connect"
            defaultDescription="Explore our complete catalog of products, digital services, and tailored solutions engineered by MABRIX Digital Connect."
          />
          <ProductsBanner />
          <ProductsTrustStrip />
          <ProductsGrid />
          <ProductInquirySection />
          <ProductCatalogSection />
          <PageLabelsAccordion
            pageKey="products"
            index={7}
            title="Product Card & Detail Page Labels, Buttons & Icons"
            subtitle="Texts, section headings and icons used on product cards and on every product detail (slug) page."
            fields={PAGE_LABEL_FIELDS.products}
          />
        </div>
      )}

      <ProductEditorModal />
    </div>
  );
}

export default withHOC(PageProvider, ProductsPage);
