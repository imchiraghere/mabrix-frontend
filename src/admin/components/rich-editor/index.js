import React, { useState, useRef } from "react";
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  Heading1Icon,
  Heading2Icon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  LinkIcon,
  EyeIcon,
  CodeIcon,
} from "@animateicons/react/lucide";

export default function RichEditor({
  value = "",
  onChange,
  placeholder = "Write blog content here...",
  minHeight = "280px",
}) {
  const [showPreview, setShowPreview] = useState(false);
  const editorRef = useRef(null);

  const formatText = (command, val = null) => {
    document.execCommand(command, false, val);
    if (editorRef.current && onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (editorRef.current && onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-white dark:bg-[#10163a] transition-all focus-within:border-amber-400">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 dark:bg-[#0d1238] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
        <button
          type="button"
          onClick={() => formatText("bold")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Bold"
        >
          <BoldIcon size={15} />
        </button>
        <button
          type="button"
          onClick={() => formatText("italic")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Italic"
        >
          <ItalicIcon size={15} />
        </button>
        <button
          type="button"
          onClick={() => formatText("underline")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Underline"
        >
          <UnderlineIcon size={15} />
        </button>

        <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={() => formatText("formatBlock", "<h2>")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-xs font-bold"
          title="Heading 2"
        >
          <Heading1Icon size={15} />
        </button>
        <button
          type="button"
          onClick={() => formatText("formatBlock", "<h3>")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-xs font-bold"
          title="Heading 3"
        >
          <Heading2Icon size={15} />
        </button>

        <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={() => formatText("insertUnorderedList")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Bullet List"
        >
          <ListIcon size={15} />
        </button>
        <button
          type="button"
          onClick={() => formatText("insertOrderedList")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Numbered List"
        >
          <ListOrderedIcon size={15} />
        </button>
        <button
          type="button"
          onClick={() => formatText("formatBlock", "<blockquote>")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Quote"
        >
          <QuoteIcon size={15} />
        </button>

        <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={() => {
            const url = prompt("Enter hyperlink URL (https://...):");
            if (url) formatText("createLink", url);
          }}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          title="Insert Link"
        >
          <LinkIcon size={15} />
        </button>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg transition-all ${
              showPreview
                ? "bg-amber-500 text-slate-950"
                : "bg-slate-200 dark:bg-slate-800 hover:text-white"
            }`}
          >
            {showPreview ? <CodeIcon size={13} /> : <EyeIcon size={13} />}
            <span>{showPreview ? "Edit Mode" : "Live Preview"}</span>
          </button>
        </div>
      </div>

      {/* Editor Content Area / Live Preview */}
      {showPreview ? (
        <div
          className="p-4 prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm overflow-y-auto leading-relaxed"
          style={{ minHeight }}
          dangerouslySetInnerHTML={{ __html: value || "<p class='text-slate-400 italic'>No content to preview yet.</p>" }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          dangerouslySetInnerHTML={{ __html: value }}
          placeholder={placeholder}
          className="p-4 outline-none text-xs sm:text-sm text-slate-800 dark:text-slate-100 overflow-y-auto leading-relaxed focus:ring-0"
          style={{ minHeight }}
        />
      )}
    </div>
  );
}
