import React from "react";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";

import TestimonialsBanner from "./components/testimonials-banner";
import TestimonialsGrid from "./components/testimonials-grid";
import TestimonialsFaq from "./components/testimonials-faq";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const TestimonialsPage = () => {
  const {
    testimonialsData,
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
        title="Client Testimonials & Reviews CMS"
        description="Manage the verified client reviews, ratings, photographs, and testimonials displayed in the public website testimonials gallery."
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
              onClick={() => window.open(`${WEBSITE_URL}/testimonials`, "_blank")}
            >
              View Live Testimonials
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={4} openIndex={1} bodyType="cards" bodyCount={6} />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Testimonials"
            pagePath="/testimonials"
            seoData={testimonialsData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Testimonials SEO")}
            defaultTitle="Testimonials & Installations | Raysteeds Energy Private Limited"
            defaultDescription="Browse 500+ verified solar rooftop, commercial, and industrial installation projects delivered by Raysteeds Energy across Uttarakhand, Dehradun, and North India."
          />
          <TestimonialsBanner />
          <TestimonialsGrid />
          <TestimonialsFaq />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, TestimonialsPage);
