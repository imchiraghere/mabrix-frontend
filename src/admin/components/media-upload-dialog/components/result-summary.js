import { formatBytes, formatSavedPercent } from "../../../utils/media";
import { getBulkSummary } from "../helper";

export default function ResultSummary({ files, entries }) {
  const { totalOriginal, totalResult, readyCount, savedPercent } = getBulkSummary(files, entries);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
      <p className="text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
        {`${files.length} files · ${formatBytes(totalOriginal)}`}
        {readyCount > 0 && <span className="text-emerald-600 dark:text-emerald-400">{` → ${formatBytes(totalResult)}`}</span>}
      </p>
      {readyCount > 0 && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
          {`${readyCount} of ${files.length} ready`}
          {savedPercent > 0 && ` · ${formatSavedPercent(savedPercent)} saved`}
        </span>
      )}
    </div>
  );
}
