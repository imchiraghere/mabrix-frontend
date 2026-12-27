import dynamic from "next/dynamic";
const ProfilePage = dynamic(() => import("@/admin/pages/profile"), { ssr: false });
export default function AdminProfile() { return <ProfilePage />; }
