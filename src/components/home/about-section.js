import React from "react";
import {
  ShieldIcon,
  CheckIcon,
  LeafIcon,
  DownloadIcon,
  ArrowRightIcon,
} from "@animateicons/react/lucide";
import { CONTAINER_CLASS } from "@/utils/const";
import Button from "@/components/global/button";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";
import { useFileDownload } from "@/utils/hooks/use-file-download";

const AboutSection = ({ data }) => {
  const { downloadFile, isDownloading, downloadingKey } = useFileDownload();

  if (!data) return null;

  return (
    <section id="about" className="py-6 sm:py-8 lg:py-10 bg-[#fbfcfd] text-slate-800">
      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
              { data?.brand_title && (
                <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-sm border border-slate-100 group relative bg-white">
                  <RenderImage
                    fileKey={data?.brand_title}
                    alt={data?.tag_title || "MABRIX Digital Connect brand showcase"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border border-slate-100 group relative">
                  <RenderImage
                    fileKey={data?.image1}
                    alt="MABRIX SEO and analytics strategy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border border-slate-100 group relative">
                  <RenderImage
                    fileKey={data?.image2}
                    alt="MABRIX creative and web development"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

              <div className="lg:col-span-6 flex flex-col items-start ">
                <SectionHeading
                  tag_title={data?.tag_title}
                  title_dark={data?.title_dark}
                  title_light={data?.title_light}
                  desc={data?.desc}
                  className="w-full"
                  descClassName="text-slate-600 text-justify"
                />

                <div className="flex flex-wrap items-center gap-3 ">
                  {data?.values?.[0] && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs lg:text-base font-semibold border border-slate-200">
                      <ShieldIcon className="text-amber-500" size={15} />
                      <span>{data?.values?.[0]}</span>
                    </div>
                  )}
                  {data?.values?.[1] && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs lg:text-base font-semibold border border-slate-200">
                      <CheckIcon className="text-emerald-500" size={15} />
                      <span>{data?.values?.[1]}</span>
                    </div>
                  )}
                  {data?.values?.[2] && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs lg:text-base font-semibold border border-slate-200">
                      <LeafIcon className="text-blue-500" size={15} />
                      <span>{data?.values?.[2]}</span>
                    </div>
                  )}
                </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    {data?.ctaProfile && (
                      <Button
                        onClick={(e) => {
                          e.preventDefault();
                          downloadFile(data?.ctaProfileLink, "MABRIX-Company-Profile.pdf");
                        }}
                        loading={isDownloading && downloadingKey === data?.ctaProfileLink}
                        variant="blue"
                        leftIcon={<DownloadIcon size={16} />}
                      >
                        {data?.ctaProfile}
                      </Button>
                    )}

                    {data?.ctaPortfolio && (
                      <Button
                        onClick={(e) => {
                            if (
                              data?.ctaPortfolioLink &&
                              (data.ctaPortfolioLink.endsWith(".pdf") || !data.ctaPortfolioLink.startsWith("/"))
                            ) {
                              e.preventDefault();
                              downloadFile(data?.ctaPortfolioLink, "MABRIX-Portfolio.pdf");
                            }
                          }
                        }
                        href={data?.ctaPortfolioLink}
                        target="_blank"
                        variant="outline"
                        rightIcon={<ArrowRightIcon size={16} />}
                      >
                        {data?.ctaPortfolio}
                      </Button>
              )}
                </div>
              </div>
            </div>
          </div>
        </section>
        );
};

        export default AboutSection;
