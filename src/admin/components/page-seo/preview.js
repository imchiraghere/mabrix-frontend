import React from "react";
import RenderImage from "../render-image";

export default function SeoPreview({
  seoData = {},
  pagePath = "/",
  defaultTitle = "MABRIX Digital Connect | International Digital Marketing Agency",
  defaultDescription = "Strategic digital marketing, SEO, paid advertising, branding, and web development for ambitious businesses.",
}) {
  const metaTitle = seoData?.meta_title || seoData?.title || defaultTitle;
  const metaDescription =
    seoData?.meta_description || seoData?.description || defaultDescription;
  const metaKeywords = seoData?.meta_keywords || seoData?.keywords || "";
  const ogImage = seoData?.og_image || seoData?.ogImage || "";

  const urlDisplay = `https://mabrixdigital.com${pagePath === "/" ? "" : pagePath}`;

  const keywordsList = metaKeywords
    ? metaKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#0c102c] border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-2.5">
      {/* Live Google Search Preview Card */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0 space-y-1">
          {/* Site Identity */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-[10px] font-bold border border-amber-500/20 shrink-0">
              M
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-medium text-slate-800 dark:text-slate-200 leading-none">
                MABRIX Digital Connect
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate leading-tight">
                {urlDisplay}
              </span>
            </div>
          </div>

          {/* Search Result Title */}
          <h4 className="text-sm sm:text-base font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer line-clamp-1 pt-0.5">
            {metaTitle}
          </h4>

          {/* Search Result Snippet */}
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {metaDescription}
          </p>
        </div>

        {/* Compact OG Thumbnail (if uploaded) */}
        {ogImage && (
          <div className="w-20 h-16 sm:w-24 sm:h-18 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 shadow-2xs bg-slate-100 dark:bg-slate-800">
            <RenderImage
              fileKey={ogImage}
              alt="OG Share Preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Keywords Chips */}
      {keywordsList.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Keywords:
          </span>
          {keywordsList.map((kw, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300"
            >
              #{kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
