import dynamic from "next/dynamic";
const AllPages = dynamic(() => import("@/admin/pages/all-pages"), { ssr: false });
export default function AdminAllPages() { return <AllPages />; }
