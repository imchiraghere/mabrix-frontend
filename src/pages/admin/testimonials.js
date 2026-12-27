import dynamic from "next/dynamic";
const TestimonialsPage = dynamic(() => import("@/admin/pages/testimonials"), { ssr: false });
export default function AdminTestimonials() { return <TestimonialsPage />; }
