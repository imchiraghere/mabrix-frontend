import cx from "../../../utils/tailwind-merge";
import { PROGRESS_TONES } from "../helper";

export default function ProgressBar({ percent, tone = "amber", className = "h-1.5" }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cx("w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden", className)}
    >
      <div className={cx("h-full transition-all duration-300", PROGRESS_TONES[tone])} style={{ width: `${percent}%` }} />
    </div>
  );
}
