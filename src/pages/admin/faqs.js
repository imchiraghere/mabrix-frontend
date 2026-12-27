import dynamic from "next/dynamic";
const FaqsPage = dynamic(() => import("@/admin/pages/faqs"), { ssr: false });
export default function AdminFaqs() { return <FaqsPage />; }
