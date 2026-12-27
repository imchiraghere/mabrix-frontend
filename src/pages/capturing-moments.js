import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getPage } from "@/api/pages";
import { getMoments } from "@/api/capturing-moments";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const MomentsGrid = dynamic(() => import("@/components/capturing-moments/moments-grid"));

export default function CapturingMomentsPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {isSectionActive("moments-banner") && <PageBanner data={data?.banner} />}
        {isSectionActive("moments-grid") && <MomentsGrid data={data?.moments} />}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const [pageRes, photosRes, videosRes] = await Promise.all([
      getPage("capturing_moments"),
      getMoments({ media_type: "photo" }),
      getMoments({ media_type: "video" }),
    ]);
    const page = pageRes?.data || null;
    if (page?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    const data = page
      ? {
        ...page,
        moments: {
          ...(page.moments || {}),
          photos: photosRes?.data?.data || [],
          videos: videosRes?.data?.data || [],
        },
      }
      : null;

    return {
      props: {
        data,
      },
    };
  } catch {
    return {
      props: {
        data: null,
      },
    };
  }
}
