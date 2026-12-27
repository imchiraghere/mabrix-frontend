import { useState, useCallback } from "react";
import { resolveFileUrl } from "@/utils/file-url";
import { trackEvent } from "@/utils/analytics";

  const getCleanFileKey = (key) => {
    if (!key || typeof key !== "string") return "";
    let clean = key.trim();
    if (clean.includes("r2.cloudflarestorage.com")) {
      const parts = clean.split("/raysteeds-energy/");
      clean = parts[1] || parts[0];
    }
    return clean.split("?")[0].replace(/^\/+/, "");
  };

    const isDownloadableTarget = (target) => {
      if (!target || typeof target !== "string") return false;
      const trimmed = target.trim();
      if (!trimmed) return false;
      if (/\.pdf(\?.*)?$/i.test(trimmed)) return true;
      return !/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(trimmed);
    };

    const triggerBrowserDownload = (href, filename, target) => {
      const link = document.createElement("a");
      link.href = href;
      if (target) link.target = target;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    export function useFileDownload() {
      const [isDownloading, setIsDownloading] = useState(false);
      const [downloadingKey, setDownloadingKey] = useState(null);

          const downloadFile = useCallback(async (fileKeyOrUrl, defaultFilename) => {
            const rawKey = String(fileKeyOrUrl || "").trim();
            if (!rawKey) return;

              const cleanKey = getCleanFileKey(rawKey);
              const inferredName = cleanKey ? cleanKey.split("/").pop() : "";
              const baseName = defaultFilename || inferredName || "document";
              const filename = baseName.endsWith(".pdf") ? baseName : `${baseName}.pdf`;
              trackEvent("file_download", { file_name: filename });

            if (/^(\/|assets\/)/i.test(rawKey)) {
              const localPath = rawKey.startsWith("assets/") ? `/${rawKey}` : rawKey;
              triggerBrowserDownload(localPath, filename);
              return;
            }

            if (/^https?:\/\//i.test(rawKey) && !rawKey.includes("r2.cloudflarestorage.com")) {
              triggerBrowserDownload(rawKey, filename, "_blank");
              return;
            }

            const contentUrl = resolveFileUrl(cleanKey);
            const fallbackUrl = `${contentUrl}${contentUrl.includes("?") ? "&" : "?"}download=true&filename=${encodeURIComponent(filename)}`;

              try {
                setIsDownloading(true);
                setDownloadingKey(rawKey);

                const { getFileSignedUrl } = await import("@/api/files");
                const res = await getFileSignedUrl({ file_url: cleanKey, download: "true", filename });
                const signedUrl = res?.data?.url || res?.data?.file_url;

                if (signedUrl) {
                  triggerBrowserDownload(signedUrl, filename);
                } else {
                  window.location.href = fallbackUrl;
                }
        } catch {
          window.location.href = fallbackUrl;
        } finally {
        setIsDownloading(false);
        setDownloadingKey(null);
      }
    }, []);

    const getLinkProps = useCallback(
      (target, defaultFilename) => {
        const isDownload = isDownloadableTarget(target);
        const isExternal = /^https?:\/\//i.test(target || "");
        const activeDownload = Boolean(target) && isDownloading && downloadingKey === target;

        if (isDownload) {
          return {
            loading: activeDownload,
            isDownloading: activeDownload,
            onClick: (e) => {
              e.preventDefault();
              downloadFile(target, defaultFilename);
            },
          };
        }

        return {
          ...(target ? { href: target } : {}),
          ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          loading: activeDownload,
          isDownloading: activeDownload,
        };
      },
      [downloadFile, downloadingKey, isDownloading]
    );

    return {
      downloadFile,
      getLinkProps,
      isDownloading,
      downloadingKey,
    };
  }
