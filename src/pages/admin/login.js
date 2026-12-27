import dynamic from "next/dynamic";
const LoginPage = dynamic(() => import("@/admin/pages/login"), { ssr: false });
export default function AdminLogin() { return <LoginPage />; }
