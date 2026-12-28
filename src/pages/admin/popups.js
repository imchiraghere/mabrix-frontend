import dynamic from "next/dynamic";
const PopupsPage = dynamic(() => import("@/admin/pages/popups"), { ssr: false });
export default function AdminPopupsPage() {
  return <PopupsPage />;
}
