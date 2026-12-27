import React, { useState } from "react";
import { PlusIcon, MinusIcon } from "@animateicons/react/lucide";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import StructuredData from "@/components/global/structured-data";
import { buildFaqSchema } from "@/utils/schema";

const FaqSection = ({ data }) => {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  if (!data) return null;
  const content = data;
  const items = Array.isArray(content?.card)
    ? content.card
    : Array.isArray(content?.faq)
      ? content.faq
      : Array.isArray(content?.items)
        ? content.items
        : Array.isArray(content?.faqs)
          ? content.faqs
          : [];
  if (items.length === 0) return null;
  const half = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, half);
  const rightItems = items.slice(half);
  const faqSchema = buildFaqSchema(items);

  const renderFaqCard = (item, idx, offset = 0) => {
    const itemId = item.id ?? offset + idx;
    const isOpen = openId === itemId;
    return (
      <div
        key={itemId}
        className={`bg-white rounded-2xl border transition-all duration-200 p-3 sm:p-5 ${isOpen
            ? "border-amber-500 shadow-md ring-2 ring-amber-400/20"
            : "border-slate-300 hover:border-slate-400 shadow-xs hover:shadow-md"
          }`}
      >
        <button
          type="button"
          onClick={() => toggleItem(itemId)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between text-left cursor-pointer group gap-3 sm:gap-4 select-none"
        >
          <span className="flex items-center gap-3 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-[#1b1969] text-amber-400 text-xs font-extrabold flex items-center justify-center shrink-0">
              {offset + idx + 1}
            </span>
            <span
              className={`text-xs sm:text-sm md:text-base font-bold tracking-tight leading-snug transition-colors ${isOpen
                  ? "text-amber-600"
                  : "text-[#1b1969] group-hover:text-amber-600"
                }`}
            >
              {item.question || item.ques}
            </span>
          </span>

          <span
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen
                ? "bg-[#1b1969] text-white border-[#1b1969] shadow-sm"
                : "bg-blue-50 text-blue-700 border-blue-200/90 group-hover:bg-[#1b1969] group-hover:text-white group-hover:border-[#1b1969]"
              }`}
          >
            {isOpen ? (
              <MinusIcon size={18} className="text-white" />
            ) : (
              <PlusIcon size={18} className="text-blue-700 group-hover:text-white transition-colors" />
            )}
          </span>
        </button>

        <div
          className={`grid transition-all duration-300 ease-in-out ${isOpen
              ? "grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-slate-200"
              : "grid-rows-[0fr] opacity-0"
            }`}
        >
          <div className="overflow-hidden">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium text-justify">
              {item.answer || item.ans}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="faq" className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
      <StructuredData id="faq-schema" data={faqSchema} />
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={content.tag_title}
          title_dark={content.title_dark}
          title_light={content.title_light}
          desc={content.desc}
          align="center"
          className="mb-8 sm:mb-10 text-center mx-auto max-w-7xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-start">
          <div className="flex flex-col gap-4 lg:gap-5">
            {leftItems.map((item, idx) => renderFaqCard(item, idx, 0))}
          </div>
          <div className="flex flex-col gap-4 lg:gap-5">
            {rightItems.map((item, idx) => renderFaqCard(item, idx, half))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
