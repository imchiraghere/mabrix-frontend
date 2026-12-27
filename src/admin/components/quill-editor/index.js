import { useEffect, useMemo, useRef, useState } from "react";
import ReactQuill, { Quill } from "react-quill-new";
// quill.snow.css is imported globally in src/pages/_app.js
import cx from "../../utils/tailwind-merge";
import { uploadFile } from "../../api/utils";
import { API_BASE_URL, API_PREFIX } from "../../utils/constant";
import { showToast } from "../../utils/toast";

// Extend Quill's Image blot once so `data-layout` ("medium" | "half" | "full") persists in saved HTML.
const BaseImage = Quill.import("formats/image");
class StyledImage extends BaseImage {
  static blotName = "image";
  static tagName = "IMG";

  static formats(domNode) {
    const formats = super.formats(domNode) || {};
    const layout = domNode.getAttribute("data-layout");
    if (layout) formats["data-layout"] = layout;
    return formats;
  }

  format(name, value) {
    if (name === "data-layout") {
      if (value) {
        this.domNode.setAttribute("data-layout", value);
      } else {
        this.domNode.removeAttribute("data-layout");
      }
      return;
    }
    super.format(name, value);
  }
}
Quill.register(StyledImage, true);

const TOOLBAR = [
  [{ header: [2, 3, false] }],
  [{ font: [] }],
  [{ color: [] }, { background: [] }],
  ["bold", "italic", "underline", "strike"],
  [{ list: "ordered" }, { list: "bullet" }],
  [{ align: [] }],
  ["blockquote", "link", "image"],
  ["clean"],
];

export const QUILL_FORMATS = Object.freeze([
  "header",
  "font",
  "color",
  "background",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "align",
  "blockquote",
  "link",
  "image",
  "data-layout",
]);

const IMAGE_LAYOUT_OPTIONS = [
  { key: "medium", label: "Medium Card" },
  { key: "half", label: "2-Col Grid" },
  { key: "third", label: "3-Col Grid" },
  { key: "full", label: "Full Width" },
];

const EMPTY_PARAGRAPH = /^<p>(\s|<br\s*\/?>)*<\/p>$/i;

/**
 * Cleans the HTML that Quill reports so the stored value stays stable:
 * - `&nbsp;` (Quill 2 `getSemanticHTML` emits one per space) and U+00A0 become normal spaces
 * - an empty editor (`<p><br></p>`) becomes "" so an empty field is saved as an empty string
 */
export const normalizeQuillHtml = (html) => {
  if (typeof html !== "string") return "";
  const text = html.replace(/&nbsp;|\u00a0/gi, " ");
  const trimmed = text.trim();
  if (trimmed === "" || EMPTY_PARAGRAPH.test(trimmed)) return "";
  return text;
};

// The Quill link tooltip is positioned relative to its `boundsContainer` and flips above the
// selection when it would overflow it. Point that at the nearest scrolling ancestor (the modal body)
// so the tooltip is never cut off at the bottom of the scroll area.
const findScrollContainer = (node) => {
  let el = node?.parentElement;
  while (el && el !== document.body) {
    const { overflowY } = window.getComputedStyle(el);
    if (overflowY === "auto" || overflowY === "scroll") return el;
    el = el.parentElement;
  }
  return document.body;
};

const resolveUploadedImageUrl = (uploadedKey) => {
  if (!uploadedKey) return "";
  if (/^(https?:|data:|blob:)/i.test(uploadedKey)) return uploadedKey;
  const base = String(API_BASE_URL || "").replace(/\/+$/, "");
  const prefix = API_PREFIX || "/api/v1";
  return `${base}${prefix}/file/file-content?file_url=${encodeURIComponent(uploadedKey)}`;
};

const HEX_COLOR_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

const isValidHexColor = (val) => HEX_COLOR_RE.test(String(val || "").trim());

