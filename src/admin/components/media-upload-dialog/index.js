import { useCallback, useState } from "react";
import { UploadIcon, ZapIcon } from "@animateicons/react/lucide";
import Modal from "../modal";
import Button from "../button";
import OptionGroup from "./components/option-group";
import FileCard from "./components/file-card";
import EntryStatus from "./components/entry-status";
import ResultSummary from "./components/result-summary";
import SinglePreview from "./components/single-preview";
import { PREVIEW_VIEW, getFooterHint } from "./helper";
import { useMediaProcessor } from "../../hooks/use-media-processor";
import { useMediaConfig } from "../../hooks/use-media-config";
import { showToast } from "../../utils/toast";
import { ENTRY_STATUS, MEDIA_OPTIONS, TOAST_TYPE } from "../../utils/constant";
import { getFileOptions, getMediaKind, getMediaOptions } from "../../utils/media";

function MediaUploadBody({ files, onClose, onUploaded }) {
  const config = useMediaConfig();
  const {
    option,
    selectOption,
    entries,
    isBusy,
    isUploading,
    canProcess,
    canUpload,
    isEntryProcessable,
    isEntryPending,
    processAll,
    processOne,
    uploadAll,
  } = useMediaProcessor(files, config);
  const [dimensions, setDimensions] = useState(null);
  const [view, setView] = useState(PREVIEW_VIEW.RESULT);

  const isBulk = files.length > 1;
  const [file] = files;
  const [entry] = entries;
  const kind = getMediaKind(file);
  const options = isBulk ? getMediaOptions(kind) : getFileOptions(file, config);
  const hasReadyEntry = entries.some(({ status }) => status === ENTRY_STATUS.READY);
  const showProcess = option !== MEDIA_OPTIONS.ACTUAL && (canProcess || isBusy);

  const handleUpload = async () => {
    try {
      onUploaded(await uploadAll());
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || err.message || "Could not upload file.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const handleImageLoad = useCallback((event) => {
    setDimensions({
      width: event.currentTarget.naturalWidth,
      height: event.currentTarget.naturalHeight,
    });
  }, []);

  const footer = (
    <>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {getFooterHint({ isUploading, isBusy, canUpload })}
      </p>
      <div className="flex items-center gap-2.5">
        <Button variant="ghost" onClick={onClose} disabled={isUploading}>
          Cancel
        </Button>
        {showProcess && (
          <Button
            variant="brand"
            onClick={processAll}
            disabled={isBusy || !canProcess}
            loading={isBusy && !isUploading}
            leftIcon={<ZapIcon size={13} />}
          >
            {isBulk ? "Process All" : "Process"}
          </Button>
        )}
        <Button
          variant="primary"
          onClick={handleUpload}
          disabled={isBusy || !canUpload}
          loading={isUploading}
          leftIcon={<UploadIcon size={13} />}
        >
          {isBulk ? `Upload ${files.length} Files` : "Upload"}
        </Button>
      </div>
    </>
  );

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Upload Media"
      subtitle={isBulk ? `${files.length} files selected` : undefined}
      icon={UploadIcon}
      maxWidth="max-w-[90vw]"
      footer={footer}
      footerClassName="[&>div>div:last-child]:w-full [&>div>div:last-child]:justify-between"
    >
      <OptionGroup
        options={options}
        kind={kind}
        file={file}
        selected={option}
        disabled={isBusy}
        onSelect={selectOption}
      />
      {isBulk ? (
        <>
          <ResultSummary files={files} entries={entries} />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[26rem] overflow-y-auto modal-scrollbar pr-1 pb-4">
            {files.map((bulkFile, index) => {
              const bulkEntry = entries[index];
              const canRetry =
                isEntryPending(index) &&
                (bulkEntry.status === ENTRY_STATUS.FAILED ||
                  (bulkEntry.status === ENTRY_STATUS.IDLE && hasReadyEntry));
              return (
                <FileCard
                  key={`${bulkFile.name}-${index}`}
                  file={bulkFile}
                  entry={bulkEntry}
                  option={option}
                  processable={isEntryProcessable(index)}
                  disabled={isBusy}
                  onProcess={canRetry ? () => processOne(index) : undefined}
                />
              );
            })}
          </ul>
        </>
      ) : (
        <SinglePreview
          file={file}
          entry={entry}
          kind={kind}
          view={view}
          onViewChange={setView}
          dimensions={dimensions}
          onLoad={handleImageLoad}
        >
          <div role="status" aria-live="polite" className="empty:hidden">
            <EntryStatus entry={entry} option={option} kind={kind} />
          </div>
        </SinglePreview>
      )}
    </Modal>
  );
}

export default function MediaUploadDialog({ files, open, onClose, onUploaded }) {
  if (!open || !files?.length) return null;
  return <MediaUploadBody files={files} onClose={onClose} onUploaded={onUploaded} />;
}
