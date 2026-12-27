import dynamic from "next/dynamic";
import Link from "next/link";
import Seo from "@/layouts/seo";
import { buildFaqSchema, buildProductSchema } from "@/utils/schema";
import { getSeoProps } from "@/utils/seo";
import { useSettings } from "@/utils/settings-context";
import { useFileDownload } from "@/utils/hooks/use-file-download";
import { getProduct } from "@/api/products";
import { getPage } from "@/api/pages";
import { tpl } from "@/utils/labels";
import { CONTAINER_CLASS, PAGES_SLUG } from "@/utils/const";
import {
  CheckIcon,
  CircleQuestionMarkIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ZapIcon,
} from "@animateicons/react/lucide";

const StructuredData = dynamic(() => import("@/components/global/structured-data"));
const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const Button = dynamic(() => import("@/components/global/button"));
const RenderImage = dynamic(() => import("@/components/global/render-image"));
const RenderIcon = dynamic(() => import("@/components/global/render-icon"));

const hasHtmlText = (html) =>
  typeof html === "string" &&
  html.replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").trim() !== "";

function SectionBlockHeader({ heading, title, icon = null }) {
  if (!heading) return null;

  return (
    <div>
      {heading?.tag_title && (
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-600 border border-amber-400/30 mb-2">
          {heading?.tag_title}
        </span>
      )}
      {(heading?.title_dark || heading?.title_light) && (
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#1b1969] leading-snug flex items-start sm:items-center gap-2">
          {icon}
          <span>
            {heading?.title_dark}
            {heading?.title_dark && heading?.title_light ? " " : ""}
            {heading?.title_light && (
              <span className="text-amber-500">
                {tpl(heading?.title_light, { title })}
              </span>
            )}
          </span>
        </h3>
      )}
      {heading?.desc && (
        <p className="text-xs sm:text-sm md:text-base text-slate-700 font-semibold mt-1 text-justify">
          {tpl(heading?.desc, { title })}
        </p>
      )}
    </div>
  );
}

