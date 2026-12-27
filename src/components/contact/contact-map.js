import React from "react";
import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

export default function ContactMap({ data }) {
  const mapData = data || {};
  if (!mapData.embed_url && !mapData.address && !mapData.company_name) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-white border-t border-slate-200/80">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={mapData.tag_title}
          title_dark={mapData.title_dark}
          title_light={mapData.title_light}
          desc={mapData.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="bg-slate-50 rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-md">
          {/* Top map info bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                <RenderIcon name={mapData.icon} size={20} />
              </div>
              <div>
                {mapData.company_name && (
                  <h4 className="text-sm sm:text-base font-bold text-[#1b1969]">{mapData.company_name}</h4>
                )}
                {mapData.address && <p className="text-xs text-slate-600 font-medium">{mapData.address}</p>}
              </div>
            </div>

            {mapData.map_link && mapData.button_text && (
              <a
                href={mapData.map_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#131943] text-amber-400 hover:bg-[#1b1969] text-xs font-bold shadow-xs transition-colors shrink-0"
              >
                <span>{mapData.button_text}</span>
                <RenderIcon name={mapData.button_icon} size={13} />
              </a>
            )}
          </div>

          {/* Official Google Maps Iframe */}
          {mapData.embed_url && (
            <div className="w-full h-80 sm:h-96 lg:h-[460px] rounded-2xl overflow-hidden shadow-inner border border-slate-200 bg-slate-200">
              <iframe
                title={mapData.company_name || mapData.address || "Map"}
                src={mapData.embed_url}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
