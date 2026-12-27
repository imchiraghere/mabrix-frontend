import dynamic from "next/dynamic";
const CareerPage = dynamic(() => import("@/admin/pages/career"), { ssr: false });
export default function AdminCareer() { return <CareerPage />; }
