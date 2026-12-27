import { useMemo, useState } from "react";
import { SendIcon } from "@animateicons/react/lucide";
import Button from "@/components/global/button";
import SectionHeading from "@/components/global/section-heading";
import Tag from "@/components/global/tag";
import RenderIcon from "@/components/global/render-icon";
import Selector from "@/components/global/selector";
import {
  FormFieldError,
  FormFieldLabel,
  FormInput,
  FormPhoneInput,
  FormSuccessState,
  FormTextarea,
} from "@/components/global/form-controls";
import {
  CONTAINER_CLASS,
  SCHEME_INQUIRY_EMPTY_FORM,
  SCHEME_INQUIRY_INPUT_CLASS,
  SCHEME_INQUIRY_LABEL_CLASS,
  SCHEME_REQUIRED_FIELD_LABELS,
  SCHEME_REQUIRED_FIELDS,
  SCHEME_SELECTOR_CLASS,
  FORM_INPUT_ERROR_CLASS
} from "@/utils/const";
import { submitLeadQuery } from "@/api/contact";
import { getContactHref } from "@/utils/format";
import { getCityOptions, getCountryOptions, getDefaultCityForState, getStateOptions } from "@/utils/location";
import { buildSchemeLeadPayload } from "@/utils/scheme-lead";
import { getStoredAttribution } from "@/utils/utm";
import { trackEvent } from "@/utils/analytics";

const normalizeSchemeOptions = (options, fallbackTitle, fallbackSlug) => {
  const map = new Map();
  (Array.isArray(options) ? options : []).forEach((opt) => {
    const title = String(typeof opt === "string" ? opt : opt?.title || "").trim();
    if (title && !map.has(title)) {
      map.set(title, {
        title,
        slug: typeof opt === "string" ? "" : String(opt?.slug_url || "").trim(),
      });
    }
  });
  if (map.size === 0 && String(fallbackTitle || "").trim()) {
    const title = String(fallbackTitle).trim();
    map.set(title, { title, slug: fallbackSlug || "" });
  }
  return Array.from(map.values());
};

