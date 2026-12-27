/**
 * Shared utility for parsing and formatting comma/newline separated arrays for form inputs
 */
export const formatArrayToString = (val) => {
  if (Array.isArray(val)) return val.join(", ");
  return val || "";
};

export const parseStringToArray = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    return val
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

