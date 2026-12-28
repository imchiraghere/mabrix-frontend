import "@/styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import "react-quill-new/dist/quill.snow.css";
import "@/admin/index.css";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import TopBar from "@/layouts/topbar";
import Navbar from "@/layouts/navbar";
import PageLoader from "@/components/global/page-loader";
import AnalyticsScripts from "@/components/global/analytics-scripts";
import StructuredData from "@/components/global/structured-data";
import { buildGlobalSchemas } from "@/utils/schema";
import { SettingsProvider } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";
import { getSettings } from "@/api/settings";

const Footer = dynamic(() => import("@/layouts/footer"));
const ScrollToTop = dynamic(() => import("@/layouts/scroll-to-top"), { ssr: false });
const WhatsAppWidget = dynamic(() => import("@/components/global/whatsapp-widget"), { ssr: false });
const CookieConsent = dynamic(() => import("@/components/global/cookie-consent"), { ssr: false });
const WelcomePopup = dynamic(() => import("@/components/global/welcome-popup"), { ssr: false });
const AdminShell = dynamic(() => import("@/admin/admin-shell"), { ssr: false });

const PLUS_JAKARTA_STYLE = { fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif' };
const MANROPE_STYLE = { fontFamily: '"Manrope", ui-sans-serif, system-ui, sans-serif' };

let clientSettings = null;

export default function App({ Component, pageProps, settings }) {
  const router = useRouter();
  const isAdminRoute = router.pathname.startsWith("/admin");
  const isAdminLogin = router.pathname === "/admin/login";

  const isBrowser = typeof window !== "undefined";
  const [liveSettings, setLiveSettings] = useState(settings || clientSettings);
  const prevWasAdminRef = useRef(isAdminRoute);

  if (isBrowser && settings) clientSettings = settings;
  const activeSettings = isBrowser ? liveSettings || settings || clientSettings : settings;

  // When leaving /admin back to the public site, make sure dark mode is removed and settings are refreshed.
  useEffect(() => {
    if (!isAdminRoute) {
      document.documentElement.classList.remove("dark");
      if (prevWasAdminRef.current) {
        getSettings()
          .then((res) => {
            const fresh = res?.data || null;
            if (fresh) {
              clientSettings = fresh;
              setLiveSettings(fresh);
            }
          })
          .catch(() => {});
      }
    }
    prevWasAdminRef.current = isAdminRoute;
  }, [isAdminRoute]);

  if (isAdminRoute) {
    const adminFavicon =
      resolveFileUrl(activeSettings?.brand_assets?.favicon) ||
      "/assets/images/logo/mabrix-logo.png";

    return (
      <>
        <Head>
          <meta key="robots" name="robots" content="noindex, nofollow" />
          <title key="title">MABRIX Admin Portal</title>
          <link key="icon" rel="icon" href={adminFavicon} />
        </Head>
        <div style={MANROPE_STYLE}>
          <AdminShell isLoginPage={isAdminLogin}>
            <Component {...pageProps} />
          </AdminShell>
        </div>
      </>
    );
  }

  return (
    <SettingsProvider settings={activeSettings}>
      <div className="min-h-screen flex flex-col bg-white" style={PLUS_JAKARTA_STYLE}>
        <PageLoader />
        <StructuredData id="global-schema" data={buildGlobalSchemas(activeSettings || {})} />
        <AnalyticsScripts />
        <TopBar />
        <Navbar />
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        <Footer />
        <ScrollToTop />
        <WhatsAppWidget />
        <CookieConsent />
        <WelcomePopup />
      </div>
    </SettingsProvider>
  );
}

App.getInitialProps = async ({ Component, ctx }) => {
  const pageProps = Component.getInitialProps ? await Component.getInitialProps(ctx) : {};

  let settings = null;
  if (typeof window === "undefined") {
    if (ctx?.req?.__mabrixSettings !== undefined) {
      settings = ctx.req.__mabrixSettings;
    } else {
      try {
        const res = await getSettings();
        settings = res?.data || null;
      } catch {
        settings = null;
      }
      if (ctx?.req) ctx.req.__mabrixSettings = settings;
    }
  } else {
    settings = clientSettings;
  }

  return { pageProps, settings };
};
