import React from "react";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";
import withHOC from "../../utils/with-hoc";
import { WEBSITE_URL } from "../../utils/constant";
import { PageProvider, usePageProvider } from "./provider";
import CareerBanner from "./components/career-banner";
import CareerCulture from "./components/career-culture";
import CareerLifeGallery from "./components/career-life-gallery";
import CareerOpenings from "./components/career-openings";
import CareerProcess from "./components/career-process";
import CareerApplyCta from "./components/career-apply-cta";
import CareerFaqs from "./components/career-faqs";

const CareerPage = () => {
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
        title="Careers Page CMS"
        description="Manage the Careers page banner, culture pillars, work environment gallery, open roles, hiring process, CV email CTA, and career FAQs."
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
              onClick={() => window.open(`${WEBSITE_URL}/career`, "_blank")}
            >
              View Live Career
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={8} openIndex={1} bodyType="cards" bodyCount={4} />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Careers"
            pagePath="/career"
            seoData={pageData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Career SEO")}
          />
          <CareerBanner />
          <CareerCulture />
          <CareerLifeGallery />
          <CareerOpenings />
          <CareerProcess />
          <CareerApplyCta />
          <CareerFaqs />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, CareerPage);
