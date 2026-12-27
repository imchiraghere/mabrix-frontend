import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import {
  ExternalLinkIcon,
  CameraIcon,
  VideoIcon,
} from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { WEBSITE_URL } from "../../utils/constant";

import MomentsBanner from "./components/moments-banner";
import MomentsPhotos from "./components/moments-photos";
import MomentsVideos from "./components/moments-videos";
import MomentsModal from "./components/moments-modal";
import MomentsHeaderModal from "./components/moments-header-modal";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const MomentsPage = () => {
  const {
    pageData,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    updateSection,
    isLoading,
    handleOpenAddPhoto,
    handleOpenAddVideo,
  } = usePageProvider();

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      <PageHeader
        title="Capturing Moments & Behind-The-Scenes CMS"
        description="Organize real-time ground installation photos, team culture moments, and short project video reels displayed on the Capturing Moments page."
        rightActions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ExternalLinkIcon size={14} />}
              onClick={() => window.open(`${WEBSITE_URL}/capturing-moments`, "_blank")}
            >
              View Live Gallery
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<CameraIcon size={14} />}
              onClick={handleOpenAddPhoto}
            >
              Add Photo
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<VideoIcon size={14} />}
              onClick={handleOpenAddVideo}
            >
              Add Video
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={4} openIndex={1} bodyType="cards" bodyCount={5} />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Capturing Moments"
            pagePath="/capturing-moments"
            seoData={pageData?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSection("seo", updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Moments SEO")}
            defaultTitle="Capturing Moments & Behind The Scenes | MABRIX Digital Connect"
            defaultDescription="Experience the journey of MABRIX Digital Connect through our cherished moments, on-site solar installations, team culture, and milestones driving clean energy across India."
          />
          <MomentsBanner />
          <MomentsPhotos />
          <MomentsVideos />
        </div>
      )}

      <MomentsModal />
      <MomentsHeaderModal />
    </div>
  );
};

export default withHOC(PageProvider, MomentsPage);
