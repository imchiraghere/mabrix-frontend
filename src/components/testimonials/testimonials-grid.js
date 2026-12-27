import React, { useState, useMemo, useCallback } from "react";
import RenderImage from "@/components/global/render-image";
import {
  ZoomInIcon,
  CircleCheckIcon,
  SparklesIcon,
} from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import ImagePreviewModal from "@/components/global/image-preview-modal";
import useProgressiveRender from "@/utils/hooks/use-progressive-render";
import { CONTAINER_CLASS, PROGRESSIVE_RENDER_DEFAULTS } from "@/utils/const";

export default function TestimonialsGrid({
  data = {},
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const allItems = useMemo(() => data?.items || [], [data?.items]);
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
            tag_title={data?.tag_title || "Client Stories & Installations"}
            title_dark={data?.title_dark || "Verified Projects &"}
            title_light={data?.title_light || "Real Installations"}
            desc={
              data?.desc ||
              "Explore real photographic records of rooftop, commercial, and industrial solar installations delivered across Uttarakhand and North India."
            }
            align="center"
            className="!mb-4"
          />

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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {visibleItems.map((item, index) => {
            const projectNumber = item?.id ?? index + 1;
            const title = item.title || `Project #${projectNumber}`;
            const role = item.role || "Rooftop Solar Installation";

            return (
              <div
                key={item?.id ?? index}
                id={`portfolio-item-${index}`}
                onClick={() => handleOpenPreview(index)}
                className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/90 hover:border-amber-400/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative w-full overflow-hidden select-none bg-slate-50">
                  <RenderImage
                    fileKey={item.image}
                    alt={item.alt || title}
                    loading="lazy"
                    reserveAspect="aspect-[2938/2463]"
                    className="w-full h-auto block transition-[transform,opacity] duration-500 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 pointer-events-none z-10">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-[11px] font-semibold text-white tracking-wide">
                        <SparklesIcon size={12} className="text-[#ffbe18]" />
                        Client Review
                      </span>

                      <span className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <ZoomInIcon size={18} />
                      </span>
                    </div>

                    <div>
                      <p className="text-slate-300 text-xs font-medium tracking-wide mb-0.5">
                        Click to view full review
                      </p>
                      <h4 className="text-white font-bold text-sm truncate">
                        {title}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 bg-white flex items-center justify-between gap-3 border-t border-slate-100">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors truncate">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                      {role}
                    </p>
                  </div>

                  <span
                    title="Client Project Showcase"
                    className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full"
                  >
                    <CircleCheckIcon size={13} className="text-emerald-600" />
                    Verified
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div ref={sentinelRef} className="w-full py-2 flex justify-center" aria-hidden="true">
          {hasMore && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 text-xs font-medium text-slate-500 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>Loading more installations...</span>
            </div>
          )}
        </div>
      </div>

      <ImagePreviewModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        items={allItems}
        initialIndex={selectedImageIndex}
        fallbackTitle="MABRIX Client Showcase"
      />
    </section>
  );
}
