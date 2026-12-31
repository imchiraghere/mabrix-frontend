import dynamic from "next/dynamic";
import HeroBanner from "@/components/home/hero-banner";
import { getPage } from "@/api/pages";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { resolveSectionOrder } from "@/utils/section-order";
import ScrollReveal from "@/components/global/scroll-reveal";

const ServicesMarquee = dynamic(() => import("@/components/home/services-marquee"));
const ToolsOrbitSection = dynamic(() => import("@/components/home/tools-orbit-section"));
const AboutSection = dynamic(() => import("@/components/home/about-section"));
const EnergyAsAServiceSection = dynamic(() => import("@/components/home/energy-as-a-service"));
const EnvironmentImpactSection = dynamic(() => import("@/components/home/environment-impact"));
const ProductOption = dynamic(() => import("@/components/home/product-option"));
const WhyChooseUsSection = dynamic(() => import("@/components/home/why-choose-us-section"));
const TrustBadgesBar = dynamic(() => import("@/components/home/trust-badges-bar"));
const ProductsSection = dynamic(() => import("@/components/home/products-section"));
const PortfolioSlider = dynamic(() => import("@/components/home/portfolio-slider"));
const TestimonialsSlider = dynamic(() => import("@/components/home/testimonials-slider"));
const LatestBlogsSection = dynamic(() => import("@/components/home/latest-blogs-section"));
const GovSchemeCards = dynamic(() => import("@/components/home/gov-scheme-cards"));
const SolarCalculator = dynamic(() => import("@/components/home/solar-calculator"));
const SolarJourneySection = dynamic(() => import("@/components/home/solar-journey-section"));

const DEFAULT_HOME_SECTION_ORDER = [
  "hero-banner",
  "services-marquee",
  "tools-orbit",
  "about-section",
  "energy-as-a-service",
  "environment-impact",
  "product-option",
  "products-section",
  "why-choose-us",
  "trust-badges",
  "gov-schemes",
  "solar-calculator",
  "solar-journey",
  "portfolio-slider",
  "testimonials-slider",
  "latest-blogs",
];

const SECTION_REVEAL_VARIANTS = {
  "services-marquee": { variant: "fade-down", stagger: false },
  "tools-orbit": { variant: "zoom-in", stagger: false },
  "about-section": { variant: "slide-left", stagger: true },
  "energy-as-a-service": { variant: "fade-up", stagger: true },
  "environment-impact": { variant: "slide-right", stagger: true },
  "product-option": { variant: "blur-rise", stagger: true },
  "products-section": { variant: "zoom-in", stagger: true },
  "why-choose-us": { variant: "tilt-up", stagger: true },
  "trust-badges": { variant: "fade-up", stagger: true },
  "gov-schemes": { variant: "slide-left", stagger: true },
  "solar-calculator": { variant: "slide-right", stagger: true },
  "solar-journey": { variant: "blur-rise", stagger: true },
  "portfolio-slider": { variant: "zoom-in", stagger: false },
  "testimonials-slider": { variant: "fade-up", stagger: false },
  "latest-blogs": { variant: "slide-left", stagger: true },
};

export default function HomePage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    return data.sectionStatus[key] !== false && data.sectionStatus[camelKey] !== false;
  };

  const sectionOrder = resolveSectionOrder(
    data?.sectionOrder,
    DEFAULT_HOME_SECTION_ORDER
  );

  const sectionMap = {
    "hero-banner": <HeroBanner data={data?.heroBanner} />,
    "services-marquee": <ServicesMarquee data={data?.servicesMarquee} />,
    "tools-orbit": <ToolsOrbitSection data={data?.toolsOrbit} />,
    "about-section": <AboutSection data={data?.aboutSection} />,
    "energy-as-a-service": <EnergyAsAServiceSection data={data?.energyAsAService} />,
    "environment-impact": <EnvironmentImpactSection data={data?.environmentImpact} />,
    "product-option": <ProductOption data={data?.productOption} />,
    "products-section": <ProductsSection data={data?.productsSection} />,
    "why-choose-us": <WhyChooseUsSection data={data?.whyChooseUs} />,
    "trust-badges": <TrustBadgesBar data={data?.trustBadges} />,
    "gov-schemes": <GovSchemeCards data={data?.govSchemes} />,
    "solar-calculator": <SolarCalculator data={data?.solarCalculator} />,
    "solar-journey": <SolarJourneySection data={data?.solarJourney} />,
    "portfolio-slider": <PortfolioSlider data={data?.portfolioSlider} />,
    "testimonials-slider": <TestimonialsSlider data={data?.testimonialsSlider} />,
    "latest-blogs": <LatestBlogsSection data={data?.latestBlogs} />,
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />
      <div className="overflow-x-clip w-full">
        {sectionOrder.map((key) => {
          if (!isSectionActive(key) || !sectionMap[key]) return null;
          // Hero renders immediately above the fold without scroll gating
          if (key === "hero-banner") {
            return <div key={key}>{sectionMap[key]}</div>;
          }
          const reveal = SECTION_REVEAL_VARIANTS[key] || {
            variant: "fade-up",
            stagger: true,
          };
          return (
            <ScrollReveal
              key={key}
              variant={reveal.variant}
              staggerChildren={reveal.stagger}
            >
              {sectionMap[key]}
            </ScrollReveal>
          );
        })}
        {/* {isSectionActive("faq-section") && <FaqSection data={data?.faqSection} />} */}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  let data = null;

  try {
    const res = await getPage("home");
    data = res?.data || null;
  } catch { }

  return {
    props: {
      data,
    },
  };
}
