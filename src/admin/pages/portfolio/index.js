import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";

import PortfolioBanner from "./components/portfolio-banner";
import PortfolioGrid from "./components/portfolio-grid";
import PortfolioFaq from "./components/portfolio-faq";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const PortfolioPage = () => {
  const {
    portfolioData,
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
        title="Solar Portfolio & Project Showcase CMS"
        description="Manage the landmark rooftop, commercial shed, and ground-mount solar installations displayed in the public website portfolio gallery."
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
              onClick={() => window.open(`${WEBSITE_URL}/portfolio`, "_blank")}
            >
              View Live Portfolio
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
            pageTitle="Portfolio"
            pagePath="/portfolio"
            seoData={portfolioData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Portfolio SEO")}
            defaultTitle="Our Solar Portfolio & Installations | MABRIX Digital Connect"
            defaultDescription="Explore 500+ verified rooftop solar, commercial shed, and industrial solar projects executed with turnkey engineering excellence by MABRIX Digital Connect across Uttarakhand and North India."
          />
          <PortfolioBanner />
          <PortfolioGrid />
          <PortfolioFaq />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, PortfolioPage);
