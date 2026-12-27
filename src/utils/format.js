import { DEFAULT_COUNTRY, DEFAULT_COUNTRY_CODE, DEFAULT_CRM_LEAD_FIELDS } from "@/utils/const";

export const trimValue = (value) => String(value ?? "").trim();
export const normalizePhone = (value) => String(value || "").replace(/[^\d+]/g, "");

export const getContactHref = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return null;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return `mailto:${trimmed}`;
  if (/^[+\d][\d\s()-]{6,}$/.test(trimmed)) return `tel:${normalizePhone(trimmed)}`;
  return null;
};

const formatPhoneWithCode = (value) => {
  const raw = trimValue(value);
  if (!raw) return "";
  if (raw.startsWith("+")) return raw;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `${DEFAULT_COUNTRY_CODE} ${digits}`;
  if (digits.length > 10) return `${DEFAULT_COUNTRY_CODE} ${digits.slice(-10)}`;
  return raw;
};

export const buildCrmLeadPayload = ({
  first_name = "",
  last_name = "",
  company_id = DEFAULT_CRM_LEAD_FIELDS.company_id,
  phone = "",
  contact_number = "",
  cf_phone_525330 = "",
  email = "",
  cf_email_531729 = "",
  lead_source_id = DEFAULT_CRM_LEAD_FIELDS.lead_source_id,
  lead_rating_id = DEFAULT_CRM_LEAD_FIELDS.lead_rating_id,
  lead_status_id = DEFAULT_CRM_LEAD_FIELDS.lead_status_id,
  cf_pick_list_141498 = DEFAULT_CRM_LEAD_FIELDS.cf_pick_list_141498,
  cf_single_line_322346,
  cf_multi_select_055938 = "",
  address = "",
  city = "",
  country = DEFAULT_COUNTRY,
  state = "",
  postal_code = "",
  description = "",
  custom_fields_values = {},
} = {}) => {
  const normalizedPhone = formatPhoneWithCode(contact_number || phone);
  const secondaryPhone = formatPhoneWithCode(cf_phone_525330);
  const capacityNum =
    cf_single_line_322346 !== undefined && cf_single_line_322346 !== null &&
      String(cf_single_line_322346).trim() !== "" ? Number(cf_single_line_322346) : undefined;

  return {
    values: {
      first_name,
      last_name,
      company_id,
      contact_number: normalizedPhone,
      ...(secondaryPhone ? { cf_phone_525330: secondaryPhone } : {}),
      email,
      ...(cf_email_531729 ? { cf_email_531729 } : {}),
      lead_source_id: lead_source_id || DEFAULT_CRM_LEAD_FIELDS.lead_source_id,
      lead_rating_id: lead_rating_id || DEFAULT_CRM_LEAD_FIELDS.lead_rating_id,
      lead_status_id: lead_status_id || DEFAULT_CRM_LEAD_FIELDS.lead_status_id,
      cf_pick_list_141498:
        custom_fields_values?.cf_pick_list_141498 ||
        cf_pick_list_141498 ||
        DEFAULT_CRM_LEAD_FIELDS.cf_pick_list_141498,
      ...(Number.isFinite(capacityNum) ? { cf_single_line_322346: capacityNum } : {}),
      ...(cf_multi_select_055938 ? { cf_multi_select_055938 } : {}),
      address,
      city,
      country: country || DEFAULT_COUNTRY,
      state,
      postal_code,
      description,
    },
  };
};
