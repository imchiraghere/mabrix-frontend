import React from "react";
import { useRouter } from "next/router";
import Tag from "@/components/global/tag";
import Breadcrumb from "@/components/global/breadcrumb";
import RenderImage from "@/components/global/render-image";
import { CONTAINER_CLASS } from "@/utils/const";

const PageBanner = ({ data = {}, variant, varient, align }) => {
  const router = useRouter();

  const {
    tag_title,
    tag_icon,
    title_dark,
    title_light,
    desc,
    breadcrumb,
    bg_img,
    bgImage,
    bgVideo,
    className = "",
    children,
  } = data || {};

  const resolvedVariant =
    variant || varient || align || data?.variant || data?.varient || data?.align || "left";
  const isCenter = resolvedVariant === "center";
  const mediaKey = bg_img || bgImage || bgVideo;

  const breadcrumbItems =
    breadcrumb && breadcrumb.length > 0
      ? breadcrumb
      : router?.asPath
        ? router.asPath
          .split("?")[0]
          .split("#")[0]
          .split("/")
          .filter(Boolean)
          .map((seg, idx, arr) => ({
            label:
              seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " "),
            link:
              idx < arr.length - 1
                ? `/${arr.slice(0, idx + 1).join("/")}`
                : undefined,
          }))
        : [];

  return (
    <section
      className={`relative overflow-hidden bg-slate-950 min-h-[340px] sm:min-h-[380px] lg:min-h-[420px] py-8 sm:py-12 lg:py-16 flex items-center justify-center text-white ${className}`.trim()}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <RenderImage
          fileKey={mediaKey}
          alt={title_dark || "Page Banner"}
          className="w-full h-full object-cover scale-105 transition-transform duration-1000"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isCenter
            ? "radial-gradient(ellipse 80% 75% at 50% 52%, rgba(6, 10, 28, 0.68) 0%, rgba(6, 10, 28, 0.42) 50%, rgba(6, 10, 28, 0.12) 78%, transparent 100%)"
            : "linear-gradient(90deg, rgba(6, 10, 28, 0.78) 0%, rgba(6, 10, 28, 0.52) 42%, rgba(6, 10, 28, 0.15) 75%, transparent 100%)",
        }}
      />

      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-slate-950/30 to-transparent pointer-events-none" />

      <div
        className={`absolute top-1/2 -translate-y-1/2 w-72 sm:w-96 md:w-[600px] h-60 sm:h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none ${isCenter ? "left-1/2 -translate-x-1/2" : "left-0"
          }`}
      />

      <div className={`relative z-10 w-full ${CONTAINER_CLASS}`}>
        <div
          className={`flex flex-col ${isCenter
            ? "max-w-7xl mx-auto items-center text-center px-2 sm:px-4"
            : "items-start text-left"
            }`}
        >
          {breadcrumbItems.length > 0 && (
            <Breadcrumb
              items={breadcrumbItems}
              homeLabel={data?.breadcrumbHome || undefined}
              className={`mb-4 sm:mb-5 ${isCenter ? "justify-center" : "justify-start"}`}
            />
          )}

          {tag_title && (
            <Tag
              text={tag_title}
              icon={tag_icon}
              dotClassName="!w-2.5 !h-2.5 rounded-full"
            />
          )}

          {(title_dark || title_light) && (
            <h1
              className={`text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white my-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${isCenter ? "" : "max-w-4xl"
                }`.trim()}
            >
              {title_dark}
              {title_dark && title_light && " "}
              {title_light && (
                <span className="text-[#ffbe18]">
                  {title_light}
                </span>
              )}
            </h1>
          )}

          {desc && (
            <p
              className={`text-sm sm:text-base md:text-lg lg:text-left text-justify text-slate-100 font-medium leading-relaxed max-w-3xl sm:max-w-4xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] ${isCenter ? "mx-auto" : ""
                }`.trim()}
            >
              {desc}
            </p>
          )}

          {children}

          <div className="w-20 sm:w-32 h-1 rounded-full gradient-line-animated mt-4 sm:mt-6 shadow-[0_0_14px_rgba(255,190,24,0.45)]" />
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
