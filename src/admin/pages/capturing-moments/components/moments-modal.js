import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { PHOTO, VIDEO } from "../helper";
import { parseVideoUrl } from "../../../utils/video-url";
import { CameraIcon, VideoIcon, CheckIcon, UploadIcon, LinkIcon, ExternalLinkIcon } from "@animateicons/react/lucide";

const VideoUrlPreview = ({ url }) => {
  const parsed = parseVideoUrl(url);
  if (parsed.kind === "empty") return null;

  if (parsed.kind === "youtube" && parsed.thumbnailUrl) {
    return (
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 relative aspect-video">
        <img src={parsed.thumbnailUrl} alt="YouTube thumbnail" className="w-full h-full object-cover" />
        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-bold">
          YouTube Preview
        </span>
      </div>
    );
  }

  if (parsed.kind === "file" && /^https?:\/\//i.test(parsed.originalUrl)) {
    return (
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 aspect-video">
        <video src={parsed.originalUrl} controls muted className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900/70 p-3 flex items-center justify-between gap-2 text-xs">
      <span className="font-semibold text-slate-600 dark:text-slate-300 truncate">
        {parsed.kind === "vimeo" ? "Vimeo Video URL" : "External Video Link"}
      </span>
      <a
        href={parsed.originalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-bold text-amber-600 hover:underline shrink-0"
      >
        <span>Open</span>
        <ExternalLinkIcon size={12} />
      </a>
    </div>
  );
};

const MomentsModal = () => {
  const {
    activeModal,
    setActiveModal,
    currentMedia,
    mediaType,
    isEditing,
    handleSaveMedia,
    isSaving,
  } = usePageProvider();

  const isVideo = activeModal === VIDEO || mediaType === "video";
  const [videoMode, setVideoMode] = useState("upload");

  useEffect(() => {
    if (!isVideo) return;
    const raw = currentMedia?.video || "";
    const parsed = parseVideoUrl(raw);
    const isExternalUrl =
      parsed.kind === "youtube" ||
      parsed.kind === "vimeo" ||
      parsed.kind === "external" ||
      /^https?:\/\//i.test(raw);
    setVideoMode(raw && isExternalUrl ? "url" : "upload");
  }, [isVideo, currentMedia?.video, activeModal]);

  return (
    <Modal
      isOpen={activeModal === PHOTO || activeModal === VIDEO}
      onClose={() => setActiveModal(null)}
      zIndex={1050}
      title={
        isEditing
          ? `Edit ${isVideo ? "Video Reel" : "Photo"}: ${currentMedia?.title || currentMedia?.id || ""}`
          : `Add New ${isVideo ? "Video Reel" : "Installation Photo"}`
      }
      subtitle={`Configure media title, category tag, and ${isVideo ? "upload a video file or paste a video URL" : "upload an image"}.`}
      icon={isVideo ? VideoIcon : CameraIcon}
      maxWidth="max-w-2xl"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={() => setActiveModal(null)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="submit"
            form="moments-media-form"
            isLoading={isSaving}
            leftIcon={<CheckIcon size={14} />}
          >
            {isEditing ? "Save Changes" : `Publish ${isVideo ? "Video" : "Photo"}`}
          </Button>
        </>
      }
    >
      <Formik
        initialValues={currentMedia}
        enableReinitialize
        onSubmit={(values) => {
          handleSaveMedia(values);
        }}
      >
        {({ values, setFieldValue }) => (
                <Form id="moments-media-form" className="py-2 space-y-4">
                  {isVideo && (
                    <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setVideoMode("upload")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${videoMode === "upload"
                          ? "bg-amber-400 text-slate-950 shadow-xs"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                          }`}
                      >
                        <UploadIcon size={13} />
                        <span>Upload Video</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoMode("url")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${videoMode === "url"
                          ? "bg-amber-400 text-slate-950 shadow-xs"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                          }`}
                      >
                        <LinkIcon size={13} />
                        <span>Video URL</span>
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {!isVideo || videoMode === "upload" ? (
                      <div className="w-full sm:w-52 shrink-0 space-y-1.5">
                        <Label text={isVideo ? "Reel / Video File" : "Photograph"} required />
                        <MediaCardUploader
                          type={isVideo ? "video" : "image"}
                          value={isVideo ? values.video : values.img}
                          onUpload={(url) => setFieldValue(isVideo ? "video" : "img", url)}
                          onRemove={() => setFieldValue(isVideo ? "video" : "img", "")}
                          label={isVideo ? "Video File" : "Photo"}
                          sublabel={isVideo ? "MP4 / WebM" : "JPG / PNG / WEBP"}
                          aspectRatio={isVideo ? "aspect-video" : "aspect-4/3"}
                          className="w-full"
                        />
                      </div>
                    ) : (
                      <div className="w-full sm:w-64 shrink-0 space-y-2.5">
                        <FormikInput
                          name="video"
                          label="Video URL"
                          placeholder="https://www.youtube.com/watch?v=..."
                          required
                        />
                        <VideoUrlPreview url={values.video} />
                      </div>
                    )}

                    <div className="flex-1 w-full space-y-3">
                      <FormikInput
                        name="title"
                        label="Media Title"
                        placeholder={isVideo ? "e.g. Solar Panel Array Installation" : "e.g. Commercial Rooftop Array"}
                        required
                      />
                      <FormikInput
                        name="tag"
                        label="Category Tag"
                        placeholder="e.g. Residential, Commercial, Quality Assurance"
                        required
                      />
                      <FormikInput
                        name="alt"
                        label="Alt Text / Accessibility"
                        placeholder="e.g. Raysteeds rooftop solar installation"
                      />
                    </div>
                  </div>
                </Form>
        )}
              </Formik>
            </Modal>
            );
};

            export default MomentsModal;
