import React, { useState } from "react";
import { CheckIcon, ClockIcon, CopyIcon, MailIcon, MapPinIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";

const CareerApplyCta = ({ data, selectedRole = "", onClearRole }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const subject = selectedRole ? `Application for ${selectedRole}` : data?.subject;
  const mailtoHref = data?.email
    ? `mailto:${data.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
    : undefined;

  const infoRows = [
    data?.email && { Icon: MailIcon, text: data.email, href: mailtoHref },
    (data?.phone || data?.timing) && { Icon: ClockIcon, text: data?.phone || data?.timing },
    data?.address && { Icon: MapPinIcon, text: data.address },
  ].filter(Boolean);

  const handleCopyEmail = () => {
    if (!data?.email) return;
    navigator.clipboard?.writeText(data.email).then(() => setCopied(true)).catch(() => { });
  };

  return (
    <section id="career-apply" className="py-6 lg:py-10 bg-white">
      <div className={CONTAINER_CLASS}>
        <div className="bg-gradient-to-r from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-3xl p-4 sm:p-8 lg:p-10 relative overflow-hidden shadow-lg border border-amber-400/20">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
            <div className="flex-1 min-w-0">
              <SectionHeading
                data={data}
                align="left"
                mb="mb-4"
                titleClassName="!text-white !text-xl sm:!text-3xl tracking-tight"
                descClassName="!text-slate-200 !text-xs sm:!text-sm !font-semibold !text-justify sm:!text-left"
              />

              {selectedRole && (
                <div className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-bold">
                  <span>Role: {selectedRole}</span>
                  {onClearRole && (
                    <button
                      type="button"
                      onClick={onClearRole}
                      className="text-white/75 hover:text-white underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-100">
                {infoRows.map(({ Icon, text, href }, idx) => {
                  const content = (
                    <span className="inline-flex items-center gap-2">
                      <Icon size={15} className="text-amber-400 shrink-0" />
                      <span className="break-all">{text}</span>
                    </span>
                  );

                  return href ? (
                    <a
                      key={idx}
                      href={href}
                      className="hover:text-amber-300 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <span key={idx}>{content}</span>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:justify-end items-center gap-2.5 sm:gap-3 shrink-0">
              {mailtoHref && data?.button_text && (
                <a
                  href={mailtoHref}
                  className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-amber-400 text-[#1b1969] hover:bg-white font-bold text-xs sm:text-sm text-center transition-all shadow-md"
                >
                  {data.button_text}
                </a>
              )}

              {data?.email && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onBlur={() => setCopied(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm text-center transition-all cursor-pointer"
                >
                  {copied ? <CheckIcon size={15} className="text-emerald-400" /> : <CopyIcon size={15} />}
                  <span>{copied ? "Copied" : "Copy Email"}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div >
    </section >
  );
};

export default CareerApplyCta;
