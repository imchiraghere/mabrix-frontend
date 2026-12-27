import dynamic from "next/dynamic";
const ProductsPage = dynamic(() => import("@/admin/pages/products"), { ssr: false });
export default function AdminProducts() { return <ProductsPage />; }
