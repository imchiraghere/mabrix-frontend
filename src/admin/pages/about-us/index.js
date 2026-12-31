import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { ExternalLinkIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";

import AboutBanner from "./components/about-banner";
import AboutOverview from "./components/about-overview";
import AboutStats from "./components/about-stats";
import AboutStory from "./components/about-story";
import AboutVisionMission from "./components/about-vision-mission";
import AboutLeadership from "./components/about-leadership";
import AboutTeamMember from "./components/about-team-member";
import AboutAwards from "./components/about-awards";
import AboutAdvantages from "./components/about-advantages";
import AboutFaq from "./components/about-faq";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";
import SortableSectionList from "../../components/sortable-section-list";

const PageAboutUs = () => {
  const {
    aboutData,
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
    "about-banner": <AboutBanner />,
    "about-overview": <AboutOverview />,
    "about-stats": <AboutStats />,
    "about-story": <AboutStory />,
    "about-vision-mission": <AboutVisionMission />,
    "about-leadership": <AboutLeadership />,
    "about-team-member": <AboutTeamMember />,
    "about-awards": <AboutAwards />,
    "about-advantages": <AboutAdvantages />,
    "about-faq": <AboutFaq />,
  };

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      <PageHeader
        title="About Us Page Accordion CMS"
        description="Inspect exact live visual previews of company lore, legal CIN registration, milestone counters, executive leadership, awards, and advantages."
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
              onClick={() => window.open(`${WEBSITE_URL}/about-us`, "_blank")}
            >
              View About Page
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={6} openIndex={1} bodyType="banner" />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="About Us"
            pagePath="/about-us"
            seoData={aboutData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "About Us SEO")}
            defaultTitle="About Us | MABRIX Digital Connect"
            defaultDescription="Learn about MABRIX Digital Connect, our mission, vision, leadership, and ISO-certified EPC delivery excellence in clean solar solutions across India."
          />
          <SortableSectionList
            order={sectionOrder}
            sections={sectionsMap}
            onMove={moveSection}
            onReorder={reorderSections}
            startIndex={2}
            disabled={isSaving}
          />
        </div>
      )}
    </div>
  );
};

export default withHOC(PageProvider, PageAboutUs);
