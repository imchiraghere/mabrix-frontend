import React from "react";
import Link from "next/link";
import { HouseIcon, ChevronRightIcon } from "@animateicons/react/lucide";
import StructuredData from "@/components/global/structured-data";
import { buildBreadcrumbSchema } from "@/utils/schema";
import { getSiteUrl } from "@/utils/seo";
import { useSettings } from "@/utils/settings-context";
import { BREADCRUMB_HOME_LABEL, PAGES_SLUG } from "@/utils/const";

const Breadcrumb = ({
  items = [],
  homeLabel = BREADCRUMB_HOME_LABEL,
  homeLink = PAGES_SLUG.HOME,
  className = "",
}) => {
  const settings = useSettings();
  const displayItems = (items || [])?.filter(
    (item) =>
      item?.label &&
      item?.label?.toLowerCase?.() !== homeLabel?.toLowerCase?.() &&
      item?.link !== homeLink
  );

  const schemaData =
    displayItems?.length > 0
      ? buildBreadcrumbSchema({
        items: displayItems,
        homeLabel,
        baseUrl: getSiteUrl(settings),
      })
      : null;

  return (
    <>
      <StructuredData id="breadcrumb-schema" data={schemaData} />
      <nav
        aria-label="Breadcrumb"
        className={`w-full block leading-relaxed text-xs sm:text-sm lg:text-base text-slate-200 font-semibold ${className}`.trim()}
      >
        <Link
          href={homeLink}
          className="inline-flex items-center gap-1.5 align-middle text-slate-200 hover:text-amber-400 transition-colors drop-shadow-sm"
        >
          <HouseIcon className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{homeLabel}</span>
        </Link>

        {
          displayItems?.map((item, index) => {
            const isLast = index === displayItems?.length - 1;

            return (
              <React.Fragment key={index}>
                <ChevronRightIcon className="inline-block w-4 h-4 mx-1.5 text-slate-300 align-middle" />
                {item?.link && !isLast ? (
                  <Link
                    href={item?.link}
                    className="inline align-middle text-slate-200 hover:text-amber-400 transition-colors drop-shadow-sm break-words"
                  >
                    {item?.label}
                  </Link>
                ) : (
                  <span className="inline align-middle text-amber-400 font-bold drop-shadow-sm break-words">
                    {item?.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
      </nav >
    </>
  );
};

export default Breadcrumb;
