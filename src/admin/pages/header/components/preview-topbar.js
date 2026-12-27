import React from "react";
import { RenderIcon } from "../../../components/icon-selector";
import cx from "../../../utils/tailwind-merge";

export default function PreviewTopbar({ topbar, header, footer }) {
  const isActive = topbar?.is_active !== false;

  const helplinePhone = topbar?.helplinePhone ?? header?.helplinePhone ?? "";
  const helplineLabel = topbar?.helplineLabel ?? header?.helplineLabel ?? "";
  const helplineIcon = topbar?.helplineIcon ?? header?.helplineIcon ?? "PhoneIcon";

  const tollFree = topbar?.tollFree ?? header?.tollFree ?? "";
  const tollFreeLabel = topbar?.tollFreeLabel ?? header?.tollFreeLabel ?? "";
  const tollFreeIcon = topbar?.tollFreeIcon ?? header?.tollFreeIcon ?? "PhoneIcon";

  const email = topbar?.email || footer?.contact?.email || "";
  const emailIcon = topbar?.emailIcon ?? header?.emailIcon ?? "MailIcon";

  const showSocials = topbar?.show_socials !== false;
  const rawSocials = Array.isArray(topbar?.socials)
    ? topbar.socials
    : Array.isArray(footer?.socials)
      ? footer.socials
      : [];
  const socials = showSocials ? rawSocials : [];

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xs">
      <div
        className={cx(
          "bg-[#101438] text-white text-xs font-semibold transition-opacity duration-200",
          !isActive && "opacity-40 grayscale"
        )}
      >
        <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-slate-200">
            {helplinePhone && (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[#ffbe18] inline-flex">
                  <RenderIcon name={helplineIcon} size={13} />
                </span>
                <span>
                  {helplineLabel ? `${helplineLabel} ` : ""}
                  {helplinePhone}
                </span>
              </span>
            )}

            {tollFree && (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[#ffbe18] inline-flex">
                  <RenderIcon name={tollFreeIcon} size={13} />
                </span>
                <span>
                  {tollFreeLabel ? `${tollFreeLabel} ` : ""}
                  {tollFree}
                </span>
              </span>
            )}

            {email && (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[#ffbe18] inline-flex">
                  <RenderIcon name={emailIcon} size={13} />
                </span>
                <span>{email}</span>
              </span>
            )}

            {!helplinePhone && !tollFree && !email && (
              <span className="text-slate-400 italic text-[11px]">
                No contact info configured yet — click &ldquo;Edit Subheader&rdquo; to add.
              </span>
            )}
          </div>

          {socials.length > 0 && (
            <div className="flex flex-wrap items-center gap-3.5 text-slate-300">
              {socials.map((social, idx) => (
                <span
                  key={social?.id ?? social?.name ?? idx}
                  className="inline-flex items-center gap-1 text-[11px] whitespace-nowrap"
                >
                  <span className="text-[#ffbe18] inline-flex">
                    <RenderIcon name={social?.icon} size={12} />
                  </span>
                  <span>{social?.name}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="h-[3.5px] w-full gradient-line-loop" />
      </div>

      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
            Hidden on Live Website
          </span>
        </div>
      )}
    </div>
  );
}
