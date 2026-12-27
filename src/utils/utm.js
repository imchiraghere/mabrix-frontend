import {
  UTM_CAMPAIGN_KEYS,
  UTM_STORAGE_KEYS,
  UTM_DEFAULTS,
} from "@/utils/const";

let retention = UTM_DEFAULTS.RETENTION_DAYS;

const readRecord = (key) => {
  try {
    const record = JSON.parse(window.localStorage.getItem(key));
    if (!record) return null;
    const age = Date.now() - new Date(record.captured_at).getTime();
    if (age <= retention * UTM_DEFAULTS.DAY_IN_MS) return record;
    window.localStorage.removeItem(key);
    return null;
  } catch {
    return null;
  }
};

const writeRecord = (key, record) => {
  try {
    if (record) window.localStorage.setItem(key, JSON.stringify(record));
    else window.localStorage.removeItem(key);
  } catch { }
};

export function captureAttribution({
  retentionDays = UTM_DEFAULTS.RETENTION_DAYS,
} = {}) {
  retention = Math.max(1, retentionDays);
  const params = new URLSearchParams(window.location.search);
  const campaign = {};
  UTM_CAMPAIGN_KEYS.forEach((key) => {
    const value = params.get(key)?.trim();
    if (value) campaign[key] = value;
  });

  const isExternalReferrer =
    document.referrer && !document.referrer.startsWith(window.location.origin);
  const record = {
    ...campaign,
    referrer: isExternalReferrer ? document.referrer : "",
    landing_page: window.location.pathname + window.location.search,
    captured_at: new Date().toISOString(),
  };

  if (!readRecord(UTM_STORAGE_KEYS.FIRST_TOUCH)) {
    writeRecord(UTM_STORAGE_KEYS.FIRST_TOUCH, record);
  }
  if (Object.keys(campaign).length > 0) {
    writeRecord(UTM_STORAGE_KEYS.LAST_TOUCH, record);
  }
}

export function getStoredAttribution() {
  const record =
    readRecord(UTM_STORAGE_KEYS.LAST_TOUCH) ||
    readRecord(UTM_STORAGE_KEYS.FIRST_TOUCH) ||
    {};

  const attribution = {};
  [...UTM_CAMPAIGN_KEYS, "referrer", "landing_page"].forEach((key) => {
    if (record[key]) attribution[key] = record[key];
  });
  attribution.page_url = window.location.href;
  return attribution;
}

export function formatAttributionNote(attribution = {}) {
  const parts = [...UTM_CAMPAIGN_KEYS, "referrer"]
    .filter((key) => attribution[key])
    .map((key) => `${key}=${attribution[key]}`);
  return parts.length > 0 ? `Lead source: ${parts.join(", ")}` : "";
}

export function buildTrackedShareUrl(
  url,
  { source, medium = UTM_DEFAULTS.SHARE_MEDIUM, campaign } = {}
) {
  if (!url) return url;
  try {
    const parsed = new URL(url);
    if (source) parsed.searchParams.set("utm_source", source);
    if (medium) parsed.searchParams.set("utm_medium", medium);
    if (campaign) parsed.searchParams.set("utm_campaign", campaign);
    return parsed.toString();
  } catch {
    return url;
  }
}
