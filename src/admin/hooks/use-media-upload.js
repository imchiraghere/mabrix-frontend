import { useState } from "react";
import { uploadFile } from "../api/utils";
import { useMediaConfig } from "./use-media-config";
import { showToast } from "../utils/toast";
import { TOAST_TYPE } from "../utils/constant";
import { formatBytes, getFileOptions, getMaxBytes, getMediaKind, isOverSizeLimit } from "../utils/media";

const uploadDirectly = async (files) => {
  const results = [];
  for (const file of files) {
    const res = await uploadFile({ file, acceptedFormat: file.type });
    results.push({ file, key: res.data.data.file_url, savedPercent: null });
  }
  return results;
};

// Entry point for every file picker. Validates size, then either opens MediaUploadDialog
// (feature on and at least one processable file) or uploads directly, exactly as before.
// `selectFiles(event, onUploaded)` resets the input and calls onUploaded([{ file, key, savedPercent }]).
export function useMediaUpload({ showOptions = true } = {}) {
  const config = useMediaConfig();
  const [pending, setPending] = useState(null);
  const [isDirectUploading, setIsDirectUploading] = useState(false);

  const selectFiles = async (event, onUploaded) => {
    const input = event.target;
    const files = Array.from(input.files || []);
    input.value = "";
    if (!files.length) return;

    const oversized = files.find((file) => isOverSizeLimit(file, config));
    if (oversized) {
      showToast({
        title: "File Too Large",
        message: `${oversized.name} is larger than ${formatBytes(getMaxBytes(getMediaKind(oversized), config))}.`,
        type: TOAST_TYPE.ERROR,
      });
      return;
    }

    if (showOptions && config.showOptions && files.some((file) => getFileOptions(file, config).length > 1)) {
      setPending({ files, onUploaded });
      return;
    }

    setIsDirectUploading(true);
    try {
      onUploaded(await uploadDirectly(files));
    } catch (err) {
      showToast({
        title: "Upload Failed",
        message: err?.response?.data?.error || err.message || "Could not upload file.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsDirectUploading(false);
    }
  };

  const dialogProps = {
    files: pending?.files,
    open: Boolean(pending),
    onClose: () => setPending(null),
    onUploaded: (results) => {
      pending.onUploaded(results);
      setPending(null);
    },
  };

  return { config, selectFiles, isUploading: isDirectUploading, dialogProps };
}
