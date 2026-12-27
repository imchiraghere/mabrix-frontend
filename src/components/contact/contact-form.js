import { useMemo, useState } from "react";
import { SendIcon } from "@animateicons/react/lucide";
import Button from "@/components/global/button";
import Tag from "@/components/global/tag";
import Selector from "@/components/global/selector";
import { FormFieldError, FormFieldLabel, FormInput, FormPhoneInput, FormSuccessState, FormTextarea } from "@/components/global/form-controls";
import { submitLeadQuery } from "@/api/contact";
import { buildCrmLeadPayload } from "@/utils/format";
import { CONTACT_EMPTY_FORM, CONTACT_REQUIRED_FIELDS, CONTACT_SELECTOR_TRIGGER_CLASS, FORM_INPUT_ERROR_CLASS } from "@/utils/const";
import { getCityOptions, getCountryOptions, getDefaultCityForState, getStateOptions } from "@/utils/location";
import { getStoredAttribution } from "@/utils/utm";
import { trackEvent } from "@/utils/analytics";

export default function ContactForm({ data }) {
  const [formData, setFormData] = useState(CONTACT_EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const fields = data?.fields || {};
  const isFieldRequired = (key) => Boolean(fields[key]?.required ?? CONTACT_REQUIRED_FIELDS[key]);

  const countryOptions = useMemo(() => getCountryOptions(), []);
  const stateOptions = useMemo(() => getStateOptions(formData.country), [formData.country]);
  const cityOptions = useMemo(
    () => getCityOptions(formData.country, formData.state),
    [formData.country, formData.state]
  );

  const updateFields = (patch) => {
    setFormData((prev) => ({ ...prev, ...patch }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      Object.keys(patch).forEach((k) => {
        if (next[k]) delete next[k];
      });
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {};
    const requiredRules = [
      ["first_name", "First Name", true],
      ["last_name", "Last Name", true],
      ["email", "Email", true],
      ["contact_number", "Phone Number", true],
      ["country", "Country", true],
      ["state", "State", stateOptions.length > 0],
      ["city", "City", true],
      ["message", "Message", true],
    ];

    for (const [key, fallbackLabel, enabled] of requiredRules) {
      if (enabled && isFieldRequired(key) && !String(formData[key] || "").trim()) {
        nextErrors[key] = `${fields[key]?.label || fallbackLabel} is required.`;
      }
    }

    const rawEmail = String(formData.email || "").trim();
    if (!nextErrors.email && rawEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const rawPhone = String(formData.contact_number || "").trim();
    if (!nextErrors.contact_number && rawPhone && !/^\d{10}$/.test(rawPhone)) {
      nextErrors.contact_number = "Please enter a valid 10-digit phone number.";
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
      const description = String(formData.message || "").trim();

      const res = await submitLeadQuery(
        buildCrmLeadPayload({
          ...formData,
          phone: formData.contact_number,
          description,
        })
      );
      trackEvent("generate_lead", {
        lead_type: "contact_form",
        utm_source: attribution.utm_source || "direct",
        utm_medium: attribution.utm_medium || "none",
        utm_campaign: attribution.utm_campaign || "none",
      });
      setSuccessMessage(res?.data?.data?.message || "");
      setIsSubmitted(true);
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        data?.error_text ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-3 sm:p-6 lg:p-7 shadow-xl border border-slate-200/90 border-t-4 border-t-amber-400">
      <div className="mb-6">
        {data?.tag_title && (
          <Tag text={data.tag_title} color="#f59e0b" className="mb-3" />
        )}
        {(data?.title_dark || data?.title || data?.title_light) && (
          <h3 className="text-xl sm:text-2xl font-bold text-[#1b1969] tracking-tight">
            {data?.title_dark ?? data?.title}
            {data?.title_light && (<>{" "}<span className="text-amber-500">{data.title_light}</span></>)}
          </h3>
        )}
        {data?.desc && (<p className="text-xs sm:text-sm text-slate-500 mt-1 font-semibold">{data.desc}</p>)}
      </div>

      {isSubmitted ? (
        <FormSuccessState
          title={data?.success_title || "Enquiry Submitted Successfully!"}
          description={successMessage || data?.success_desc}
          buttonText={data?.reset_button_text}
          onReset={() => {
            setIsSubmitted(false);
            setSuccessMessage("");
            setFieldErrors({});
            setFormData(CONTACT_EMPTY_FORM);
          }}
        />
      ) : (
        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              type="text"
              label={fields.first_name?.label || "First Name"}
              required={isFieldRequired("first_name")}
              value={formData.first_name}
              onChange={(e) => updateFields({ first_name: e.target.value })}
              placeholder={fields.first_name?.placeholder || ""}
              error={fieldErrors.first_name}
            />

            <FormInput
              type="text"
              label={fields.last_name?.label || "Last Name"}
              required={isFieldRequired("last_name")}
              value={formData.last_name}
              onChange={(e) => updateFields({ last_name: e.target.value })}
              placeholder={fields.last_name?.placeholder || ""}
              error={fieldErrors.last_name}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              type="email"
              label={fields.email?.label || "Email"}
              required={isFieldRequired("email")}
              value={formData.email}
              onChange={(e) => updateFields({ email: e.target.value })}
              placeholder={fields.email?.placeholder || ""}
              error={fieldErrors.email}
            />

            <FormPhoneInput
              label={fields.contact_number?.label || "Phone Number"}
              required={isFieldRequired("contact_number")}
              value={formData.contact_number}
              onChange={(e) =>
                updateFields({ contact_number: e.target.value.replace(/\D/g, "").slice(0, 10) })
              }
              placeholder={fields.contact_number?.placeholder || "10-digit mobile number"}
              error={fieldErrors.contact_number}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <FormFieldLabel
                label={fields.country?.label || "Country"}
                required={isFieldRequired("country")}
              />
              <Selector
                value={formData.country}
                onChange={(val) => updateFields({ country: val, state: "", city: "" })}
                options={countryOptions.map((c) => ({ label: c.name, value: c.name }))}
                placeholder={fields.country?.placeholder || "Select Country"}
                searchable
                className="w-full"
                triggerClassName={`${CONTACT_SELECTOR_TRIGGER_CLASS} ${fieldErrors.country ? FORM_INPUT_ERROR_CLASS : ""}`}
                ariaLabel={fields.country?.label || "Country"}
              />
              <FormFieldError message={fieldErrors.country} />
            </div>

            <div>
              <FormFieldLabel
                label={fields.state?.label || "State"}
                required={stateOptions.length > 0 && isFieldRequired("state")}
              />
              <Selector
                value={formData.state}
                onChange={(val) =>
                  updateFields({ state: val, city: getDefaultCityForState(formData.country, val) })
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
                triggerClassName={`${CONTACT_SELECTOR_TRIGGER_CLASS} ${fieldErrors.state ? FORM_INPUT_ERROR_CLASS : ""}`}
                ariaLabel={fields.state?.label || "State"}
              />
              <FormFieldError message={fieldErrors.state} />
            </div>

            <div>
              <FormFieldLabel
                label={fields.city?.label || "City"}
                required={isFieldRequired("city")}
              />
              {formData.state && cityOptions.length === 0 ? (
                <FormInput
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={(e) => updateFields({ city: e.target.value })}
                  placeholder={fields.city?.placeholder || "Enter City"}
                  error={fieldErrors.city}
                />
              ) : (
                <>
                  <Selector
                    value={formData.city}
                    onChange={(val) => updateFields({ city: val })}
                    disabled={!formData.state || cityOptions.length === 0}
                    options={cityOptions.map((c) => ({ label: c.name, value: c.name }))}
                    placeholder={
                      !formData.state
                        ? `Select ${fields.state?.label || "State"} first`
                        : fields.city?.placeholder || "Select City"
                    }
                    searchable
                    className="w-full"
                    triggerClassName={`${CONTACT_SELECTOR_TRIGGER_CLASS} ${fieldErrors.city ? FORM_INPUT_ERROR_CLASS : ""}`}
                    ariaLabel={fields.city?.label || "City"}
                  />
                  <FormFieldError message={fieldErrors.city} />
                </>
              )}
            </div>
          </div>

          <FormTextarea
            rows={4}
            label={fields.message?.label || "Message"}
            required={isFieldRequired("message")}
            value={formData.message}
            onChange={(e) => updateFields({ message: e.target.value })}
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

          <Button
            type="submit"
            variant="blue"
            size="lg"
            fullWidth
            disabled={isSubmitting}
            className="font-bold text-xs sm:text-sm shadow-md hover:shadow-lg"
            rightIcon={<SendIcon className="w-4 h-4" />}
          >
            {isSubmitting ? data?.submitting_text || "Sending..." : data?.button_text || data?.submit_text || "Send Message"}
          </Button>
        </form>
      )}
    </div>
  );
}
