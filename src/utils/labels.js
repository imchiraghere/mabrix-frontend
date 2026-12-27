export const tpl = (text, vars = {}) =>
  typeof text === "string"
    ? text.replace(/\{(\w+)\}/g, (_, key) => (vars[key] != null ? vars[key] : ""))
    : "";
