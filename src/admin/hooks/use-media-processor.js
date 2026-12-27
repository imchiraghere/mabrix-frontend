import { useEffect, useState } from "react";
import {
  cancelMediaProcess,
  createMediaProcess,
  getMediaProcess,
  getMediaProcessPreview,
  uploadFile,
  uploadMediaProcess,
} from "../api/utils";
import {
  ACTIVE_JOB_STATUSES,
  ENTRY_STATUS,
  INITIAL_ENTRY,
  MEDIA_OPTIONS,
} from "../utils/constant";
import { getFileOptions } from "../utils/media";

const waitFor = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const deleteJob = (processId) => cancelMediaProcess(processId).catch(() => {});

const createRuntime = () => ({ session: 0, jobIds: new Map(), previewUrls: new Set() });

const releaseJob = (runtime, index) => {
  const processId = runtime.jobIds.get(index);
  if (!processId) return;
  runtime.jobIds.delete(index);
  deleteJob(processId);
};

const invalidateRun = (runtime) => {
  runtime.session += 1;
  [...runtime.jobIds.keys()].forEach((index) => releaseJob(runtime, index));
  runtime.previewUrls.forEach((url) => URL.revokeObjectURL(url));
  runtime.previewUrls.clear();
};

export function useMediaProcessor(files, config) {
  const [runtime] = useState(createRuntime);
  const [option, setOption] = useState(MEDIA_OPTIONS.ACTUAL);
  const [entries, setEntries] = useState(() => files.map(() => INITIAL_ENTRY));
  const [originalUrls, setOriginalUrls] = useState([]);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setOriginalUrls(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  useEffect(() => () => invalidateRun(runtime), [runtime]);

  const updateEntry = (index, changes) =>
    setEntries((prev) => prev.map((entry, i) => (i === index ? { ...entry, ...changes } : entry)));

  const isProcessable = (index) =>
    option !== MEDIA_OPTIONS.ACTUAL && getFileOptions(files[index], config).includes(option);

  const isPendingProcess = (index) =>
    isProcessable(index) && [ENTRY_STATUS.IDLE, ENTRY_STATUS.FAILED].includes(entries[index].status);

  const isBusy = entries.some(({ status }) => status === ENTRY_STATUS.PROCESSING || status === ENTRY_STATUS.UPLOADING);

  const getUploadMode = (index) =>
    isProcessable(index) && ![ENTRY_STATUS.FAILED, ENTRY_STATUS.SKIPPED].includes(entries[index].status)
      ? option
      : MEDIA_OPTIONS.ACTUAL;

  const processEntry = async (index, mode) => {
    const { session } = runtime;
    const isCurrent = () => runtime.session === session;
    const patch = (changes) => {
      if (isCurrent()) updateEntry(index, changes);
    };
    const fallBack = (changes) => {
      patch(changes);
      if (files.length === 1 && isCurrent()) setOption(MEDIA_OPTIONS.ACTUAL);
    };

    patch({ status: ENTRY_STATUS.PROCESSING, progress: 0, job: null, message: "" });
    try {
      let job = (await createMediaProcess({ file: files[index], mode })).data.data;
      if (!isCurrent()) {
        deleteJob(job.process_id);
        return;
      }
      runtime.jobIds.set(index, job.process_id);

      while (ACTIVE_JOB_STATUSES.includes(job.status)) {
        patch({ job, progress: job.progress });
        await waitFor(config.pollIntervalMs);
        if (!isCurrent()) return;
        job = (await getMediaProcess(job.process_id)).data.data;
      }

      if (!isCurrent()) return;
      if (job.status === "failed") {
        releaseJob(runtime, index);
        fallBack({ status: ENTRY_STATUS.FAILED, job, message: job.error || "Processing failed" });
        return;
      }
      if (job.not_smaller) {
        releaseJob(runtime, index);
        fallBack({ status: ENTRY_STATUS.SKIPPED, job });
        return;
      }

      const previewUrl = URL.createObjectURL((await getMediaProcessPreview(job.process_id)).data);
      if (!isCurrent()) {
        URL.revokeObjectURL(previewUrl);
        return;
      }
      runtime.previewUrls.add(previewUrl);
      patch({ status: ENTRY_STATUS.READY, job, progress: 100, previewUrl });
    } catch (err) {
      releaseJob(runtime, index);
      fallBack({
        status: ENTRY_STATUS.FAILED,
        message: err?.response?.data?.error || err.message || "Processing failed",
      });
    }
  };

  const processAll = async () => {
    const { session } = runtime;
    for (let index = 0; index < files.length; index += 1) {
      if (isPendingProcess(index)) {
        await processEntry(index, option);
        if (runtime.session !== session) return;
      }
    }
  };

  const processOne = (index) => {
    if (!isBusy && isPendingProcess(index)) return processEntry(index, option);
  };

  const uploadEntry = async (index) => {
    const entry = entries[index];
    const file = files[index];
    const mode = getUploadMode(index);
    const onUploadProgress = (event) =>
      updateEntry(index, {
        uploadProgress: event.total ? Math.round((event.loaded * 100) / event.total) : 0,
      });

    updateEntry(index, { status: ENTRY_STATUS.UPLOADING, uploadProgress: 0 });
    try {
      const res =
        mode === MEDIA_OPTIONS.ACTUAL
          ? await uploadFile({ file, acceptedFormat: file.type, onUploadProgress })
          : await uploadMediaProcess({ id: runtime.jobIds.get(index), onUploadProgress });
      const { file_url: key, saved_percent: savedPercent = null } = res.data.data;
      runtime.jobIds.delete(index);
      updateEntry(index, { status: entry.status, key, savedPercent });
      return { file, key, savedPercent };
    } catch (err) {
      updateEntry(index, { status: entry.status, uploadProgress: 0 });
      throw err;
    }
  };

  const uploadAll = async () => {
    const results = [];
    for (let index = 0; index < files.length; index += 1) {
      const { key, savedPercent } = entries[index];
      results.push(key ? { file: files[index], key, savedPercent } : await uploadEntry(index));
    }
    return results;
  };

  const selectOption = (nextOption) => {
    if (nextOption === option) return;
    invalidateRun(runtime);
    setOption(nextOption);
    setEntries(files.map(() => INITIAL_ENTRY));
  };

  return {
    option,
    selectOption,
    entries: entries.map((entry, index) => ({ ...entry, originalUrl: originalUrls[index] })),
    isBusy,
    isUploading: entries.some(({ status }) => status === ENTRY_STATUS.UPLOADING),
    canProcess: files.some((_, index) => isPendingProcess(index)),
    canUpload: files.every(
      (_, index) => getUploadMode(index) === MEDIA_OPTIONS.ACTUAL || entries[index].status === ENTRY_STATUS.READY,
    ),
    isEntryProcessable: isProcessable,
    isEntryPending: isPendingProcess,
    processAll,
    processOne,
    uploadAll,
  };
}
