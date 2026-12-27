import MediaPreview from "./media-preview";
import ViewToggle from "./view-toggle";
import { ENTRY_STATUS } from "../../../utils/constant";
import { PREVIEW_VIEW, RESULT_FORMAT } from "../helper";
import { formatBytes, getFormatLabel } from "../../../utils/media";

const Chip = ({ children }) => (
  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium tabular-nums text-slate-600 dark:text-slate-300">
    {children}
  </span>
);

export default function SinglePreview({ file, entry, kind, view, onViewChange, dimensions, onLoad, children }) {
  const isReady = entry.status === ENTRY_STATUS.READY;
  const showResult = isReady && view === PREVIEW_VIEW.RESULT;
  const formatLabel = getFormatLabel(file);
  const badge = showResult ? RESULT_FORMAT[kind] : formatLabel;
  const dimensionLabel = dimensions && `${dimensions.width} × ${dimensions.height}`;
  const chips = [formatLabel, formatBytes(file.size), dimensionLabel].filter(Boolean);

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative sm:w-56 shrink-0 aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <MediaPreview
          file={file}
          entry={entry}
          view={showResult ? PREVIEW_VIEW.RESULT : PREVIEW_VIEW.ORIGINAL}
          controls
          onLoad={onLoad}
        />
        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-slate-900/75 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm">
          {badge}
        </span>
        {isReady && <ViewToggle value={view} onChange={onViewChange} className="absolute top-2 right-2" />}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <p className="truncate text-sm font-bold text-slate-900 dark:text-white" title={file.name}>
          {file.name}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {chips.map((chip, index) => (
            <Chip key={`${chip}-${index}`}>{chip}</Chip>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
