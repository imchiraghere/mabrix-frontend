import Link from "next/link";
import Seo from "@/layouts/seo";
import RenderIcon from "@/components/global/render-icon";
import { useSettings } from "@/utils/settings-context";
import { CONTAINER_CLASS, PAGES_SLUG, POPULAR_DESTINATIONS } from "@/utils/const";
import { ArrowRightIcon, ArrowUpRightIcon, HouseIcon, LayersIcon, MailIcon, PhoneIcon, ZapIcon } from "@animateicons/react/lucide";

export default function Custom404() {
  const { header, footer } = useSettings();
  const phone = header?.helplinePhone || "CONTACT_PHONE_TO_CONFIRM";
  const email = footer?.contact?.email || "CONTACT_EMAIL_TO_CONFIRM";

  return (
    <>
      <Seo
        noindex
        title="404 - Page Not Found | MABRIX Digital Connect"
        description="The page you are looking for does not exist or has been moved. Explore MABRIX Digital Connect services, industries, or return to our homepage."
        keywords="404, page not found, mabrix digital connect, digital marketing agency"
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] text-slate-800 py-6 sm:py-10 lg:py-14 border-b border-slate-200/80">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 md:w-[600px] h-72 sm:h-96 md:h-[600px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className={`relative z-10 w-full ${CONTAINER_CLASS}`}>
          <div className="max-w-3xl mx-auto text-center px-2 sm:px-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-300/60 text-amber-800 text-xs font-bold tracking-wide mb-3 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>Error 404 · Page Not Found</span>
            </div>

            <div className="relative mb-3 sm:mb-4">
              <div className="flex items-center justify-center font-extrabold tracking-tight select-none">
                <span className="text-6xl sm:text-8xl md:text-9xl lg:text-[130px] font-black text-[#1b1969] leading-none">
                  4
                </span>
                <div className="mx-1 sm:mx-3 flex items-center justify-center">
                  <span className="text-6xl sm:text-8xl md:text-9xl lg:text-[130px] font-black text-amber-500 leading-none inline-block animate-bounce">
                    0
                  </span>
                </div>
                <span className="text-6xl sm:text-8xl md:text-9xl lg:text-[130px] font-black text-[#1b1969] leading-none">
                  4
                </span>
              </div>
            </div>

            <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#1b1969] leading-tight mb-2 sm:mb-3">
              Oops! This Page <span className="text-amber-500">Cannot Be Found</span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-semibold leading-relaxed max-w-2xl mx-auto mb-5 sm:mb-8">
              The link you followed may be broken, removed, or moved to a new route. Let&rsquo;s get you back on track with our digital marketing resources.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              <Link
                href={PAGES_SLUG.HOME}
                className="inline-flex items-center justify-center gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl bg-[#1b1969] hover:bg-[#252285] text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-950/15 transition-all duration-300 hover:-translate-y-0.5"
              >
                <HouseIcon size={16} className="text-amber-400 shrink-0" />
                <span>Back to Homepage</span>
              </Link>

              <Link
                href={PAGES_SLUG.PRODUCTS}
                className="inline-flex items-center justify-center gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#1b1969] text-xs sm:text-sm font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <ZapIcon size={16} className="shrink-0" />
                <span>Digital Services</span>
              </Link>

              <Link
                href={PAGES_SLUG.SITEMAP}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs sm:text-sm font-bold shadow-2xs transition-all duration-300 hover:-translate-y-0.5"
              >
                <LayersIcon size={16} className="text-slate-500 shrink-0" />
                <span>View Sitemap</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 sm:mb-6 border-b border-slate-200">
              <div>
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#1b1969]">
                  Popular Destinations
                </h2>
                <p className="text-xs text-slate-500 font-semibold">
                  Quick links to our most visited digital marketing pages and resources
                </p>
              </div>

              <Link
                href={PAGES_SLUG.SITEMAP}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1b1969] hover:text-amber-600 transition-colors shrink-0"
              >
                <span>Full Directory</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {
                POPULAR_DESTINATIONS.map((dest, idx) => (
                  <Link
                    key={idx}
                    href={dest.href}
                    className="group bg-white rounded-2xl p-3 sm:p-5 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#1b1969] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-amber-400 group-hover:text-[#1b1969] transition-colors">
                          <RenderIcon name={dest.icon} size={18} />
                        </div>
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 text-[10px] font-bold border border-amber-300/40">
                          {dest.badge}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors mb-1 leading-snug">
                        {dest.title}
                      </h3>

                      <p className="text-xs text-slate-600 font-semibold leading-relaxed line-clamp-2 text-justify">
                        {dest.desc}
                      </p>
                    </div>

                    <div className="pt-2.5 mt-2.5 sm:pt-3 sm:mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-600 group-hover:text-amber-700">
                      <span>Explore</span>
                      <ArrowUpRightIcon
                        size={14}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </div>
                  </Link>
                ))}
            </div>

            <div className="mt-4 sm:mt-8 p-3 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm md:text-base font-bold text-[#1b1969] mb-0.5">
                  Looking for a tailored digital growth strategy?
                </p>
                <p className="text-xs text-slate-600 font-semibold">
                  Connect directly with our international digital marketing team.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 shrink-0">
                <a
                  href={`tel:${String(phone).replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b1969] hover:bg-[#252285] text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <PhoneIcon size={14} className="text-amber-400" />
                  <span>{phone}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold transition-colors"
                >
                  <MailIcon size={14} className="text-slate-600" />
                  <span>Email Support</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
