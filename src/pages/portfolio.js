import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getPage } from "@/api/pages";
import { getPortfolios } from "@/api/portfolios";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const PortfolioGrid = dynamic(() => import("@/components/portfolio/portfolio-grid"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

export default function PortfolioPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };


  return (
    <>
      <Seo
        {...getSeoProps(data, {
          title: "Our Digital Portfolio & Case Studies | MABRIX Digital Connect",
          description: "Explore digital marketing campaigns, SEO growth programs, web platforms, and brand transformations delivered by MABRIX Digital Connect.",
        })}
      />

      <div className="overflow-x-clip w-full">
        {isSectionActive("portfolio-banner") && <PageBanner data={data?.banner} />}
        {isSectionActive("portfolio-grid") && <PortfolioGrid data={data?.portfolios} />}
        {isSectionActive("portfolio-faq") && <FaqSection data={data?.faq} />}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const [pageRes, listRes] = await Promise.all([getPage("portfolios"), getPortfolios()]);
    const page = pageRes?.data || null;
    if (page?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    const data = page
      ? { ...page, portfolios: { ...(page.portfolios || {}), cards: listRes?.data?.data || [] } }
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
