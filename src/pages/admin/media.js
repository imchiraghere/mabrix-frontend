import dynamic from "next/dynamic";
const MediaPage = dynamic(() => import("@/admin/pages/media"), { ssr: false });
export default function AdminMedia() { return <MediaPage />; }
