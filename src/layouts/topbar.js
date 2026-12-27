import { useRef } from "react";
import { useSettings } from "@/utils/settings-context";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";

const normalizePhone = (value) => String(value || "").replace(/[^\d+]/g, "");

function TopbarItem({ href, icon, label, className = "", textSize = "text-xs", ...props }) {
  const iconRef = useRef(null);
  return (
    <a
      href={href}
      onMouseEnter={() => iconRef.current?.startAnimation?.()}
      onMouseLeave={() => iconRef.current?.stopAnimation?.()}
      className={`inline-flex items-center gap-1.5 hover:text-[#ffbe18] transition-colors duration-300 group cursor-pointer whitespace-nowrap ${textSize} ${className}`}
      {...props}
    >
      <span className="text-[#ffbe18] shrink-0 transition-transform duration-300 group-hover:scale-110 inline-flex">
        <RenderIcon name={icon} size={13} />
      </span>
      <span className="transition-colors duration-300">{label}</span>
    </a>
  );
}

export default function TopBar() {
  const { header, footer, topbar } = useSettings();

  // Separate Show / Hide control for the Top Small Subheader (independent of Main Header)
  if (topbar?.is_active === false) return null;
  if (!header || header.is_active === false) return null;

  const helplinePhone = topbar?.helplinePhone ?? header?.helplinePhone;
  const helplineLabel = topbar?.helplineLabel ?? header?.helplineLabel;
  const helplineIcon = topbar?.helplineIcon ?? header?.helplineIcon;

  const tollFree = topbar?.tollFree ?? header?.tollFree;
  const tollFreeLabel = topbar?.tollFreeLabel ?? header?.tollFreeLabel;
  const tollFreeIcon = topbar?.tollFreeIcon ?? header?.tollFreeIcon;

  const email = topbar?.email || footer?.contact?.email;
  const emailIcon = topbar?.emailIcon ?? header?.emailIcon;

  const showSocials = topbar?.show_socials !== false;
  const rawSocials = Array.isArray(topbar?.socials)
    ? topbar.socials
    : Array.isArray(footer?.socials)
      ? footer.socials
      : [];
  const socials = showSocials ? rawSocials : [];

  const renderContactItems = () => (
    <>
      {helplinePhone && (
        <TopbarItem
          href={`tel:${normalizePhone(helplinePhone)}`}
          icon={helplineIcon}
          label={`${helplineLabel ? `${helplineLabel} ` : ""}${helplinePhone}`}
        />
      )}
      {tollFree && (
        <TopbarItem
          href={`tel:${normalizePhone(tollFree)}`}
          icon={tollFreeIcon}
          label={`${tollFreeLabel ? `${tollFreeLabel} ` : ""}${tollFree}`}
        />
      )}
      {email && <TopbarItem href={`mailto:${email}`} icon={emailIcon} label={email} />}
    </>
  );

  const renderSocialItems = () =>
    socials.map((social, idx) => (
      <TopbarItem
        key={social?.id ?? social?.name ?? idx}
        href={social?.href || social?.url}
        icon={social?.icon}
        label={social?.name}
        target="_blank"
        rel="noopener noreferrer"
        textSize="text-[11px]"
      />
    ));

  return (
    <div data-track-location="topbar" className="bg-[#101438] text-white text-xs font-semibold">
      <div className="md:hidden overflow-hidden py-2">
        <div
          className="flex w-max items-center animate-marquee"
          style={{ animationDuration: "24s" }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-5 pr-5 text-slate-200">
              {renderContactItems()}
              {renderSocialItems()}
            </div>
          ))}
        </div>
      </div>

      <div className={`hidden md:flex ${CONTAINER_CLASS} py-2 items-center justify-between gap-2`}>
        <div className="flex flex-wrap items-center gap-4 lg:gap-6 text-slate-200">
          {renderContactItems()}
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          {renderSocialItems()}
        </div>
      </div>

      <div className="h-[3.5px] w-full gradient-line-loop" />
    </div>
  );
}
