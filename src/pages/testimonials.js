import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getPage } from "@/api/pages";
import { getTestimonials } from "@/api/testimonials";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const TestimonialsGrid = dynamic(() => import("@/components/testimonials/testimonials-grid"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

const isLegacyAsset = (val) => typeof val === "string" && val.startsWith("/assets/");

const normalizeBanner = (banner) => {
  if (!banner) return banner;
  const media =
    banner.bgImage && (!banner.bg_img || (isLegacyAsset(banner.bg_img) && !isLegacyAsset(banner.bgImage)))
      ? banner.bgImage
      : banner.bg_img || banner.bgImage || "";
  return { ...banner, bg_img: media, bgImage: media };
};

export default function TestimonialsPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };


  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {isSectionActive("testimonials-banner") && <PageBanner data={normalizeBanner(data?.banner)} />}
        {isSectionActive("testimonials-grid") && <TestimonialsGrid data={data?.testimonials} />}
        {isSectionActive("testimonials-faq") && <FaqSection data={data?.faq} />}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const [pageRes, listRes] = await Promise.all([getPage("testimonials"), getTestimonials()]);
    const page = pageRes?.data || null;
    if (page?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    const data = page
      ? { ...page, testimonials: { ...(page.testimonials || {}), items: listRes?.data?.data || [] } }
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
