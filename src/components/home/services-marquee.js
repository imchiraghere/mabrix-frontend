import { SunIcon, SparklesIcon, ZapIcon } from "@animateicons/react/lucide";

const SEPARATOR_ICONS = [SunIcon, SparklesIcon, ZapIcon];

const ServiceItem = ({ item, index }) => {
  const Icon = SEPARATOR_ICONS[index % SEPARATOR_ICONS.length];
  const label = typeof item === "string" ? item : item?.label || item?.title || "";

  return (
    <span className="flex items-center gap-4 sm:gap-6 shrink-0">
      <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white/95 whitespace-nowrap">
        {label}
      </span>
      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-400/10 text-[#ffbe18] shrink-0">
        <Icon size={12} className="shrink-0" />
      </span>
    </span>
  );
};

export default function ServicesMarquee({ data, items, className = "" }) {
  const rawList = Array.isArray(data?.items) ? data.items : Array.isArray(items) ? items : [];
  if (rawList.length === 0) return null;
  const displayList = [...rawList, ...rawList];

  return (
    <div className={`relative z-20 isolate overflow-hidden bg-[#0c1033] border-y border-slate-800 py-3 sm:py-3.5 select-none ${className}`}>
      <div className="flex items-center gap-6 sm:gap-8 w-max animate-marquee hover:[animation-play-state:paused]">
        {displayList.map((item, index) => (
          <ServiceItem key={`orig-${index}`} item={item} index={index} />
        ))}
        {displayList.map((item, index) => (
          <ServiceItem key={`dup-${index}`} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
