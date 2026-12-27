import dynamic from "next/dynamic";
const PortfolioPage = dynamic(() => import("@/admin/pages/portfolio"), { ssr: false });
export default function AdminPortfolio() { return <PortfolioPage />; }
