
import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getAboutPage } from "@/api/about";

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

export default function AboutUsPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {isSectionActive("about-banner") && <PageBanner data={data?.banner} />}
        {isSectionActive("about-overview") && <AboutOverview data={data?.overview} />}
        {isSectionActive("about-stats") && <AboutStats stats={data?.stats || []} />}
        {isSectionActive("about-story") && <AboutLogoStory data={data?.story} />}
        {isSectionActive("about-vision-mission") && <AboutMissionVision data={data?.vision_mission} />}
        {isSectionActive("about-leadership") && <AboutLeadership data={data?.leadership} />}
        {isSectionActive("about-team-member") && (
          <TeamMember data={data?.team_member} />
        )}
        {isSectionActive("about-awards") && <AboutAwards data={data?.awards} />}
        {isSectionActive("about-advantages") && <AboutDifferentiators data={data?.advantages} />}
        {isSectionActive("about-faq") && <FaqSection data={data?.faq} />}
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
