import dynamic from "next/dynamic";
import HeroBanner from "@/components/home/hero-banner";
import { getPage } from "@/api/pages";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";

const ServicesMarquee = dynamic(() => import("@/components/home/services-marquee"));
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

export default function HomePage({ data }) {
  const isSectionActive = (key) => {
    if (!data?.sectionStatus) return true;
    const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    return data.sectionStatus[key] !== false && data.sectionStatus[camelKey] !== false;
  };

  return (
    <>
      <Seo {...getSeoProps(data)} />
      <div className="overflow-x-clip w-full">
        {isSectionActive("hero-banner") && <HeroBanner data={data?.heroBanner} />}
        {isSectionActive("services-marquee") && <ServicesMarquee data={data?.servicesMarquee} />}
        {isSectionActive("about-section") && <AboutSection data={data?.aboutSection} />}
        {isSectionActive("energy-as-a-service") && <EnergyAsAServiceSection data={data?.energyAsAService} />}
        {isSectionActive("environment-impact") && <EnvironmentImpactSection data={data?.environmentImpact} />}
        {isSectionActive("product-option") && <ProductOption data={data?.productOption} />}
        {isSectionActive("products-section") && <ProductsSection data={data?.productsSection} />}
        {isSectionActive("why-choose-us") && <WhyChooseUsSection data={data?.whyChooseUs} />}
        {isSectionActive("trust-badges") && <TrustBadgesBar data={data?.trustBadges} />}
        {isSectionActive("gov-schemes") && <GovSchemeCards data={data?.govSchemes} />}
        {isSectionActive("solar-calculator") && <SolarCalculator data={data?.solarCalculator} />}
        {isSectionActive("solar-journey") && <SolarJourneySection data={data?.solarJourney} />}
        {isSectionActive("portfolio-slider") && <PortfolioSlider data={data?.portfolioSlider} />}
        {isSectionActive("testimonials-slider") && <TestimonialsSlider data={data?.testimonialsSlider} />}
        {isSectionActive("latest-blogs") && <LatestBlogsSection data={data?.latestBlogs} />}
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
