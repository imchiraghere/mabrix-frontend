import { useState } from "react";
import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getPage } from "@/api/pages";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const CareerCulture = dynamic(() => import("@/components/career/career-culture"));
const CareerLifeGallery = dynamic(() => import("@/components/career/career-life-gallery"));
const CareerOpenings = dynamic(() => import("@/components/career/career-openings"));
const CareerProcess = dynamic(() => import("@/components/career/career-process"));
const CareerApplyCta = dynamic(() => import("@/components/career/career-apply-cta"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

  export default function CareerPage({ data }) {
    const [selectedRole, setSelectedRole] = useState("");

    const isSectionActive = (key) => {
      if (!data?.sectionStatus) return true;
      return data.sectionStatus[key] !== false;
    };

    const handleApplyRole = (roleTitle) => {
      setSelectedRole(roleTitle);
      document.getElementById("career-apply")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
      <>
        <Seo {...getSeoProps(data)} />

        <div className="overflow-x-clip w-full">
          {isSectionActive("career-banner") && <PageBanner data={data?.banner} />}
          {isSectionActive("career-culture") && <CareerCulture data={data?.culture} />}
          {isSectionActive("career-life-gallery") && <CareerLifeGallery data={data?.life_gallery} />}
          {isSectionActive("career-openings") && (
            <CareerOpenings data={data?.openings} onApplyRole={handleApplyRole} />
          )}
          {isSectionActive("career-process") && <CareerProcess data={data?.hiring_process} />}
          {isSectionActive("career-apply-cta") && (
            <CareerApplyCta
              data={data?.apply_cta}
              selectedRole={selectedRole}
              onClearRole={() => setSelectedRole("")}
            />
          )}
          {isSectionActive("career-faqs") && <FaqSection data={data?.faqs} />}
        </div>
      </>
    );
  }

  export async function getServerSideProps() {
    try {
      const res = await getPage("career");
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
