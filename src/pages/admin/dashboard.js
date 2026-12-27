import dynamic from "next/dynamic";
const DashboardPage = dynamic(() => import("@/admin/pages/dashboard"), { ssr: false });
export default function AdminDashboard() { return <DashboardPage />; }
