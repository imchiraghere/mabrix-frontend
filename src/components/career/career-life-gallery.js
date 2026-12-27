import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, PlayIcon, SunIcon, ZoomInIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import RenderImage, { isVideoUrl } from "@/components/global/render-image";
import ImagePreviewModal from "@/components/global/image-preview-modal";
import { CONTAINER_CLASS } from "@/utils/const";

const getMosaicSpanClass = (idx, total) => {
  if (total >= 5) {
    if (idx === 0) return "sm:col-span-2 lg:col-span-6 lg:row-span-2";
    if (idx <= 4) return "lg:col-span-3";
    return "lg:col-span-4";
  }
  if (total === 4) {
    if (idx === 0) return "sm:col-span-2 lg:col-span-6 lg:row-span-2";
    if (idx === 1) return "sm:col-span-2 lg:col-span-6";
    return "lg:col-span-3";
  }
  if (total === 3) return "lg:col-span-4";
  if (total === 2) return "lg:col-span-6";
  return "sm:col-span-2 lg:col-span-12";
};

const CareerLifeGallery = ({ data }) => {
  const media = useMemo(() => (Array.isArray(data?.media) ? data.media : []), [data?.media]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!data || media.length === 0) return null;

  const handleOpenPreview = (idx) => {
    setSelectedIndex(idx);
    setIsModalOpen(true);
  };

  return (
    <section className="relative py-6 lg:py-10 bg-gradient-to-b from-slate-50 via-white to-slate-50/80 border-y border-slate-200/70 overflow-hidden">
      <div className={`relative z-10 ${CONTAINER_CLASS}`}>
        <SectionHeading data={data} align="center" className="max-w-3xl" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 auto-rows-[210px] sm:auto-rows-[240px]">
          {media.map((item, idx) => {
            const mediaSource = item?.video || item?.img;
            const isVideo = Boolean(item?.video) || item?.type === "video" || isVideoUrl(mediaSource);
            const spanClass = getMosaicSpanClass(idx, media.length);
            const isFeatured = idx === 0 && media.length >= 4;

            return (
              <div
                key={item?.id || idx}
                onClick={() => handleOpenPreview(idx)}
                className={`group relative rounded-3xl overflow-hidden bg-[#101438] border border-slate-200/80 hover:border-amber-400 shadow-sm hover:shadow-[0_20px_44px_rgba(27,25,105,0.16)] transition-all duration-300 cursor-pointer select-none ${spanClass}`}
              >
                <RenderImage
                  fileKey={mediaSource}
                  alt={item?.title || "MABRIX Work Culture"}
                  loading="lazy"
                  fillSkeleton
                  muted={isVideo}
                  loop={isVideo}
                  playsInline={isVideo}
                  autoPlay={isVideo}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1033]/90 via-[#0c1033]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="absolute top-3.5 sm:top-4 left-3.5 sm:left-4 right-3.5 sm:right-4 flex items-center justify-between pointer-events-none z-10">
                  {item?.tag ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold">
                      <SunIcon size={12} className="text-[#ffbe18]" />
                      <span>{item?.tag}</span>
                    </span>
                  ) : (
                    <span />
                  )}

                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-[#ffbe18] group-hover:text-[#0c1033] group-hover:border-[#ffbe18] group-hover:scale-110 transition-all duration-300 shadow-md">
                    {isVideo ? <PlayIcon size={15} className="ml-0.5" /> : <ZoomInIcon size={15} />}
                  </span>
                </div>

                {isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="w-14 h-14 rounded-full bg-[#ffbe18]/95 text-[#0c1033] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-115">
                      <PlayIcon size={24} className="ml-0.5" />
                    </div>
                  </div>
                )}

                <div className={`absolute bottom-0 inset-x-0 pointer-events-none z-10 text-left ${isFeatured ? "p-4 sm:p-6" : "p-4"}`}>
                  {item?.title && (
                    <h3 className={`text-white font-bold line-clamp-2 group-hover:text-amber-300 transition-colors ${isFeatured ? "text-base sm:text-xl lg:text-2xl" : "text-sm sm:text-base"}`}>
                      {item?.title}
                    </h3>
                  )}
                  {item?.caption && (
                    <p className={`text-slate-200/90 font-semibold mt-1 ${isFeatured ? "text-xs sm:text-sm line-clamp-2 max-w-lg" : "text-xs line-clamp-1"}`}>
                      {item?.caption}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {data?.cta_visible !== false && (data?.cta_text || data?.cta_link_text) && (
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-[#1b1969]/[0.04] border border-[#1b1969]/10 px-4 sm:px-6 py-3.5">
            {data?.cta_text && (
              <p className="text-xs sm:text-sm font-semibold text-slate-600 text-center sm:text-left">
                {data?.cta_text}
              </p>
            )}
            {data?.cta_link_text && data?.cta_link && (
              <Link
                href={data?.cta_link}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1b1969] hover:text-amber-600 transition-colors shrink-0"
              >
                <span>{data?.cta_link_text}</span>
                <ArrowUpRightIcon size={15} />
              </Link>
            )}
          </div>
        )}
      </div>

      <ImagePreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        items={media}
        initialIndex={selectedIndex}
      />
    </section>
  );
};

export default CareerLifeGallery;
