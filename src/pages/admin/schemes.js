import dynamic from "next/dynamic";
const SchemesPage = dynamic(() => import("@/admin/pages/schemes"), { ssr: false });
export default function AdminSchemes() { return <SchemesPage />; }
