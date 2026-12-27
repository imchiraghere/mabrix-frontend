import dynamic from "next/dynamic";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { CONTAINER_CLASS } from "@/utils/const";
import { getPage } from "@/api/pages";
import { getProducts } from "@/api/products";

const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const SectionHeading = dynamic(() => import("@/components/global/section-heading"));
const ProductCard = dynamic(() => import("@/components/products/product-card"));
const RenderIcon = dynamic(() => import("@/components/global/render-icon"));
const InquiryCta = dynamic(() => import("@/components/global/inquiry-cta"));

export default function ProductsIndexPage({ products = [], pageData = null }) {
  return (
    <>
      <Seo {...getSeoProps(pageData)} />

      {pageData?.sectionStatus?.banner !== false && pageData?.banner && (
        <PageBanner
          data={{
            tag_title: pageData?.banner?.tag_title,
            title_dark: pageData?.banner?.title_dark,
            title_light: pageData?.banner?.title_light,
            desc: pageData?.banner?.desc,
            bgImage: pageData?.banner?.bg_img,
          }}
        />
      )}

      {pageData?.sectionStatus?.products !== false && products?.length > 0 && (
        <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
          <div className={CONTAINER_CLASS}>
            <SectionHeading
              tag_title={pageData?.products?.tag_title}
              title_dark={pageData?.products?.title_dark}
              title_light={pageData?.products?.title_light}
              desc={pageData?.products?.desc}
              align="center"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product?.id ?? product?.slug_url}
                  product={product}
                  labels={pageData?.labels || {}}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {pageData?.sectionStatus?.trust_strip !== false &&
        pageData?.trust_strip?.items?.length > 0 && (
          <section className="py-6 sm:py-8 lg:py-10 bg-white border-y border-slate-200/80">
            <div className={CONTAINER_CLASS}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {pageData.trust_strip.items.map((item, idx) => {
                  const colorClasses =
                    item?.color === "emerald"
                      ? "bg-emerald-500/10 text-emerald-600"
                      : item?.color === "blue"
                        ? "bg-blue-500/10 text-blue-600"
                        : item?.color === "orange"
                          ? "bg-orange-500/10 text-orange-600"
                          : "bg-amber-500/10 text-amber-600";

                  return (
                    <div
                      key={item?.id ?? idx}
                      className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/60 hover:border-amber-400 hover:ring-1 hover:ring-amber-400/40 hover:shadow-[0_10px_28px_-8px_rgba(245,158,11,0.28)] hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${colorClasses}`}
                      >
                        <RenderIcon name={item?.icon} size={24} />
                      </div>
                      <div>
                        <h4 className="text-sm lg:text-base font-bold text-[#1b1969]">
                          {item?.title}
                        </h4>
                        <p className="text-xs lg:text-sm text-slate-700 font-semibold text-justify">
                          {item?.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

      {pageData?.sectionStatus?.inquiry !== false && (
        <InquiryCta data={pageData?.inquiry} labels={pageData?.labels || {}} />
      )}
    </>
  );
}

export async function getServerSideProps() {
  try {
    const [pageRes, listRes] = await Promise.all([getPage("products"), getProducts()]);
    const pageData = pageRes?.data ?? null;
    if (pageData?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    const products = listRes?.data?.data ?? [];

    return {
      props: {
        pageData,
        products: Array.isArray(products) ? products : [],
      },
    };
  } catch {
    return {
      props: {
        pageData: null,
        products: [],
      },
    };
  }
}
