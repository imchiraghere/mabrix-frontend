import React from "react";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import ProductCard from "@/components/products/product-card";

const DEFAULT_PRODUCTS_COUNT = 6;

export default function ProductsSection({ data }) {
  const products = Array.isArray(data?.products) ? data.products : [];
  if (products.length === 0) return null;

  const limit = Number(data?.count) > 0 ? Number(data.count) : DEFAULT_PRODUCTS_COUNT;

  return (
      <section id="products" className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <SectionHeading
            tag_title={data?.tag_title}
            title_dark={data?.title_dark}
            title_light={data?.title_light}
            desc={data?.desc}
            align="left"
            mb="mb-6 sm:mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {products.slice(0, limit).map((product, idx) => (
              <ProductCard
                key={product?.id || product?.slug_url || idx}
                product={product}
                labels={data?.labels}
              />
            ))}
          </div>
        </div>
      </section>
      );
}
