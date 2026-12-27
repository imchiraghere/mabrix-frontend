import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMediaConfig } from "../api/utils";
import { MEDIA_UPLOAD } from "../utils/constant";

// Server limits from GET /file/config, falling back to the MEDIA_UPLOAD constants.
export function useMediaConfig() {
  const { data } = useQuery({
    queryKey: ["media-config"],
    queryFn: async () => (await getMediaConfig()).data.data,
    staleTime: Infinity,
  });

  return useMemo(
    () => ({
      showOptions: MEDIA_UPLOAD.SHOW_OPTIONS,
      maxImageSizeMb: data?.max_image_size_mb ?? MEDIA_UPLOAD.MAX_IMAGE_SIZE_MB,
      maxVideoSizeMb: data?.max_video_size_mb ?? MEDIA_UPLOAD.MAX_VIDEO_SIZE_MB,
      passthroughExt: data?.passthrough_ext ?? MEDIA_UPLOAD.PASSTHROUGH_EXT,
      pollIntervalMs: MEDIA_UPLOAD.POLL_INTERVAL_MS,
    }),
    [data],
  );
}
