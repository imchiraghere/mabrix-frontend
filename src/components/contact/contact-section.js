import React from "react";
import SectionHeading from "@/components/global/section-heading";
import ContactInfo from "./contact-info";
import ContactForm from "./contact-form";
import { CONTAINER_CLASS } from "@/utils/const";

export default function ContactSection({ data, contactInfo, contactForm }) {
  const isInfoVisible = contactInfo !== null;
  const isFormVisible = contactForm !== null;

  const infoData = isInfoVisible ? (contactInfo || data?.contactInfo) : null;
  const formData = isFormVisible ? (contactForm || data?.contactForm) : null;

  if (!infoData && !formData) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={infoData?.tag_title}
          title_dark={infoData?.title_dark}
          title_light={infoData?.title_light}
          desc={infoData?.desc}
          align="center"
          className="max-w-7xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-start">
          {infoData && (
            <div className={`${formData ? "lg:col-span-5" : "lg:col-span-12 max-w-2xl mx-auto"} w-full`} >
              <ContactInfo data={infoData} />
            </div>
          )}
          {formData && (
            <div className={`${infoData ? "lg:col-span-7" : "lg:col-span-12 max-w-3xl mx-auto"} w-full`}>
              <ContactForm data={formData} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
