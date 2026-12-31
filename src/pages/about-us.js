
import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getAboutPage } from "@/api/about";
import { resolveSectionOrder } from "@/utils/section-order";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const AboutOverview = dynamic(() => import("@/components/about/about-overview"));
const AboutStats = dynamic(() => import("@/components/about/about-stats"));
const AboutLogoStory = dynamic(() => import("@/components/about/about-logo-story"));
const AboutMissionVision = dynamic(() => import("@/components/about/about-mission-vision"));
const AboutLeadership = dynamic(() => import("@/components/about/about-leadership"));
const TeamMember = dynamic(() => import("@/components/about/team-member"));
const AboutAwards = dynamic(() => import("@/components/about/about-awards"));
const AboutDifferentiators = dynamic(() => import("@/components/about/about-differentiators"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

const DEFAULT_ABOUT_SECTION_ORDER = [
  "about-banner",
  "about-overview",
  "about-stats",
  "about-story",
  "about-vision-mission",
  "about-leadership",
  "about-team-member",
  "about-awards",
  "about-advantages",
  "about-faq",
];

export default function AboutUsPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };

  const sectionOrder = resolveSectionOrder(
    data?.sectionOrder,
    DEFAULT_ABOUT_SECTION_ORDER
  );

  const sectionMap = {
    "about-banner": <PageBanner data={data?.banner} />,
    "about-overview": <AboutOverview data={data?.overview} />,
    "about-stats": <AboutStats stats={data?.stats || []} />,
    "about-story": <AboutLogoStory data={data?.story} />,
    "about-vision-mission": <AboutMissionVision data={data?.vision_mission} />,
    "about-leadership": <AboutLeadership data={data?.leadership} />,
    "about-team-member": <TeamMember data={data?.team_member} />,
    "about-awards": <AboutAwards data={data?.awards} />,
    "about-advantages": <AboutDifferentiators data={data?.advantages} />,
    "about-faq": <FaqSection data={data?.faq} />,
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {sectionOrder.map((key) =>
          isSectionActive(key) && sectionMap[key] ? (
            <div key={key}>{sectionMap[key]}</div>
          ) : null
        )}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  let data = null;

  try {
    const res = await getAboutPage();
    data = res?.data || null;
    if (data?.sectionStatus?.page === false) {
      return { notFound: true };
    }
  } catch {
    // Silently fall back to default empty data
  }

  return {
    props: {
      data,
    },
  };
}
