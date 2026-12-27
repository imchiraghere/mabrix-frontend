import RenderImage from "../../../components/render-image";
import { SeoPreview } from "../../../components/page-seo";
import SectionHeading from "../../../components/section-heading";
import Button from "../../../components/button";
import { Skeleton } from "../../../components/skeleton";
import { CircleAlertIcon, RefreshCwIcon } from "@animateicons/react/lucide";

export default function PreviewLegal({ page, config, onRetry }) {
  if (page.status === "loading") {
    return (
      <div className="p-4 sm:p-5 space-y-3 bg-white dark:bg-[#0c102c]">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  const doc = page.doc || {};
  const banner = doc.banner || {};
  const heading = doc.data || {};

  return (
    <div className="bg-white dark:bg-[#0c102c] divide-y divide-slate-200 dark:divide-slate-800">
      {page.status === "error" && (
        <div className="p-4 sm:p-5">
          <Notice
            tone="error"
            title="Could not load page from API"
            action={<RetryButton label="Try again" onClick={onRetry} />}
          >
            {page.error || `Failed to load "${config.pageKey}" from the pages API.`}
          </Notice>
        </div>
      )}

      <div className="space-y-4 p-4 sm:p-5">
        {doc.sectionStatus?.page === false && (
          <Notice tone="warning" title="This page is inactive">
            The website returns 404 for {config.path} until active status is enabled.
          </Notice>
        )}

        {/* Banner Preview */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#101438] border border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-stretch">
          <div className="relative w-full md:w-56 h-28 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0">
            <RenderImage
              fileKey={banner.bg_img}
              alt="Banner background"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-2.5">
              {banner.tag_title && (
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {banner.tag_title}
                </span>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            {banner.breadcrumb_label && (
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {banner.breadcrumb_label}
              </p>
            )}
            {(banner.title_dark || banner.title_light) && (
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                {banner.title_dark}{" "}
                {banner.title_light && <span className="text-amber-500">{banner.title_light}</span>}
              </h3>
            )}
            {banner.desc && (
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {banner.desc}
              </p>
            )}
          </div>
        </div>

        {/* Section Heading (`data`) Preview */}
        {(heading.tag_title || heading.title_dark || heading.title_light || heading.desc) && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#101438] border border-slate-200/90 dark:border-slate-800">
            <SectionHeading
              tag_title={heading.tag_title}
              title_dark={heading.title_dark}
              title_light={heading.title_light}
              desc={heading.desc}
              align="left"
              mb="mb-0"
              descClassName="text-xs text-slate-600 dark:text-slate-300"
            />
          </div>
        )}

        {/* Document (`doc`) Preview */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#101438] border border-slate-200/90 dark:border-slate-800">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Document Body (ReactQuill HTML)
          </p>
          {doc.doc ? (
            <div
              className="legal-rich-html text-xs sm:text-sm text-slate-700 dark:text-slate-200 max-h-72 overflow-y-auto pr-1"
              dangerouslySetInnerHTML={{ __html: doc.doc }}
            />
          ) : (
            <p className="text-xs italic text-slate-400">No document content saved yet.</p>
          )}
        </div>
      </div>

      {/* SEO Preview */}
      <div className="p-4 sm:p-5 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Google search preview
        </p>
        <SeoPreview
          seoData={doc.seo}
          pagePath={config.path}
          defaultTitle=""
          defaultDescription=""
        />
      </div>
    </div>
  );
}

function Notice({ tone, title, action, children }) {
  const boxClass =
    tone === "error"
      ? "bg-rose-50 dark:bg-rose-500/10 border-rose-300/70 dark:border-rose-500/30 text-rose-700 dark:text-rose-300"
      : "bg-amber-50 dark:bg-amber-500/10 border-amber-300/70 dark:border-amber-500/30 text-amber-800 dark:text-amber-300";

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border text-xs ${boxClass}`}
    >
      <div className="flex items-start gap-2.5 flex-1 min-w-0">
        <CircleAlertIcon size={16} className="shrink-0 mt-0.5" />
        <div className="min-w-0 space-y-1">
          <p className="font-bold text-sm">{title}</p>
          <div className="font-medium leading-relaxed">{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function RetryButton({ label, onClick }) {
  return (
    <Button size="sm" variant="outline" leftIcon={<RefreshCwIcon size={13} />} onClick={onClick}>
      {label}
    </Button>
  );
}
