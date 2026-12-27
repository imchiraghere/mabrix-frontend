import { useEffect, useState } from "react";
import { useSettings } from "@/utils/settings-context";
import {
  COOKIE_STORAGE_KEY,
  CookieBannerCard,
  getCookiePositionStyle,
  getInitialCookieConsent,
} from "./cookie-banner-designs";

export default function CookieConsent() {
  const { socials } = useSettings();
  const config = getInitialCookieConsent(socials?.cookie_consent);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!config.is_active) {
      setVisible(false);
      return;
    }

    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.version === config.consent_version && parsed?.status) {
          return;
        }
      }
    } catch {
      // Ignore storage access errors and show the banner.
    }

    const timer = window.setTimeout(() => {
      setClosing(false);
      setVisible(true);
    }, Math.max(0, Number(config.delay_ms) || 0));

    return () => window.clearTimeout(timer);
  }, [config.is_active, config.consent_version, config.delay_ms]);

  const persistChoice = (status, preferences) => {
    try {
      window.localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({
          status,
          preferences,
          version: config.consent_version,
          timestamp: new Date().toISOString(),
        })
      );
      window.dispatchEvent(
        new CustomEvent("mabrix:cookie-consent", {
          detail: { status, preferences },
        })
      );
    } catch {
      // Ignore storage errors.
    }

    setClosing(true);
    window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 280);
  };

  if (!config.is_active || !visible) return null;

  const isFullBarDesign = config.design === 8;
  const posClass = getCookiePositionStyle(config.position, isFullBarDesign);

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className={`fixed z-[9990] ${posClass} ${closing ? "ck-exit" : config.animation}`}
    >
      <CookieBannerCard
        config={config}
        onAccept={(prefs) => persistChoice("accepted", prefs)}
        onReject={(prefs) => persistChoice("rejected", prefs)}
        onSavePreferences={(prefs) => persistChoice("custom", prefs)}
      />
    </div>
  );
}
