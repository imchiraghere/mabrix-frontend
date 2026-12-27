import dynamic from "next/dynamic";
const CapturingMomentsPage = dynamic(() => import("@/admin/pages/capturing-moments"), { ssr: false });
export default function AdminCapturingMoments() { return <CapturingMomentsPage />; }
