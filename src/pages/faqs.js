import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getPage } from "@/api/pages";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

export default function FaqsPage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {isSectionActive("faqs-banner") && <PageBanner data={data?.banner} />}
        {isSectionActive("faqs-section") && <FaqSection data={data?.faqs} />}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const res = await getPage("faqs");
    const page = res?.data || null;
    if (page?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    return {
      props: {
        data: page,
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
