import React, { useState } from "react";
import { Formik, Form } from "formik";
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import Label from "../../components/label";
import { FormikInput } from "../../components/input";
import MediaCardUploader from "../../components/media-card-uploader";
import { useStore } from "../../utils/context";
import {
  MODULE_DEFINITIONS,
  ROLE_PRESETS,
  checkModulePermission,
} from "../../utils/permissions";
import { showToast } from "../../utils/toast";
import {
  UserIcon,
  ShieldCheckIcon,
  LockIcon,
  PencilIcon,
  EyeIcon,
  KeyIcon,
  CheckIcon,
  SparklesIcon,
  ClockIcon,
} from "@animateicons/react/lucide";

export default function ProfilePage() {
  const {
    currentUser,
    setCurrentUser,
    teamMembers,
    switchActiveUser,
    updateTeamMember,
  } = useStore();

  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'permissions' | 'security'
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const currentRoleConfig =
    ROLE_PRESETS[currentUser?.role] || ROLE_PRESETS.SUPER_ADMIN;

  const handleSaveProfile = (values) => {
    updateTeamMember(currentUser.id, values);
    setCurrentUser((prev) => ({ ...prev, ...values }));
    showToast({
      title: "Profile Saved",
      message: "Your administrator profile details have been updated.",
      type: "success",
    });
  };

  const handleChangePassword = (values, { resetForm }) => {
    resetForm();
    showToast({
      title: "Password Updated",
      message: "Your administrative password was changed successfully.",
      type: "success",
    });
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up pb-12">
      <PageHeader
        title="Admin Profile & Access Control"
        description="View personal account information, security credentials, and inspect active permissions across all website CMS modules."
      />

      {/* Quick Role / User Switcher Banner */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-r from-[#f97316] to-[#f59e0b] text-white flex items-center justify-center shrink-0 shadow-xs">
            <SparklesIcon size={16} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
              Interactive Permission Testing Persona
            </h4>
            <p className="text-[10px] sm:text-[11px] text-amber-700 dark:text-amber-400">
              Switch active persona to test view/edit access across all admin modules.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap w-full md:w-auto">
          {teamMembers.map((member) => {
            const isSelected = currentUser?.id === member.id;
            const role = ROLE_PRESETS[member.role] || { label: member.role };
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => switchActiveUser(member.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-md shadow-orange-500/25 font-extrabold"
                    : "bg-white dark:bg-[#101438] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50"
                }`}
              >
                <span>{member.name.split(" ")[0]}</span>
                <span className="text-[9px] sm:text-[10px] opacity-80 font-normal">({role.label})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs Bar - Scrollable and responsive on mobile */}
      <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto no-scrollbar flex-nowrap">
        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === "profile"
              ? "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white font-extrabold shadow-md shadow-orange-500/25"
              : "bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-white"
          }`}
        >
          <UserIcon size={13} />
          <span>My Profile Details</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("permissions")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === "permissions"
              ? "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white font-extrabold shadow-md shadow-orange-500/25"
              : "bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-white"
          }`}
        >
          <ShieldCheckIcon size={13} />
          <span>Effective Permissions Matrix</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === "security"
              ? "bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white font-extrabold shadow-md shadow-orange-500/25"
              : "bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-white"
          }`}
        >
          <KeyIcon size={13} />
          <span>Security & Password</span>
        </button>
      </div>

      {/* TAB 1: PROFILE DETAILS */}
      {activeTab === "profile" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <div className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0c102c] shadow-xs flex flex-col items-center text-center space-y-4">
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-2 border-amber-500/30 flex items-center justify-center shadow-md">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-black text-amber-500">
                  {currentUser?.name?.[0] || "A"}
                </span>
              )}
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {currentUser?.name || "Admin Officer"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                {currentUser?.email}
              </p>
              <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                <ShieldCheckIcon size={13} />
                <span>{currentRoleConfig.label}</span>
              </div>
            </div>

            <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-left text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Designation:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentUser?.designation || "Executive"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-semibold text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Last Activity:</span>
                <span className="font-semibold text-slate-500 flex items-center gap-1">
                  <ClockIcon size={12} />
                  {currentUser?.lastLogin || "Today"}
                </span>
              </div>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div className="lg:col-span-2 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0c102c] shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Edit Personal Information
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Update your administrative name, contact phone, and avatar.
              </p>
            </div>

            <Formik
              initialValues={{
                name: currentUser?.name || "",
                email: currentUser?.email || "",
                phone: currentUser?.phone || "",
                designation: currentUser?.designation || "",
                avatar: currentUser?.avatar || "",
              }}
              enableReinitialize
              onSubmit={handleSaveProfile}
            >
              {({ values, setFieldValue }) => (
                <Form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormikInput
                      name="name"
                      label="Full Name"
                      placeholder="e.g. Arvind Sharma"
                      required
                    />
                    <FormikInput
                      name="email"
                      label="Corporate Email Address"
                      type="email"
                      placeholder="admin@raysteedsenergy.com"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormikInput
                      name="phone"
                      label="Contact Phone"
                      placeholder="+91 97600 12345"
                    />
                    <FormikInput
                      name="designation"
                      label="Corporate Designation"
                      placeholder="e.g. Chief Operations Officer"
                    />
                  </div>

                  <div>
                    <Label text="Profile Avatar Image" />
                    <MediaCardUploader
                      type="image"
                      value={values.avatar}
                      onUpload={(url) => setFieldValue("avatar", url)}
                      onRemove={() => setFieldValue("avatar", "")}
                      label="Avatar Photo"
                      sublabel="Square recommended: 400x400px"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <Button
                      variant="primary"
                      size="sm"
                      type="submit"
                      leftIcon={<CheckIcon size={14} />}
                    >
                      Save Profile Updates
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      {/* TAB 2: PERMISSIONS MATRIX */}
      {activeTab === "permissions" && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0c102c] border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                Active Role
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {currentRoleConfig.label} Access Rights
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl mt-0.5">
                {currentRoleConfig.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                ● Live Enforced
              </span>
            </div>
          </div>

          {/* Module-by-Module Permission Table */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0c102c] border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              Website CMS & Operations Permissions List
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MODULE_DEFINITIONS.map((mod) => {
                const perm = checkModulePermission(currentUser, mod.key);
                const isEdit = perm === "edit";
                const isView = perm === "view";
                const isNone = perm === "none";

                return (
                  <div
                    key={mod.key}
                    className={`p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                      isNone
                        ? "bg-slate-50/50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800/80 opacity-70"
                        : "bg-white dark:bg-[#101438] border-slate-200/90 dark:border-slate-800 shadow-2xs"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {mod.label}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800">
                          {mod.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                        {mod.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      {isEdit && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-2xs">
                          <PencilIcon size={12} />
                          Full Edit
                        </span>
                      )}
                      {isView && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                          <EyeIcon size={12} />
                          View Only
                        </span>
                      )}
                      {isNone && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/25">
                          <LockIcon size={12} />
                          No Access
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SECURITY & PASSWORD */}
      {activeTab === "security" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Change Password Card */}
          <div className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0c102c] shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Change Account Password
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ensure your administrative password uses at least 8 characters with numbers and symbols.
              </p>
            </div>

            <Formik
              initialValues={{ currentPassword: "", newPassword: "", confirmPassword: "" }}
              onSubmit={handleChangePassword}
            >
              {() => (
                <Form className="space-y-3.5">
                  <FormikInput
                    name="currentPassword"
                    label="Current Password"
                    type="password"
                    placeholder="••••••••"
                    required
                  />

                  <FormikInput
                    name="newPassword"
                    label="New Secure Password"
                    type="password"
                    placeholder="••••••••"
                    required
                  />

                  <FormikInput
                    name="confirmPassword"
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    required
                  />

                  <div className="pt-2 flex justify-end">
                    <Button
                      variant="primary"
                      size="sm"
                      type="submit"
                      leftIcon={<KeyIcon size={14} />}
                    >
                      Update Password
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          {/* 2FA & Session Security Card */}
          <div className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0c102c] shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Two-Factor Security & Active Sessions
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Strengthen administrative access against unauthorized sign-in attempts.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  Two-Factor Authentication (2FA)
                </span>
                <span className="text-[11px] text-slate-500">
                  Require an SMS OTP or Google Authenticator token when signing in.
                </span>
              </div>
              <input
                type="checkbox"
                checked={twoFactorEnabled}
                onChange={(e) => {
                  setTwoFactorEnabled(e.target.checked);
                  showToast({
                    title: e.target.checked ? "2FA Activated" : "2FA Deactivated",
                    message: e.target.checked
                      ? "Two-factor authentication is now active on your account."
                      : "Two-factor authentication has been turned off.",
                    type: e.target.checked ? "success" : "info",
                  });
                }}
                className="w-4 h-4 accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Active Authorized Session:
              </span>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    Windows PC • Chrome Browser
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    IP: 192.168.1.42 • Dehradun, Uttarakhand
                  </span>
                </div>
                <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  This Device
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
