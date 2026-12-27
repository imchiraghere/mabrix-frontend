import LegalPage from "@/components/legal/legal-page";
import { getPage } from "@/api/pages";

export default function TermsOfServicesPage({ data }) {
  return <LegalPage data={data} />;
}

export async function getServerSideProps() {
  try {
    const response = await getPage("terms-services");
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
