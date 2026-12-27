import dynamic from "next/dynamic";
const HomePage = dynamic(() => import("@/admin/pages/home"), { ssr: false });
export default function AdminHome() { return <HomePage />; }
