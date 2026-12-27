import dynamic from "next/dynamic";
const SettingsPage = dynamic(() => import("@/admin/pages/settings"), { ssr: false });
export default function AdminSettings() { return <SettingsPage />; }