const toPickerHex = (val, fallback) => {
  const s = String(val || "").trim();
  if (/^#[0-9a-f]{6}$/i.test(s)) return s;
  if (/^#[0-9a-f]{3}$/i.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  }
  return fallback;
};

/**
 * Reusable Quill 2 rich text field with the admin panel styling.
 */
export default function QuillEditor({
  value = "",
  onChange,
  placeholder = "Write here...",
  minHeight = "140px",
  readOnly = false,
  className = "",
}) {
  const quillRef = useRef(null);
  const wrapRef = useRef(null);
  const selectedImgRef = useRef(null);
  const savedRangeRef = useRef(null);
  const lastValueRef = useRef(normalizeQuillHtml(value));
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [textColor, setTextColor] = useState("#334155");
  const [bgColor, setBgColor] = useState("#fef3c7");

  const clearSelectedImage = () => {
    if (selectedImgRef.current) {
      selectedImgRef.current.classList.remove("ql-img-selected");
      selectedImgRef.current = null;
    }
    setSelectedLayout(null);
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: TOOLBAR,
        handlers: {
          image: () => {
            const quill = quillRef.current?.getEditor?.();
            if (!quill) return;

            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.onchange = async () => {
              const file = input.files?.[0];
              if (!file) return;
              try {
                const res = await uploadFile({ file, acceptedFormat: file.type });
                const uploadedKey =
                  res?.data?.data?.file_url || res?.data?.file_url || res?.data?.url;
                const imageUrl = resolveUploadedImageUrl(uploadedKey);
                if (!imageUrl) {
                  showToast("error", "Image upload failed", "No image URL returned.");
                  return;
                }
                const range = quill.getSelection(true) || {
                  index: quill.getLength(),
                  length: 0,
                };
                quill.insertEmbed(range.index, "image", imageUrl, "user");
                quill.formatText(range.index, 1, "data-layout", "medium", "user");
                quill.setSelection(range.index + 1, 0, "silent");
              } catch (err) {
                showToast(
                  "error",
                  "Image upload failed",
                  err?.response?.data?.message || err?.message || "Please try again."
                );
              }
            };
            input.click();
          },
        },
      },
    }),
    []
  );

  useEffect(() => {
    const quill = quillRef.current?.getEditor?.();
    if (quill?.theme?.tooltip) {
      quill.theme.tooltip.boundsContainer = findScrollContainer(wrapRef.current);
    }

    const root = quill?.root;
    if (!root) return;

    const handleRootClick = (e) => {
      const target = e.target;
      if (target && target.tagName === "IMG") {
        if (selectedImgRef.current && selectedImgRef.current !== target) {
          selectedImgRef.current.classList.remove("ql-img-selected");
        }
        selectedImgRef.current = target;
        target.classList.add("ql-img-selected");
        setSelectedLayout(target.getAttribute("data-layout") || "medium");
      } else {
        clearSelectedImage();
      }
    };

    const handleSelectionChange = (range) => {
      if (range) savedRangeRef.current = range;
    };

    quill.on("selection-change", handleSelectionChange);
    root.addEventListener("click", handleRootClick);
    return () => {
      quill.off("selection-change", handleSelectionChange);
      root.removeEventListener("click", handleRootClick);
    };
  }, []);

  useEffect(() => {
    const next = normalizeQuillHtml(value);
    if (next === lastValueRef.current) return;
    lastValueRef.current = next;
    const quill = quillRef.current?.getEditor?.();
    if (quill) {
      quill.clipboard.dangerouslyPasteHTML(next, "silent");
    }
  }, [value]);

  const handleChange = (html, _delta, source) => {
    if (source !== "user") return;
    const next = normalizeQuillHtml(html);
    lastValueRef.current = next;
    if (onChange) onChange(next);
  };

  const applyImageLayout = (layout) => {
    const quill = quillRef.current?.getEditor?.();
    const imgEl = selectedImgRef.current;
    if (!quill || !imgEl) return;

    const blot = Quill.find(imgEl);
    if (!blot) return;
    const index = quill.getIndex(blot);
    quill.formatText(index, 1, "data-layout", layout, "user");
    setSelectedLayout(layout);

    const next = normalizeQuillHtml(quill.root.innerHTML);
    lastValueRef.current = next;
    if (onChange) onChange(next);
  };

  const applyCustomFormat = (formatName, colorValue) => {
    const quill = quillRef.current?.getEditor?.();
    if (!quill) return;

    const range = quill.getSelection() || savedRangeRef.current;
    if (range) {
      quill.setSelection(range.index, range.length, "silent");
    }
    quill.format(formatName, colorValue || false, "user");

    const next = normalizeQuillHtml(quill.root.innerHTML);
    lastValueRef.current = next;
    if (onChange) onChange(next);
  };

  const removeSelectedImage = () => {
    const quill = quillRef.current?.getEditor?.();
    const imgEl = selectedImgRef.current;
    if (!quill || !imgEl) return;

    const blot = Quill.find(imgEl);
    if (!blot) return;
    const index = quill.getIndex(blot);
    quill.deleteText(index, 1, "user");
    clearSelectedImage();
  };

  return (
    <div
      ref={wrapRef}
      className={cx("quill-editor-field relative", className)}
      style={{ "--quill-min-height": minHeight }}
    >
      {selectedLayout && !readOnly && (
        <div className="sticky top-[42px] z-30 flex flex-wrap items-center gap-1.5 px-3 py-1.5 bg-amber-50 dark:bg-slate-900 border-x border-b border-amber-300 dark:border-amber-500/40 text-xs">
          <span className="font-bold text-amber-800 dark:text-amber-300 mr-1">
            Image Size:
          </span>
          {IMAGE_LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => applyImageLayout(opt.key)}
              className={cx(
                "px-2.5 py-0.5 rounded-md font-bold cursor-pointer transition",
                selectedLayout === opt.key
                  ? "bg-amber-500 text-slate-950"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-amber-400"
              )}
            >
              {opt.label}
            </button>
          ))}
          <button
            type="button"
            onClick={removeSelectedImage}
            className="ml-auto px-2.5 py-0.5 rounded-md font-bold bg-red-500/15 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white cursor-pointer transition"
          >
            Remove
          </button>
        </div>
      )}

      <ReactQuill
        ref={quillRef}
        theme="snow"
        defaultValue={value || ""}
        modules={modules}
        formats={QUILL_FORMATS}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={handleChange}
      />

      {!readOnly && (
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowColorPicker((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-amber-400 font-semibold cursor-pointer transition-colors"
          >
            <span
              className="w-3 h-3 rounded-full border border-slate-300"
              style={{ backgroundColor: isValidHexColor(textColor) ? textColor : "#334155" }}
            />
            {showColorPicker ? "Hide Custom Colors" : "Custom Text / BG Color"}
          </button>

          {showColorPicker && (
            <div className="flex flex-wrap items-center gap-3 w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-600 dark:text-slate-300">Text:</span>
                <input
                  type="color"
                  value={toPickerHex(textColor, "#334155")}
                  onChange={(e) => {
                    setTextColor(e.target.value);
                    applyCustomFormat("color", e.target.value);
                  }}
                  className="w-7 h-7 rounded border border-slate-300 dark:border-slate-600 bg-transparent cursor-pointer p-0"
                  title="Pick text color"
                />
                <input
                  type="text"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (isValidHexColor(textColor)) applyCustomFormat("color", textColor.trim());
                    }
                  }}
                  placeholder="#334155"
                  maxLength={7}
                  className="w-20 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => isValidHexColor(textColor) && applyCustomFormat("color", textColor.trim())}
                  className="px-2 py-1 rounded-md bg-[#1b1969] text-white font-bold hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={() => applyCustomFormat("color", false)}
                  className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-600 dark:text-slate-300">Highlight:</span>
                <input
                  type="color"
                  value={toPickerHex(bgColor, "#fef3c7")}
                  onChange={(e) => {
                    setBgColor(e.target.value);
                    applyCustomFormat("background", e.target.value);
                  }}
                  className="w-7 h-7 rounded border border-slate-300 dark:border-slate-600 bg-transparent cursor-pointer p-0"
                  title="Pick background highlight color"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (isValidHexColor(bgColor)) applyCustomFormat("background", bgColor.trim());
                    }
                  }}
                  placeholder="#fef3c7"
                  maxLength={7}
                  className="w-20 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => isValidHexColor(bgColor) && applyCustomFormat("background", bgColor.trim())}
                  className="px-2 py-1 rounded-md bg-[#1b1969] text-white font-bold hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={() => applyCustomFormat("background", false)}
                  className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
