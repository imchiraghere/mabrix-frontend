import React, { useState, useMemo, useCallback } from "react";
import {
  ZoomInIcon,
  ZapIcon,
  MapPinIcon,
} from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import ImagePreviewModal from "@/components/global/image-preview-modal";
import RenderImage from "@/components/global/render-image";
import useProgressiveRender from "@/utils/hooks/use-progressive-render";
import { CONTAINER_CLASS, PROGRESSIVE_RENDER_DEFAULTS } from "@/utils/const";

export default function PortfolioGrid({ data = {} }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const allItems = useMemo(
    () => data?.cards || data?.card || data?.items || [],
    [data?.cards, data?.card, data?.items]
  );
  const totalCount = allItems.length;

  const { visibleCount, hasMore, sentinelRef } = useProgressiveRender({
    totalCount,
    initialCount: PROGRESSIVE_RENDER_DEFAULTS.INITIAL_COUNT,
    batchSize: PROGRESSIVE_RENDER_DEFAULTS.BATCH_SIZE,
  });

  const visibleItems = useMemo(
    () => allItems.slice(0, visibleCount),
    [allItems, visibleCount]
  );

  const modalItems = useMemo(
    () =>
      allItems.map((item, idx) => ({
        ...item,
        id: item.id || idx + 1,
        image: item.img,
        title: item.name,
        alt: item.portfolio,
      })),
    [allItems]
  );

  const progressPercent =
    totalCount > 0 ? Math.min(100, Math.round((visibleCount / totalCount) * 100)) : 100;

  const handleOpenPreview = useCallback((index) => {
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  if (totalCount === 0 && !data?.title_dark && !data?.tag_title) {
    return null;
  }

  return (
    <section
      style={{ overflowAnchor: "none" }}
      className="py-6 sm:py-8 lg:py-10 bg-slate-50/70 relative overflow-x-clip"
    >
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <SectionHeading
            tag_title={data?.tag_title}
            title_dark={data?.title_dark}
            title_light={data?.title_light}
            desc={data?.desc}
            align="center"
            className="!mb-4"
          />

          {totalCount > 0 && (
            <div className="flex flex-col items-center gap-2">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-sm text-xs sm:text-sm font-semibold text-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  Showing{" "}
                  <strong className="text-slate-900 font-bold">
                    {Math.min(visibleCount, totalCount)}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-slate-900 font-bold">
                    {totalCount}
                  </strong>{" "}
                  Installations
                </span>
              </div>

              <div className="w-48 sm:w-60 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-[#ffbe18] transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {totalCount > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
            {visibleItems.map((item, index) => (
              <div
                key={item?.id ?? index}
                id={`portfolio-item-${index}`}
                onClick={() => handleOpenPreview(index)}
                className="group relative w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 hover:border-amber-400/80 shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer select-none"
              >
                <div className="w-full overflow-hidden bg-slate-50">
                  <RenderImage
                    fileKey={item.img}
                    alt={item.name || "Solar Installation"}
                    loading="lazy"
                    reserveAspect="aspect-video"
                    className="w-full h-auto block transition-[transform,opacity] duration-500 ease-out group-hover:scale-108"
                  />
                </div>

                {item.capacity && (
                  <div className="absolute top-3 left-3 bg-[#0c1033]/85 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20 text-white text-[11px] font-black flex items-center gap-1 shadow-md z-10">
                    <ZapIcon size={12} className="text-amber-400" />
                    <span>{item.capacity}</span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/20 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-4 sm:p-5 pointer-events-none z-20">
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform">
                      <ZoomInIcon size={18} />
                    </span>
                  </div>

                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug drop-shadow-sm line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-300 font-medium mt-1 leading-relaxed line-clamp-2">
                      {item.portfolio}
                    </p>
                    {item.location && (
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 pt-1">
                        <MapPinIcon size={12} className="text-amber-400 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalCount > 0 && (
          <div ref={sentinelRef} className="w-full py-2 flex justify-center" aria-hidden="true">
            {hasMore && (
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-medium text-slate-500 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Loading more installations...</span>
              </div>
            )}
          </div>
        )}
      </div>

      <ImagePreviewModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        items={modalItems}
        initialIndex={selectedImageIndex}
        fallbackTitle="MABRIX Digital Project"
      />
    </section>
  );
}
