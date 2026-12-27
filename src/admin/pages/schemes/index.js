import React from "react";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import SchemesBanner from "./components/schemes-banner";
import SchemesTrustStrip from "./components/schemes-trust-strip";
import SchemesGrid from "./components/schemes-grid";
import SchemeInquirySection from "./components/scheme-inquiry-section";
import SchemeEditorModal from "./components/scheme-editor-modal";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";
import { PlusIcon } from "@animateicons/react/lucide";

function SchemesPage() {
  const {
    rawSchemesPage,
    isLoading,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    updateSeo,
    handleOpenAddScheme,
  } = usePageProvider();

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up pb-10">
      <PageHeader
        title="Industries & Solutions CMS"
        description="Manage industry verticals, solution highlights, eligibility guidelines, and dedicated slug detail pages."
        rightActions={
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenAddScheme}
            leftIcon={<PlusIcon size={14} />}
          >
            Add Industry / Solution
          </Button>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={5} openIndex={1} bodyType="cards" bodyCount={6} />
      ) : (
        <div className="flex flex-col gap-4">
          <PageSeoAccordion
            index={1}
            pageTitle="Industries & Solutions"
            pagePath="/schemes"
            seoData={rawSchemesPage?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSeo(updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Industries SEO")}
            defaultTitle="Industries & Solutions | MABRIX Digital Connect"
            defaultDescription="Explore the industries we serve and specialized solutions delivered by MABRIX Digital Connect."
          />
          <SchemesBanner />
          <SchemesTrustStrip />
          <SchemesGrid />
          <SchemeInquirySection />
        </div>
      )}

      <SchemeEditorModal />
    </div>
  );
}

export default withHOC(PageProvider, SchemesPage);
