import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { buildSchemeSchema } from "@/utils/schema";
import { useSettings } from "@/utils/settings-context";
import { getSeoProps } from "@/utils/seo";
import { tpl } from "@/utils/labels";
import { PAGES_SLUG } from "@/utils/const";
import { getScheme } from "@/api/schemes";

const StructuredData = dynamic(() => import("@/components/global/structured-data"));
const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const SchemeOverview = dynamic(() => import("@/components/schemes/scheme-overview"));
const SchemeEligibility = dynamic(() => import("@/components/schemes/scheme-eligibility"));
const SchemeDocuments = dynamic(() => import("@/components/schemes/scheme-documents"));
const SchemeProcess = dynamic(() => import("@/components/schemes/scheme-process"));
const SchemeBenefits = dynamic(() => import("@/components/schemes/scheme-benefits"));
const SchemeHighlights = dynamic(() => import("@/components/schemes/scheme-highlights"));
const FaqSection = dynamic(() => import("@/components/global/faq-section"));
const SchemeInquiry = dynamic(() => import("@/components/schemes/scheme-inquiry"));

export default function SchemeDetailPage({ scheme, inquiry = null, otherSchemes = [] }) {
  const settings = useSettings();

  if (!scheme) return null;

  const pagePath = `${PAGES_SLUG.SCHEMES}/${scheme?.slug_url}`;

  return (
    <>
      <Seo {...getSeoProps(scheme, { title: `${scheme?.title} | MABRIX Digital Connect` })} />
      <StructuredData
        id="scheme-schema"
        data={buildSchemeSchema({ scheme, pagePath, settings })}
      />

      <PageBanner
        data={{
          ...scheme,
          breadcrumb: [
            { label: scheme?.breadcrumb_root || "Schemes", link: PAGES_SLUG.SCHEMES },
            { label: scheme?.title },
          ],
        }}
      />

      {scheme?.overview && (
        <SchemeOverview
          overview={scheme?.overview}
          subsidyHighlight={scheme?.subsidyHighlight}
        />
      )}

      {scheme?.eligibility && <SchemeEligibility eligibility={scheme?.eligibility} />}
      {scheme?.documents && <SchemeDocuments documents={scheme?.documents} />}
      {scheme?.process && <SchemeProcess process={scheme?.process} />}
      {scheme?.benefits && <SchemeBenefits benefits={scheme?.benefits} />}
      {scheme?.components && <SchemeHighlights highlights={scheme?.components} />}

      {scheme?.faqs?.length > 0 && (
        <FaqSection
          data={{
            tag_title: scheme?.faq?.tag_title,
            title_dark: scheme?.faq?.title_dark,
            title_light: scheme?.faq?.title_light,
            desc: tpl(scheme?.faq?.desc, { title: scheme?.title }),
            items: scheme?.faqs,
          }}
        />
      )}

      <SchemeInquiry
        key={scheme?.slug_url}
        selectedSchemeTitle={scheme?.title}
        schemeSlug={scheme?.slug_url}
        schemeOptions={[
          { title: scheme?.title, slug_url: scheme?.slug_url },
          ...otherSchemes.map((s) => ({ title: s?.title, slug_url: s?.slug_url })),
        ]}
        inquiryData={inquiry}
      />
    </>
  );
}

export async function getServerSideProps({ params }) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const rawSlug = resolvedParams?.slug;

  try {
    const res = await getScheme(rawSlug);
    const data = res?.data;
    const scheme = data?.scheme;

    if (!scheme) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        scheme,
        inquiry: data?.inquiry ?? null,
        otherSchemes: Array.isArray(data?.otherSchemes) ? data.otherSchemes : [],
      },
    };
  } catch (error) {
    if (error?.response?.status === 404) return { notFound: true };
    throw error;
  }
}
