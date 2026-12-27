import { CircleCheckIcon } from "@animateicons/react/lucide";
import cx from "../../../utils/tailwind-merge";

export default function OptionCard({ option, details, selected, disabled, onSelect }) {
  const { label, description, hint, icon: Icon, isDefault, theme } = details;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      data-option={option}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={onSelect}
      className={cx(
        "relative flex items-start gap-3 p-2 font-semibold text-left rounded-xl border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 disabled:opacity-50 disabled:cursor-not-allowed",
        selected ? theme.selected : theme.idle,
      )}
    >
      <span className={cx("w-9 h-9 rounded-lg border flex items-center justify-center shrink-0", theme.tile)}>
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1 space-y-0.5 pr-5">
        <span className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{label}</span>
          {isDefault && (
            <span className="shrink-0 px-1.5 py-px rounded-full text-[9px] font-bold uppercase tracking-wide bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
              Default
            </span>
          )}
        </span>
        <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{description}</span>
        <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500">{hint}</span>
      </span>
      {selected && <CircleCheckIcon size={15} className={cx("absolute top-2.5 right-2.5", theme.check)} />}
    </button>
  );
}
