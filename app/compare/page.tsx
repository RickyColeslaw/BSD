import { Suspense } from "react";
import { CompareClient } from "./page-client";

export default async function ComparePage({
  searchParams
}: {
  searchParams: Promise<{ ids?: string; categories?: string }>;
}) {
  const params = await searchParams;

  return (
    <Suspense fallback={<main className="mx-auto max-w-7xl px-6 py-16">Preparing comparison dashboard...</main>}>
      <CompareClient idsParam={params.ids ?? ""} categoriesParam={params.categories ?? ""} />
    </Suspense>
  );
}
