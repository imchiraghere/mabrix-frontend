import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import {
  LayoutGridIcon,
  SquarePenIcon,
  RefreshCwIcon,
  EyeIcon,
  ExternalLinkIcon,
} from "@animateicons/react/lucide";
import { FiColumns, FiLink2, FiMapPin, FiType } from "react-icons/fi";
import { getSettings, updateSettingsSection } from "../../api/settings";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE, WEBSITE_URL } from "../../utils/constant";
import PreviewFooter from "../settings/components/preview-footer";
import ModalEditFooter from "../settings/components/modal-edit-footer";
import PagePreviewModal from "../all-pages/components/page-preview-modal";

export default function FooterCmsPage() {
  const router = useRouter();
  const [footerData, setFooterData] = useState({});
  const [footerLogo, setFooterLogo] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const loadFooter = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getSettings();
      const data = res?.data || {};
      setFooterData(data.footer || {});
      setFooterLogo(data.brand_assets?.footerLogo || data.brand_assets?.logo || "");
    } catch (err) {
      showToast({
        title: "Load Failed",
        message: err?.response?.data?.error || "Could not load footer settings.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFooter();
  }, [loadFooter]);

  const handleSaveFooter = async (updated) => {
    setIsSaving(true);
    try {
      await updateSettingsSection({ section: "footer", data: updated });
      setFooterData(updated);
      setIsEditOpen(false);
      showToast({
        title: "Footer Updated",
        message: "Website footer & directory saved to database.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save footer settings.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const quickLinksCount =
    (Array.isArray(footerData?.quickLinks) ? footerData.quickLinks.length : 0) +
    (Array.isArray(footerData?.companyLinks) ? footerData.companyLinks.length : 0) +
    (Array.isArray(footerData?.serviceLinks) ? footerData.serviceLinks.length : 0) +
    (Array.isArray(footerData?.legalLinks) ? footerData.legalLinks.length : 0);

  const columnsCount = Array.isArray(footerData?.columns)
    ? footerData.columns.length
    : Array.isArray(footerData?.sections)
      ? footerData.sections.length
      : 3;

  const addressesCount = Array.isArray(footerData?.addresses)
    ? footerData.addresses.length
    : footerData?.address
      ? 1
      : 0;

  const watermark = footerData?.watermark || footerData?.brandWatermark || "MABRIX";

  return (
    <div className="space-y-5 pb-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-1)] tracking-tight">
              Footer & Brand Directory
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              Live Synced
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-2)] mt-0.5">
            Manage footer logo, about blurb, brand watermark, quick & legal links, social profiles, and office addresses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadFooter}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:bg-[var(--panel-2)] cursor-pointer"
          >
            <RefreshCwIcon size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 cursor-pointer"
          >
            <EyeIcon size={14} />
            <span>Preview Live</span>
          </button>

          <a
            href={WEBSITE_URL || "/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--panel)] text-[var(--text-1)] hover:border-amber-400 cursor-pointer"
          >
            <ExternalLinkIcon size={13} />
            <span className="hidden sm:inline">Open Site</span>
          </a>

          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 cursor-pointer"
          >
            <SquarePenIcon size={14} />
            <span>Edit Footer</span>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Watermark Text", value: watermark, icon: FiType, color: "text-amber-500 bg-amber-500/10", small: true },
          { label: "Footer Columns", value: columnsCount, icon: FiColumns, color: "text-blue-500 bg-blue-500/10" },
          { label: "Directory Links", value: quickLinksCount, icon: FiLink2, color: "text-purple-500 bg-purple-500/10" },
          { label: "Office Addresses", value: addressesCount, icon: FiMapPin, color: "text-emerald-500 bg-emerald-500/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-4 flex items-center justify-between shadow-xs"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-2)] block">
                  {stat.label}
                </span>
                <span
                  className={
                    stat.small
                      ? "text-sm font-extrabold text-[var(--text-1)] mt-1.5 block truncate"
                      : "text-2xl font-extrabold text-[var(--text-1)] mt-1 block"
                  }
                >
                  {isLoading ? "—" : stat.value}
                </span>
              </div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <Icon size={18} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Preview Card */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] shadow-xs">
        <div className="px-5 py-4 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <LayoutGridIcon size={16} />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[var(--text-1)]">
                Active Footer Layout Preview
              </h2>
              <p className="text-[11px] text-[var(--text-2)]">
                Synced directly with PostgreSQL `settings.footer` — updates reflect immediately on your live website.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/admin/header")}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer self-start sm:self-auto"
          >
            Go to Header Settings →
          </button>
        </div>

        <div className="p-5">
          {isLoading ? (
            <div className="h-52 rounded-2xl bg-[var(--panel-2)] animate-pulse" />
          ) : (
            <PreviewFooter data={footerData} logo={footerLogo} />
          )}
        </div>
      </div>

      {/* Edit Side Drawer */}
      <ModalEditFooter
        isOpen={isEditOpen}
        data={footerData}
        isSaving={isSaving}
        onSave={handleSaveFooter}
        onClose={() => setIsEditOpen(false)}
      />

      {/* Smooth Live Site Preview Modal */}
      {isPreviewOpen && (
        <PagePreviewModal
          page={{ title: "Footer — Live Website Preview", livePath: "/" }}
          onClose={() => setIsPreviewOpen(false)}
          onEdit={() => setIsEditOpen(true)}
        />
      )}
    </div>
  );
}
