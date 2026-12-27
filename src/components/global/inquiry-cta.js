import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/global/section-heading";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";
import { useSettings } from "@/utils/settings-context";

// Consultation call-to-action driven by the page `inquiry` section (admin: "Consultation CTA").
// Contact icons / link come from labels.inquiry_* and the header CTA link in Settings.
export default function InquiryCta({ data, labels = {} }) {
  const { header } = useSettings();
  if (!data) return null;
  const { badge, tag_title, title_dark, title_light, desc, phone, email, address, officeAddress, button_text } = data;
  const location = address || officeAddress;
  if (!tag_title && !title_dark && !title_light && !desc && !button_text) return null;

  const contactRows = [
    phone && { icon: labels.inquiry_phone_icon, text: phone, href: `tel:${String(phone).replace(/[^\d+]/g, "")}` },
    email && { icon: labels.inquiry_email_icon, text: email, href: `mailto:${email}` },
    location && { icon: labels.inquiry_address_icon, text: location },
  ].filter(Boolean);

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-slate-900 to-[#101438] text-white relative overflow-hidden">
      <div className={CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              tag_title={tag_title || badge}
              title_dark={title_dark}
              title_light={title_light}
              desc={desc}
              titleClassName="!text-white"
              descClassName="!text-slate-200"
              mb="mb-0"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {contactRows.map((row, idx) => {
              const Content = (
                <span className="flex items-start gap-3 text-sm font-semibold text-slate-100">
                  <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <RenderIcon name={row.icon} size={16} />
                  </span>
                  <span className="pt-1.5">{row.text}</span>
                </span>
              );
              return row.href ? (
                <a key={idx} href={row.href} className="hover:text-amber-300 transition-colors">
                  {Content}
                </a>
              ) : (
                <div key={idx}>{Content}</div>
              );
            })}

            {button_text && header?.ctaLink && (
              <Link
                href={header.ctaLink}
                className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg transition-colors w-fit"
              >
                {button_text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
