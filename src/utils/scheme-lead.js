import { buildCrmLeadPayload } from "@/utils/format";

export const buildSchemeLeadPayload = (form = {}) => {
  const lines = [
    `Scheme Inquiry: ${String(form.scheme ?? "").trim()}`,
    form.consumerNumber ? `Consumer ID: ${String(form.consumerNumber).trim()}` : "",
    form.message ? `Message: ${String(form.message).trim()}` : "",
  ].filter(Boolean);

  return buildCrmLeadPayload({
    first_name: form.first_name,
    last_name: form.last_name,
    email: form.email,
    contact_number: form.phone || form.contact_number,
    country: form.country,
    state: form.state,
    city: form.city,
    description: lines.join("\n"),
  });
};
