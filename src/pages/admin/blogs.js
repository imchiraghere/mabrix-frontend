import dynamic from "next/dynamic";
const BlogsPage = dynamic(() => import("@/admin/pages/blogs"), { ssr: false });
export default function AdminBlogs() { return <BlogsPage />; }
