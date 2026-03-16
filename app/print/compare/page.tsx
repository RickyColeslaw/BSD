import { Suspense } from "react";
import { PrintCompareClient } from "./page-client";

export default async function PrintComparePage({
  searchParams
}: {
  searchParams: Promise<{ ids?: string; categories?: string }>;
}) {
  const params = await searchParams;

  return (
    <Suspense fallback={<main className="mx-auto max-w-6xl px-6 py-16">Loading comparison print view...</main>}>
      <PrintCompareClient idsParam={params.ids ?? ""} categoriesParam={params.categories ?? ""} />
    </Suspense>
  );
}
