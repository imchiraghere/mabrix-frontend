import { useState, useRef } from "react";
import Link from "next/link";
import { getIconComponent } from "@/components/global/icon-helper";
import { CONTAINER_CLASS } from "@/utils/const";
import { useSettings } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";
import { normalizePhone } from "@/utils/format";

function SectionTitle({ children }) {
  if (!children) return null;
  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="w-1.5 h-4 bg-[#ffbe18] rounded-full inline-block" />
      <h4 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wider">{children}</h4>
    </div>
  );
}

function FooterContactItem({ icon, title, children }) {
  const iconRef = useRef(null);
  const Icon = getIconComponent(icon);

  return (
    <div
      onMouseEnter={() => iconRef.current?.startAnimation?.()}
      onMouseLeave={() => iconRef.current?.stopAnimation?.()}
      className="group flex items-start gap-3 cursor-pointer"
    >
      <div className="w-9 h-9 rounded-xl bg-[#ffbe18]/10 border border-[#ffbe18]/25 text-[#ffbe18] flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#ffbe18] group-hover:text-[#0c1033] group-hover:scale-105">
        {Icon && <Icon ref={iconRef} size={16} />}
      </div>
      <div className="flex flex-col gap-0.5">
        {title && <span className="text-xs md:text-sm font-bold text-[#ffbe18] transition-colors">{title}</span>}
        {children}
      </div>
    </div>
  );
}

function FooterAddressCard({ icon, title, href, text }) {
  const iconRef = useRef(null);
  const Icon = getIconComponent(icon);
  const Wrapper = href ? Link : "div";
  const wrapperProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Wrapper
      {...wrapperProps}
      onMouseEnter={() => iconRef.current?.startAnimation?.()}
      onMouseLeave={() => iconRef.current?.stopAnimation?.()}
      className="group bg-white/[0.04] border border-white/10 rounded-2xl p-3 sm:p-4 flex flex-col gap-1.5 hover:border-[#ffbe18]/40 hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[#ffbe18]/10 border border-[#ffbe18]/25 text-[#ffbe18] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#ffbe18] group-hover:text-[#0c1033] group-hover:scale-105">
          {Icon && <Icon ref={iconRef} size={14} />}
        </div>
        {title && (
          <span className="text-xs md:text-sm font-bold text-white group-hover:text-[#ffbe18] transition-colors">
            {title}
          </span>
        )}
      </div>
      {text && (
        <span className="text-xs md:text-sm font-semibold text-slate-300 group-hover:text-white transition-colors leading-relaxed">
          {text}
        </span>
      )}
    </Wrapper>
  );
}

function FooterSocialButton({ icon, href, color, name }) {
  const iconRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const Icon = getIconComponent(icon);

  if (!href || href === "#") return null;

  const customStyle = color
    ? {
      color: isHovered ? color : undefined,
      borderColor: isHovered ? `${color}80` : undefined,
      backgroundColor: isHovered ? `${color}25` : undefined,
    }
    : undefined;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name || "Social link"}
      onMouseEnter={() => {
        setIsHovered(true);
        iconRef.current?.startAnimation?.();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        iconRef.current?.stopAnimation?.();
      }}
      style={customStyle}
      className="w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      title={name}
    >
      {Icon && <Icon ref={iconRef} size={16} />}
    </Link>
  );
}

