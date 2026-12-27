import dynamic from "next/dynamic";
const ContactUsPage = dynamic(() => import("@/admin/pages/contact-us"), { ssr: false });
export default function AdminContactUs() { return <ContactUsPage />; }
