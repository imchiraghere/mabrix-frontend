import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { getContactPage } from "@/api/contact";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const ContactHighlights = dynamic(() => import("@/components/contact/contact-highlights"));
const ContactSection = dynamic(() => import("@/components/contact/contact-section"));
const ContactMap = dynamic(() => import("@/components/contact/contact-map"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));

export default function ContactUsPage({ data }) {
  const isSectionActive = (key, kebabKey) => {
    if (!data?.sectionStatus) return true;
    if (data.sectionStatus[key] !== undefined) return data.sectionStatus[key] !== false;
    if (kebabKey && data.sectionStatus[kebabKey] !== undefined) return data.sectionStatus[kebabKey] !== false;
    return true;
  };

  const showContactSection = isSectionActive("contactInfo", "contact-info") || isSectionActive("contactForm", "contact-form");

  return (
    <>
      <Seo {...getSeoProps(data)} />

      <div className="overflow-x-clip w-full">
        {isSectionActive("pageBanner", "page-banner") && (<PageBanner data={data?.pageBanner} />)}
        {isSectionActive("contactHighlights", "contact-highlights") && (<ContactHighlights data={data?.contactHighlights} />)}

        {showContactSection && (
          <ContactSection
            contactInfo={isSectionActive("contactInfo", "contact-info") ? data?.contactInfo : null}
            contactForm={isSectionActive("contactForm", "contact-form") ? data?.contactForm : null}
          />
        )}

        {isSectionActive("contactMap", "contact-map") && (<ContactMap data={data?.contactMap} />)}
        {isSectionActive("faqSection", "faq-section") && (<FaqSection data={data?.faqSection} />)}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const res = await getContactPage();
    const data = res?.data || null;
    if (data?.sectionStatus?.page === false) {
      return { notFound: true };
    }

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
