import dynamic from "next/dynamic";
const HeaderCmsPage = dynamic(() => import("@/admin/pages/header"), { ssr: false });
export default function AdminHeader() { return <HeaderCmsPage />; }
