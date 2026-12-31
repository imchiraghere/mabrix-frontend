
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";
import HeroBanner from "./components/hero-banner";
import ServicesMarquee from "./components/services-marquee";
import ToolsOrbitAdminSection from "./components/tools-orbit-section";
import AboutSection from "./components/about-section";
import EnergyAsAServiceSection from "./components/energy-as-a-service";
import EnvironmentImpactSection from "./components/environment-impact";
import ProductOption from "./components/product-option";
import ProductsSection from "./components/products-section";
import WhyChooseUsSection from "./components/why-choose-us";
import TrustBadgesBar from "./components/trust-badges-bar";
import GovSchemeCards from "./components/gov-schemes";
import SolarCalculator from "./components/solar-calculator";
import SolarJourneySection from "./components/solar-journey-section";
import PortfolioSlider from "./components/portfolio-slider";
import TestimonialsSlider from "./components/testimonials-slider";
import LatestBlogsSection from "./components/latest-blogs-section";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";
import SortableSectionList from "../../components/sortable-section-list";
import {
  HERO_BANNER,
  SERVICES_MARQUEE,
  TOOLS_ORBIT,
  ABOUT_SECTION,
  ENERGY_AS_A_SERVICE,
  ENVIRONMENT_IMPACT,
  PRODUCT_OPTION,
  PRODUCTS_SECTION,
  WHY_CHOOSE_US,
  TRUST_BADGES,
  GOV_SCHEMES,
  SOLAR_CALCULATOR,
  SOLAR_JOURNEY,
  PORTFOLIO_SLIDER,
  TESTIMONIALS_SLIDER,
  LATEST_BLOGS,
} from "./helper";

const PageHome = () => {
  const {
    homeData,
    openAccordion,
    toggleAccordion,
    sectionOrder,
    moveSection,
    reorderSections,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    isLoading,
    isSaving,
  } = usePageProvider();

  const sectionsMap = {
    [HERO_BANNER]: <HeroBanner />,
    [SERVICES_MARQUEE]: <ServicesMarquee />,
    [TOOLS_ORBIT]: <ToolsOrbitAdminSection />,
    [ABOUT_SECTION]: <AboutSection />,
    [ENERGY_AS_A_SERVICE]: <EnergyAsAServiceSection />,
    [ENVIRONMENT_IMPACT]: <EnvironmentImpactSection />,
    [PRODUCT_OPTION]: <ProductOption />,
    [PRODUCTS_SECTION]: <ProductsSection />,
    [WHY_CHOOSE_US]: <WhyChooseUsSection />,
    [TRUST_BADGES]: <TrustBadgesBar />,
    [GOV_SCHEMES]: <GovSchemeCards />,
    [SOLAR_CALCULATOR]: <SolarCalculator />,
    [SOLAR_JOURNEY]: <SolarJourneySection />,
    [PORTFOLIO_SLIDER]: <PortfolioSlider />,
    [TESTIMONIALS_SLIDER]: <TestimonialsSlider />,
    [LATEST_BLOGS]: <LatestBlogsSection />,
  };

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      <PageHeader
        title="Homepage Accordion Sections CMS"
        description="Live miniature previews for each homepage section. Click 'Edit Section' to modify content via Formik with instant real-time sync with MongoDB."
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
              onClick={() => window.open(WEBSITE_URL, "_blank")}
            >
              View Live Website
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={8} openIndex={1} bodyType="banner" />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Homepage"
            pagePath="/"
            seoData={homeData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Homepage SEO")}
            defaultTitle="MABRIX Digital Connect | Clean Solar Power Solutions"
            defaultDescription="We design, build and commission rooftop, ground-mount, hybrid and open access solar plants. Govt-approved Solar EPC company in Dehradun."
          />
          <SortableSectionList
            order={sectionOrder}
            sections={sectionsMap}
            onMove={moveSection}
            onReorder={reorderSections}
            startIndex={2}
            disabled={isSaving}
          />
          {/* <FaqSection /> */}
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, PageHome);
