import { CircleCheckIcon, InfoIcon, TriangleAlertIcon } from "@animateicons/react/lucide";
import ProgressBar from "./progress-bar";
import cx from "../../../utils/tailwind-merge";
import { ENTRY_STATUS, MEDIA_OPTIONS } from "../../../utils/constant";
import { formatBytes, formatSavedPercent } from "../../../utils/media";
import { STATUS_CARD_BASE, STATUS_CARD_TONES, getReadyLabel } from "../helper";

const ProgressCard = ({ tone, label, percent }) => (
  <div className={cx(STATUS_CARD_BASE, STATUS_CARD_TONES[tone])}>
    <div className="flex items-center gap-2.5 text-xs font-semibold">
      <span className="w-3.5 h-3.5 shrink-0 border-2 border-current border-t-transparent rounded-full animate-spin" />
      <span>{label}</span>
    </div>
    <ProgressBar percent={percent} tone={tone} className="mt-2.5" />
  </div>
);

const NoticeCard = ({ tone, icon: Icon, children }) => (
  <div className={cx(STATUS_CARD_BASE, "flex items-start gap-2.5 text-xs font-medium", STATUS_CARD_TONES[tone])}>
    <Icon size={14} className="mt-px shrink-0" />
    <p>{children}</p>
  </div>
);

export default function EntryStatus({ entry, option, kind }) {
  const { status, progress, uploadProgress, job, message } = entry;

  if (status === ENTRY_STATUS.PROCESSING) {
    return <ProgressCard tone="amber" label={`Processing… ${progress}%`} percent={progress} />;
  }

  if (status === ENTRY_STATUS.UPLOADING) {
    return <ProgressCard tone="brand" label={`Uploading… ${uploadProgress}%`} percent={uploadProgress} />;
  }

  if (status === ENTRY_STATUS.READY) {
    return (
      <div className={cx(STATUS_CARD_BASE, STATUS_CARD_TONES.emerald)}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <p className="flex items-center gap-1.5 text-xs font-bold">
              <CircleCheckIcon size={14} />
              {getReadyLabel(job.mode, kind)}
            </p>
            <p className="text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
              <span className="font-medium text-slate-500 dark:text-slate-400">Before </span>
              {formatBytes(job.original_size)}
              <span className="mx-1.5 text-slate-400">→</span>
              <span className="font-medium text-slate-500 dark:text-slate-400">After </span>
              {formatBytes(job.final_size)}
            </p>
          </div>
          {job.saved_percent > 0 && (
            <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500 text-sm font-extrabold tabular-nums text-white shadow-xs">
              {formatSavedPercent(job.saved_percent)}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (status === ENTRY_STATUS.SKIPPED) {
    return (
      <NoticeCard tone="amber" icon={InfoIcon}>
        Already optimized — the original file will be uploaded.
      </NoticeCard>
    );
  }

  if (status === ENTRY_STATUS.FAILED) {
    return (
      <NoticeCard tone="rose" icon={TriangleAlertIcon}>
        {`${message} — the original file will be uploaded.`}
      </NoticeCard>
    );
  }

  if (status === ENTRY_STATUS.IDLE && option !== MEDIA_OPTIONS.ACTUAL) {
    return (
      <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <InfoIcon size={14} className="shrink-0" />
        Click Process to preview the result before uploading.
      </p>
    );
  }

  return null;
}
