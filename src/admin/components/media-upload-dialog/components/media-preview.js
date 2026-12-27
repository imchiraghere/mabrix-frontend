import cx from "../../../utils/tailwind-merge";
import { getMediaKind } from "../../../utils/media";
import { CHECKERBOARD_STYLE, PREVIEW_VIEW } from "../helper";

export default function MediaPreview({
  file,
  entry,
  view = PREVIEW_VIEW.RESULT,
  controls = false,
  className = "object-contain",
  onLoad,
}) {
  const url = view === PREVIEW_VIEW.RESULT && entry.previewUrl ? entry.previewUrl : entry.originalUrl;

  if (!url) {
    return <div className="w-full h-full animate-pulse bg-slate-200 dark:bg-slate-800" />;
  }

  return (
    <div className="w-full h-full bg-white dark:bg-slate-950" style={CHECKERBOARD_STYLE}>
      {getMediaKind(file) === "video" ? (
        <video
          src={url}
          controls={controls}
          muted
          playsInline
          preload="metadata"
          className={cx("w-full h-full", className)}
        />
      ) : (
        <img src={url} alt={file.name} onLoad={onLoad} className={cx("w-full h-full", className)} />
      )}
    </div>
  );
}
