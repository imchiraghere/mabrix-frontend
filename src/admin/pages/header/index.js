import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import {
  MenuIcon,
  SquarePenIcon,
  RefreshCwIcon,
  EyeIcon,
  ExternalLinkIcon,
} from "@animateicons/react/lucide";
import { FiNavigation, FiLayers, FiPhoneCall, FiMousePointer } from "react-icons/fi";
import { getSettings, updateSettings, updateSettingsSection } from "../../api/settings";
import { showToast } from "../../utils/toast";
import { TOAST_TYPE, WEBSITE_URL } from "../../utils/constant";
import Toggle from "../../components/toggle";
import PreviewHeader from "../settings/components/preview-header";
import ModalEditHeader from "../settings/components/modal-edit-header";
import PreviewTopbar from "./components/preview-topbar";
import DrawerEditTopbar from "./components/drawer-edit-topbar";
import PagePreviewModal from "../all-pages/components/page-preview-modal";

export default function HeaderCmsPage() {
  const router = useRouter();
  const [headerData, setHeaderData] = useState({});
  const [topbarData, setTopbarData] = useState({});
  const [footerData, setFooterData] = useState({});
  const [headerLogo, setHeaderLogo] = useState("");
  const [brandAssets, setBrandAssets] = useState({});

  const [isLoading, setIsLoading] = useState(true);
  const [isSavingHeader, setIsSavingHeader] = useState(false);
  const [isSavingTopbar, setIsSavingTopbar] = useState(false);

  const [isEditHeaderOpen, setIsEditHeaderOpen] = useState(false);
  const [isEditTopbarOpen, setIsEditTopbarOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const loadHeader = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getSettings();
      const data = res?.data || {};
      setHeaderData(data.header || {});
      setTopbarData(data.topbar || {});
      setFooterData(data.footer || {});
      const assets = data.brand_assets || {};
      setBrandAssets(assets);
      setHeaderLogo(assets.headerLogo || assets.logo || "");
    } catch (err) {
      showToast({
        title: "Load Failed",
        message: err?.response?.data?.error || "Could not load header settings.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHeader();
  }, [loadHeader]);

  const handleSaveHeader = async (updated, updatedLogo) => {
    setIsSavingHeader(true);
    try {
      const nextBrandAssets =
        updatedLogo !== undefined
          ? { ...brandAssets, headerLogo: updatedLogo }
          : brandAssets;

      if (updatedLogo !== undefined) {
        await updateSettings({ header: updated, brand_assets: nextBrandAssets });
        setBrandAssets(nextBrandAssets);
        setHeaderLogo(updatedLogo);
      } else {
        await updateSettingsSection({ section: "header", data: updated });
      }

      setHeaderData(updated);
      setIsEditHeaderOpen(false);
      showToast({
        title: "Main Header Updated",
        message: "Website header, logo & navigation saved to database.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save header settings.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSavingHeader(false);
    }
  };

  const handleSaveTopbar = async (updated) => {
    setIsSavingTopbar(true);
    try {
      await updateSettingsSection({ section: "topbar", data: updated });
      setTopbarData(updated);
      setIsEditTopbarOpen(false);
      showToast({
        title: "Top Subheader Updated",
        message: "Top subheader settings saved and synced live.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save top subheader.",
        type: TOAST_TYPE.ERROR,
      });
    } finally {
      setIsSavingTopbar(false);
    }
  };

  const handleToggleTopbarVisibility = async (checked) => {
    const next = { ...topbarData, is_active: checked };
    setTopbarData(next);
    try {
      await updateSettingsSection({ section: "topbar", data: next });
      showToast({
        title: checked ? "Top Subheader Visible" : "Top Subheader Hidden",
        message: checked
          ? "Top subheader is now visible on the live website."
          : "Top subheader is now hidden on the live website.",
        type: TOAST_TYPE.INFO,
      });
    } catch {
      setTopbarData(topbarData);
      showToast({
        title: "Update Failed",
        message: "Could not update Top Subheader visibility.",
        type: TOAST_TYPE.ERROR,
      });
    }
  };

  const navItems = Array.isArray(headerData?.pages)
    ? headerData.pages
    : Array.isArray(headerData?.navigation)
      ? headerData.navigation
      : [];

  const dropdownCount = navItems.reduce(
    (acc, item) =>
      acc +
      (item?.has_subcategory && Array.isArray(item?.subcategories) && item.subcategories.length > 0
        ? 1
        : 0),
    0
  );

  const ctaLabel =
    headerData?.ctaText ||
    headerData?.ctaButton?.label ||
    headerData?.ctaButton?.text ||
    "Configured";

  const isTopbarActive = topbarData?.is_active !== false;

  return (
    <div className="space-y-5 pb-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-1)] tracking-tight">
              Header & Navigation Menu
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              Live Synced
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-2)] mt-0.5">
            Manage the Top Small Subheader and Main Navigation Header independently with instant live sync.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadHeader}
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
            onClick={() => setIsEditHeaderOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/20 cursor-pointer"
          >
            <SquarePenIcon size={14} />
            <span>Edit Header</span>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Menu Items", value: navItems.length, icon: FiNavigation, color: "text-blue-500 bg-blue-500/10" },
          { label: "Dropdown Menus", value: dropdownCount, icon: FiLayers, color: "text-purple-500 bg-purple-500/10" },
          { label: "CTA Button", value: ctaLabel, icon: FiMousePointer, color: "text-amber-500 bg-amber-500/10", small: true },
          { label: "Top Subheader", value: isTopbarActive ? "Visible" : "Hidden", icon: FiPhoneCall, color: isTopbarActive ? "text-emerald-500 bg-emerald-500/10" : "text-amber-500 bg-amber-500/10", small: true },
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

      {/* SECTION 01: TOP SMALL SUBHEADER (Separate Control & Editable Drawer) */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] shadow-xs">
        <div className="px-5 py-4 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#101438] text-[#ffbe18] flex items-center justify-center text-xs font-extrabold">
              01
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-[var(--text-1)]">
                  Top Small Subheader (TopBar)
                </h2>
                <span
                  className={
                    isTopbarActive
                      ? "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400"
                  }
                >
                  {isTopbarActive ? "Visible" : "Hidden"}
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-2)]">
                Controls phone, email, and social links strip above the navbar independently from the Main Header.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[var(--text-2)]">
                {isTopbarActive ? "Show" : "Hide"}
              </span>
              <Toggle
                enabled={isTopbarActive}
                onChange={handleToggleTopbarVisibility}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsEditTopbarOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-xs cursor-pointer"
            >
              <SquarePenIcon size={13} />
              <span>Edit Subheader</span>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          {isLoading ? (
            <div className="h-12 rounded-xl bg-[var(--panel-2)] animate-pulse" />
          ) : (
            <PreviewTopbar topbar={topbarData} header={headerData} footer={footerData} />
          )}
        </div>
      </div>

      {/* SECTION 02: MAIN HEADER & NAVIGATION MENU */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] shadow-xs">
        <div className="px-5 py-4 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <MenuIcon size={16} />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[var(--text-1)]">
                Main Header & Navigation Preview
              </h2>
              <p className="text-[11px] text-[var(--text-2)]">
                Synced directly with PostgreSQL `settings.header` — updates reflect immediately on your live website.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/admin/footer")}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer self-start sm:self-auto"
          >
            Go to Footer Settings →
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-visible">
          {isLoading ? (
            <div className="h-44 rounded-2xl bg-[var(--panel-2)] animate-pulse" />
          ) : (
            <PreviewHeader data={headerData} logo={headerLogo} />
          )}
        </div>
      </div>

      {/* Separate Right-to-Left Side Drawer for Top Small Subheader */}
      <DrawerEditTopbar
        isOpen={isEditTopbarOpen}
        topbar={topbarData}
        header={headerData}
        footer={footerData}
        isSaving={isSavingTopbar}
        onSave={handleSaveTopbar}
        onClose={() => setIsEditTopbarOpen(false)}
      />

      {/* Right-to-Left Side Drawer for Main Header */}
      <ModalEditHeader
        isOpen={isEditHeaderOpen}
        data={headerData}
        logo={headerLogo}
        isSaving={isSavingHeader}
        onSave={handleSaveHeader}
        onClose={() => setIsEditHeaderOpen(false)}
      />

      {/* Smooth Live Site Preview Modal */}
      {isPreviewOpen && (
        <PagePreviewModal
          page={{ title: "Header — Live Website Preview", livePath: "/" }}
          onClose={() => setIsPreviewOpen(false)}
          onEdit={() => setIsEditHeaderOpen(true)}
        />
      )}
    </div>
  );
}
