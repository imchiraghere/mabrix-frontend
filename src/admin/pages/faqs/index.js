import React from "react";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";
import FaqsBanner from "./components/faqs-banner";
import FaqsList from "./components/faqs-list";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const FaqsPage = () => {
  const {
    pageData,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    isLoading,
    isSaving,
  } = usePageProvider();

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      <PageHeader
        title="FAQs Page CMS"
        description="Manage the FAQs page banner (image or video) and solar knowledge base questions & answers."
        rightActions={
          <div className="flex items-center gap-2">
            {isSaving && (
              <span className="text-xs font-semibold text-amber-500 animate-pulse mr-2">
                Saving to database...
              </span>
            )}
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ExternalLinkIcon size={14} />}
              onClick={() => window.open(`${WEBSITE_URL}/faqs`, "_blank")}
            >
              View Live FAQs
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={3} openIndex={1} bodyType="cards" bodyCount={4} />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="FAQs"
            pagePath="/faqs"
            seoData={pageData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "FAQs SEO")}
            defaultTitle="FAQs | Raysteeds Energy Private Limited"
            defaultDescription="Find answers to frequently asked questions about rooftop solar systems, PM Surya Ghar subsidies, net metering, and warranties."
          />
          <FaqsBanner />
          <FaqsList />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, FaqsPage);