const Footer = () => {
  const { footer, brand_assets: brand } = useSettings();
  if (!footer || footer.is_active === false) return null;

  const contact = footer.contact || {};
  const address = footer.address || {};
  const logo = resolveFileUrl(brand?.footerLogo);
  const quickLinks = Array.isArray(footer.quick_links) ? footer.quick_links : [];
  const legalLinks = Array.isArray(footer.legal_links) ? footer.legal_links : [];
  const socials = Array.isArray(footer.socials) ? footer.socials : [];
  const phones = Array.isArray(contact.phones) ? contact.phones : [];

  return (
    <footer data-track-location="footer" className="bg-[#0c1033] text-white pb-6 relative overflow-hidden">
      <div className="h-[3px] w-full gradient-line-loop" />

      {footer.watermarkText && (
        <div className="absolute left-1/2 -bottom-2 sm:-bottom-4 -translate-x-1/2 text-[12vw] sm:text-[14vw] lg:text-[14vw] font-black text-white/[0.035] select-none pointer-events-none tracking-tighter uppercase leading-none whitespace-nowrap z-0">
          {footer.watermarkText}
        </div>
      )}

      <div className={`pt-4 sm:pt-10 ${CONTAINER_CLASS} relative z-10`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-6 pb-4 sm:pb-10 border-b border-slate-800/80">
          <div className="lg:col-span-4 flex flex-col items-start gap-2">
            <div className="flex flex-col gap-2.5">
              {logo && (
                <div className="bg-white rounded-xl p-1 inline-flex items-center justify-center w-fit shadow-md">
                  <img src={logo} alt={footer.about?.title || ""} className="h-10 w-auto object-contain" />
                </div>
              )}
              {footer.about?.title && (
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[#ffbe18] rounded-full inline-block" />
                  <h4 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wider">{footer.about.title}</h4>
                </div>
              )}
            </div>

            {footer.about?.description && (
              <p className="text-xs md:text-sm font-semibold text-slate-300 leading-relaxed text-justify">
                {footer.about.description}
              </p>
            )}

            <div className="flex items-center gap-2.5 pt-2">
              {socials.map((social, idx) => (
                <FooterSocialButton
                  key={social.id || social.href || idx}
                  icon={social.icon}
                  href={social.href || social.url}
                  color={social.color}
                  name={social.name}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:contents">
            <div className="lg:col-span-2 flex flex-col gap-3">
              <SectionTitle>{footer.quick_links_title}</SectionTitle>
              <div className="flex flex-col gap-2.5">
                {quickLinks.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.url || "#"}
                    className="group flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-300 hover:text-[#ffbe18] transition-all duration-200 w-fit"
                  >
                    <span className="relative flex items-center justify-center w-4 h-4 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500 group-hover:opacity-0 group-hover:scale-0 transition-all duration-200" />
                      <svg
                        viewBox="0 0 16 10"
                        fill="none"
                        className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 stroke-[#ffbe18] stroke-[2] stroke-linecap-round stroke-linejoin-round"
                      >
                        <line x1="1" y1="5" x2="14" y2="5" />
                        <polyline points="10 1 14 5 10 9" />
                      </svg>
                    </span>
                    <span className="relative pb-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#ffbe18] group-hover:after:w-full after:transition-all after:duration-300">
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3 sm:gap-4">
              <SectionTitle>{contact.title}</SectionTitle>

              <div className="flex flex-col gap-3 sm:gap-4">
                {phones.length > 0 && (
                  <FooterContactItem icon={contact.phoneIcon} title={contact.phoneTitle}>
                    <div className="flex flex-col text-xs md:text-sm font-semibold text-slate-300">
                      {phones.map((phone) => (
                        <Link
                          key={phone}
                          href={`tel:${normalizePhone(phone)}`}
                          className="hover:text-white transition-colors"
                        >
                          {phone}
                        </Link>
                      ))}
                    </div>
                  </FooterContactItem>
                )}

                {contact.tollFree && (
                  <FooterContactItem icon={contact.tollFreeIcon} title={contact.tollFreeTitle}>
                    <Link
                      href={`tel:${normalizePhone(contact.tollFree)}`}
                      className="text-xs md:text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                    >
                      {contact.tollFree}
                    </Link>
                  </FooterContactItem>
                )}

                {contact.email && (
                  <FooterContactItem icon={contact.emailIcon} title={contact.emailTitle}>
                    <Link
                      href={`mailto:${contact.email}`}
                      className="text-xs md:text-sm font-semibold text-slate-300 hover:text-white transition-colors break-words"
                    >
                      {contact.email}
                    </Link>
                  </FooterContactItem>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3 sm:gap-4">
            <SectionTitle>{address.title}</SectionTitle>

            <div className="flex flex-col gap-3">
              {(Array.isArray(address.cards)
                ? address.cards
                : [address.corporate, address.warehouse].filter(Boolean)
              ).map((card, idx) => (
                <FooterAddressCard
                  key={idx}
                  icon={card.icon || address.icon}
                  title={card.title}
                  href={card.mapUrl}
                  text={card.text}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center sm:text-left text-xs md:text-sm font-semibold text-slate-400">
          <div>{footer.copyright}</div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {legalLinks.map((item, idx) => (
              <Link key={idx} href={item.url || "#"} className="hover:text-white transition-colors">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
