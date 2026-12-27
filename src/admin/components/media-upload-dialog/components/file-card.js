import { RotateCwIcon } from "@animateicons/react/lucide";
import MediaPreview from "./media-preview";
import ProgressBar from "./progress-bar";
import cx from "../../../utils/tailwind-merge";
import { ENTRY_STATUS } from "../../../utils/constant";
import { formatBytes, formatSavedPercent } from "../../../utils/media";
import { NOTE_TONES, PILL_TONES, getCardNote, getCardStatus } from "../helper";

export default function FileCard({ file, entry, option, processable, disabled, onProcess }) {
  const { status, job } = entry;
  const { label, tone, percent } = getCardStatus(entry, processable);
  const note = getCardNote(file, entry, option, processable);

  return (
    <li className="flex items-start gap-3 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
      <div className="relative w-20 h-16 sm:w-24 sm:h-[4.5rem] shrink-0 rounded-lg overflow-hidden">
        <MediaPreview file={file} entry={entry} className="object-cover" />
        {onProcess && (
          <button
            type="button"
            title="Process this image"
            aria-label={`Process this image: ${file.name}`}
            disabled={disabled}
            onClick={onProcess}
            className="absolute top-1 right-1 p-1 rounded-md bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 shadow-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCwIcon size={12} />
          </button>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <p className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-800 dark:text-slate-200" title={file.name}>
            {file.name}
          </p>
          <span
            className={cx(
              "shrink-0 px-1.5 py-px rounded-full border text-[10px] font-bold tabular-nums",
              PILL_TONES[tone],
            )}
          >
            {label}
          </span>
        </div>
        <div className="flex items-center gap-1.5 min-w-0">
          {status === ENTRY_STATUS.READY ? (
            <>
              <p className="min-w-0 truncate text-[11px] font-bold tabular-nums text-slate-700 dark:text-slate-200">
                {formatBytes(job.original_size)}
                <span className="mx-1 text-slate-400">→</span>
                {formatBytes(job.final_size)}
              </p>
              {job.saved_percent > 0 && (
                <span className="shrink-0 px-1.5 py-px rounded bg-emerald-500 text-[10px] font-extrabold tabular-nums text-white">
                  {formatSavedPercent(job.saved_percent)}
                </span>
              )}
            </>
          ) : (
            <span className="text-[11px] tabular-nums text-slate-500 dark:text-slate-400">{formatBytes(file.size)}</span>
          )}
        </div>
        {percent !== undefined && <ProgressBar percent={percent} tone={tone} className="h-1.5" />}
        {note && (
          <p
            title={note.text}
            className={cx("text-[11px] font-medium leading-snug line-clamp-2", NOTE_TONES[note.tone])}
          >
            {note.text}
          </p>
        )}
      </div>
    </li>
  );
}
