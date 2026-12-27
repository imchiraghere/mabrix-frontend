import React from "react";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";

import ContactBanner from "./components/contact-banner";
import ContactHighlights from "./components/contact-highlights";
import ContactInfo from "./components/contact-info";
import ContactForm from "./components/contact-form";
import ContactMap from "./components/contact-map";
import ContactFaq from "./components/contact-faq";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const PageContactUs = () => {
  const {
    contactData,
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
        title="Contact Us Page CMS"
        description="Manage the contact page banner, trust pillars, corporate directory, custom inquiry form builder, Google Map embed, and solar consultation FAQs."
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
              onClick={() => window.open(`${WEBSITE_URL}/contact-us`, "_blank")}
            >
              View Live Contact Page
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={5} openIndex={1} bodyType="banner" />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Contact Us"
            pagePath="/contact-us"
            seoData={contactData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Contact Us SEO")}
            defaultTitle="Contact Us | Solar Solutions & Subsidies | Raysteeds Energy"
            defaultDescription="Connect with Raysteeds Energy Private Limited in Dehradun, Uttarakhand. Call +91-7830777735 or visit our corporate office at Indira Nagar, Vasant Vihar for rooftop solar installations and subsidies."
          />
          <ContactBanner />
          <ContactHighlights />
          <ContactInfo />
          <ContactForm />
          <ContactMap />
          <ContactFaq />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, PageContactUs);
