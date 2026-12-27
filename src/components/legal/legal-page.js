import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import PageBanner from "@/components/global/page-banner";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";

const hasHtmlText = (html) =>
  typeof html === "string" &&
  html.replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").trim() !== "";

export default function LegalPage({ data }) {
  // Without content there is nothing to index.
  if (!data || data.sectionStatus?.page === false) return <Seo noindex />;

  const banner = data.banner || {};
  const heading = data.data || {};
  const docHtml = data.doc || "";

  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    return data.sectionStatus[key] !== false;
  };

  const hasBanner =
    isSectionActive("banner") &&
    Boolean(
      banner.bg_img ||
      banner.tag_title ||
      banner.title_dark ||
      banner.title_light ||
      banner.desc
    );

  const hasHeading =
    isSectionActive("data") &&
    Boolean(
      heading.tag_title ||
      heading.title_dark ||
      heading.title_light ||
      heading.desc
    );

  const hasDoc = isSectionActive("doc") && hasHtmlText(docHtml);

  return (
    <>
      <Seo {...getSeoProps(data)} />

      {hasBanner && (
        <PageBanner
          data={{
            ...banner,
            breadcrumb: banner.breadcrumb_label
              ? [{ label: banner.breadcrumb_label }]
              : [],
          }}
        />
      )}

      {(hasHeading || hasDoc) && (
        <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
          <div className={CONTAINER_CLASS}>
            {hasHeading && (
              <SectionHeading
                tag_title={heading.tag_title}
                title_dark={heading.title_dark}
                title_light={heading.title_light}
                desc={heading.desc}
                align="center"
                className="max-w-3xl"
                mb="mb-4 sm:mb-8"
                descClassName="text-justify"
              />
            )}

            {hasDoc && (
              <div className="bg-white rounded-3xl p-3 sm:p-6 lg:p-10 border border-slate-200/90 shadow-xs">
                <div
                  className="legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify"
                  dangerouslySetInnerHTML={{ __html: docHtml }}
                />
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
