import SectionHeading from "@/components/global/section-heading";
import Button from "@/components/global/button";
import RenderImage from "@/components/global/render-image";
import RenderIcon from "@/components/global/render-icon";
import { ABOUT_OVERVIEW_BADGES, ABOUT_SHOWCASE_IMAGES, CONTAINER_CLASS } from "@/utils/const";
import { useFileDownload } from "@/utils/hooks/use-file-download";

const isMediaKey = (val) =>
  typeof val === "string" &&
  val.trim() !== "" &&
  (/[/.]/.test(val) || /^(https?:|blob:|data:)/i.test(val));

export default function AboutOverview({ data }) {
  const { getLinkProps } = useFileDownload();

  if (!data) return null;

  const { isDownloading: isPrimaryDownloading, ...primaryBtnProps } = getLinkProps(data?.download_pdf_file);
  const { isDownloading: isSecondaryDownloading, ...secondaryBtnProps } = getLinkProps(data?.explore_btn_link);

  const hasShowcaseRow =
    data?.images?.main ||
    data?.images?.secondary ||
    data?.company_details?.exp_years ||
    data?.company_details?.exp_title;
  const activeBadges = ABOUT_OVERVIEW_BADGES.filter(({ textKey }) => data?.[textKey]);

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            {isMediaKey(data?.company_details?.icon) && (
              <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-md border border-slate-200/90 group relative bg-slate-100 media-zoom-container isolate">
                <RenderImage
                  fileKey={data?.company_details?.icon}
                  alt={data?.title_dark}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            )}

            {hasShowcaseRow && (
              <div className="grid grid-cols-2 gap-4 relative">
                {
                  ABOUT_SHOWCASE_IMAGES.map(({ imageKey, labelKey }) => {
                    if (!data?.images?.[imageKey]) return null;
                    return (
                      <div
                        key={imageKey}
                        className="h-60 sm:h-64 lg:h-[290px] rounded-3xl overflow-hidden shadow-md border border-slate-200/90 group relative bg-slate-100 media-zoom-container isolate"
                      >
                        <RenderImage
                          fileKey={data?.images?.[imageKey]}
                          alt={data?.images?.[labelKey]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent pointer-events-none" />
                        {data?.images?.[labelKey] && (
                          <span className="absolute bottom-3 left-3 text-xs sm:text-sm font-bold text-white tracking-wide bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 z-10 pointer-events-none">
                            {data?.images?.[labelKey]}
                          </span>
                        )}
                      </div>
                    );
                  })
                }

                {(data?.company_details?.exp_years || data?.company_details?.exp_title) && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md border-2 border-amber-400 rounded-2xl px-5 py-3 shadow-2xl text-center hidden sm:flex flex-col items-center z-10 min-w-[170px]">
                    {data?.company_details?.exp_years && (
                      <span className="text-2xl sm:text-3xl font-black text-[#1b1969] leading-tight">
                        {data?.company_details?.exp_years}
                      </span>
                    )}
                    {data?.company_details?.exp_title && (
                      <span className="text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mt-0.5">
                        {data?.company_details?.exp_title}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Narrative & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <SectionHeading
              tag_title={data?.tag_title}
              title_dark={data?.title_dark}
              title_light={data?.title_light}
              desc={data?.desc}
              className="w-full"
              descClassName="!text-slate-700 !font-semibold !text-xs sm:!text-sm lg:!text-base !text-justify"
              mb="mb-2"
            />

            {data?.commitment && (
              <div className="w-full border-l-3 sm:border-l-4 border-amber-400 pl-3.5 sm:pl-4 py-0.5 mb-2">
                <p className="text-slate-700 text-xs sm:text-sm lg:text-base leading-relaxed font-semibold italic text-justify">
                  &quot;{data.commitment}&quot;
                </p>
              </div>
            )}

            {
              activeBadges.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  {activeBadges.map(({ textKey, iconKey, pillClass, iconClass }) => (
                    <span
                      key={textKey}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs lg:text-sm font-bold ${pillClass}`}
                    >
                      <RenderIcon
                        name={data?.[iconKey]}
                        size={16}
                        className={`${iconClass} shrink-0`}
                      />
                      <span>{data[textKey]}</span>
                    </span>
                  ))}
                </div>
              )}

            {data?.services?.length > 0 && (
              <div className="mb-2 w-full">
                {data?.services_title && (
                  <span className="text-xs sm:text-sm font-bold text-slate-800 mb-2.5 block">
                    {data.services_title}
                  </span>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-2">
                  {data.services.map((srv, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs"
                    >
                      <RenderIcon
                        name={data?.services_icon}
                        size={15}
                        className="text-emerald-500 shrink-0"
                      />
                      <span className="truncate">{srv}</span>
                    </div>
                  ))
                  }
                </div>
              </div>
            )}

            {(data?.download_btn_text || data?.explore_btn_text) && (
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                {data?.download_btn_text && (
                  <Button
                    {...primaryBtnProps}
                    variant="blue"
                    leftIcon={
                      data?.download_btn_icon ? (
                        <RenderIcon name={data.download_btn_icon} size={16} />
                      ) : null
                    }
                    className="px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    {isPrimaryDownloading ? "Downloading..." : data.download_btn_text}
                  </Button>
                )}

                {data?.explore_btn_text && (
                  <Button
                    {...secondaryBtnProps}
                    variant="solar"
                    rightIcon={
                      data?.explore_btn_icon ? (
                        <RenderIcon name={data.explore_btn_icon} size={16} />
                      ) : null
                    }
                    className="px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    {isSecondaryDownloading ? "Downloading..." : data.explore_btn_text}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
