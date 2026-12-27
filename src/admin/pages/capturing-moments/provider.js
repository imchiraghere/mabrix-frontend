import { useState, useCallback, useEffect, useMemo } from "react";
import generateContext from "../../utils/generate-context";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE } from "../../utils/constant";
import {
  INITIAL_SECTION_STATUS,
  BANNER,
  PHOTO,
  VIDEO,
  getInitialBanner,
  getInitialMoments,
  getBlankPhoto,
  getBlankVideo,
} from "./helper";
import { getPage, updatePageSection } from "../../api/pages";
import { getMoments, bulkSaveMoments } from "../../api/capturing-moments";

// Page sections live in the `pages` table, photos and videos in the `capturing_moments` table.
const composePage = (page, photos, videos) => ({
  ...(page || {}),
  moments: { ...(page?.moments || {}), photos, videos },
});

const useProvider = () => {
  const [pageData, setPageData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(BANNER);
  const [activeModal, setActiveModal] = useState(null);
  const [currentMedia, setCurrentMedia] = useState(getBlankPhoto());
  const [mediaType, setMediaType] = useState("photo");
  const [isEditing, setIsEditing] = useState(false);
  const [sectionStatus, setSectionStatus] = useState(INITIAL_SECTION_STATUS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [bulkUploading, setBulkUploading] = useState(false);
  const [bulkUploadingVideos, setBulkUploadingVideos] = useState(false);

  const banner = useMemo(() => getInitialBanner(pageData?.banner), [pageData?.banner]);
  const moments = useMemo(() => getInitialMoments(pageData?.moments), [pageData?.moments]);
  const photos = useMemo(() => moments?.photos || [], [moments]);
  const videos = useMemo(() => moments?.videos || [], [moments]);

  const fetchMomentsPage = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, photosRes, videosRes] = await Promise.all([
        getPage("capturing_moments"),
        getMoments({ media_type: "photo" }),
        getMoments({ media_type: "video" }),
      ]);
      if (pageRes?.data) {
        setPageData(composePage(pageRes.data, photosRes?.data?.data || [], videosRes?.data?.data || []));
        if (pageRes.data.sectionStatus) {
          setSectionStatus(pageRes.data.sectionStatus);
        }
      } else {
        setPageData({});
        setSectionStatus(INITIAL_SECTION_STATUS);
      }
    } catch (err) {
      setPageData({});
      setSectionStatus(INITIAL_SECTION_STATUS);
      showToast({
        title: "Database Error",
        message: err?.response?.data?.error || err.message || "Failed to load moments data.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMomentsPage();
  }, [fetchMomentsPage]);

  const updateSection = useCallback(
    async (sectionKey, updatedData, options = {}) => {
      try {
        setIsSaving(true);
        setPageData((prev) => ({
          ...prev,
          [sectionKey]: updatedData,
        }));
        setActiveModal(null);

        // The "moments" section carries photos and videos: header fields go to the page, each media list
        // that changed is saved as one ordered list.
        const isMomentsSection = sectionKey === "moments";
        const { photos: nextPhotos, videos: nextVideos, ...sectionData } = isMomentsSection ? updatedData : { ...updatedData };
        const pageRes = await updatePageSection({
          page_key: "capturing_moments",
          section: sectionKey,
          data: isMomentsSection ? sectionData : updatedData,
        });
        let savedPhotos = null;
        let savedVideos = null;
        if (isMomentsSection && Array.isArray(nextPhotos) && JSON.stringify(nextPhotos) !== JSON.stringify(photos)) {
          savedPhotos = (await bulkSaveMoments({ media_type: "photo", items: nextPhotos }))?.data?.data;
        }
        if (isMomentsSection && Array.isArray(nextVideos) && JSON.stringify(nextVideos) !== JSON.stringify(videos)) {
          savedVideos = (await bulkSaveMoments({ media_type: "video", items: nextVideos }))?.data?.data;
        }
        if (pageRes?.data) {
          setPageData((prev) =>
            composePage(
              pageRes.data,
              savedPhotos || prev?.moments?.photos || [],
              savedVideos || prev?.moments?.videos || [],
            ),
          );
        }

        if (!options?.silent) {
          showToast({
            title: options?.toastTitle || "Changes Saved",
            message:
              options?.toastMessage ||
              "Moments page section updated in database successfully.",
            type: TOAST_TYPE.SUCCESS,
          });
        }
      } catch (err) {
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not save section changes.",
          type: TOAST_TYPE.ERROR,
        });
        fetchMomentsPage();
      } finally {
        setIsSaving(false);
      }
    },
    [fetchMomentsPage, photos, videos],
  );

  const toggleSectionStatus = useCallback(
    async (key, sectionName) => {
      const nextState = sectionStatus[key] === false;
      const nextStatus = { ...sectionStatus, [key]: nextState };
      setSectionStatus(nextStatus);

      try {
        await updatePageSection({ page_key: "capturing_moments", section: "sectionStatus", data: nextStatus });
        showToast({
          title: "Section Visibility",
          message: `${sectionName || "Section"} status set to ${nextState ? "Active" : "Inactive"}.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        setSectionStatus(sectionStatus);
        showToast({
          title: "Save Failed",
          message: err?.response?.data?.error || "Could not update section status.",
          type: TOAST_TYPE.ERROR,
        });
      }
    },
    [sectionStatus],
  );

  const isSectionActive = useCallback(
    (key) => sectionStatus[key] !== false,
    [sectionStatus],
  );

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const updateBanner = useCallback(
    (newBanner) => {
      updateSection("banner", newBanner);
    },
    [updateSection],
  );

  const updateMomentsHeader = useCallback(
    (headerValues) => {
      const updatedMoments = {
        ...moments,
        tag_title: headerValues.tag_title,
        title_dark: headerValues.title_dark,
        title_light: headerValues.title_light,
        desc: headerValues.desc,
      };
      updateSection("moments", updatedMoments);
    },
    [moments, updateSection],
  );

  const handleOpenAddPhoto = useCallback(() => {
    setCurrentMedia(getBlankPhoto());
    setMediaType("photo");
    setIsEditing(false);
    setActiveModal(PHOTO);
  }, []);

  const handleOpenEditPhoto = useCallback((photo) => {
    setCurrentMedia(photo);
    setMediaType("photo");
    setIsEditing(true);
    setActiveModal(PHOTO);
  }, []);

  const handleDeletePhoto = useCallback(
    async (id) => {
      const updatedPhotos = photos.filter((p) => String(p.id) !== String(id));
      await updateSection(
        "moments",
        {
          ...moments,
          photos: updatedPhotos,
        },
        {
          toastTitle: "Photo Deleted",
          toastMessage: "The on-site photo was deleted successfully.",
        },
      );
    },
    [photos, moments, updateSection],
  );

  const handleBulkDeletePhotos = useCallback(
    async (idsToDelete) => {
      if (!idsToDelete || !idsToDelete.length) return;
      const idsSet = new Set(idsToDelete.map((id) => String(id)));
      const updatedPhotos = photos.filter((p) => !idsSet.has(String(p.id)));
      await updateSection(
        "moments",
        {
          ...moments,
          photos: updatedPhotos,
        },
        {
          toastTitle: "Photos Deleted",
          toastMessage: `Successfully deleted ${idsToDelete.length} photo(s) from gallery.`,
        },
      );
    },
    [photos, moments, updateSection],
  );

  const handleOpenAddVideo = useCallback(() => {
    setCurrentMedia(getBlankVideo());
    setMediaType("video");
    setIsEditing(false);
    setActiveModal(VIDEO);
  }, []);

  const handleOpenEditVideo = useCallback((video) => {
    setCurrentMedia(video);
    setMediaType("video");
    setIsEditing(true);
    setActiveModal(VIDEO);
  }, []);

  const handleDeleteVideo = useCallback(
    async (id) => {
      const updatedVideos = videos.filter((v) => String(v.id) !== String(id));
      await updateSection(
        "moments",
        {
          ...moments,
          videos: updatedVideos,
        },
        {
          toastTitle: "Video Deleted",
          toastMessage: "The video reel was deleted successfully.",
        },
      );
    },
    [videos, moments, updateSection],
  );

  const handleBulkDeleteVideos = useCallback(
    async (idsToDelete) => {
      if (!idsToDelete || !idsToDelete.length) return;
      const idsSet = new Set(idsToDelete.map((id) => String(id)));
      const updatedVideos = videos.filter((v) => !idsSet.has(String(v.id)));
      await updateSection(
        "moments",
        {
          ...moments,
          videos: updatedVideos,
        },
        {
          toastTitle: "Videos Deleted",
          toastMessage: `Successfully deleted ${idsToDelete.length} video(s) from gallery.`,
        },
      );
    },
    [videos, moments, updateSection],
  );

  const handleSaveMedia = useCallback(
    async (mediaData) => {
      const mediaId = mediaData.id || Date.now();
      const itemToSave = { ...mediaData, id: mediaId };

      if (mediaType === "photo" || activeModal === PHOTO) {
        const exists = photos.some((p) => String(p.id) === String(mediaData.id));
        const updatedPhotos = exists
          ? photos.map((p) => (String(p.id) === String(mediaData.id) ? itemToSave : p))
          : [itemToSave, ...photos];

        await updateSection("moments", {
          ...moments,
          photos: updatedPhotos,
        });
      } else {
        const exists = videos.some((v) => String(v.id) === String(mediaData.id));
        const updatedVideos = exists
          ? videos.map((v) => (String(v.id) === String(mediaData.id) ? itemToSave : v))
          : [itemToSave, ...videos];

        await updateSection("moments", {
          ...moments,
          videos: updatedVideos,
        });
      }
    },
    [mediaType, activeModal, photos, videos, moments, updateSection],
  );

  const handleBulkUploadPhotos = useCallback(
    async (results) => {
      try {
        setBulkUploading(true);
        const newPhotos = results.map(({ file, key }, i) => ({
          id: Date.now() + i,
          title: "",
          tag: "",
          img: key,
          alt: file.name,
        }));

        await updateSection("moments", {
          ...moments,
          photos: [...newPhotos, ...photos],
        });

        showToast({
          title: "Bulk Upload Complete",
          message: `Successfully uploaded and added ${newPhotos.length} new photos.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Bulk Upload Failed",
          message: err?.response?.data?.error || err.message || "Failed to upload bulk photos.",
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setBulkUploading(false);
      }
    },
    [photos, moments, updateSection],
  );

  const handleBulkUploadVideos = useCallback(
    async (results) => {
      try {
        setBulkUploadingVideos(true);
        const newVideos = results.map(({ file, key }, i) => ({
          id: Date.now() + i,
          title: file.name ? file.name.replace(/\.[^/.]+$/, "") : "",
          tag: "",
          video: key,
        }));

        await updateSection("moments", {
          ...moments,
          videos: [...newVideos, ...videos],
        });

        showToast({
          title: "Bulk Upload Complete",
          message: `Successfully uploaded and added ${newVideos.length} new videos.`,
          type: TOAST_TYPE.SUCCESS,
        });
      } catch (err) {
        showToast({
          title: "Bulk Upload Failed",
          message: err?.response?.data?.error || err.message || "Failed to upload bulk videos.",
          type: TOAST_TYPE.ERROR,
        });
      } finally {
        setBulkUploadingVideos(false);
      }
    },
    [videos, moments, updateSection],
  );

  const handleResetDefaults = useCallback(async () => {
    const defaultBanner = getInitialBanner();
    const defaultMoments = getInitialMoments();
    await updateSection("banner", defaultBanner);
    await updateSection("moments", defaultMoments);
    showToast({
      title: "Moments Restored",
      message: "Restored gallery sections.",
      type: TOAST_TYPE.SUCCESS,
    });
  }, [updateSection]);

  return {
    pageData,
    openAccordion,
    activeModal,
    currentMedia,
    mediaType,
    isEditing,
    sectionStatus,
    isLoading,
    isSaving,
    bulkUploading,
    bulkUploadingVideos,

    banner,
    moments,
    photos,
    videos,

    fetchMomentsPage,
    updateSection,
    toggleSectionStatus,
    updateBanner,
    updateMomentsHeader,

    isSectionActive,
    toggleAccordion,
    setOpenAccordion,
    setActiveModal,
    handleOpenAddPhoto,
    handleOpenEditPhoto,
    handleDeletePhoto,
    handleBulkDeletePhotos,
    handleOpenAddVideo,
    handleOpenEditVideo,
    handleDeleteVideo,
    handleBulkDeleteVideos,
    handleSaveMedia,
    handleBulkUploadPhotos,
    handleBulkUploadVideos,
    handleResetDefaults,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
