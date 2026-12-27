import cx from "../../../utils/tailwind-merge";
import { PREVIEW_VIEWS } from "../helper";

export default function ViewToggle({ value, onChange, className = "" }) {
  return (
    <div
      role="group"
      aria-label="Preview version"
      className={cx(
        "inline-flex gap-0.5 p-0.5 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 shadow-xs backdrop-blur-sm",
        className,
      )}
    >
      {PREVIEW_VIEWS.map(([view, label]) => {
        const active = value === view;
        return (
          <button
            key={view}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(view)}
            className={cx(
              "px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60",
              active
                ? "bg-amber-500 text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
