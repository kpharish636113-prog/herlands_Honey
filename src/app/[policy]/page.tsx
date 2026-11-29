import { Suspense } from "react";
import PolicyContent from "@/components/PolicyContent";

export default function PolicyPage({params}:{params:Promise<{policy:string}>}){
  return (
    <Suspense fallback={<main className="simple-page" aria-busy="true" />}>
      <PolicyRoute params={params} />
    </Suspense>
  );
}

async function PolicyRoute({params}:{params:Promise<{policy:string}>}){
  const { policy } = await params;
  return <PolicyContent policy={policy} />;
}
