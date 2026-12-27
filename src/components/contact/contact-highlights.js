import React from "react";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

export default function ContactHighlights({ data }) {
  const items = Array.isArray(data?.items) ? data.items.filter((item) => item?.text) : [];
  if (items.length === 0) return null;

  return (
    <section className="py-4 bg-white border-b border-slate-200/80">
      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-2.5 py-2">
              <RenderIcon name={item.icon} size={20} className="text-amber-500 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-[#1b1969] text-left ">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
