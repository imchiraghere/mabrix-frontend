import { useState, useCallback } from "react";

export function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "-and-")
    .replace(/[^\w\s-]/g, "") // remove non-alphanumeric chars except space and hyphen
    .replace(/[\s_-]+/g, "-") // collapse whitespace and underscores into single -
    .replace(/^-+|-+$/g, ""); // strip leading and trailing hyphens
}

export function useSlugify(initialTitle = "") {
  const [slug, setSlug] = useState(() => slugify(initialTitle));
  const [isAutoSync, setIsAutoSync] = useState(true);

  const updateFromMergedTitles = useCallback((titleDark = "", titleLight = "") => {
    const merged = `${titleDark || ""} ${titleLight || ""}`.trim();
    const nextSlug = slugify(merged);
    setSlug(nextSlug);
    return nextSlug;
  }, []);

  const handleTitleChange = useCallback(
    (newTitle) => {
      if (isAutoSync) {
        const nextSlug = slugify(newTitle);
        setSlug(nextSlug);
        return nextSlug;
      }
      return slug;
    },
    [isAutoSync, slug]
  );

  const handleManualSlugChange = useCallback((manualSlug) => {
    setIsAutoSync(false);
    setSlug(slugify(manualSlug));
  }, []);

  const toggleAutoSync = useCallback((currentTitle) => {
    setIsAutoSync((prev) => {
      const next = !prev;
      if (next && currentTitle) {
        setSlug(slugify(currentTitle));
      }
      return next;
    });
  }, []);

  return {
    slug,
    setSlug,
    slugify,
    isAutoSync,
    setIsAutoSync,
    handleTitleChange,
    updateFromMergedTitles,
    handleManualSlugChange,
    toggleAutoSync,
  };
}

export default useSlugify;