const SchemeInquiry = ({
  selectedSchemeTitle = "",
  schemeOptions = [],
  inquiryData = null,
  schemeSlug = "",
}) => {
  const options = useMemo(
    () => normalizeSchemeOptions(schemeOptions, selectedSchemeTitle, schemeSlug),
    [schemeOptions, selectedSchemeTitle, schemeSlug]
  );

  const [formData, setFormData] = useState(SCHEME_INQUIRY_EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const countryOptions = useMemo(() => getCountryOptions(), []);
  const stateOptions = useMemo(() => getStateOptions(formData.country), [formData.country]);
  const cityOptions = useMemo(
    () => getCityOptions(formData.country, formData.state),
    [formData.country, formData.state]
  );

  if (!inquiryData) return null;

  const defaultScheme = options.some((o) => o.title === selectedSchemeTitle)
    ? selectedSchemeTitle
    : options[0]?.title || "";
  const activeScheme = options.some((o) => o.title === formData.scheme)
    ? formData.scheme
    : defaultScheme;

  const fields = inquiryData?.form?.fields || {};
  const isFieldRequired = (key) => Boolean(fields[key]?.required ?? SCHEME_REQUIRED_FIELDS[key]);

  const updateForm = (patch) => {
    setFormData((prev) => ({ ...prev, ...patch }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      Object.keys(patch).forEach((k) => {
        if (next[k]) delete next[k];
      });
      return next;
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {};
    const valuesMap = { ...formData, consumer: formData.consumerNumber, scheme: activeScheme };
    const disabledByContext = {
      state: stateOptions.length === 0,
      city: stateOptions.length > 0 && cityOptions.length === 0,
      scheme: options.length === 0,
    };

    for (const [key, fallbackLabel] of SCHEME_REQUIRED_FIELD_LABELS) {
      if (!disabledByContext[key] && isFieldRequired(key) && !String(valuesMap[key] || "").trim()) {
        nextErrors[key] = `${fields[key]?.label || fallbackLabel} is required.`;
      }
    }

    const rawEmail = String(formData.email || "").trim();
    if (!nextErrors.email && rawEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const rawPhone = String(formData.phone || "").trim();
    if (!nextErrors.phone && rawPhone && !/^\d{10}$/.test(rawPhone)) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage("");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const attribution = getStoredAttribution();
      const res = await submitLeadQuery(
          buildSchemeLeadPayload({ ...formData, scheme: activeScheme })
        );
      trackEvent("generate_lead", {
        lead_type: "scheme_inquiry",
        scheme: activeScheme,
        utm_source: attribution.utm_source || "direct",
        utm_medium: attribution.utm_medium || "none",
        utm_campaign: attribution.utm_campaign || "none",
      });
      setSuccessMessage(res?.data?.data?.message || "");
      setSubmitted(true);
      setFormData({ ...SCHEME_INQUIRY_EMPTY_FORM, scheme: activeScheme });
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        inquiryData?.form?.error_text ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="scheme-inquiry" className="py-6 sm:py-8 lg:py-10 bg-white relative overflow-hidden" >
      <div className={CONTAINER_CLASS}>
        <div className="bg-gradient-to-br from-slate-950 via-[#1b1969] to-slate-900 rounded-3xl p-3 sm:p-8 lg:p-14 text-white shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-5 flex flex-col items-start">
              <SectionHeading
                tag_title={inquiryData?.tag_title}
                color="#ffbe18"
                title_dark={inquiryData?.title_dark}
                title_light={inquiryData?.title_light}
                desc={inquiryData?.desc}
                titleClassName="!text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight"
                descClassName="!text-slate-300 !text-xs sm:!text-sm md:!text-base font-medium leading-relaxed !text-justify"
                mb="mb-4"
              />

              <div className="w-16 sm:w-20 h-1 rounded-full gradient-line-animated mb-3 sm:mb-6 lg:mb-8 shadow-[0_0_12px_rgba(255,190,24,0.35)]" />

              {inquiryData?.items?.length > 0 && (
                <div className="space-y-3.5 w-full">
                  {inquiryData.items.map((item, idx) => {
                    const href = getContactHref(item?.desc);
                    const iconColor = item?.color || "#ffbe18";
                    const Wrapper = href ? "a" : "div";

                    return (
                      <Wrapper
                        key={item?.id || idx}
                        href={href || undefined}
                        className="group/item flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-lg shadow-sm"
                      >
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ease-in-out group-hover/item:scale-110 shadow-sm"
                          style={{
                            backgroundColor: `${iconColor}25`,
                            color: iconColor,
                          }}
                        >
                          <RenderIcon name={item?.icon} size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          {item?.title && (
                            <span className="text-xs text-slate-400 group-hover/item:text-amber-200 block font-semibold transition-colors duration-300">
                              {item.title}
                            </span>
                          )}
                          {item?.desc && (
                            <span className="text-xs sm:text-sm md:text-base font-bold text-white group-hover/item:text-amber-300 transition-colors duration-300 block break-words">
                              {item.desc}
                            </span>
                          )}
                        </div>
                      </Wrapper>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white text-slate-800 rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-500 ease-in-out hover:shadow-[0_20px_50px_-12px_rgba(255,190,24,0.22)]">
              <div className="h-1.5 w-full gradient-line-animated" />

              <div className="p-3 sm:p-6 lg:p-10">
                {(inquiryData?.form?.tag_title ||
                  inquiryData?.form?.title_dark ||
                  inquiryData?.form?.title_light ||
                  inquiryData?.form?.desc) && (
                    <div className="mb-6">
                      {inquiryData?.form?.tag_title && (
                        <Tag text={inquiryData.form.tag_title} color="#f59e0b" className="mb-3" />
                      )}
                      {(inquiryData?.form?.title_dark || inquiryData?.form?.title_light) && (
                        <h3 className="text-xl sm:text-2xl font-bold text-[#1b1969] tracking-tight">
                          {inquiryData?.form?.title_dark}
                          {inquiryData?.form?.title_dark && inquiryData?.form?.title_light ? " " : ""}
                          {inquiryData?.form?.title_light && (
                            <span className="gradient-text">{inquiryData.form.title_light}</span>
                          )}
                        </h3>
                      )}
                      {inquiryData?.form?.desc && (
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-semibold text-justify">
                          {inquiryData.form.desc}
                        </p>
                      )}
                    </div>
                  )}

                {submitted ? (
                  <FormSuccessState
                    title={inquiryData?.form?.success_title || "Inquiry Received Successfully!"}
                    description={
                      successMessage ||
                      inquiryData?.form?.success_desc ||
                      "Thank you! Our solar expert will call you shortly to assist with your scheme application and calculate your subsidy."
                    }
                    buttonText={inquiryData?.form?.reset_button_text || "Submit Another Inquiry"}
                    onReset={() => {
                      setSubmitted(false);
                      setSuccessMessage("");
                      setFieldErrors({});
                    }}
                  />
                ) : (
                  <form noValidate onSubmit={handleFormSubmit} className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <FormInput
                        type="text"
                        name="first_name"
                        label={fields.first_name?.label || "First Name"}
                        labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                        className={SCHEME_INQUIRY_INPUT_CLASS}
                        required={isFieldRequired("first_name")}
                        value={formData.first_name}
                        onChange={(e) => updateForm({ first_name: e.target.value })}
                        placeholder={fields.first_name?.placeholder || "Enter first name"}
                        error={fieldErrors.first_name}
                      />

                      <FormInput
                        type="text"
                        name="last_name"
                        label={fields.last_name?.label || "Last Name"}
                        labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                        className={SCHEME_INQUIRY_INPUT_CLASS}
                        required={isFieldRequired("last_name")}
                        value={formData.last_name}
                        onChange={(e) => updateForm({ last_name: e.target.value })}
                        placeholder={fields.last_name?.placeholder || "Enter last name"}
                        error={fieldErrors.last_name}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormInput
                        type="email"
                        name="email"
                        label={fields.email?.label || "Email Address"}
                        labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                        className={SCHEME_INQUIRY_INPUT_CLASS}
                        required={isFieldRequired("email")}
                        value={formData.email}
                        onChange={(e) => updateForm({ email: e.target.value })}
                        placeholder={fields.email?.placeholder || "Enter your email"}
                        error={fieldErrors.email}
                      />

                      <FormPhoneInput
                        name="phone"
                        label={fields.phone?.label || "Phone Number"}
                        labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                        wrapperClassName="border-slate-200 hover:border-amber-400/70 focus-within:border-amber-500 focus-within:ring-4 focus-within:ring-amber-500/15 bg-slate-50/50 focus-within:bg-white"
                        prefixClassName="text-[#1b1969]"
                        inputClassName="w-full px-4 py-3 text-xs sm:text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                        required={isFieldRequired("phone")}
                        value={formData.phone}
                        onChange={(e) =>
                          updateForm({ phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
                        }
                        placeholder={fields.phone?.placeholder || "10-digit mobile number"}
                        error={fieldErrors.phone}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <FormFieldLabel
                          label={fields.country?.label || "Country"}
                          required={isFieldRequired("country")}
                          className={SCHEME_INQUIRY_LABEL_CLASS}
                        />
                        <Selector
                          value={formData.country}
                          onChange={(val) => updateForm({ country: val, state: "", city: "" })}
                          options={countryOptions.map((c) => ({ label: c.name, value: c.name }))}
                          placeholder={fields.country?.placeholder || "Select Country"}
                          searchable
                          className="w-full"
                          triggerClassName={`${SCHEME_SELECTOR_CLASS} ${fieldErrors.country ? FORM_INPUT_ERROR_CLASS : ""}`}
                          ariaLabel={fields.country?.label || "Country"}
                        />
                        <FormFieldError message={fieldErrors.country} />
                      </div>

                      <div>
                        <FormFieldLabel
                          label={fields.state?.label || "State"}
                          required={stateOptions.length > 0 && isFieldRequired("state")}
                          className={SCHEME_INQUIRY_LABEL_CLASS}
                        />
                        <Selector
                          value={formData.state}
                          onChange={(val) =>
                            updateForm({ state: val, city: getDefaultCityForState(formData.country, val) })
                          }
                          disabled={stateOptions.length === 0}
                          options={stateOptions.map((s) => ({ label: s.name, value: s.name }))}
                          placeholder={
                            stateOptions.length > 0
                              ? fields.state?.placeholder || "Select State"
                              : "No states available"
                          }
                          searchable
                          className="w-full"
                          triggerClassName={`${SCHEME_SELECTOR_CLASS} ${fieldErrors.state ? FORM_INPUT_ERROR_CLASS : ""}`}
                          ariaLabel={fields.state?.label || "State"}
                        />
                        <FormFieldError message={fieldErrors.state} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <FormFieldLabel
                          label={fields.city?.label || "City"}
                          required={(cityOptions.length > 0 || stateOptions.length === 0) && isFieldRequired("city")}
                          className={SCHEME_INQUIRY_LABEL_CLASS}
                        />
                        {formData.state && cityOptions.length === 0 ? (
                          <FormInput
                            type="text"
                            name="city"
                            className={SCHEME_INQUIRY_INPUT_CLASS}
                            value={formData.city}
                            onChange={(e) => updateForm({ city: e.target.value })}
                            placeholder={fields.city?.placeholder || "Enter City"}
                            error={fieldErrors.city}
                          />
                        ) : (
                          <>
                            <Selector
                              value={formData.city}
                              onChange={(val) => updateForm({ city: val })}
                              disabled={!formData.state || cityOptions.length === 0}
                              options={cityOptions.map((c) => ({ label: c.name, value: c.name }))}
                              placeholder={
                                !formData.state
                                  ? "Select State first"
                                  : fields.city?.placeholder || "Select City"
                              }
                              searchable
                              className="w-full"
                              triggerClassName={`${SCHEME_SELECTOR_CLASS} ${fieldErrors.city ? FORM_INPUT_ERROR_CLASS : ""}`}
                              ariaLabel={fields.city?.label || "City"}
                            />
                            <FormFieldError message={fieldErrors.city} />
                          </>
                        )}
                      </div>

                      <div>
                        <FormFieldLabel
                          label={fields.scheme?.label || "Selected Scheme"}
                          required={isFieldRequired("scheme")}
                          className={SCHEME_INQUIRY_LABEL_CLASS}
                        />
                        <Selector
                          value={activeScheme}
                          onChange={(val) => updateForm({ scheme: val })}
                          disabled={options.length === 0}
                          options={options.map((opt) => ({ label: opt.title, value: opt.title }))}
                          placeholder={fields.scheme?.placeholder || "Select a scheme"}
                          searchable={options.length > 4}
                          className="w-full"
                          triggerClassName={`${SCHEME_SELECTOR_CLASS} ${fieldErrors.scheme ? FORM_INPUT_ERROR_CLASS : ""}`}
                          ariaLabel={fields.scheme?.label || "Selected Scheme"}
                        />
                        <FormFieldError message={fieldErrors.scheme} />
                      </div>
                    </div>

                    <FormInput
                      type="text"
                      name="consumerNumber"
                      label={fields.consumer?.label}
                      labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                      className={SCHEME_INQUIRY_INPUT_CLASS}
                      required={isFieldRequired("consumer")}
                      value={formData.consumerNumber}
                      onChange={(e) => updateForm({ consumerNumber: e.target.value })}
                      placeholder={fields.consumer?.placeholder || ""}
                      error={fieldErrors.consumer}
                    />

                    <FormTextarea
                      name="message"
                      rows={3}
                      label={fields.message?.label}
                      labelClassName={SCHEME_INQUIRY_LABEL_CLASS}
                      className={`${SCHEME_INQUIRY_INPUT_CLASS} resize-y`}
                      required={isFieldRequired("message")}
                      value={formData.message}
                      onChange={(e) => updateForm({ message: e.target.value })}
                      placeholder={fields.message?.placeholder || ""}
                      error={fieldErrors.message}
                    />

                    {errorMessage && (
                      <div
                        role="alert"
                        className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="blue"
                        size="lg"
                        fullWidth
                        disabled={isSubmitting}
                        className="font-bold text-xs sm:text-sm shadow-md hover:shadow-lg"
                        rightIcon={<SendIcon className="w-4 h-4" />}
                      >
                        {isSubmitting
                          ? inquiryData?.form?.submitting_text || "Submitting..."
                          : inquiryData?.form?.submit_text || "Submit"}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
};

export default SchemeInquiry;
