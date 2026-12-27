import React from "react";
import { MedalIcon } from "@animateicons/react/lucide";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

const TrustBadgesBar = ({ data }) => {
  if (!data) return null;
  const items = Array.isArray(data?.items) ? data.items : [];
  if (items.length === 0) return null;

  return (
    <div className="relative w-full bg-[#101438] border-t-4 border-amber-400 shadow-sm overflow-hidden select-none">
      <div className={`${CONTAINER_CLASS} py-3 sm:py-4`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center lg:justify-around gap-2.5 sm:gap-x-6 sm:gap-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id || idx}
              className="group flex items-center gap-2.5 sm:gap-3 min-w-0 rounded-xl sm:rounded-none bg-white/[0.04] sm:bg-transparent border border-white/10 sm:border-0 px-3 py-2 sm:p-0 text-white transition-transform duration-300 lg:hover:translate-x-0.5"
            >
              <div className="w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 group-hover:bg-amber-400/20 transition-colors">
                <RenderIcon
                  name={item.icon}
                  size={18}
                  className="text-amber-400 group-hover:scale-110 transition-transform duration-300 shrink-0"
                  fallback={MedalIcon}
                />
              </div>
              <span className="text-xs sm:text-sm xl:text-base font-semibold tracking-wide leading-snug break-words min-w-0">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadgesBar;
