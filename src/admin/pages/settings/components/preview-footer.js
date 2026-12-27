import React from "react";
import RenderImage from "../../../components/render-image";
import { RenderIcon } from "../../../components/icon-selector";
import { PhoneIcon, MailIcon, MapPinIcon } from "@animateicons/react/lucide";

function SectionTitle({ children }) {
  if (!children) return null;
  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="w-1.5 h-4 bg-[#ffbe18] rounded-full inline-block" />
      <h4 className="text-sm sm:text-base font-bold text-white tracking-wider">
        {children}
      </h4>
    </div>
  );
}

function FooterContactItem({ icon, fallbackIcon, title, children }) {
  return (
    <div className="group flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-[#ffbe18]/10 border border-[#ffbe18]/25 text-[#ffbe18] flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#ffbe18] group-hover:text-[#0c1033] group-hover:scale-105">
        <RenderIcon name={icon} size={16} fallback={fallbackIcon} />
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        {title && (
          <span className="text-xs font-bold text-[#ffbe18] transition-colors">
            {title}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}

export default function PreviewFooter({ data, logo }) {
  const footer = data || {};
  const contact = footer.contact || {};
  const address = footer.address || {};
  const quickLinks = Array.isArray(footer.quick_links) ? footer.quick_links : [];
  const legalLinks = Array.isArray(footer.legal_links) ? footer.legal_links : [];
  const socials = Array.isArray(footer.socials) ? footer.socials : [];
  const phones = Array.isArray(contact.phones) ? contact.phones : [];
  const addressCards = Array.isArray(address.cards)
    ? address.cards
    : [address.corporate, address.warehouse].filter(Boolean);

  return (
    <div className="bg-[#0c1033] text-white rounded-2xl border border-white/10 shadow-lg pb-5 relative overflow-hidden">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18]" />

      {footer.watermarkText && (
        <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 text-5xl sm:text-7xl lg:text-8xl font-black text-white/[0.035] select-none pointer-events-none tracking-tighter uppercase leading-none whitespace-nowrap z-0">
          {footer.watermarkText}
        </div>
      )}

      <div className="pt-6 sm:pt-8 px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 pb-6 border-b border-slate-800/80">
          {/* Column 1: About & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start gap-2.5">
            <div className="flex flex-col gap-2.5">
              {logo && (
                <div className="bg-white rounded-xl p-1 inline-flex items-center justify-center w-fit shadow-md">
                  <RenderImage
                    fileKey={logo}
                    alt={footer.about?.title || "Footer Logo"}
                    className="h-10 w-auto object-contain"
                  />
                </div>
              )}
              {footer.about?.title && (
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[#ffbe18] rounded-full inline-block" />
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-wider">
                    {footer.about.title}
                  </h4>
                </div>
              )}
            </div>

            {(footer.about?.description || footer.aboutBlurb || footer.about_text) && (
              <p className="text-xs font-semibold text-slate-300 leading-relaxed text-justify">
                {footer.about?.description || footer.aboutBlurb || footer.about_text}
              </p>
            )}

            {socials.length > 0 && (
              <div className="flex items-center gap-2.5 pt-1.5 flex-wrap">
                {socials.map((s, idx) => (
                  <a
                    key={s.id || s.href || s.url || idx}
                    href={s.url || s.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name || s.icon}
                    className="w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={s.color ? { color: s.color, borderColor: `${s.color}50` } : undefined}
                  >
                    <RenderIcon name={s.icon || "GlobeIcon"} size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 & 3 */}
          <div className="grid grid-cols-2 gap-4 md:contents">
            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <SectionTitle>{footer.quick_links_title || "Quick Links"}</SectionTitle>
              <div className="flex flex-col gap-2">
                {quickLinks.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-[#ffbe18] transition-all duration-200 w-fit cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 group-hover:bg-[#ffbe18] transition-colors shrink-0" />
                    <span className="relative pb-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#ffbe18] group-hover:after:w-full after:transition-all after:duration-300">
                      {item.title || item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Get in Touch */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <SectionTitle>{contact.title || "Get in Touch"}</SectionTitle>
              <div className="flex flex-col gap-3">
                {phones.length > 0 && (
                  <FooterContactItem
                    icon={contact.phoneIcon}
                    fallbackIcon={PhoneIcon}
                    title={contact.phoneTitle || "Call Us"}
                  >
                    <div className="flex flex-col text-xs font-semibold text-slate-300">
                      {phones.map((phone, idx) => (
                        <span key={idx} className="hover:text-white transition-colors">
                          {phone}
                        </span>
                      ))}
                    </div>
                  </FooterContactItem>
                )}

                {contact.tollFree && (
                  <FooterContactItem
                    icon={contact.tollFreeIcon}
                    fallbackIcon={PhoneIcon}
                    title={contact.tollFreeTitle || "Toll Free"}
                  >
                    <span className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">
                      {contact.tollFree}
                    </span>
                  </FooterContactItem>
                )}

                {contact.email && (
                  <FooterContactItem
                    icon={contact.emailIcon}
                    fallbackIcon={MailIcon}
                    title={contact.emailTitle || "Email Us"}
                  >
                    <span className="text-xs font-semibold text-slate-300 hover:text-white transition-colors break-all">
                      {contact.email}
                    </span>
                  </FooterContactItem>
                )}
              </div>
            </div>
          </div>

          {/* Column 4: Address Cards */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <SectionTitle>{address.title || "Visit Us"}</SectionTitle>
            <div className="flex flex-col gap-2.5">
              {addressCards.map((card, idx) => (
                <div
                  key={idx}
                  className="group bg-white/[0.04] border border-white/10 rounded-2xl p-3 flex flex-col gap-1.5 hover:border-[#ffbe18]/40 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#ffbe18]/10 border border-[#ffbe18]/25 text-[#ffbe18] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#ffbe18] group-hover:text-[#0c1033]">
                      <RenderIcon
                        name={card.icon || address.icon}
                        size={14}
                        fallback={MapPinIcon}
                      />
                    </div>
                    <span className="text-xs font-bold text-white group-hover:text-[#ffbe18] transition-colors">
                      {card.title || `Address #${idx + 1}`}
                    </span>
                  </div>
                  {card.text && (
                    <span className="text-[11px] font-semibold text-slate-300 leading-relaxed line-clamp-3">
                      {card.text}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-xs font-semibold text-slate-400">
          <div>{footer.copyright || footer.copyright_text}</div>
          {legalLinks.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              {legalLinks.map((item, idx) => (
                <span key={idx} className="hover:text-white transition-colors cursor-default">
                  {item.title || item.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