export default function ProductDetailPage({
  product,
  labels = {},
  catalog = null,
  showCatalog = true,
  otherProducts = [],
}) {
  const settings = useSettings();
  const { getLinkProps } = useFileDownload();

  if (!product) return null;

  const pagePath = `${PAGES_SLUG.PRODUCTS}/${product?.slug_url}`;
  const activeCatalog = product?.catalog?.button1_link || product?.catalog?.button2_link ? product?.catalog : catalog;

  return (
    <>
      <Seo
        {...getSeoProps(product, {
          title: product?.title,
          description: product?.shortDesc,
          ogImage: product?.cardImage,
        })}
      />
      <StructuredData
        id="product-schema"
        data={[
          buildProductSchema({ product, pagePath, settings }),
          product?.faqs?.length > 0 ? buildFaqSchema(product?.faqs) : null,
        ].filter(Boolean)}
      />
      <PageBanner
        data={{
          tag_title: product?.tag_title,
          title_dark: product?.title_dark,
          title_light: product?.title_light,
          desc: product?.shortDesc,
          bgImage: product?.bg_img,
          breadcrumb: [
            { label: labels?.breadcrumb_root || "Products", link: PAGES_SLUG.PRODUCTS },
            { label: product?.title },
          ],
        }}
      />

      <article className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-start">
            <div className="lg:col-span-8 bg-white rounded-3xl p-3 sm:p-6 border border-slate-200/90 shadow-xs">
              {(product?.category || product?.badge || product?.capacityRange || product?.warranty) && (
                <div className="flex flex-wrap items-center gap-2.5 pb-3 sm:pb-6 border-b border-slate-100">
                  {product?.category && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1b1969] text-amber-400 text-xs font-bold">
                      <ZapIcon size={13} />
                      <span>{product?.category}</span>
                    </span>
                  )}
                  {product?.badge && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                      {product?.badge}
                    </span>
                  )}
                  {product?.capacityRange && (
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                      {product?.capacityRange}
                    </span>
                  )}
                  {product?.warranty && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                      <ShieldCheckIcon size={14} className="text-emerald-600" />
                      {product?.warranty}
                    </span>
                  )}
                </div>
              )}

              {product?.cardImage && (
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 my-3 sm:my-6 shadow-xs">
                  <RenderImage
                    fileKey={product?.cardImage}
                    alt={product?.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              )}

              {product?.subsidyText && (
                <div className="bg-amber-50/70 border-l-4 border-l-amber-500 border border-amber-200/80 rounded-2xl p-3 sm:p-4 mb-3 sm:mb-5">
                  {labels?.overview_subsidy_label && (
                    <span className="text-sm font-bold text-amber-800 ">
                      {labels?.overview_subsidy_label}
                    </span>
                  )}
                  <p className="text-xs sm:text-sm font-semibold text-[#1b1969] mt-0.5 text-justify">
                    {product?.subsidyText}
                  </p>
                </div>
              )}

              {product?.overview?.keyPoints?.length > 0 && (
                <div className="bg-amber-50/70 border-l-4 border-l-amber-500 border border-amber-200/80 rounded-2xl p-3 sm:p-6 mb-3 sm:mb-6">
                  {labels?.overview_highlights_label && (
                    <h3 className="text-xs sm:text-sm font-bold text-[#1b1969] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <SparklesIcon size={16} className="text-amber-600" />
                      <span>{labels?.overview_highlights_label}</span>
                    </h3>
                  )}
                  <ul className="space-y-2.5">
                    {product?.overview?.keyPoints?.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed"
                      >
                        <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product?.overview && (
                <div className="space-y-3 mb-3 sm:mb-6">
                  {product?.overview?.badge && (
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-600 border border-amber-400/30">
                      {product?.overview?.badge}
                    </span>
                  )}
                  {product?.overview?.title && (
                    <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#1b1969] tracking-tight leading-snug">
                      {product?.overview?.title}
                    </h2>
                  )}
                  {product?.overview?.desc && (
                    <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify">
                      {product?.overview?.desc}
                    </p>
                  )}
                  {hasHtmlText(product?.overview?.doc) && (
                    <div
                      className="legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: product?.overview?.doc }}
                    />
                  )}
                </div>
              )}

              {product?.glance?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-3 sm:mb-6">
                  {product?.glance?.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                    >
                      <span className="block text-[11px] lg:text-sm font-bold text-slate-500 mb-0.5">
                        {item?.label}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#1b1969]">
                        {item?.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {product?.highlights?.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 sm:mb-6">
                  {product?.highlights?.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#ffbe18] hover:bg-white transition-all duration-300 space-y-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item?.icon && (
                          <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                            <RenderIcon name={item?.icon} size={17} />
                          </div>
                        )}
                        {item?.title && (
                          <h4 className="text-xs sm:text-sm font-bold text-[#1b1969]">
                            {item?.title}
                          </h4>
                        )}
                      </div>
                      {item?.desc && (
                        <p className="text-xs lg:text-sm text-slate-600 font-semibold leading-relaxed text-justify">
                          {item?.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {(hasHtmlText(product?.specs_doc) || product?.specifications?.length > 0) && (
                <section id="specs" className="space-y-3 sm:space-y-4 mb-3 sm:mb-6 pt-3 sm:pt-6 border-t border-slate-100">
                  <SectionBlockHeader heading={product?.specs_heading} title={product?.title} />
                  {hasHtmlText(product?.specs_doc) && (
                    <div
                      className="legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-semibold leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: product?.specs_doc }}
                    />
                  )}
                  {product?.specifications?.length > 0 && (
                    <div className="my-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#1b1969] text-white">
                          <tr>
                            <th className="px-4 py-3 font-bold">Parameter</th>
                            <th className="px-4 py-3 font-bold">Specification</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white font-medium text-slate-700">
                          {product?.specifications?.map((spec, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="px-4 py-3 font-semibold text-slate-800">
                                {spec?.label}
                              </td>
                              <td className="px-4 py-3 font-semibold text-amber-600">
                                {spec?.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {product?.specs_note?.title && (
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#ffbe18] hover:bg-white transition-all duration-300 space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {product?.specs_note?.icon && (
                            <div className="w-8 h-8 rounded-lg bg-[#1b1969]/10 text-[#1b1969] flex items-center justify-center shrink-0">
                              <RenderIcon name={product?.specs_note?.icon} size={16} />
                            </div>
                          )}
                          <p className="text-xs lg:text-sm font-bold text-[#1b1969]">
                            {product?.specs_note?.title}
                          </p>
                        </div>
                        {product?.specs_note?.badge && (
                          <span className="self-start sm:self-auto px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold shrink-0">
                            {product?.specs_note?.badge}
                          </span>
                        )}
                      </div>
                      {product?.specs_note?.desc && (
                        <p className="text-xs lg:text-sm text-slate-600 font-semibold leading-relaxed text-justify">
                          {product?.specs_note?.desc}
                        </p>
                      )}
                    </div>
                  )}
                </section>
              )}

              {(hasHtmlText(product?.mechanism_doc) || product?.howItWorks?.length > 0) && (
                <section className="space-y-3 sm:space-y-4 mb-3 sm:mb-6 pt-3 sm:pt-6 border-t border-slate-100">
                  <SectionBlockHeader heading={product?.steps_heading} title={product?.title} />
                  {hasHtmlText(product?.mechanism_doc) && (
                    <div
                      className="legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: product?.mechanism_doc }}
                    />
                  )}
                  {product?.howItWorks?.length > 0 && (
                    <div className="space-y-3">
                      {product?.howItWorks?.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#ffbe18] hover:bg-white transition-all duration-300 space-y-2"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-xl bg-[#1b1969] text-amber-400 text-xs font-extrabold flex items-center justify-center shrink-0">
                              {step?.step || idx + 1}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-[#1b1969]">
                              {step?.title}
                            </h4>
                          </div>
                          {step?.desc && (
                            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed text-justify">
                              {step?.desc}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {(hasHtmlText(product?.components_doc) || product?.components?.length > 0) && (
                <section className="space-y-3 sm:space-y-4 mb-3 sm:mb-6 pt-3 sm:pt-6 border-t border-slate-100">
                  <SectionBlockHeader heading={product?.components_heading} title={product?.title} />
                  {hasHtmlText(product?.components_doc) && (
                    <div
                      className="legal-rich text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: product?.components_doc }}
                    />
                  )}
                  {product?.components?.length > 0 && (
                    <div className="space-y-2.5">
                      {product?.components?.map((comp, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#1b1969]">
                              {comp?.name}
                            </h4>
                            {comp?.desc && (
                              <p className="text-xs lg:text-sm text-slate-600 font-semibold mt-0.5 text-justify">
                                {comp?.desc}
                              </p>
                            )}
                          </div>
                          {comp?.badge && (
                            <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-300/60 text-amber-800 text-[11px] font-bold shrink-0 self-start sm:self-center">
                              {comp?.badge}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {(hasHtmlText(product?.benefits_doc) || product?.benefits?.length > 0) && (
                <section className="space-y-3 sm:space-y-4 mb-3 sm:mb-6 pt-3 sm:pt-6 border-t border-slate-100">
                  <SectionBlockHeader heading={product?.benefits_heading} title={product?.title} />
                  {hasHtmlText(product?.benefits_doc) && (
                    <div
                      className="legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: product?.benefits_doc }}
                    />
                  )}
                  {product?.benefits?.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product?.benefits?.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-700 font-medium"
                        >
                          <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {product?.faqs?.length > 0 && (
                <div className="mt-3 pt-3 sm:mt-8 sm:pt-8 border-t border-slate-100">
                  <SectionBlockHeader
                    heading={product?.faq}
                    title={product?.title}
                    icon={<CircleQuestionMarkIcon size={20} className="text-amber-500 shrink-0" />}
                  />
                  <div className="space-y-3 mt-4">
                    {product?.faqs?.map((item, idx) => (
                      <div
                        key={item?.id ?? idx}
                        className="p-3 sm:p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-[#ffbe18] hover:ring-1 hover:ring-[#ffbe18]/40 hover:shadow-[0_10px_28px_-8px_rgba(245,158,11,0.25)] transition-all duration-300 space-y-2"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-[#1b1969] text-amber-400 text-xs font-extrabold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-[#1b1969]">
                            {item?.question}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed text-justify">
                          {item?.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-3 sm:space-y-5 lg:sticky lg:top-28">
              {product?.sidebar && (
                <div className="bg-gradient-to-br from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-3xl p-3 sm:p-6 lg:p-7 shadow-lg border border-amber-400/20">
                  {product?.sidebar?.badge && (
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-3">
                      {product?.sidebar?.badge}
                    </span>
                  )}
                  {product?.sidebar?.title && (
                    <h4 className="text-lg sm:text-xl font-bold leading-tight mb-2">
                      {tpl(product?.sidebar?.title, { title: product?.title })}
                    </h4>
                  )}
                  {product?.sidebar?.desc && (
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed mb-5 text-justify">
                      {product?.sidebar?.desc}
                    </p>
                  )}

                  <div className="space-y-3">
                    {product?.sidebar?.button_text && (
                      <Link
                        href={product?.sidebar?.button_link || PAGES_SLUG.CONTACT}
                        className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-amber-400 text-[#1b1969] hover:bg-white font-bold text-xs sm:text-sm transition-all shadow-md"
                      >
                        {product?.sidebar?.button_text}
                      </Link>
                    )}
                    {product?.sidebar?.phone && (
                      <a
                        href={`tel:${String(product?.sidebar?.phone).replace(/\s+/g, "")}`}
                        data-track-location="product_sidebar"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all"
                      >
                        <PhoneIcon size={14} className="text-amber-400 shrink-0" />
                        <span>Call {product?.sidebar?.phone}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {showCatalog && activeCatalog && (
                <div className="bg-white rounded-3xl p-3 sm:p-6 border border-slate-200/90 shadow-xs">
                  {activeCatalog?.badge && (
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/15 text-amber-700 border border-amber-400/30 mb-2.5">
                      {activeCatalog?.badge}
                    </span>
                  )}
                  {(activeCatalog?.title_dark || activeCatalog?.title_light) && (
                    <h4 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug mb-1.5">
                      {activeCatalog?.title_dark}
                      {activeCatalog?.title_dark && activeCatalog?.title_light && " "}
                      {activeCatalog?.title_light && (
                        <span className="text-amber-500">{activeCatalog?.title_light}</span>
                      )}
                    </h4>
                  )}
                  {activeCatalog?.desc && (
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-4 text-justify">
                      {activeCatalog?.desc}
                    </p>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                    {activeCatalog?.button1_text && activeCatalog?.button1_link && (
                      <Button
                        variant="blue"
                        size="sm"
                        fullWidth
                        leftIcon={
                          activeCatalog?.button1_icon ? (
                            <RenderIcon name={activeCatalog?.button1_icon} size={15} />
                          ) : null
                        }
                        {...getLinkProps(
                          activeCatalog?.button1_link,
                          `${product?.slug_url}-catalog-1.pdf`
                        )}
                      >
                        {activeCatalog?.button1_text}
                      </Button>
                    )}
                    {activeCatalog?.button2_text && activeCatalog?.button2_link && (
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        leftIcon={
                          activeCatalog?.button2_icon ? (
                            <RenderIcon name={activeCatalog?.button2_icon} size={15} />
                          ) : null
                        }
                        {...getLinkProps(
                          activeCatalog?.button2_link,
                          `${product?.slug_url}-catalog-2.pdf`
                        )}
                      >
                        {activeCatalog?.button2_text}
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {otherProducts?.length > 0 && (
                <div className="bg-white rounded-3xl p-3 sm:p-5 border border-slate-200/90 shadow-xs">
                  <h4 className="text-sm font-bold text-[#1b1969] mb-4 pb-3 border-b border-slate-100">
                    {labels?.other_products_heading || "Similar Products"}
                  </h4>
                  <div className="space-y-4">
                    {otherProducts?.slice(0, 5).map((item) => (
                      <Link
                        key={item?.id ?? item?.slug_url}
                        href={`${PAGES_SLUG.PRODUCTS}/${item?.slug_url}`}
                        className="group flex items-start gap-3.5"
                      >
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/70">
                          <RenderImage
                            fileKey={item?.cardImage}
                            alt={item?.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          {item?.category && (
                            <span className="block text-[11px] font-semibold text-amber-600 mb-0.5">
                              {item?.category}
                            </span>
                          )}
                          <h5 className="text-xs sm:text-sm font-bold text-[#1b1969] group-hover:text-amber-600 leading-snug line-clamp-2 transition-colors">
                            {item?.title}
                          </h5>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const rawSlug = resolvedParams?.slug;

  try {
    const [res, pageRes] = await Promise.all([
      getProduct(rawSlug),
      getPage("products").catch(() => null),
    ]);
    const data = res?.data;
    const product = data?.product;

    if (!product) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        product,
        labels: pageRes?.data?.labels || {},
        catalog: data?.catalog || pageRes?.data?.catalog || null,
        showCatalog:
          (data?.sectionStatus?.catalog ?? pageRes?.data?.sectionStatus?.catalog) !== false,
        otherProducts: Array.isArray(data?.otherProducts) ? data.otherProducts : [],
      },
    };
  } catch (error) {
    if (error?.response?.status === 404) return { notFound: true };
    throw error;
  }
}
