import dynamic from "next/dynamic";
import { getPage } from "@/api/pages";

const LegalPage = dynamic(() => import("@/components/legal/legal-page"));

export default function PrivacyPolicyPage({ data }) {
  return <LegalPage data={data} />;
}

export async function getServerSideProps() {
  try {
    const response = await getPage("privacy-policy");
    const data = response?.data || null;

    if (data?.sectionStatus?.page === false) {
      return { notFound: true };
    }

    return {
      props: {
        data,
      },
    };
  } catch {
    return {
      props: {
        data: null,
      },
    };
  }
}
