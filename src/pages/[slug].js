import LegalPage from "@/components/legal/legal-page";
import { getCustomPage } from "@/api/pages";

export default function DynamicCustomPage({ data }) {
  return <LegalPage data={data} />;
}

export async function getServerSideProps({ params }) {
  const slug = String(params?.slug || "").trim().toLowerCase();
  if (!slug) return { notFound: true };

  try {
    const res = await getCustomPage(slug);
    const data = res?.data || null;
    if (!data || data?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    return { props: { data } };
  } catch {
    return { notFound: true };
  }
}
