import { useEffect } from "react";
import Script from "next/script";
import { useRouter } from "next/router";
import { useSettings } from "@/utils/settings-context";
import { captureAttribution } from "@/utils/utm";
import { getAnalyticsConfig, setAnalyticsConfig, trackLinkClick, trackPageView } from "@/utils/analytics";

export default function AnalyticsScripts() {
  const { events } = useRouter();
  const settings = useSettings();

  const { ga4Id, gtmId, metaPixelId, clarityId } = getAnalyticsConfig(settings);
  const retentionDays = Number(settings.seo?.utm?.utmCookieDays) || 30;

  if (typeof window !== "undefined") {
    setAnalyticsConfig({ ga4Id, gtmId, metaPixelId, clarityId });
  }

  useEffect(() => {
    setAnalyticsConfig({ ga4Id, gtmId, metaPixelId, clarityId });
  }, [ga4Id, gtmId, metaPixelId, clarityId]);

  useEffect(() => {
    const capture = () => captureAttribution({ retentionDays });
    capture();

    let rafId = null;
    const onRouteChange = (url) => {
      capture();
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        trackPageView(url);
      });
    };

    events.on("routeChangeComplete", onRouteChange);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      events.off("routeChangeComplete", onRouteChange);
    };
  }, [events, retentionDays]);

  useEffect(() => {
    const onClick = (event) => trackLinkClick(event.target.closest?.("a[href]"));
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
      <>
        {ga4Id && (
        <Script
          id="raysteeds-ga4-src"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
        />
        )}
        {ga4Id && (
        <Script
          id="raysteeds-ga4-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', '${ga4Id}');
            `,
          }}
        />
        )}

        {gtmId && (
        <Script
          id="raysteeds-gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
        )}

        {metaPixelId && (
        <Script
          id="raysteeds-meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');
            `,
          }}
        />
        )}

        {clarityId && (
        <Script
          id="raysteeds-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${clarityId}");
            `,
          }}
        />
        )}
    </>
  );
}
