import RenderImage from "@/components/global/render-image";
import Link from "next/link";
import RenderIcon from "@/components/global/render-icon";
import { PAGES_SLUG } from "@/utils/const";

const ProductCard = ({ product = {}, labels = {} }) => {
  return (
    <Link
      href={`${PAGES_SLUG.PRODUCTS}/${product?.slug_url}`}
      target="_blank"
      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-amber-400 hover:ring-1 hover:ring-amber-400/40 border-t-4 border-t-amber-400 overflow-hidden shadow-xs hover:shadow-[0_12px_30px_-8px_rgba(245,158,11,0.28)] transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
        <RenderImage
          fileKey={product?.cardImage}
          alt={product?.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          {product?.category && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#1b1969]/90 text-white backdrop-blur-md border border-white/20 shadow-xs">
              <RenderIcon name={labels?.card_category_icon || "Zap"} size={11} className="text-amber-400" />
              {product.category}
            </span>
          )}
          {product?.badge && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400 text-slate-950 shadow-xs ml-auto">
              {product.badge}
            </span>
          )}
        </div>

        {(product?.capacityRange || product?.warranty) && (
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-semibold z-10 px-3 py-1.5 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/10 pointer-events-none">
            {product?.capacityRange && (
              <span>
                {labels?.card_capacity_label || "Capacity:"} <strong className="text-amber-300 font-bold">{product.capacityRange}</strong>
              </span>
            )}
            {product?.warranty && (
              <span className="text-slate-200 font-medium">
                {product.warranty}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-2 sm:p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#1b1969] group-hover:text-amber-500 transition-colors leading-snug mb-2">
            {product?.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed line-clamp-4 mb-2 text-justify">
            {product?.shortDesc}
          </p>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1b1969] group-hover:text-amber-500 underline underline-offset-4 decoration-slate-300 group-hover:decoration-amber-500 transition-colors w-fit">
            {product?.card_cta_text}
            <RenderIcon name={product?.card_cta_icon} size={14} className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;