import React, { useState } from "react";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  TruckIcon,
  ExternalLinkIcon,
  CircleCheckIcon,
} from "@animateicons/react/lucide";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";

const CONTACT_ICONS = {
  phone: PhoneIcon,
  email: MailIcon,
  office: MapPinIcon,
  warehouse: TruckIcon,
};

const Contactus = ({ data }) => {
  if (!data) return null;
  const content = data;
  const cards = Array.isArray(content?.cards) ? content.cards : [];
  const formConfig = content?.form || {};
  const interests = Array.isArray(formConfig.interests) ? formConfig.interests : [];

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    city: "",
    interest: interests[0] || "Home Rooftop Solar (PM Surya Ghar)",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber) return;
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-5 sm:py-10 bg-[#fbfcfd] text-slate-800">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={content.tag_title}
          title_dark={content.title_dark}
          title_light={content.title_light}
          desc={content.desc}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            {cards.map((card, idx) => {
              const Icon = CONTACT_ICONS[card.type] || PhoneIcon;
              return (
                <div
                  key={card.id || idx}
                  className="bg-white rounded-2xl p-3 sm:p-5 border border-slate-200/80 shadow-xs flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1b1969] text-amber-400 flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {card.label}
                    </span>
                    {card.href ? (
                      <a
                        href={card.href}
                        className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors mt-1"
                      >
                        {card.primary}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1 leading-relaxed">
                        {card.primary}
                      </p>
                    )}
                    {card.secondary && (
                      <span className="text-xs font-semibold text-slate-500 mt-0.5">
                        {card.secondary}
                      </span>
                    )}
                    {card.mapUrl && (
                      <a
                        href={card.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#1b1969] hover:underline mt-2"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLinkIcon size={12} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 w-full">
            <div className="bg-white rounded-3xl p-3 sm:p-6 lg:p-8 shadow-xl border border-slate-200/80 border-t-4 border-t-amber-400">
              <h3 className="text-xl font-bold text-[#1b1969] tracking-tight mb-5">
                {formConfig.title || "Request a Free Solar Site Assessment"}
              </h3>

              {isSubmitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <CircleCheckIcon size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-[#1b1969] mb-1">
                    Thank You!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
                    We received your details. Our solar engineer will reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b1969] focus:ring-1 focus:ring-[#1b1969]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.mobileNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, mobileNumber: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b1969] focus:ring-1 focus:ring-[#1b1969]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      City / Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmedabad, Surat, Rajkot"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b1969] focus:ring-1 focus:ring-[#1b1969]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Interested In
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b1969] focus:ring-1 focus:ring-[#1b1969] bg-white cursor-pointer"
                    >
                      {interests.map((opt, idx) => (
                        <option key={idx} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl bg-[#1b1969] hover:bg-amber-400 hover:text-[#1b1969] text-white font-bold text-sm transition-all duration-300 shadow-sm cursor-pointer mt-2"
                  >
                    Submit Solar Assessment Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;
