import dynamic from "next/dynamic";
const FooterCmsPage = dynamic(() => import("@/admin/pages/footer"), { ssr: false });
export default function AdminFooter() { return <FooterCmsPage />; }
