import { Suspense } from "react";
import ShopCatalog from "@/components/ShopCatalog";

type ShopSearchParams = {
  q?: string | string[];
  type?: string | string[];
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  return (
    <Suspense fallback={<main className="container shop-grid" aria-busy="true" />}>
      <ShopRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function ShopRoute({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const type = typeof params.type === "string" ? params.type : "All";

  return <ShopCatalog key={`${query}:${type}`} initialQuery={query} initialType={type} />;
}
