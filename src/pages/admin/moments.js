import { useEffect } from "react";
import { useRouter } from "next/router";

export default function AdminMomentsRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/admin/capturing-moments");
  }, [router]);
  return null;
}
