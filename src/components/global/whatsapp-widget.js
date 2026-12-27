import dynamic from "next/dynamic";
import { useSettings } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";
import { trackEvent } from "@/utils/analytics";

const FloatingWhatsApp = dynamic(
  () => import("react-floating-whatsapp").then((mod) => mod.FloatingWhatsApp),
  { ssr: false }
);

export default function WhatsAppWidget() {
  const { socials, brand_assets: brand } = useSettings();
  const widget = socials?.floating_whatsapp;

  if (!widget?.phone_number || widget.is_active === false) return null;

  return (
    <FloatingWhatsApp
      phoneNumber={widget.phone_number}
      accountName={widget.account_name}
      avatar={resolveFileUrl(widget.avatar || brand?.headerLogo) || undefined}
      statusMessage={widget.status_message}
      chatMessage={widget.chat_message}
      placeholder={widget.placeholder}
      notification={widget.notification === true}
      allowClickAway
      allowEsc
      onSubmit={() => trackEvent("contact_click", { method: "whatsapp", location: "floating_widget" })}
    />
  );
}
