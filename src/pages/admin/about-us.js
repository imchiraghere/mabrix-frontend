import dynamic from "next/dynamic";
const AboutUsPage = dynamic(() => import("@/admin/pages/about-us"), { ssr: false });
export default function AdminAboutUs() { return <AboutUsPage />; }
